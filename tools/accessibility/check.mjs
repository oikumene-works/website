// SPDX-License-Identifier: MPL-2.0
// Development-only browser checks on a locally built preview or release.
// Reports are evidence of tested states, not a WCAG conformance certificate.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { site } from '../../src/content.mjs';

const repo = fileURLToPath(new URL('../../', import.meta.url));
const began = Date.now();
const args = process.argv.slice(2);
const production = args.includes('--production');
const target = production ? 'dist' : 'public';
const root = join(repo, target);
const output = join(repo, 'tools/accessibility/results', production ? 'production' : '');
const tags = ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22a','wcag22aa'];
const normal = {width:1280,height:800};
const narrow = {width:320,height:800};
const report = {revision:process.env.GITHUB_SHA ?? null,started:new Date().toISOString(),mode:'full',routes:[],scans:[],layouts:[],keyboard:[],notes:[],errors:[]};
const assets = new Map(), routes = new Set();

async function inventory(dir) {
  for (const entry of await readdir(dir,{withFileTypes:true})) {
    const path = join(dir,entry.name);
    if(entry.isDirectory()) await inventory(path);
    else if(entry.isFile()){
      const rel = relative(root,path).split(sep).join('/');
      const bytes = await readFile(path);
      assets.set('/'+rel,bytes);
      if(rel.endsWith('.html')){
        const route = rel==='index.html'?'/':rel.endsWith('/index.html')?'/'+rel.slice(0,-'index.html'.length):'/'+rel;
        assets.set(route,bytes);
        routes.add(route);
      }
    }
  }
}

function scope(all) {
  if(args.includes('--full')) return {mode:'full',routes:all,reason:'explicit full run'};
  const idx=args.indexOf('--base');
  const base=idx>=0?args[idx+1]:'';
  if(!/^[a-f0-9]{40}$/i.test(base)||/^0+$/.test(base)) return {mode:'full',routes:all,reason:'no usable comparison base'};
  try{
    const names=execFileSync('git',['diff','--name-only',base,'--'],{cwd:repo,encoding:'utf8'}).trim().split('\n').filter(Boolean);
    const newFiles=execFileSync('git',['ls-files','--others','--exclude-standard','public'],{cwd:repo,encoding:'utf8'}).trim().split('\n').filter(Boolean);
    const paths=[...new Set([...names,...newFiles])];
    const contentOnly=paths.every(p=>/^src\/(?:content|legal-content|projects)\.mjs$/.test(p)||/^public\/.*\.html$/.test(p)||p.startsWith('docs/')||p==='README.md');
    if(!contentOnly) return {mode:'full',routes:all,reason:'shared code, assets or test configuration changed'};
    const changed=paths.filter(p=>p.startsWith('public/')&&p.endsWith('.html')).map(p=>p==='public/index.html'?'/':p.endsWith('/index.html')?'/'+p.slice(7,-'index.html'.length):'/'+p.slice(7));
    const selected=all.filter(p=>changed.includes(p));
    if(!selected.length||changed.some(p=>!routes.has(p))) return {mode:'full',routes:all,reason:'no precise changed-page set or removed route'};
    return {mode:'changed',routes:selected,reason:'content-only change; affected generated pages'};
  }catch(e){return {mode:'full',routes:all,reason:'comparison unavailable: '+e.message};}
}

const typeFor = path => path.endsWith('.css')?'text/css; charset=utf-8':path.endsWith('.js')?'text/javascript; charset=utf-8':path.endsWith('.svg')?'image/svg+xml':path.endsWith('.html')||path.endsWith('/')?'text/html; charset=utf-8':'application/octet-stream';
let browser,server;
const problems = (route,state,error) => report.errors.push({route,state,message:String(error?.message??error)});
const scan = async(page,route,state)=>{
  const result=await new AxeBuilder({page}).withTags(tags).analyze();
  report.scans.push({route,state,violations:result.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,helpUrl:v.helpUrl,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:result.incomplete.map(v=>({id:v.id,helpUrl:v.helpUrl,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),passes:result.passes.length});
  await reviewContrast(page,route,state,result);
};

// A scrolling prompt or guide index, selection or sticky controls can leave contrast
// unresolved. Keep the original findings and record the colours and visibility
// of the affected text in reading position as a separate observation.
async function reviewContrast(page,route,state,result){
  const uncertain=result.incomplete.find(rule=>rule.id==='color-contrast');
  if(!uncertain || !await page.locator('.builder.ready, .research, .guide').count())return;
  const original=await page.evaluate(()=>[
    window.scrollY, document.querySelector('#promptText')?.scrollTop,
    document.querySelector('.guide-toc')?.scrollTop
  ]);
  try{
    for(const node of uncertain.nodes){
      if(node.target.length!==1 || typeof node.target[0]!=='string')continue;
      const selector=node.target[0];
      const target=page.locator(selector);
      if(await target.count()!==1)continue;
      await target.evaluate(el=>el.scrollIntoView({block:'center',inline:'nearest'}));
      const observation=await target.evaluate(el=>{
        const visible=[...el.getClientRects()].some(r=>
          el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)));
        // Only report a ratio for plain, opaque colours. Leave other cases
        // open for inspection, including any transparency or background image.
        let bg;
        for(let p=el;p;p=p.parentElement){
          const style=getComputedStyle(p);
          if(style.opacity!=='1'||style.filter!=='none'||style.mixBlendMode!=='normal')return {visible};
          if(!bg && style.backgroundImage!=='none')return {visible};
          if(!bg && style.backgroundColor!=='rgba(0, 0, 0, 0)')bg=style.backgroundColor;
        }
        const fg=getComputedStyle(el).color;
        if(!bg?.startsWith('rgb(')||!fg.startsWith('rgb('))return {visible,fg,bg};
        const luminance=rgb=>rgb.match(/\d+/g).reduce((sum,n,i)=>{
          const c=Number(n)/255;
          return sum+[0.2126,0.7152,0.0722][i]*(c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4);
        },0);
        const a=luminance(fg),b=luminance(bg);
        return {visible,fg,bg,ratio:(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)};
      });
      const passed=observation.visible && observation.ratio>=4.5;
      (report.contrastRechecks??=[]).push({route,state,selector,...observation,passed});
      if(observation.ratio<4.5)problems(route,'contrast in reading position',new Error(selector));
    }
  }finally{
    await page.evaluate(([y,scroll,indexScroll])=>{
      const prompt=document.querySelector('#promptText');
      const index=document.querySelector('.guide-toc');
      if(prompt)prompt.scrollTop=scroll;
      if(index)index.scrollTop=indexScroll;
      window.scrollTo(0,y);
    },original);
  }
}

const home = route => route==='/fi/'||route==='/en/';
async function load(page,origin,route,viewport){
  await page.setViewportSize(viewport);
  const response=await page.goto(origin+route,{waitUntil:'load'});
  assert.ok(response?.ok(),'page did not return HTTP success: '+route);
  if(route==='/') assert.equal(new URL(page.url()).pathname,'/','neutral language landing should remain for this scan');
  assert.equal(await page.locator('h1').count(),1,'one main heading');
  assert.equal(await page.getByRole('main').count(),1,'one main landmark');
  if(/^\/(fi|en)\//.test(route)) {
    const choices=page.locator('.language-choice');
    assert.equal(await choices.getByRole('link',{name:'FI – Suomi',exact:true}).count(),1,'Finnish language link name includes its visible label');
    assert.equal(await choices.getByRole('link',{name:'EN – English',exact:true}).count(),1,'English language link name includes its visible label');
  }
  await page.evaluate(()=>document.fonts.ready);
}
async function expand(page){
  // A named answer group has mutually exclusive branches. Exercise each
  // separately below and keep one long result per question open for reflow.
  for(const item of await page.locator('details:not(.answer)').all()){
    // The passage and translation tools have separate steps, each with its own disclosures.
    if(await item.evaluate(el=>el.closest('.passage,.translation') && !el.getClientRects().length))continue;
    if(!await item.evaluate(el=>el.open)) await item.locator(':scope > summary').click();
  }
  if(await page.locator('.question-page').count()){
    const topic=await page.locator('.questions').getAttribute('id');
    const choices=topic==='agreement'?[['agreement','preference'],['follow','missing']]:[['conscience','no']];
    for(const [group,answer] of choices){
      await page.locator(`[name="${group}"][data-choice="${answer}"] > summary`).click();
    }
    assert.equal(await page.locator('.comparison:visible').count(),1);
  }
}
// Check the local builder with an isolated clipboard, including all 3 x 2³
// possible prompts per language. The reference comes from rendered passages.
async function checkBuilder(page,route){
  const record={route,steps:[]};
  report.keyboard.push(record);
  const el=id=>page.locator('#'+id);
  const prompt=async()=>(await page.locator('#promptText > :visible').allTextContents()).join('\n\n');
  const storage=()=>page.evaluate(()=>[location.href,history.length,localStorage.length,sessionStorage.length,document.cookie]);
  const before=await storage();
  const requests=[];
  const observed=r=>requests.push(r.url());
  const variants=new Set();
  const modes=['clarify','overview','direct'], wishes=['terms','further','search'];
  const passages=await page.locator('#promptText [data-option]').evaluateAll(nodes=>nodes.map(p=>[p.dataset.option,p.textContent]));
  const original=await prompt();
  assert.ok(original.includes(await el('topic').inputValue()));
  await page.evaluate(()=>{
    Object.defineProperty(navigator,'clipboard',{value:{async writeText(text){window.testCopy=text;}}});
  });
  page.on('request',observed);
  try{
    await el('openGuide').press('Enter');
    assert.ok(await el('instructions').isVisible());
    await page.keyboard.press('Escape');
    for(const why of await page.locator('#options .why').all()){
      await why.press('Enter');
      assert.equal(await why.getAttribute('aria-expanded'),'true');
      assert.equal(await prompt(),original);
      await why.press('Space');
    }
    await el('sample').click();
    assert.ok(await el('copy').isDisabled() && await el('save').isDisabled());
    await el('sample').click();
    assert.equal(await prompt(),original);
    await el('topic').fill('Åä <question> & Ω');
    await page.locator('#extra summary').press('Enter');
    await el('context').fill('A < B\nC & D');
    await el('language').fill('Svenska');
    await page.locator('#extra summary').press('Space');
    for(const mode of modes){
      await el(mode).check();
      for(let bits=0;bits<8;bits++){
        const active=new Set([mode]);
        for(const [i,key] of wishes.entries()){
          const on=!!(bits&(1<<i));
          await el(key).setChecked(on);
          if(on)active.add(key);
        }
        const text=await prompt();
        assert.ok(text.includes('Åä <question> & Ω') && text.includes('A < B\nC & D') && text.includes('Svenska'));
        for(const [key,line] of passages)assert.equal(text.includes(line),active.has(key),key);
        await el('copy').press('Enter');
        assert.equal(await page.evaluate(()=>window.testCopy),text);
        variants.add(text);
      }
    }
    assert.equal(variants.size,24);
    record.steps.push('24 distinct prompts, reasons excluded, clipboard matches preview');
    await el('search').press('Space');
    const removed=await page.locator('.paper .removed blockquote').textContent();
    assert.ok(removed && !(await prompt()).includes(removed));
    await el('reset').press('Enter');
    assert.ok(await el('clarify').isChecked() && !(await el('search').isChecked()));
    assert.ok((await prompt()).includes('Åä <question> & Ω'));
    const [download]=await Promise.all([page.waitForEvent('download'),el('save').click()]);
    assert.equal(await readFile(await download.path(),'utf8'),await prompt());
    await download.delete();
    await page.setViewportSize(narrow);
    await el('search').press('Space');
    assert.ok(await page.locator('#wishes .change').isVisible());
    await el('jump').click();
    assert.ok(await el('paper').evaluate(e=>e===document.activeElement));
    await page.evaluate(()=>{navigator.clipboard.writeText=async()=>{throw new Error('test denial');};});
    await el('copyMobile').click();
    assert.ok(await el('manual').isVisible());
    assert.equal(await el('plainText').inputValue(),await prompt());
    assert.ok(await el('plainText').evaluate(e=>e.selectionStart===0 && e.selectionEnd===e.value.length));
    await page.keyboard.press('Escape');
    await el('jump').click();
    assert.ok(await el('settings').evaluate(e=>e===document.activeElement));
    assert.deepEqual(before,await storage());
    assert.deepEqual(requests.filter(url=>!url.startsWith('blob:')),[]);
    record.steps.push('reset, text download, mobile jump and manual copy without requests or storage');
  }finally{
    page.off('request',observed);
  }
  const asset='**/assets/prompt-builder.js';
  await page.route(asset,r=>r.abort());
  try{
    await page.reload();
    assert.ok(await el('fallback').isVisible() && !await el('settings').isVisible());
    assert.ok(original.replace(await el('topic').inputValue(),await page.locator('[data-field="topic"]').textContent())===await prompt());
    record.steps.push('default prompt remains readable if the interactive script is unavailable');
  }finally{
    await page.unroute(asset);
  }
}

async function checkWhatIf(page,route){
  const record={route,steps:[]};
  report.keyboard.push(record);
  const selected=()=>page.locator('.assumption input:checked').evaluateAll(nodes=>nodes.map(el=>Number(el.value)));
  const prompt=()=>page.locator('.prompt-text pre').textContent();
  const example=await prompt();
  const state=()=>page.evaluate(()=>[location.href,history.length,localStorage.length,sessionStorage.length,document.cookie]);
  const before=await state();
  const requests=[];
  const observed=r=>requests.push(r.url());
  page.on('request',observed);
  try{
    await page.setViewportSize({width:320,height:780});
    assert.deepEqual(await selected(),[1,1,1,0]);
    assert.equal(await page.locator('.finding').getAttribute('data-case'),'forced');
    await page.locator('.meaning summary').press('Enter');
    assert.ok(await page.locator('.meaning p').first().isVisible());
    await page.keyboard.press('Space');
    for(let i=1;i<=4;i++){
      await page.keyboard.press('Tab');
      const focused=page.locator('.assumption input:focus-visible');
      assert.equal(await focused.getAttribute('name'),'claim-'+i);
      assert.notEqual(await focused.evaluate(el=>getComputedStyle(el.nextElementSibling).outlineStyle),'none');
    }
    await page.keyboard.press('ArrowLeft');
    assert.deepEqual(await selected(),[1,1,1,1]);
    assert.equal(await page.locator('.finding').getAttribute('data-case'),'conflict');
    assert.ok(!(await prompt()).includes(await page.locator('.conclusion').textContent()));
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    assert.ok(await page.locator('.comparison-result').isVisible());
    const alt=await page.locator('.variant-claim').textContent();
    assert.ok(!(await prompt()).includes(alt));
    await scan(page,route,'contradiction-and-decisions');
    record.steps.push('separate radio groups, unchanged open choice, minimal conflict, independent 4′ comparison');
    await page.locator('#include-choices').press('Space');
    const without=await prompt();
    await page.locator('[name="claim-4"]:checked').press('ArrowRight');
    assert.equal(await prompt(),without);
    assert.equal(await page.locator('.finding').getAttribute('data-case'),'forced');
    await page.locator('#include-variant').press('Space');
    assert.ok((await prompt()).includes(alt));
    const input=page.locator('#own-request');
    const own='Ω & <test>\nÄä?';
    await input.fill(own);
    const expected=await prompt();
    assert.ok(expected.includes(own));
    assert.equal(await page.locator('.research pre test').count(),0);
    await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{async writeText(value){window.sample=value;}}}));
    const copy=page.locator('.copy-prompt');
    await copy.press('Enter');
    assert.equal(await page.evaluate(()=>window.sample),expected);
    const status=page.locator('.copy-row [role="status"]');
    assert.equal(await status.textContent(),await copy.getAttribute('data-copied'));
    await input.fill('');
    assert.equal(await status.textContent(),'');
    await page.evaluate(()=>{navigator.clipboard.writeText=async()=>{throw new Error('test denial');};});
    await copy.press('Enter');
    assert.ok(await page.locator('.prompt-text pre').isVisible());
    assert.equal(await status.textContent(),await copy.getAttribute('data-manual'));
    assert.equal(await page.evaluate(()=>window.getSelection().toString()),await prompt());
    await geometry(page,route,'what-if-manual-copy');
    await scan(page,route,'what-if-manual-copy');
    assert.deepEqual(await state(),before);
    assert.deepEqual(requests,[]);
    record.steps.push('omit choices, optional 4′ and literal question, exact copy and fallback, no requests or stored state');
  }finally{page.off('request',observed);}
  const script='**/assets/what-if.js';
  await page.route(script,r=>r.abort());
  try{
    await page.reload();
    assert.ok(!await page.locator('.options').first().isVisible());
    assert.ok(await page.locator('.assumption .static-example').first().isVisible());
    await page.locator('.prompt-text summary').press('Enter');
    assert.equal(await prompt(),example);
    record.steps.push('the initial example and prompt remain readable without the experiment script');
  }finally{await page.unroute(script);}
}

async function checkTranslation(page,route){
  const record={route,steps:[]};
  report.keyboard.push(record);
  const el=id=>page.locator('#'+id);
  const press=async id=>{await el(id).waitFor();await el(id).press('Enter');};
  const storage=()=>page.evaluate(()=>[location.pathname,location.search,localStorage.length,sessionStorage.length,document.cookie]);
  const before=await storage();
  const requests=[];
  const observed=r=>requests.push(r.url());
  const focused=id=>el(id).evaluate(e=>e===document.activeElement);
  const state=async name=>{
    await geometry(page,route,'translation-'+name);
    await scan(page,route,'translation-'+name);
  };
  page.on('request',observed);
  try{
    await page.setViewportSize(narrow);
    // Keep clipboard data within this test page.
    await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw Error('denied')}}}));
    const choices=el('toolChoices').locator('a');
    await choices.last().press('Enter');
    await el('toolTitle').waitFor();
    assert.ok(await focused('toolTitle'));
    await press('try');
    await expand(page);
    assert.equal(await el('reading').locator('mark').count(),2);
    const recipient=route.startsWith('/fi/')?'Kenelle julistetaan?':'Who is the proclamation addressed to?';
    assert.equal(await el('introTitle').textContent(),recipient);
    await state('example');
    await press('toModel');
    await page.locator('#levels input:checked').press('ArrowRight');
    assert.equal(await el('demoList').locator('dt').count(),2);
    await press('compare');
    assert.ok(await el('demoWrong').isHidden());
    await press('toExtras');
    await el('long').press('Space');
    await el('grammar').press('Space');
    assert.ok(await el('noteChoice').isHidden());
    await press('build');
    await expand(page);
    await state('corrected');
    await press('sampleBuild');
    assert.ok(await focused('outTitle'));
    assert.ok((await el('prompt').inputValue()).endsWith(await el('cleanText').textContent()));
    await press('copy');
    assert.ok(await el('prompt').evaluate(e=>e===document.activeElement&&e.selectionStart===0&&e.selectionEnd===e.value.length));
    await state('denied-copy');
    await press('manualDone');
    await press('received');
    await expand(page);
    if(route.startsWith('/en/'))assert.ok((await el('questions').textContent()).includes(recipient));
    await el('questions').locator('button').first().press('Enter');
    assert.ok(await focused('fallbackText'));
    await state('follow-up');
    await press('closeFallback');
    await press('homeLink');
    await el('useOwn').press('Enter');
    await el('translated').fill('Separate check');
    await press('back');
    await page.locator('#toolStart .both').press('Enter');
    await choices.first().waitFor();
    await choices.first().press('Enter');
    await el('toolTitle').waitFor();
    await press('useOwn');
    await el('original').fill('Text <entry> & Ω');
    await press('acceptMaterial');
    await el('technical').press('Space');
    await state('type');
    await press('toLanguages');
    await el('dst').selectOption({value:route.startsWith('/fi/')?'suomi':'Finnish'});
    await expand(page);
    await press('fiSwap');
    await state('finnish');
    await press('toLength');
    await page.locator('#levels input:checked').press('ArrowRight');
    await press('toExtras');
    for(const id of ['long','notes','grammar','terms','voice'])await el(id).press('Space');
    await el('own').fill('Keep names');
    await state('options');
    await press('build');
    const original=await el('prompt').inputValue();
    assert.ok(original.endsWith('Text <entry> & Ω')&&original.includes('Keep names'));
    await el('editor').locator('summary').press('Enter');
    await el('prompt').fill(original+'!');
    await press('restore');
    assert.equal(await el('prompt').inputValue(),original);
    await press('restore');
    await press('skipCopy');
    await press('received');
    assert.ok(await el('bridgeNotes').isVisible());
    assert.ok((await el('bridgeOptions').textContent()).includes(await el('customise').textContent()));
    await state('before-transfer');
    await press('toCheck');
    assert.equal(await page.locator('#levels input:checked').inputValue(),'basic');
    for(const id of ['long','technical'])assert.ok(await el(id).isChecked());
    for(const id of ['notes','grammar','terms','voice'])assert.ok(!await el(id).isChecked());
    assert.equal(await el('own').inputValue(),'');
    assert.equal(await el('original').inputValue(),'Text <entry> & Ω!');
    assert.equal(await el('translated').inputValue(),'');
    await el('translated').fill('New check');
    await press('acceptMaterial');
    await press('homeLink');
    await press('useOwn');
    assert.equal(await el('translated').inputValue(),'Separate check');
    await press('back');
    await press('resumeCheck');
    assert.equal(await el('translated').inputValue(),'New check');
    await state('transfer');
    assert.deepEqual(await storage(),before);
    assert.deepEqual(requests,[]);
    record.steps.push('keyboard, recipients, corrected draft, denied copies, languages, undo, independent checks');
  }finally{page.off('request',observed);}
}

async function checkPassage(page,route){
  const record={route,steps:[]};
  report.keyboard.push(record);
  const el=id=>page.locator('#vj-'+id);
  const press=id=>el(id).press('Enter');
  const fi=route.startsWith('/fi/');
  const state=()=>page.evaluate(()=>[location.href,history.length,localStorage.length,sessionStorage.length,document.cookie]);
  const before=await state();
  const requests=[];
  const observed=r=>requests.push(r.url());
  page.on('request',observed);
  try{
    await page.setViewportSize(narrow);
    await el('ref').fill(fi?'1 Moos – Esra':'Genesis – Ezra');
    await press('ref');
    assert.equal(await page.locator('.vj-wait .vj-option').count(),2);
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('[data-scope]:focus').getAttribute('data-scope'),'summary');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    assert.ok(await el('optional').isHidden());
    await press('build');
    assert.ok(await el('askerr').isVisible());
    await scan(page,route,'passage-topic-required');
    await press('clear');
    await el('ref').fill(fi?'Joh. 3:16 ja Valitut Palat':'John 3:16 and Valitut Palat');
    await press('ref');
    await page.locator('.vj-wait button').last().press('Enter');
    await el('question').fill('Question <test> & Ω');
    await press('advanced');
    await el('thinking').locator('summary').press('Enter');
    await el('top-mine').press('Space');
    await el('field-opinion').fill('Deferred view');
    await el('sub-mine').locator('textarea').last().fill('Private note');
    await geometry(page,route,'passage-deep');
    await scan(page,route,'passage-deep');
    await press('build');
    const prompt=await el('main-edit').inputValue();
    assert.match(prompt,/Question <test> & Ω/);
    assert.doesNotMatch(prompt,/Valitut Palat|Deferred view|Private note/);
    await el('service').locator('summary').press('Enter');
    await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined}));
    const selection=()=>page.evaluate(()=>{const a=document.activeElement;return a.value.slice(a.selectionStart,a.selectionEnd);});
    await press('copy-'+(fi?'fi':'en'));
    assert.equal(await selection(),await el('query-'+(fi?'fi':'en')).inputValue());
    await press('main-copy');
    assert.equal(await selection(),prompt);
    await geometry(page,route,'passage-manual-copy');
    await scan(page,route,'passage-manual-copy');
    await el('main-edit').fill(prompt.replace('Question <test> & Ω','Updated'));
    await press('next');
    await press('after-own');
    assert.match(await el('more-edit').inputValue(),/Deferred view/);
    assert.doesNotMatch(await el('more-edit').inputValue(),/Valitut Palat|Private note|Question <test>/);
    await press('backafter');
    await press('after-talk');
    assert.doesNotMatch(await el('more-edit').inputValue(),/Valitut Palat|Private note|Deferred view|Question <test>/);
    await scan(page,route,'passage-discussion');
    assert.deepEqual(await state(),before);
    assert.deepEqual(requests,[]);
    record.steps.push('range, required topic, explicit omission, deferred view, private note, query and prompt fallback, edited follow-ups');
  }finally{page.off('request',observed);}
}

async function checkQuestions(page,route){
  const record={route,steps:[]};
  report.keyboard.push(record);
  const text=await page.locator('.research pre').textContent();
  const requests=[];
  const observed=r=>requests.push(r.url());
  const state=()=>page.evaluate(()=>[location.href,history.length,localStorage.length,sessionStorage.length,document.cookie]);
  const before=await state();
  const choice=(name,value)=>page.locator(`[name="${name}"][data-choice="${value}"] > summary`);
  async function toggle(item,key){
    await item.focus();
    await item.press(key);
    assert.ok(await item.evaluate(el=>document.activeElement===el && el.matches(':focus-visible') && getComputedStyle(el).outlineStyle!=='none'),'keyboard focus lost');
  }
  async function exercise(name,values){
    for(const value of values){
      const summary=choice(name,value);
      await toggle(summary,'Enter');
      const label=name+'-'+value;
      if(value==='preference'){
        assert.equal(await page.locator('.follow-up:visible').count(),1);
        assert.equal(await page.locator('.voice:visible').count(),0);
        await scan(page,route,label);
        await exercise('follow',['yes','no','unsettled','missing']);
      }else{
        assert.equal(await page.locator('.follow-up:visible').count(),name==='follow'?1:0);
        assert.equal(await page.locator('.comparison:visible').count(),1);
        assert.equal(await page.locator('.voice:visible').count(),3);
        assert.equal(await page.locator('.reference a:visible').count(),3);
        assert.ok(await page.locator('.reading-back:visible').innerText());
        await geometry(page,route,label);
        await scan(page,route,label);
      }
      await toggle(summary,'Space');
      assert.equal(await page.locator('.comparison:visible').count(),0);
      assert.equal(await page.locator(`[name="${name}"] > summary:visible`).count(),values.length);
      record.steps.push(label+' opened with Enter and closed with Space');
    }
  }
  page.on('request',observed);
  try{
    assert.equal(await page.locator('details[open]').count(),0);
    const name=await page.locator('.questions').getAttribute('id');
    const values=name==='conscience'?['yes','no','unsettled']:['decisive','preference','none','unsettled','missing'];
    const copy=page.locator('.copy-prompt');
    const status=page.locator('.research [role="status"]');
    const help=page.locator('.prompt-help > summary');
    const preview=page.locator('.prompt-text > summary');
    const steps=page.locator('.prompt-help li:visible');
    assert.ok(text);
    assert.ok(await page.locator('.prompt-notice').isVisible());
    await toggle(help,'Enter');
    assert.equal(await steps.count(),5);
    assert.equal(await steps.first().locator('strong:visible').innerText(),await copy.innerText());
    assert.ok(!await page.locator('.research pre').isVisible());
    await page.keyboard.press('Tab');
    assert.ok(await preview.evaluate(el=>el===document.activeElement));
    await toggle(preview,'Space');
    assert.ok(await page.locator('.research pre').isVisible());
    await toggle(help,'Space');
    assert.equal(await steps.count(),0);
    assert.ok(await page.locator('.research pre').isVisible());
    await toggle(preview,'Enter');
    record.steps.push('separate keyboard access to reader instructions and prompt text');
    // Intercept writes in this isolated test page. Never touch the host clipboard.
    await page.evaluate(()=>{
      window.testWrites=[];
      Object.defineProperty(navigator,'clipboard',{value:{
        async writeText(text){window.testWrites.push(text);}
      }});
    });
    await copy.press('Enter');
    assert.equal(await status.textContent(),await copy.getAttribute('data-copied'));
    assert.equal(await page.locator('details[open]').count(),0);
    await page.locator('.question-back a').focus();
    await page.keyboard.press('Tab');
    assert.ok(await choice(name,values[0]).evaluate(el=>el===document.activeElement));
    await exercise(name,values);
    if(name==='agreement'){
      // Changing the main choice must discard a previously opened follow-up.
      const main=choice('agreement','preference');
      await toggle(main,'Enter');
      await toggle(choice('follow','yes'),'Enter');
      await copy.press('Space');
      await toggle(main,'Space');
      await page.locator('[name="follow"][open]').waitFor({state:'detached'});
      await toggle(main,'Enter');
      assert.equal(await page.locator('.comparison:visible').count(),0);
      assert.equal(await page.locator('[name="follow"] > summary:visible').count(),4);
      await toggle(main,'Space');
      record.steps.push('follow-up reset');
    }else{
      await toggle(choice(name,'yes'),'Enter');
      await copy.press('Space');
      await toggle(choice(name,'yes'),'Space');
    }
    assert.deepEqual(await page.evaluate(()=>window.testWrites),[text,text]);
    // The topic, explicit research requests and answer choices are distinct.
    // Check text, additions and exclusions before and after a comparison.
    const customise=page.locator('.prompt-custom > summary');
    const input=page.locator('#own-request');
    const slot=page.locator('.prompt-additions');
    const count=page.locator('.request-count');
    const prompt=()=>page.locator('.research pre').textContent();
    const extras=page.locator('.prompt-option');
    const sample='Åä Ω & <h1>example</h1>\n2 + 2 = 4?';
    const checkCopy=async expected=>{
      await copy.press('Enter');
      assert.equal(await page.evaluate(()=>window.testWrites.at(-1)),expected);
    };
    assert.ok(!await input.isVisible());
    await toggle(customise,'Enter');
    await input.fill('   \n');
    assert.equal(await prompt(),text);
    assert.ok(!await count.isVisible());
    assert.equal(await extras.count(),name==='agreement'?1:0);
    let passage;
    if(name==='agreement'){
      const option=extras.locator('input');
      const why=extras.locator('.request-why');
      assert.ok(!await option.isChecked());
      await toggle(why,'Enter');
      assert.ok(await extras.locator('.request-reason').isVisible());
      assert.equal(await prompt(),text);
      await option.press('Space');
      passage=await extras.locator('blockquote').textContent();
      assert.ok(await extras.locator('.request-added').isVisible());
      assert.ok((await slot.textContent()).endsWith('\n\n'+passage));
      assert.ok(!(await prompt()).includes(await extras.locator('.request-reason').textContent()));
      await checkCopy(await prompt());
      await scan(page,route,'optional-comparison');
      await toggle(why,'Space');
    }
    await input.fill(sample);
    assert.equal(await status.textContent(),'');
    const customised=await prompt();
    const extraText=await slot.textContent();
    assert.equal(customised.replace(extraText,''),text);
    assert.ok(extraText.endsWith('\n\n'+sample));
    if(passage)assert.ok(extraText.includes(passage+'\n\n'+sample));
    assert.equal(await slot.locator('h1').count(),0);
    await toggle(customise,'Space');
    assert.ok(await count.isVisible());
    assert.ok((await count.innerText()).startsWith(passage?'2':'1'));
    await toggle(preview,'Enter');
    assert.ok(await slot.isVisible());
    await checkCopy(customised);
    await toggle(choice(name,values[0]),'Enter');
    assert.equal(await prompt(),customised);
    await toggle(choice(name,values[0]),'Space');
    await toggle(preview,'Space');
    await toggle(customise,'Enter');
    if(passage){
      await extras.locator('input').press('Space');
      assert.ok(await extras.locator('.request-removed').isVisible());
      assert.ok(!(await prompt()).includes(passage));
      assert.ok((await prompt()).includes(sample));
    }
    await input.fill('');
    assert.equal(await prompt(),text);
    assert.ok(!await count.isVisible());
    await checkCopy(text);
    await toggle(customise,'Space');
    record.steps.push('explicit additions only, unchanged answer independence, literal text and reset');
    await page.setViewportSize({width:320,height:556});
    const last=choice(name,values.at(-1));
    await last.evaluate(el=>el.scrollIntoView({block:'center'}));
    await last.click();
    await page.waitForFunction(()=>{
      const el=document.querySelector('.questions > .answers > .answer[open] > summary');
      if(!el)return false;
      const r=el.getBoundingClientRect();
      return r.top>=0&&r.bottom<=innerHeight;
    });
    record.steps.push('last answer kept in view at 320px');
    await page.evaluate(()=>{navigator.clipboard.writeText=async()=>{throw new Error('test denial');};});
    await toggle(help,'Enter');
    await copy.click();
    assert.equal(await status.textContent(),await copy.getAttribute('data-manual'));
    assert.equal(await steps.first().locator('strong:visible').innerText(),await preview.innerText());
    assert.ok(await page.locator('.research pre').isVisible());
    assert.equal(await page.evaluate(()=>window.getSelection().toString()),text);
    assert.equal(await page.locator('.comparison:visible').count(),1);
    await geometry(page,route,'manual-copy');
    await scan(page,route,'manual-copy');
    record.steps.push('keyboard copy before and after answering, complete manual fallback on denial');
    await customise.click();
    if(passage)await extras.locator('input').check();
    await input.fill(sample);
    await copy.click();
    assert.equal(await page.evaluate(()=>window.getSelection().toString()),customised);
    assert.ok(await page.locator('.comparison:visible').count()===1);
    await geometry(page,route,'manual-copy-with-additions');
    await scan(page,route,'manual-copy-with-additions');
    record.steps.push('custom prompt available for manual copying at 320px');
    assert.deepEqual(await state(),before,'answer choices changed URL, history or browser storage');
    assert.deepEqual(requests,[],'answers and prompt edits should not make requests');
  }finally{page.off('request',observed);}
  const script='**/assets/perspectives.js';
  await page.route(script,r=>r.abort());
  try{
    await page.reload();
    assert.ok(!await page.locator('.prompt-custom').isVisible());
    assert.ok(!await page.locator('.copy-prompt').isVisible());
    await page.locator('.prompt-text > summary').press('Enter');
    assert.ok(await page.locator('.research pre').isVisible());
    assert.equal(await page.locator('.research pre').innerText(),text);
    record.steps.push('unchanged manual prompt without the question script');
  }finally{await page.unroute(script);}
}
async function geometry(page,route,state) {
  const values=await page.evaluate(()=>{
    const width=document.documentElement.clientWidth;
    const viewportOverflow=Math.max(0,document.documentElement.scrollWidth-width);
    const visible=[...document.querySelectorAll('main a, main p, main h1, main h2, main h3, main h4, main summary, main dt, main dd, main button, main pre, header a, footer a')].filter(el=>!el.classList.contains('visually-hidden')&&el.getClientRects().length);
    const outside=visible.flatMap(el=>{
      const r=el.getBoundingClientRect();
      return r.width>0&&(r.right>width+1||r.left< -1)?[{tag:el.tagName,text:el.innerText.slice(0,80),left:Math.round(r.left),right:Math.round(r.right)}]:[];
    });
    const clipped=visible.flatMap(el=>{
      const c=getComputedStyle(el);
      return (['hidden','clip'].includes(c.overflowX)&&el.scrollWidth>el.clientWidth+1)||(['hidden','clip'].includes(c.overflowY)&&el.scrollHeight>el.clientHeight+1)?[{tag:el.tagName,text:el.innerText.slice(0,80)}]:[];
    });
    return {width,viewportOverflow,outside,clipped};
  });
  report.layouts.push({route,state,...values});
  if(values.viewportOverflow>1||values.outside.length||values.clipped.length){
    const filename=(route.replace(/[^a-z0-9]+/gi,'-')||'root')+'-'+state+'.png';
    await page.screenshot({path:join(output,filename),fullPage:true});
  }
}
async function keyboard(page,route) {
  const record={route,steps:[],snapshots:{}};
  report.keyboard.push(record);
  const reflection=page.locator('#reflection-heading > summary');
  const projects=page.locator('#projects-heading > summary');
  const software=page.locator('#software-heading > summary');
  const detail=page.locator('#entry-christian-belief-explorer a').first();
  const focusIs=async locator=>assert.ok(await locator.evaluate(el=>document.activeElement===el),'unexpected keyboard focus: '+await page.evaluate(()=>document.activeElement?.outerHTML.slice(0,200)));
  const visibleFocus=async locator=>assert.ok(await locator.evaluate(el=>{const s=getComputedStyle(el);return el.matches(':focus-visible')&&((s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0)||s.boxShadow!=='none');}),'no detectable keyboard focus styling');
  record.snapshots.closed=await page.locator('main').ariaSnapshot();
  assert.equal(await page.locator('details[open]').count(),0);
  assert.equal(await page.getByRole('link',{name:await detail.textContent(),exact:true}).count(),0,'closed folder contents exposed to role locator');
  await page.keyboard.press('Tab');
  await focusIs(page.locator('.skip'));
  await visibleFocus(page.locator('.skip'));
  record.steps.push('skip link reached and visibly focused');
  await page.keyboard.press('Enter');
  assert.equal(new URL(page.url()).hash,'#content');
  await page.keyboard.press('Tab');
  await focusIs(reflection);
  await visibleFocus(reflection);
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('#reflection-heading').evaluate(el=>el.open),true);
  assert.ok(await detail.isVisible());
  assert.equal(await page.getByRole('link',{name:await detail.textContent(),exact:true}).count(),1);
  record.snapshots.open=await page.locator('main').ariaSnapshot();
  record.steps.push('skip reaches content; Enter opens folder; links exposed');
  await page.keyboard.press('Space');
  assert.equal(await page.locator('#reflection-heading').evaluate(el=>el.open),false);
  await focusIs(reflection);
  await page.keyboard.press('Tab');
  await focusIs(projects);
  await page.keyboard.press('Space');
  assert.equal(await page.locator('#projects-heading').evaluate(el=>el.open),true);
  await page.keyboard.press('Tab');
  await focusIs(software);
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('#software-heading').evaluate(el=>el.open),true);
  record.steps.push('Space closes/opens; nested folder reached by Tab');
  await page.keyboard.press('Shift+Tab');
  await focusIs(projects);
  await page.keyboard.press('Space');
  for(const id of ['articles-heading','contributors-heading']){
    const folder=page.locator('#'+id);
    const summary=folder.locator('summary');
    await page.keyboard.press('Tab');
    await focusIs(summary);
    await visibleFocus(summary);
    await page.keyboard.press('Enter');
    assert.ok(await folder.evaluate(el=>el.open));
    for(const entry of await folder.locator('a').all()){
      await page.keyboard.press('Tab');
      await focusIs(entry);
      await visibleFocus(entry);
    }
    record.steps.push(id+' exposes each entry as a single keyboard stop');
  }
}

// Follow the folder and archive links with the keyboard in the script-free context.
async function checkArchive(page,origin,c){
  const record={route:c.paths.home,steps:[]};
  report.keyboard.push(record);
  const press=key=>page.keyboard.press(key);
  const open=async path=>{
    assert.equal(await page.evaluate(()=>document.activeElement.pathname),path);
    await Promise.all([page.waitForURL(origin+path),press('Enter')]);
    await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  };
  await load(page,origin,c.paths.home,narrow);
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  await press('Tab');
  await press('Enter');
  for(let n=0;n<3;n++)await press('Tab');
  assert.ok(await page.locator('#articles-heading > summary').evaluate(el=>document.activeElement===el));
  await press('Space');
  await press('Tab');
  await open(c.paths.archive);
  const links=page.getByRole('main').getByRole('link');
  assert.equal(await links.count(),c.articles.length);
  record.steps.push('At 320px and 200% text without JavaScript, the first link opens the complete archive');
  const words=c.locale==='fi'?'tarpeetonta':'unnecessary';
  const match=links.filter({hasText:words});
  assert.equal(await match.count(),1);
  const path=c.paths['two-unnecessary-words'];
  assert.equal(await match.getAttribute('href'),path);
  await press('Tab');
  await press('Enter');
  for(let i=0;i<c.articles.length;i++){
    await press('Tab');
    if(await match.evaluate(el=>document.activeElement===el))break;
  }
  await open(path);
  assert.ok((await page.locator('article h1').textContent()).includes(words));
  record.steps.push('Reached the title containing “'+words+'” by Tab and opened it with Enter');
}

async function verifyLanguage(browser,origin){
  const c=await browser.newContext({locale:'en-GB',viewport:normal});
  try {
    await c.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
    const page=await c.newPage();page.setDefaultTimeout(5000);
    await page.goto(origin+'/');await page.waitForURL(origin+'/en/');
    assert.equal(await page.evaluate(()=>localStorage.length),0,'fresh root creates no saved preference');
    await page.getByRole('link',{name:'FI – Suomi',exact:true}).click();
    await page.waitForURL(origin+'/fi/');
    assert.equal(await page.evaluate(()=>localStorage.length),0,'language link creates no saved preference');
    await page.goto(origin+'/fi/tietoa/');assert.equal(new URL(page.url()).pathname,'/fi/tietoa/');
    await page.goto(origin+'/');await page.waitForURL(origin+'/en/');
    assert.equal(await page.evaluate(()=>localStorage.length),0,'repeat visit follows browser language without new storage');
    await page.evaluate(()=>localStorage.setItem('oikumene.language','fi'));
    await page.goto(origin+'/');await page.waitForURL(origin+'/en/');
    assert.equal(await page.evaluate(()=>localStorage.getItem('oikumene.language')),'fi','ordinary host neither uses nor changes obsolete value');
    await page.evaluate(()=>localStorage.clear());
    await page.goto(origin+'/fi/');
    assert.equal(new URL(page.url()).pathname,'/fi/');
    report.language={status:'pass',scope:'local Chromium, no persistent preference, repeat and explicit routes'};
  } finally {await c.close();}
  const noJs=await browser.newContext({javaScriptEnabled:false,locale:'fi-FI',viewport:normal});
  try{
    await noJs.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
    const page=await noJs.newPage();page.setDefaultTimeout(5000);
    await page.goto(origin+'/');assert.equal(new URL(page.url()).pathname,'/');
    await page.getByRole('link',{name:'Suomi',exact:true}).click();await page.waitForURL(origin+'/fi/');
    await page.getByRole('link',{name:'EN – English',exact:true}).click();await page.waitForURL(origin+'/en/');
    report.language.noJavaScript='pass';
    for(const locale of Object.values(site)){
      try{await checkArchive(page,origin,locale);}catch(e){problems(locale.paths.archive,'archive navigation',e);}
    }
  }finally{await noJs.close();}
}

try {
  await mkdir(output,{recursive:true});
  await inventory(root);
  assert.ok(routes.size>0,'Build '+target+'/ before testing');
  assert.equal(assets.get('/').toString('utf8').includes('class="preview"'),!production,'Unexpected site mode in '+target);
  report.target=target;
  const selection=scope([...routes].sort());
  Object.assign(report,selection);
  console.log('Accessibility scope ('+target+'): '+selection.mode+' ('+selection.routes.length+'/'+routes.size+' pages): '+selection.reason);
  server=createServer((req,res)=>{
    const path=new URL(req.url,'http://127.0.0.1').pathname;
    const bytes=assets.get(path);
    if(!bytes){res.writeHead(404);res.end('Not found');return;}
    res.writeHead(200,{'Content-Type':typeFor(path),'Cache-Control':'no-store'});
    res.end(bytes);
  });
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  const origin='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch();
  if(selection.mode==='full'||selection.routes.some(r=>r==='/'||home(r))){
    try{await verifyLanguage(browser,origin);}catch(e){problems('/','language routing and storage',e);}
  }
  const context=await browser.newContext({viewport:normal,locale:'en-GB',bypassCSP:true});
  // No external requests; the static test server deliberately does not emulate
  // production response headers, TLS, caching or provider security challenges.
  await context.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
  const page=await context.newPage();
  page.setDefaultTimeout(5000);
  for(const route of selection.routes){
    const block=route==='/';
    const languageScript='**/assets/language.js';
    if(block)await page.route(languageScript,r=>r.abort());
    try{
      await load(page,origin,route,normal);
      await scan(page,route,'default');
      await geometry(page,route,'default');
      const disclosures=await page.locator('details').count()>0;
      if(await page.locator('.builder').count()){
        try{await checkBuilder(page,route);}catch(e){problems(route,'prompt builder',e);}
        await load(page,origin,route,normal);
      }
      if(await page.locator('.translation').count()){
        try{await checkTranslation(page,route);}catch(e){problems(route,'translation help',e);}
        await load(page,origin,route,normal);
      }
      if(await page.locator('.passage').count()){
        try{await checkPassage(page,route);}catch(e){problems(route,'passage study',e);}
        await load(page,origin,route,normal);
      }
      if(await page.locator('.what-if').count()){
        try{await checkWhatIf(page,route);}catch(e){problems(route,'thought experiment',e);}
        await load(page,origin,route,normal);
      }
      if(await page.locator('.question-page').count()){
        try{await checkQuestions(page,route);}catch(e){problems(route,'question choices',e);}
        await load(page,origin,route,normal);
      }
      if(home(route)){
        try{await keyboard(page,route);}catch(e){problems(route,'keyboard',e);}
        await load(page,origin,route,normal);
      }
      if(disclosures){
        await expand(page);
        await scan(page,route,'expanded');
        await geometry(page,route,'expanded');
      }
      await load(page,origin,route,narrow);
      if(disclosures)await expand(page);
      await geometry(page,route,'320px');
      // These are reflow and text-resize simulations, not native browser zoom.
      // Keep the folders expanded and exercise narrow widths and large text together.
      for(const width of [320,390]){
        await page.setViewportSize({...narrow,width});
        for(const percent of [125,150,200]){
          await page.evaluate(size=>{document.documentElement.style.fontSize=size+'%';},percent);
          await geometry(page,route,`${width}px-text${percent}`);
        }
      }
      await load(page,origin,route,normal);
      await page.addStyleTag({content:'html { font-size: 200% !important; }'});
      if(disclosures)await expand(page);
      await geometry(page,route,'text200');
      if(selection.mode==='full'){
        await load(page,origin,route,narrow);
        if(disclosures)await expand(page);
        await scan(page,route,'narrow');
        await load(page,origin,route,normal);
        await page.addStyleTag({content:'* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-bottom: 2em !important; }'});
        if(disclosures)await expand(page);
        await geometry(page,route,'text-spacing');
      }
    }catch(e){problems(route,'browser checks',e);}
    finally{if(block)await page.unroute(languageScript);}
  }
  await context.close();
}catch(e){problems(null,'setup',e);}
finally{
  await browser?.close();
  if(server)await new Promise(resolve=>server.close(resolve));
  report.elapsedSeconds=(Date.now()-began)/1000;
  report.notes.push('Automated rule checks and layout proxies only; not a screen reader speech test, native zoom or full WCAG evaluation. Incomplete axe items require human review. Live headers and storage behaviour are separate checks.');
  const violations=report.scans.reduce((sum,s)=>sum+s.violations.length,0);
  const incomplete=report.scans.reduce((sum,s)=>sum+s.incomplete.length,0);
  const layoutIssues=report.layouts.filter(x=>x.viewportOverflow>1||x.outside.length||x.clipped.length).length;
  report.summary={violations,incomplete,layoutIssues,errors:report.errors.length};
  await writeFile(join(output,'report.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({mode:report.mode,routes:report.routes.length,scans:report.scans.length,layouts:report.layouts.length,elapsedSeconds:report.elapsedSeconds,...report.summary},null,2));
  for(const s of report.scans)for(const v of s.violations)console.error(s.route+' '+s.state+' '+v.id+' '+JSON.stringify(v.nodes.map(n=>n.target)));
  for(const x of report.layouts)if(x.viewportOverflow>1||x.outside.length||x.clipped.length)console.error(x.route+' '+x.state+' '+JSON.stringify(x));
  for(const e of report.errors)console.error(JSON.stringify(e));
  if(violations||layoutIssues||report.errors.length||!report.scans.length)process.exitCode=1;
}

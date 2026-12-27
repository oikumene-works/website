// SPDX-License-Identifier: MPL-2.0
// Development-only audit of a deployed static website. No personal data,
// cookies or credentials are exported; only cookie/storage names are recorded.
import assert from 'node:assert/strict';
import { readFile,readdir,mkdir,writeFile } from 'node:fs/promises';
import { join,relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { site } from '../../src/content.mjs';
import { beforePaste } from '../../src/research-prompts.mjs';
import { productionRevision } from '../../scripts/site-files.mjs';
const repo=fileURLToPath(new URL('../../',import.meta.url));
const production=process.argv[3]==='--production';
if(process.argv.length!==(production?4:3))throw Error('Usage: node live-preview-check.mjs HTTPS_ORIGIN [--production]');
const root=join(repo,production?'dist':'public'),output=join(repo,'tools/accessibility/results');
const u=new URL(process.argv[2]??'');
const validHost=production?u.hostname==='oikumene.works':/^[a-z0-9-]+-website\.oikumene\.workers\.dev$/.test(u.hostname);
if(!validHost||u.protocol!=='https:'||u.port||u.href!==u.origin+'/')throw Error('The HTTPS origin must match the selected site mode');
const origin=u.origin;
const mode=production?'production':'preview';
const report={origin,mode,revision:productionRevision(),utc:new Date().toISOString(),pages:[],assets:[],externalLinks:[],browser:[],errors:[],review:[]};
const sourceLinks=new Set();
const seenLinks=new Set();
const escapeDecode=s=>s.replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"');
const cookieNames=h=>h.getSetCookie().map(s=>s.split('=',1)[0].trim());
function fail(message){report.errors.push(message);}
function review(message){report.review.push(message);}
async function files(dir){
 const out=[];
 for(const e of await readdir(dir,{withFileTypes:true})){
  const path=join(dir,e.name);if(e.isDirectory())out.push(...await files(path));else if(e.isFile())out.push(path);
 }
 return out;
}
async function check(path,isPage){
 const rel=relative(root,path),expected=await readFile(path);
 const route=rel==='404.html'?'/__oikumene_release_check_missing__':rel==='index.html'?'/':rel.endsWith('/index.html')?'/'+rel.slice(0,-'index.html'.length):'/'+rel;
 const item={route};(isPage?report.pages:report.assets).push(item);
 try{
  const res=await fetch(origin+route,{redirect:'manual',signal:AbortSignal.timeout(15000),headers:{'Cache-Control':'no-cache'}});
  item.status=res.status;item.cookies=cookieNames(res.headers);
  item.headers=Object.fromEntries(['content-type','x-robots-tag','content-security-policy','x-content-type-options','x-frame-options','referrer-policy','permissions-policy'].map(k=>[k,res.headers.get(k)]));
  item.identical=Buffer.from(await res.arrayBuffer()).equals(expected);
  if(res.status!==(rel==='404.html'?404:200))fail(route+' unexpected HTTP status '+res.status);
  if(!item.identical)fail(route+' body differs from checked-out static asset');
  if(item.cookies.length)review(route+' Set-Cookie names: '+item.cookies.join(', '));
  const type=item.headers['content-type']?.split(';')[0].trim().toLowerCase();
  const acceptable=isPage?['text/html']:({css:['text/css'],js:['text/javascript','application/javascript'],svg:['image/svg+xml'],txt:['text/plain'],xml:['application/xml','text/xml']})[rel.split('.').at(-1)];
  if(acceptable&&!acceptable.includes(type))fail(route+' unexpected content type '+type);
  if(isPage){
   const h=item.headers;
   for(const [k,v] of [['x-content-type-options','nosniff'],['x-frame-options','DENY'],['referrer-policy','no-referrer']])if(h[k]?.toLowerCase()!==v.toLowerCase())fail(route+' missing or unexpected '+k);
   // workers.dev may set just noindex in the header. Check both directives in the HTML.
   const robots=h['x-robots-tag']??'';
   const indexed=production&&rel!=='404.html';
   if(!production&&!robots.toLowerCase().split(',').map(s=>s.trim()).includes('noindex'))fail(route+' missing preview noindex header');
   if(indexed&&/\b(noindex|nofollow|none)\b/i.test(robots))fail(route+' unexpected production robots restriction');
   const tags=expected.toString('utf8').match(/<meta name="robots"[^>]*>/g)??[];
   assert.deepEqual(tags,indexed?[]:['<meta name="robots" content="noindex, nofollow">']);
   const csp=h['content-security-policy']?.split(';').map(d=>d.trim())??[];
   for(const directive of ["default-src 'none'","script-src 'self'","style-src 'self'","img-src 'self'","font-src 'self'","base-uri 'none'","form-action 'none'","frame-ancestors 'none'"])if(!csp.includes(directive))fail(route+' CSP missing '+directive);
   for(const feature of ['camera','microphone','geolocation'])if(!h['permissions-policy']?.includes(feature+'=()'))fail(route+' missing '+feature+' restriction');
   // The release tests resolve hreflang against the candidate. A new
   // preview page can legitimately have no live counterpart yet.
   const html=expected.toString('utf8').replace(/<link rel="alternate" hreflang="[^"]+" [^>]+>/g,'');
   for(const m of html.matchAll(/\bhref="(https?:\/\/[^"]+)"/g))seenLinks.add(escapeDecode(m[1]));
  }
 }catch(e){fail(route+' '+String(e.message));}
}
async function bounded(items,n,fn){
 let cursor=0;
 await Promise.all(Array.from({length:Math.min(n,items.length)},async()=>{while(cursor<items.length){const i=cursor++;await fn(items[i]);}}));
}
// Check the public URLs actually emitted in both release rights pages, even
// while the named preview still links to the branch. No GitHub token is used.
async function collectSourceLinks(){
 const github='https://github.com/oikumene-works/website/';
 for(const c of Object.values(site)){
  const rights=await readFile(join(repo,'dist',c.paths.rights.slice(1),'index.html'),'utf8');
  for(const path of ['tree/'+report.revision,'blob/'+report.revision+'/LICENSES/README.md','blob/'+report.revision+'/LICENSES/MPL-2.0.txt']){
   const url=github+path;
   assert.ok(rights.includes('href="'+url+'"'),'Build the current release before the audit. Missing '+url);
   sourceLinks.add(url);
  }
 }
}
async function external(link){
 const item={url:link,releaseSource:sourceLinks.has(link)};report.externalLinks.push(item);
 try{
  const res=await fetch(link,{redirect:'follow',signal:AbortSignal.timeout(15000),headers:{'User-Agent':'Oikumene-public-link-check/1.0'}});
  item.status=res.status;item.finalUrl=res.url;
  item.classification=res.ok?'reachable':[401,403,429,503].includes(res.status)?'restricted-or-temporarily-unavailable':res.status===404||res.status===410?'not-found':'review';
  await res.body?.cancel();
 }catch(e){item.classification='unverified';item.error=String(e.message);}
 if(item.classification!=='reachable')review('External link '+link+': '+item.classification+' '+(item.status??''));
 if(item.releaseSource&&(item.classification!=='reachable'||item.finalUrl!==link))review('Verify public access to release source '+link);
}
async function inspectTools(page,c,js,snapshot,item){
 const d=c.perspectives;
 const marker='Oikumene test 123';
 for(const id of [...d.topics,'builder']){
  const builder=id==='builder';
  const route=builder?c.paths.builder:d.path+d[id].slug+'/';
  const response=await page.goto(origin+route);
  assert.equal(response.status(),200);
  assert.equal(page.url(),origin+route);
  let requests=0;
  const count=req=>{if(/^https?:/.test(req.url()))requests++;};
  page.on('request',count);
  try{
   const prompt=async()=>builder
    ?(await page.locator('#promptText > :visible').allTextContents()).join('\n\n')
    :page.locator('.research pre').textContent();
   const initial=await prompt();
   assert.ok(initial.trim(),route+' missing prompt');
   if(!builder){
    await page.locator('.questions .answer > summary').first().click();
    assert.equal(await page.locator('.comparison:visible .aside').first().innerText(),d.editorial);
    assert.equal(await prompt(),initial,route+' answer changed the prompt');
    await page.locator('.prompt-help summary').click();
   }else if(js){
    await page.locator('#openGuide').click();
   }else{
    assert.ok(await page.locator('#fallback').isVisible());
   }
   if(!builder||js){
    const help=page.locator(builder?'#instructions':'.prompt-help');
    const step=help.locator('li').filter({hasText:beforePaste[c.locale]});
    assert.ok(await step.isVisible()&&(await step.innerText()).includes('Ctrl+V'),route+' missing paste guidance');
   }
   const copy=page.locator(builder?'#copy':'.copy-prompt');
   if(js){
    // Isolate automated copy checks from the operating system clipboard.
    await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{async writeText(text){window.testCopy=text;}}}));
    if(builder){
     await page.keyboard.press('Escape');
     await page.locator('#topic').fill(marker);
    }else{
     await page.locator('.prompt-custom summary').click();
     await page.locator('#own-request').fill(marker);
    }
    const text=await prompt();
    assert.ok(text.includes(marker)&&!text.includes(beforePaste[c.locale])&&!text.includes(d.editorial));
    await copy.click();
    assert.equal(await page.evaluate(()=>window.testCopy),text);
    if(builder){
     const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#save').click()]);
     assert.equal(await readFile(await download.path(),'utf8'),text);
     await download.delete();
    }
   }else{
    assert.ok(!await copy.isVisible());
    if(!builder)await page.locator('.prompt-text summary').click();
    assert.ok(await page.locator(builder?'#promptText':'.research pre').isVisible());
   }
   await snapshot(route);
   assert.equal(page.url(),origin+route);
   assert.equal(requests,0,route+' interaction caused a network request');
   item.steps.push(route+(js?' local editing and copy'+(builder?' and download':''):' manual text'));
  }finally{page.off('request',count);}
 }
}
async function inspect(browser,locale,js){
 const context=await browser.newContext({locale,javaScriptEnabled:js,viewport:{width:1280,height:800}});
 const item={locale,javaScript:js,steps:[],externalOrigins:[],storage:[]};report.browser.push(item);
 const external=new Set();
 context.on('request',req=>{try{const url=new URL(req.url());if(['http:','https:'].includes(url.protocol)&&url.origin!==origin)external.add(url.origin);}catch{}});
 try{
  const page=await context.newPage();page.setDefaultTimeout(10000);
  page.on('pageerror',()=>fail('Browser script error on '+new URL(page.url()).pathname));
  const expected=locale.startsWith('fi')?'/fi/':'/en/';
  const snapshot=async(label)=>{
   const values=js?await page.evaluate(async()=>({local:Object.keys(localStorage),session:Object.keys(sessionStorage),indexedDB:typeof indexedDB.databases==='function'?(await indexedDB.databases()).map(x=>x.name):null,cache:typeof caches==='object'?await caches.keys():null})):{};
   const cookies=(await context.cookies()).map(c=>({name:c.name,domain:c.domain,path:c.path,expires:c.expires,secure:c.secure,httpOnly:c.httpOnly,sameSite:c.sameSite}));
   item.storage.push({label,...values,cookies});
   if(values.local?.length||values.session?.length||values.indexedDB?.length||values.cache?.length||cookies.length)review(locale+' '+label+' observed browser storage, inspect report');
  };
  await page.goto(origin+'/',{waitUntil:'load'});
  if(js){
   await page.waitForURL(origin+expected);
   await snapshot('initial');
   const target=expected==='/fi/'?'/en/':'/fi/';
   await page.getByRole('link',{name:target==='/fi/'?'FI – Suomi':'EN – English',exact:true}).click();
   await page.waitForURL(origin+target);await snapshot('after-language-link');
   assert.equal(await page.evaluate(()=>localStorage.getItem('oikumene.language')),null,'new preference was saved');
   await page.goto(origin+'/');await page.waitForURL(origin+expected);await snapshot('repeat-root');
   await page.goto(origin+'/fi/');assert.equal(new URL(page.url()).pathname,'/fi/');
   await page.evaluate(()=>{localStorage.setItem('oikumene.language','fi');localStorage.setItem('oikumene.test-unrelated','keep');});
   await page.goto(origin+'/');await page.waitForURL(origin+expected);
   const result=await page.evaluate(()=>({old:localStorage.getItem('oikumene.language'),unrelated:localStorage.getItem('oikumene.test-unrelated')}));
   if(u.hostname.endsWith('.workers.dev'))assert.equal(result.old,null,'obsolete preview preference was not removed');
   else assert.equal(result.old,'fi','ordinary host unexpectedly changed legacy data');
   assert.equal(result.unrelated,'keep','unrelated storage changed');
   await page.evaluate(()=>{localStorage.removeItem('oikumene.test-unrelated');localStorage.removeItem('oikumene.language');});
   item.steps.push('browser preference, language link, repeat root, explicit route, obsolete-key behaviour');
   if(locale!=='de-DE')await inspectTools(page,site[expected.slice(1,3)],true,snapshot,item);
  }else{
   assert.equal(new URL(page.url()).pathname,'/');
   await page.getByRole('link',{name:'Suomi',exact:true}).click();await page.waitForURL(origin+'/fi/');
   await page.getByRole('link',{name:'EN – English',exact:true}).click();await page.waitForURL(origin+'/en/');
   item.steps.push('neutral root and both language links without JavaScript');
   for(const c of Object.values(site))await inspectTools(page,c,false,snapshot,item);
  }
  item.status='pass';
 }catch(e){item.status='fail';fail('Browser '+locale+' js='+js+' '+e.message);}
 finally{item.externalOrigins=[...external];if(external.size)fail('Unexpected external request origins: '+[...external].join(', '));await context.close();}
}
let browser;
try{
 await mkdir(output,{recursive:true});
 await collectSourceLinks();
 const all=await files(root);
 await bounded(all.filter(p=>p.endsWith('.html')),4,p=>check(p,true));
 await bounded(all.filter(p=>!p.endsWith('.html')&&!p.endsWith('/_headers')),4,p=>check(p,false));
 await bounded([...new Set([...seenLinks,...sourceLinks])].sort(),3,external);
 browser=await chromium.launch();
 for(const [locale,js] of [['en-GB',true],['fi-FI',true],['de-DE',true],['fi-FI',false]])await inspect(browser,locale,js);
}catch(e){fail('Audit setup: '+e.message);}
finally{
 await browser?.close();
 report.summary={pages:report.pages.length,assets:report.assets.length,identicalPages:report.pages.filter(x=>x.identical).length,identicalAssets:report.assets.filter(x=>x.identical).length,external:report.externalLinks.length,reachableExternal:report.externalLinks.filter(x=>x.classification==='reachable').length,browserPasses:report.browser.filter(x=>x.status==='pass').length,errors:report.errors.length,review:report.review.length};
 report.summary.siteLinks=seenLinks.size;
 report.summary.releaseSources=report.externalLinks.filter(x=>x.releaseSource&&x.classification==='reachable'&&x.finalUrl===x.url).length;
 await writeFile(join(output,'live-'+mode+'.json'),JSON.stringify(report,null,2)+'\n');
 console.log('LIVE_AUDIT_RESULT '+JSON.stringify(report.summary));
 console.log('LIVE_ROBOTS_HEADERS '+JSON.stringify([...new Set(report.pages.map(x=>x.headers?.['x-robots-tag']))]));
 console.log('LIVE_LINKS '+JSON.stringify(report.externalLinks));
 console.log('LIVE_BROWSER '+JSON.stringify(report.browser));
 console.log('LIVE_REVIEW '+JSON.stringify(report.review));
 console.log('LIVE_ERRORS '+JSON.stringify(report.errors));
 if(report.errors.length||!report.pages.length||report.browser.length!==4)process.exitCode=1;
}

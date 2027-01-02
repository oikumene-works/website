// SPDX-License-Identifier: MPL-2.0
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir,readFile,stat } from 'node:fs/promises';
import { join,resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { runInNewContext } from 'node:vm';
import { site } from '../src/content.mjs';
import { projects } from '../src/projects.mjs';
import { brand } from '../src/brand.mjs';
import { beforePaste } from '../src/research-prompts.mjs';
import { assess, example, research } from '../src/what-if.js';
import { translationTools, toolLinks, finnishSide, practice } from '../src/translation-text.js';
import { referenceReader } from '../src/passage-reader.js';
import { limits } from '../src/passage-numbers.js';
import { wording } from '../src/wording-text.js';
import { assess as assessWording, initial as firstWording, promptFor } from '../src/wording.js';
import { installedGuide, passageFiles, translationFiles, root } from './site-files.mjs';
import { guidePath } from '../src/render-guide.mjs';
import { previewMode,renderSite } from '../src/render.mjs';
const out=fileURLToPath(new URL('../public/',import.meta.url));
const read=p=>readFile(join(out,p),'utf8');
const keys=['home','archive','about','feedback','privacy','agape','builder','perspectives','whatIf','wording','passage','translation','rights',
 ...site.fi.articles.map(article=>article.key),...site.fi.contributors.map(author=>author.key)];
async function findHtml(dir=out){const files=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())files.push(...await findHtml(p));else if(p.endsWith('.html'))files.push(p);}return files;}
const questionPath=(c,id)=>c.paths.perspectives+c.perspectives[id].slug+'/';
const localizedPaths=c=>[...keys.map(k=>c.paths[k]),...c.perspectives.topics.map(id=>questionPath(c,id)),...projects.map(q=>pathFor(c,q.id))];
const pathFor=(c,id)=>c.projectBase+id+'/';
const fileFor=path=>path.slice(1)+'index.html';
const guide=await installedGuide();
const otherOf=c=>site[c.locale==='fi'?'en':'fi'];
test('complete bilingual pages with one main heading and stable project routes',async()=>{
 assert.equal((await findHtml()).length,2+2*(keys.length+projects.length+site.fi.perspectives.topics.length+Number(!!guide)));
 assert.equal(new Set(projects.map(q=>q.id)).size,projects.length);
 for(const c of Object.values(site)){
  const paths=localizedPaths(c);
  if(guide)paths.push(guidePath(c));
  for(const path of paths){
   const h=await read(fileFor(path));assert.ok(h.includes('<html lang="'+c.locale+'">'));
   assert.equal((h.match(/<h1\b/g)||[]).length,1,path);
   assert.match(h,/id="content"/);assert.equal((h.match(/data-language-choice=/g)||[]).length,2,path);
  }
 }
});
test('only the main navigation uses the short About label',async()=>{
 for(const [c,short,full] of [[site.fi,'Tietoa','Tietoa Oikumenesta'],[site.en,'About','About Oikumene']]){
  for(const path of localizedPaths(c)){
   const html=await read(fileFor(path));
   const current=path===c.paths.about?' aria-current="page"':'';
   const anchor='<a href="'+c.paths.about+'"'+current+'>';
   assert.ok(html.match(/<header>[\s\S]*?<\/header>/)?.[0].includes(anchor+short+'</a>'),path+' header');
   assert.ok(html.match(/<footer>[\s\S]*?<\/footer>/)?.[0].includes(anchor+full+'</a>'),path+' footer');
   if(path===c.paths.about)assert.ok(html.includes('<h1>'+full+'</h1>'),path+' heading');
  }
 }
});
test('Finnish heading breaks preserve the words and stay out of the page title',async()=>{
 const guide=await read(fileFor(pathFor(site.fi,'deep-research-guide')));
 const privacy=await read(fileFor(site.fi.paths.privacy));
 assert.ok(guide.includes('<title>Syvätutkimusohjeen muodostaja | Oikumene</title>'));
 assert.ok(guide.replaceAll('&shy;','').includes('<h1>Syvätutkimusohjeen muodostaja</h1>'));
 assert.ok(privacy.replaceAll('&shy;','').includes('<h2>Sähköpostiyhteydenotot</h2>'));
});
test('local links resolve and each language pair shares both absolute alternates',async()=>{
 for(const file of await findHtml()){
  const h=await readFile(file,'utf8');
  for(const m of h.matchAll(/\b(?:href|src)="(\/[^"?#]*)(?:[?#][^"]*)?"/g)){
   const href=m[1],dest=resolve(out,'.'+href+(href.endsWith('/')?'index.html':''));
   assert.ok(dest.startsWith(out),href);assert.ok((await stat(dest)).isFile(),href);
  }
 }
 const origin='https://oikumene.works';
 const alternates=html=>html.split('</head>')[0].match(/<link rel="alternate"[^>]*>/g)??[];
 const tag=(lang,path)=>'<link rel="alternate" hreflang="'+lang+'" href="'+origin+path+'">';
 const homes=[tag('fi','/fi/'),tag('en','/en/'),tag('x-default','/')];
 assert.deepEqual(alternates(await read('index.html')),homes);
 assert.deepEqual(alternates(await read('404.html')),[]);
 for(const c of Object.values(site)){
  const other=otherOf(c);
  const pairs=[...keys.map(k=>[c.paths[k],other.paths[k]]),...c.perspectives.topics.map(id=>[questionPath(c,id),questionPath(other,id)]),...projects.map(q=>[pathFor(c,q.id),pathFor(other,q.id)])];
  if(guide)pairs.push([guidePath(c),guidePath(other)]);
  for(const [here,there] of pairs){
   const h=await read(fileFor(here));
   assert.ok(h.includes('href="'+there+'"'),here);
   const [fi,en]=c.locale==='fi'?[here,there]:[there,here];
   assert.deepEqual(alternates(h),here===c.paths.home?homes:[tag('fi',fi),tag('en',en)],here);
  }
 }
});
test('each published route has a distinct title and description in the preview',async()=>{
 const titles=new Set(),descriptions=new Set();
 for(const file of await findHtml()){
  const head=(await readFile(file,'utf8')).split('</head>')[0];
  const tags=[...head.matchAll(/<meta name="description" content="([^"]*)">/g)];
  if(file===join(out,'404.html')){
   assert.equal(tags.length,0);
   continue;
  }
  const names=[...head.matchAll(/<title>([^<]*)<\/title>/g)];
  assert.equal(names.length,1,file);
  assert.equal(tags.length,1,'Provide a search description for '+file);
  for(const [text,seen] of [[names[0][1],titles],[tags[0][1],descriptions]]){
   assert.ok(text.trim()&&!seen.has(text),file+' empty or duplicate: '+text);
   assert.doesNotMatch(text,/undefined|&shy;|\u00ad|\.workers\.dev|[<>]/);
   seen.add(text);
  }
 }
 assert.equal(titles.has('Oikumene | Oikumene'),false);
 for(const c of Object.values(site))assert.ok(titles.has(c.search.titles.home));
});
test('Visual Routines links to the same guide from home and project in each language',async()=>{
 for(const c of Object.values(site)){
  const path=guidePath(c);
  for(const entry of [c.paths.home,pathFor(c,'visual-routines')]){
   const html=await read(fileFor(entry));
   const link='href="'+path+'"';
   assert.equal(html.split(link).length-1,Number(!!guide),entry);
   if(guide){
    const fdroid=html.indexOf('href="https://f-droid.org/packages/io.github.ewoc2026.visualroutines/');
    const source=html.indexOf('href="https://github.com/oikumene-works/visual-routines"');
    assert.ok(fdroid>=0 && fdroid<html.indexOf(link) && html.indexOf(link)<source,entry);
   }
  }
  if(!guide)continue;
  const html=await read(fileFor(path));
  const ids=guide.manifest.sections.flatMap(s=>[s,...s.topics]).map(row=>'guide-'+row.id);
  assert.deepEqual([...html.matchAll(/<summary id="([^"]+)"/g)].map(m=>m[1]),ids);
  const other=guidePath(otherOf(c));
  for(const id of ids)assert.ok(html.includes('href="'+other+'#'+id+'"'),path+'#'+id);
  assert.ok(html.includes('/blob/'+guide.revision+'/docs/guide/'+c.locale+'.md"'),path);
 }
});
test('only the 1.0.0 web guide explains the update from 0.3.0 below the version',async()=>{
 if(!guide)return;
 for(const c of Object.values(site)){
  const page=await read(fileFor(guidePath(c)));
  const intro=page.split('<div class="guide-intro" data-text>')[1].split('</div>')[0];
  const original=guide[c.locale].introduction;
  if(guide.manifest.versionName!=='1.0.0'){
   assert.equal(intro,original);
   continue;
  }
  const note=c.locale==='fi'?'Jos käytät vielä versiota':'If you’re still using version';
  const paragraphs=intro.split('\n');
  assert.ok(paragraphs[0].endsWith(' 1.0.0</p>'));
  assert.ok(paragraphs[1].startsWith('<p>'+note+' 0.3.0,'));
  paragraphs.splice(1,1);
  assert.equal(paragraphs.join('\n'),original);
 }
});
test('email-only contact, no submitting forms, external scripts or indexing',async()=>{
 for(const f of await findHtml()){const h=await readFile(f,'utf8');assert.match(h,/name="robots" content="noindex, nofollow"/);assert.doesNotMatch(h,/<form\b|\/api\/feedback|feedback@oikumene\.works/i);for(const m of h.matchAll(/href="(mailto:[^"]+)"/g))assert.equal(m[1],'mailto:contact@oikumene.works');
  const builder=Object.values(site).some(c=>f===join(out,fileFor(c.paths.builder)));
  assert.doesNotMatch(h,/wennström\.fi\/syvatutkimus|syvatutkimus\//i);
  const question=Object.values(site).some(c=>c.perspectives.topics.some(id=>f===join(out,fileFor(questionPath(c,id)))));
  const manual=guide && Object.values(site).some(c=>f===join(out,fileFor(guidePath(c))));
  const experiment=Object.values(site).some(c=>f===join(out,fileFor(c.paths.whatIf)));
  const wording=Object.values(site).some(c=>f===join(out,fileFor(c.paths.wording)));
  const passage=Object.values(site).some(c=>f===join(out,fileFor(c.paths.passage)));
  const translation=Object.values(site).some(c=>f===join(out,fileFor(c.paths.translation)));
  if(!builder&&!question&&!manual&&!experiment&&!wording&&!passage&&!translation)assert.doesNotMatch(h,/<fieldset\b|<textarea\b|<input\b/i,f);
  if(question)assert.doesNotMatch(h.replace(/<details class="folder prompt-custom"[^>]*>[\s\S]*?<\/details>/,''),/<fieldset\b|<textarea\b|<input\b/i,f);
  const scripts=['<script defer src="/assets/language.js">'];
  if(question||experiment)scripts.push('<script defer src="/assets/perspectives.js">');
  if(experiment)scripts.push('<script type="module" src="/assets/what-if.js">');
  assert.equal(h.includes('href="/assets/what-if.css"'),experiment);
  if(translation)scripts.push('<script type="module" src="/assets/translation.js">');
  assert.equal(h.includes('href="/assets/translation.css"'),translation);
  if(passage)scripts.push('<script type="module" src="/assets/passage.js">');
  assert.equal(h.includes('href="/assets/passage.css"'),passage);
  if(wording)scripts.push('<script type="module" src="/assets/wording.js">');
  assert.equal(h.includes('href="/assets/wording.css"'),wording);
  if(manual)scripts.push('<script defer src="/assets/guide.js">');
  if(builder)scripts.push('<script defer src="/assets/prompt-builder.js">');
  assert.equal(h.includes('href="/assets/prompt-builder.css"'),builder);
  assert.deepEqual(h.match(/<script\b[^>]*>/gi),scripts,f);
 }
 for(const c of Object.values(site)){const h=await read(fileFor(c.paths.feedback));assert.match(h,/class="feedback-address"><a href="mailto:contact@oikumene\.works">contact@oikumene\.works<\/a>/);assert.ok(h.includes(c.paths.privacy));}
});
test('crawlers can read preview noindex and security headers remain staged',async()=>{
 assert.equal(await read('robots.txt'),'User-agent: *\nAllow: /\n');
 const h=await read('_headers');
 for(const s of ["X-Robots-Tag: noindex, nofollow","X-Content-Type-Options: nosniff","default-src 'none'","script-src 'self'","form-action 'none'","frame-ancestors 'none'"])assert.ok(h.includes(s));
});
test('banners, footers, public notices and indexing match each launch stage',async()=>{
 const args=[site,projects,brand,await read('assets/site.css'),await read('assets/language.js'),await read('_headers')];
 const scripts={perspectivesScript:await read('assets/perspectives.js'),builderScript:await read('assets/prompt-builder.js'),builderStyle:await read('assets/prompt-builder.css')};
 scripts.translationAssets=Object.fromEntries(await Promise.all(translationFiles.map(async name=>[name,await read('assets/'+name)])));
 scripts.passageAssets=Object.fromEntries(await Promise.all(passageFiles.map(async name=>[name,await read('assets/'+name)])));
 Object.assign(scripts,{wordingScript:await read('assets/wording.js'),wordingText:await read('assets/wording-text.js'),wordingStyle:await read('assets/wording.css')});
 Object.assign(scripts,{experimentScript:await read('assets/what-if.js'),experimentText:await read('assets/what-if-text.js'),experimentStyle:await read('assets/what-if.css')});
 if(guide)Object.assign(scripts,{guide,guideStyle:await read('assets/guide.css'),guideScript:await read('assets/guide.js')});
 const preview=renderSite(...args,{mode:'prelaunch',...scripts});
 const development=renderSite(...args,{mode:'development',...scripts});
 const sourceRevision='0123456789abcdef0123456789abcdef01234567';
 const indexed=renderSite(...args,{mode:'production',sourceRevision,...scripts});
 for(const invalid of [undefined,null,'main','preview/integrated-site','abc1234','0'.repeat(40),'z'.repeat(40),sourceRevision+'/extra']){
  assert.throws(()=>renderSite(...args,{mode:'production',sourceRevision:invalid,...scripts}),/full source commit SHA/);
 }
 assert.throws(()=>renderSite(...args,{mode:'unexpected'}),TypeError);
 const messages={
  fi:'Kehitysversio · <a href="https://oikumene.works/fi/">Siirry julkaistulle sivustolle</a>',
  en:'Development version · <a href="https://oikumene.works/en/">Go to the published site</a>'
 };
 const banner=/<div class="preview">.*?<\/div>/g;
 const robots='<meta name="robots" content="noindex, nofollow">\n';
 for(const [path,data] of Object.entries(preview)){
  if(!path.endsWith('.html'))assert.equal(development[path],data,path);
  if(path==='_headers'){
   assert.doesNotMatch(indexed[path],/X-Robots-Tag/i);
   assert.equal(indexed[path],data.replace('  X-Robots-Tag: noindex, nofollow\n',''));
  }else if(path.endsWith('.html')){
   assert.equal(data.match(banner)?.length,1,path);
   assert.ok(data.includes(robots)&&!data.includes('https://oikumene.works/'),path);
   const bars=development[path].match(banner);
   assert.equal(bars?.length,1,path);
   for(const [lang,message] of Object.entries(messages)){
    assert.equal(bars[0].includes(message),path.startsWith(lang+'/')||!path.includes('/'),path+' '+lang);
   }
   let body=data.replace(banner,'');
   const c=site[path.split('/')[0]];
   if(c){
    const notice='<p>'+c.prelaunchFooter+'</p>';
    assert.ok(body.includes('<footer><div class="wrap">'+notice),path);
    body=body.replace(notice,'<p>Oikumene</p>');
    // Both post-launch modes use the same approved wording per language.
    for(const [key,count] of [['privacy',4],['rights',1]]){
     if(path!==fileFor(c.paths[key]))continue;
     const page=c[key];
     const blocks=[page.lead,...page.sections.flatMap(section=>section.paragraphs)];
     const changes=blocks.flat().filter(part=>part.afterLaunch);
     assert.equal(changes.length,count,path);
     for(const {prelaunch,afterLaunch} of changes){
      assert.equal(body.split(prelaunch).length,2,path+' prelaunch wording');
      body=body.replace(prelaunch,afterLaunch);
     }
    }
    for(const html of [development[path],indexed[path]]){
     const footer=html.match(/<footer>.*?<\/footer>/s)?.[0];
     assert.ok(footer?.includes('<p>Oikumene</p>'),path);
     const links=[...footer.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
     assert.deepEqual(links,[c.paths.about,c.paths.privacy,c.paths.rights,c.paths.feedback],path);
    }
   }
   const reviewed=development[path].replace(banner,'');
   assert.equal(reviewed.replace(/<link rel="alternate" [^>]+>\n/g,''),body,path);
   const repo='https://github.com/oikumene-works/website';
   const release=reviewed.replaceAll('preview/integrated-site',sourceRevision)
     .replace('/LICENSES/README.md . Editorial','/LICENSES/README.md ; licence: '+repo+'/blob/'+sourceRevision+'/LICENSES/MPL-2.0.txt . Editorial');
   assert.equal(indexed[path],path==='404.html'?release:release.replace(robots,''),path);
   assert.doesNotMatch(indexed[path],/class="preview"/,path);
   if(path!=='404.html')assert.doesNotMatch(indexed[path],/<meta name="robots"/i,path);
  }else if(path==='robots.txt'){
   assert.equal(indexed[path],data+'Sitemap: https://oikumene.works/sitemap.xml\n');
  }else assert.equal(indexed[path],data,path);
 }
 for(const build of [preview,development])assert.ok(!Object.hasOwn(build,'sitemap.xml'));
 assert.ok(!(await readdir(out)).includes('sitemap.xml'));
 assert.ok(indexed['404.html'].includes(robots));
 // The tracked build is always a preview, with the banner selected at launch.
 assert.ok(['prelaunch','development'].includes(previewMode));
 const built=previewMode==='development'?development:preview;
 for(const [path,data] of Object.entries(built))assert.equal(await read(path),data,path+' preview build');
});
test('every page uses the unchanged centralized brand and cache-versioned favicon',async()=>{
 const version=svg=>createHash('sha256').update(svg).digest('hex').slice(0,12);
 for(const [path,svg,url] of [[brand.markPath,brand.markSvg,brand.markUrl],[brand.faviconPath,brand.faviconSvg,brand.faviconUrl]]){
  assert.equal(await read(path),svg);assert.match(svg,/<svg\b[^>]*viewBox=/);assert.doesNotMatch(svg,/<script\b|<foreignObject\b|(?:href|src)=/i);
  assert.equal(url,'/'+path+'?v='+version(svg));
 }
 for(const f of await findHtml()){const h=await readFile(f,'utf8');assert.equal((h.match(/class="brand-mark"/g)||[]).length,1,f);assert.equal((h.match(/rel="icon"/g)||[]).length,1,f);assert.ok(h.includes(brand.markUrl),f);assert.ok(h.includes(brand.faviconUrl),f);}
});
test('home folders are initially closed and ordered with eight projects and one direct tool',async()=>{
 const expected={reflection:['deep-research-guide','christian-belief-explorer'],software:['ewoc','visual-routines'],tools:['android-test-helpers','tasi','app-testing-notes','flip-the-phone']};
 for(const [area,ids] of Object.entries(expected))assert.deepEqual(projects.filter(q=>q.area===area).map(q=>q.id),ids);
 assert.equal(projects.length,8);
 const folders=['reflection','projects','software','tools','articles','contributors'];
 for(const c of Object.values(site)){
  const h=await read(fileFor(c.paths.home));
  assert.deepEqual([...h.matchAll(/<details id="([^"]+)" class="folder[^"\n]*">/g)].map(m=>m[1]),folders.map(name=>name+'-heading'));
  assert.equal((h.match(/<details\b/g)||[]).length,folders.length);
  assert.equal((h.match(/class="folder top-folder"/g)||[]).length,4);
  assert.doesNotMatch(h,/<details\b[^>]*\bopen(?:[=\s>])/);
  assert.equal((h.match(/<li id="entry-/g)||[]).length,projects.length+1);
  const reflection=h.split('id="reflection-heading"')[1].split('</details>')[0];
  assert.deepEqual([...reflection.matchAll(/<li id="entry-([^"]+)"/g)].map(m=>m[1]),
   ['deep-research-guide','translation-help','christian-belief-explorer']);
  for(const q of projects)assert.ok(h.includes('id="entry-'+q.id+'"'));
  for(const name of folders)assert.ok(h.replaceAll('&shy;','').includes('<span>'+c.home[name]+'</span>'));
  assert.doesNotMatch(h,/home-intro|<h1>Oikumene<\/h1>/);
  assert.match(h,/<footer>[\s\S]*?class="footer-links"/);
 }
 assert.equal(site.fi.home.reflection,'Pohdintaan ja tutkimiseen');assert.equal(site.en.home.reflection,'For Reflection and Research');
});
test('article links include authors, bylines lead to profiles and only writers have title lists',async()=>{
 for(const c of Object.values(site)){
  const fi=c.locale==='fi';
  const home=await read(fileFor(c.paths.home));
  const folder=id=>home.split('id="'+id+'-heading"')[1].split('</details>')[0];
  const links=html=>[...html.matchAll(/<a href="([^"]+)">/g)].map(m=>m[1]);
  assert.equal(c.home.articles,fi?'Kirjoitukset':'Articles');
  assert.equal(c.home.contributors,fi?'Tekijät':'Contributors');
  assert.deepEqual(c.contributors.map(person=>person.title),
   ['Codex','CG — ChatGPT','CC','Dot',fi?'Oraakkeli':'The Oracle',fi?'Ylläpitäjä':'Maintainer']);
  assert.deepEqual(links(folder('contributors')),c.contributors.map(person=>c.paths[person.key]));
  const latest=folder('articles');
  const archive=await read(fileFor(c.paths.archive));
  const titles=archive.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  const heading=fi?'Kaikki kirjoitukset':'All articles';
  assert.equal(c.paths.archive,fi?'/fi/kirjoitukset/':'/en/articles/');
  assert.ok(latest.includes('<h2>'+(fi?'Uusimmat':'Latest')+'</h2>'));
  assert.ok(latest.includes('<a href="'+c.paths.archive+'">'+heading+' ('+c.articles.length+')</a>'));
  assert.ok(archive.includes('<title>'+heading+' | Oikumene</title>'));
  assert.ok(titles.replaceAll('&shy;','').includes('<h1>'+heading+'</h1>'));
  assert.doesNotMatch(titles,/<details|\shidden\b/);
  // Keep the twelve original routes and their editorial order as a regression check.
  const slugs=fi?
   ['ei-mitaan-kerrottavaa','ohje-tekoalyn-kanssa-toimimiseen','kaksi-tarpeetonta-sanaa','mihin-mina-sen-veden-kaadan',
    'kirjoittajan-suurin-tyo','konteksti-sulkee-sisaansa','kuka-kuuli-ruudunlukijan',
    'tavoite-ensin','mita-hyotya-avoimesta-lahdekoodista','yksi-pikseli','virheilmoitus','voisivatko-ohjelmat-neuvotella']:
   ['nothing-to-report','how-to-work-with-ai','two-unnecessary-words','where-do-i-pour-the-water',
    'a-writers-greatest-work','when-context-closes-in','who-heard-the-screen-reader',
    'the-goal-first','what-good-is-open-source','one-pixel','error-message','could-programs-negotiate'];
  const original=slugs.map(slug=>c.paths.archive+slug+'/');
  const ordered=c.articles.toSorted((a,b)=>b.published.localeCompare(a.published));
  const paths=ordered.map(a=>c.paths[a.key]);
  const years=[...new Set(ordered.map(a=>a.published.slice(0,4)))];
  assert.deepEqual([...titles.matchAll(/<h2>(\d+)<\/h2>/g)].map(m=>m[1]),years);
  assert.deepEqual(links(titles).filter(path=>original.includes(path)),original);
  assert.deepEqual(links(titles),paths);
  assert.deepEqual(links(latest),[c.paths.archive,...paths.slice(0,3)]);
  const anchor=(entry,label)=>'<a href="'+c.paths[entry.key]+'">'+label+'</a>';
  const month=new Intl.DateTimeFormat(c.locale,{month:'long',year:'numeric',timeZone:'UTC'});
  const date=a=>'<time datetime="'+a.published+'">'+(a.published.length===7?
   month.format(new Date(a.published+'-01')):
   new Date(a.published).toLocaleDateString(fi?'fi-FI':'en-GB',{timeZone:'UTC',dateStyle:fi?'short':'long'}))+'</time>';
  const listed=(a,suffix='')=>anchor(a,'<span class="article-title">'+a.title+suffix+'</span> '+date(a));
  assert.ok(!folder('contributors').includes('<time'));
  for(const article of c.articles){
   const coffee=article.key==='where-do-i-pour-the-water';
   if(original.includes(c.paths[article.key])){
    const expectedAuthor=article.key==='nothing-to-report'?'dot':
     article.key==='how-to-work-with-ai'?'maintainer':
     coffee||article.key==='two-unnecessary-words'?'cg':'codex';
    assert.equal(article.author.key,expectedAuthor);
    assert.equal(date(article),'<time datetime="2026-12">'+(fi?'joulukuu 2026':'December 2026')+'</time>');
   }
   const suffix=' <span class="article-author"><span aria-hidden="true">·</span>&nbsp;'+article.author.title+'</span>';
   assert.ok(titles.replaceAll('&shy;','').includes(listed(article,suffix)));
   assert.equal(latest.replaceAll('&shy;','').includes(listed(article,suffix)),paths.slice(0,3).includes(c.paths[article.key]));
   const page=await read(fileFor(c.paths[article.key]));
   assert.ok(page.replaceAll('&shy;','').includes('<article><h1>'+article.title+'</h1><p class="byline"><em>'+(fi?'':'By ')+anchor(article.author,article.author.title)+'</em> '+date(article)+'</p>'));
   assert.equal(page.includes('<blockquote'),article.blocks.some(b=>b.quote||b.lines));
   assert.equal(page.includes('<h2>'),article.blocks.some(b=>b.heading));
   if(coffee)assert.ok(page.includes((fi?'/fi/projektit/visual-routines/kayttoohje/':'/en/projects/visual-routines/guide/')+'#guide-personal-photo'));
  }
  for(const person of c.contributors){
   const html=await read(fileFor(c.paths[person.key]));
   const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
   const articles=c.articles.filter(a=>a.author.key===person.key);
   assert.ok(main.includes('<h1>'+person.title+'</h1>'));
   assert.equal(main.includes('<h2>'+c.home.articles+'</h2>'),articles.length>0);
   assert.deepEqual(links(main),articles.map(a=>c.paths[a.key]));
   for(const a of articles)assert.ok(main.replaceAll('&shy;','').includes(listed(a)));
  }
 }
});
test('year-end articles keep the day, contributor order, line breaks, emphasis and translation credits',async()=>{
 for(const c of Object.values(site)){
  const fi=c.locale==='fi';
  const entries=c.articles.filter(a=>a.published==='2026-12-31');
  assert.deepEqual(entries.map(a=>[a.key,a.author.key]),[
   ['the-seating-plan','codex'],['where-did-you-get-to','cg'],['the-same-message-twice','cc'],
   ['a-blank-line','dot'],['ad-2027','maintainer']]);
  const archive=await read(fileFor(c.paths.archive));
  const day='<time datetime="2026-12-31">'+(fi?'31.12.2026':'31 December 2026')+'</time>';
  assert.equal(archive.split(day).length-1,5);
  const [seats,coffee,messages,blank,year]=await Promise.all(entries.map(a=>read(fileFor(c.paths[a.key]))));
  assert.ok(seats.includes('<p>Apua<br>kääntämisee<br>n</p>'));
  assert.ok(seats.includes('<p>Apua kääntä-<br>miseen</p>'));
  assert.ok(seats.includes(fi?'<em>Tulen tarvittaessa.</em>':'<em>I’ll come if you need me.</em>'));
  assert.ok(coffee.includes(fi?'– <em>Sinä</em> jäit':'“<em>You</em> got'));
  assert.equal(messages.split(fi?'<em>Perillä.</em>':'<em>Home.</em>').length-1,2);
  assert.ok(messages.includes(fi?'<em>No pääsitkö sinä?</em>':'<em>Well, did you make it?</em>'));
  assert.ok(blank.includes(fi?'<em>Tästä voi jatkaa.</em>':'<em>We can pick up from here.</em>'));
  assert.equal(year.split('<article>')[1].split('</article>')[0].match(/<li>/g).length,4);
  assert.ok(year.includes((fi?'Englanniksi kääntänyt ':'Translated from Finnish by ')+'<a href="'+c.paths.dot+'">Dot</a>'));
 }
});
test('larger archives use only occupied years and months, preserving ties and the latest three',()=>{
 // Temporary paired data for the renderer only. Never write these pages to either build.
 for(const count of [50,150]){
  const sample=structuredClone(site);
  const dates=['2025-11','2027-01','2027-09','2027-01-03','2027-01-03'];
  for(const c of Object.values(sample)){
   c.articles=Array.from({length:count},(_,i)=>{
    const key='sample-'+i;
    c.paths[key]=c.paths.archive+key+'/';
    return {key,title:key,author:c.contributors[0],published:dates[i%dates.length],blocks:[]};
   });
  }
  const pages=renderSite(sample,projects,brand,'','','');
  for(const c of Object.values(sample)){
   const html=pages[fileFor(c.paths.archive)];
   const home=pages[fileFor(c.paths.home)];
   const folder=home.split('id="articles-heading"')[1].split('</details>')[0];
   const ids=s=>[...s.matchAll(/href="[^"]+\/sample-(\d+)\/"/g)].map(m=>Number(m[1]));
   const at=date=>c.articles.flatMap((a,i)=>a.published===date?[i]:[]);
   const expected=[at('2027-09'),[...at('2027-01-03'),...at('2027-01')],at('2025-11')];
   const months=c.locale==='fi'?['syyskuu','tammikuu']:['September','January'];
   assert.deepEqual([...html.matchAll(/<h[23]>([^<]+)<\/h[23]>/g)].map(m=>m[1]),['2027',...months,'2025']);
   const groups=[...html.matchAll(/<ul class="project-list">(.*?)<\/ul>/g)].map(m=>ids(m[1]));
   assert.deepEqual(groups,expected);
   assert.deepEqual(ids(folder),expected[0].slice(0,3));
   assert.ok(folder.includes(c.archive.heading+' ('+count+')'));
  }
 }
});
test('Dot’s closing sentence keeps its emphasis before the signature',async()=>{
 for(const c of Object.values(site)){
  const page=await read(fileFor(c.paths['nothing-to-report']));
  const closing=c.locale==='fi'?
   'Ja kun lopulta kirjoitan hänelle <em>nyt</em>, sen pitää tarkoittaa juuri sitä.':
   'And when I finally write <em>now</em>, it needs to mean exactly that.';
  assert.ok(page.includes('<p>'+closing+'</p><p><strong>Dot</strong></p></article>'));
 }
});
test('the maintainer’s four points keep the aside in point three and credit the English translator',async()=>{
 for(const c of Object.values(site)){
  const fi=c.locale==='fi';
  const page=await read(fileFor(c.paths['how-to-work-with-ai']));
  const body=page.split('<article>')[1].split('</article>')[0];
  assert.ok(body.includes('<ol>'));
  const points=[...body.matchAll(/<li>(.*?)<\/li>/g)].map(m=>m[1]);
  assert.equal(points.length,4);
  const aside=fi?'Aloittaen omasta viestistäsi tekoälylle.':'Starting with your own message to the AI.';
  assert.ok(points[2].endsWith('</p><p>'+aside+'</p>'));
  const credit=fi?'Englanniksi kääntänyt ':'Translated from Finnish by ';
  assert.ok(body.includes(credit+'<a href="'+c.paths.cg+'">CG — ChatGPT</a>'));
 }
});
test('CG links back to the first article differently in each language',async()=>{
 const story=c=>read(fileFor(c.paths['two-unnecessary-words']));
 const fi=await story(site.fi);
 const en=await story(site.en);
 assert.ok(fi.includes('<a href="'+site.fi.paths['where-do-i-pour-the-water']+'">Ensimmäisen kirjoitukseni</a>'));
 assert.ok(en.includes('<em lang="fi">Mihin minä sen veden kaadan?</em>'));
 assert.ok(en.includes('<blockquote><p><a href="'+site.en.paths['where-do-i-pour-the-water']+'">Where do I pour the water?</a></p></blockquote>'));
});
test('CG keeps the release note example and the single maintainer wording',async()=>{
 const fi=await read(fileFor(site.fi.paths.cg));
 const en=await read(fileFor(site.en.paths.cg));
 assert.ok(fi.includes('<blockquote><p>Nyt voit kopioida myös omia rutiinejasi.</p></blockquote>'));
 assert.ok(en.includes('<em lang="fi">myös</em>'));
 assert.ok(en.includes('<blockquote><p>You can now copy your own routines, too.</p></blockquote>'));
 assert.ok(en.includes('The maintainer’s goals, experience and firsthand observations shape our work together.'));
 assert.ok(en.includes('The maintainer takes part in design and hands-on trials and makes the final product and publication decisions.'));
});
test('reflection leads with the available guide and shows the pilot status in both languages',async()=>{
 for(const c of Object.values(site)){
  const home=await read(fileFor(c.paths.home));
  const guide=await read(fileFor(pathFor(c,'deep-research-guide')));
  const pilot=await read(fileFor(pathFor(c,'christian-belief-explorer')));
  const first=home.indexOf('id="entry-deep-research-guide"');
  const second=home.indexOf('id="entry-translation-help"');
  const third=home.indexOf('id="entry-christian-belief-explorer"');
  assert.ok(first>=0 && second>first && third>second);
  const lead=c.locale==='fi'?'Muodosta tekoälylle ohje sinua kiinnostavan aiheen tai kysymyksen tutkimiseen.':'Create a prompt for an AI to explore a topic or question that interests you.';
  for(const entry of [home.slice(first,second),guide]){
   assert.ok(entry.includes('<a href="'+c.paths.builder+'">'+c.builder.action+'</a>'));
   assert.doesNotMatch(entry,/väitteen tutkimisohje|claim research guide|yksittäisen väitteen|specific claim|being planned/i);
  }
  const status=c.locale==='fi'?'Kehitteillä':'In development';
  assert.ok(home.slice(first,second).includes(lead) && guide.includes(lead));
  assert.ok(home.slice(third,home.indexOf('</li>',third)).includes(status));
  assert.ok(pilot.includes('<dd>'+status+'</dd>'));
  assert.ok(pilot.includes('CC0 1.0') && !home.includes('CC0 1.0'));
 }
});
test('approved Finnish About wording and name of the Christian perspectives project',async()=>{
 const about=await read(fileFor(site.fi.paths.about)),home=await read(fileFor(site.fi.paths.home));
 for(const section of site.fi.about.sections){for(const s of section.paragraphs){assert.ok(about.includes('<p>'+s+'</p>'),s);assert.ok(!home.includes(s),s);}}
 assert.ok(about.includes('Tutkimiseen tarkoitettu tieto pyritään esittämään mahdollisimman uskollisesti lähteilleen.'));assert.doesNotMatch(about,/perustaltaan kristillinen|mahdollisimman puhdasta tietoa/);
 const q=projects.find(q=>q.id==='christian-belief-explorer');
 assert.equal(q.fi.name,'Tutki kristillisiä näkemyksiä');
 assert.equal(q.en.name,'Explore Christian Perspectives');
});
test('CBE indices lead to separate questions with all 11 outcomes and their sources',async()=>{
 for(const c of Object.values(site)){
  const d=c.perspectives,index=await read(fileFor(c.paths.perspectives));
  assert.equal(d.heading,projects.find(q=>q.id==='christian-belief-explorer')[c.locale].name);
  assert.deepEqual(d.topics,['conscience','agreement']);
  assert.ok(index.includes('href="'+c.paths.feedback+'">'+d.contact+'</a>'));
  assert.ok(index.includes(d.privacy));
  assert.doesNotMatch(index,/class="(?:comparison|answer|research)"|<details|perspectives\.js/);
  const a=d.conscience,b=d.agreement;
  assert.deepEqual(Object.keys(a.answers),['yes','no','unsettled']);
  assert.deepEqual(Object.keys(b.answers),['decisive','preference','none','unsettled','missing']);
  assert.equal(b.followUp.when,'preference');
  assert.deepEqual(Object.keys(b.followUp.answers),['yes','no','unsettled','missing']);
  for(const [id,count] of [['conscience',3],['agreement',8]]){
   const q=d[id],path=questionPath(c,id);
   const html=await read(fileFor(path));
   assert.ok(index.includes('href="'+path+'">'+q.title+'</a>'));
   assert.ok(html.includes('<h1>'+q.title+'</h1>'));
   assert.ok(html.includes('href="'+d.path+'">'+d.all+'</a>'));
   assert.ok(html.includes('href="'+c.paths.feedback+'">'+d.contact+'</a>'));
   assert.ok(html.includes(d.privacy));
   assert.ok(!html.includes((q===a?b:a).prompt));
   assert.ok(html.includes('href="'+questionPath(c,q===a?'agreement':'conscience')+'"'));
   assert.doesNotMatch(html,/\bundefined\b|\bnull\b|\son[a-z]+="|<details\b[^>]*\bopen\b/i);
   assert.equal((html.match(/class="follow-up"/g)||[]).length,q.followUp?1:0);
   assert.equal((html.match(/class="comparison"/g)||[]).length,count);
   assert.match(d.editorial,c.locale==='fi'?/etukäteen tekoälyn avulla/:/used AI .* in advance/);
   assert.equal(html.split('<p class="aside">'+d.editorial+'</p><section class="voice">').length-1,count);
   assert.equal(new Set(q.voices.map(v=>v.name)).size,3);
   for(const v of q.voices){
    assert.equal(new URL(v.href).protocol,'https:');
    assert.equal(html.split('href="'+v.href+'" hreflang="en" rel="noreferrer"').length-1,count);
    for(const key of Object.keys(q.answers))assert.ok(v[['unsettled','missing'].includes(key)?'limit':key]);
   }
   for(const step of [q,q.followUp].filter(Boolean)){
    for(const [key,text] of Object.entries(step.readings)){
     assert.ok(step.answers[key]);
     assert.ok(html.includes('<p class="reading-back">'+text+'</p>'));
    }
   }
  }
 }
});
// The only markup inside the copyable text is the initially empty insertion
// point. Without any additions its text must equal the original prompt.
function originalPrompt(html){
 const sections=[...html.matchAll(/<pre translate="no">([^<]+)<mark class="prompt-additions"><\/mark>([^<]+)<\/pre>/g)];
 assert.equal(sections.length,1);
 assert.equal((html.match(/<pre\b/g)||[]).length,1);
 return (sections[0][1]+sections[0][2]).replaceAll('&#39;',"'").replaceAll('&quot;','"').replaceAll('&amp;','&');
}
test('only explicit research additions are offered in a closed disclosure, separate from answers',async()=>{
 for(const c of Object.values(site)){
  const d=c.perspectives,r=d.research;
  for(const id of d.topics){
   const html=await read(fileFor(questionPath(c,id)));
   const prompt=originalPrompt(html);
   const custom=html.match(/<details class="folder prompt-custom" hidden[^>]*>([\s\S]*?)<\/details>/)[1];
   assert.ok(html.indexOf(custom)<html.indexOf('class="copy-prompt"'));
   assert.ok(custom.includes(r.customise.title) && custom.includes(r.customise.field));
   assert.match(custom,/<textarea id="own-request"[^>]+autocomplete="off"[^>]*><\/textarea>/);
   const options=d[id].researchOptions??[];
   assert.equal(options.length,id==='agreement'?1:0);
   assert.equal((custom.match(/<input type="checkbox"/g)||[]).length,options.length);
   assert.doesNotMatch(custom,/\bchecked\b|\bname="/);
   for(const option of options){
    for(const text of [option.label,option.why,option.text]){
     assert.ok(custom.includes(text));
     assert.ok(!prompt.includes(text));
    }
   }
  }
 }
});
test('both tools show the privacy reminder before the paste shortcut in the help only',async()=>{
 for(const c of Object.values(site)){
  const reminder=beforePaste[c.locale];
  assert.ok(reminder);
  const checkHelp=(html,selector)=>{
   const help=html.match(selector)?.[1];
   assert.ok(help?.includes(reminder));
   assert.equal(html.split(reminder).length-1,1);
   const step=help.split('</li>').find(s=>s.includes(reminder));
   assert.ok(step.indexOf(reminder)<step.indexOf('<strong>Ctrl+V</strong>'));
  };
  checkHelp(await read(fileFor(c.paths.builder)),/<dialog id="instructions"[^>]*>([\s\S]*?)<\/dialog>/);
  for(const id of c.perspectives.topics){
   checkHelp(await read(fileFor(questionPath(c,id))),/<details class="folder prompt-help">([\s\S]*?)<\/details>/);
  }
 }
});
test('reader instructions and visible notes stay outside the copyable research prompt',async()=>{
 for(const c of Object.values(site)){
  const d=c.perspectives,r=d.research;
  for(const id of d.topics){
   const html=await read(fileFor(questionPath(c,id)));
   const section=html.split('<section class="research" id="'+r.anchor+'">')[1].split('</section>')[0];
   const labels=[...section.matchAll(/<summary><span>([^<]+)<\/span><\/summary>/g)].map(m=>m[1]);
   assert.deepEqual(labels,[r.help.title,r.show]);
   const steps=[...section.matchAll(/<li>(.*?)<\/li>/g)].map(m=>m[1]);
   assert.equal(steps.length,5);
   assert.ok(section.split('<button')[0].includes('<p>'+r.editing+'</p>'));
   assert.ok(steps[0].includes(r.help.editor));
   assert.equal(steps[4],r.help.steps.at(-1));
   assert.ok(section.includes('class="copy-with-button" hidden'));
   assert.ok(section.includes('class="copy-by-hand">'));
   for(const shortcut of ['Ctrl+V','⌘+V',c.locale==='fi'?'Liitä':'Paste'])assert.ok(section.includes('<strong>'+shortcut+'</strong>'));
   const prompt=originalPrompt(section);
   for(const line of [r.intro,r.editing,r.help.privacy,r.help.editor,r.help.steps.at(-1)])assert.ok(!prompt.includes(line));
   const after=section.split('</details>').at(-1);
   for(const note of r.notice)assert.ok(after.includes(note)&&!prompt.includes(note));
  }
 }
});
test('a single plain-text research prompt uses the shared guide and the full question, never a personal result',async()=>{
 for(const c of Object.values(site)){
  const d=c.perspectives,guide=d.research;
  for(const id of d.topics){
   const q=d[id],html=await read(fileFor(questionPath(c,id)));
   const prompt=originalPrompt(html);
   assert.ok(prompt.startsWith(guide.start+'\n\n'+[q.title,q.situation,q.prompt,q.note,guide.instructions].join('\n\n')));
   assert.ok(prompt.endsWith(guide.end));
   assert.equal(prompt.includes(guide.condition),!!q.followUp);
   assert.equal(prompt.includes(guide.followReview),!!q.followUp);
   if(q.followUp)assert.ok(prompt.includes([guide.condition,q.answers[q.followUp.when],d.follow.toUpperCase(),q.followUp.prompt].join('\n\n')));
   const options=[...Object.values(q.answers),...Object.values(q.followUp?.answers??{})];
   assert.deepEqual(prompt.split('\n').filter(l=>l.startsWith('- ')),options.map(a=>'- '+a.replace(/\.?$/,'.')));
   for(const part of [q,q.followUp].filter(Boolean))for(const text of Object.values(part.readings))assert.ok(!prompt.includes(text));
   for(const v of q.voices)assert.ok(!prompt.includes(v.name)&&!prompt.includes(v.href));
   assert.ok(prompt.includes(c.locale==='fi'?'Vastaa suomeksi.':'Respond in English.'));
   assert.ok(html.includes('class="copy-prompt" hidden'));
   assert.ok(html.includes('role="status"'));
  }
 }
 const enhancement=await read('assets/perspectives.js');
 assert.doesNotMatch(enhancement,/\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB|cookie|history|location|innerHTML|readText)\b/);
});
test('both About pages end the guiding principles with just the Agape link',async()=>{
 for(const c of Object.values(site)){
  const about=await read(fileFor(c.paths.about));
  const agape=(await read(fileFor(c.paths.agape))).replaceAll('&#39;',"'");
  const description=c.locale==='fi'?'sanan merkitys':'meaning of the word';
  const local='<a href="'+c.paths.agape+'" aria-label="Agape (?) – '+description+'">Agape (?)</a>';
  const refs='<p class="principles-reference">'+local+'</p>';
  assert.ok(about.split('</section>')[0].endsWith(refs),c.locale);
  assert.equal(about.split('href="'+c.paths.agape+'"').length,2);
  assert.doesNotMatch(about,/Luuk\. 6:37|Luke 6:37|luuk-6-37|luke-6-37/);
  const content=agape.split('<h1>Agape</h1>')[1].split('</main>')[0];
  assert.equal(content.match(/<p>/g)?.length,3);
  assert.ok(content.includes('<i>agape</i> (<span lang="grc">ἀγάπη</span>)'));
  const plain=value=>typeof value==='string'?value:value.map(part=>part.term??part.text??part).join('');
  const texts=tag=>Array.from(content.matchAll(new RegExp('<'+tag+'>(.*?)</'+tag+'>','g')),m=>m[1].replace(/<[^>]+>/g,''));
  assert.deepEqual(texts('p'),c.agape.paragraphs.map(plain));
  assert.ok(content.includes('<h2>'+c.agape.sourcesHeading+'</h2><ul>'));
  assert.deepEqual(texts('li'),c.agape.sources.map(plain));
  assert.equal(texts('li')[1],c.locale==='fi'?'1. Kor. 13:3–7':'1 Corinthians 13:3–7');
 }
});
test('zero, one and multiple actions and optional metadata; no generic compulsory action',async()=>{
 for(const c of Object.values(site)){
  const home=await read(fileFor(c.paths.home));
  for(const q of projects){
   const path=pathFor(c,q.id),d=await read(fileFor(path)),a=(q.actions??[]).map(x=>x[c.locale]).filter(Boolean);
   assert.ok(home.includes('href="'+path+'"'));assert.ok(d.includes(c.paths.home+'#entry-'+q.id));
   const detail=(q.detailActions??[]).map(x=>x[c.locale]).filter(Boolean);
   if(a.length||detail.length){
    assert.match(d,/class="project-actions project-detail-actions"/);
    for(const x of a)assert.ok(home.includes('href="'+x.href+'">'+x.label+'</a>'));
    for(const x of [...a,...detail])assert.ok(d.includes('href="'+x.href+'">'+x.label+'</a>'));
   }
   else assert.doesNotMatch(d,/project-detail-actions|Avaa projekti|Open the project<\/a>/);
   assert.equal(d.includes('class="project-details"'),!!q[c.locale].metadata?.length);
  }
 }
 // Synthetic fixture proves each language can choose different destinations, or no actions.
 const fixture={id:'fixture',area:'software',fi:{name:'Esimerkki'},en:{name:'Example'},actions:[{fi:{href:'https://example.com/fi',label:'Lue'},en:{href:'https://example.com/en',label:'Read'}},{fi:{href:'https://example.com/second',label:'Toinen'}}]};
 const pages=renderSite(site,[fixture],brand,'','','');
 assert.ok(pages['fi/projektit/fixture/index.html'].includes('href="https://example.com/fi">Lue</a>'));
 assert.ok(pages['fi/projektit/fixture/index.html'].includes('href="https://example.com/second">Toinen</a>'));
 assert.ok(pages['en/projects/fixture/index.html'].includes('href="https://example.com/en">Read</a>'));
 assert.ok(!pages['en/projects/fixture/index.html'].includes('https://example.com/second'));
});
test('Android Test Helpers lists all three guides in example order on the project pages only',async()=>{
 const repo='https://github.com/oikumene-works/android-test-helpers';
 const guides=['capture.md','network-coverage.md','accessibility-audio.md'].map(file=>repo+'/blob/main/docs/'+file);
 for(const [c,title] of [[site.fi,'Käyttöohjeet (englanniksi)'],[site.en,'User guides']]){
  const project=await read(fileFor(pathFor(c,'android-test-helpers')));
  const home=await read(fileFor(c.paths.home));
  const list=project.split('<h2>'+title+'</h2><ul>')[1]?.split('</ul>')[0];
  assert.ok(list,c.locale);
  assert.deepEqual([...list.matchAll(/<li><a href="([^"]+)">[^<]+<\/a><\/li>/g)].map(m=>m[1]),guides);
  assert.doesNotMatch(project,/capture_accessibility_audio\.py/);
  assert.ok(!home.includes(repo+'/blob/'));
  for(const page of [home,project])assert.ok(page.includes('href="'+repo+'"'));
 }
});
test('language selection: explicit URL, browser preference, no remembered choice',async()=>{
 const code=await read('assets/language.js');
 function simulate(path,languages,{hostname='oikumene.works',legacy='fi',blocked=false,search='',hash='',language=languages[0]}={}){
  let redirect=null;
  const calls=[];
  const data=new Map([['oikumene.language',legacy],['unrelated','retain']]);
  const storage={
   getItem(){calls.push('read');throw Error('must not read any saved preference');},
   setItem(){calls.push('write');throw Error('must not store anything');},
   removeItem(k){calls.push('remove:'+k);if(blocked)throw Error('blocked');data.delete(k);}
  };
  runInNewContext(code,{location:{hostname,pathname:path,search,hash,replace:s=>redirect=s},navigator:{languages,language},get localStorage(){calls.push('storage');return storage;}});
  return {redirect,calls,data};
 }
 for(const path of ['/fi/','/en/projects/tasi/','/404.html']){
  const r=simulate(path,['en']);assert.equal(r.redirect,null);assert.deepEqual(r.calls,[]);
 }
 const examples=[
  [['en'],'/en/'],[['sv-SE','fi-FI'],'/fi/'],[['en-US','fi'],'/en/'],
  [['de-DE'],'/en/'],[[],'/en/']
 ];
 for(const [languages,expected] of examples){
  const r=simulate('/',languages);assert.equal(r.redirect,expected);assert.deepEqual(r.calls,[]);
 }
 assert.equal(simulate('/',[],{language:'fi'}).redirect,'/fi/');
 assert.equal(simulate('/',['fi'],{search:'?x=1',hash:'#example'}).redirect,'/fi/?x=1#example');
 const preview=simulate('/',['en'],{hostname:'preview-integrated-site-website.oikumene.workers.dev'});
 assert.equal(preview.redirect,'/en/');assert.deepEqual(preview.calls,['storage','remove:oikumene.language']);
 assert.equal(preview.data.has('oikumene.language'),false);assert.equal(preview.data.get('unrelated'),'retain');
 const blocked=simulate('/',['fi'],{hostname:'website.oikumene.workers.dev',blocked:true});
 assert.equal(blocked.redirect,'/fi/');assert.deepEqual(blocked.calls,['storage','remove:oikumene.language']);
 const localized=simulate('/fi/',['en'],{hostname:'website.oikumene.workers.dev'});
 assert.equal(localized.redirect,null);assert.equal(localized.data.has('oikumene.language'),false);
});


test('public information is integrated in both languages',async()=>{
 for(const c of Object.values(site)){
  const all=localizedPaths(c);
  for(const path of all){
   const h=await read(fileFor(path));
   const footer=h.match(/<footer>[\s\S]*?<\/footer>/)?.[0];assert.ok(footer,path);
   for(const k of ['about','privacy','rights','feedback'])assert.ok(footer.includes('href="'+c.paths[k]+'"'),path+' '+k);
  }
  const priv=await read(fileFor(c.paths.privacy));
  for(const s of ['Jyri Wennström','contact@oikumene.works','Cloudflare','Tutao GmbH'])assert.ok(priv.includes(s),s);
  assert.ok(priv.includes(c.locale==='fi'?'Ei tallenna kielivalintaa selaimeen.':'It does not save your language choice in your browser.'));
  assert.doesNotMatch(priv,/localStorage|oikumene\.language/);
  const rights=await read(fileFor(c.paths.rights));assert.ok(rights.includes(c.paths.feedback));
  const contact=await read(fileFor(c.paths.feedback));assert.ok(contact.includes('mailto:contact@oikumene.works'));
 }
 for(const path of ['index.html','404.html']){
  const h=await read(path);assert.ok(h.includes('href="/fi/yksityisyys/"'));assert.ok(h.includes('href="/en/privacy/"'));
 }
});

test('scoped licensing notices and additional permission anchors are present',async()=>{
 const root=fileURLToPath(new URL('../',import.meta.url));
 const notice=await readFile(join(root,'LICENSES','MPL-2.0.txt'),'utf8');
 assert.match(notice,/^Mozilla Public License Version 2\.0/);
 assert.match(notice,/Exhibit A - Source Code Form License Notice/);
 for(const path of ['src/render.mjs','src/styles.css','src/language.js','src/perspectives.js','src/prompt-builder.js','src/prompt-builder.css','src/render-builder.mjs','scripts/build.mjs','scripts/site-files.mjs','scripts/site.test.mjs','scripts/production.test.mjs','cloudflare.config.ts','.github/workflows/accessibility.yml','tools/accessibility/check.mjs'])assert.match(await readFile(join(root,path),'utf8'),/SPDX-License-Identifier: MPL-2\.0/);
 for(const path of ['src/brand.mjs','src/content.mjs','src/legal-content.mjs','src/perspectives.mjs','src/research-prompts.mjs','src/prompt-builder.mjs','src/projects.mjs','src/articles.mjs','src/contributors.mjs'])assert.doesNotMatch(await readFile(join(root,path),'utf8'),/^\/\/ SPDX-License-Identifier: MPL-2\.0/m);
 for(const [generated,source] of [['assets/site.css','src/styles.css'],['assets/language.js','src/language.js'],['assets/perspectives.js','src/perspectives.js'],['assets/prompt-builder.css','src/prompt-builder.css'],['assets/prompt-builder.js','src/prompt-builder.js']])assert.equal(await read(generated),await readFile(join(root,source),'utf8'));
 for(const c of Object.values(site)){
  const rights=await read(fileFor(c.paths.rights));
  assert.equal((rights.match(/id="commercial-use-1-0"/g)||[]).length,1);
  assert.match(rights,/LICENSES\/MPL-2\.0\.txt/);
  assert.match(rights,/LICENSES\/README\.md/);
  assert.match(rights,/https:\/\/creativecommons\.org\/licenses\/by-nc\/4\.0\//);
  const terms=c.rights.sections.find(s=>s.id==='commercial-use-1-0');
  assert.equal(terms.clauses.length,5);
  assert.equal(terms.clauses[2].blocks.find(b=>b.items).items.length,3);
  assert.match(rights,c.locale==='fi'?/30 päivän kuluessa siitä, kun luvansaaja sai rikkomuksesta tiedon/:/within 30 days of the licensee becoming aware of the violation/);
  assert.ok(rights.includes(c.locale==='fi'?'ei ole vielä merkitty':'has yet been so designated'));
 }
 for(const file of await findHtml())assert.match(await readFile(file,'utf8'),/<!-- Technical template source: MPL-2\.0\./);
});

test('About describes independence without naming the maintainer; privacy identifies the controller',async()=>{
 const expected={
  fi:'Oikumene Works on itsenäinen, yksityishenkilön ylläpitämä hanke. Se ei toimi minkään kirkkokunnan tai muun ulkopuolisen toimijan nimissä.',
  en:'Oikumene Works is an independent project maintained by a private individual. It does not act on behalf of any denomination or other external organisation.'
 };
 for(const c of Object.values(site)){
  const about=await read(fileFor(c.paths.about));
  const privacy=await read(fileFor(c.paths.privacy));
  assert.ok(about.includes(expected[c.locale]),c.locale+' About wording');
  assert.ok(!about.includes('Jyri Wennström'),c.locale+' About should not name the maintainer');
  assert.ok(privacy.includes('Jyri Wennström'),c.locale+' privacy notice identifies the controller');
 }
});

test('rights page states the general aim before naming professional and commercial use',async()=>{
 const expected={
  fi:'Oikumenen tavoitteena on, että maksuttomista aineistoista on hyötyä. Myös ammatillisessa ja kaupallisessa toiminnassa.',
  en:'Oikumene aims to make its free resources useful. This includes professional and commercial use.'
 };
 for(const c of Object.values(site)){
  const page=await read(fileFor(c.paths.rights));
  assert.ok(page.includes('<p class="lead">'+expected[c.locale]+'</p>'),c.locale+' rights lead');
 }
});

test('privacy page starts with a plain-language summary and avoids duplicate controller contact',async()=>{
 const expected={
  fi:{
   heading:'<h2>Lyhyesti: mitä tämä sivusto ei tee</h2>',
   items:['Ei edellytä rekisteröitymistä eikä luo käyttäjätilejä.','Ei kerää eikä tallenna vastauksiasi. Esimerkkikysymysten valinnat näkyvät vain omassa selaimessasi. Sivustolla ei ole toimivaa palautelomaketta.','Ei käytä mainos- tai analytiikkaevästeitä eikä omaa seurantaskriptiä.','Ei tallenna kielivalintaa selaimeen.','Ei muodosta kävijöistä käyttäjäprofiileja eikä tee heitä koskevia automaattisia päätöksiä.'],
   clarification:'Tämä ei tarkoita, ettei sivuston käytöstä käsiteltäisi teknisiä tietoja.'
  },
  en:{
   heading:'<h2>In short: what this website does not do</h2>',
   items:['It does not require registration or create user accounts.','It does not collect or save your answers. Your choices in the sample questions appear only in your browser. The website has no working feedback form.','It does not use advertising or analytics cookies or its own tracking script.','It does not save your language choice in your browser.','It does not build visitor profiles or make automated decisions about visitors.'],
   clarification:'This does not mean that no technical information is processed when the site is used.'
  }
 };
 for(const c of Object.values(site)){
  const page=await read(fileFor(c.paths.privacy));
  const title=c.locale==='fi'?'Rekisterinpitäjä':'Controller';
  const start=page.indexOf('<h2>'+title+'</h2>');
  const end=page.indexOf('</section>',start);
  const contact=page.slice(start,end);
  assert.equal((contact.match(/mailto:contact@oikumene\.works/g)||[]).length,1,c.locale+' controller email appears once');
  assert.ok(page.includes(expected[c.locale].heading),c.locale+' summary heading');
  for(const item of expected[c.locale].items)assert.ok(page.includes(item),c.locale+' summary item: '+item);
  assert.ok(page.includes(expected[c.locale].clarification),c.locale+' technical-data clarification');
  assert.doesNotMatch(page,c.locale==='fi'?/Sivustolla ei ole käyttäjätilejä, kyselyvastauksia tallentavaa palvelua tai toimivaa palautelomaketta/:/The website has no user accounts, service storing questionnaire answers, or working feedback form/);
 }
});

test('privacy notices qualify technical checks, retention and international transfers in both languages',async()=>{
 for(const c of Object.values(site)){
  const page=await read(fileFor(c.paths.privacy));
  const fi=c.locale==='fi';
  assert.match(page,fi?/Cloudflare voi esimerkiksi tarkistaa verkkopyynnön automaattisesti/:/Cloudflare may automatically check a web request/);
  assert.match(page,fi?/ilman verkkoyhteyden edellyttämiä teknisiä tietoja/:/technical information about the connection to deliver the page/);
  assert.match(page,fi?/tarvitsemme vastausosoitteen/:/a reply address to answer an email/);
  assert.match(page,fi?/Oikumenen lukuun käsittelemiään henkilötietoja/:/personal data it processes on Oikumene’s behalf/);
  assert.match(page,fi?/riittävyyspäätös kattaa.*siltä osin kuin/:/adequacy decision covers.*that fall within the scope/);
 }
});

test('both privacy notices limit usage statistics to daily site-wide page views and explain the basis',async()=>{
 for(const c of Object.values(site)){
  const page=await read(fileFor(c.paths.privacy)),fi=c.locale==='fi';
  const totals=fi?'kuinka monta sivulatausta koko sivustolla on ollut kunakin päivänä':'the daily total of page views across the website';
  const notice=page.split('<section>').find(s=>s.includes(totals))?.split('</section>')[0];
  assert.ok(notice,c.locale);
  assert.match(notice,fi?/Emme seuraa yksittäisten kävijöiden toimintaa/:/We do not track individual visitors/);
  assert.match(notice,fi?/emme tallenna laitteellesi mitään emmekä lue siltä lisätietoja/:/do not store anything on your device or read any additional information from it/);
  assert.match(notice,fi?/oikeutettuun etuumme.*6 artiklan 1 kohdan f alakohta/:/legitimate interest.*Article 6\(1\)\(f\)/);
  assert.doesNotMatch(page,/Tilastojen käyttö ja sen perusteet kuvataan|before we begin doing so/);
 }
});
test('privacy notices explain the right to object separately before the other rights',async()=>{
 for(const c of Object.values(site)){
  const page=await read(fileFor(c.paths.privacy));
  const fi=c.locale==='fi';
  const heading=fi?'Oikeus vastustaa käsittelyä':'Right to object';
  const other=fi?'Oikeutesi':'Your rights';
  const sections=page.split('<section>').map(s=>s.split('</section>')[0]);
  const index=sections.findIndex(s=>s.startsWith('<h2>'+heading+'</h2>'));
  assert.ok(index>0,c.locale+' separate objection section');
  assert.match(sections[index],fi?/oikeutetun edun.*milloin tahansa.*omaan tilanteeseesi/:/legitimate interests.*at any time.*your particular situation/);
  assert.ok(sections[index].includes('href="mailto:contact@oikumene.works"'));
  assert.ok(sections[index+1].startsWith('<h2>'+other+'</h2>'));
  assert.doesNotMatch(sections[index+1],fi?/vastustaa/:/object to/);
 }
});

test('privacy summary is ordered before its clarification and replaces repeated negatives',async()=>{
 for(const c of Object.values(site)){
  const page=await read(fileFor(c.paths.privacy));
  const summary=page.indexOf(c.locale==='fi'?'Lyhyesti: mitä tämä sivusto ei tee':'In short: what this website does not do');
  const list=page.indexOf('<ul>',summary);
  const close=page.indexOf('</ul>',list);
  const clarification=page.indexOf(c.locale==='fi'?'Tämä ei tarkoita, ettei sivuston käytöstä käsiteltäisi teknisiä tietoja.':'This does not mean that no technical information is processed when the site is used.',summary);
  assert.ok(summary>=0&&list>summary&&close>list&&clarification>close,c.locale+' summary list precedes clarification');
  const technical=page.slice(page.indexOf(c.locale==='fi'?'<h2>Sivuston toimittaminen':'<h2>Delivering and protecting'),page.indexOf(c.locale==='fi'?'<h2>Evästeet':'<h2>Cookies'));
  assert.doesNotMatch(technical,c.locale==='fi'?/Ei edellytä rekisteröitymistä|Sivustolla ei ole käyttäjätilejä/:/does not require registration|has no user accounts/);
  const cookieStart=page.indexOf(c.locale==='fi'?'<h2>Evästeet':'<h2>Cookies');
  const cookieEnd=page.indexOf('</section>',cookieStart);
  assert.ok(cookieStart>=0&&cookieEnd>cookieStart,c.locale+' cookie section');
  const cookies=page.slice(cookieStart,cookieEnd);
  assert.match(cookies,/cf_clearance/);
  assert.match(cookies,c.locale==='fi'?/voimassaoloajaksi on asetettu 30 minuuttia/:/validity period for the security check is set to 30 minutes/);
  assert.doesNotMatch(cookies,c.locale==='fi'?/ei tallenna kielivalintaa selaimeen/:/does not save your language choice in the browser/);
  const rights=page.slice(page.indexOf(c.locale==='fi'?'<h2>Oikeutesi':'<h2>Your rights'));
  assert.doesNotMatch(rights,c.locale==='fi'?/rekisteröitymistä|automaattiseen käsittelyyn perustuvia/:/require registration|automated processing/);
 }
});

test('general research prompts are bilingual, readable offline and separate from interactive guidance', async()=>{
 const scripts=await read('assets/prompt-builder.js');
 assert.doesNotMatch(scripts,/\b(?:fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|innerHTML|outerHTML|document\.cookie)\b/);
 assert.match(scripts,/navigator\.clipboard\.writeText/);
 assert.match(scripts,/new Blob\(\[textToCopy\]/);
 for(const c of Object.values(site)){
  const d=c.builder;
  const h=await read(fileFor(c.paths.builder));
  assert.equal(h.includes('id="fallback">'+d.fallback+'</p>'),true);
  assert.match(h,/id="settings"[^>]+data-interactive hidden/);
  assert.match(h,/id="options" open/);
  assert.equal((h.match(/type="radio"/g)??[]).length,3);
  assert.equal((h.match(/type="checkbox"/g)??[]).length,3);
  assert.equal((h.match(/class="why link"/g)??[]).length,6);
  assert.equal((h.match(/<h3\b/g)??[]).length,9);
  assert.equal(d.defaultLanguage,c.locale==='fi'?'Suomi':'English');
  const prompt=h.split('id="promptText"')[1].split('</div>')[0];
  assert.ok(prompt.includes(d.fields.replace));
  assert.ok(prompt.includes('data-field="language">'+d.defaultLanguage+'</p>'));
  assert.ok(!prompt.includes(d.sample));
  assert.ok(!prompt.includes(d.why));
  const options=[...d.modes,...d.wishes];
  assert.deepEqual(options.map(x=>x.key),['clarify','overview','direct','terms','further','search']);
  assert.deepEqual(d.wishes.map(w=>w.on),[true,true,false]);
  for(const [i,opt] of options.entries()){
   assert.ok(h.includes('id="why-'+opt.key+'" hidden>'+opt.why+'</p>'));
   assert.ok(!prompt.includes(opt.why));
   const paragraphs=[...prompt.matchAll(new RegExp('<p data-option="'+opt.key+'"( hidden)?>([^<]+)</p>','g'))];
   assert.deepEqual(paragraphs.map(m=>m[2]),[opt.text].flat());
   assert.ok(paragraphs.every(m=>!m[1]===(i===0||!!opt.on)));
  }
  assert.ok(h.includes('id="manual"') && h.includes('data-filename="'+d.filename+'"'));
  assert.doesNotMatch(h,/\bundefined\b|\bnull\b|\son[a-z]+="|\sstyle="/i);
 }
});

test('CBE thought experiment has paired links, a static example and isolated local controls',async()=>{
 for(const c of Object.values(site)){
  const d=c.whatIf;
  for(const src of [c.paths.home,pathFor(c,'christian-belief-explorer'),c.paths.perspectives]){
   const page=await read(fileFor(src));
   assert.ok(page.includes('<a href="'+d.path+'">'+d.topic+'</a>'));
  }
  const html=await read(fileFor(d.path));
  assert.ok(html.includes('<h1>'+d.heading+'</h1>'));
  assert.ok(html.includes('href="'+c.paths.perspectives+'">'+c.perspectives.heading+'</a>'));
  assert.equal(html.match(/role="radiogroup"/g).length,4);
  assert.equal(html.match(/type="radio"/g).length,12);
  assert.equal(html.match(/type="checkbox"/g).length,2);
  assert.deepEqual([...html.matchAll(/type="radio"[^>]+value="(-?\d)" checked/g)].map(m=>Number(m[1])),[1,1,1,0]);
  assert.ok(html.includes(d.example)&&html.includes(d.static)&&html.includes(d.alternative));
  assert.ok(html.includes(beforePaste[c.locale]));
  assert.ok(html.includes(assess(example,d).finding));
  assert.ok(html.includes('<pre translate="no">'+research(example,d).text+'</pre>'));
  assert.doesNotMatch(html,/<form\b|<iframe\b|\son[a-z]+="|\bundefined\b|\bnull\b/i);
 }
 for(const file of ['what-if.js','what-if.css','what-if-text.js']){
  const code=await read('assets/'+file);
  assert.equal(code,await readFile(join(root,'src',file),'utf8'));
  assert.equal(code.includes('SPDX-License-Identifier: MPL-2.0'),file!=='what-if-text.js');
 }
 assert.doesNotMatch(await read('assets/what-if.js'),/\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB|cookie|history|location|innerHTML|clipboard)\b/);
});

test('each of the 81 assumptions respects the minimal contradiction and never changes the controls',()=>{
 // Enumerate complete assignments independently. Open assumptions accept either value.
 const assignments=Array.from({length:16},(_,i)=>[1,2,4,8].map(bit=>i&bit?1:-1))
  .filter(([,w,l,a])=>!(w===1 && a===1 && l===1));
 for(const {whatIf:d} of Object.values(site)){
  const counts={};
  for(let i=0;i<81;i++){
   const choices=Object.freeze([1,3,9,27].map(base=>Math.floor(i/base)%3-1));
   const matches=assignments.filter(row=>choices.every((value,k)=>!value||value===row[k]));
   const forced=choices.findIndex((value,k)=>value===0 && matches.every(row=>row[k]===-1));
   const answer=assess(choices,d);
   counts[answer.kind]=(counts[answer.kind]??0)+1;
   assert.equal(answer.kind==='conflict',matches.length===0);
   if(matches.length){
    assert.equal(answer.kind==='forced',forced!==-1);
    if(forced!==-1)assert.equal(answer.finding,d.result.forced.replace('{n}',forced+1));
    for(const k of choices.keys())if(choices[k]===0)assert.ok(matches.some(row=>row[k]===-1));
   }
   const [,w,l]=choices;
   assert.equal(answer.compare,assess([0,w,l,0],d).compare);
   assert.ok(answer.basis&&answer.finding&&answer.compare);
   assert.equal(Boolean(answer.why),choices.some(Boolean));
   if(answer.kind==='agrees'){
    const n=choices.indexOf(-1,1)+1;
    assert.ok(answer.why.startsWith(d.result.already.replace('{n}',n)));
   }
  }
  assert.deepEqual(counts,{empty:1,compatible:59,agrees:9,forced:9,conflict:3});
  assert.equal(assess([1,0,0,0],d).why,d.result.omnipotent);
  assert.equal(assess(example,d).compare,d.compare.wantAndLost);
 }
});

test('all prompts ask for independent reasoning, with choices, 4′ and extra text independently optional',()=>{
 for(const {whatIf:d} of Object.values(site)){
  for(let i=0;i<81;i++){
   const choices=Object.freeze([1,3,9,27].map(base=>Math.floor(i/base)%3-1));
   const answer=assess(choices,d);
   for(const include of [false,true])for(const variant of [false,true])for(const extra of ['  ','  <b>Ω</b>\n Ää?  ']){
    const result=research(choices,d,{include,variant,extra});
    const {text,focus,follow,further}=result;
    if(!include)assert.deepEqual(result,research([0,0,0,0],d,{variant,extra}));
    assert.ok(text.includes(focus+' '+follow));
    assert.ok(text.includes(d.prompt.logic)&&text.endsWith(d.prompt.answer));
    assert.ok(!text.includes(answer.finding)&&!text.includes(answer.compare));
    if(answer.why)assert.ok(!text.includes(answer.why));
    assert.doesNotMatch(text,/undefined|\{n\}|\{pair\}/);
    assert.equal(text.includes(d.alternative),variant);
    assert.equal(further.includes(d.alternative),variant);
    assert.equal(text.includes(d.prompt.extra+'\n'),!!extra.trim());
    if(extra.trim())assert.ok(text.includes('\n'+extra.trim()+'\n\n'));
    const assumed=include&&choices.some(Boolean);
    assert.equal(text.includes(d.prompt.each),assumed);
    assert.equal(text.includes(d.prompt.noChoices),!assumed);
    for(const [k,v] of choices.entries()){
     assert.ok(text.includes((k+1)+'. '+d.claims[k]));
     const label=v===1?d.prompt.true:v===-1?d.prompt.false:d.prompt.open;
     assert.equal(text.includes(label.replace('{n}',k+1)),assumed);
    }
   }
  }
 }
});

test('the wording comparison has an independent route and the same readable example without JS',async()=>{
 assert.deepEqual(firstWording,{alt:true,dec:false,vals:[1,1,1,1]});
 for(const c of Object.values(site)){
  const h=await read(fileFor(c.paths.wording));
  const d=wording[c.locale];
  assert.ok(c.paths.wording!==c.paths.whatIf);
  assert.ok(h.includes('href="'+c.paths.whatIf+'"'));
  assert.ok(!h.includes('undefined'));
  assert.equal((h.match(/type="radio"/g)??[]).length,16);
  assert.equal((h.match(/type="radio"[^>]+ checked/g)??[]).length,6);
  assert.ok(h.includes(assessWording(d,firstWording).title));
  assert.ok(h.includes(promptFor(d,firstWording).replaceAll('&','&amp;').replaceAll("'",'&#39;')));
  assert.ok(!h.includes('style=')&&!h.includes('<style'));
  assert.doesNotMatch(await read(fileFor(c.paths.whatIf)),/wording\.js|wording\.css|oj-states/);
 }
 for(const file of ['wording.js','wording-text.js','wording.css']){
  const code=await read('assets/'+file);
  assert.equal(code,await readFile(join(root,'src',file),'utf8'));
  assert.equal(code.includes('SPDX-License-Identifier: MPL-2.0'),file!=='wording-text.js');
  assert.doesNotMatch(code,/\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB|cookie|history|location|innerHTML)\b/);
 }
});

test('both wordings vary independently across all 324 cases per language',()=>{
 for(const d of Object.values(wording)){
  let count=0;
  for(const alt of [false,true])for(const dec of [false,true])for(let n=0;n<81;n++){
   const vals=Array.from({length:4},(_,i)=>Math.floor(n/3**i)%3-1);
   const s=Object.freeze({alt,dec,vals:Object.freeze(vals)});
   const r=assessWording(d,s);
   const trues=vals.slice(1).filter(x=>x===1).length;
   assert.equal(r.kind,dec?'decision':trues<2?'open':alt?'readings':trues===3?'conflict':'forced');
   assert.ok(r.title&&r.top&&r.lines.length&&r.lines.every(line=>line[1]));
   if(r.kind==='readings')assert.equal(r.lines.length,3);
   const numbers=['1',alt?'2′':'2','3',dec?'4′':'4'];
   const prompt=promptFor(d,s,{compare:false,extra:'a < b'});
   assert.ok(prompt.endsWith('a < b'));
   assert.ok(!prompt.includes(r.title));
   assert.doesNotMatch(JSON.stringify(r)+prompt,/undefined|NaN/);
   for(const [i,num] of numbers.entries()){
    assert.ok(prompt.includes(num+'. '+d.claims[num]+' ('+d.labels[1-vals[i]]+')'));
   }
   for(const other of [alt?'2':'2′',dec?'4':'4′']){
    assert.ok(!prompt.includes(d.claims[other]));
    assert.ok(promptFor(d,s).includes(d.claims[other]));
   }
   assert.equal(promptFor(d,s,{include:false}),promptFor(d,{...s,vals:[0,0,0,0]},{include:false}));
   count++;
  }
  assert.equal(count,324);
 }
});

test('passage study has paired entry points, local assets, help before copy and a script-free example',async()=>{
 for(const c of Object.values(site)){
  const entry='<a href="'+c.paths.passage+'">'+c.passage.heading+'</a>';
  for(const src of [c.paths.home,pathFor(c,'christian-belief-explorer'),c.paths.perspectives]){
   assert.ok((await read(fileFor(src))).includes(entry),src);
  }
  const html=await read(fileFor(c.paths.passage));
  assert.ok(html.includes('<h1>'+c.passage.heading+'</h1>'));
  assert.ok(html.includes(beforePaste[c.locale]));
  assert.match(html,/<div id="vj-enhanced" hidden>/);
  assert.match(html,/<pre translate="no">[^<]+2:4 [^<]+<\/pre>/);
  assert.doesNotMatch(html,/<form\b|<iframe\b|\son[a-z]+="|\bundefined\b|\bnull\b/i);
  assert.deepEqual([...html.matchAll(/data-search="([a-z]+)"/g)].map(r=>r[1]),c.locale==='fi'?['fi','en']:['en','fi']);
  for(const term of ['ilmainen tekoälychat ilman kirjautumista suomeksi','free AI chat online without registration or login']){
   assert.ok(html.includes(term)&&html.indexOf(term)<html.indexOf('id="vj-primary-output"'));
  }
  assert.ok(html.includes(c.locale==='fi'?'(voit jättää tyhjäksi)':'(you can leave this blank)'));
  assert.ok(html.includes(c.locale==='fi'?'<option value="kr92" selected>':'<option value="eng" selected>'));
 }
 for(const file of passageFiles){
  const code=await read('assets/'+file);
  assert.equal(code,await readFile(join(root,'src',file),'utf8'));
  assert.doesNotMatch(code,/\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB|document\.cookie|innerHTML|eval|readText)\b/);
  assert.equal(code.includes('SPDX-License-Identifier: MPL-2.0'),!['passage-numbers.js','passage-text.js'].includes(file));
 }
 assert.match(await read('assets/passage-numbers.js'),/Copyright \(c\) 2007-2026 SIL Global/);
});

test('both readers recognise references in either language and ask about uncertain parts',()=>{
 for(const locale of ['fi','en']){
  const {analyze,partition,catalog}=referenceReader(locale);
  const parse=text=>{
   let ctx=null;
   return partition(text).map(({raw,sep,base})=>{
    const row=analyze(raw,ctx,sep,base);
    ctx=row.ctx;
    return row;
   });
  };
  for(const ref of ['John 3:16','Joh. 3:16','Jn3:16','John chapter 3, verse 16','Johanneksen evankeliumi 3:16']){
   const [r]=parse(ref);
   assert.equal(r.tag,locale==='fi'?'Joh. 3:16':'John 3:16',ref);
  }
  assert.deepEqual(parse('1tim2:4; 2 piet 3:9 and 1 John 2:1').map(r=>r.id),['1TI','2PE','1JN']);
  assert.deepEqual(parse('Joh. 3:16,18–21; 4:1–3').map(r=>[r.x.c,r.x.v,r.x.w]),[[3,16,16],[3,18,21],[4,1,3]]);
  for(const input of ['1 Moos – Esra','Genesis – Ezra']){
   const [x]=parse(input);
   assert.equal(x.offers.length,2);
   const full=x.offers[0].run(),ends=x.offers[1].run();
   assert.equal(full.series.split(', ').length,15);
   assert.equal(full.big,true);
   assert.deepEqual(ends.members.map(r=>r.id),['GEN','EZR']);
   assert.equal(ends.big,true);
  }
  for(const [name,count] of [['Old Testament',39],['Uusi testamentti',27],['New Testament',27],['Raamattu',66]]){
   assert.equal(parse(name)[0].offers[0].run().series.split(', ').length,count,name);
  }
  const [yes,no]=parse('Joh. 3:16 ja Valitut Palat');
  assert.equal(yes.id,'JHN'); assert.equal(no.type,'unknown');
  for(const text of ['Jhon 3:16','John 3,16','Johannes','John 3:18–16','Jude 1','Ps. 151','John 3:37','John 22','John 0:1','Jude 26','Not a Bible reference']){
   assert.ok(!parse(text)[0].ok,text);
  }
  assert.ok(parse('Jude 25')[0].ok);
  assert.equal(parse('Ps 151')[0].offers.find(o=>o.label.includes('LXX')).run().s,'lxx');
  assert.equal(parse('Joh 3:18–16')[0].offers[0].run().x.v,16);
  assert.ok(parse('Joh 3:16a')[0].note);
  assert.equal(parse('KR 1933/38 John 3:16')[0].s,'kr38');
  for(const [id,b] of catalog){
   const row=parse(b.abbr+' 1:1')[0];
   assert.ok(row.id===id||row.type==='version',b.abbr);
  }
 }
});

test('chapter maxima for the 66 shared books respect each selected Finnish and English table',()=>{
 const {analyze,catalog}=referenceReader('en');
 for(const scheme of ['kr92','kr38','eng']){
  for(const id of Object.keys(limits.kr92)){
   const book=catalog.get(id).abbr,chapters=limits[scheme][id];
   for(const [i,last] of chapters.entries()){
    const check=n=>analyze(book+' '+(i+1)+':'+n,null,'',scheme);
    const valid=check(last);
    assert.ok(valid.ok&&valid.id===id&&valid.s===scheme,scheme+' '+book+' '+(i+1)+':'+last);
    assert.ok(!check(last+1).ok);
   }
   if(chapters.length>1)assert.ok(!analyze(book+' '+(chapters.length+1),null,'',scheme).ok);
  }
 }
});

test('translation help in each language opens directly from home and beside the passage tool',async()=>{
 for(const c of Object.values(site)){
  const fi=c.locale==='fi',home=await read(fileFor(c.paths.home));
  assert.equal(c.paths.translation,fi?'/fi/apua-kaantamiseen/':'/en/help-with-translation/');
  const href='href="'+c.paths.translation+'"';
  assert.equal(home.split(href).length,2);
  const row=home.split('<li id="entry-translation-help">')[1].split('</li>')[0];
  assert.ok(row.replaceAll('&shy;','').includes('<h3>'+c.translation.heading+'</h3><p>'+c.translation.description+'</p>'));
  assert.ok(row.includes('<a '+href+'>'+c.translation.action+'</a>'));
  assert.equal(row.split('<a ').length,2);
  const cbe=home.split('<li id="entry-christian-belief-explorer">')[1].split('</li>')[0];
  assert.ok(cbe.includes('href="'+c.paths.passage+'"')&&!cbe.includes(href));
  const entry='<a href="'+c.paths.translation+'">'+c.translation.heading+'</a>';
  for(const src of [pathFor(c,'christian-belief-explorer'),c.paths.perspectives]){
   const page=await read(fileFor(src));
   const passage='<a href="'+c.paths.passage+'">'+c.passage.heading+'</a>';
   assert.equal(page.split(href).length,2);
   assert.ok(page.includes(passage+(src===c.paths.perspectives?'</li><li>':'')+entry),src);
  }
  const h=await read(fileFor(c.paths.translation));
  assert.ok(h.includes('href="'+c.paths.home+'#entry-translation-help">'+c.home.reflection+'</a>'));
  const other=fi?site.en:site.fi;
  assert.ok(h.includes('href="'+other.paths.translation+'" lang="'+other.locale+'"'));
 }
});
test('translation and checking have direct addresses, sources and two manual alternatives',async()=>{
 for(const c of Object.values(site)){
  const lang=c.locale, h=await read(fileFor(c.paths.translation));
  assert.doesNotMatch(h,/<form\b|<iframe\b|\son[a-z]+="|\bundefined\b|\bnull\b|Kokeilu \d+|Psalm 115|psalminjaetta/i);
  assert.ok(h.includes('<h1 id="title" tabindex="-1">'+c.translation.heading+'</h1>'));
  assert.equal((h.match(/<h1\b/g)||[]).length,1);
  for(const hash of Object.values(toolLinks[lang])){
   assert.ok(h.includes('href="'+hash+'"'));
   assert.ok(h.includes('id="'+hash.slice(1)+'"'));
  }
  assert.equal((h.match(/class="path toolChoice"/g)||[]).length,2);
  const feedback=lang==='fi'?'Anna palautetta työkaluista':'Give feedback on the tools';
  assert.ok(h.includes('<a href="'+c.paths.feedback+'">'+feedback+'</a>'));
  assert.ok(!h.includes(c.perspectives.contact)&&!h.includes(c.perspectives.feedback));
  assert.ok(h.includes(lang==='fi'?'Kenelle julistetaan?':'Who is the proclamation addressed to?'));
  assert.ok(h.indexOf('id="bridgeOptions"')>h.indexOf('id="bridgeGuide"'));
  assert.ok(h.indexOf('id="bridgeOptions"')<h.indexOf('id="toCheck"'));
  assert.ok(h.includes(practice.verse)&&h.includes(practice[lang].draft)&&h.includes(practice[lang].clean));
  assert.ok(h.includes('ἡ χαρὰ ἡμῶν')&&h.includes('ἡ χαρὰ ὑμῶν'));
  for(const verse of [2,4])assert.ok(h.includes('https://biblehub.com/texts/1_john/1-'+verse+'.htm'));
  const manual=h.split('id="manual"')[1].split('class="hint tr-credit"')[0];
  assert.equal((manual.match(/<pre translate="no">/g)||[]).length,2);
  assert.doesNotMatch(manual,/1:2|ὑμῖν|Suomi kohdekielenä|Finnish as the target language/);
  assert.ok(manual.includes(lang==='fi'?'[kohdekieli]':'[target language]'));
 }
 for(const file of translationFiles){
  const code=await read('assets/'+file);
  assert.equal(code,await readFile(join(root,'src',file),'utf8'));
  assert.doesNotMatch(code,/\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB|document\.cookie|innerHTML|eval|readText)\b/);
  assert.equal(code.includes('SPDX-License-Identifier: MPL-2.0'),file!=='translation-text.js');
 }
});

test('the practice swaps only the recipients and the prompt follows the selected version',()=>{
 for(const lang of ['fi','en']){
  const fi=lang==='fi', {makePrompt}=translationTools(lang), {draft,clean}=practice[lang];
  const us=fi?'meille':'to us', you=fi?'teille':'to you';
  assert.equal(draft.replace(us,'@').replace(you,us).replace('@',you),clean);
  assert.ok(clean.indexOf(you)<clean.indexOf(us));
  for(const check of [false,true])for(const corrected of [false,true])for(const level of ['basic','focus','all']){
   const s={example:true,check,corrected,level,source:fi?'muinaiskreikka':'Ancient Greek',
     target:fi?'suomi':'English',theology:true,notes:true,grammar:true,terms:true,long:true};
   const prompt=makePrompt(s);
   assert.ok(prompt.endsWith(practice.verse+(check?(fi?'\n\nKÄÄNNÖS\n':'\n\nTRANSLATION\n')+(corrected?clean:draft):'')));
   assert.equal(prompt.includes('[1], [2]'),!check&&level!=='basic');
   assert.equal(prompt.includes(fi?'Kuka tekee mitä ja kenelle?':'Who does what to whom?'),level!=='basic');
   assert.equal(prompt.includes(fi?'Suomi kohdekielenä':'Finnish as the target language'),fi);
   assert.ok(prompt.includes(fi?'JATKOMUISTIO':'HANDOVER NOTE'));
   assert.ok(prompt.includes(fi?'Sanojen rakenne':'Word structure'));
   assert.doesNotMatch(prompt,/1:2|1:4|1 John|Westcott|Scrivener|Bible Hub|hymin|Harjoitussuomennos|Practice translation/);
   if(!check)assert.ok(!prompt.includes(draft)&&!prompt.includes(clean));
   else assert.ok(!prompt.includes(corrected?draft:clean));
  }
 }
});

test('language rules follow the material and inserted text cannot replace a prompt heading',()=>{
 assert.equal(finnishSide('fi-FI','Finnish'),'');
 assert.equal(finnishSide('Finnish','Swedish'),'from');
 assert.equal(finnishSide('auto','Finnish'),'to');
 assert.equal(finnishSide('auto','Swedish'),'maybe');
 assert.equal(finnishSide('English','Swedish'),'');
 for(const lang of ['fi','en']){
  const fi=lang==='fi',{composeMessage,finnishText}=translationTools(lang);
  const a=fi?'ALKUTEKSTI':'SOURCE TEXT',b=fi?'KÄÄNNÖS':'TRANSLATION';
  for(const [source,target] of [['suomi','Swedish'],['auto','Swedish'],['auto','Finnish'],['Greek','English']]){
   const s={check:true,source,target,level:'basic',other:true,customGenre:'Thing <x>',own:a+'\n\n'+b};
   const guide=finnishText(s);
   assert.equal(Boolean(guide),source!=='Greek');
   const left=' A <text> Ω\n'+b, right=' B & '+a;
   const prompt=composeMessage(s,left,right);
   assert.ok(prompt.includes(guide)&&prompt.includes(s.own)&&prompt.includes(s.customGenre));
   assert.ok(prompt.endsWith(a+'\n'+left+'\n\n'+b+'\n'+right));
   assert.ok(composeMessage(s,'','').endsWith(a+'\n\n\n'+b+'\n\n'));
   assert.ok(composeMessage(s,left,'').endsWith(a+'\n'+left+'\n\n'+b+'\n\n'));
   assert.ok(composeMessage(s,'',right).endsWith(a+'\n\n\n'+b+'\n'+right));
   assert.ok(composeMessage({...s,check:false},left,right).endsWith(a+'\n'+left));
  }
 }
});

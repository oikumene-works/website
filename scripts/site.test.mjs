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
import { previewMode,renderSite } from '../src/render.mjs';
const out=fileURLToPath(new URL('../public/',import.meta.url));
const read=p=>readFile(join(out,p),'utf8');
const keys=['home','about','feedback','privacy','agape','luke','perspectives','aiAnswers','rights'];
async function findHtml(dir=out){const files=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())files.push(...await findHtml(p));else if(p.endsWith('.html'))files.push(p);}return files;}
const pathFor=(c,id)=>c.projectBase+id+'/';
const fileFor=path=>path.slice(1)+'index.html';
const otherOf=c=>site[c.locale==='fi'?'en':'fi'];
test('complete bilingual pages with one main heading and stable project routes',async()=>{
 assert.equal((await findHtml()).length,2+2*(keys.length+projects.length));
 assert.equal(new Set(projects.map(q=>q.id)).size,projects.length);
 for(const c of Object.values(site)){
  const paths=[...keys.map(k=>c.paths[k]),...projects.map(q=>pathFor(c,q.id))];
  for(const path of paths){
   const h=await read(fileFor(path));assert.ok(h.includes('<html lang="'+c.locale+'">'));
   assert.equal((h.match(/<h1\b/g)||[]).length,1,path);
   assert.match(h,/id="content"/);assert.equal((h.match(/data-language-choice=/g)||[]).length,2,path);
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
test('local links and assets resolve, every paired language page points to its counterpart',async()=>{
 for(const file of await findHtml()){
  const h=await readFile(file,'utf8');
  for(const m of h.matchAll(/\b(?:href|src)="(\/[^"?#]*)(?:[?#][^"]*)?"/g)){
   const href=m[1],dest=resolve(out,'.'+href+(href.endsWith('/')?'index.html':''));
   assert.ok(dest.startsWith(out),href);assert.ok((await stat(dest)).isFile(),href);
  }
 }
 for(const c of Object.values(site)){
  const other=otherOf(c);
  const pairs=[...keys.map(k=>[c.paths[k],other.paths[k]]),...projects.map(q=>[pathFor(c,q.id),pathFor(other,q.id)])];
  for(const [here,there] of pairs){
   const h=await read(fileFor(here));
   assert.ok(h.includes('href="'+there+'"'),here);
   assert.ok(h.includes('hreflang="'+other.locale+'" href="'+there+'"'),here);
  }
 }
});
test('email-only preview, no form, no external scripts and no indexing',async()=>{
 for(const f of await findHtml()){const h=await readFile(f,'utf8');assert.match(h,/name="robots" content="noindex, nofollow"/);assert.doesNotMatch(h,/<form\b|<fieldset\b|<textarea\b|\/api\/feedback|feedback@oikumene\.works/i);for(const m of h.matchAll(/href="(mailto:[^"]+)"/g))assert.equal(m[1],'mailto:contact@oikumene.works');
  const scripts=['<script defer src="/assets/language.js">'];
  if(Object.values(site).some(c=>f===join(out,fileFor(c.paths.perspectives))))scripts.push('<script defer src="/assets/perspectives.js">');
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
 const perspectivesScript=await read('assets/perspectives.js');
 const preview=renderSite(...args,{mode:'prelaunch',perspectivesScript});
 const development=renderSite(...args,{mode:'development',perspectivesScript});
 const indexed=renderSite(...args,{mode:'production',perspectivesScript});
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
    // Both post-launch modes use the same four approved edits per language.
    for(const [key,count] of [['privacy',3],['rights',1]]){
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
   assert.equal(development[path].replace(banner,''),body,path);
   assert.equal(indexed[path],path==='404.html'?body:body.replace(robots,''),path);
   assert.doesNotMatch(indexed[path],/class="preview"/,path);
   if(path!=='404.html')assert.doesNotMatch(indexed[path],/<meta name="robots"/i,path);
  }else assert.equal(indexed[path],data,path);
 }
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
test('home folders are initially closed, independent and ordered; all eight entries are in the agreed area',async()=>{
 const expected={reflection:['deep-research-guide','christian-belief-explorer'],software:['ewoc','visual-routines'],tools:['android-test-helpers','tasi','app-testing-notes','flip-the-phone']};
 for(const [area,ids] of Object.entries(expected))assert.deepEqual(projects.filter(q=>q.area===area).map(q=>q.id),ids);
 assert.equal(projects.length,8);
 for(const c of Object.values(site)){const h=await read(fileFor(c.paths.home));assert.deepEqual([...h.matchAll(/<details id="([^"]+)" class="folder[^"\n]*">/g)].map(m=>m[1]),['reflection-heading','projects-heading','software-heading','tools-heading']);assert.equal((h.match(/<details\b/g)||[]).length,4);assert.doesNotMatch(h,/<details\b[^>]*\bopen(?:[=\s>])/);assert.equal((h.match(/<li id="entry-/g)||[]).length,8);for(const q of projects)assert.ok(h.includes('id="entry-'+q.id+'"'));for(const name of ['reflection','projects','software','tools'])assert.ok(h.includes('<span>'+c.home[name]+'</span>'));assert.doesNotMatch(h,/home-intro|<h1>Oikumene<\/h1>/);assert.match(h,/<footer>[\s\S]*?class="footer-links"/);}
 assert.equal(site.fi.home.reflection,'Pohdintaan ja tutkimiseen');assert.equal(site.en.home.reflection,'For Reflection and Research');
});
test('reflection leads with the available guide and shows the pilot status in both languages',async()=>{
 for(const c of Object.values(site)){
  const home=await read(fileFor(c.paths.home));
  const guide=await read(fileFor(pathFor(c,'deep-research-guide')));
  const pilot=await read(fileFor(pathFor(c,'christian-belief-explorer')));
  const first=home.indexOf('id="entry-deep-research-guide"');
  const second=home.indexOf('id="entry-christian-belief-explorer"');
  assert.ok(first>=0 && second>first);
  const lead=c.locale==='fi'?'Muodosta ohje tekoälylle yksittäisen väitteen lähdekriittiseen tutkimiseen.':'Create a prompt for an AI to investigate a specific claim and critically assess the sources.';
  const status=c.locale==='fi'?'Kehitteillä':'In development';
  assert.ok(home.slice(first,second).includes(lead) && guide.includes(lead));
  assert.ok(home.slice(second,home.indexOf('</li>',second)).includes(status));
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
test('two independent CBE questions, one optional follow-up and complete source comparisons',async()=>{
 for(const c of Object.values(site)){
  const d=c.perspectives,html=await read(fileFor(c.paths.perspectives));
  assert.equal(d.heading,projects.find(q=>q.id==='christian-belief-explorer')[c.locale].name);
  assert.ok(html.includes('href="'+c.paths.feedback+'">'+d.contact+'</a>'));
  assert.ok(html.includes(d.privacy));
  assert.doesNotMatch(html,/\bundefined\b|\bnull\b|<input\b|\son[a-z]+="/i);
  assert.equal((html.match(/class="folder top-folder topic"/g)||[]).length,2);
  assert.equal((html.match(/class="follow-up"/g)||[]).length,1);
  assert.equal((html.match(/class="comparison"/g)||[]).length,11);
  assert.doesNotMatch(html,/<details\b[^>]*\bopen\b/);
  const a=d.conscience,b=d.agreement;
  assert.deepEqual(Object.keys(a.answers),['yes','no','unsettled']);
  assert.deepEqual(Object.keys(b.answers),['decisive','preference','none','unsettled','missing']);
  assert.deepEqual(Object.keys(b.followUp.answers),['yes','no','unsettled','missing']);
  for(const [step,count] of [[a,3],[b,8]]){
   assert.equal(new Set(step.voices.map(v=>v.name)).size,3);
   for(const v of step.voices){
    assert.equal(new URL(v.href).protocol,'https:');
    assert.equal(html.split('href="'+v.href+'" hreflang="en" rel="noreferrer"').length-1,count);
    for(const key of Object.keys(step.answers))assert.ok(v[['unsettled','missing'].includes(key)?'limit':key]);
   }
  }
  for(const step of [a,b,b.followUp]){
   for(const [key,text] of Object.entries(step.readings)){
    assert.ok(step.answers[key]);
    assert.ok(html.includes('<p class="reading-back">'+text+'</p>'));
   }
  }
 }
 const enhancement=await read('assets/perspectives.js');
 assert.doesNotMatch(enhancement,/\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB|cookie|history|location|innerHTML)\b/);
});
test('reader exercises use the original question, independent choices and a final source disclosure',async()=>{
 for(const c of Object.values(site)){
  const examples=await read(fileFor(c.paths.perspectives));
  const page=await read(fileFor(c.paths.aiAnswers));
  const q=c.perspectives.conscience,d=c.aiAnswers;
  const entry='href="'+c.paths.aiAnswers+'"';
  assert.equal(examples.split(entry).length,2);
  assert.ok(examples.indexOf('id="conscience"')<examples.indexOf(entry));
  assert.ok(examples.indexOf(entry)<examples.indexOf('id="agreement"'));
  for(const s of [q.situation,q.prompt,q.note,c.perspectives.privacy])assert.ok(page.includes(s));
  assert.ok(page.includes('href="'+c.paths.perspectives+'">'+d.back+'</a>'));
  assert.doesNotMatch(page,/<details\b[^>]*\bopen\b|\schecked\b|\son[a-z]+="|\bundefined\b/i);
  assert.equal((page.match(/<input\b/g)||[]).length,5);
  for(const [name,count] of [['first',2],['second',3]]){
   assert.ok(page.includes('role="radiogroup" aria-labelledby="'+name+'"'));
   assert.equal(page.split('<input type="radio" name="'+name+'" autocomplete="off">').length-1,count);
  }
  const [start,first,second,key,...more]=page.split('<details class="folder">');
  assert.equal(more.length,0);
  assert.ok(start.includes(d.first.title)&&!start.includes(d.second.title));
  assert.ok(first.includes(d.first.excerpt)&&first.includes(d.second.claim));
  assert.ok(second.includes(d.second.excerpt));
  assert.doesNotMatch(start+first+second,/ChatGPT|Mistral/);
  for(const [,value] of d.key)assert.ok(key.includes(value));
 }
});
test('both language versions link to Luke and Agape together at the end of the principles',async()=>{
 for(const c of Object.values(site)){
  const about=await read(fileFor(c.paths.about));
  const agape=(await read(fileFor(c.paths.agape))).replaceAll('&#39;',"'");
  const luke=c.locale==='fi'
   ?'<a href="/fi/tietoa/luuk-6-37/">Luuk. 6:37</a>'
   :'<a href="/en/about/luke-6-37/">Luke 6:37</a>';
  const question=c.locale==='fi'?'Mitä agape tarkoittaa?':'What does agape mean?';
  const local='<a href="'+c.paths.agape+'">'+question+'</a>';
  const refs='<p class="principles-reference">'+luke+'<span aria-hidden="true">·</span>'+local+'</p>';
  assert.ok(about.split('</section>')[0].endsWith(refs),c.locale);
  assert.equal(about.split(local).length,2);
  for(const paragraph of c.agape.paragraphs)assert.ok(agape.includes('<p>'+paragraph+'</p>'));
  assert.ok(agape.includes(c.agape.sources));
 }
});
test('Luke 6:37 uses Oikumene translations with optional Greek and a separate alternative',async()=>{
 for(const c of Object.values(site)){
  const fi=c.locale==='fi';
  const h=await read(fileFor(c.paths.luke));
  const [reading,original,note,...rest]=h.split('<details');
  assert.equal(rest.length,0);
  assert.doesNotMatch(h,/<details\b[^>]*\b(open|name)\b/);
  assert.ok(reading.includes(fi?'<em>Itselleni:</em>':'<em>Note to self:</em>'));
  const verse=reading.match(/<blockquote>(.*?)<\/blockquote>/)[1];
  assert.equal((verse.match(/<p>/g)||[]).length,3);
  assert.ok(verse.endsWith(fi?'<p>Vapauttakaa, niin teidät vapautetaan.</p>':'<p>Release, and you will be released.</p>'));
  assert.ok(reading.includes(fi?'Suomennos kreikasta, Oikumene.':'Translated from the Greek by Oikumene.'));
  assert.doesNotMatch(h,/TCENT|Robert Adam Boyd/i);
  assert.ok(original.includes('https://ebible.org/grcsbl/LUK06.htm#V37'));
  assert.ok(original.includes('© 2010 Society of Biblical Literature and Logos Bible Software'));
  const alternative=fi?'Antakaa anteeksi, niin teille annetaan anteeksi.':'Forgive, and you will be forgiven.';
  assert.ok(note.includes(alternative)&&!reading.includes(alternative));
  assert.equal(h.split('href="https://creativecommons.org/licenses/by/4.0/"').length-1,1);
 }
});
test('interlinear groups preserve the Greek and pair each unit with its local meaning',async()=>{
 for(const c of Object.values(site)){
  const h=await read(fileFor(c.paths.luke));
  const units=[...h.matchAll(/<dt lang="grc">([^<]+)<\/dt><dd lang="grc-Latn">([^<]+)<\/dd><dd>([^<]+)<\/dd>/g)];
  assert.equal(units.length,15);
  assert.equal(units.map(m=>m[1]).join(' '),'Καὶ μὴ κρίνετε, καὶ οὐ μὴ κριθῆτε· καὶ μὴ καταδικάζετε, καὶ οὐ μὴ καταδικασθῆτε. ἀπολύετε, καὶ ἀπολυθήσεσθε·');
  assert.equal(units.map(m=>m[2]).join(' '),'Kai mē krinete, kai ou mē krithēte· kai mē katadikazete, kai ou mē katadikasthēte. apolyete, kai apolythēsesthe·');
  const negative=c.locale==='fi'?'ei varmasti':'by no means';
  assert.deepEqual(units.filter(m=>m[1]==='οὐ μὴ').map(m=>m[3]),[negative,negative]);
  assert.deepEqual(units.slice(-3).map(m=>m[3]),c.locale==='fi'
   ?['Vapauttakaa,','niin','teidät vapautetaan.']
   :['Release,','and','you will be released.']);
 }
});
test('zero, one and multiple actions and optional metadata; no generic compulsory action',async()=>{
 for(const c of Object.values(site)){
  const home=await read(fileFor(c.paths.home));
  for(const q of projects){
   const path=pathFor(c,q.id),d=await read(fileFor(path)),a=(q.actions??[]).map(x=>x[c.locale]).filter(Boolean);
   assert.ok(home.includes('href="'+path+'"'));assert.ok(d.includes(c.paths.home+'#entry-'+q.id));
   if(a.length){assert.match(d,/class="project-actions project-detail-actions"/);for(const x of a){const s='href="'+x.href+'">'+x.label+'</a>';assert.ok(home.includes(s));assert.ok(d.includes(s));}}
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
  const all=[...keys.map(k=>c.paths[k]),...projects.map(q=>pathFor(c,q.id))];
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
 for(const path of ['src/render.mjs','src/styles.css','src/language.js','src/perspectives.js','scripts/build.mjs','scripts/site.test.mjs','cloudflare.config.ts','.github/workflows/accessibility.yml','tools/accessibility/check.mjs'])assert.match(await readFile(join(root,path),'utf8'),/SPDX-License-Identifier: MPL-2\.0/);
 for(const path of ['src/brand.mjs','src/content.mjs','src/legal-content.mjs','src/perspectives.mjs','src/ai-answers.mjs','src/projects.mjs'])assert.doesNotMatch(await readFile(join(root,path),'utf8'),/^\/\/ SPDX-License-Identifier: MPL-2\.0/m);
 for(const [generated,source] of [['assets/site.css','src/styles.css'],['assets/language.js','src/language.js'],['assets/perspectives.js','src/perspectives.js']])assert.equal(await read(generated),await readFile(join(root,source),'utf8'));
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

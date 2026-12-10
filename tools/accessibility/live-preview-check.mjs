// SPDX-License-Identifier: MPL-2.0
// Development-only audit of a deployed static website. No personal data,
// cookies or credentials are exported; only cookie/storage names are recorded.
import assert from 'node:assert/strict';
import { readFile,readdir,mkdir,writeFile } from 'node:fs/promises';
import { join,relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
const repo=fileURLToPath(new URL('../../',import.meta.url));
const root=join(repo,'public'),output=join(repo,'tools/accessibility/results');
const u=new URL(process.argv[2]??'');
if(u.protocol!=='https:'||u.pathname!=='/'||u.search||u.hash||u.username||u.password||!(u.hostname==='oikumene.works'||u.hostname.endsWith('.oikumene.workers.dev')))throw Error('Use an Oikumene HTTPS origin only');
const origin=u.origin;
const report={origin,revision:process.env.GITHUB_SHA??null,utc:new Date().toISOString(),pages:[],assets:[],externalLinks:[],browser:[],errors:[],review:[]};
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
  if(isPage){
   const h=item.headers;
   for(const [k,v] of [['x-content-type-options','nosniff'],['x-frame-options','DENY'],['referrer-policy','no-referrer']])if(h[k]?.toLowerCase()!==v.toLowerCase())fail(route+' missing or unexpected '+k);
   // Cloudflare workers.dev Previews automatically add X-Robots-Tag: noindex.
   // Observed on all 30 responses in audit 48495565090: the platform header
   // contains noindex only. Check both directives in the identical HTML,
   // keep the required noindex header, and do not weaken security checks.
   if(!h['x-robots-tag']?.toLowerCase().split(',').map(s=>s.trim()).includes('noindex'))fail(route+' missing preview noindex header');
   if(!/<meta name="robots" content="noindex, nofollow">/.test(expected.toString('utf8')))fail(route+' missing both HTML robots directives');
   if(!u.hostname.endsWith('.workers.dev')&&!h['x-robots-tag']?.includes('nofollow'))fail(route+' custom-domain preview missing nofollow header');
   for(const directive of ["default-src 'none'","script-src 'self'","form-action 'none'","frame-ancestors 'none'"])if(!h['content-security-policy']?.includes(directive))fail(route+' CSP missing '+directive);
   if(!h['permissions-policy']?.includes('geolocation=()'))fail(route+' missing permissions restriction');
   for(const m of expected.toString('utf8').matchAll(/\bhref="(https?:\/\/[^"]+)"/g))seenLinks.add(escapeDecode(m[1]));
  }
 }catch(e){fail(route+' '+String(e.message));}
}
async function bounded(items,n,fn){
 let cursor=0;
 await Promise.all(Array.from({length:Math.min(n,items.length)},async()=>{while(cursor<items.length){const i=cursor++;await fn(items[i]);}}));
}
async function external(link){
 const item={url:link};report.externalLinks.push(item);
 try{
  const res=await fetch(link,{redirect:'follow',signal:AbortSignal.timeout(15000),headers:{'User-Agent':'Oikumene-public-link-check/1.0'}});
  item.status=res.status;item.finalUrl=res.url;
  item.classification=res.ok?'reachable':[401,403,429,503].includes(res.status)?'restricted-or-temporarily-unavailable':res.status===404||res.status===410?'not-found':'review';
  await res.body?.cancel();
 }catch(e){item.classification='unverified';item.error=String(e.message);}
 if(item.classification!=='reachable')review('External link '+link+': '+item.classification+' '+(item.status??''));
}
async function inspect(browser,locale,js){
 const context=await browser.newContext({locale,javaScriptEnabled:js,viewport:{width:1280,height:800}});
 const item={locale,javaScript:js,steps:[],externalOrigins:[],storage:[]};report.browser.push(item);
 const external=new Set();
 context.on('request',req=>{try{const url=new URL(req.url());if(['http:','https:'].includes(url.protocol)&&url.origin!==origin)external.add(url.origin);}catch{}});
 try{
  const page=await context.newPage();page.setDefaultTimeout(10000);
  const expected=locale.startsWith('fi')?'/fi/':'/en/';
  const snapshot=async(label)=>{
   if(!js)return;
   const values=await page.evaluate(async()=>({local:Object.keys(localStorage),session:Object.keys(sessionStorage),indexedDB:typeof indexedDB.databases==='function'?(await indexedDB.databases()).map(x=>x.name):null,cache:typeof caches==='object'?await caches.keys():null}));
   const cookies=(await context.cookies()).map(c=>({name:c.name,domain:c.domain,path:c.path,expires:c.expires,secure:c.secure,httpOnly:c.httpOnly,sameSite:c.sameSite}));
   item.storage.push({label,...values,cookies});
   if(values.local.length||values.session.length||values.indexedDB?.length||values.cache?.length||cookies.length)review(locale+' '+label+' observed browser storage; inspect report');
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
  }else{
   assert.equal(new URL(page.url()).pathname,'/');
   await page.getByRole('link',{name:'Suomi',exact:true}).click();await page.waitForURL(origin+'/fi/');
   await page.getByRole('link',{name:'EN – English',exact:true}).click();await page.waitForURL(origin+'/en/');
   item.steps.push('neutral root and both language links without JavaScript');
  }
  item.status='pass';
 }catch(e){item.status='fail';fail('Browser '+locale+' js='+js+' '+e.message);}
 finally{item.externalOrigins=[...external];if(external.size)fail('Unexpected external request origins: '+[...external].join(', '));await context.close();}
}
let browser;
try{
 await mkdir(output,{recursive:true});
 const all=await files(root);
 await bounded(all.filter(p=>p.endsWith('.html')),4,p=>check(p,true));
 await bounded(all.filter(p=>!p.endsWith('.html')&&!p.endsWith('/_headers')),4,p=>check(p,false));
 await bounded([...seenLinks].sort(),4,external);
 browser=await chromium.launch();
 for(const [locale,js] of [['en-GB',true],['fi-FI',true],['de-DE',true],['fi-FI',false]])await inspect(browser,locale,js);
}catch(e){fail('Audit setup: '+e.message);}
finally{
 await browser?.close();
 report.summary={pages:report.pages.length,assets:report.assets.length,identicalPages:report.pages.filter(x=>x.identical).length,identicalAssets:report.assets.filter(x=>x.identical).length,external:report.externalLinks.length,reachableExternal:report.externalLinks.filter(x=>x.classification==='reachable').length,browserPasses:report.browser.filter(x=>x.status==='pass').length,errors:report.errors.length,review:report.review.length};
 await writeFile(join(output,'live-preview.json'),JSON.stringify(report,null,2)+'\n');
 console.log('LIVE_AUDIT_RESULT '+JSON.stringify(report.summary));
 console.log('LIVE_ROBOTS_HEADERS '+JSON.stringify([...new Set(report.pages.map(x=>x.headers?.['x-robots-tag']))]));
 console.log('LIVE_LINKS '+JSON.stringify(report.externalLinks));
 console.log('LIVE_BROWSER '+JSON.stringify(report.browser));
 console.log('LIVE_REVIEW '+JSON.stringify(report.review));
 console.log('LIVE_ERRORS '+JSON.stringify(report.errors));
 if(report.errors.length||!report.pages.length||report.browser.length!==4)process.exitCode=1;
}

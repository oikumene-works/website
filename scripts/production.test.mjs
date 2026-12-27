// SPDX-License-Identifier: MPL-2.0
// Check the actual release directory without rebuilding or repairing it.
import assert from 'node:assert/strict';
import test from 'node:test';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFile,readdir,lstat} from 'node:fs/promises';
import {join} from 'node:path';
import {site} from '../src/content.mjs';
import {productionRevision,root,siteFiles} from './site-files.mjs';

const revision=productionRevision();
const dist=join(root,'dist');
const production=await siteFiles({mode:'production',sourceRevision:revision});
const preview=await siteFiles();
const routes=Object.keys(production).filter(p=>p.endsWith('.html'));
const read=path=>readFile(join(dist,path),'utf8');

async function inventory(dir,prefix=''){
 const files=[];
 for(const entry of await readdir(dir,{withFileTypes:true})){
  const path=prefix+entry.name;
  if(entry.isDirectory())files.push(...await inventory(join(dir,entry.name),path+'/'));
  else{
   assert.ok(entry.isFile(),'Unexpected non-file in dist/: '+path);
   files.push(path);
  }
 }
 return files.sort();
}

test('dist is complete, reproducible from HEAD and separate from the tracked preview',async t=>{
 assert.ok((await lstat(dist)).isDirectory(),'Expected a real dist/ directory');
 const paths=await inventory(dist);
 assert.deepEqual(paths,Object.keys(production).sort());
 assert.deepEqual(paths,[...Object.keys(preview),'sitemap.xml'].sort());
 assert.deepEqual(await inventory(join(root,'public')),Object.keys(preview).sort());
 const sha256=bytes=>createHash('sha256').update(bytes).digest('hex');
 const manifest=[];
 for(const path of paths){
  const bytes=await readFile(join(dist,path));
  assert.equal(sha256(bytes),sha256(production[path]),'Stale or changed release file: '+path);
  if(path!=='sitemap.xml')assert.equal(sha256(await readFile(join(root,'public',path))),sha256(preview[path]),'Preview changed: '+path);
  manifest.push(sha256(bytes)+'  '+path+'\n');
 }
 assert.equal(execFileSync('git',['status','--porcelain','--untracked-files=all','--','public'],{cwd:root,encoding:'utf8'}),'');
 t.diagnostic('Source '+revision+' | '+routes.length+' pages | '+paths.length+' files | manifest SHA-256 '+sha256(manifest.join('')));
});

test('each production page points to the exact source, scope and MPL text',async()=>{
 const repo='https://github.com/oikumene-works/website';
 const urls=[repo+'/tree/'+revision,repo+'/blob/'+revision+'/LICENSES/README.md',repo+'/blob/'+revision+'/LICENSES/MPL-2.0.txt'];
 for(const file of ['LICENSES/README.md','LICENSES/MPL-2.0.txt']){
  execFileSync('git',['cat-file','-e',revision+':'+file],{cwd:root});
 }
 for(const path of routes){
  const html=await read(path);
  const notice=html.match(/<!-- Technical template source: MPL-2\.0\..*?-->/)?.[0];
  assert.ok(notice,path);
  for(const url of urls)assert.ok(notice.includes(url+' '),path+' '+url);
  assert.doesNotMatch(html,/preview\/integrated-site|\.workers\.dev|class="preview"/,path);
 }
 for(const c of Object.values(site)){
  const html=await read(c.paths.rights.slice(1)+'index.html');
  for(const url of urls)assert.equal(html.split('href="'+url+'"').length,2,c.locale+' '+url);
 }
});

test('only the production 404 opts out of indexing, with the other headers preserved',async()=>{
 assert.ok(routes.includes('404.html'));
 const headers=await read('_headers');
 assert.equal(headers,preview._headers.replace('  X-Robots-Tag: noindex, nofollow\n',''));
 assert.doesNotMatch(headers,/X-Robots-Tag/i);
 assert.match(headers,/Content-Security-Policy:.*form-action 'none'; frame-ancestors 'none'/);
 assert.equal(await read('robots.txt'),'User-agent: *\nAllow: /\nSitemap: https://oikumene.works/sitemap.xml\n');
 for(const path of routes){
  const tags=(await read(path)).match(/<meta name="robots"[^>]*>/g)??[];
  assert.deepEqual(tags,path==='404.html'?['<meta name="robots" content="noindex, nofollow">']:[],path);
  assert.match(preview[path],/<meta name="robots" content="noindex, nofollow">/,path);
 }
});

test('the production sitemap lists every indexable page exactly once at its public URL',async()=>{
 const expected=[];
 for(const path of routes){
  const html=await read(path);
  if(html.includes('name="robots" content="noindex'))continue;
  assert.ok(path.endsWith('index.html'),path);
  expected.push('https://oikumene.works/'+path.slice(0,-'index.html'.length));
 }
 const xml=await read('sitemap.xml');
 const entries=[...xml.matchAll(/<url><loc>([^<]+)<\/loc><\/url>/g)].map(m=>m[1]);
 assert.deepEqual(entries,expected.sort());
 assert.equal(new Set(entries).size,entries.length);
 assert.match(xml,/^<\?xml version="1.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">\n/);
 assert.ok(xml.endsWith('</urlset>\n'));
 assert.doesNotMatch(xml,/404\.html|\.workers\.dev|index\.html|[?#].*<\/loc>/);
});

test('production links, assets and local fragments resolve inside the release',async t=>{
 let count=0;
 const origin='https://oikumene.works';
 for(const path of routes){
  const html=await read(path);
  for(const [,value] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
   const url=new URL(value.replaceAll('&amp;','&'),origin+'/'+path);
   if(url.origin!==origin)continue;
   const dest=url.pathname.slice(1)+(url.pathname.endsWith('/')?'index.html':'');
   assert.ok(Object.hasOwn(production,dest)&&dest!=='_headers',path+' -> '+value);
   if(url.hash)assert.ok(production[dest].includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),path+' -> '+value);
   count++;
  }
 }
 t.diagnostic(count+' local references checked');
});

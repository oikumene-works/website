import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir,readFile,stat } from 'node:fs/promises';
import { join,resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/content.mjs';
import { brand } from '../src/brand.mjs';
import { createHash } from 'node:crypto';
const out=fileURLToPath(new URL('../public/',import.meta.url));
const keys=['home','about','feedback','privacy','rights'];
const read=(path)=>readFile(join(out,path),'utf8');
async function findHtml(dir=out){const files=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())files.push(...await findHtml(p));else if(p.endsWith('.html'))files.push(p);}return files;}

test('complete bilingual page set and neutral landing / error',async()=>{
  const files=await findHtml();assert.equal(files.length,12);
  for(const c of Object.values(site))for(const key of keys){const h=await read(c.paths[key].slice(1)+'index.html');assert.match(h,new RegExp(`<html lang="${c.locale}">`));assert.match(h,/<h1>[^<]+<\/h1>/);assert.match(h,/id="content"/);assert.equal((h.match(/aria-current="page"/g)||[]).length,1);}
});
test('every local href and src resolves, including the paired language versions',async()=>{
  for(const file of await findHtml()){const h=await readFile(file,'utf8');for(const m of h.matchAll(/\b(?:href|src)="(\/[^"?#]*)(?:[?#][^"]*)?"/g)){const href=m[1];const dest=resolve(out,'.'+href+(href.endsWith('/')?'index.html':''));assert.ok(dest.startsWith(out),href);assert.ok((await stat(dest)).isFile(),href);}}
  for(const [lang,c] of Object.entries(site)){const other=site[lang==='fi'?'en':'fi'];for(const key of keys){const h=await read(c.paths[key].slice(1)+'index.html');assert.ok(h.includes(`href="${other.paths[key]}"`));assert.ok(h.includes(`hreflang="${other.locale}"`));}}
});
test('preview collects no data on site; contact uses the agreed mailbox',async()=>{
  for(const f of await findHtml()){const h=await readFile(f,'utf8');assert.match(h,/name="robots" content="noindex, nofollow"/);assert.doesNotMatch(h,/<script\b|<form\b/i);for(const m of h.matchAll(/href="mailto:([^"]+)"/gi))assert.equal(m[1],'contact@oikumene.works');assert.doesNotMatch(h,/feedback@oikumene\.works/);}
  for(const c of Object.values(site)){
    const contact=await read(c.paths.feedback.slice(1)+'index.html');assert.match(contact,/mailto:contact@oikumene\.works/);assert.ok(contact.includes(`href="${c.paths.privacy}"`));
    const privacy=await read(c.paths.privacy.slice(1)+'index.html');assert.match(privacy,/Jyri Wennström/);assert.match(privacy,/Cloudflare/);assert.match(privacy,/Tutao GmbH/);assert.match(privacy,/contact@oikumene\.works/);
    const rights=await read(c.paths.rights.slice(1)+'index.html');assert.match(rights,/<h1>[^<]+<\/h1>/);
  }
  for(const path of ['index.html','404.html']){const h=await read(path);assert.match(h,/href="\/fi\/yksityisyys\/"/);assert.match(h,/href="\/en\/privacy\/"/);}
});
test('preview indexing and browser security headers are staged',async()=>{
 assert.equal(await read('robots.txt'),'User-agent: *\nDisallow: /\n');const h=await read('_headers');assert.match(h,/X-Robots-Tag: noindex, nofollow/);assert.match(h,/form-action 'none'/);assert.match(h,/frame-ancestors 'none'/);assert.match(h,/X-Content-Type-Options: nosniff/);
});


test('every page uses the centralized brand and cache-versioned favicon', async()=>{
  const version = svg => createHash('sha256').update(svg).digest('hex').slice(0,12);
  for (const [path,svg,url] of [[brand.markPath,brand.markSvg,brand.markUrl],[brand.faviconPath,brand.faviconSvg,brand.faviconUrl]]) {
    assert.equal(await read(path),svg);
    assert.match(svg,/<svg\b[^>]*viewBox=/);
    assert.doesNotMatch(svg,/<script\b|<foreignObject\b|(?:href|src)=/i);
    assert.equal(url,`/${path}?v=${version(svg)}`);
  }
  for (const file of await findHtml()) {
    const h=await readFile(file,'utf8');
    assert.equal((h.match(/class="brand-mark"/g)||[]).length,1,file);
    assert.equal((h.match(/rel="icon"/g)||[]).length,1,file);
    assert.ok(h.includes(`src="${brand.markUrl}"`),file);
    assert.ok(h.includes(`href="${brand.faviconUrl}"`),file);
    assert.match(h,/<img class="brand-mark"[^>]*alt=""/);
  }
});

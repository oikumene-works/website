// SPDX-License-Identifier: MPL-2.0
// These browser checks serve only the fictional import, with all requests intercepted.
import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {siteFiles} from '../../scripts/site-files.mjs';
import {snapshot} from '../guide-import/import.mjs';
import {localInput} from '../guide-import/source.mjs';

const origin = 'http://127.0.0.1:8133';
const sample = await localInput(fileURLToPath(new URL('../guide-import/example/',import.meta.url)));
const pages = await siteFiles({guide:snapshot(sample)});
const routes = {fi:'/fi/projektit/visual-routines/kayttoohje/', en:'/en/projects/visual-routines/guide/'};
const csp = pages._headers.match(/Content-Security-Policy: (.+)/)[1];
let browser;
before(async () => {
  browser = await chromium.launch({executablePath:process.env.GUIDE_BROWSER, args:['--mute-audio']});
});
after(async () => { await browser?.close(); });

async function pageFor(t, javaScriptEnabled=true) {
  const context = await browser.newContext({javaScriptEnabled});
  const errors = [];
  t.after(async () => {
    await context.close();
    assert.deepEqual(errors, []);
  });
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    const path = url.pathname.slice(1) + (url.pathname.endsWith('/') ? 'index.html' : '');
    if (url.origin !== origin || !Object.hasOwn(pages,path)) {
      errors.push(url.href);
      return route.abort();
    }
    const type = {js:'application/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml'};
    return route.fulfill({body:pages[path],contentType:type[path.split('.').pop()]+'; charset=utf-8',
      headers:{'Content-Security-Policy':csp}});
  });
  const page = await context.newPage();
  page.setDefaultTimeout(4000);
  page.on('pageerror', e => errors.push(e.message));
  return page;
}

const opened = page => page.locator('.guide-chapters details[open] > summary').evaluateAll(nodes=>nodes.map(n=>n.id));
const focused = (page,id) => page.waitForFunction(id=>document.activeElement?.id===id,id);
const tags = ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22a','wcag22aa'];
for (const lang of ['fi','en']) {
  const fi = lang === 'fi', opposite = fi ? 'en':'fi';
  const base = origin + routes[lang];
  test(lang+' direct links, repeated links, keyboard, Back and language switch', async t => {
    const page = await pageFor(t);
    await page.goto(base+'#guide-choose-color');
    await focused(page,'guide-choose-color');
    assert.deepEqual(await opened(page), ['guide-practice','guide-choose-color']);
    await page.keyboard.press('Enter');
    assert.deepEqual(await opened(page), ['guide-practice']);
    await page.locator('.guide-toc a[href="#guide-choose-color"]').click();
    await focused(page,'guide-choose-color');
    await page.locator('.guide-body a[href="#guide-try-again"]').click();
    await focused(page,'guide-try-again');
    await page.goBack();
    await focused(page,'guide-choose-color');
    await page.goForward();
    await focused(page,'guide-try-again');
    await page.locator('a[data-language-choice="'+opposite+'"]').click();
    await focused(page,'guide-try-again');
    assert.equal(page.url(), origin + routes[opposite] + '#guide-try-again');
  });

  test(lang+' search in closed topics and section introductions, clear and restore', async t => {
    const page = await pageFor(t);
    await page.goto(base);
    const input=page.getByRole('searchbox');
    assert.deepEqual(await opened(page),[]);
    for (const [q, target] of [
      [fi?'VÄREJÄ kokeilla'.normalize('NFD'):'DIFFERENT colours','guide-practice'],
      [fi?'SININEN':'blue','guide-choose-color'],
      [fi?'toinen':'another','guide-try-again']
    ]) {
      await input.fill(q);
      const links=page.locator('#manual-results a');
      assert.equal(await links.count(),1);
      assert.equal(await links.first().getAttribute('href'),'#'+target);
      assert.deepEqual(await opened(page),[]);
    }
    await page.locator('#manual-results a').press('Enter');
    await focused(page,'guide-try-again');
    await input.fill('zzzz');
    assert.match(await page.getByRole('status').innerText(),/Ei hakutuloksia|No results/);
    await page.locator('[data-clear]').click();
    await focused(page,'manual-search');
    assert.equal(await input.inputValue(),'');
    assert.deepEqual(await opened(page), ['guide-practice','guide-try-again']);
    await page.locator('[data-open]').click();
    assert.equal((await opened(page)).length,3);
    await page.locator('[data-close]').click();
    assert.equal((await opened(page)).length,0);
    assert.deepEqual(await page.evaluate(()=>[localStorage.length,sessionStorage.length,document.cookie]),[0,0,'']);
  });

  test(lang+' layout, large text and automated accessibility', async t => {
    const page=await pageFor(t);
    await page.goto(base);
    for(const state of ['collapsed','expanded']){
      if(state==='expanded') {
        await page.locator('[data-open]').click();
        await page.getByRole('searchbox').fill(fi?'valitse':'select');
      }
      for(const [width,height] of [[1280,800],[800,1280],[844,390],[390,844],[320,640]]) {
        await page.setViewportSize({width,height});
        for (const scale of [100,200]) {
          const overflow=await page.evaluate(size=>{
            document.documentElement.style.fontSize=size+'%';
            const wide=[...document.querySelectorAll('body *')].filter(el=>{
              const rect=el.getBoundingClientRect();
              return rect.width && (rect.left < -1 || rect.right > innerWidth+1);
            });
            return [document.documentElement.scrollWidth>innerWidth,...wide.map(n=>n.className||n.tagName)];
          },scale);
          assert.deepEqual(overflow,[false],state+' '+width+' '+scale+'%');
        }
      }
      await page.evaluate(()=>document.documentElement.style.removeProperty('font-size'));
      const audit=await new AxeBuilder({page}).withTags(tags).analyze();
      t.diagnostic(state + ' incomplete rules: '+audit.incomplete.map(v=>v.id).join(', '));
      assert.deepEqual(audit.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),[]);
    }
  });

  test(lang+' print selection, full guide and restoration', async t => {
    const page = await pageFor(t);
    await page.goto(base+'#guide-choose-color');
    await focused(page,'guide-choose-color');
    // Keep the OS print dialog closed, then use Chromium's actual print renderer.
    await page.evaluate(()=>{window.print=()=>{};});
    for (const [key,intro,first,second] of [
      ['guide-choose-color',false,true,false],['guide-practice',true,false,false],['all',true,true,true]
    ]) {
      const was = await opened(page);
      await page.locator('[data-print="'+key+'"]').click();
      const bytes = await page.pdf({format:'A4'});
      const text = execFileSync('pdftotext',['-','-'],{input:bytes}).toString().replace(/\s+/g,' ');
      assert.equal(text.includes(fi?'kokeilla':'different'),intro);
      assert.equal(text.includes(fi?'sininen':'blue'),first);
      assert.equal(text.includes(fi?'toinen':'another'),second);
      assert.ok(text.includes('0.0.0-demo'));
      assert.doesNotMatch(text,/Hae käyttöohjeesta|Search the guide|Tulosta aihe|Print topic/);
      assert.deepEqual(await opened(page),was);
      assert.equal(await page.locator('[data-print-omit]').count(),0);
    }
  });

  test(lang+' readable with JavaScript disabled', async t=>{
    const page=await pageFor(t,false);
    await page.goto(base+'#guide-choose-color');
    assert.equal(await page.locator('.guide-chapters details[open]').count(),3);
    assert.equal(await page.locator('.guide-controls').isVisible(),false);
    await page.locator('.guide-body a[href="#guide-try-again"]').click();
    assert.ok(page.url().endsWith('#guide-try-again'));
    await page.locator('.guide-topic').last().locator('[hreflang="'+opposite+'"]').click();
    assert.equal(page.url(),origin+routes[opposite]+'#guide-try-again');
  });
}

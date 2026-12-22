// SPDX-License-Identifier: MPL-2.0
import assert from 'node:assert/strict';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import {snapshot} from './import.mjs';
import {localInput, release, availability} from './source.mjs';
import {siteFiles} from '../../scripts/site-files.mjs';

const sample = await localInput(fileURLToPath(new URL('./example/', import.meta.url)));
const demo = () => structuredClone(sample);
const commit = 'a'.repeat(40);
const tagSha = 'b'.repeat(40);
function change(input, apply) {
  const manifest = JSON.parse(input.files['guide.json']);
  apply(manifest);
  input.files['guide.json'] = JSON.stringify(manifest);
  return input;
}

function stable(version = '1.2.3', code = 40, revision = commit) {
  const input = demo();
  for (const lang of ['fi', 'en']) {
    input.files[lang + '.md'] = input.files[lang + '.md'].replace('0.0.0-demo', version);
  }
  input.revision = revision;
  return change(input, m => Object.assign(m, {versionName: version, versionCode: code}));
}

test('example preserves the section introduction, contents and local topic links', () => {
  const result = snapshot(demo());
  assert.equal(result.fi.sections[0].id, 'guide-practice');
  assert.match(result.fi.sections[0].html, /Voit kokeilla värejä/);
  assert.match(result.en.sections[0].html, /try different colours/);
  for (const lang of ['fi', 'en']) {
    assert.match(result[lang].contents, /href="#guide-choose-color"/);
    assert.match(result[lang].sections[0].topics[0].html, /href="#guide-try-again"/);
  }
  assert.deepEqual(result, snapshot(demo()));
});

test('a local rehearsal has no public provenance and cannot enter production', async () => {
  const local = {...stable(), revision:null};
  assert.throws(() => snapshot(local), /fictional/);
  assert.throws(() => snapshot(demo(), null, true), /stable version/);
  assert.throws(() => snapshot(stable(), null, true), /unpinned/);
  const guide = snapshot(local, null, true);
  const pages = await siteFiles({guide});
  assert.equal(guide.revision, null);
  assert.match(pages['fi/projektit/visual-routines/kayttoohje/index.html'], /Julkaisematon käyttöohje/);
  assert.match(pages['en/projects/visual-routines/guide/index.html'], /Unpublished guide/);
  await assert.rejects(siteFiles({mode:'production',sourceRevision:commit,guide}), /local only/);
  local.files['fi.md'] = local.files['fi.md'].replace('1.2.3', '11.2.3');
  assert.throws(() => snapshot(local, null, true), /guide version/);
});

test('one language may contain additional paragraphs, lists, quotes and links', () => {
  const input = demo();
  input.files['fi.md'] += '\n> [**Palaa**](#valitse-v%C3%A4ri)\n\n3. Ohje\n   - Lisätieto\n';
  const html = snapshot(input).fi.sections[0].topics[1].html;
  assert.match(html, /<blockquote>/);
  assert.match(html, /<a href="#guide-choose-color"><strong>Palaa/);
  assert.match(html, /<ol start="3">/);
  assert.match(html, /<ul>/);
});

test('preserve intentional Markdown line breaks without accepting raw HTML', () => {
  const input = demo();
  for (const lang of ['fi', 'en']) {
    input.files[lang + '.md'] += '\nFirst\\\nSecond  \nThird\nFourth\n';
    const html = snapshot(input)[lang].sections[0].topics[1].html;
    assert.ok(html.includes('First<br />\nSecond<br />\nThird\nFourth'));
    const unsafe = structuredClone(input);
    unsafe.files[lang + '.md'] += '\nFirst<br>Second\n';
    assert.throws(() => snapshot(unsafe), /Unsupported guide text: html_inline/);
  }
});

test('reject inconsistent metadata, duplicate identities and invalid headings', () => {
  for (const edit of [
    m => m.formatVersion++,
    m => m.notes = 'not part of public v1',
    m => m.versionCode = -1,
    m => m.sections[0].id = 'bad id',
    m => m.sections[0].id = 'content',
    m => m.sections[0].topics[0].id = 'practice',
    m => m.sections[0].topics[1].anchors.fi = 'valitse-väri',
    m => delete m.sections[0].anchors.en,
    m => m.sections[0].topics.reverse()
  ]) assert.throws(() => snapshot(change(demo(), edit)));
  const input = demo();
  input.files['fi.md'] = input.files['fi.md'].replace('### Valitse väri', '### Eri nimi');
  assert.throws(() => snapshot(input));
});

test('unsafe content and unresolved destinations are rejected before rendering', () => {
  for (const illegal of [
    '<script>alert(1)</script>', '<img src="a">', '[Broken](#missing)',
    '[Outside](https://example.invalid/)', '![Image](file.png)', '<!-- private -->',
    '### Extra\n\nText', '## Extra\n', '```html\nunsafe\n```'
  ]) {
    const input = demo();
    input.files['en.md'] += '\n' + illegal + '\n';
    assert.throws(() => snapshot(input), illegal);
  }
});

test('resolve a public release to one commit with no network in this test', async () => {
  const stableInput = stable();
  for (const annotated of [true, false]) {
    const used = [];
    const read = async url => {
      if (url.endsWith('/releases/tags/v1.2.3')) {
        return JSON.stringify({tag_name:'v1.2.3', draft:false, prerelease:false, published_at:'test'});
      }
      if (url.endsWith('/git/ref/tags/v1.2.3')) {
        return JSON.stringify({ref:'refs/tags/v1.2.3', object: annotated ?
          {type:'tag', sha:tagSha} : {type:'commit', sha:commit}});
      }
      if (annotated && url.endsWith('/git/tags/' + tagSha)) {
        return JSON.stringify({tag:'v1.2.3', sha:tagSha, object:{type:'commit', sha:commit}});
      }
      assert.ok(url.startsWith('https://raw.githubusercontent.com/oikumene-works/visual-routines/' +
        commit + '/docs/guide/'));
      const filename = url.split('/').pop();
      used.push(filename);
      return stableInput.files[filename];
    };
    assert.deepEqual(await release('v1.2.3', read), stableInput);
    assert.deepEqual(used, ['fi.md', 'en.md', 'guide.json']);
  }
  await assert.rejects(release('main', async () => assert.fail()), /stable/);
  await assert.rejects(release('v1.2.3', async () => '{"draft":true}'), /published/);
});

test('preserve archive, refuse silent reassignment, disappearance and rollback', () => {
  const old = snapshot(stable());
  const next = () => stable('1.2.4', 41, 'c'.repeat(40));
  const history = snapshot(next(), old);
  const retired = structuredClone(old);
  retired.ids.push(['former-topic',0]);
  assert.ok(snapshot(next(), retired).ids.some(([id,level]) => id==='former-topic' && level===0));
  const collision = structuredClone(old);
  collision.ids.push(['choose-color',0]);
  assert.throws(() => snapshot(next(), collision), /retired/);
  assert.deepEqual(history.archive, [{versionName: '1.2.3', revision:commit}]);
  assert.deepEqual(snapshot(next(), history), history);
  assert.throws(() => snapshot(stable(), history), /newer/);
  assert.throws(() => snapshot(change(next(), m => m.sections[0].id = 'other'), old), /missing/);
  assert.throws(() => snapshot(change(next(), m => {
    const [a,b] = m.sections[0].topics;
    [a.id, b.id] = [b.id, a.id];
  }), old), /reassigned/);
  const tampered = stable();
  tampered.files['en.md'] += '\nEdited\n';
  assert.throws(() => snapshot(tampered, old), /same revision/);
});

test('guide actions and assets are present only when a guide has been selected', async () => {
  const guide = snapshot(demo());
  const bare = await siteFiles({guide:null});
  const pages = await siteFiles({guide});
  for (const [prefix, tail] of [['fi/projektit/','kayttoohje/'], ['en/projects/','guide/']]) {
    const project = prefix + 'visual-routines/';
    const path = project + tail;
    assert.equal(bare[path+'index.html'], undefined);
    for (const file of [prefix.slice(0,3)+'index.html', project+'index.html']) {
      const url = 'href="/'+path+'"';
      assert.ok(!bare[file].includes(url));
      assert.ok(pages[file].includes(url));
      const link = pages[file].indexOf(url);
      assert.ok(pages[file].indexOf('packages/io.github.ewoc2026.visualroutines/') < link);
      assert.ok(link < pages[file].indexOf('github.com/oikumene-works/visual-routines'));
    }
    const page = pages[path+'index.html'];
    assert.equal(page.match(/<h1\b/g).length, 1);
    assert.match(page, /id="guide-choose-color"/);
    assert.match(page, /0\.0\.0-demo/);
    assert.match(page, /src="\/assets\/guide.js"/);
    const ids = [...page.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(ids.length, new Set(ids).size);
    for (const [,id] of page.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), id);
  }
  assert.equal(bare['assets/guide.js'], undefined);
  const production = {mode:'production',sourceRevision:'d'.repeat(40)};
  await assert.rejects(siteFiles({...production,guide}), /local only/);
  const archived = snapshot(stable('1.2.4',41,'c'.repeat(40)), snapshot(stable()));
  const guides = Object.values(await siteFiles({...production,guide:archived}))
    .filter(h => h.includes('id="guide-choose-color"'));
  assert.equal(guides.length,2);
  for (const html of guides) {
    assert.ok(html.includes('/blob/'+commit+'/docs/guide/'));
    assert.ok(html.includes('/blob/'+archived.revision+'/docs/guide/'));
    assert.ok(html.includes('GPL-3.0-or-later'));
  }
});

test('F-Droid readiness uses the listed version name and code and handles unavailable data', async () => {
  const {manifest} = snapshot(stable());
  const listing = (versionCode, versionName='1.2.3') => async () => JSON.stringify({
    packageName:'io.github.ewoc2026.visualroutines', suggestedVersionCode:38,
    packages:[{versionCode,versionName},{versionCode:38,versionName:'1.2.1'}]
  });
  assert.equal(await availability(manifest,listing(40)), 'matches latest listed version');
  assert.equal(await availability(manifest,listing(39)), 'pending');
  assert.equal(await availability(manifest,listing(41,'1.2.4')), 'superseded');
  assert.equal(await availability(manifest,listing(40,'1.2.5')), 'unknown');
  assert.equal(await availability(manifest,async () => { throw Error('offline'); }), 'unknown');
});

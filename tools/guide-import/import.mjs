// SPDX-License-Identifier: MPL-2.0
import {mkdir, writeFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {installedGuide, siteFiles} from '../../scripts/site-files.mjs';
import {hashes, localInput, release, availability} from './source.mjs';
import {parseGuide, prepareLanguage} from './markdown.mjs';
import {validateGuide} from './validate.mjs';

const languages = ['fi', 'en'];
const entries = manifest => manifest.sections.flatMap(s => [s, ...s.topics]);

// Retain the former IDs across rewording. Suspicious changes need an editorial
// decision before import. Never infer a replacement by title or list position.
function updateHistory(previous, manifest, revision) {
  if (!previous) return [];
  const incoming = entries(manifest);
  for (const old of entries(previous.manifest)) {
    for (const lang of languages) {
      const match = incoming.find(row => row.anchors[lang] === old.anchors[lang]);
      if (match && match.id !== old.id) throw new Error('Review reassigned heading: ' + old.id);
    }
  }
  if (previous.revision === revision) return previous.archive;
  const {versionCode, versionName} = previous.manifest;
  if (manifest.versionCode <= versionCode) throw new Error('Expected a newer guide version');
  return [{versionName, revision: previous.revision}, ...previous.archive];
}

/** Generate the only data the static renderer needs, without editing the site. */
export function snapshot({files, revision}, previous = null, candidate = false) {
  const manifest = JSON.parse(files['guide.json']);
  if (candidate && revision !== null) throw new Error('A local candidate must be unpinned');
  if (revision === null && !candidate) {
    if (manifest.versionName !== '0.0.0-demo' || previous) throw new Error('Expected a fictional example');
  } else if ((!candidate && !/^[a-f0-9]{40}$/.test(revision)) ||
      !/^\d+\.\d+\.\d+$/.test(manifest.versionName)) {
    throw new Error('Expected a stable version and a public commit for a release');
  }
  const parsed = Object.fromEntries(languages.map(lang => [lang, parseGuide(files[lang + '.md'])]));
  const headings = Object.fromEntries(languages.map(lang =>
    [lang, [parsed[lang].intro, ...parsed[lang].headings]]));
  const map = validateGuide(manifest, headings, new Map(previous?.ids));
  const digest = hashes(files);
  if (previous && revision === previous.revision &&
      Object.keys(digest).some(path => digest[path] !== previous.hashes[path])) {
    throw new Error('Changed input at the same revision');
  }
  const archive = updateHistory(previous, manifest, revision);
  const data = {revision, hashes: digest, manifest, ids: [...map.ids], archive};
  for (const lang of languages) {
    data[lang] = prepareLanguage(parsed[lang], map, lang, manifest.versionName);
  }
  return data;
}

async function run([mode, input, destination, ...extra]) {
  if (!['--example', '--candidate', '--release'].includes(mode) || !input || !destination || extra.length) {
    throw new Error('Usage: node import.mjs (--example DIRECTORY | --candidate DIRECTORY | --release vX.Y.Z) NEW_DIRECTORY');
  }
  const published = mode === '--release';
  const source = published ? await release(input) : await localInput(input);
  const previous = mode === '--example' ? null : await installedGuide();
  const data = snapshot(source, previous, mode === '--candidate');
  const pages = await siteFiles({guide: data});
  // Write into a new staging directory only. Never replace public/, dist/ or a snapshot.
  const dir = resolve(destination);
  await mkdir(dir, {mode: 0o700});
  for (const [file, body] of Object.entries(pages)) {
    const path = join(dir, 'site', file);
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path, body, {flag: 'wx'});
  }
  if (published) await writeFile(join(dir, 'vr-guide.json'), JSON.stringify(data, null, 2) + '\n', {flag: 'wx'});
  console.log('Prepared ' + data.manifest.versionName + ' for local review in ' + dir);
  if (published) console.log('F-Droid listing (' + data.manifest.versionName + '): ' + await availability(data.manifest));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  run(process.argv.slice(2)).catch(error => {
    console.error('Guide import refused: ' + error.message);
    process.exitCode = 1;
  });
}

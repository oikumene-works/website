// SPDX-License-Identifier: MPL-2.0
// The ordinary website build never imports this module or contacts a remote.
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';

export const filenames = ['fi.md', 'en.md', 'guide.json'];
const repo = 'oikumene-works/visual-routines';
const api = 'https://api.github.com/repos/' + repo;
const sha = value => typeof value === 'string' && /^[0-9a-f]{40}$/.test(value);

export function hashes(files) {
  return Object.fromEntries(filenames.map(name => [
    name, createHash('sha256').update(files[name]).digest('hex')
  ]));
}

export async function localInput(directory) {
  const files = {};
  for (const name of filenames) files[name] = await readFile(join(directory, name), 'utf8');
  return {files, revision: null};
}

async function download(url) {
  const response = await fetch(url, {redirect: 'error', signal: AbortSignal.timeout(20000)});
  if (!response.ok) throw new Error('Failed to retrieve ' + url + ' (' + response.status + ')');
  return new TextDecoder('utf-8', {fatal: true}).decode(await response.arrayBuffer());
}

/** Resolve one explicitly chosen stable public release. Never read a moving branch. */
export async function release(tag, get = download) {
  if (!/^v[0-9]+\.[0-9]+\.[0-9]+$/.test(tag)) throw new Error('Expected a stable vX.Y.Z tag');
  const json = async path => JSON.parse(await get(api + path));
  const info = await json('/releases/tags/' + tag);
  if (info.draft !== false || info.prerelease !== false || !info.published_at || info.tag_name !== tag) {
    throw new Error('Not a published stable release for ' + tag);
  }
  const ref = await json('/git/ref/tags/' + tag);
  if (ref.ref !== 'refs/tags/' + tag) throw new Error('Unexpected release reference');
  let object = ref.object;
  if (object.type === 'tag' && sha(object.sha)) {
    const annotated = await json('/git/tags/' + object.sha);
    if (annotated.tag !== tag || annotated.sha !== object.sha) throw new Error('Tag identity changed');
    object = annotated.object;
  }
  if (object.type !== 'commit' || !sha(object.sha)) throw new Error('Expected a commit');
  const revision = object.sha;
  const files = {};
  for (const name of filenames) {
    files[name] = await get('https://raw.githubusercontent.com/' + repo + '/' + revision + '/docs/guide/' + name);
  }
  if ('v' + JSON.parse(files['guide.json']).versionName !== tag) {
    throw new Error('Guide and release versions differ');
  }
  return {files, revision};
}

/** One informational check during a requested import. Only the maintainer can authorise release. */
export async function availability(manifest, get = download) {
  const packageName = 'io.github.ewoc2026.visualroutines';
  try {
    const listing = JSON.parse(await get('https://f-droid.org/api/v1/packages/' + packageName));
    const versions = listing.packages;
    if (listing.packageName !== packageName || !Array.isArray(versions) || !versions.length ||
        !versions.every(v => Number.isSafeInteger(v.versionCode) && v.versionCode > 0)) return 'unknown';
    const latest = Math.max(...versions.map(v => v.versionCode));
    if (latest < manifest.versionCode) return 'pending';
    if (latest > manifest.versionCode) return 'superseded';
    return versions.some(v => v.versionCode === latest && v.versionName === manifest.versionName)
      ? 'matches latest listed version' : 'unknown';
  } catch {
    return 'unknown';
  }
}

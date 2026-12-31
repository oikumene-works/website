// SPDX-License-Identifier: MPL-2.0
import {execFileSync} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {site} from '../src/content.mjs';
import {projects} from '../src/projects.mjs';
import {brand} from '../src/brand.mjs';
import {renderSite} from '../src/render.mjs';

export const root=resolve(fileURLToPath(new URL('../',import.meta.url)));
const source=file=>readFile(join(root,'src',file),'utf8');

// Install a reviewed snapshot deliberately. Builds with no guide stay unchanged.
export async function installedGuide(){
 try {
  const guide=JSON.parse(await source('vr-guide.json'));
  if(!/^[a-f0-9]{40}$/.test(guide?.revision))throw new Error('Expected a pinned public guide snapshot');
  return guide;
 } catch (error) {
  if(error.code==='ENOENT')return null;
  throw error;
 }
}

export const translationFiles=['translation.js','translation-text.js','translation.css'];
export const passageFiles=['passage.js','passage-text.js','passage-reader.js','passage-numbers.js','passage.css'];

export async function siteFiles(options={}){
 return renderSite(site,projects,brand,await source('styles.css'),await source('language.js'),await source('preview-headers.txt'),{
  guide:await installedGuide(),
  guideStyle:await source('guide.css'),
  guideScript:await source('guide.js'),
  ...options,
  translationAssets:Object.fromEntries(await Promise.all(translationFiles.map(async name=>[name,await source(name)]))),
  passageAssets:Object.fromEntries(await Promise.all(passageFiles.map(async name=>[name,await source(name)]))),
  perspectivesScript:await source('perspectives.js'),
  wordingScript:await source('wording.js'),
  wordingText:await source('wording-text.js'),
  wordingStyle:await source('wording.css'),
  experimentScript:await source('what-if.js'),
  experimentText:await source('what-if-text.js'),
  experimentStyle:await source('what-if.css'),
  builderScript:await source('prompt-builder.js'),
  builderStyle:await source('prompt-builder.css')
 });
}

// Only production needs Git. A surrounding repository or a CI variable alone
// cannot establish the provenance of the files in this checkout.
export function productionRevision(){
 const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
 if(resolve(git('rev-parse','--show-toplevel'))!==root)throw new Error('Build from the website Git repository root.');
 const sha=git('rev-parse','--verify','HEAD^{commit}');
 for(const name of ['GITHUB_SHA','WORKERS_CI_COMMIT_SHA']){
  if(process.env[name]!==undefined && process.env[name]!==sha)throw new Error(name+' differs from Git HEAD.');
 }
 const changes=git('status','--porcelain','--untracked-files=all','--','src','scripts','LICENSES','package.json','cloudflare.config.ts');
 if(changes)throw new Error('Production inputs differ from Git HEAD. Commit or restore them first.\n'+changes);
 return sha;
}

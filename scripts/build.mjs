// SPDX-License-Identifier: MPL-2.0
import {mkdir,writeFile,rm} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {root,siteFiles,productionRevision} from './site-files.mjs';

const args=process.argv.slice(2);
if(args.length>1 || (args.length===1 && args[0]!=='--production')){
 throw new Error('Usage: node scripts/build.mjs [--production]');
}
const production=args[0]==='--production';
// Stop the old Workers Builds main trigger before it can deploy a preview.
if(!production && process.env.WORKERS_CI_BRANCH==='main'){
 throw new Error('Refusing to build public/ for the main Worker. Check docs/RELEASE.md before enabling production.');
}
const out=join(root,production?'dist':'public');
const options=production?{mode:'production',sourceRevision:productionRevision()}:{};
const pages=await siteFiles(options);
await rm(out,{recursive:true,force:true});
for(const [rel,data] of Object.entries(pages)){
 const dest=join(out,rel);
 await mkdir(dirname(dest),{recursive:true});
 await writeFile(dest,data,'utf8');
}
console.log('Built '+Object.keys(pages).filter(p=>p.endsWith('.html')).length+' HTML pages and shared assets in '+
 (production?'dist/ from '+options.sourceRevision:'public/ (preview)'));

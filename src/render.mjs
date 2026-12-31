// SPDX-License-Identifier: MPL-2.0
import { guidePath, guideAction, renderGuide } from './render-guide.mjs';
import { renderBuilder } from './render-builder.mjs';
import { renderTranslation } from './render-translation.mjs';
import { renderPassage } from './render-passage.mjs';
import { renderWording } from './render-wording.mjs';
import { renderWhatIf } from './render-what-if.mjs';
import { languageChoice } from './content.mjs';

// Static renderer; directory, project data and page shell are independent.
// The separate development preview links to the published home in each language.
export const previewMode='development';
export function renderSite(site,projects,brand,css,language,headers,{
 mode=previewMode,sourceRevision,perspectivesScript='',builderScript='',builderStyle='',
 experimentScript='',experimentText='',experimentStyle='',
 passageAssets={},translationAssets={},
 wordingScript='',wordingText='',wordingStyle='',guide=null,guideScript='',guideStyle=''
}={}){
 if(!['prelaunch','development','production'].includes(mode))throw new TypeError('Unknown site mode');
 const indexable=mode==='production';
 if(indexable && (typeof sourceRevision!=='string'||!/^[a-f0-9]{40}$/.test(sourceRevision)||/^0+$/.test(sourceRevision))){
  throw new TypeError('Production needs the full source commit SHA.');
 }
 const ref=indexable?sourceRevision:'preview/integrated-site';
 const repo='https://github.com/oikumene-works/website';
 const sourceUrls={
  tree:repo+'/tree/'+ref,
  scope:repo+'/blob/'+ref+'/LICENSES/README.md',
  mpl:repo+'/blob/'+ref+'/LICENSES/MPL-2.0.txt'
 };
 if(guide && indexable && !guide.revision)throw new Error('Unpublished guides are local only');
 const out={};
 const origin='https://oikumene.works';
 const indexUrls=[];
 const t=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
 // Suggest word breaks in visible headings even without a Finnish dictionary.
 // Keep titles, links and the editorial source free of soft hyphens.
 const breaks=new Map(['Syvä-tutkimus-ohjeen','muodos-taja','kään-tä-mi-seen','Sähkö-posti-yhteyden-otot',
   'Kir-joit-ta-jan','lu-ke-mat-ta','ruudun-lukijan','lähde-koodista','kahvin-keitintä','vas-tauk-seni',
   'kir-joi-tuk-set','Kir-joi-tuk-set','Istuma-jär-jestys','Uuden-vuoden-aatto','Puhelin-tuki','Tilin-päätös']
   .map(word=>[word.replaceAll('-',''),word.replaceAll('-','&shy;')]));
 const heading=s=>t(s).replace(/\p{L}+/gu,word=>breaks.get(word)??word);
 const p=(s,cls='')=>`<p${cls?` class="${cls}"`:''}>${t(s)}</p>`;
 const link=(url,label,attrs='')=>`<a href="${t(url)}"${attrs?' '+attrs:''}>${t(label)}</a>`;
 const keys=['home','archive','about','feedback','privacy','agape','builder','perspectives','whatIf','wording','passage','translation','rights'];
 const footerKeys=['about','privacy','rights','feedback'];
 const navKeys=['home','about','feedback'];
 const questionPath=(c,id)=>c.paths.perspectives+c.perspectives[id].slug+'/';
 const projectPath=(c,id)=>c.projectBase+id+'/';
 const brandLink=(url,label)=>`<a href="${t(url)}" class="brand"><img class="brand-mark" src="${t(brand.markUrl)}" width="36" height="36" alt="" decoding="async"><span>${t(label)}</span></a>`;
 // Development previews show the release metadata behind noindex. The
 // retired prelaunch mode has no deployed language destinations.
 function alternates(fi,en,home=false){
  if(mode==='prelaunch')return '';
  const variants=[['fi',fi],['en',en]];
  if(home)variants.push(['x-default','/']);
  return variants.map(([lang,path])=>`<link rel="alternate" hreflang="${lang}" href="${t(origin+path)}">\n`).join('');
 }
 function head(lang,title,{path,description,links='',key}={}){
  // The missing-page response has no indexable route in any build.
  const canIndex=indexable && path!==undefined;
  if(canIndex)indexUrls.push(origin+path);
  return `<!doctype html>
<!-- Technical template source: MPL-2.0. Source: ${sourceUrls.tree} ; scope: ${sourceUrls.scope}${indexable?' ; licence: '+sourceUrls.mpl:''} . Editorial content and brand are separately governed. -->
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${canIndex?'':'<meta name="robots" content="noindex, nofollow">\n'}<meta name="referrer" content="no-referrer">
<title>${t(title)}</title>
${description?`<meta name="description" content="${t(description)}">\n`:''}<link rel="stylesheet" href="/assets/site.css">
${key==='guide'?'<link rel="stylesheet" href="/assets/guide.css">\n':''}${key==='builder'?'<link rel="stylesheet" href="/assets/prompt-builder.css">\n':''}${key==='whatIf'?'<link rel="stylesheet" href="/assets/what-if.css">\n':''}${key==='wording'?'<link rel="stylesheet" href="/assets/wording.css">\n':''}${key==='passage'?'<link rel="stylesheet" href="/assets/passage.css">\n':''}${key==='translation'?'<link rel="stylesheet" href="/assets/translation.css">\n':''}<link rel="icon" type="image/svg+xml" sizes="any" href="${t(brand.faviconUrl)}">
${links}<script defer src="/assets/language.js"></script>
${(key==='question'||key==='whatIf')&&perspectivesScript?'<script defer src="/assets/perspectives.js"></script>\n':''}${key==='whatIf'?'<script type="module" src="/assets/what-if.js"></script>\n':''}${key==='wording'?'<script type="module" src="/assets/wording.js"></script>\n':''}${key==='passage'?'<script type="module" src="/assets/passage.js"></script>\n':''}${key==='translation'?'<script type="module" src="/assets/translation.js"></script>\n':''}${key==='builder'?'<script defer src="/assets/prompt-builder.js"></script>\n':''}${key==='guide'?'<script defer src="/assets/guide.js"></script>\n':''}</head>
`;
 }
 function banner(c){
  if(mode==='production')return '';
  if(mode==='prelaunch'){
   return c?`<div class="preview">${t(c.preview)}</div>`:'<div class="preview"><span lang="fi">Suunnitteluesikatselu</span> / Design preview</div>';
  }
  // A new draft may have no published counterpart. Link to the same-language home.
  const message=locale=>t(locale.development)+' · '+link(origin+locale.paths.home,locale.publishedLink);
  const text=c?message(c):`<span lang="fi">${message(site.fi)}</span><br><span lang="en">${message(site.en)}</span>`;
  return `<div class="preview">${text}</div>`;
 }
 function shell(c,key,title,body,id=null,summary){
  const pathFor=locale=>key==='guide'?guidePath(locale):key==='question'?questionPath(locale,id):id?projectPath(locale,id):locale.paths[key];
  const fi=pathFor(site.fi),en=pathFor(site.en);
  const links=alternates(fi,en,key==='home');
  const label=c.search.titles[id??key]??title+' | '+c.brand;
  const description=c.search.descriptions[id??key]??summary;
  const footer=mode==='prelaunch'?c.prelaunchFooter:c.brand;
  const footerLabels={...c.nav,about:c.about.heading};
  const choice=`<nav class="language-choice" aria-label="${t(c.langLabel)}">${['fi','en'].map(l=>link(l==='fi'?fi:en,l.toUpperCase(),`lang="${l}" hreflang="${l}" aria-label="${l==='fi'?'FI – Suomi':'EN – English'}" data-language-choice="${l}"${l===c.locale?' aria-current="true"':''}`)).join('<span aria-hidden="true">/</span>')}</nav>`;
  return head(c.locale,label,{path:pathFor(c),description,links,key})+`<body>\n<a class="skip" href="#content">${t(c.skip)}</a>\n${banner(c)}\n<header><div class="wrap header-row">${brandLink(c.paths.home,c.brand)}<nav class="main-nav" aria-label="${t(c.navLabel)}"><ul class="nav-list">${navKeys.map(k=>`<li>${link(c.paths[k],c.nav[k],key===k&&!id?'aria-current="page"':'')}</li>`).join('')}</ul></nav>${choice}</div></header>\n<main id="content" class="wrap${key==='builder'?' builder-page':''}"><div class="${key==='guide'?'guide-page':key==='builder'?'builder-container':'prose'}">${body}</div></main>\n<footer><div class="wrap">${p(footer)}<nav aria-label="${t(c.footerNavLabel)}" class="footer-nav"><ul class="footer-links">${footerKeys.map(k=>`<li>${link(c.paths[k],footerLabels[k],key===k&&!id?'aria-current="page"':'')}</li>`).join('')}</ul></nav></div></footer>\n</body></html>\n`;
 }
 // Actions may have different labels and destinations for each language. No
 // generic call to action, no empty wrapper, no compulsory external target.
 function actions(q,c,detail=false){
  const links=detail?[...(q.actions??[]),...(q.detailActions??[])]:q.actions??[];
  const a=links.map(x=>x[c.locale]).filter(Boolean);
  if(guide && q.id==='visual-routines')a.splice(1,0,guideAction(c));
  return a.length?`<div class="project-actions${detail?' project-detail-actions':''}">${a.map(x=>link(x.href,x.label)).join('')}</div>`:'';
 }
 // Native, independent disclosure elements; no JavaScript needed to expand them.
 function directory(c,newest){
  const rows=area=>`<ul class="project-list">${projects.filter(q=>(q.area??'software')===area).map(q=>{
   const d=q[c.locale];
   const notes=(d.metadata??[]).filter(x=>x.showOnHome).map(x=>`<p><em>${t(x.value)}</em></p>`).join('');
   const entry=`<li id="entry-${t(q.id)}"><h3>${link(projectPath(c,q.id),d.name)}</h3>${d.description?p(d.description):''}${notes}${actions(q,c)}</li>`;
   if(q.id!=='deep-research-guide')return entry;
   // Translation help opens directly, without a separate project description page.
   return entry+`<li id="entry-translation-help"><h3>${heading(c.translation.heading)}</h3>${p(c.translation.description)}<div class="project-actions">${link(c.paths.translation,c.translation.action)}</div></li>`;
  }).join('')}</ul>`;
  const folder=(id,label,body,cls='')=>`<details id="${id}" class="folder ${cls}"><summary><svg class="folder-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path class="folder-closed" d="M3 6h7l2 2h9v12H3z"/><path class="folder-open" d="M3 19V6h7l2 2h9v3M3 19l4-8h15l-3 8z"/></svg><span>${heading(label)}</span></summary><div class="folder-body">${body}</div></details>`;
  const groups=[
   ['reflection-heading',c.home.reflection,rows('reflection')],
   ['projects-heading',c.home.projects,folder('software-heading',c.home.software,rows('software'))+folder('tools-heading',c.home.tools,rows('tools'))],
   ['articles-heading',c.home.articles,
    '<div class="latest-articles"><h2>'+t(c.home.latest)+'</h2>'
    +link(c.paths.archive,c.archive.heading+' ('+newest.length+')')+'</div>'
    +readingList(c,newest.slice(0,3),{level:'h3',showAuthor:true})],
   ['contributors-heading',c.home.contributors,readingList(c,c.contributors)]
  ];
  return `<h1 class="visually-hidden">${t(c.home.heading)}</h1><div class="home-directory">${groups.map(([id,label,body])=>folder(id,label,body,'top-folder')).join('')}</div>`;
 }
 function archive(c,newest){
  let html='<h1>'+heading(c.archive.heading)+'</h1>';
  const monthName=new Intl.DateTimeFormat(c.locale,{month:'long',timeZone:'UTC'});
  for(const [year,entries] of Map.groupBy(newest,a=>a.published.slice(0,4))){
   html+='<h2>'+t(year)+'</h2>';
   const months=Map.groupBy(entries,a=>a.published.slice(0,7));
   for(const [month,items] of months){
    if(months.size>1)html+='<h3>'+t(monthName.format(new Date(month+'-01')))+'</h3>';
    html+=readingList(c,items,{level:months.size>1?'h4':'h3',showAuthor:true});
   }
  }
  return html;
 }
 function publicationDate(c,{published}){
  const exact=published.length===10;
  const locale=c.locale==='fi'?'fi-FI':'en-GB';
  const options=exact?{dateStyle:locale==='fi-FI'?'short':'long'}:{month:'long',year:'numeric'};
  const label=new Intl.DateTimeFormat(locale,{...options,timeZone:'UTC'}).format(new Date(published));
  return '<time datetime="'+published+'">'+t(label)+'</time>';
 }
 function readingList(c,entries,{level='h2',showAuthor=false}={}){
  return '<ul class="project-list">'+entries.map(item=>{
   // Keep the separator with the name and the whole entry in one focus stop.
   const suffix=showAuthor?` <span class="article-author"><span aria-hidden="true">·</span>&nbsp;${t(item.author.title)}</span>`:'';
   const label=item.published
    ? '<span class="article-title">'+(breaks.get(item.title)??t(item.title))+suffix+'</span> '+publicationDate(c,item)
    : t(item.title);
   const cls=item.published?' class="article-entry"':'';
   return `<li${cls}><${level}><a href="${t(c.paths[item.key])}">${label}</a></${level}></li>`;
  }).join('')+'</ul>';
 }
 function inlineText(value){
  if(typeof value==='string')return t(value);
  return value.map(part=>{
   if(typeof part==='string')return t(part);
   if('term' in part)return '<i>'+t(part.term)+'</i>';
   if('lang' in part&&'text' in part)return '<span lang="'+t(part.lang)+'">'+t(part.text)+'</span>';
   if('strong' in part)return '<strong>'+t(part.strong)+'</strong>';
   if('em' in part)return '<em'+(part.lang?' lang="'+t(part.lang)+'"':'')+'>'+inlineText(part.em)+'</em>';
   if('suffix' in part)return '<span class="compound-suffix">'+t(part.suffix)+'</span>';
   if('prelaunch' in part)return t(mode==='prelaunch'?part.prelaunch:part.afterLaunch);
   return link(part.url,part.label);
  }).join('');
 }
 function clause(c){return '<h3>'+t(c.heading)+'</h3>'+c.blocks.map(b=>b.paragraph?'<p>'+inlineText(b.paragraph)+'</p>':'<ul>'+b.items.map(i=>'<li>'+inlineText(i)+'</li>').join('')+'</ul>').join('');}
 const paragraph=x=>'<p>'+inlineText(x)+'</p>';
 function readingBlocks(blocks){
  return blocks.map(block=>{
   if(typeof block==='string'||Array.isArray(block))return paragraph(block);
   if(block.heading)return '<h2>'+heading(block.heading)+'</h2>';
   if(block.divider)return '<hr>';
   if(block.lines)return '<blockquote class="quoted-lines" lang="'+t(block.lang)+'"><p>'+block.lines.map(t).join('<br>')+'</p></blockquote>';
   if(block.quote)return '<blockquote>'+block.quote.map(paragraph).join('')+'</blockquote>';
   if(block.ordered)return '<ol>'+block.ordered.map(item=>'<li>'+item.map(paragraph).join('')+'</li>').join('')+'</ol>';
   if(block.items)return '<ul>'+block.items.map(item=>'<li>'+inlineText(item)+'</li>').join('')+'</ul>';
   throw new TypeError('Unknown editorial block');
  }).join('');
 }
 function articlePage(c,article){
  const author=article.author;
  const byline=(c.locale==='en'?'By ':'')+link(c.paths[author.key],author.title);
  const credit='<p class="byline"><em>'+byline+'</em> '+publicationDate(c,article)+'</p>';
  const translator=article.translator;
  const translation=translator?'<p><em>'+(c.locale==='en'?'Translated from Finnish by ':'Englanniksi kääntänyt ')+link(c.paths[translator.key],translator.title)+'</em></p>':'';
  return '<article><h1>'+heading(article.title)+'</h1>'+credit+translation+readingBlocks(article.blocks)+'</article>';
 }
 function contributorPage(c,author){
  const articles=c.articles.filter(article=>article.author.key===author.key);
  const list=articles.length?'<h2>'+t(c.home.articles)+'</h2>'+readingList(c,articles,{level:'h3'}):'';
  return '<h1>'+heading(author.title)+'</h1>'+readingBlocks(author.blocks)+list;
 }
 function references(refs,paths){
  if(!refs?.length)return '';
  const links=refs.map(r=>link(r.href??paths[r.page],r.label,
   r.description?'aria-label="'+t(r.label+' – '+r.description)+'"':''));
  return '<p class="principles-reference">'+links.join('<span aria-hidden="true">·</span>')+'</p>';
 }
 function sectionUrl(item){
  if(!('websiteSource' in item))return item.url;
  if(!Object.hasOwn(sourceUrls,item.websiteSource))throw new TypeError('Unknown website source link');
  return sourceUrls[item.websiteSource];
 }
 function sections(ss,paths){return ss.map(s=>'<section'+(s.id?' id="'+t(s.id)+'"':'')+'><h2>'+heading(s.heading)+'</h2>'+(s.items?.length?'<ul>'+s.items.map(x=>'<li>'+t(x)+'</li>').join('')+'</ul>':'')+s.paragraphs.map(paragraph).join('')+references(s.references,paths)+(s.links?.length?'<ul>'+s.links.map(x=>'<li>'+link(sectionUrl(x),x.label)+'</li>').join('')+'</ul>':'')+(s.clauses??[]).map(clause).join('')+'</section>').join('');}
 function about(c){const d=c.about;return `<h1>${t(d.heading)}</h1>${d.lead?p(d.lead):''}${sections(d.sections,c.paths)}`;}
 function agape(c){
  const d=c.agape;
  const sources=d.sources.map(s=>'<li>'+inlineText(s)+'</li>').join('');
  return `<h1>${t(d.heading)}</h1>${d.paragraphs.map(paragraph).join('')}<h2>${t(d.sourcesHeading)}</h2><ul>${sources}</ul>`;
 }
 function contactLink(c){
  const d=c.perspectives;
  return `<div class="question-contact">${link(c.paths.feedback,d.contact)}${p(d.feedback,'aside')}</div>`;
 }
 function perspectives(c){
  const d=c.perspectives;
  const entries=d.topics.map(id=>`<li id="${t(id)}">${link(questionPath(c,id),d[id].title)}</li>`);
  return `<div class="perspectives"><h1>${heading(d.heading)}</h1>`+p(d.intro,'lead')
   +p(d.privacy,'aside')+`<ul class="topic-list">${entries.join('')}</ul>`
   +`<h2>${t(c.passage.section)}</h2><ul class="topic-list"><li>${link(c.paths.passage,c.passage.heading)}</li><li>${link(c.paths.translation,c.translation.heading)}</li></ul>`
   +`<h2>${t(c.whatIf.type)}</h2><ul class="topic-list"><li>${link(c.paths.whatIf,c.whatIf.topic)}</li></ul>`
   +contactLink(c)+'</div>';
 }
 function promptHelp(help){
  return `<details class="folder prompt-help"><summary><span>${t(help.title)}</span></summary><ol>`
   +`<li><span class="copy-with-button" hidden>${inlineText(help.button)}</span>`
   +`<span class="copy-by-hand">${inlineText(help.manual)}</span> ${t(help.privacy)} ${t(help.editor)}</li>`
   +help.steps.map(step=>'<li>'+inlineText(step)+'</li>').join('')+'</ol></details>';
 }
 // Only explicit research requests can extend the prompt. No answer or
 // comparison is used, and the original prompt works without JavaScript.
 function promptOptions(labels,options=[]){
  const rows=options.map((option,i)=>{
   const reason='request-reason-'+i;
   return `<div class="prompt-option">
    <div class="request-row">
     <label><input type="checkbox" autocomplete="off"><span>${t(option.label)}</span></label>
     <button type="button" class="request-why" aria-label="${t(labels.why+' '+option.label)}" aria-controls="${reason}" aria-expanded="false">${t(labels.why)}</button>
    </div>
    <p id="${reason}" class="request-reason" hidden>${t(option.why)}</p>
    <div class="request-change" hidden>
     <strong class="request-added">${t(labels.added)}</strong>
     <strong class="request-removed" hidden>${t(labels.removed)}</strong>
     <blockquote translate="no">${t(option.text)}</blockquote>
     <p class="request-reminder" hidden>${t(labels.reminder)}</p>
    </div>
   </div>`;
  }).join('');
  return `<details class="folder prompt-custom" hidden data-one="${t(labels.one)}" data-many="${t(labels.many)}" data-single-heading="${t(labels.singleHeading)}" data-plural-heading="${t(labels.pluralHeading)}">
   <summary><span>${t(labels.title)}</span><span class="request-count" hidden></span></summary>
   ${rows}
   <label for="own-request">${t(labels.field)} <span class="aside">${t(labels.optional)}</span></label>
   <textarea id="own-request" rows="3" autocomplete="off" aria-describedby="request-hint"></textarea>
   <p id="request-hint" class="aside">${t(labels.hint)}</p>
  </details>`;
 }
 function research(d,q){
  const r=d.research;
  const list=answers=>Object.values(answers).map(a=>'- '+a+(/[.!?]$/.test(a)?'':'.')).join('\n');
  const question=[r.start,q.title,q.situation,q.prompt,q.note].join('\n\n');
  const parts=[r.instructions,list(q.answers)];
  if(q.followUp){
   const f=q.followUp;
   parts.push(r.condition,q.answers[f.when],d.follow.toUpperCase(),f.prompt,list(f.answers),r.followReview);
  }
  parts.push(r.end);
  const text=t(question)+'<mark class="prompt-additions"></mark>\n\n'+t(parts.join('\n\n'));
  return `<section class="research" id="${t(r.anchor)}"><h2>${t(r.heading)}</h2>`+p(r.intro)+p(r.editing)
   +promptOptions(r.customise,q.researchOptions)
   +promptTools(r,text)+'</section>';
 }
 function promptTools(r,text){
  return `<div class="copy-row"><button type="button" class="copy-prompt" hidden data-copied="${t(r.copied)}" data-manual="${t(r.manual)}">${t(r.copy)}</button>`
   +'<span class="aside" role="status" aria-atomic="true"></span></div>'
   +promptHelp(r.help)
   +`<details class="folder prompt-text"><summary><span>${t(r.show)}</span></summary><pre translate="no">${text}</pre></details>`
   +'<div class="prompt-notice aside">'+r.notice.map(line=>p(line)).join('')+'</div>';
 }
 function question(c,id){
  const d=c.perspectives,q=d[id];
  function comparison(key,reading,follow){
   const level=follow?3:2;
   const voice=v=>'<section class="voice">'
    +`<h${level+1}>${t(v.name)} <span>${t(v.period)}</span></h${level+1}>`
    +p(v.text)+p(v.follow?.[follow]??v[key]??v.limit,'relation')
    +`<p class="reference">${link(v.href,v.source,'hreflang="en" rel="noreferrer"')}</p></section>`;
   return '<div class="comparison">'+p(reading,'reading-back')
    +`<h${level}>${t(d.compare)}</h${level}>`+p(d.editorial,'aside')
    +q.voices.map(voice).join('')+'</div>';
  }
  function options(group,step=q){
   const choices=Object.entries(step.answers).map(([key,label])=>{
    const body=key===step.followUp?.when
     ?`<div class="follow-up"><h2>${t(d.follow)}</h2>`+p(q.followUp.prompt,'prompt')+options('follow',q.followUp)+'</div>'
     :comparison(step===q?key:q.followUp.when,step.readings[key],step===q?undefined:key);
    return `<details class="answer" name="${t(group)}" data-choice="${t(key)}"><summary><span>${t(label)}</span><span class="change">${t(d.change)}</span></summary>${body}</details>`;
   });
   return '<div class="answers">'+choices.join('\n')+'</div>';
  }
  const pos=d.topics.indexOf(id),prev=d.topics[pos-1],next=d.topics[pos+1];
  return `<div class="perspectives question-page"><p class="question-back">${link(d.path,d.all)}</p><h1>${heading(q.title)}</h1>`
   +`<div class="questions scenario" id="${t(id)}">`+p(q.situation)+p(q.prompt,'prompt')+p(q.note,'aside')
   +options(id)+p(d.privacy,'aside')+'</div>'+research(d,q)
   +`<nav class="other-questions" aria-label="${t(d.heading)}">`
   +(prev?link(questionPath(c,prev),d.previous,'rel="prev"'):'')
   +(next?link(questionPath(c,next),d.next,'rel="next"'):'')+'</nav>'
   +contactLink(c)+'</div>';
 }
 function project(c,q){
  const d=q[c.locale],m=d.metadata??[];
  return `<h1>${heading(d.name)}</h1>${d.description?p(d.description,'lead'):''}${actions(q,c,true)}`
   +(d.detail??[]).map(s=>p(s)).join('')+sections(d.sections??[],c.paths)
   +(m.length?`<section class="project-details"><h2>${t(q.area==='reflection'?(c.locale==='fi'?'Lisätietoja':'Further information'):c.projectDetails)}</h2><dl>${m.map(x=>`<dt>${t(x.label)}</dt><dd>${x.href?link(x.href,x.value):t(x.value)}</dd>`).join('')}</dl></section>`:'')
   +`<p class="back-link">${link(c.paths.home+'#entry-'+q.id,c.home.back)}</p>`;
 }
 function feedback(c){const d=c.feedback;return `<h1>${t(d.heading)}</h1>${p(d.lead,'lead')}<p class="feedback-address">${link("mailto:"+d.address,d.address)}</p>${sections(d.sections,c.paths)}`;}
 function info(c,d){return `<h1>${t(d.heading)}</h1><p class="lead">${inlineText(d.lead)}</p>${sections(d.sections,c.paths)}`;}
 for(const c of Object.values(site)){
  // Only months are recorded. Keep the editorial order within each month.
  const newest=c.articles.toSorted((a,b)=>b.published.localeCompare(a.published));
  const bodies={home:()=>directory(c,newest),archive:()=>archive(c,newest),about:()=>about(c),feedback:()=>feedback(c),privacy:()=>info(c,c.privacy),agape:()=>agape(c),builder:()=>renderBuilder(c.builder,{t,heading,inlineText}),perspectives:()=>perspectives(c),rights:()=>info(c,c.rights)};
  bodies.translation=()=>renderTranslation(c,{t,link,contactLink});
  bodies.passage=()=>renderPassage(c,{t,link,contactLink});
  bodies.wording=()=>renderWording(c,{t,link});
  bodies.whatIf=()=>renderWhatIf(c,{t,link,promptTools,contactLink});
  for(const key of keys)out[c.paths[key].slice(1)+'index.html']=shell(c,key,c[key].heading,bodies[key]());
  for(const [entries,render] of [[c.articles,articlePage],[c.contributors,contributorPage]]){
   for(const entry of entries){
    out[c.paths[entry.key].slice(1)+'index.html']=shell(c,entry.key,entry.title,render(c,entry));
   }
  }
  for(const id of c.perspectives.topics){
   out[questionPath(c,id).slice(1)+'index.html']=shell(c,'question',c.perspectives[id].title,question(c,id),id);
  }
  if(guide){
   const content=renderGuide(c,guide,t,guidePath(site[c.locale==='fi'?'en':'fi']));
   out[guidePath(c).slice(1)+'index.html']=shell(c,'guide',guide[c.locale].title,content);
  }
  for(const q of projects)out[projectPath(c,q.id).slice(1)+'index.html']=shell(c,'project',q[c.locale].name,project(c,q),q.id,q[c.locale].description);
 }
 function simple(title,body,metadata){
  return head('en',metadata?.title??title+' | '+site.en.brand,metadata)+`<body>${banner()}<header><div class="wrap header-row">${brandLink('/',site.en.brand)}</div></header><main id="content" class="wrap"><div class="prose"><h1>${t(title)}</h1>${body}</div></main><footer><div class="wrap"><ul class="footer-links"><li><a href="/fi/yksityisyys/" lang="fi">Tietosuoja</a></li><li><a href="/en/privacy/" lang="en">Privacy</a></li></ul></div></footer></body></html>\n`;}
 const langLinks=`<div class="language-links">${link('/fi/','Suomi','class="primary" lang="fi" hreflang="fi" data-language-choice="fi"')}${link('/en/','English','class="primary" lang="en" hreflang="en" data-language-choice="en"')}</div>`;
 out['index.html']=simple('Oikumene',`<p class="lead"><span lang="fi">Valitse kieli.</span> Choose your language.</p>${langLinks}`,{
  ...languageChoice,path:'/',links:alternates(site.fi.paths.home,site.en.paths.home,true)
 });
 out['404.html']=simple('404',`<p><span lang="fi">Sivua ei löytynyt.</span> Page not found.</p>${langLinks}`);
 if(guide){
  out['assets/guide.js']=guideScript;
  out['assets/guide.css']=guideStyle;
 }
 out['assets/prompt-builder.js']=builderScript;
 for(const [name,bytes] of Object.entries({...passageAssets,...translationAssets}))out['assets/'+name]=bytes;
 out['assets/wording.js']=wordingScript;
 out['assets/wording-text.js']=wordingText;
 out['assets/wording.css']=wordingStyle;
 out['assets/what-if.js']=experimentScript;
 out['assets/what-if-text.js']=experimentText;
 out['assets/what-if.css']=experimentStyle;
 out['assets/prompt-builder.css']=builderStyle;
 if(perspectivesScript)out['assets/perspectives.js']=perspectivesScript;
 out['assets/site.css']=css;out['assets/language.js']=language;out[brand.markPath]=brand.markSvg;out[brand.faviconPath]=brand.faviconSvg;
 // Crawlers need to fetch preview pages to read the indexing restriction.
 out['robots.txt']='User-agent: *\nAllow: /\n';
 if(indexable){
  const entries=indexUrls.sort().map(url=>`  <url><loc>${t(url)}</loc></url>`).join('\n');
  out['sitemap.xml']=`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
  out['robots.txt']+=`Sitemap: ${origin}/sitemap.xml\n`;
 }
 out['_headers']=indexable?headers.replace(/^[ \t]*X-Robots-Tag:[^\n]*\n?/gim,''):headers;
 return out;
}

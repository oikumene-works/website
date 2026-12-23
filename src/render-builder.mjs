// SPDX-License-Identifier: MPL-2.0
// Render one complete, manually copyable default prompt. Interactive controls
// are revealed only after the local script has wired up the same passages.
export function renderBuilder(d,{t,heading,inlineText}){
  const icon=id=>`<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const options=(items,radio)=>items.map((item,i)=>{
    const id=t(item.key),label=t(item.label),checked=radio?i===0:item.on;
    return `<div class="choice">
      <div class="pickrow">
       <label class="pick"><input type="${radio?'radio':'checkbox'}" id="${id}" name="${radio?'start':id}" value="${id}" autocomplete="off"${checked?' checked':''}><span>${label}</span></label>
       <button class="why link" aria-label="${t(d.why)} ${label}" aria-controls="why-${id}" aria-expanded="false">${t(d.why)}</button>
      </div>
      <p class="reason" id="why-${id}" hidden>${t(item.why)}</p>
     </div>`;
  }).join('\n');

  const passage=(key,text,visible)=>`<p data-option="${t(key)}"${visible?'':' hidden'}>${t(text)}</p>`;
  function paragraph(line){
    if(typeof line==='string')return `<p>${t(line)}</p>`;
    if(line.slot==='mode'){
      return d.modes.flatMap((mode,i)=>mode.text.map(s=>passage(mode.key,s,i===0))).join('\n');
    }
    const w=d.wishes.find(option=>option.key===line.slot);
    return passage(w.key,w.text,w.on);
  }
  const prompt=[
    `<h3>${t(d.fields.heading)}</h3>`,
    `<h4>${t(d.fields.topic)}</h4><p data-field="topic">${t(d.fields.replace)}</p>`,
    `<h4 data-context hidden>${t(d.context)}</h4><p data-field="context" hidden></p>`,
    `<h4>${t(d.fields.language)}</h4><p data-field="language">${t(d.defaultLanguage)}</p>`,
    ...d.sections.flatMap(section=>[
      `<h3${section.id?` data-section="${t(section.id)}"`:''}>${t(section.heading)}</h3>`,
      ...section.body.map(paragraph)
    ])
  ].join('\n');
  const copy=id=>`<button class="action primary" id="${id}">${icon('copy')}${t(d.copy)}</button>`;
  const close=`<button class="action primary" data-close>${t(d.close)}</button>`;

  return `
<svg aria-hidden="true" width="0" height="0" class="icons" xmlns="http://www.w3.org/2000/svg">
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2.2"/><path d="M15.5 5V4.5a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2H5"/></symbol>
<symbol id="i-help" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4.5M12 17h.01"/></symbol>
<symbol id="i-file" viewBox="0 0 24 24"><path d="M5 3a1 1 0 0 1 1-1h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM14 2v6h5M8.8 12H15M8.8 16H15"/></symbol>
<symbol id="i-reset" viewBox="0 0 24 24"><path d="M3 5v5h5m-4.5-.5a8.6 8.6 0 1 1 1.4 8"/></symbol>
<symbol id="i-mark" viewBox="0 0 24 24"><path d="m5 14 10-11a1.7 1.7 0 0 1 2.4 0l3.5 3.5a1.7 1.7 0 0 1 0 2.4L10 19zm-1 1 5 5m-3-3-3 3M13 21h8"/></symbol>
</svg>
<div class="intro">
 <div class="row heading-row">
  <h1>${heading(d.heading)}</h1>
  <button class="action plain" id="openGuide" aria-haspopup="dialog" data-interactive hidden>${icon('help')}${t(d.help)}</button>
 </div>
 <p data-interactive hidden>${t(d.intro)}</p>
 <p id="fallback">${t(d.fallback)}</p>
</div>
<a class="skip" href="#paper" data-interactive hidden>${t(d.skip)}</a>
<div class="builder" data-messages="${t(JSON.stringify(d.messages))}">
 <div class="settings" id="settings" tabindex="-1" data-interactive hidden>
  <div class="question">
   <div class="row"><label for="topic">${t(d.question)}</label><button class="link" id="sample">${t(d.messages.clear)}</button></div>
   <textarea id="topic" rows="2" placeholder="${t(d.placeholder)}" required aria-describedby="problem" autocomplete="off">${t(d.sample)}</textarea>
   <p id="problem" class="problem" hidden>${t(d.problem)}</p>
  </div>
  <details id="extra">
   <summary><span class="name">${t(d.extra)}</span><span id="languageValue">${t(d.defaultLanguage)}</span></summary>
   <div class="fields">
    <label for="context">${t(d.context)} <span class="small">${t(d.optional)}</span></label>
    <textarea id="context" rows="3" autocomplete="off" placeholder="${t(d.more)}"></textarea>
    <label for="language">${t(d.language)}</label>
    <input id="language" type="text" value="${t(d.defaultLanguage)}" placeholder="${t(d.defaultLanguage)}" autocomplete="off" aria-describedby="langHint">
    <p class="small" id="langHint">${t(d.langHint)}</p>
   </div>
  </details>
  <details id="options" open>
   <summary><span class="name">${t(d.customise)}</span></summary>
   <fieldset id="starts"><legend>${t(d.start)}</legend>${options(d.modes,true)}</fieldset>
   <fieldset id="wishes"><legend>${t(d.extras)}</legend>${options(d.wishes,false)}</fieldset>
   <div class="row resetrow">
    <button id="reset" class="link" aria-describedby="resetHint">${icon('reset')}${t(d.reset)}</button>
    <p class="small" id="resetHint">${t(d.keep)}</p>
   </div>
  </details>
  <details id="core">
   <summary><span class="name">${t(d.core)}</span></summary>
   <p>${t(d.principles)}</p>
   <ul>${d.reasons.map(([title,text])=>`<li><strong>${t(title)}</strong> ${t(text)}</li>`).join('')}</ul>
   <p>${t(d.editable)}</p>
  </details>
 </div>
 <section class="paper" id="paper" aria-labelledby="paperTitle" tabindex="-1">
  <div class="row paperTop">
   <h2 id="paperTitle">${t(d.paper)}</h2>
   <div data-interactive hidden>${copy('copy')}</div>
  </div>
  <div id="paperInfo" data-interactive hidden><span>${icon('mark')}<span id="message">${t(d.messages.initial)}</span></span></div>
  <div tabindex="0" id="promptText" translate="no" role="region" aria-label="${t(d.region)}">
${prompt}
  </div>
  <div class="row paperFoot" data-interactive hidden>
   <span id="length"></span>
   <button id="top" class="link">${t(d.top)}</button>
   <button id="save" class="action plain" data-filename="${t(d.filename)}">${icon('file')}${t(d.save)}</button>
  </div>
 </section>
</div>
<p class="builder-note">${t(d.privacy)}</p>
<div id="mobile" data-interactive hidden>
 <button class="action secondary" id="jump">${t(d.messages.show)}</button>
 ${copy('copyMobile')}
</div>
<div role="status" id="toast" aria-atomic="true"></div>
<div class="visually-hidden" id="announce" role="status" aria-atomic="true"></div>
<dialog id="instructions" aria-labelledby="instructionsTitle">
 <h2 id="instructionsTitle">${t(d.helpTitle)}</h2>
 <ol>${d.steps.map(step=>`<li>${inlineText(step)}</li>`).join('')}</ol>
 <p>${t(d.notice)}</p>
 <div class="actions">${close}</div>
</dialog>
<dialog id="manual" aria-labelledby="manualTitle">
 <h2 id="manualTitle">${t(d.manual)}</h2>
 <p id="manualHint">${inlineText(d.manualHint)}</p>
 <textarea readonly aria-label="${t(d.plain)}" aria-describedby="manualHint" id="plainText" translate="no"></textarea>
 <div class="actions"><button class="action secondary" id="selectAll">${t(d.select)}</button>${close}</div>
</dialog>`;
}

// SPDX-License-Identifier: MPL-2.0
import {assess, example, research} from './what-if.js';

export function renderWhatIf(c, {t, link, promptTools, contactLink}) {
  const d = c.whatIf, r = c.perspectives.research;
  const result = assess(example, d), prompt = research(example, d);
  const choiceValues = [1, 0, -1];
  const claimRows = d.claims.map((claim, i) => {
    const id = 'claim-' + (i + 1);
    const buttons = d.options.map((label, j) => {
      const value = choiceValues[j];
      return `<label><input type="radio" autocomplete="off" name="${id}" value="${value}"${example[i] === value ? ' checked' : ''}><span>${t(label)}</span></label>`;
    });
    return `<div class="assumption">
      <p class="statement" id="${id}"><span>${i+1}.</span> <span>${t(claim)}</span></p>
      <span class="static-example">${t(d.options[choiceValues.indexOf(example[i])])}</span>
      <div class="options interactive" role="radiogroup" aria-labelledby="${id}" hidden>${buttons.join('')}</div>
    </div>`;
  });
  const toggle = (id, label, checked=false) =>
    `<div class="request-row"><label><input id="${id}" type="checkbox" autocomplete="off"${checked ? ' checked' : ''}><span>${t(label)}</span></label></div>`;
  const credit = c.locale === 'fi'
    ? `${link(c.paths.cg,'CG')} laati kaksikielisen mallin. Tekoälyagentti ${link(c.paths.codex,'Codex')} toteutti ja testasi sivun (GPT-6.3 Astra, suurin päättelyteho).`
    : `${link(c.paths.cg,'CG')} prepared the bilingual prototype. ${link(c.paths.codex,'Codex')}, an AI agent, built and tested this page (GPT-6.3 Astra, Max reasoning effort).`;
  return `<div class="perspectives what-if">
  <p class="question-back">${link(c.paths.perspectives, c.perspectives.heading)}</p>
  <p class="experiment-topic">${t(d.topic)}</p>
  <h1>${t(d.heading)}</h1>
  <p class="experiment-lead">${t(d.lead)}</p>
  <p class="start-example aside">${t(d.example)} <span class="interactive" hidden>${t(d.change)}</span><span class="static-example">${t(d.static)}</span></p>
  <details class="folder meaning">
    <summary><span>${t(d.meaning)}</span></summary>
    ${d.terms.map(line => '<p>' + t(line) + '</p>').join('')}
  </details>
  ${claimRows.join('\n  ')}
  <div class="finding" role="status" aria-atomic="true" data-case="${result.kind}">
    <h2 class="basis">${t(result.basis)}</h2>
    <p class="conclusion">${t(result.finding)}</p>
    <p class="reason">${t(result.why)}</p>
  </div>
  <details class="folder alternative">
    <summary><span>${t(d.alternateTitle)}</span></summary>
    <p>${t(d.replace)}</p>
    <p class="variant-claim">${t(d.alternative)}</p>
    <p class="comparison-result" aria-live="polite" aria-atomic="true">${t(result.compare)}</p>
  </details>
  <section class="research" id="${t(r.anchor)}">
    <h2>${t(d.research)}</h2>
    <div class="research-question" aria-live="polite" aria-atomic="true">
      <p class="focus-question">${t(prompt.focus)}</p>
      <p class="follow-question">${t(prompt.follow)}</p>
      <p class="compare-question" hidden></p>
    </div>
    <p class="aside">${t(d.scope)}</p>
    <div class="interactive" hidden>
      ${toggle('include-choices', d.include, true)}
      ${toggle('include-variant', d.variant)}
      <label for="own-request">${t(d.own)} <span class="aside">${t(d.optional)}</span></label>
      <textarea id="own-request" rows="2" autocomplete="off" spellcheck="false" aria-describedby="request-hint"></textarea>
      <p id="request-hint" class="aside">${t(d.local)}</p>
    </div>
    ${promptTools(r, t(prompt.text))}
  </section>
  <p class="experiment-credit aside">${credit}</p>
  ${contactLink(c)}
</div>`;
}

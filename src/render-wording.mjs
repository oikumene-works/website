// SPDX-License-Identifier: MPL-2.0
import {wording} from './wording-text.js';
import {initial, assess, promptFor, questionFor} from './wording.js';
import {beforePaste} from './research-prompts.mjs';

const ids = {'1':'oj-one', '2':'oj-two', '2′':'oj-twob', '3':'oj-three', '4':'oj-four', '4′':'oj-fourb'};

export function renderWording(c, {t, link}) {
  const d = wording[c.locale], r = c.perspectives.research;
  const result = assess(d, initial);

  // Highlight only the changed words. All editorial input stays plain text.
  function phrase(key) {
    let tail = d.claims[key], html = '';
    for (const word of d.highlights[key]) {
      const pos = tail.indexOf(word);
      if (pos < 0 || !word) throw new Error('Missing highlight in statement ' + key);
      html += t(tail.slice(0, pos)) + '<span class="oj-key">' + t(word) + '</span>';
      tail = tail.slice(pos + word.length);
    }
    return html + t(tail);
  }

  const line = (key, fixed) =>
    `<p class="oj-line${fixed ? '' : ' oj-static'}"${fixed ? ' id="' + ids[key] + '"' : ''}><span class="oj-no">${key}.</span> <span>${t(d.claims[key])}</span></p>`;
  function row(n) {
    const dual = n === 2 || n === 4;
    const variant = n === 2 ? initial.alt : n === 4 && initial.dec;
    const key = String(n) + (variant ? '′' : '');
    const assumed = initial.vals[n - 1];
    const states = d.labels.map((label, i) =>
      `<label><input type="radio" autocomplete="off" name="oj-v${n}" value="${1-i}"${assumed === 1-i ? ' checked' : ''}><span>${t(label)}</span></label>`
    ).join('');
    const choices = !dual ? '' : `<div class="oj-words" role="radiogroup" aria-label="${t(n === 2 ? d.choose2 : d.choose4)}">${[String(n), n + '′'].map((k,i) =>
      `<label class="oj-version" id="${ids[k]}"><span class="oj-no">${k}.</span> <span class="oj-choice"><input type="radio" name="oj-w${n}" autocomplete="off" value="${i}"${key === k ? ' checked' : ''}><span>${phrase(k)}</span></span></label>`
    ).join('')}</div>`;
    return `<div class="oj-row">
      ${line(key, !dual)}${choices}
      <span class="oj-static oj-no">${t(d.labels[1-assumed])}</span>
      <div class="oj-states" role="radiogroup" aria-labelledby="${ids[key]}">${states}</div>
    </div>`;
  }

  const lines = result.lines.map(([prefix, body]) =>
    '<p>' + (prefix ? '<b>' + t(prefix) + '</b> ' : '') + t(body) + '</p>'
  ).join('');
  const notes = d.notes.map(note => {
    const text = t(note);
    return '<p>' + (c.locale === 'en'
      ? text.replace(/\b(haluaa|tahtoo|pelastuvat|pelastuisivat)\b/g, '<span lang="fi">$1</span>')
      : text) + '</p>';
  }).join('');
  const credit = c.locale === 'fi'
    ? `Tekoälyavustajat ${link(c.paths.cg,'CG')} ja ${link(c.paths.codex,'Codex')} osallistuivat kokeilun suunnitteluun ja toteutukseen.`
    : `AI assistants ${link(c.paths.cg,'CG')} and ${link(c.paths.codex,'Codex')} helped design and build this experiment.`;

  return `<div class="perspectives" id="oiku-sanamuodot">
  <p class="question-back">${link(c.paths.whatIf, d.original)}</p>
  <p class="oj-kicker">${t(d.topic)}</p>
  <h1>${t(d.heading)}</h1>
  <p class="oj-note oj-live">${t(d.lead)}</p>
  <p class="oj-note oj-live"><b>${t(d.labels[1])}</b> ${t(d.openNote)}</p>
  <p class="oj-note oj-static">${t(d.noScript)}</p>
  <div class="oj-list">
    ${[1,2,3,4].map(row).join('\n    ')}
  </div>
  <section class="oj-result" aria-live="polite" aria-atomic="true" data-mode="${t(result.kind)}">
    <h2>${t(result.top)}</h2>
    <h3>${t(result.title)}</h3>
    ${lines}
  </section>
  <details class="folder">
    <summary><span>${t(d.meaning)}</span></summary>
    ${notes}
  </details>
  <details class="folder oj-more" id="${t(r.anchor)}">
    <summary><span>${t(d.research)}</span></summary>
    <p class="oj-question" aria-live="polite" aria-atomic="true">${t(questionFor(d, initial))}</p>
    <div class="oj-live">
      <label><input type="checkbox" class="oj-include" autocomplete="off" checked>${t(d.include)}</label>
      <label><input type="checkbox" class="oj-compare" autocomplete="off" checked>${t(d.compare)}</label>
      <label for="oj-own">${t(d.extra)}</label>
      <textarea id="oj-own" rows="2" autocomplete="off" spellcheck="false" aria-describedby="oj-hint"></textarea>
      <p class="oj-note" id="oj-hint">${t(c.whatIf.local)}</p>
    </div>
    <label for="oj-prompt">${t(d.promptLabel)}</label>
    <textarea id="oj-prompt" rows="8" readonly autocomplete="off" spellcheck="false" translate="no">${t(promptFor(d, initial))}</textarea>
    <p class="oj-note">${t(d.promptNote)}</p>
    <button type="button" class="oj-copy copy-prompt oj-live">${t(d.copy)}</button>
    <span class="oj-feedback" role="status" aria-atomic="true"></span>
    <p class="oj-note">${t(r.help.privacy)} ${t(beforePaste[c.locale])}</p>
  </details>
  <p class="oj-credit aside">${credit}</p>
</div>`;
}

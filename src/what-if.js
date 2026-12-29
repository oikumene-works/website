// SPDX-License-Identifier: MPL-2.0
import {whatIf} from './what-if-text.js';

// 1 = assumed true, 0 = open, -1 = assumed false. Deductions never
// replace the assumptions. The static example uses these same functions.
export const example = Object.freeze([1, 1, 1, 0]);

function comparison([, wants, lost], text) {
  // Replace 4 with 4′. Neither the state of 4 nor omnipotence determines a decision.
  if (lost === 1) return wants === 1 ? text.wantAndLost : text.lost;
  if (lost === -1) return text.saved;
  if (wants === 1) return text.want;
  return wants === -1 ? text.denyWant : text.open;
}

function note([power, wants, lost, acts], text) {
  if (lost === -1) {
    if (acts === -1) return text.savedOther;
    if (wants === -1) return text.savedDenyWant;
    return wants === 1 ? text.savedWant : text.saved;
  }
  if (wants === -1) return text.denyWant;
  if (acts === -1) return text.denyAll;
  if (wants === 1) return text.want;
  if (lost === 1) return text.lost;
  if (acts === 1) return text.all;
  return power === 1 ? text.omnipotent : text.limited;
}

export function assess(values, language) {
  const t = language.result;
  const compare = comparison(values, language.compare);
  const [power, wants, lost, acts] = values;
  if (wants === 1 && lost === 1 && acts === 1) {
    return {kind:'conflict', basis:t.conflict, finding:t.impossible, why:t.reason, compare};
  }
  // With two of 2, 3 and 4 true, the third must be false. It may
  // already be assumed false or it may still be marked open by the reader.
  const pair = wants === 1 && lost === 1 ? 0
    : wants === 1 && acts === 1 ? 1
    : lost === 1 && acts === 1 ? 2 : -1;
  if (pair !== -1) {
    const {label, reason} = t.pairs[pair];
    const n = [4, 3, 2][pair];
    const open = values[n - 1] === 0;
    return {
      kind: open ? 'forced' : 'agrees',
      basis: t.basis.replace('{pair}', label),
      finding: open ? t.forced.replace('{n}', n) : t.consistent,
      why: open ? reason : t.already.replace('{n}', n) + ' ' + reason,
      compare
    };
  }
  const count = values.filter(Boolean).length;
  if (!count) return {kind:'empty', basis:t.assumptions, finding:t.allOpen, why:'', compare};
  return {kind:'compatible', basis:t.compatibility,
    finding: count === 1 ? t.othersOpen : t.consistent, why:note(values, t), compare};
}

function question([power, wants, lost, acts], q) {
  if (wants === 1 && lost === 1 && acts === 1) return power === 1 ? q.allFour : q.conflict;
  if (wants === 1 && lost === 1) return acts === 0 ? q.open4 : q.deny4;
  if (wants === 1 && acts === 1) return lost === 0 ? q.open3 : q.deny3;
  if (lost === 1 && acts === 1) return wants === 0 ? q.open2 : q.deny2;
  if (lost === -1 && acts === -1) return q.savedOther;
  if (lost === -1 && wants === -1) return q.savedDenyWant;
  if (lost === 1 && wants === -1) return q.lostDenyWant;
  if (lost === -1) return q.saved;
  if (wants === -1) return q.denyWant;
  if (acts === -1) return q.denyAll;
  if (lost === 1) return q.lost;
  if (wants === 1) return q.want;
  if (acts === 1) return q.all;
  if (power === 0) return q.general;
  return power === 1 ? q.omnipotent : q.limited;
}

function followUp(values, t) {
  const [power, wants, lost, acts] = values;
  if (!values.some(Boolean)) return t.general;
  if (power === -1) return t.limited;
  if (power === 1) return acts === -1 ? t.canDo : t.omnipotent;
  if (wants === 1 && lost === 1) return t.wantAndLost;
  if (wants === 1 && acts === 1) return t.wantAndAll;
  if (lost === 1 && acts === 1) return t.lostAndAll;
  return t.other;
}

// Only the selected inputs enter the prompt. Leave the reasoning to the reader
// and their chosen research tool. Omitting choices also resets the questions.
export function research(values, language, {include=true, variant=false, extra=''}={}) {
  const v = include ? values : [0, 0, 0, 0];
  const assumed = v.some(Boolean);
  const t = language.prompt;
  const focus = question(v, language.questions);
  const follow = followUp(v, language.follow);
  const claims = language.claims.map((line, i) => (i + 1) + '. ' + line);
  const blocks = [t.intro, claims.join('\n'), t.question + '\n' + focus + ' ' + follow,
    t.study + '\n' + t.sourcesFirst];
  if (assumed) {
    const states = v.map((x, i) => (x === 1 ? t.true : x === -1 ? t.false : t.open).replace('{n}', i + 1));
    blocks.push(t.example + '\n' + t.each, states.join('\n'));
  } else {
    blocks.push(t.consistency + '\n' + t.noChoices);
  }
  blocks.push(t.reading, t.logic);
  if (variant) {
    const compare = [t.change, assumed ? t.keep : t.try, t.contrast].join(' ');
    blocks.push([t.alternative, language.alternative, compare].join('\n'));
  }
  if (extra.trim()) blocks.push(t.extra + '\n' + extra.trim());
  blocks.push(t.sources + '\n' + t.evidence, t.answer);
  return {focus, follow, further:variant ? language.alternative + ' ' + t.also : '', text:blocks.join('\n\n')};
}

function start(root, language) {
  const one = selector => root.querySelector(selector);
  const update = (selector, value) => {
    const node = one(selector);
    if (node.textContent !== value) node.textContent = value;
  };
  const rows = [...root.querySelectorAll('.assumption')];
  const values = () => rows.map(row => Number(row.querySelector('input:checked').value));
  const include = one('#include-choices'), variant = one('#include-variant'), extra = one('#own-request');
  const prompt = one('.prompt-text pre');
  function updateResearch() {
    const result = research(values(), language, {include:include.checked, variant:variant.checked, extra:extra.value});
    update('.focus-question', result.focus);
    update('.follow-question', result.follow);
    update('.compare-question', result.further);
    one('.compare-question').hidden = !result.further;
    if (prompt.textContent !== result.text) {
      prompt.textContent = result.text;
      one('.copy-row [role="status"]').textContent = '';
    }
  }
  function evaluate() {
    const result = assess(values(), language);
    one('.finding').dataset.case = result.kind;
    update('.basis', result.basis);
    update('.conclusion', result.finding);
    update('.reason', result.why);
    one('.reason').hidden = !result.why;
    update('.comparison-result', result.compare);
    updateResearch();
  }
  root.addEventListener('change', event => {
    if (event.target.type === 'radio') evaluate();
    if (event.target.type === 'checkbox') updateResearch();
  });
  extra.addEventListener('input', updateResearch);
  evaluate();
  for (const node of root.querySelectorAll('.interactive')) node.hidden = false;
  for (const node of root.querySelectorAll('.static-example')) node.hidden = true;
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('.what-if');
  if (root) start(root, whatIf[document.documentElement.lang]);
}

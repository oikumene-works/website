// SPDX-License-Identifier: MPL-2.0
import {wording} from './wording-text.js';

// Keep the wording selectors independent of the four assumptions.
// 1 = assumed true, 0 = open, -1 = assumed false.
export const initial = Object.freeze({alt:true, dec:false, vals:Object.freeze([1,1,1,1])});

function numbers({alt,dec}) {
  return ['1', alt ? '2′' : '2', '3', dec ? '4′' : '4'];
}

export function assess(d, state) {
  const {alt,dec,vals} = state;
  const [power,a,b,c] = vals;
  const [,t,,f] = numbers(state);
  const open = vals.slice(1).includes(0);
  const result = (key,kind,target='') =>
    ({kind, ...d.result(key,{t,f,target,alt,dec,open})});

  // Decisions are not inferred from wants. With 3 and 4′ true, God
  // cannot have decided to bring about everyone's salvation.
  if (dec) {
    if (b===1 && c===1) return result(a===1 ? 'decisionAll' : a===0 ? 'decisionOpen2' : 'decisionFalse2','decision');
    if (a===1 && c===1 && b===0) return result('decisionOpen3','decision');
    if (a===1 && b===1 && c===0) return result('decisionOpen4','decision');
    const key = c===-1 ? 'decisionFalse4' : b===-1 ? 'decisionFalse3' :
      a===-1 ? 'decisionNeg2' : 'decisionOther';
    return result(key,'decision');
  }

  // With two of 2, 3 and 4 true, show the implication for the third.
  // For 2′, distinguish two possible readings; grammar does not decide.
  if (vals.slice(1).filter(x=>x===1).length >= 2) {
    const target = a!==1 ? t : b!==1 ? '3' : c!==1 ? f : '';
    return result('pair',alt ? 'readings' : target ? 'forced' : 'conflict',target);
  }
  const key = a===-1 ? 'false2' : c===-1 ? 'false4' : b===-1 ? 'false3' :
    a===1 ? 'true2' : b===1 ? 'true3' : c===1 ? 'true4' :
    power===1 ? 'only1' : power===-1 ? 'onlyNeg1' : 'none';
  return result(key,'open');
}

export function questionFor(d, state) {
  return d.question(state);
}

// The prompt never includes our conclusion or sends anything off-site.
export function promptFor(d, state, {include=true,compare=true,extra=''}={}) {
  const {alt,dec,vals} = state;
  const text = d.ai;
  const claim = n => n + '. ' + d.claims[n];
  const chosen = numbers(state).map((n,i) => claim(n) + (include ? ' (' + d.labels[1-vals[i]] + ')' : ''));
  const sections = [text.intro,chosen.join('\n'),include ? text.withChoices : text.withoutChoices,
    text.meaning + ' ' + questionFor(d,state)];
  if (compare) sections.push([text.compare, claim(alt?'2':'2′'), claim(dec?'4':'4′')].join('\n'));
  sections.push(text.instructions);
  if (extra.trim()) sections.push(text.own + '\n' + extra.trim());
  return sections.join('\n\n');
}

function start(root,d) {
  const q = sel => root.querySelector(sel);
  const groups = [...root.querySelectorAll('.oj-states')];
  const selected = name => Number(q('input[name="oj-'+name+'"]:checked').value);
  const include = q('.oj-include'), compare = q('.oj-compare'), extra = q('#oj-own');
  const prompt = q('#oj-prompt'), feedback = q('.oj-feedback'), output = q('.oj-result');
  function state() {
    return {alt:selected('w2')===1, dec:selected('w4')===1,
      vals:groups.map((_,i)=>selected('v'+(i+1)))};
  }
  function research(s) {
    const question = q('.oj-question');
    const focus = questionFor(d,s);
    if (question.textContent !== focus) question.textContent = focus;
    const value = promptFor(d,s,{include:include.checked,compare:compare.checked,extra:extra.value});
    if (prompt.value !== value) {
      prompt.value = value;
      feedback.textContent = '';
    }
  }
  function evaluate() {
    const s = state();
    groups[1].setAttribute('aria-labelledby',s.alt ? 'oj-twob' : 'oj-two');
    groups[3].setAttribute('aria-labelledby',s.dec ? 'oj-fourb' : 'oj-four');
    const r = assess(d,s);
    const top = document.createElement('h2'), title = document.createElement('h3');
    top.textContent = r.top;
    title.textContent = r.title;
    const rows = r.lines.map(([prefix,body])=>{
      const p = document.createElement('p');
      if (prefix) {
        const strong = document.createElement('b');
        strong.textContent = prefix;
        p.append(strong,' ');
      }
      p.append(body);
      return p;
    });
    output.dataset.mode = r.kind;
    output.replaceChildren(top,title,...rows);
    research(s);
  }
  q('.oj-list').addEventListener('change',evaluate);
  for (const box of [include,compare]) box.addEventListener('change',()=>research(state()));
  extra.addEventListener('input',()=>research(state()));
  q('.oj-copy').addEventListener('click',async()=>{
    const value = prompt.value;
    try {
      await navigator.clipboard.writeText(value);
      if (prompt.value===value) feedback.textContent = d.copied;
    } catch {
      if (prompt.value!==value) return;
      prompt.focus();
      prompt.select();
      feedback.textContent = d.manualCopy;
    }
  });
  evaluate();
  root.dataset.ready = 'true';
}

if (typeof document !== 'undefined') {
  const root = document.getElementById('oiku-sanamuodot');
  if (root) start(root,wording[document.documentElement.lang]);
}

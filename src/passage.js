// SPDX-License-Identifier: MPL-2.0
import { referenceReader } from './passage-reader.js';
import { passageText } from './passage-text.js';

const locale = document.documentElement.lang;
const fi = locale === 'fi';
const msg = passageText(locale);
const { catalog, verNames, analyze, partition } = referenceReader(locale, msg);
const root = document.querySelector('.passage');
const el = (id) => root.querySelector('#vj-' + id);
const q = (sel, r = root) => r.querySelector(sel);
const items = (sel, r = root) => Array.from(r.querySelectorAll(sel));
const nl = String.fromCharCode(10),
  gap = nl + nl;
const join = (xs) => xs.filter(Boolean).join(gap);
const ref = el('ref'),
  ask = el('question'),
  guided = el('guide');
let deep = false,
  fromEarlier = false,
  lastButton = null;
let submitted = null;
function node(tag, cls = '', txt = '') {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (txt) n.textContent = txt;
  return n;
}
function button(txt, cls = 'vj-link vj-small') {
  const b = node('button', cls, txt);
  b.type = 'button';
  return b;
}
function hint(n) {
  return n.value.trim();
}
function addField(where, title, placeholder, lines = 1, cls = '') {
  const l = node('label', 'vj-field ' + cls),
    a = node('textarea');
  a.rows = lines;
  a.placeholder = placeholder;
  a.autocomplete = 'off';
  a.spellcheck = false;
  l.append(node('span', 'vj-label', title), a);
  where.append(l);
  return a;
}
function checkbox(where, title, description = '', cls = '') {
  const l = node('label', 'vj-choice ' + cls),
    i = node('input', ''),
    span = node('span', '', title);
  i.type = 'checkbox';
  i.autocomplete = 'off';
  if (description) span.append(node('small', '', description));
  l.append(i, span);
  where.append(l);
  return i;
}
function measure() {
  const fields = items('textarea').filter((e) => e.getClientRects().length);
  for (const field of fields) field.style.height = 'auto';
  const sizes = fields.map((f) => f.scrollHeight + 3);
  fields.forEach((f, i) => {
    f.style.height = sizes[i] + 'px';
  });
}
function fitField(field) {
  if (field.tagName !== 'TEXTAREA') return;
  field.style.height = 'auto';
  field.style.height = field.scrollHeight + 3 + 'px';
}

function screen(id, focus) {
  items('.vj-screen').forEach((p) => {
    p.hidden = p !== el(id);
  });
  measure();
  if (!focus) return;
  const heading = q('h2[tabindex]', el(id));
  const target = heading && focus !== lastButton && focus !== el('next') ? heading : focus;
  target.focus();
  target.scrollIntoView({ block: 'nearest' });
}

// Drafts and decisions stay in this document. Only validated, non-omitted
// references become the subject used in the prompt and all later paths.
const reader = (() => {
  const select = el('version');
  const examples = [
    msg.exShort,
    msg.exTwo,
    msg.exVerses,
    msg.exTypo,
    msg.exBook,
    msg.exRange,
    msg.exReversed,
    msg.exPsalm,
    msg.exPartial,
    msg.exStory,
    msg.exOther
  ];
  const picks = [
    [msg.luke, msg.lukeQuestion],
    [msg.example, msg.timothyQuestion],
    [msg.corinthians, msg.loveQuestion],
    [msg.psalm23, msg.imageQuestion],
    [msg.matthew, msg.rockQuestion],
    [msg.john, msg.johnQuestion]
  ];
  const info = el('readout'),
    under = el('under'),
    help = el('no-ref'),
    back = el('change-mode'),
    err = el('error');
  const caption = node('p', 'vj-good');
  under.prepend(caption);
  const paths = {
    memory: [msg.words, msg.whichWords, msg.wordsExample, msg.wordsLabel],
    story: [msg.story, msg.happened, msg.storyExample, msg.storyLabel],
    quote: [msg.quote, msg.excerpt, msg.quoteExample, msg.quoteLabel],
    topic: [msg.topic, msg.whichTopic, msg.topicExample, msg.topicLabel],
    claim: [msg.claim, msg.whichClaim, msg.claimExample, msg.claimLabel]
  };
  const kinds = { summary: msg.overview, topic: msg.focus, plan: msg.plan };
  let view = 'auto',
    approach = '',
    decisions = [],
    segments = [],
    good = [],
    pending = false,
    wide = false,
    delay = 0,
    stale = true,
    idx = 0;
  const line = (parent, cls = 'vj-options') => {
    const box = node('div', cls);
    parent.append(box);
    return box;
  };
  const say = (parent, title, cls = '') => {
    const item = node('p', cls, title);
    parent.append(item);
    return item;
  };
  function choice(parent, txt, fn, cls = 'vj-option') {
    const b = button(txt, cls);
    b.addEventListener('click', fn);
    parent.append(b);
    return b;
  }
  const link = (parent, txt, fn) => choice(parent, txt, fn, 'vj-link vj-small');
  const chosen = () => paths[view];
  function focusRaw(s = '') {
    ref.focus();
    const start = ref.value.indexOf(s);
    if (s && start !== -1) ref.setSelectionRange(start, start + s.length);
    else ref.select();
  }
  function clearErrors() {
    err.hidden = el('askerr').hidden = true;
    ref.removeAttribute('aria-invalid');
    ask.removeAttribute('aria-invalid');
  }
  function setLabels() {
    const mode = chosen(),
      topic = wide && approach === 'topic' && view === 'auto' && !pending;
    el('ref-label').textContent = mode ? mode[1] : deep ? msg.deepLabel : msg.ref;
    ref.placeholder = mode ? mode[2] : deep ? msg.deepExample : msg.placeholder;
    el('clear').hidden = !ref.value;
    el('example').hidden = !!ref.value || !!mode;
    el('question-label').textContent = topic ? msg.narrow : msg.question;
    el('optional').hidden = ask.required = topic;
    ask.placeholder = topic ? msg.narrowExample : msg.questionExample;
    el('build').textContent = mode ? msg.makeFind : approach === 'plan' && wide ? msg.makePlan : msg.make;
    el('mode-memo').hidden = !mode;
    el('mode-memo').textContent = mode ? msg.firstFind : '';
    back.hidden = !mode;
    back.textContent = msg.enterRef;
    help.textContent = mode
      ? msg.change
      : view === 'pick' || view === 'help'
        ? msg.returnRef
        : good.length
          ? msg.anotherStart
          : msg.noRef;
    help.setAttribute('aria-expanded', String(view === 'help' || view === 'pick'));
    caption.hidden = !caption.textContent;
  }
  function resolve() {
    let ctx = null;
    return segments.map((part, i) => {
      const result = decisions[i] || analyze(part.raw, ctx, part.sep, part.base);
      ctx = result.ok ? result.ctx : null;
      return result;
    });
  }
  function chooseView(next) {
    clearTimeout(delay);
    clearErrors();
    view = next;
    if (chosen()) {
      // An explicit omission also applies if this input becomes a search clue.
      if (decisions.some((d) => d?.omit))
        ref.value = segments
          .filter((_, i) => !decisions[i]?.omit)
          .map((p) => p.raw)
          .join('; ');
      decisions = [];
      segments = [];
      approach = '';
    }
    draw();
    if (chosen() || next === 'auto') {
      ref.focus();
      if (next === 'auto') ref.select();
      else ref.setSelectionRange(ref.value.length, ref.value.length);
    } else q('button', info)?.focus();
  }
  function suggestOne() {
    const demo = picks[idx++ % picks.length];
    const panel = line(info, 'vj-statusbox');
    say(panel, msg.suggestIntro, 'vj-statushead');
    say(panel, demo[0] + '  ·  ' + demo[1]);
    const row = line(panel);
    choice(row, msg.choosePassage, () => load(demo[0]), 'vj-primary');
    choice(row, msg.another, () => chooseView('pick'));
    link(row, msg.otherOptions, () => chooseView('help'));
  }
  function menu(unknown) {
    const panel = line(info, 'vj-statusbox');
    say(panel, unknown ? msg.notFound : msg.start, 'vj-statushead');
    if (unknown) say(panel, msg.decide);
    const row = line(panel);
    for (const [code, [name]] of Object.entries(paths)) {
      if (code === 'claim' && !deep) continue;
      choice(row, name, () => chooseView(code));
    }
    choice(row, msg.suggest, () => chooseView('pick'));
    if (unknown) link(line(panel, 'vj-under'), msg.correct, () => focusRaw());
  }
  function decide(i, result) {
    if (result?.mode) {
      if (segments.length === 1) chooseView(result.mode);
      return;
    }
    decisions.length = i;
    decisions[i] = result;
    approach = '';
    clearErrors();
    draw();
    const next = q('.vj-wait button,.vj-broad button', info);
    (next || ask).focus();
  }
  function describe(row) {
    return row.tag + ' · ' + verNames[row.s];
  }
  function accepted(item, i) {
    const panel = line(info, 'vj-statusbox');
    say(panel, describe(item), 'vj-statushead');
    say(panel, item.detail);
    if (item.series) {
      const fold = node('details');
      fold.append(node('summary', '', msg.included), node('p', 'vj-note', item.series));
      panel.append(fold);
    }
    if (item.note) say(panel, item.note, 'vj-note');
    if (decisions[i]) link(panel, msg.changeReading, () => decide(i, null));
  }
  function unresolved(r, i) {
    const raw = segments[i].raw;
    if (r.omit) {
      const row = line(info, 'vj-under');
      say(row, msg.omitted + raw + '”.');
      link(row, msg.restore, () => decide(i, null));
      return;
    }
    const panel = line(info, 'vj-statusbox vj-wait');
    if (segments.length > 1) say(panel, (fi ? '”' : '“') + raw + '”', 'vj-note');
    say(panel, r.message, 'vj-statushead');
    if (r.offers.length) {
      const row = line(panel);
      for (const opt of r.offers) {
        if (segments.length > 1 && [msg.person, msg.ifWord].includes(opt.label)) continue;
        choice(row, opt.label, () => decide(i, opt.run()));
      }
    }
    const tools = line(panel, 'vj-under');
    link(tools, msg.fix, () => focusRaw(raw));
    if (segments.length > 1) link(tools, msg.omit, () => decide(i, { omit: true }));
  }
  function pickScale() {
    const panel = line(info, 'vj-statusbox vj-broad');
    say(panel, msg.approach, 'vj-statushead');
    const row = line(panel);
    const detail = say(panel, '', 'vj-note');
    const explain = () => {
      for (const b of row.children) b.setAttribute('aria-pressed', String(b.dataset.scope === approach));
      detail.textContent = { summary: msg.overviewHelp, topic: msg.topicHelp, plan: msg.planHelp }[approach] || '';
      detail.hidden = !detail.textContent;
    };
    for (const [k, label] of Object.entries(kinds)) {
      const b = choice(row, label, () => {
        approach = k;
        clearErrors();
        setLabels();
        explain();
        if (k === 'topic') ask.focus();
        el('alert').textContent = detail.textContent;
      });
      b.dataset.scope = k;
    }
    explain();
  }
  function present() {
    const text = hint(ref);
    if (view === 'help') {
      menu(false);
      return;
    }
    if (view === 'pick') {
      suggestOne();
      return;
    }
    if (!text) return;
    if (text.length > 4500) {
      pending = true;
      say(line(info, 'vj-statusbox vj-wait'), msg.tooLong, 'vj-statushead');
      return;
    }
    if (chosen()) return;
    const parts = partition(text, select.value);
    let same = 0;
    while (
      same < parts.length &&
      same < segments.length &&
      parts[same].raw === segments[same].raw &&
      parts[same].sep === segments[same].sep &&
      parts[same].base === segments[same].base
    )
      same++;
    decisions = decisions.slice(0, same);
    segments = parts;
    if (segments.length > 40) {
      pending = true;
      say(line(info, 'vj-statusbox vj-wait'), msg.tooMany, 'vj-statushead');
      return;
    }
    const all = resolve();
    if (!all.length || all.every((r) => r.type === 'unknown')) {
      pending = true;
      menu(true);
      under.hidden = true;
      return;
    }
    good = all.filter((r) => r.ok);
    pending = all.some((r) => !r.ok && !r.omit) || !good.length;
    wide = good.some((r) => r.big) || good.reduce((a, r) => a + r.span, 0) >= 6;
    const simple =
      !pending && !wide && all.length === good.length && !decisions.some(Boolean) && !good.some((r) => r.note);
    if (simple) {
      const same = good.every((r) => r.s === good[0].s);
      caption.textContent = same
        ? good.map((r) => r.tag).join(' · ') + '  (' + verNames[good[0].s] + ')'
        : good.map(describe).join(' / ');
      if (good.length === 1 && good[0].id)
        caption.textContent = good[0].tag + ' · ' + catalog.get(good[0].id).name + ' (' + verNames[good[0].s] + ')';
      return;
    }
    if (pending && good.length) say(info, msg.partial, 'vj-note');
    if (all.length > 4) {
      const matches = good.filter((r) => !r.series && !r.note && !r.big && r.id);
      if (matches.length) say(line(info, 'vj-statusbox'), matches.map(describe).join(' / '), 'vj-statushead');
      all.forEach((r, i) => {
        if (r.ok && !matches.includes(r)) accepted(r, i);
        else if (!r.ok) unresolved(r, i);
      });
      if (decisions.some(Boolean) && matches.length)
        link(info, msg.restoreAll, () => {
          decisions = [];
          approach = '';
          draw();
        });
    } else all.forEach((r, i) => (r.ok ? accepted(r, i) : unresolved(r, i)));
    if (!pending && wide) pickScale();
    if (all.every((r) => r.omit)) say(info, msg.restoreOne, 'vj-note');
  }
  function draw() {
    clearTimeout(delay);
    stale = false;
    info.replaceChildren();
    caption.textContent = '';
    under.hidden = false;
    pending = false;
    wide = false;
    good = [];
    present();
    setLabels();
    if (!el('form').hidden) measure();
    el('alert').textContent =
      caption.textContent ||
      q('.vj-wait .vj-statushead,.vj-broad .vj-statushead', info)?.textContent ||
      q('.vj-statushead', info)?.textContent ||
      '';
  }
  function reset(preserve = false) {
    clearTimeout(delay);
    clearErrors();
    stale = true;
    approach = '';
    if (!preserve) {
      decisions = [];
      segments = [];
    }
    pending = false;
    wide = false;
    good = [];
    under.hidden = false;
    info.replaceChildren();
    caption.textContent = '';
    el('alert').textContent = '';
  }
  function load(text) {
    reset();
    view = 'auto';
    ref.value = text;
    for (const k of ['trials', 'config', 'preferences', 'text']) el(k).open = false;
    draw();
    ref.focus();
  }
  function get() {
    if (stale) draw();
    if (!hint(ref) || pending || view === 'help' || view === 'pick' || (wide && !approach)) return null;
    if (chosen()) {
      return {
        kind: 'find',
        mode: view,
        subject: chosen()[3] + nl + JSON.stringify(hint(ref)),
        label: msg.findLabel
      };
    }
    if (!good.length) return null;
    const rows = good.flatMap((r) => r.members || [r]);
    const subject = rows
      .map(
        (r) =>
          r.tag +
          ' (' +
          verNames[r.s] +
          ')' +
          (r.series ? nl + msg.listBooks + nl + r.series : '') +
          (r.note ? nl + r.note : '')
      )
      .join(nl);
    const kind = wide ? approach : 'normal';
    return { kind, subject, label: kinds[kind] || '', count: rows.length };
  }
  function validate() {
    clearErrors();
    const value = get();
    if (!value) {
      if (pending && !q('button', info)) {
        err.textContent = q('.vj-statushead', info)?.textContent || msg.selectFirst;
        err.hidden = false;
        ref.setAttribute('aria-invalid', 'true');
        ref.focus();
        return null;
      }
      if (!hint(ref) && view !== 'help' && view !== 'pick') {
        err.textContent = chosen() ? msg.needClue : msg.needRef;
        err.hidden = false;
        ref.setAttribute('aria-invalid', 'true');
        ref.focus();
        return null;
      }
      const trigger = q('.vj-wait button', info) || q('.vj-broad button', info) || q('button', info) || ref;
      trigger.focus();
      el('alert').textContent =
        q('.vj-wait .vj-statushead', info)?.textContent ||
        q('.vj-broad .vj-statushead', info)?.textContent ||
        msg.selectFirst;
      return null;
    }
    if (value.kind === 'topic' && !hint(ask)) {
      el('askerr').hidden = false;
      ask.setAttribute('aria-invalid', 'true');
      ask.focus();
      return null;
    }
    return value;
  }
  function mode() {
    el(deep ? 'numbers-deep' : 'numbers').append(el('config'));
    draw();
  }
  ref.addEventListener('beforeinput', () => {
    if (ref.value && ref.selectionStart === 0 && ref.selectionEnd === ref.value.length) {
      decisions = [];
      segments = [];
    }
  });
  ref.addEventListener('input', () => {
    if (!chosen()) view = 'auto';
    reset(view === 'auto' && !!hint(ref));
    setLabels();
    if (hint(ref) && !chosen()) delay = setTimeout(draw, 520);
    else draw();
  });
  ref.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && !chosen()) {
      e.preventDefault();
      draw();
      if (get()) ask.focus();
      else validate();
    }
  });
  ask.addEventListener('input', () => {
    el('askerr').hidden = true;
    ask.removeAttribute('aria-invalid');
  });
  help.addEventListener('click', () => chooseView(view === 'help' || view === 'pick' ? 'auto' : 'help'));
  back.addEventListener('click', () => chooseView('auto'));
  el('clear').addEventListener('click', () => load(''));
  el('example').addEventListener('click', () => load(msg.example));
  el('found').addEventListener('click', () => {
    screen('form');
    load('');
  });
  for (const sample of examples) choice(el('samples'), sample, () => load(sample));
  select.addEventListener('change', () => {
    reset();
    draw();
  });
  return { validate, get, mode };
})();

// Move the same controls when changing depth, so shared choices stay intact.
const topics = [];
const byKey = {};
function topic(key, section, name, title, core, config = {}) {
  const t = { key, section, name, title, core, deepOnly: !!config.deepOnly, options: [], fields: {}, trad: [] };
  topics.push(t);
  byKey[key] = t;
  t.wrap = node('div', 'vj-topic');
  t.on = checkbox(t.wrap, title);
  t.on.id = 'vj-top-' + key;
  const sub = node('div', 'vj-nest');
  sub.id = 'vj-sub-' + key;
  t.on.setAttribute('aria-controls', sub.id);
  sub.hidden = true;
  t.wrap.append(sub);
  t.sub = sub;
  if (config.churches) {
    sub.append(node('p', 'vj-note', msg.traditions));
    const cols = node('div', 'vj-cols');
    sub.append(cols);
    for (const n of [
      msg.lutheran,
      msg.catholic,
      msg.orthodox,
      msg.reformed,
      msg.anglican,
      msg.methodist,
      msg.baptist,
      msg.pentecostal
    ]) {
      t.trad.push([checkbox(cols, n), n]);
    }
  }
  if (config.note) sub.append(node('p', 'vj-note', config.note));
  for (const [id, label, ph, lines = 1, common = false] of config.fields || []) {
    t.fields[id] = addField(sub, label, ph, lines, common ? '' : 'vj-deep');
    t.fields[id].id = 'vj-field-' + id;
  }
  for (const [label, prompt, only = false, desc = ''] of config.options || []) {
    const box = checkbox(sub, label, desc, only ? 'vj-deep' : '');
    t.options.push({ box, prompt, only });
  }
  if (key === 'mine') {
    t.later = checkbox(sub, msg.defer, msg.deferHint);
    t.later.checked = true;
    t.private = addField(sub, msg.privateNote, msg.privateExample, 2);
    sub.append(node('p', 'vj-note', msg.privateHint));
  }
  return t;
}
topic('greek', 'text', msg.original, msg.originalTitle, msg.originalPrompt, {
  note: msg.moreOptions,
  options: [
    [msg.transliterate, msg.transliteratePrompt],
    [msg.literal, msg.literalPrompt],
    [msg.syntax, msg.syntaxPrompt],
    [msg.variantsTitle, msg.variantsPrompt],
    [msg.pronounce, msg.pronouncePrompt, true],
    [msg.forms, msg.formsPrompt, true],
    [msg.readings, msg.readingsPrompt, true]
  ]
});
topic('versions', 'text', msg.translations, msg.translationsTitle, msg.translationsPrompt, {
  fields: [['versions', msg.translationField, msg.translationExample]],
  options: [
    [msg.languages, msg.languagesPrompt],
    [msg.alternatives, msg.alternativesPrompt]
  ]
});
topic('parallel', 'text', msg.parallels, msg.parallelsTitle, msg.parallelsPrompt, {
  options: [
    [msg.elsewhere, msg.elsewherePrompt, true],
    [msg.testaments, msg.testamentsPrompt, true]
  ]
});
topic('manuscript', 'text', msg.manuscript, msg.manuscriptTitle, msg.manuscriptPrompt, {
  deepOnly: true,
  fields: [['edition', msg.editionField, msg.chooseForMe]],
  options: [
    [msg.early, msg.earlyPrompt],
    [msg.quotations, msg.quotationsPrompt]
  ]
});
topic('word', 'text', msg.word, msg.wordTitle, msg.wordPrompt, {
  deepOnly: true,
  fields: [['word', msg.wordField, msg.chooseForMe]],
  options: [
    [msg.prior, msg.priorPrompt],
    [msg.septuagint, msg.septuagintPrompt],
    [msg.modern, msg.modernPrompt]
  ]
});
topic('audience', 'text', msg.audience, msg.audienceTitle, msg.audiencePrompt, {
  deepOnly: true,
  fields: [['year', msg.yearField, msg.yearExample]],
  options: [[msg.society, msg.societyPrompt]]
});
topic('faith', 'interpret', msg.churches, msg.churchesTitle, msg.churchesPrompt, {
  churches: true,
  fields: [['other', msg.traditionField, msg.traditionExample]],
  options: [
    [msg.confessions, msg.confessionsPrompt, true],
    [msg.scholars, msg.scholarsPrompt, true],
    [msg.preaching, msg.preachingPrompt, true],
    [msg.commonGround, msg.commonGroundPrompt, true]
  ]
});
topic('history', 'interpret', msg.history, msg.historyTitle, msg.historyPrompt, {
  fields: [['who', msg.historyField, msg.historyExample]],
  options: [
    [msg.earlyChurch, msg.earlyChurchPrompt],
    [msg.reform, msg.reformPrompt],
    [msg.current, msg.currentPrompt],
    [msg.timeline, msg.timelinePrompt, true]
  ]
});
topic('life', 'interpret', msg.life, msg.lifeTitle, msg.lifePrompt, {
  options: [
    [msg.worship, msg.worshipPrompt],
    [msg.dialogue, msg.dialoguePrompt]
  ]
});
topic('logic', 'thinking', msg.logic, msg.logicTitle, msg.logicPrompt, {
  deepOnly: true,
  fields: [['condition', msg.assumeField, msg.assumeExample]],
  options: [
    [msg.remove, msg.removePrompt],
    [msg.vary, msg.varyPrompt],
    [msg.consistent, msg.consistentPrompt]
  ]
});
topic('mine', 'thinking', msg.opinion, msg.opinionTitle, '', {
  deepOnly: true,
  fields: [['opinion', msg.opinionField, msg.opinionExample, 2]],
  options: [
    [msg.strongest, msg.strongestPrompt],
    [msg.counter, msg.counterPrompt],
    [msg.hiddenAssumptions, msg.assumptionsPrompt],
    [msg.consistency, msg.consistencyPrompt]
  ]
});
const mine = byKey.mine;
const selected = (t) => t.on.checked && (deep || !t.deepOnly);
const has = (k) => selected(byKey[k]);
const value = (k, id) => hint(byKey[k].fields[id]);
const opt = (t) => t.options.filter((o) => o.box.checked && (deep || !o.only)).map((o) => o.prompt);
const order = ['greek', 'versions', 'parallel', 'faith', 'history', 'life'];
const sectionTitles = { text: msg.textHint, interpret: msg.interpretHint, thinking: msg.thinkingHint };
const customFormat = () =>
  hint(el('sources')) || el('style').selectedIndex !== 0 || el('lang').selectedIndex !== 0 || el('checks').checked;
function summarize() {
  const active = topics.filter(selected);
  for (const t of topics) {
    t.sub.hidden =
      !selected(t) ||
      !(t.trad.length || t.options.some((o) => deep || !o.only) || (deep && Object.keys(t.fields).length));
  }
  el('short').textContent = active.map((t) => t.name).join(' · ') || msg.shortHint;
  for (const key of Object.keys(sectionTitles)) {
    el(key + '-hint').textContent =
      active
        .filter((t) => t.section === key)
        .map((t) => t.name)
        .join(' · ') || sectionTitles[key];
  }
  const fmt = el('format-hint');
  fmt.textContent = [
    hint(el('sources')) ? msg.sourcesHint : '',
    el('style').selectedOptions[0].textContent,
    fi
      ? el('lang').selectedOptions[0].textContent.toLocaleLowerCase('fi')
      : el('lang').selectedOptions[0].textContent,
    el('checks').checked ? msg.checklist : ''
  ]
    .filter(Boolean)
    .join(' · ');
  el('parked').hidden =
    deep ||
    !(
      customFormat() ||
      topics.some(
        (t) =>
          t.on.checked &&
          (t.deepOnly ||
            t.options.some((o) => o.only && o.box.checked) ||
            Object.values(t.fields).some((f) => hint(f)))
      )
    );
}
function setMode(mode, focus = true) {
  deep = mode;
  root.dataset.depth = mode ? 'deep' : 'basic';
  el('error').hidden = true;
  ref.removeAttribute('aria-invalid');
  if (deep) {
    for (const t of topics) el(t.section + '-list').append(t.wrap);
  } else {
    for (const key of order) el('quick').append(byKey[key].wrap);
  }
  reader.mode();
  items('details', el('form')).forEach((d) => {
    d.open = false;
  });
  summarize();
  screen('form', focus ? (mode ? el('basic') : ref) : null);
}

// Assemble the prompt from the selected options. Keep the notes field out of it.
const sourceRule = msg.sourceRule;
const face = msg.fair;
const guideRule = msg.guide;
function asList(xs) {
  return xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + msg.and + xs.at(-1);
}
function faithBody(t) {
  const names = t.trad
    .filter((p) => p[0].checked)
    .map((p) =>
      fi
        ? p[1]
            .toLocaleLowerCase('fi')
            .replace(/nen$/, 'sen')
            .replace(/^reformoitu$/, 'reformoidun')
        : p[1]
    );
  const extra = deep ? value('faith', 'other') : '';
  let action = msg.compareChristians;
  if (names.length) {
    action = (names.length > 1 ? msg.compareVerb : msg.examineVerb) + asList(names) + msg.traditionEnd;
  }
  if (extra) action = names.length ? action + msg.includeOther + nl + extra + nl : msg.specify + nl + extra + nl;
  return action + msg.diversity;
}
function ownTask(claim = value('mine', 'opinion')) {
  return join([
    claim ? msg.myView + nl + claim : msg.askMe,
    msg.assessMe + (opt(mine).length ? ' ' + opt(mine).join(' ') : msg.forAgainst)
  ]);
}
function paragraph(t) {
  if (t === mine) return mine.later.checked ? '' : ownTask();
  const pieces = [t.key === 'faith' ? faithBody(t) : t.core];
  if (deep) {
    const request = {
      versions: ['versions', msg.translationLimit],
      audience: ['year', msg.period],
      manuscript: ['edition', msg.manuscripts],
      word: ['word', msg.whichWord],
      history: ['who', msg.interests],
      logic: ['condition', msg.assumption]
    }[t.key];
    if (request && value(t.key, request[0])) pieces.push(request[1] + nl + value(t.key, request[0]) + nl);
  }
  pieces.push(...opt(t));
  let heading = t.title;
  if (t.key === 'faith') heading = msg.faithHeading;
  if (t.key === 'versions' && deep && value('versions', 'versions')) pieces[0] = msg.specifiedTranslations;
  return heading + nl + pieces.join(' ').trim();
}
function locateTask(s) {
  const search = {
    topic: msg.locateTopic,
    claim: msg.locateClaim,
    memory: msg.locateWords,
    quote: msg.locateQuote,
    story: msg.locateStory
  }[s.mode];
  return join([msg.locateFirst + gap + s.subject, search + msg.locateLimit, msg.confirm]);
}
function makePrimary() {
  const { kind, subject, count } = submitted,
    question = hint(ask);
  const finding = kind === 'find',
    planning = kind === 'plan';
  const lang = deep ? el('lang').value : msg.defaultAnswer;
  const style = deep ? el('style').value : 'plain';
  const extra = topics.filter(selected).map(paragraph).filter(Boolean);
  const intro = {
    normal: (deep ? msg.examine : msg.helpMe) + (count > 1 ? msg.multiple : msg.singular),
    summary: msg.overviewPrompt,
    topic: msg.topicPrompt,
    plan: msg.planPrompt
  };
  const parts = [finding ? locateTask(submitted) : intro[kind] + nl + subject];
  if (question)
    parts.push((kind === 'topic' ? msg.myTopic : finding ? msg.confirmQuestion : msg.myQuestion) + nl + question);
  const presentation = { plain: deep ? msg.plain : msg.clear, short: msg.short, academic: msg.academic };
  parts.push(msg.respond + lang + '. ' + presentation[style]);
  if (!finding) parts.push(msg.checkNumbering);
  if (deep && hint(el('sources'))) parts.push(msg.sources + nl + hint(el('sources')) + nl + msg.limits);
  if (finding) parts.push(msg.afterConfirm);
  if (planning) parts.push(msg.afterPlan);
  if (kind === 'summary' || kind === 'topic') parts.push(msg.representative);
  if (guided.checked) parts.push(guideRule);
  if (deep) {
    parts.push(msg.deepContext);
    parts.push(msg.distinguish + face);
  } else {
    parts.push(msg.basicContext);
    parts.push(msg.basicFair);
  }
  parts.push(...extra);
  if (has('greek') && has('versions')) parts.push(msg.translationLink);
  if (has('faith') && (has('greek') || has('versions'))) {
    const why = has('greek') ? (has('versions') ? msg.eitherBasis : msg.originalBasis) : msg.translationBasis;
    parts.push(msg.basisStart + why + msg.basisEnd);
  }
  if (has('faith') && has('history')) parts.push(msg.historyLink);
  if (has('logic') && has('greek')) parts.push(msg.logicLink);
  if (deep) parts.push(sourceRule);
  else parts.push(msg.sourcesBasic);
  if (deep && el('checks').checked) parts.push(msg.checks);
  if (!guided.checked && question) parts.push(msg.close);
  if (finding) parts.push(msg.onlyFind);
  else if (planning) parts.push(msg.onlyPlan);
  else if (guided.checked) parts.push(msg.onlyFirst);
  return join(parts);
}

// Copy on request only. If the browser denies clipboard access, leave
// exactly the requested text selected for the reader to copy.
for (const btn of items('[data-search]')) {
  const box = btn.closest('.vj-query');
  const field = q('textarea', box),
    status = q('[role=status]', box);
  btn.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(field.value);
      status.textContent = msg.queryCopied;
    } catch {
      field.focus();
      field.select();
      status.textContent = msg.fallback;
    }
  });
}
const edits = new Map();
function resultPanel(container, key) {
  const card = node('div', 'vj-out'),
    excerpt = node('p', 'vj-excerpt'),
    editor = node('textarea', 'vj-editor'),
    bar = node('div', 'vj-editbar');
  editor.id = 'vj-' + key + '-edit';
  editor.rows = 2;
  editor.autocomplete = 'off';
  editor.spellcheck = false;
  editor.translate = false;
  const expand = button(msg.edit),
    undo = button(msg.undo);
  expand.setAttribute('aria-controls', editor.id);
  bar.append(expand, undo);
  card.append(excerpt, editor, bar);
  const actions = node('div', 'vj-actions'),
    copy = button(msg.copy, 'vj-primary'),
    feedback = node('p', 'vj-status');
  copy.id = 'vj-' + key + '-copy';
  feedback.setAttribute('role', 'status');
  feedback.setAttribute('aria-live', 'polite');
  actions.append(copy);
  container.append(card, actions, feedback);
  let original = '',
    opened = false,
    caption = '',
    dataKey = '';
  function draw() {
    const full = editor.value.trim(),
      medium = full.length > 296;
    const edge = Math.max(
      full.lastIndexOf(gap, 227),
      full.lastIndexOf('. ', 220) + 1,
      full.lastIndexOf('? ', 220) + 1
    );
    const limit = edge > 90 ? edge : full.lastIndexOf(' ', 213);
    excerpt.textContent = medium ? full.slice(0, limit > 90 ? limit : 211).trimEnd() + ' …' : full;
    excerpt.hidden = opened;
    editor.hidden = !opened;
    expand.textContent = opened ? msg.closeEdit : medium ? msg.readAll : msg.editShort;
    expand.setAttribute('aria-expanded', String(opened));
    undo.hidden = editor.value === original;
    copy.textContent = caption;
    if (!opened && medium && caption === msg.copy) copy.textContent = msg.copyAll;
    if (opened) card.prepend(bar);
    else card.append(bar);
    if (opened) fitField(editor);
  }
  function set(text, copyText = msg.copy, label = msg.prompt, namespace = key) {
    caption = copyText;
    original = text;
    dataKey = namespace + gap + text;
    editor.setAttribute('aria-label', label);
    editor.value = edits.has(dataKey) ? edits.get(dataKey) : original;
    opened = false;
    feedback.textContent = '';
    draw();
  }
  expand.addEventListener('click', () => {
    opened = !opened;
    feedback.textContent = '';
    draw();
    if (opened) editor.focus();
    else expand.focus();
  });
  editor.addEventListener('input', () => {
    if (editor.value === original) edits.delete(dataKey);
    else edits.set(dataKey, editor.value);
    undo.hidden = editor.value === original;
    feedback.textContent = '';
    fitField(editor);
  });
  undo.addEventListener('click', () => {
    edits.delete(dataKey);
    editor.value = original;
    feedback.textContent = msg.restored;
    draw();
    expand.focus();
  });
  copy.addEventListener('click', async () => {
    const content = editor.value;
    if (!content.trim()) {
      opened = true;
      draw();
      editor.focus();
      feedback.textContent = msg.emptyText;
      return;
    }
    try {
      await navigator.clipboard.writeText(content);
      if (content === editor.value) feedback.textContent = caption === msg.copyNotes ? msg.savedNotes : msg.copied;
    } catch {
      if (content !== editor.value || !copy.getClientRects().length) return;
      opened = true;
      draw();
      editor.focus();
      editor.select();
      feedback.textContent = msg.fallback;
    }
  });
  return { set, copy, get: () => editor.value, edited: () => editor.value !== original };
}
const primary = resultPanel(el('primary-output'), 'main'),
  secondary = resultPanel(el('extra-output'), 'more');
function make() {
  const study = reader.validate();
  if (!study) return;
  submitted = study;
  fromEarlier = false;
  const find = study.kind === 'find',
    plan = study.kind === 'plan';
  primary.set(makePrimary());
  el('own-reminder').hidden = !(has('mine') && mine.later.checked);
  el('found-line').hidden = !find;
  el('ready-title').textContent = find
    ? msg.foundTitle
    : plan
      ? msg.planTitle
      : guided.checked
        ? msg.guideTitle
        : msg.readyTitle;

  el('ready-intro').textContent = find ? msg.findIntro : plan ? msg.planIntro : '';
  el('ready-intro').hidden = !(find || plan);
  el('service').open = false;
  el('ready-info').textContent = [
    study.label,
    ...topics.filter((t) => selected(t) && (t !== mine || !mine.later.checked)).map((t) => t.name),
    guided.checked ? msg.oneQuestion : ''
  ]
    .filter(Boolean)
    .join(' · ');
  screen('receipt', el('backform'));
}
el('build').addEventListener('click', make);
el('advanced').addEventListener('click', () => setMode(true));
el('basic').addEventListener('click', () => setMode(false));
el('fromresult').addEventListener('click', () => setMode(true));
el('backform').addEventListener('click', () => screen('form', deep ? el('basic') : ref));
el('form').addEventListener('input', (event) => {
  summarize();
  fitField(event.target);
});
el('form').addEventListener('change', () => {
  summarize();
  measure();
});
for (const b of items('[data-close]')) {
  b.addEventListener('click', () => {
    const d = b.closest('details');
    d.open = false;
    d.querySelector('summary').focus();
  });
}
for (const d of items('details')) d.addEventListener('toggle', measure);

// After an answer. A returning reader can start here without a current study.
const branches = {
  audit: [msg.auditTitle, msg.auditHint],
  compare: [msg.compareTitle, msg.compareHint],
  other: [msg.otherTitle, msg.otherHint],
  talk: [msg.talkTitle, msg.talkHint],
  more: [msg.moreTitle, msg.moreHint],
  own: [msg.ownTitle, msg.ownHint],
  notes: [msg.notesTitle, msg.notesHint]
};
const roles = [
  [msg.samePrompt, ''],
  [msg.criticism, msg.criticismPrompt],
  [msg.background, msg.backgroundPrompt],
  [msg.history, msg.trace],
  [msg.traditionsTitle, msg.traditionsPrompt],
  [msg.logicReview, msg.logicReviewPrompt],
  [msg.objections, msg.objectionsPrompt]
];
const drafts = Object.create(null);
const branchFields = el('branch-fields'),
  aux = el('extra-output');
function goAfter(earlier = false) {
  fromEarlier = earlier;
  el('backlabel').textContent = earlier ? msg.backHome : msg.backPrompt;
  q('[data-action="own"]').hidden = earlier || !has('mine');
  el('after-intro').textContent = earlier ? msg.previous : msg.answered;
  screen('after', el('backresult'));
}
el('next').addEventListener('click', () => goAfter(false));
el('returning').addEventListener('click', () => goAfter(true));
el('backresult').addEventListener('click', () => {
  if (fromEarlier) screen('form', el('returning'));
  else screen('receipt', el('next'));
});
el('backafter').addEventListener('click', () => screen('after', lastButton || el('backresult')));
function openBranch(action) {
  const [title, blurb] = branches[action];
  el('subtitle').textContent = title;
  el('blurb').textContent = blurb;
  branchFields.replaceChildren();
  aux.hidden = true;
  const cache = action + gap + (fromEarlier ? 'earlier' : primary.get() + gap + submitted.subject);
  const state = drafts[cache] || (drafts[cache] = {});
  const field = (id, label, ph = '', lines = 1, initial = '') => {
    const a = addField(branchFields, label, ph, lines);
    a.value = state[id] === undefined ? initial : state[id];
    a.id = 'vj-extra-' + id;
    a.addEventListener('input', () => {
      state[id] = a.value;
      aux.hidden = true;
      fitField(a);
    });
    return a;
  };
  // A reader may redact personal details just before copying. Never reconstruct
  // a removed field from the form in a follow-up, including the discussion guide.
  const retained = (text) => !fromEarlier && (nl + primary.get() + gap).includes(nl + text + gap);
  const currentSubject = !fromEarlier && retained(submitted.subject) ? submitted.subject : '';
  const questionTitle =
    submitted?.kind === 'topic' ? msg.myTopic : submitted?.kind === 'find' ? msg.confirmQuestion : msg.myQuestion;
  const currentQuestion = retained(questionTitle + nl + hint(ask)) ? hint(ask) : '';
  const view = value('mine', 'opinion');
  const currentView = !fromEarlier && (mine.later.checked || retained(msg.myView + nl + view)) ? view : '';
  if (!fromEarlier && primary.edited() && (!currentSubject || (hint(ask) && !currentQuestion))) {
    branchFields.append(node('p', 'vj-note', msg.redaction));
  }
  const needsTopic = !currentSubject && ['other', 'talk', 'notes'].includes(action);
  const newRef = needsTopic ? field('topic', msg.earlierField, msg.earlierExample) : null;
  const subject = () => (newRef ? hint(newRef) : currentSubject);
  const scope = () =>
    join([
      subject() ? msg.subject + nl + subject() : '',
      currentSubject && submitted.kind === 'find' ? msg.clueOnly : '',
      currentQuestion
        ? (submitted.kind === 'topic' ? msg.chosenTopic : msg.initialQuestion) + nl + currentQuestion
        : ''
    ]);
  const show = (text, caption = msg.copy) => {
    if (['audit', 'own', 'more'].includes(action))
      text += gap + msg.respond + (deep && !fromEarlier ? el('lang').value : msg.defaultAnswer) + '.';
    aux.hidden = false;
    secondary.set(text, caption, title, 'branch-' + action);
    measure();
    el('alert').textContent = msg.readyCopy;
  };
  function prepare(label, act) {
    const b = button(label, 'vj-primary');
    b.type = 'button';
    const line = node('div', 'vj-actions');
    line.append(b);
    branchFields.append(line);
    const error = node('p', 'vj-error', msg.requiredSubject);
    if (newRef) {
      error.setAttribute('role', 'alert');
      error.hidden = true;
      newRef.after(error);
      newRef.addEventListener('input', () => {
        error.hidden = true;
        newRef.removeAttribute('aria-invalid');
      });
    }
    for (const input of items('textarea,select,input', branchFields)) {
      input.addEventListener('input', () => {
        line.hidden = false;
        aux.hidden = true;
      });
      if (input.tagName !== 'TEXTAREA')
        input.addEventListener('change', () => {
          line.hidden = false;
          aux.hidden = true;
        });
    }
    b.addEventListener('click', () => {
      if (newRef && !newRef.disabled && !hint(newRef) && action !== 'notes') {
        error.hidden = false;
        newRef.setAttribute('aria-invalid', 'true');
        newRef.focus();
        return;
      }
      line.hidden = true;
      act();
      measure();
      secondary.copy.focus();
    });
  }
  const shared = () => scope() || msg.priorChat;
  if (action === 'audit') {
    show(join([shared(), msg.auditPrompt, msg.auditMore]));
  } else if (action === 'compare') {
    show(
      join([
        scope(),
        msg.compareStart,
        msg.compareHow,
        msg.compareCheck + ' ' + msg.respond + (deep && !fromEarlier ? el('lang').value : msg.defaultAnswer) + '.'
      ])
    );
    el('blurb').textContent += msg.compareNow;
  } else if (action === 'other') {
    const lab = node('label', 'vj-field'),
      sel = node('select', '');
    const available = fromEarlier ? roles.slice(1) : roles;
    for (const [name, text] of available) {
      const option = node('option', '', name);
      option.value = text;
      sel.append(option);
    }
    sel.selectedIndex = state.role || 0;
    lab.append(node('span', 'vj-label', msg.assess), sel);
    branchFields.append(lab);
    const drawOther = () => {
      const request = sel.value
        ? join([
            scope(),
            msg.independent + sel.value,
            msg.primarySources + sourceRule,
            msg.respond + (deep && !fromEarlier ? el('lang').value : msg.defaultAnswer) + '.'
          ])
        : primary.get();
      show(request);
    };
    const needSubject = () => {
      if (newRef) {
        newRef.disabled = !sel.value;
        newRef.closest('label').hidden = newRef.disabled;
        branchFields.insertBefore(lab, newRef.closest('label'));
      }
    };
    needSubject();
    sel.addEventListener('change', () => {
      state.role = sel.selectedIndex;
      needSubject();
      if (!newRef) drawOther();
      else aux.hidden = true;
    });
    if (newRef) prepare(msg.buildOther, drawOther);
    else drawOther();
  } else if (action === 'talk') {
    const talk = () =>
      show(join([scope(), msg.discussion, msg.read, msg.share, msg.listen, msg.discuss, msg.finish]), msg.copyTalk);
    if (newRef) prepare(msg.makeTalk, talk);
    else talk();
  } else if (action === 'more') {
    const next = field('next', msg.followUp, msg.followExample, 2);
    prepare(msg.makeFollow, () => {
      show(
        join([
          shared(),
          hint(next) ? msg.followIntro + hint(next) + '”' : msg.suggestMore,
          msg.examineEarlier + sourceRule
        ])
      );
    });
  } else if (action === 'own') {
    if (!currentView) el('blurb').textContent = msg.ownRequest;
    const how = ownTask(currentView);
    show(join([shared(), msg.compareOwn, how, sourceRule]));
  } else if (action === 'notes') {
    const response = field('reply', msg.responseField, msg.pasteAnswer, 3);
    const checked = field('sources', msg.checkedField, msg.noticed, 2);
    const later = field('open', msg.openField, msg.revisit, 2);
    let include = null,
      privateNote = null;
    if (!fromEarlier) {
      include = checkbox(branchFields, msg.includePrompt);
      include.checked = state.include !== false;
      if (has('mine') && hint(mine.private)) {
        privateNote = checkbox(branchFields, msg.keepPrivate);
      }
      include.addEventListener('change', () => {
        state.include = include.checked;
        aux.hidden = true;
      });
    }
    const tip = node('p', 'vj-note', msg.notesTip);
    branchFields.append(tip);
    prepare(msg.makeNotes, () => {
      const date = new Intl.DateTimeFormat(msg.dateLocale, {
        timeZone: 'Europe/Helsinki',
        dateStyle: 'long'
      }).format(new Date());
      const section = (title, body) => (body ? title + nl + body : '');
      show(
        join([
          msg.notesHeading + date,
          scope(),
          include && include.checked ? section(msg.prompt, primary.get()) : '',
          !fromEarlier && has('mine') ? section(msg.initialOpinion, currentView) : '',
          privateNote?.checked ? section(msg.privateHeading, hint(mine.private)) : '',
          section(msg.received, hint(response)),
          section(msg.myEvidence, hint(checked)),
          section(msg.openIssues, hint(later))
        ]),
        msg.copyNotes
      );
    });
  }

  screen('continue', el('backafter'));
}
for (const b of items('[data-action]'))
  b.addEventListener('click', () => {
    lastButton = b;
    openBranch(b.dataset.action);
  });

el('fallback').hidden = true;
el('enhanced').hidden = false;
setMode(false, false);
window.addEventListener('resize', measure);

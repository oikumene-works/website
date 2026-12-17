// SPDX-License-Identifier: MPL-2.0
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const builder = document.querySelector('.builder');
  const msg = JSON.parse(builder.dataset.messages);
  const content = byId('promptText');
  const fields = ['topic', 'context', 'language'];
  const sample = byId('topic').defaultValue;
  const compact = window.matchMedia('(max-width:55rem)');
  const controls = [...byId('options').querySelectorAll('input')];
  const optional = [...content.querySelectorAll('[data-option]')];
  let textToCopy = '', toastTimer;

  function notify(message) {
    clearTimeout(toastTimer);
    byId('toast').textContent = message;
    toastTimer = setTimeout(() => { byId('toast').textContent = ''; }, 2900);
  }

  function showPassage(target, offset) {
    if (compact.matches || !target) return;
    const distance = target.getBoundingClientRect().top - content.getBoundingClientRect().top;
    content.scrollTop = Math.max(0, content.scrollTop + distance - offset);
  }

  // The text copied or saved is always taken from the visible passages.
  // Explanations, highlights, change summaries and controls are outside it.
  function render(changed = '', status = msg.initial) {
    const topic = byId('topic').value.trim();
    const context = byId('context').value.trim();
    const language = byId('language').value.trim() || byId('language').defaultValue;
    const values = {topic: topic || msg.missing, context, language};
    const field = name => content.querySelector('[data-field="' + name + '"]');
    for (const name of fields) {
      field(name).textContent = values[name];
      field(name).classList.toggle('mark', name === changed);
    }
    field('topic').classList.toggle('missing', !topic);
    field('context').hidden = !context;
    content.querySelector('[data-context]').hidden = !context;
    for (const p of optional) {
      p.hidden = !byId(p.dataset.option).checked;
      p.classList.toggle('mark', !p.hidden && p.dataset.option === changed);
    }

    textToCopy = topic ? [...content.children].filter(el => !el.hidden)
      .map(el => el.textContent).join('\n\n') : '';
    byId('message').textContent = topic ? status : msg.needTopic;
    byId('sample').hidden = !!topic && topic !== sample;
    byId('sample').textContent = topic ? msg.clear : msg.example;
    byId('languageValue').textContent = language;
    byId('length').textContent = topic ? textToCopy.split(/\s+/u).length + ' ' + msg.words : msg.empty;
    for (const id of ['copy', 'copyMobile', 'save']) byId(id).disabled = !topic;
    if (topic) {
      byId('problem').hidden = true;
      byId('topic').removeAttribute('aria-invalid');
    }

    if (changed === 'reset') content.scrollTop = 0;
    else if (changed === 'presentation') showPassage(content.querySelector('[data-section="presentation"]'), 20);
    else if (changed && byId(changed)?.type === 'radio') showPassage(content.querySelector('[data-section="start"]'), 20);
    else if (changed) showPassage(content.querySelector('.mark:not([hidden])') || field('topic'), 70);
  }

  function clearChange() {
    builder.querySelectorAll('.change').forEach(el => el.remove());
  }

  function choiceChanged(input) {
    const radio = input.type === 'radio';
    const added = input.checked;
    const title = radio ? msg.newStart : added ? msg.added : msg.removed;
    const quote = optional.filter(p => p.dataset.option === input.id).map(p => p.textContent).join('\n\n');
    const before = input.getBoundingClientRect().top;
    clearChange();
    const box = document.createElement('div');
    box.className = added ? 'change' : 'change removed';
    function line(tag, text) {
      const el = document.createElement(tag);
      el.textContent = text;
      box.append(el);
    }
    line('strong', title);
    line('blockquote', quote);
    if (!added) line('p', msg.reminder);

    // Keep siblings in place while the reader tries alternatives. A compact
    // screen shows the change after the group, close to the active controls.
    input.closest('fieldset').append(box);
    if (!added) byId('paperInfo').after(box.cloneNode(true));
    render(added ? input.id : 'presentation', radio ? msg.mode : added ? msg.addition : msg.deletion);
    byId('announce').textContent = title + '. ' + quote + (added ? '' : ' ' + msg.reminder);
    if (!compact.matches) return;
    const shift = input.getBoundingClientRect().top - before;
    if (Math.abs(shift) > 1) window.scrollBy(0, shift);
    const space = Math.min(window.innerHeight, byId('mobile').getBoundingClientRect().top) - 16;
    const missing = box.getBoundingClientRect().bottom - space;
    if (missing > 0) window.scrollBy(0, Math.min(Math.max(0, input.getBoundingClientRect().top - 32), missing));
  }

  for (const input of controls) input.addEventListener('change', () => choiceChanged(input));
  for (const button of builder.querySelectorAll('.why')) {
    button.addEventListener('click', () => {
      const reason = byId(button.getAttribute('aria-controls'));
      reason.hidden = !reason.hidden;
      button.setAttribute('aria-expanded', String(!reason.hidden));
    });
  }
  for (const id of fields) {
    byId(id).addEventListener('input', () => {
      clearChange();
      render(id, id === 'context' && !byId(id).value.trim() ? msg.noContext : msg[id]);
    });
  }
  byId('topic').addEventListener('blur', () => {
    if (!byId('topic').value.trim()) {
      byId('topic').setAttribute('aria-invalid', 'true');
      byId('problem').hidden = false;
    }
  });
  byId('sample').addEventListener('click', () => {
    const topic = byId('topic');
    topic.value = topic.value.trim() ? '' : sample;
    topic.dispatchEvent(new Event('input'));
    topic.focus();
    topic.select();
  });
  byId('reset').addEventListener('click', () => {
    const before = byId('reset').getBoundingClientRect().top;
    for (const input of controls) input.checked = input.defaultChecked;
    clearChange();
    render('reset', msg.reset);
    const shift = byId('reset').getBoundingClientRect().top - before;
    if (Math.abs(shift) > 1) window.scrollBy(0, shift);
    notify(msg.reset);
  });

  function selectAll() {
    const target = byId('plainText');
    target.focus();
    target.select();
    target.setSelectionRange(0, target.value.length);
  }
  async function copyPrompt() {
    if (!textToCopy) return;
    const snapshot = textToCopy;
    try {
      await navigator.clipboard.writeText(snapshot);
      notify(msg.copied);
    } catch {
      byId('plainText').value = snapshot;
      byId('manual').showModal();
      selectAll();
    }
  }
  for (const id of ['copy', 'copyMobile']) byId(id).addEventListener('click', copyPrompt);
  byId('selectAll').addEventListener('click', selectAll);
  byId('save').addEventListener('click', () => {
    if (!textToCopy) return;
    const blob = new Blob([textToCopy], {type:'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = byId('save').dataset.filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 20000);
  });
  byId('openGuide').addEventListener('click', () => byId('instructions').showModal());
  for (const button of document.querySelectorAll('[data-close]')) {
    button.addEventListener('click', () => button.closest('dialog').close());
  }
  byId('manual').addEventListener('close', () => { byId('plainText').value = ''; });

  function moveTo(el) {
    el.focus({preventScroll:true});
    el.scrollIntoView({block:'start'});
  }
  byId('top').addEventListener('click', () => {
    content.scrollTop = 0;
    if (compact.matches) moveTo(byId('paper'));
    else content.focus({preventScroll:true});
  });
  function updateJump() {
    if (!compact.matches) return;
    const onPaper = byId('paper').getBoundingClientRect().top <= window.innerHeight * .38;
    const text = onPaper ? msg.back : msg.show;
    if (byId('jump').textContent !== text) byId('jump').textContent = text;
  }
  byId('jump').addEventListener('click', () => {
    moveTo(byId('jump').textContent === msg.show ? byId('paper') : byId('settings'));
    updateJump();
  });
  window.addEventListener('scroll', updateJump, {passive:true});
  window.addEventListener('resize', updateJump);
  render();
  byId('fallback').hidden = true;
  document.querySelectorAll('[data-interactive]').forEach(el => { el.hidden = false; });
  builder.classList.add('ready');
  updateJump();
})();

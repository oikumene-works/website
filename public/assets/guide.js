// SPDX-License-Identifier: MPL-2.0
// CG supplied the reader interactions. Codex adapted them to the static page and its native links.
(() => {
  'use strict';
  const root = document.querySelector('.guide');
  if (!root) return;
  const fi = document.documentElement.lang.startsWith('fi');
  const label = fi ? {count: 'Hakutuloksia', none: 'Ei hakutuloksia.'}
                   : {count: 'Results', none: 'No results.'};
  const panels = [...root.querySelectorAll('.guide-chapters details')];
  const parent = d => d.parentElement.closest('details') || root;
  const languages = document.querySelectorAll('a[data-language-choice]');
  const heading = el => el.firstElementChild;
  const body = el => el.querySelector(':scope > [data-text]');
  const clean = s => s.replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
  const fold = s => clean(s).normalize('NFC').toLowerCase();
  const entries = [root, ...panels].map(el => {
    const title = clean(heading(el).textContent);
    return {el, id: heading(el).id, title,
      text: fold(title + ' ' + body(el).textContent)};
  });
  const byHash = new Map(entries.map(x => ['#' + x.id, x.el]));

  function add(parent, tag, text = '') {
    const el = document.createElement(tag);
    el.textContent = text;
    parent.append(el);
    return el;
  }
  function languageTarget(el) {
    const id = el ? heading(el).id : '';
    for (const a of languages) a.hash = id;
    for (const a of root.querySelectorAll('.guide-toc a')) {
      if (a.hash === '#' + id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  function follow() {
    const el = byHash.get(location.hash);
    languageTarget(el);
    if (!el) return;
    for (let d = el; d !== root; d = parent(d)) d.open = true;
    const h = heading(el);
    h.focus({preventScroll: true});
    h.scrollIntoView({block: 'start'});
  }
  heading(root).tabIndex = -1;
  window.addEventListener('hashchange', follow);
  root.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.altKey ||
        e.ctrlKey || e.metaKey || e.shiftKey) return;
    const a = e.target.closest('a[href^="#"]');
    if (a && a.hash === location.hash && byHash.has(a.hash)) {
      e.preventDefault();
      follow();
      return;
    }
    const summary = e.target.closest('summary');
    if (!summary || !panels.includes(summary.parentElement)) return;
    const d = summary.parentElement;
    languageTarget(d.open ? parent(d) : d);
  });

  let only = null, saved = null;
  function printPart(el) {
    only = el;
    window.print();
  }
  window.addEventListener('beforeprint', () => {
    if (saved) return;
    saved = panels.filter(d => !d.open);
    for (const d of panels) {
      d.open = true;
      if (only && d !== only) {
        const omit = d.contains(only) ? body(d) : d;
        omit.setAttribute('data-print-omit', '');
      }
    }
  });
  window.addEventListener('afterprint', () => {
    for (const d of saved || []) d.open = false;
    for (const el of root.querySelectorAll('[data-print-omit]'))
      el.removeAttribute('data-print-omit');
    saved = only = null;
  });

  const bar = root.querySelector('.guide-controls');
  const input = bar.querySelector('input');
  const status = bar.querySelector('[role="status"]');
  const results = bar.querySelector('ul');
  const clear = bar.querySelector('[data-clear]');
  clear.addEventListener('click', () => {
    input.value = '';
    input.dispatchEvent(new Event('input'));
    input.focus();
  });
  input.addEventListener('input', () => {
    clear.hidden = !input.value;
    results.textContent = '';
    const q = fold(input.value);
    const words = q.split(' ');
    if (q) {
      for (const {id, title, text} of entries) {
        if (words.every(w => text.includes(w))) {
          add(add(results, 'li'), 'a', title).href = '#' + id;
        }
      }
    }
    const n = results.childElementCount;
    results.hidden = !n;
    status.textContent = !q ? '' : n ? label.count + ': ' + n : label.none;
  });

  function expand(open) {
    for (const d of panels) d.open = open;
    if (!open) languageTarget(null);
  }
  bar.querySelector('[data-open]').addEventListener('click', () => expand(true));
  bar.querySelector('[data-close]').addEventListener('click', () => expand(false));
  for (const button of root.querySelectorAll('[data-print]')) {
    const target = byHash.get('#' + button.dataset.print);
    button.hidden = false;
    button.addEventListener('click', () => printPart(target || null));
  }
  bar.hidden = false;
  if (matchMedia('(max-width: 55.99rem)').matches) root.querySelector('.guide-toc details').open = false;
  expand(false);
  follow();
})();

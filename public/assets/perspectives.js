// SPDX-License-Identifier: MPL-2.0
// The native disclosures work on their own. Keep the active control in view
// when the list folds, and clear the follow-up when its parent is deselected.
(() => {
  const research = document.querySelector('.research');
  if (research) enableCopy(research);
  const questions = document.querySelector('.questions');
  if (!questions) return;
  questions.addEventListener('toggle', ({target}) => {
    if (!target.matches('details.answer')) return;
    if (!target.open) {
      for (const nested of target.querySelectorAll('details[open]')) nested.open = false;
    }
    const control = target.querySelector('summary');
    if (!control.getClientRects().length) return;
    const rect = control.getBoundingClientRect();
    const margin = target.open ? Math.min(120, innerHeight / 4) : 10;
    if (rect.top < 10 || rect.bottom > innerHeight - margin) {
      control.scrollIntoView({block: 'start'});
    }
  }, true);
  questions.classList.add('fold-choices');

  // The prompt is independent of the answers above. Only the empty slot
  // between the question and its instructions is editable by these controls.
  if (!research) return;
  const status = research.querySelector('.copy-row [role="status"]');
  const text = research.querySelector('pre');
  const custom = research.querySelector('.prompt-custom');
  const count = custom.querySelector('.request-count');
  const own = custom.querySelector('textarea');
  const additions = text.querySelector('.prompt-additions');
  const options = [...custom.querySelectorAll('.prompt-option')].map(row => ({
    row,
    input: row.querySelector('input'),
    passage: row.querySelector('blockquote').textContent
  }));
  function updatePrompt() {
    const requests = options.filter(o => o.input.checked).map(o => o.passage);
    if (own.value.trim()) requests.push(own.value.trim());
    const n = requests.length;
    const heading = n === 1 ? custom.dataset.singleHeading : custom.dataset.pluralHeading;
    additions.textContent = n ? '\n\n' + [heading, ...requests].join('\n\n') : '';
    count.textContent = n === 1 ? custom.dataset.one : n + ' ' + custom.dataset.many;
    count.hidden = !n;
    status.textContent = '';
  }
  for (const {row, input} of options) {
    const why = row.querySelector('.request-why');
    const reason = row.querySelector('.request-reason');
    why.addEventListener('click', () => {
      reason.hidden = !reason.hidden;
      why.setAttribute('aria-expanded', String(!reason.hidden));
    });
    input.addEventListener('change', () => {
      const box = row.querySelector('.request-change');
      box.hidden = false;
      box.classList.toggle('removed', !input.checked);
      box.querySelector('.request-added').hidden = !input.checked;
      box.querySelector('.request-removed').hidden = input.checked;
      box.querySelector('.request-reminder').hidden = input.checked;
      updatePrompt();
    });
  }
  own.addEventListener('input', updatePrompt);
  updatePrompt();
  custom.hidden = false;

  // Shared by the historical questions and the separate thought experiment.
  function enableCopy(research) {
    const button = research.querySelector('.copy-prompt');
    const status = research.querySelector('.copy-row [role="status"]');
    const text = research.querySelector('pre');
    const preview = text.closest('details');
    function showCopyStep(useButton) {
      research.querySelector('.copy-by-hand').hidden = useButton;
      research.querySelector('.copy-with-button').hidden = !useButton;
    }
    button.addEventListener('click', async () => {
      status.textContent = '';
      const snapshot = text.textContent;
      try {
        await navigator.clipboard.writeText(snapshot);
        if (text.textContent !== snapshot) return;
        status.textContent = button.dataset.copied;
        showCopyStep(true);
      } catch {
        if (text.textContent !== snapshot) return;
        showCopyStep(false);
        preview.open = true;
        status.textContent = button.dataset.manual;
        text.tabIndex = -1;
        text.focus();
        window.getSelection()?.selectAllChildren(text);
      }
    });
    button.hidden = false;
    showCopyStep(true);
  }
})();

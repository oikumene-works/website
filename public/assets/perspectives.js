// SPDX-License-Identifier: MPL-2.0
// The native disclosures work on their own. Keep the active control in view
// when the list folds, and clear the follow-up when its parent is deselected.
(() => {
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

  // Only copy the prebuilt text, on request. The disclosure is usable even
  // without this script or clipboard access.
  const research = document.querySelector('.research');
  if (!research) return;
  const button = research.querySelector('.copy-prompt');
  const status = research.querySelector('[role="status"]');
  const text = research.querySelector('pre');
  const preview = text.closest('details');
  function showCopyStep(useButton) {
    research.querySelector('.copy-by-hand').hidden = useButton;
    research.querySelector('.copy-with-button').hidden = !useButton;
  }
  button.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(text.textContent);
      status.textContent = button.dataset.copied;
      showCopyStep(true);
    } catch {
      showCopyStep(false);
      preview.open = true;
      status.textContent = button.dataset.manual;
      window.getSelection()?.selectAllChildren(text);
    }
  });
  button.hidden = false;
  showCopyStep(true);
})();

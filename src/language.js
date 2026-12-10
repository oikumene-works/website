// SPDX-License-Identifier: MPL-2.0
(() => {
  'use strict';
  // Retire only the obsolete preference from pre-release preview origins.
  // Never read a saved choice or create new browser storage.
  if (location.hostname.endsWith('.workers.dev')) {
    try { localStorage.removeItem('oikumene.language'); } catch { /* storage unavailable */ }
  }
  if (location.pathname !== '/') return;
  const supported = value => typeof value === 'string' && ['fi','en'].includes(value);
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  const browser = languages.map(s => String(s || '').toLowerCase().split('-')[0]).find(supported);
  location.replace('/' + (browser || 'en') + '/' + location.search + location.hash);
})();

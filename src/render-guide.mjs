// SPDX-License-Identifier: MPL-2.0
const repo = 'https://github.com/oikumene-works/visual-routines';
const labels = {
  fi: {
    updateNote: 'Jos käytät vielä versiota 0.3.0, saat osan tässä kuvatuista toiminnoista käyttöösi vasta päivityksen jälkeen.',
    path: 'kayttoohje', action: 'Lue käyttöohje', search: 'Hae käyttöohjeesta',
    results: 'Hakutulokset', clear: 'Tyhjennä haku', open: 'Avaa kaikki', close: 'Sulje kaikki',
    print: 'Tulosta koko ohje', printOne: 'Tulosta aihe', printIntro: 'Tulosta osion johdanto', link: 'Suora linkki',
    source: 'Ohjeen lähde', past: 'Aikaisemmat käyttöohjeet GitHubissa',
    releases: 'Julkaisut GitHubissa', back: 'Takaisin sovelluksen esittelyyn',
    sample: 'Esimerkkiaineisto', candidate: 'Julkaisematon käyttöohje', language: 'In English'
  },
  en: {
    updateNote: 'If you’re still using version 0.3.0, you’ll need to update the app to use some of the features described here.',
    path: 'guide', action: 'Read the user guide', search: 'Search the guide',
    results: 'Search results', clear: 'Clear search', open: 'Expand all', close: 'Collapse all',
    print: 'Print the whole guide', printOne: 'Print topic', printIntro: 'Print section introduction', link: 'Direct link',
    source: 'Guide source', past: 'Earlier guides on GitHub',
    releases: 'Releases on GitHub', back: 'Back to the app overview',
    sample: 'Sample content', candidate: 'Unpublished guide', language: 'Suomeksi'
  }
};

export function guidePath(c) {
  return c.projectBase + 'visual-routines/' + labels[c.locale].path + '/';
}

export function guideAction(c) {
  return {href:guidePath(c), label:labels[c.locale].action};
}

/** Render a prevalidated, immutable import. Reading and direct links work before JS runs. */
export function renderGuide(c, guide, escape, otherPath) {
  const lang = c.locale;
  const other = lang === 'fi' ? 'en' : 'fi';
  const l = labels[lang];
  const book = guide[lang];
  const t = escape;
  // The first web guide can precede the app update. Keep the tagged text intact.
  const introduction = guide.manifest.versionName === '1.0.0'
    ? book.introduction.replace('</p>', `</p>\n<p>${t(l.updateNote)}</p>`)
    : book.introduction;
  const original = revision => repo + '/blob/' + revision + '/docs/guide/' + lang + '.md';
  const source = guide.revision
    ? `<a href="${original(guide.revision)}">${l.source}</a> · <a href="${repo}/blob/${guide.revision}/LICENSE">GPL-3.0-or-later</a>`
    : '';
  const notice = guide.manifest.versionName === '0.0.0-demo' ? l.sample : l.candidate;
  const releases = `<a href="${repo}/releases">${l.releases}</a>`;
  const previous = guide.archive.map(row =>
    `<li><a href="${original(row.revision)}">Visual Routines ${t(row.versionName)}</a></li>`);
  const archive = previous.length
    ? `<details class="guide-archive"><summary>${l.past}</summary><ul>${previous.join('')}</ul>${releases}</details>`
    : releases;

  function entry(row) {
    const section = Boolean(row.topics);
    const h = section ? 'h2' : 'h3';
    const id = t(row.id);
    const title = t(row.title);
    const print = section ? l.printIntro : l.printOne;
    const printButton = row.html
      ? `<button hidden type="button" data-print="${id}" aria-label="${print} – ${title}">${print}</button>`
      : '';
    const tools = `<div class="guide-links">
      <a href="#${id}" aria-label="${l.link} – ${title}">${l.link}</a>
      <a href="${otherPath}#${id}" lang="${other}" hreflang="${other}" aria-describedby="${id}">${l.language}</a>${printButton}
    </div>`;
    const topics = section ? row.topics.map(entry).join('') : '';
    return `<details class="guide-${section ? 'section' : 'topic'}" open>
      <summary id="${id}"><${h}>${title}</${h}></summary>
      <div class="guide-body" data-text>${row.html}</div>${tools}${topics}
    </details>`;
  }

  return `<p class="eyebrow"><a href="${c.projectBase}visual-routines/">Visual Routines</a>${guide.revision ? '' : ' · ' + notice}</p>
    <article class="guide"><h1 id="guide">${t(book.title)}</h1>
    <div class="guide-intro" data-text>${introduction}</div>
    <div class="guide-controls" hidden>
      <div role="search">
        <label for="manual-search">${l.search}</label>
        <div class="guide-search-row">
          <input type="search" id="manual-search" autocomplete="off" spellcheck="false">
          <button type="button" data-clear hidden>${l.clear}</button>
        </div>
        <p role="status" id="manual-status"></p>
        <ul id="manual-results" aria-label="${l.results}" hidden></ul>
      </div>
      <div class="guide-actions">
        <button type="button" data-open>${l.open}</button>
        <button type="button" data-close>${l.close}</button>
        <button type="button" data-print="all">${l.print}</button>
      </div>
    </div>
    <div class="guide-layout">
      <nav class="guide-toc" aria-label="${t(book.contentsLabel)}">
        <details open><summary>${t(book.contentsLabel)}</summary>${book.contents}</details>
      </nav>
      <div class="guide-chapters">${book.sections.map(entry).join('')}</div>
    </div>
    </article>
    <div class="guide-meta">${source ? `<p>${source}</p>` : ''}${archive}</div>
    <a class="guide-back" href="${c.projectBase}visual-routines/">${l.back}</a>`;
}

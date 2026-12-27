// SPDX-License-Identifier: MPL-2.0
// CG wrote the v1 validator. Codex aligned its identity rules with the VR exporter.
export function validateGuide(m, headings, previous = new Map()) {
  function check(ok, why) {
    if (!ok) throw new Error('Guide: ' + why);
  }
  function fields(row, expected) {
    check(row && Object.keys(row).length === expected.length &&
      expected.every(key => Object.hasOwn(row, key)), 'unexpected v1 fields');
  }
  fields(m, ['formatVersion', 'versionName', 'versionCode', 'sections']);
  check(m?.formatVersion === 1, 'unsupported format');
  check(typeof m.versionName === 'string' && m.versionName.trim() &&
    Number.isSafeInteger(m.versionCode) && m.versionCode > 0, 'bad version');
  check(Array.isArray(m.sections) && m.sections.length, 'missing sections');

  const ids = new Map(), rows = [];
  function add(item, level) {
    fields(item, level === 2 ? ['id', 'anchors', 'topics'] : ['id', 'anchors']);
    fields(item.anchors, ['fi', 'en']);
    const id = item.id;
    check(typeof id === 'string' && /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(id) &&
      id !== 'content' && !ids.has(id), 'invalid or duplicate ID ' + id);
    ids.set(id, level);
    rows.push({level, id, anchors: item.anchors});
  }
  for (const section of m.sections) {
    add(section, 2);
    check(Array.isArray(section.topics) && section.topics.length, 'missing topics in ' + section.id);
    for (const topic of section.topics) {
      add(topic, 3);
    }
  }
  for (const [id, level] of previous) {
    check((ids.get(id) ?? 0) === level,
      'review missing, changed or retired ID ' + id);
    if (level === 0) ids.set(id, 0);
  }

  const targets = {fi: new Map(), en: new Map()};
  for (const lang of ['fi', 'en']) {
    const list = headings?.[lang], map = targets[lang];
    check(Array.isArray(list) && list.length === rows.length + 1 &&
      list[0]?.level === 1, lang + ' heading count or H1');
    function register(anchor, target) {
      check(typeof anchor === 'string' && anchor.length &&
        !/[\s#\p{Cc}]|%[\da-f]{2}/iu.test(anchor) && !map.has(anchor),
        lang + ' invalid or duplicate anchor at ' + target);
      map.set(anchor, target);
    }
    if (list[0].anchor != null) register(list[0].anchor, 'guide');
    rows.forEach(({level, id, anchors}, i) => {
      const h = list[i + 1];
      check(h?.level === level && h.anchor === anchors?.[lang],
        lang + ' heading ' + (i + 2) + ' does not match ' + id);
      register(h.anchor, 'guide-' + id);
    });
  }

  function href(lang, fragment) {
    check((lang === 'fi' || lang === 'en') &&
      typeof fragment === 'string' && fragment.startsWith('#'),
      'expected local link');
    let key;
    try { key = decodeURIComponent(fragment.slice(1)); }
    catch { throw new Error('Guide: malformed fragment ' + fragment); }
    const target = targets[lang].get(key);
    check(target, lang + ' unresolved link ' + fragment);
    return '#' + target;
  }
  return {ids, targets, href};
}

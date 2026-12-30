// SPDX-License-Identifier: MPL-2.0
import { limits, holes } from './passage-numbers.js';
import { passageText } from './passage-text.js';

const englishBooks = {
  GEN: 'Genesis',
  EXO: 'Exodus',
  LEV: 'Leviticus',
  NUM: 'Numbers',
  DEU: 'Deuteronomy',
  JOS: 'Joshua',
  JDG: 'Judges',
  RUT: 'Ruth',
  '1SA': '1 Samuel',
  '2SA': '2 Samuel',
  '1KI': '1 Kings',
  '2KI': '2 Kings',
  '1CH': '1 Chronicles',
  '2CH': '2 Chronicles',
  EZR: 'Ezra',
  NEH: 'Nehemiah',
  EST: 'Esther',
  JOB: 'Job',
  PSA: 'Psalms',
  PRO: 'Proverbs',
  ECC: 'Ecclesiastes',
  SNG: 'Song of Songs',
  ISA: 'Isaiah',
  JER: 'Jeremiah',
  LAM: 'Lamentations',
  EZK: 'Ezekiel',
  DAN: 'Daniel',
  HOS: 'Hosea',
  JOL: 'Joel',
  AMO: 'Amos',
  OBA: 'Obadiah',
  JON: 'Jonah',
  MIC: 'Micah',
  NAM: 'Nahum',
  HAB: 'Habakkuk',
  ZEP: 'Zephaniah',
  HAG: 'Haggai',
  ZEC: 'Zechariah',
  MAL: 'Malachi',
  MAT: 'Matthew',
  MRK: 'Mark',
  LUK: 'Luke',
  JHN: 'John',
  ACT: 'Acts',
  ROM: 'Romans',
  '1CO': '1 Corinthians',
  '2CO': '2 Corinthians',
  GAL: 'Galatians',
  EPH: 'Ephesians',
  PHP: 'Philippians',
  COL: 'Colossians',
  '1TH': '1 Thessalonians',
  '2TH': '2 Thessalonians',
  '1TI': '1 Timothy',
  '2TI': '2 Timothy',
  TIT: 'Titus',
  PHM: 'Philemon',
  HEB: 'Hebrews',
  JAS: 'James',
  '1PE': '1 Peter',
  '2PE': '2 Peter',
  '1JN': '1 John',
  '2JN': '2 John',
  '3JN': '3 John',
  JUD: 'Jude',
  REV: 'Revelation',
  TOB: 'Tobit',
  JDT: 'Judith',
  WIS: 'Wisdom of Solomon',
  SIR: 'Sirach',
  BAR: 'Baruch',
  LJE: 'Letter of Jeremiah',
  ESG: 'Greek Esther',
  DAG: 'Greek Daniel',
  SUS: 'Susanna',
  BEL: 'Bel and the Dragon',
  S3Y: 'Prayer of Azariah and Song of the Three',
  MAN: 'Prayer of Manasseh',
  '1ES': '1 Esdras',
  '2ES': '2 Esdras',
  PSS: 'Psalms of Solomon',
  ODA: 'Odes',
  '1MA': '1 Maccabees',
  '2MA': '2 Maccabees',
  '3MA': '3 Maccabees',
  '4MA': '4 Maccabees'
};
const nl = '\n';

// Build a localised catalogue once. Both languages accept the same aliases.
export function referenceReader(locale, msg = passageText(locale)) {
  const fi = locale === 'fi';
  const baseKeys = Object.keys(limits.kr92);
  const verNames = {
    kr92: 'KR 1992',
    kr38: 'KR 1933/38',
    eng: fi ? 'Englanninkielinen numerointi' : 'English numbering',
    lxx: fi ? 'Septuaginta (LXX)' : 'Septuagint (LXX)',
    vul: fi ? 'Vulgata' : 'Vulgate',
    rso: fi ? 'Venäjän ortodoksinen numerointi' : 'Russian Orthodox numbering'
  };
  const schemes = Object.keys(verNames);
  const catalog = new Map(),
    index = new Map();
  const norm = (s) =>
    s
      .normalize('NFKC')
      .toLocaleLowerCase('fi')
      .replace(/[‐‑‒–—―−]/g, '-')
      .replace(/[\u00A0\u202F]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  const key = (s) => norm(s).replace(/[. ]/g, '').normalize('NFD').replace(/\p{M}/gu, '');
  const ord = ['', 'ensimmäinen', 'toinen', 'kolmas', 'neljäs', 'viides'];
  function alias(s, id) {
    const k = key(s);
    if (!k) return;
    if (!index.has(k)) index.set(k, []);
    if (!index.get(k).includes(id)) index.get(k).push(id);
  }
  function book(id, abbr, name, aliases) {
    catalog.set(id, { id, abbr, name });
    for (const a of [abbr, name, ...aliases.split('|')]) alias(a, id);
  }
  function numbered(id, n, abbr, title, aliases) {
    const full = ord[n][0].toLocaleUpperCase('fi') + ord[n].slice(1) + ' ' + title;
    book(id, n + '. ' + abbr, full, '');
    for (const a of [abbr, title, ...aliases.split('|')]) {
      alias(n + a, id);
      alias(ord[n] + a, id);
      if (n <= 3) alias(['', 'first', 'second', 'third'][n] + a, id);
    }
  }
  for (const [i, id] of ['GEN', 'EXO', 'LEV', 'NUM', 'DEU'].entries()) {
    numbered(
      id,
      i + 1,
      'Moos.',
      'Mooseksen kirja',
      'mos|mooseksen|mooses|moos kirja|moos kir|moses|moosksen kirja'
    );
    for (const a of [
      'Genesis|Gen|1Ms|1M',
      'Exodus|Exod|Ex|2Ms|2M',
      'Leviticus|Lev|3Ms|3M',
      'Numbers|Num|4Ms|4M',
      'Deuteronomy|Deut|Dt|5Ms|5M'
    ][i].split('|'))
      alias(a, id);
    for (const a of ['Moos', 'Mooses', 'Mooseksen kirja']) alias(a, id);
  }
  book('JOS', 'Joos.', 'Joosuan kirja', 'joosua|josua|Joshua|Josh|jos');
  book('JDG', 'Tuom.', 'Tuomarien kirja', 'tuomarit|tuomarien|tuomarienkirja|Judges|Jdg|Judg');
  book('RUT', 'Ruut', 'Ruutin kirja', 'Ruth|Ru|Rut');
  for (const i of [1, 2]) {
    numbered(i + 'SA', i, 'Sam.', 'Samuelin kirja', 'samuel|samuelin|sam|sa');
    numbered(i + 'KI', i, 'Kun.', 'kuninkaiden kirja', 'kuninkaat|kuninkaiden|kuningasten kirja|Kings|Kgs|Ki');
    numbered(i + 'CH', i, 'Aik.', 'aikakirja', 'aikak|chronicles|chr|chron|ch');
    numbered(
      i + 'CO',
      i,
      'Kor.',
      'kirje korinttilaisille',
      'korinttolaiskirje|korinttilaiskirje|korinttilaisille|korinttolaisille|kirje korinttolaisille|corinthians|cor|co'
    );
    numbered(
      i + 'TH',
      i,
      'Tess.',
      'kirje tessalonikalaisille',
      'tessalonikalaiskirje|tessalonikalaisille|tes|thessalonians|thess|th'
    );
    numbered(
      i + 'TI',
      i,
      'Tim.',
      'kirje Timoteukselle',
      'timoteus|timoteukselle|timoteuskirje|timoteuksen kirje|timothy|ti'
    );
    numbered(i + 'PE', i, 'Piet.', 'Pietarin kirje', 'pietari|pietarin|pietarin kirje|pet|peter|pe|pt');
  }
  for (const i of [1, 2, 3])
    numbered(i + 'JN', i, 'Joh.', 'Johanneksen kirje', 'johannes|johanneksen|johanneksen kirje|john|jn|joh|jhn');
  for (const i of [1, 2, 3, 4])
    numbered(
      i + 'MA',
      i,
      'Makk.',
      'makkabealaiskirja',
      'makkabealaiset|makkabilaiskirja|makkabealaisten kirja|makkabealaiskirje|maccabees|macc|mac'
    );
  for (const [a, suffix, n] of [
    ['Sam|Samuel', 'SA', 2],
    ['Kun|Kuninkaiden kirja', 'KI', 2],
    ['Aik|Aikakirja', 'CH', 2],
    ['Kor|korinttilaiskirje|korinttolaiskirje|Cor', 'CO', 2],
    ['Tess|Tessalonikalaiskirje|Thess', 'TH', 2],
    ['Piet|Pet|Pietari|Pietarin kirje|Peter', 'PE', 2],
    ['Tim|Timoteuskirje|timoteus|timothy', 'TI', 2],
    ['Johanneksen kirje', 'JN', 3],
    ['Makk|Makkabealaiskirja|Maccabees', 'MA', 4]
  ]) {
    for (const label of a.split('|')) for (let i = 1; i <= n; i++) alias(label, i + suffix);
  }
  const dictionary = [
    ['EZR', 'Esra', 'Esran kirja', 'esr|Ezra|Ezr'],
    ['NEH', 'Neh.', 'Nehemian kirja', 'nehemia|nehemiah'],
    ['EST', 'Est.', 'Esterin kirja', 'ester|esther|esth'],
    ['JOB', 'Job', 'Jobin kirja', 'joob|jobin'],
    ['PSA', 'Ps.', 'Psalmien kirja', 'psalmi|psalmit|psalmien|psalm|psalms|psa|pss|psalmista'],
    ['PRO', 'Sananl.', 'Sananlaskujen kirja', 'sananlaskut|sananlasku|san|snl|sananlaskujen|proverbs|prov|pro|prv'],
    ['ECC', 'Saarn.', 'Saarnaajan kirja', 'saarnaaja|saarnaajan|saar|ecclesiastes|eccl|ecc|kohelet|qohelet'],
    [
      'SNG',
      'Laul. l.',
      'Laulujen laulu',
      'laul|korkea veisu|korkea v|kork v|laulujen laulu|song of songs|song of solomon|song|sng|canticles'
    ],
    ['ISA', 'Jes.', 'Jesajan kirja', 'jesaja|jesajan|isaiah|isa'],
    ['JER', 'Jer.', 'Jeremian kirja', 'jeremia|jeremian|jeremiah'],
    ['LAM', 'Valit.', 'Valitusvirret', 'valitukset|valitusvirsi|val|jeremian valitusvirret|lamentations|lam'],
    ['EZK', 'Hes.', 'Hesekielin kirja', 'hesekiel|hesekielin|ezekiel|ezek|ezk'],
    ['DAN', 'Dan.', 'Danielin kirja', 'daniel|danielin'],
    ['HOS', 'Hoos.', 'Hoosean kirja', 'hoosea|hoosean|hosea|hos'],
    ['JOL', 'Joel', 'Joelin kirja', 'joelin|jol'],
    ['AMO', 'Aam.', 'Aamoksen kirja', 'aamos|aamoksen|amos|amo'],
    ['OBA', 'Ob.', 'Obadjan kirja', 'obadja|obadiah|obad|oba'],
    ['JON', 'Joona', 'Joonan kirja', 'joon|joonan|jonah|jon'],
    ['MIC', 'Miika', 'Miikan kirja', 'miik|miikan|micah|mic'],
    ['NAM', 'Nah.', 'Nahumin kirja', 'nahum|nahumin|nam'],
    ['HAB', 'Hab.', 'Habakukin kirja', 'habakuk|habakukin|habakkuk'],
    ['ZEP', 'Sef.', 'Sefanjan kirja', 'sefanja|sephaniah|zephaniah|zeph|zep'],
    ['HAG', 'Hagg.', 'Haggain kirja', 'haggai|hag'],
    ['ZEC', 'Sak.', 'Sakarjan kirja', 'sakarja|sakarjan|zechariah|zech|zec'],
    ['MAL', 'Mal.', 'Malakian kirja', 'malakia|malakian|malachi'],
    [
      'MAT',
      'Matt.',
      'Matteuksen evankeliumi',
      'matteus|matteuksen|mat|mt|evankeliumi matteuksen mukaan|matthew|matthew’s gospel|gospel of matthew'
    ],
    [
      'MRK',
      'Mark.',
      'Markuksen evankeliumi',
      'markus|markuksen|mk|mrk|evankeliumi markuksen mukaan|gospel of mark'
    ],
    [
      'LUK',
      'Luuk.',
      'Luukkaan evankeliumi',
      'luukas|luukkaan|luukaksen evankeliumi|lk|luke|luk|evankeliumi luukkaan mukaan|gospel of luke'
    ],
    [
      'JHN',
      'Joh.',
      'Johanneksen evankeliumi',
      'johannes|johanneksen|john|jn|jhn|joh ev|evankeliumi johanneksen mukaan|gospel of john|john’s gospel'
    ],
    ['ACT', 'Ap. t.', 'Apostolien teot', 'ap t|apt|apostolienteot|ap teot|acts|act|acts of the apostles'],
    ['ROM', 'Room.', 'Kirje roomalaisille', 'roomalaiskirje|roomalaisille|romans|rom|ro'],
    ['GAL', 'Gal.', 'Kirje galatalaisille', 'galatalaiskirje|galatalaisille|galatians'],
    ['EPH', 'Ef.', 'Kirje efesolaisille', 'efesolaiskirje|efesolaisille|eph|ephesians'],
    [
      'PHP',
      'Fil.',
      'Kirje filippiläisille',
      'filippiläiskirje|filippiläisille|filippilaiskirje|philippians|phil|php'
    ],
    ['COL', 'Kol.', 'Kirje kolossalaisille', 'kolossalaiskirje|kolossalaisille|colossians|col'],
    ['TIT', 'Tit.', 'Kirje Titukselle', 'tiit|tiitus|titus|tituskirje|titukselle'],
    ['PHM', 'Filem.', 'Kirje Filemonille', 'filemon|filemonille|filemonkirje|philemon|philem|phm'],
    [
      'HEB',
      'Hepr.',
      'Kirje heprealaisille',
      'heprealaiskirje|hebrealaiskirje|hebrealaisille|heprealaisille|hebrews|hebr|heb'
    ],
    ['JAS', 'Jaak.', 'Jaakobin kirje', 'jaakob|jaakobin|jak|james|jas'],
    ['JUD', 'Juud.', 'Juudaksen kirje', 'juudas|juudaksen|jude|jud'],
    [
      'REV',
      'Ilm.',
      'Johanneksen ilmestys',
      'ilmestyskirja|ilmestys|johanneksen ilmestyskirja|revelation|revelations|rev|apocalypse'
    ],
    ['TOB', 'Tob.', 'Tobian kirja', 'tobia|tobit|tobias|tobiaan kirja|tobitin kirja|tobiaksen kirja'],
    ['JDT', 'Judit', 'Juditin kirja', 'judith|jdt|juditin'],
    [
      'WIS',
      'Viis.',
      'Viisauden kirja',
      'viisaus|wisdom|wisdom of solomon|salomon viisaus|salomon viisauden kirja|wis'
    ],
    ['SIR', 'Sir.', 'Sirakin kirja', 'sirak|siirak|siirakin kirja|siir|sirach|ecclesiasticus'],
    ['BAR', 'Bar.', 'Barukin kirja', 'baruk|baruch|baaruk'],
    ['LJE', 'Jer. kirje', 'Jeremian kirje', 'letter of jeremiah|lje|jer kir'],
    [
      'ESG',
      'Est. lis.',
      'Kreikkalainen Esterin kirja',
      'lisäyksiä esterin kirjaan|kreikkalainen ester|estkreikk|esg|greek esther'
    ],
    [
      'DAG',
      'Dan. lis.',
      'Kreikkalainen Danielin kirja',
      'lisäyksiä danielin kirjaan|daniel kreikaksi|daniel greek|dag'
    ],
    ['SUS', 'Sus.', 'Susanna', 'susanna ja vanhimmat|susannan kertomus'],
    ['BEL', 'Bel', 'Bel ja lohikäärme', 'bel and the dragon|beel ja lohikäärme'],
    [
      'S3Y',
      'Asar.',
      'Asarjan rukous ja kolmen nuorukaisen laulu',
      'asarjan rukous|kolmen nuorukaisen laulu|song of the three|s3y'
    ],
    ['MAN', 'Man. ruk.', 'Manassen rukous', 'man rukous|prayer of manasseh|manasse'],
    ['1ES', '1. Esdr.', 'Ensimmäinen Esdrasin kirja', '1 esdras|1 esd|1 esra|1 esran kirja'],
    ['2ES', '2. Esdr.', 'Toinen Esdrasin kirja', '2 esdras|2 esd|2 esra|2 esran kirja'],
    ['PSS', 'Sal. ps.', 'Salomon psalmit', 'psalms of solomon'],
    ['ODA', 'Oodit', 'Oodit', 'odes|oda']
  ];
  dictionary.forEach((d) => book(...d));
  for (const id of ['MAT', 'MRK', 'LUK', 'JHN']) alias(catalog.get(id).name + 'n', id);
  for (const id of baseKeys) {
    const name = catalog.get(id).name;
    if (name.endsWith(' kirja')) alias(name + 'n', id);
  }

  for (const [id, title] of Object.entries(englishBooks)) {
    alias(title, id);
    if (!fi) catalog.set(id, { id, abbr: id === 'PSA' ? 'Psalm' : title, name: title });
  }
  for (const [short, id] of Object.entries({
    Gn: 'GEN',
    Exo: 'EXO',
    Lv: 'LEV',
    Nm: 'NUM',
    Nu: 'NUM',
    Deu: 'DEU',
    Joos: 'JOS',
    Jgs: 'JDG',
    Pr: 'PRO',
    Sg: 'SNG',
    Is: 'ISA',
    Eze: 'EZK',
    Dan: 'DAN',
    Jl: 'JOL',
    Am: 'AMO',
    Mi: 'MIC',
    Zph: 'ZEP',
    Zch: 'ZEC',
    Mt: 'MAT',
    Mr: 'MRK',
    Lk: 'LUK',
    Ac: 'ACT',
    Ga: 'GAL',
    Ep: 'EPH',
    Php: 'PHP',
    Col: 'COL',
    Phlm: 'PHM',
    Jm: 'JAS',
    Rv: 'REV'
  }))
    alias(short, id);
  for (const [short, id] of Object.entries({
    Corinthians: 'CO',
    Thessalonians: 'TH',
    Thes: 'TH',
    Kgs: 'KI',
    Kings: 'KI',
    Chronicles: 'CH',
    Chr: 'CH',
    Macc: 'MA'
  })) {
    for (const n of [1, 2]) {
      alias(short, n + id);
      alias(n + short, n + id);
    }
  }
  const tableId = (scheme, id) => (scheme === 'lxx' ? ({ DAN: 'DAG', EST: 'ESG' }[id] ?? id) : id);
  const allowed = (s, id) => limits[s][tableId(s, id)];
  const issue = (message, offers = [], type = 'ask') => ({ message, offers, type });
  const option = (label, run) => ({ label, run });
  const otherVersion = {
    eng: 'eng',
    english: 'eng',
    septuagint: 'lxx',
    vulgate: 'vul',
    kr92: 'kr92',
    kr1992: 'kr92',
    fb92: 'kr92',
    fb1992: 'kr92',
    kr38: 'kr38',
    kr33: 'kr38',
    kr1938: 'kr38',
    kr1933: 'kr38',
    kr3338: 'kr38',
    kr193338: 'kr38',
    fb38: 'kr38',
    lxx: 'lxx',
    septuaginta: 'lxx',
    vulgata: 'vul',
    vul: 'vul',
    rso: 'rso'
  };
  function clean(s) {
    let t = norm(s);
    if (
      (t.startsWith('(') && t.endsWith(')') && !t.slice(1, -1).includes(')')) ||
      (t.startsWith('[') && t.endsWith(']'))
    )
      t = t.slice(1, -1).trim();
    t = t.replace(/^([1-5])(?:st|nd|rd|th)\s+(?=[a-z])/, '$1 ').replace(/\s+(?:through|to)\s+(?=\d|[a-z])/g, '-');
    t = t
      .replace(/^(?:vrt|ks|katso|esim|cf|see)\.?\s+/, '')
      .replace(/^((?:iii|ii|iv|i|v))\.?\s+(?=[a-zäöå])/, (a, r) => ({ i: 1, ii: 2, iii: 3, iv: 4, v: 5 })[r] + ' ');
    t = t.replace(/\b(ensimmäinen|toinen|kolmas|neljäs|viides)\s+luku/g, (_, x) => ord.indexOf(x) + ' luku');
    t = t
      .replace(/([0-9])\s*\.\s*(?:luku|luvut|luvun|luvusta)\b/g, '$1 luku')
      .replace(/([a-zäöå.])\s+(?:luku|luvut|chapter)\s+([0-9]+)/g, '$1 $2 luku');
    t = t
      .replace(
        /(\d)\s*(?:luku|luvut|luvun|chapter)\s*,?\s*(?:ja\s+)?(?:jakeet|jae|j|verse|verses|v)\.?\s*(\d+)/g,
        '$1:$2'
      )
      .replace(/(\d)\s*(?:luku|luvun|chapter)\s+(\d+)\.?\s*(?:jae|jakeet|verse)\b/g, '$1:$2');
    t = t
      .replace(/(\d)\s+(?:jae|jakeet|j\.|verse)\s*(\d)/g, '$1:$2')
      .replace(/(\d)\.?\s*(?:luku|luvut|chapter|jae|jakeet)\.?$/, '$1');
    t = t
      .replace(/(\d)\s*:\s*/g, '$1:')
      .replace(/\s*-\s*/g, '-')
      .replace(/(\d)\.$/, '$1');
    return t.trim();
  }
  function splitBook(t) {
    if (t.length > 200) return null;
    const m = t.match(/^((?:[1-5]\.?\s*)?[\p{L}][\p{L} ’'.]*?)(?:\s+|\s*\.?\s*)?(\d.*)?$/u);
    if (!m) return null;
    const k = key(m[1]);
    return { k, ids: index.get(k) || [], n: m[2] || '', word: m[1].trim() };
  }
  function distance(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i),
      before = prev;
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) {
        next[j] = Math.min(next[j - 1] + 1, prev[j] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
          next[j] = Math.min(next[j], before[j - 2] + 1);
      }
      before = prev;
      prev = next;
    }
    return prev[b.length];
  }
  function suggest(k) {
    if (k.length < 3 || k.length > 39) return [];
    const scores = new Map();
    for (const [a, ids] of index) {
      if (ids.length > 1 || a.length < 3 || a[0] !== k[0] || Math.abs(a.length - k.length) > 2) continue;
      const d = distance(k, a);
      if (d > (k.length >= 6 ? 2 : 1)) continue;
      const id = ids[0];
      scores.set(id, Math.min(scores.get(id) ?? 9, d));
    }
    const min = Math.min(...scores.values());
    return [...scores]
      .filter((p) => p[1] === min)
      .map((p) => p[0])
      .slice(0, 4);
  }
  function numeric(n) {
    if (!n) return { whole: true };
    let m = n.match(/^(\d{1,4})\s+(\d{1,4})([a-d]?)(-.*)?$/);
    if (m) n = m[1] + ':' + m[2] + m[3] + (m[4] || '');
    m = n.match(/^(\d{1,4})(?::(\d{1,4})([a-d]?))?(?:-(\d{1,4})(?:\:(\d{1,4}))?([a-d]?))?$/);
    if (!m) return null;
    let [all, c, v, a, end, endV, b] = m;
    if (!v && end && (endV || b)) return null;
    return {
      c: +c,
      v: v ? +v : null,
      a: a || '',
      z: end ? (v && !endV ? +c : +end) : +c,
      w: v ? (end ? +(endV || end) : +v) : null,
      b: end ? b || '' : a || '',
      range: !!end
    };
  }
  function labelOf(x) {
    if (x.whole) return '';
    const one = x.c + (x.v !== null ? ':' + x.v + x.a : '');
    return String(one) + (x.range ? '–' + (x.v === null ? x.z : (x.z === x.c ? '' : x.z + ':') + x.w + x.b) : '');
  }
  function fits(id, x, s) {
    const lim = allowed(s, id);
    return (
      !!lim &&
      (x.whole ||
        (x.c > 0 &&
          x.z > 0 &&
          x.z <= lim.length &&
          x.c <= lim.length &&
          (x.v === null || (x.v > 0 && x.w > 0 && x.v <= lim[x.c - 1] && x.w <= lim[x.z - 1]))))
    );
  }
  function checked(id, x, s) {
    const bk = catalog.get(id),
      lim = allowed(s, id),
      part = labelOf(x),
      tag = bk.abbr + (part ? ' ' + part : '');
    if (!x.whole) {
      if (!x.c || !x.z || x.v === 0 || x.w === 0) return issue(msg.zero, [], 'bad');
      if (x.z < x.c || (x.c === x.z && x.v !== null && (x.v > x.w || (x.v === x.w && x.a && x.b && x.a > x.b)))) {
        const rev = { ...x, c: x.z, v: x.w, a: x.b, z: x.c, w: x.v, b: x.a };
        return issue(
          msg.reversed,
          fits(id, rev, s) ? [option(bk.abbr + ' ' + labelOf(rev), () => checked(id, rev, s))] : [],
          'bad'
        );
      }
    }
    if (!fits(id, x, s)) {
      const candidates = schemes.filter((other) => other !== s && fits(id, x, other));
      let problem = '';
      if (!lim) problem = msg.noBook;
      else if (x.z > lim.length) problem = msg.lastChapter + lim.length + '.';
      else {
        const c = x.v > lim[x.c - 1] ? x.c : x.z;
        problem = msg.chapter + c + msg.lastVerse + lim[c - 1] + '.';
      }
      const actions = candidates.map((k) => option(verNames[k], () => checked(id, x, k)));
      if (candidates.length) problem += msg.whichSystem;
      else problem += msg.checkEdition;
      return issue(tag + ' (' + verNames[s] + '). ' + problem, actions, actions.length ? 'version' : 'bad');
    }
    let note = '';
    if (!x.whole && x.v !== null) {
      const missing = holes[s]?.[tableId(s, id)] || [];
      const hidden = missing.some((p) => {
        const [cc, vv] = p.split(':').map(Number);
        return cc >= x.c && cc <= x.z && (cc !== x.c || vv >= x.v) && (cc !== x.z || vv <= x.w);
      });
      if (hidden) note = msg.missing;
      const variants = {
        MAT: ['17:21', '18:11', '23:14'],
        MRK: ['7:16', '9:44', '9:46', '11:26', '15:28', '16:9'],
        LUK: ['17:36', '23:17'],
        JHN: ['5:4', '7:53', '8:1'],
        ACT: ['8:37', '15:34', '24:7', '28:29'],
        ROM: ['16:24'],
        ['1JN']: ['5:7']
      };
      if (!note && variants[id]?.includes(x.c + ':' + x.v)) note = msg.variants;
      if (x.a || x.b) note += (note ? ' ' : '') + msg.part;
    }
    const span = x.whole ? lim.length : x.z - x.c + 1;
    const detail = x.whole ? bk.name + msg.whole : bk.name;
    return {
      ok: true,
      id,
      x,
      s,
      tag,
      detail,
      note,
      span,
      big: x.whole || span >= 5,
      ctx: { id, s, chapter: x.whole ? null : x.z, verse: !x.whole && x.v !== null }
    };
  }
  function byNumber(id, n, s) {
    const b = catalog.get(id),
      limits = allowed(s, id) || schemes.map((k) => allowed(k, id)).find(Boolean);
    if (!limits) return issue(msg.unavailable, [], 'bad');
    let m = n.match(/^(\d+)\.(\d+)([a-d]?(?:-\d+[a-d]?)?)$/);
    if (m) {
      const q = m[1] + ':' + m[2] + m[3];
      return issue(msg.dot, [option(b.abbr + ' ' + q, () => byNumber(id, q, s))]);
    }
    m = n.match(/^(\d+),\s*(\d+)([a-d]?(?:-\d+[a-d]?)?)$/);
    if (m) {
      const left = m[1],
        right = m[2] + m[3],
        asVerse = left + ':' + right,
        choices = [option(b.abbr + ' ' + asVerse + msg.single, () => byNumber(id, asVerse, s))];
      const a = numeric(left),
        z = numeric(right);
      if (a && z && fits(id, a, s) && fits(id, z, s) && !z.v && z.z >= z.c && limits.length > 1) {
        choices.push(
          option(b.abbr + ' ' + left + msg.and + right + msg.separate, () =>
            combine(checked(id, a, s), checked(id, z, s), false)
          )
        );
      }
      return issue(msg.comma, choices);
    }
    if (n.endsWith('-') || n.endsWith(':'))
      return issue(n.endsWith('-') ? msg.missingEnd : msg.missingVerse, [], 'bad');
    if (/(?:ss|ff|seur|seuraavat)\.?$/.test(n)) return issue(msg.following, [], 'bad');
    if (limits.length === 1 && /^\d+[a-d]?(?:-\d+[a-d]?)?$/.test(n)) {
      if (n === '1')
        return issue(msg.oneChapter, [
          option(msg.firstVerse, () => byNumber(id, '1:1', s)),
          option(msg.wholeBook, () => checked(id, { whole: true }, s))
        ]);
      n = '1:' + n;
    }
    const x = numeric(n);
    if (!x) return issue(msg.badNumbers + b.abbr + ' 1:1–3.', [], 'bad');
    return checked(id, x, s);
  }
  function combine(a, b, interval) {
    if (!a.ok || !b.ok) return issue(msg.checkEnds, [], 'bad');
    if (!interval)
      return {
        ok: true,
        s: a.s,
        tag: a.tag + msg.and + b.tag,
        detail: a.id === b.id ? a.detail : msg.pair,
        pair: true,
        big: a.big || b.big,
        ctx: b.ctx,
        span: a.span + b.span,
        note: [a.note, b.note].filter(Boolean).join(' '),
        members: [a, b]
      };
    const from = baseKeys.indexOf(a.id),
      to = baseKeys.indexOf(b.id);
    const names = baseKeys.slice(from, to + 1).map((k) => catalog.get(k).abbr);
    if (!a.x.whole) names[0] = fi ? a.tag + msg.from : msg.from + a.tag;
    if (!b.x.whole) names[names.length - 1] = fi ? b.tag + msg.to : msg.to + b.tag;
    return {
      ok: true,
      s: a.s,
      tag: a.tag + ' – ' + b.tag,
      detail: names.length + msg.inclusive,
      series: names.join(', '),
      big: true,
      span: 0,
      ctx: b.ctx
    };
  }
  function across(left, right, s) {
    const a = byNumber(left.ids[0], left.n, s),
      b = byNumber(right.ids[0], right.n, s);
    if (!a.ok || !b.ok) return issue(msg.badRange, [], 'bad');
    if (
      a.id === b.id &&
      !a.x.whole &&
      !b.x.whole &&
      !a.x.range &&
      !b.x.range &&
      (a.x.v === null) === (b.x.v === null)
    ) {
      return checked(a.id, { ...a.x, z: b.x.c, w: b.x.v, b: b.x.a, range: true }, s);
    }
    const from = baseKeys.indexOf(a.id),
      to = baseKeys.indexOf(b.id);
    const choices = [];
    let message = msg.range;
    const fiOrder = s === 'kr92' || s === 'kr38' || s === 'eng';
    if (from >= 0 && to >= 0 && from !== to && fiOrder && !a.x.range && !b.x.range) {
      const [first, last] = from < to ? [a, b] : [b, a];
      if (from > to) message = msg.reversedBooks;
      choices.push(
        option(
          msg.allBetween + first.tag + ' – ' + last.tag + ' (' + (Math.abs(to - from) + 1) + msg.bookCount,
          () => combine(first, last, true)
        )
      );
    } else message = msg.uncertainOrder;
    choices.push(option(msg.only + a.tag + msg.and + b.tag + msg.individually, () => combine(a, b, false)));
    return issue(message, choices);
  }
  function analyze(raw, ctx, sep, s) {
    if (raw.length > 200) return issue(msg.unknown, [], 'unknown');
    let t = clean(raw);
    if (!t) return issue(msg.empty, [], 'bad');
    const options = t
      .replace(/^(?:oliko se|oliko|kumpi)\s+/, '')
      .replace(/\?$/, '')
      .split(/\s+(?:vai|or)\s+/);
    if (options.length === 2) {
      const [a, b] = options.map((q) => analyze(q, null, '', s));
      if (a.ok && b.ok && a.id && b.id) {
        const choices = [a, b].map((r) => option(r.tag + (a.s === b.s ? '' : ' · ' + verNames[r.s]), () => r));
        if (a.s === b.s) choices.push(option(msg.both, () => combine(a, b, false)));
        return issue(msg.either, choices);
      }
    }
    const prefix = t.match(
      /^(?:\(|\[)?(kr\s*(?:1992|92|1933\/38|33\/38|38|33|1938|1933)|fb\s*(?:92|1992|38)|eng|english|lxx|septuaginta?|vulgat[ae]|vul|rso)(?:\)|\])?:?\s+/
    );
    if (prefix) t = t.slice(prefix[0].length).trim();
    const suffix = t.match(
      /\s*(?:\(|\[|\s)(kr\s*(?:1992|92|1933\/38|33\/38|38|33|1938|1933)|fb\s*(?:92|1992|38)|eng|english|lxx|septuaginta?|vulgat[ae]|vul|rso)(?:\)|\])?$/
    );
    if (suffix) t = t.slice(0, suffix.index).trim();
    const mark = prefix || suffix,
      version = (m) => otherVersion[key(m[1]).replace('/', '')];
    if (prefix && suffix && version(prefix) !== version(suffix))
      return issue(
        msg.conflictingSystems,
        [prefix, suffix].map((m) => option(verNames[version(m)], () => analyze(t, null, '', version(m))))
      );
    if (mark) s = version(mark) || s;
    const explicit = norm(raw).replace(/\s*-\s*/g, '-');
    const verseUnit = explicit.match(
      /^(?:(?:jae|jakeet|verse|verses|j\.?)\s*(\d+[a-d]?(?:-\d+[a-d]?)?)|(\d+[a-d]?(?:-\d+[a-d]?)?)\.?\s+(?:jae|jakeet|verse|verses))\.?$/
    );
    const chapterUnit = explicit.match(
      /^(?:(?:luku|luvut|chapter|chapters)\s*(\d+(?:-\d+)?)|(\d+(?:-\d+)?)\.?\s+(?:luku|luvut|chapter|chapters))\.?$/
    );
    if (verseUnit || chapterUnit) {
      if (!ctx) return issue(msg.addBook, [], 'bad');
      if (chapterUnit) {
        const number = numeric(chapterUnit[1] || chapterUnit[2]);
        return number ? checked(ctx.id, number, ctx.s) : issue(msg.checkChapter, [], 'bad');
      }
      if (!ctx.chapter) return issue(msg.whichChapter, [], 'bad');
      return byNumber(ctx.id, ctx.chapter + ':' + (verseUnit[1] || verseUnit[2]), ctx.s);
    }
    const books = t.match(/^([1-5])\.?-([1-5])\.?\s*([\p{L}. ]+)$/u);
    if (books && books[1] !== books[2]) {
      const [a, b] = [books[1], books[2]].map((n) => splitBook(n + ' ' + books[3]));
      if (a?.ids.length === 1 && b?.ids.length === 1) return across(a, b, s);
    }
    if (
      /^(?:(?:koko|the|whole|the whole) )?(?:raamattu|vanha testamentti|vt|uusi testamentti|ut|bible|old testament|ot|new testament|nt)$/.test(
        t
      ) &&
      ['kr92', 'kr38', 'eng'].includes(s)
    ) {
      const from = /(?:^| )(?:uusi testamentti|ut|new testament|nt)$/.test(t) ? 'MAT' : 'GEN';
      const to = /(?:^| )(?:vanha testamentti|vt|old testament|ot)$/.test(t) ? 'MAL' : 'REV';
      const r = combine(checked(from, { whole: true }, s), checked(to, { whole: true }, s), true);
      return issue(msg.collection, [option(r.tag + ' (' + r.detail.split(' · ')[0] + ')', () => r)]);
    }
    if (
      /^(?:(?:jae|jakeet|luku|luvut|verse|chapter)\s+)\d/.test(t) ||
      (!ctx && /^\d{1,3}[:.]\d{1,3}(?:-\d{1,3})?$/.test(t))
    )
      return issue(msg.whichBook, [], 'bad');
    const ps = t.match(/^(?:ps\.?|psalmi|psalms?)\s*(\d+)\s*\((\d+)\)(:\d+(?:-\d+)?)?$/);
    if (ps) {
      const a = ps[1] + (ps[3] || ''),
        b = ps[2] + (ps[3] || '');
      return issue(msg.psalms, [
        option(msg.psalm + a + msg.psFirst, () => byNumber('PSA', a, fi ? 'kr92' : 'eng')),
        option(msg.psalm + b + msg.psGreek, () => byNumber('PSA', b, 'lxx'))
      ]);
    }
    const dash = t.indexOf('-');
    if (dash > 0) {
      const l = splitBook(t.slice(0, dash)),
        r = splitBook(t.slice(dash + 1));
      if (l?.ids.length === 1 && r?.ids.length === 1) return across(l, r, s);
    }
    const p = splitBook(t);
    if (!p && ctx && /^\d[\d\s:,a-d.-]*$/.test(t)) {
      const inherited = !mark ? ctx.s : s;
      if (!t.includes(':') && ctx.verse && ctx.chapter && sep !== ';' && sep !== 'line' && !t.includes(' ')) {
        return byNumber(ctx.id, ctx.chapter + ':' + t, inherited);
      }
      if (!t.includes(':') && ctx.verse && ctx.chapter && /^\d+(?:-\d+)?$/.test(t)) {
        const a = ctx.chapter + ':' + t;
        return issue(msg.verseOrChapter, [
          option(catalog.get(ctx.id).abbr + ' ' + a, () => byNumber(ctx.id, a, inherited)),
          option(catalog.get(ctx.id).abbr + ' ' + t + (t.includes('-') ? msg.chapters : msg.one), () =>
            byNumber(ctx.id, t, inherited)
          )
        ]);
      }
      return byNumber(ctx.id, t, inherited);
    }
    if (p) {
      const { k, n } = p;
      let ids = p.ids;
      if (!n && ['johannes', 'john'].includes(k)) ids = ['JHN', '1JN', '2JN', '3JN', 'REV'];
      if (!n && k === 'jos')
        return issue(msg.joshua, [
          option(msg.yesJoshua, () => byNumber('JOS', '', s)),
          option(msg.ifWord, () => ({ mode: 'memory' }))
        ]);
      if (ids.length > 1) {
        const choices = ids.map((id) =>
          option(catalog.get(id).name + (n ? ' ' + n : ''), () => byNumber(id, n, s))
        );
        if (!n && ['johannes', 'john', 'mooses', 'pietari', 'peter', 'timoteus', 'timothy', 'samuel'].includes(k))
          choices.push(option(msg.person, () => ({ mode: 'topic' })));
        return issue(msg.chooseBook, choices);
      }
      if (ids.length === 1) return byNumber(ids[0], n, s);
      if ((!n && k.length >= 5) || (n && /^\d[\d:,. \-a-d]*$/.test(n))) {
        const close = suggest(k);
        if (close.length)
          return issue(
            msg.confirmBook,
            close.map((id) => option(catalog.get(id).name + (n ? ' ' + n : ''), () => byNumber(id, n, s)))
          );
      }
    }
    return issue(msg.unknown, [], 'unknown');
  }
  function partition(text, scheme = fi ? 'kr92' : 'eng') {
    const chunks = [];
    text = text.replace(
      /(\d+)\.?\s+(?:luku|luvun)\s*(?:,|\bja\b)\s*(\d+[a-d]?(?:\s*[-–—]\s*\d+[a-d]?)?)\.?\s+(?:jae|jakeet)\b/gi,
      '$1:$2'
    );
    function append(raw, sep) {
      if (!raw.trim()) return;
      const whole = raw.trim(),
        t = clean(whole);
      const p = splitBook(t);
      if (
        p?.ids.length === 1 &&
        p.n &&
        p.n.includes(' ') &&
        whole.length < 200 &&
        !/\s(?:vai|or)\s/i.test(t) &&
        !/(kr\s*[\d/]+|fb\s*\d+|eng|english|lxx|septuaginta?|vulgat[ae]|vul|rso)\s*(?:\)|\])?$/i.test(t)
      ) {
        const prefix = whole.match(
          /^(.+?\d{1,4}\s*:\s*\d{1,4}[a-d]?(?:\s*[-–—]\s*(?:\d{1,4}:)?\d{1,4}[a-d]?)?)\s+([\p{L}].*)$/iu
        );
        if (prefix && analyze(prefix[1], null, sep, scheme).ok && !/^(jae|luku|ss\.?|seur\.?)$/i.test(prefix[2])) {
          chunks.push({ raw: prefix[1], sep }, { raw: prefix[2], sep: 'extra' });
          return;
        }
      }
      chunks.push({ raw: whole, sep });
    }
    let previous = '';
    const pages = text.split(/([;\u000d\u000a]+|\s+(?:ja|sekä|and|&)\s+)/iu);
    for (let i = 0; i < pages.length; i += 2) {
      let page = pages[i],
        next = pages[i + 1] || '';
      if (
        (/^bel$/i.test(page.trim()) && /^(?:lohikäärme|the dragon)/i.test(pages[i + 2] || '')) ||
        (/(?:asarjan rukous|prayer of azariah)$/i.test(page.trim()) &&
          /^(?:kolmen nuorukaisen|song of the three)/i.test(pages[i + 2] || '')) ||
        (/luku\s*$/i.test(page) && /^(jae|jakeet)\s/i.test(pages[i + 2] || ''))
      ) {
        page += next + pages[i + 2];
        i += 2;
        next = pages[i + 1] || '';
      }
      let acc = '',
        commaVerse = false;
      const ps = page.split(',');
      for (let j = 0; j < ps.length; j++) {
        const piece = ps[j].trim();
        if (j === 0) {
          acc = piece;
          continue;
        }
        if (/^(?:luku|chapter)\s+\d/i.test(piece) && splitBook(clean(acc))?.ids.length) {
          acc += ' ' + piece;
          continue;
        }
        if (/^(?:jae|jakeet|verses?)\s+\d/i.test(piece) && /(?:luku|(?:luku|chapter)\s+\d+|\d+)$/i.test(acc)) {
          acc += ' ' + piece;
          continue;
        }
        if (!piece || !acc) {
          acc += ',' + piece;
          continue;
        }
        const p = splitBook(clean(acc));
        if (p && /^\d+$/.test(p.n) && /^\d+[a-d]?(?:\s*[-–—]\s*\d+[a-d]?)?$/i.test(piece) && !commaVerse) {
          acc += ',' + piece;
          commaVerse = true;
          continue;
        }
        if (/:\s*\d/.test(acc)) commaVerse = true;
        append(acc, previous);
        previous = ',';
        acc = piece;
      }
      append(acc, previous);
      previous = next.includes(';') ? ';' : next.includes(nl) ? 'line' : 'and';
    }
    let base = scheme;
    const first = norm(chunks[0]?.raw || '').match(
      /^(?:\(|\[)?(kr\s*(?:1992|92|1933\/38|33\/38|38|33|1938|1933)|fb\s*(?:92|1992|38)|eng|english|lxx|septuaginta?|vulgat[ae]|vul|rso)(?:\)|\])?:?\s+/
    );
    if (first) base = otherVersion[key(first[1]).replace('/', '')] || base;
    const trailing = (v) =>
      norm(v).match(
        /(?:\(|\[|\s)(kr\s*(?:1992|92|1933\/38|33\/38|38|33|1938|1933)|fb\s*(?:92|1992|38)|eng|english|lxx|septuaginta?|vulgat[ae]|vul|rso)(?:\)|\])?$/
      );
    for (let i = 0; i < chunks.length; i++) {
      chunks[i].base = base;
      const end = trailing(chunks[i].raw);
      if (i && end && !first) {
        const override = otherVersion[key(end[1]).replace('/', '')];
        let j = i;
        while (
          j > 0 &&
          chunks[j].sep === ',' &&
          /^\d+(?:\s|[:.–—-]|$)/.test(norm(chunks[j].raw)) &&
          !splitBook(clean(chunks[j].raw)) &&
          !trailing(chunks[j - 1].raw)
        ) {
          j--;
          chunks[j].base = override || base;
        }
      }
    }
    return chunks;
  }

  return { catalog, verNames, analyze, partition };
}

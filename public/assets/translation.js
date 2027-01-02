// SPDX-License-Identifier: MPL-2.0
import {
  languages as languageNames,
  translationTools,
  practice,
  translationPages,
  toolLinks,
  languageKey,
  finnishSide
} from './translation-text.js';
const lang = document.documentElement.lang,
  isFinnish = lang === 'fi';
const local = (fi, en) => (isFinnish ? fi : en);
const languages = languageNames[lang],
  routes = toolLinks[lang];
const { makePrompt, composeMessage, finnishText, memoRules } = translationTools(lang);
const { verse } = practice,
  { clean, draft } = practice[lang];
const $ = (id) => document.getElementById(id);

const genreNames = ['general', 'theology', 'history', 'literature', 'science', 'technical', 'other'];
const options = genreNames.concat(['voice', 'terms', 'long']);

const byId = (id) => $(id).value.trim();
const val = (id) => (byId(id) === 'other' ? byId(id + 'Other') : byId(id));
const show = (id, yes = true) => ($(id).hidden = !yes);
let lastCopyButton = null;
function setLang(id) {
  const input = $(id + 'Other'),
    other = byId(id) === 'other';
  input.hidden = !other;
  input.disabled = !other;
  input.required = other;
}
for (const id of ['src', 'dst']) {
  if (id === 'src') $(id).add(new Option(local('Pyydä tunnistamaan', 'Ask the assistant to identify it'), 'auto'));
  languages.forEach((lang) => $(id).add(new Option(lang[0].toUpperCase() + lang.slice(1), lang)));
  $(id).add(new Option(local('Muu kieli…', 'Other language…'), 'other'));
  $(id).addEventListener('change', () => setLang(id));
  setLang(id);
}
function el(tag, content = '', style = '') {
  const e = document.createElement(tag);
  e.className = style;
  e.textContent = content;
  return e;
}
function list(id, strings) {
  $(id).replaceChildren(...strings.map((s) => el('li', s)));
}

function fail(id, message) {
  $('error').textContent = message;
  show('error');
  $(id).focus();
}
function selectBox(box) {
  box.focus();
  box.select();
  box.setSelectionRange(0, box.value.length);
}
async function copyText(text, button, status, success, box = null) {
  status.textContent = '';
  show('fallback', false);
  if (!text.trim()) {
    status.textContent = local(
      'Ohje on tyhjä. Kirjoita teksti tai palaa valintoihin.',
      'The prompt is empty. Type some text or go back to your choices.'
    );
    return false;
  }
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch (error) {
    if (!box) {
      lastCopyButton = button;
      show('fallback');
      $('fallbackText').value = text;
      box = $('fallbackText');
    }
    if (box === $('prompt')) $('editor').open = true;
  }
  if (ok) status.textContent = success;
  else {
    selectBox(box);
    status.textContent = local(
      'Teksti on valittu. Käytä laitteesi Kopioi-toimintoa.',
      'Text selected. Use your device’s Copy command.'
    );
  }
  return ok;
}
function copyCard(parent, msg, label) {
  const div = el('div', '', 'question'),
    p = el('p', msg),
    button = el('button', label, 'link'),
    status = el('span', '', 'inline-status');
  status.setAttribute('role', 'status');
  button.type = 'button';
  button.setAttribute('aria-label', label + ' – ' + msg.split('.')[0]);
  button.addEventListener('click', () =>
    copyText(
      msg,
      button,
      status,
      local(
        'Kopioitu. Liitä teksti tekoälyn kanssa käymääsi keskusteluun.',
        'Copied. Paste the text into your AI chat.'
      )
    )
  );
  div.append(p, button, status);
  $(parent).append(div);
}

const levelTitles = {
  basic: local('Lyhyt', 'Brief'),
  focus: local('Tarkennettu', 'Focused'),
  all: local('Yksityiskohtainen', 'Detailed')
};
const levels = [...document.querySelectorAll('#levels input[name="level"]')];
const level = () => levels.find((input) => input.checked).value;

let greetingsSwapped = false;
$('fiSwap').addEventListener('click', () => {
  greetingsSwapped = !greetingsSwapped;
  $('fiGreeting').textContent = greetingsSwapped ? 'nne' : 'mme';
  $('fiParish').textContent = greetingsSwapped ? 'mme' : 'nne';
  $('fiWhose').textContent = greetingsSwapped ? local('Teidän.', 'Yours.') : local('Meidän.', 'Ours.');
  $('fiWhom').textContent = greetingsSwapped
    ? local('Meidän seurakunnallemme.', 'To our congregation.')
    : local('Teidän seurakunnallenne.', 'To your congregation.');
  $('fiSwapText').textContent = greetingsSwapped
    ? local('Vaihda takaisin', 'Swap back')
    : local('Vaihda omistusliitteet', 'Swap the possessive suffixes');
});
function showSuomi() {
  const { source, target } = settings();
  const side = finnishSide(source, target);
  show('fiPanel', !!side);
  if (!side) {
    $('fiPanel').open = false;
    $('fiPreview').textContent = '';
    return;
  }
  const explanation =
    side === 'maybe'
      ? local(
          'Kun jätät alkukielen tunnistamisen tekoälylle, sitä pyydetään käyttämään suomen lisäohjetta vain, jos alkuteksti on suomea.',
          'When you leave the source language for the assistant to identify, the prompt asks it to apply the extra instructions only if the original is in Finnish.'
        )
      : side === 'to'
        ? local(
            'Kun käännöskieli on suomi, tekoälyä pyydetään tarkistamaan, välittävätkö suomen sanamuodot alkuperäisen ajatuksen.',
            'When the target language is Finnish, the prompt asks the assistant to check that the Finnish word forms convey the original meaning.'
          )
        : local(
            'Kun alkuteksti on suomea, tekoälyä pyydetään selvittämään, mitä päätteet kertovat ja miten sama asia ilmaistaan käännöksessä.',
            'When the original is in Finnish, the prompt asks the assistant to identify what the endings tell us and how the translation conveys the same information.'
          );
  $('fiRule').textContent =
    explanation + local(' Ohje tulee mukaan automaattisesti.', ' These instructions are included automatically.');
  const exampleSettings = { source, target, check: ctx.check, grammar: $('grammar').checked };
  $('fiPreview').textContent = finnishText(exampleSettings);
}
function drawDemo(s) {
  const { check, corrected, grammar, level: selected } = s;
  const detailed = selected !== 'basic',
    full = selected === 'all';
  const wrong = check && !corrected;
  const numbered = s.notes;
  show('annotated', numbered);
  show('demoCheck', check);
  show('demoTranslation', !check);
  show('demoWrong', wrong);
  $('demoCaption').textContent =
    (check
      ? wrong
        ? local('Harjoitussuomennos', 'Practice translation')
        : local('Korjattu suomennos', 'Corrected translation')
      : local('Kääntäminen', 'Translate a text')) +
    ' · ' +
    levelTitles[selected] +
    local(' vastaus', ' answer');
  $('demoCheckTitle').textContent = corrected
    ? local('En havainnut korjattavaa.', 'I found nothing to correct.')
    : local('Kaksi kohtaa vaatii korjauksen.', 'Two passages need correction.');
  show('demoReason', wrong && !detailed);
  show('demoRefs', detailed);
  $('refTitle').textContent = full
    ? local('Kaikki henkilöviittaukset', 'All references to people')
    : local('Tärkeimmät henkilöviittaukset', 'Key references to people');
  const references = [
    [
      'ἑωράκαμεν',
      local('Olemme nähneet', 'We have seen'),
      local(
        'Kirjoittaja lukee itsensä niiden joukkoon, jotka näkivät elämän. Ryhmän muut jäsenet jäävät avoimiksi.',
        'The writer belongs to the group who saw life. Who else was in that group is left open.'
      )
    ],
    [
      'ἑωράκαμεν',
      local('sen', 'it'),
      local(
        'Näkemisen kohteena on elämä. Kreikassa ei ole tässä erillistä pronominia.',
        'What they saw was life. The Greek has no separate pronoun here.'
      )
    ],
    [
      'μαρτυροῦμεν',
      local('todistamme', 'we testify'),
      local('Samat ihmiset todistavat.', 'The same people testify.')
    ],
    [
      'μαρτυροῦμεν',
      local('siitä', 'to it'),
      local(
        'Todistus koskee elämää. Asiayhteys ilmaisee saman kreikassa.',
        'They testify to the life they saw. In Greek the context supplies this information.'
      )
    ],
    [
      'ἀπαγγέλλομεν',
      local('julistamme', 'we proclaim'),
      local(
        'Viestin välittävät ne, jotka näkivät ja todistavat.',
        'Those who saw and testify also pass on the message.'
      )
    ],
    [
      'ὑμῖν',
      wrong ? local('meille', 'to us') : local('teille', 'to you'),
      (wrong ? local('Korjaa muotoon ”teille”. ', 'Change this to “to you”. ') : '') +
        local(
          'Julistus on osoitettu niille, joita kirjoittaja puhuttelee.',
          'The proclamation is addressed to the people the writer is speaking to.'
        ),
      true
    ],
    [
      'ἥτις',
      local('joka', 'that'),
      local(
        'Viittaa ikuiseen elämään. Sama elämä oli Isän luona ja tuli ilmi.',
        'This refers to eternal life. The same life was with the Father and was revealed.'
      )
    ],
    [
      'πρὸς τὸν πατέρα',
      local('Isän luona', 'with the Father'),
      local(
        'Isään viitataan nimityksellä. Hän on se, jonka luona elämä oli.',
        'The title identifies the Father as the one with whom life was.'
      )
    ],
    [
      'ἡμῖν',
      wrong ? local('teille', 'to you') : local('meille', 'to us'),
      (wrong ? local('Korjaa muotoon ”meille”. ', 'Change this to “to us”. ') : '') +
        local(
          'Elämä tuli ilmi niille, jotka nyt todistavat siitä.',
          'Life was revealed to those who now testify to it.'
        ),
      true
    ]
  ].filter((r) => full || (detailed && r[3]));
  const dl = $('demoList'),
    line = $('markedText');
  dl.replaceChildren();
  line.replaceChildren();
  let rest = clean;
  references.forEach(([original, word, why, recipient], i) => {
    const marker = '[' + (i + 1) + ']';
    const row = el('div'),
      dt = el('dt'),
      g = el('span', original);
    g.lang = 'grc';
    if (numbered) dt.append(marker + ' ');
    dt.append(g);
    if (wrong && recipient)
      dt.append(el('small', local('Harjoituksessa ”', 'In the exercise, “') + word + local('”', '”'), 'badWord'));
    else dt.append(' · ', word);
    row.append(dt, el('dd', why));
    dl.append(row);
    if (numbered) {
      const end = rest.indexOf(word) + word.length;
      line.append(rest.slice(0, end), el('sup', marker));
      rest = rest.slice(end);
    }
  });
  if (numbered) line.append(rest);
  show('demoStructure', grammar);
  const words = $('wordList');
  words.replaceChildren();
  if (grammar) {
    $('structureIntro').textContent = wrong
      ? local('Tässä näkyvät korjausehdotuksen sanamuodot.', 'Here are the corrected forms. English often uses a separate word to express what Greek conveys in an ending.')
      : local(
          'Näin tekijät ja vastaanottajat näkyvät suomennoksessa.',
          'See how English words and Greek endings identify speakers and recipients.'
        );
    const parts = isFinnish
      ? [
          [
            'Olemme',
            'ole‑mme',
            'Apuverbin pääte ‑mme kertoo näkijöistä. Kreikassa sama tieto on verbissä ἑωράκαμεν.',
            true
          ],
          [
            'sen',
            'se‑n',
            'Sana viittaa nähtyyn elämään. Kreikassa kohde selviää asiayhteydestä.',
            true
          ],
          [
            'todistamme',
            'todista‑mme',
            'Pääte ‑mme kertoo, että me todistamme. Kreikassa tämän ilmaisee μαρτυροῦμεν.',
            true
          ],
          [
            'siitä',
            'sii‑tä',
            'Tämä on se-sanan poikkeuksellinen elatiivimuoto. Kreikassa todistamisen kohde päätellään asiayhteydestä.',
            true
          ],
          [
            'julistamme',
            'julista‑mme',
            'Pääte ‑mme kertoo, että me julistamme. Kreikan verbissä ἀπαγγέλλομεν on sama tieto.'
          ],
          [
            'teille',
            'tei‑lle',
            'Vartalo tei‑ viittaa puhuteltaviin. Pääte ‑lle ilmaisee tässä julistuksen vastaanottajat. Kreikaksi ὑμῖν.'
          ],
          [
            'Isän',
            'Isä‑n',
            'Genetiivin pääte ‑n liittyy tässä sanaan ”luona”. Kreikassa vastaava ilmaus on πρὸς τὸν πατέρα.',
            true
          ],
          [
            'meille',
            'mei‑lle',
            'Vartalo mei‑ viittaa puhujiin. Pääte ‑lle ilmaisee tässä, kenelle elämä tuli ilmi. Kreikaksi ἡμῖν.'
          ]
        ]
      : [
          [
            'We have seen',
            'we + have + seen',
            'The pronoun “we” identifies the witnesses. The Greek verb ἑωράκαμεν already indicates the first person plural.',
            true
          ],
          ['it', 'it', 'The pronoun refers to life. In Greek the context supplies the object of the verb.', true],
          [
            'we testify',
            'we + testify',
            'The subject “we” is explicit in English. Greek expresses it in the verb μαρτυροῦμεν.',
            true
          ],
          ['to it', 'to + it', 'The testimony concerns life. The Greek leaves this to the context.', true],
          [
            'we proclaim',
            'we + proclaim · ἀπαγγέλλ‑ομεν',
            'The pronoun “we” identifies the speakers. The ending ‑ομεν in ἀπαγγέλλομεν gives the same information.'
          ],
          [
            'to you',
            'to + you',
            'The preposition marks the recipient of the proclamation. Greek ὑμῖν addresses more than one person.'
          ],
          [
            'with the Father',
            'with + the + Father',
            'The phrase corresponds to πρὸς τὸν πατέρα and identifies whom life was with.',
            true
          ],
          [
            'to us',
            'to + us',
            'The pronoun includes the speakers among those to whom life was revealed. Greek uses ἡμῖν.'
          ]
        ];
    for (const [word, split, why, extra] of parts) {
      if (extra && !full) continue;
      const row = el('div'),
        dt = el('dt', word);
      dt.append(el('span', split, 'parts'));
      row.append(dt, el('dd', why));
      words.append(row);
    }
  }
}
function afterResponse(s) {
  const { check, long, example } = s;
  $('reviewTitle').textContent = check
    ? local('Näin arvioit korjausehdotusta', 'How to assess a suggested correction')
    : local('Näin arvioit raakakäännöstä', 'How to assess a draft translation');
  const steps = check
    ? [
        local(
          'Lue ensin tulos. Jos tekoäly ehdottaa korjausta, etsi kohta molemmista teksteistä ja tarkista lainaukset.',
          'Read the finding first. For each proposed correction, locate the passage in both texts and check the quotations.'
        ),
        local(
          'Vertaa merkitystä ennen muutosta ja sen jälkeen. Erota tarpeellinen korjaus ja toinen mahdollinen sanamuoto.',
          'Compare the meaning before and after the change. Distinguish a necessary correction from another possible wording.'
        ),
        local(
          'Hyväksy vain korjaukset, joiden perusteet ymmärrät. Tarkista myös ne kohdat, joista tekoäly ei sanonut mitään.',
          'Accept only corrections whose reasons you understand. Check the passages the assistant didn’t mention too.'
        )
      ]
    : [
        local(
          'Lue ensin kokonaisuus. Vertaa sitten kutakin kappaletta alkutekstiin. Jäikö jotakin pois tai tuliko tekstiin uusia väitteitä?',
          'Read the whole translation first. Then compare each paragraph with the original. Was anything left out or added?'
        ),
        local(
          'Tarkista etenkin nimet, luvut, kiellot, ehdot ja sanat, jotka kertovat, miten varmana kirjoittaja asiansa esittää.',
          'Check names, numbers, negatives, conditions and words that show how certain the writer is.'
        ),
        local(
          'Käy epäselvät kohdat läpi. Jos et tunne alkukieltä, pyydä tärkeälle tekstille myös kieltä osaavan ihmisen arvio.',
          'Look into unclear passages. If you don’t know the source language, ask someone who does to check any important text too.'
        )
      ];
  steps.splice(
    1,
    0,
    local(
      'Seuraa yhtä puhujaa kerrallaan. Tarkista erityisesti, vaihtuivatko tekijä ja vastaanottaja tai vaihtuiko omistaja pelkän päätteen mukana.',
      'Follow one speaker at a time. Look out for a swap between the person acting and the recipient, or a change in who owns something.'
    )
  );
  if (s.grammar)
    steps.push(
      local(
        'Varmista sanojen rakenne tarvittaessa kieliopista tai kieltä osaavalta ihmiseltä. Sana voi näyttää koottuna oikealta, vaikka se olisi jaettu väärästä kohdasta.',
        'If necessary, check the word structure in a grammar or with someone who knows the language. The parts can fit together even when the analysis is wrong.'
      )
    );
  if (long)
    steps.push(
      local(
        'Tarkista, että jatkomuistiossa ei esitetä ehdotuksia tai epävarmoja tulkintoja sovittuina ratkaisuina. Avaa sitten Pitkä teksti osa kerrallaan.',
        'Check that the handover note distinguishes agreed decisions from suggestions and uncertain interpretations.'
      )
    );
  list('review', steps);
  const questions = check
    ? [
        local(
          'Onko ehdottamasi muutos välttämätön alkuperäisen merkityksen säilyttämiseksi vai pidätkö sitä vain tyylillisesti parempana?',
          'Is your change necessary to preserve the original meaning or do you just prefer it?'
        ),
        local(
          'Osoita alkutekstistä täsmällisesti, mihin perustat korjausehdotuksesi. Selitä, miten merkitys muuttuisi, jos jättäisin kohdan ennalleen.',
          'Show exactly what in the original supports the correction you suggest. Explain how the change affects the meaning.'
        ),
        local(
          'Voisiko alkuperäinen käännös sittenkin olla perusteltavissa? Esitä sen vahvin perustelu ja kerro, riittääkö se tässä asiayhteydessä.',
          'Could the translation as it stands be justified after all? Give the strongest argument for it and say how convincing you find it.'
        )
      ]
    : [
        local(
          'Mikä alkutekstin ilmaus johti tähän käännösratkaisuun? Kerro, mitä se merkitsee tässä asiayhteydessä.',
          'Which expression in the original led you to this choice? What does it mean in this context?'
        ),
        local(
          'Voisiko kohdan kääntää toisinkin? Jos voi, näytä yksi vaihtoehto ja selitä, miten sen merkitys tai sävy eroaa ensimmäisestä.',
          'Could this be translated another way? If so, show one alternative and explain how its meaning or tone differs.'
        ),
        local(
          'Mikä tässä katkelmassa jäi sinulle epävarmimmaksi? Kerro, mitä lisätietoa ratkaisun tarkistaminen vaatisi. Jos erityistä epävarmuutta ei ole, sano se.',
          'What are you least sure of in this passage? What extra information would you need to check your choice?'
        )
      ];
  questions.unshift(
    local(
      'Näytä alkutekstin ja käännöksen avulla, kuka tässä puhuu, kenelle ja kenestä. Mistä sanoista tai päätteistä sen voi päätellä? Kerro myös, mikä jää epäselväksi.',
      'Use the source and translation to show who is speaking, to whom and about whom. Which words or endings tell you this?'
    )
  );
  if (example)
    questions[0] = local(
      'Poimi kreikankielisestä jakeesta ne ilmaukset, joista selviää, kenelle julistetaan ja kenelle elämä tuli ilmi. Näytä kummankin vastine suomennoksessa ja selitä, mihin verbiin se kuuluu.',
      'Who is the proclamation addressed to? To whom was life revealed? Find the Greek expressions that answer these questions. Show the English equivalent of each and explain which verb it goes with.'
    );
  questions.push(
    local(
      'Voiko mainitsemasi henkilöviittaus tarkoittaa jotakuta toista? Jos voi, näytä kummankin tulkinnan vaikutus koko virkkeeseen ja kerro, kumpaa asiayhteys tukee. Jos ei, älä keksi toista tulkintaa.',
      'Could the reference you mentioned mean someone else? If so, show how each reading affects the whole sentence and say which the context supports. If the meaning is clear, avoid inventing alternatives.'
    )
  );
  const fi = finnishSide(s.source, s.target);
  if (fi)
    questions.splice(
      1,
      0,
      (fi === 'maybe'
        ? local('Jos alkuteksti on suomea, poimi', 'If the source text is in Finnish, identify')
        : local('Poimi', 'Identify')) +
        local(
          ' tästä kohdasta henkilöviittausten kannalta ratkaisevat suomen sanat. Mitä kukin sana ilmaisee tässä virkkeessä? Mistä ilmauksesta saman asian voi päätellä toisessa kielessä?',
          ' the Finnish words in this passage that tell us who is meant. What does each word convey in this sentence? Which expression in the other language conveys the same thing?'
        )
    );
  if (s.grammar)
    questions.splice(
      1,
      0,
      local(
        'Mihin perustat sanan jaon näihin osiin? Miten voin tarkistaa sen? Jos et ole varma, kerro mikä jää epäselväksi.',
        'What is your basis for dividing this word into these parts? How can I check it? If you’re unsure, explain what remains unclear.'
      )
    );
  $('questions').replaceChildren();
  questions.forEach((q) => copyCard('questions', q, local('Kopioi kysymys', 'Copy question')));
}
const memoText =
  local(
    'Päivitä jatkomuistio nyt tekemieni päätösten perusteella. Anna pelkkä päivitetty muistio. ',
    'Update the handover note in light of the decisions I just made. Give only the updated note. '
  ) + memoRules();
copyCard('memo', memoText, local('Kopioi muistiopyyntö', 'Copy the request for a note'));
function sizeText() {
  const box = $('prompt');
  if (!box.classList.contains('big')) return;
  box.style.setProperty('--full-height', '1px');
  box.style.setProperty('--full-height', box.scrollHeight + 5 + 'px');
}
function setBig(big) {
  $('prompt').classList.toggle('big', big);
  $('fullText').setAttribute('aria-expanded', String(big));
  $('fullText').textContent = big
    ? local('Pienennä viestikenttä', 'Make the message box smaller')
    : local('Näytä koko viesti', 'Show the whole message');
  sizeText();
}
$('prompt').addEventListener('input', sizeText);
window.addEventListener('resize', sizeText);
$('fullText').addEventListener('click', () => setBig(!$('prompt').classList.contains('big')));

const pages = [
  'home',
  'toolStart',
  'intro',
  'material',
  'textType',
  'languages',
  'length',
  'extras',
  'result',
  'use',
  'reviewPage'
];
const paths = {
  example: ['intro', 'length', 'result', 'use', 'reviewPage'],
  own: ['material', 'textType', 'languages', 'length', 'extras', 'result', 'use', 'reviewPage'],
  quick: ['material', 'result', 'use', 'reviewPage']
};
const names = {
  intro: local('Esimerkki', 'Example'),
  material: local('Tekstit', 'Texts'),
  textType: local('Tekstilaji', 'Text type'),
  extras: local('Lisätoiveet', 'Additional requests'),
  languages: local('Kielet', 'Languages'),
  length: local('Vastaus', 'Answer'),
  result: local('Ohje', 'Prompt'),
  use: local('Käyttö', 'Using the prompt'),
  reviewPage: local('Arviointi', 'Assessment')
};
function fresh(example, check) {
  return { example, check, corrected: false, quick: false, edits: new Map(), omit: false };
}
const work = {
  translation: { example: fresh(true, false), own: fresh(false, false) },
  review: { example: fresh(true, true), own: fresh(false, true) }
};
let active = 'translation',
  route = 'example',
  ctx = work.translation.example,
  page = 'home',
  current = null,
  automatic = '',
  copied = false;
// The last handoff has its own slot. Opening it never replaces the standalone check.
let lastTransfer = null;
let edits = ctx.edits;
const controls = [
  ...options,
  'notes',
  'grammar',
  'customGenre',
  'own',
  'src',
  'dst',
  'srcOther',
  'dstOther',
  'original',
  'translated'
];
function capture() {
  const data = { level: level() };
  for (const id of controls) data[id] = $(id).type === 'checkbox' ? $(id).checked : $(id).value;
  return data;
}
const defaults = capture();
function changeRoute(next, target = work[active][next]) {
  if (ctx === target) return;
  ctx.saved = capture();
  ctx.omit = omitMaterial;
  ctx.copied = copied;
  ctx = target;
  route = next;
  edits = ctx.edits;
  omitMaterial = ctx.omit;
  copied = !!ctx.copied;
  const data = ctx.saved || defaults;
  for (const id of controls) {
    const node = $(id);
    if (node.type === 'checkbox') node.checked = data[id];
    else node.value = data[id];
  }
  levels.find((input) => input.value === data.level).checked = true;
  setLang('src');
  setLang('dst');
  for (const id of ['why', 'whatPeople', 'fiPanel', 'editor', 'keys', 'sample']) $(id).open = false;
  $('prompt').value = '';
  $('fallbackText').value = '';
  $('restore').saved = null;
  current = null;
  automatic = '';
}
function stepsNow() {
  return paths[ctx.quick ? 'quick' : route];
}
function toolName() {
  return active === 'review'
    ? local('Käännöksen tarkistus', 'Check a translation')
    : local('Kääntäminen', 'Translate a text');
}
function showStart() {
  const check = active === 'review';
  show('resumeCheck', check && !!lastTransfer);
  $('toolTitle').textContent = toolName();
  $('toolIntro').textContent = check
    ? local(
        'Tee ohje, jolla pyydät tekoälyä vertaamaan käännöstä alkutekstiin. Jäikö jotakin pois? Vaihtuiko esimerkiksi se, kenelle viesti oli tarkoitettu?',
        'Make a prompt asking an AI assistant to compare a translation with the source text. Was something left out? Did the intended recipient of a message change?'
      )
    : local(
        'Tee ohje, jolla pyydät tekoälyä kääntämään tekstin. Voit pyytää myös vaihtoehtoisia sanamuotoja ja perusteluja käännösratkaisuille.',
        'Make a prompt asking an AI assistant to translate a text. You can also ask for alternative wordings and reasons for translation choices.'
      );
  $('sampleDescription').textContent = check
    ? local(
        'Huomaatko, missä sanat ”meille” ja ”teille” ovat vaihtaneet paikkaa? Kokeile ilman tekoälyä.',
        'Can you spot where “to us” and “to you” have changed places? Try it without AI.'
      )
    : local(
        'Katso, miten yksi kreikankielinen jae voisi kääntyä suomeksi. Et tarvitse kreikan taitoa etkä tekoälyä.',
        'See one way to translate a Greek verse into English. You don’t need to know Greek or use AI.'
      );
  $('ownDescription').textContent = check
    ? local(
        'Tarvitset alkutekstin ja tarkistettavan käännöksen. Voit liittää ne nyt tai myöhemmin.',
        'You’ll need the original and the translation to check. You can add them now or later.'
      )
    : local(
        'Voit liittää käännettävän tekstin heti tai tehdä ensin pelkän ohjeen.',
        'Paste the text now or make the prompt first.'
      );
}
function openAddress() {
  const hash = location.hash;
  oldFields = null;
  returnToResult = false;
  if (hash === routes.translation || hash === routes.review) {
    active = hash === routes.review ? 'review' : 'translation';
    go('toolStart');
  } else go('home');
}
function updateAddress(hash) {
  // Only the two public tool names are part of the address. No user data.
  try {
    if (location.hash !== hash) history.replaceState(null, '', hash);
  } catch (_) {}
}
function transferData(data, s, source, include) {
  const next = { ...defaults };
  for (const id of genreNames) next[id] = !!s[id];
  next.customGenre = s.other ? s.customGenre : '';
  next.long = !!s.long;
  if (s.example) {
    next.src = local('muinaiskreikka', 'Ancient Greek');
    next.dst = local('suomi', 'English');
  } else {
    for (const key of ['src', 'dst', 'srcOther', 'dstOther']) next[key] = data[key];
  }
  next.original = include && source.trim() ? source : '';
  next.translated = '';
  next.own = '';
  next.notes = false;
  return next;
}
function originalForReview() {
  if (!current || current.check) return '';
  if ($('prompt').value === automatic) return current.example ? verse : omitMaterial ? '' : $('original').value;
  const parts = $('prompt').value.split(isFinnish ? /^ALKUTEKSTI[ \t]*\n/m : /^SOURCE TEXT[ \t]*\n/m);
  if (parts.length !== 2) return '';
  return parts[1];
}
function bridgeCopy() {
  const available = !!originalForReview().trim();
  $('carryNotice').textContent =
    available && $('carrySource').checked
      ? local(
          'Seuraavaksi tarvitset vain saamasi käännöksen.',
          'Next, all you need is the translation you received.'
        )
      : local(
          'Liitä seuraavaksi alkuperäinen teksti ja saamasi käännös.',
          'Next, paste the original and the translation you received.'
        );
}
function offerReview() {
  show('bridge', !current.check);
  if (current.check) return;
  const available = !!originalForReview().trim();
  $('bridgeGuide').textContent = local(
    'Kielipari ja valitut tekstilajit säilyvät. Jos valitsit pitkän tekstin käsittelyn osissa, sekin säilyy.',
    'Your language pair and any text types you selected carry over. If you chose to work on a long text in sections, that choice carries over too.'
  ) + (available ? local(' Voit valita, siirtyykö alkuteksti mukaan.', ' You can choose whether to include the original text.') : '');
  show('bridgeNotes', current.notes);
  show('carryRow', available);
  $('carrySource').checked = available && ctx.withText !== false;
  $('carryLabel').textContent = current.example
    ? local('Ota kreikankielinen jae mukaan', 'Include the Greek verse')
    : local('Ota alkuperäinen teksti mukaan', 'Include the original text');
  bridgeCopy();
}
function transferToReview() {
  if (!current || current.check) return;
  const include = $('carrySource').checked;
  ctx.withText = include;
  const data = transferData(capture(), current, originalForReview(), include);
  // Use a separate working copy so an unrelated check in progress cannot be overwritten.
  const dest = fresh(false, true);
  dest.saved = data;
  dest.via = ctx;
  dest.quick = true;
  lastTransfer = dest;
  active = 'review';
  updateAddress(routes.review);
  changeRoute('own', dest);
  go('material');
}
function returnToTranslation() {
  const parent = ctx.via;
  if (!parent) {
    go('toolStart');
    return;
  }
  active = 'translation';
  updateAddress(routes.translation);
  changeRoute(parent.example ? 'example' : 'own', parent);
  prepare();
  go('reviewPage');
}
const bind = (id, fn) => $(id).addEventListener('click', fn);
function settings() {
  const { example, check } = ctx;
  const s = {
    example,
    check,
    corrected: check && example && ctx.corrected,
    source: example ? local('muinaiskreikka', 'Ancient Greek') : val('src'),
    target: example ? local('suomi', 'English') : val('dst'),
    level: level(),
    grammar: $('grammar').checked,
    notes: !check && level() !== 'basic' && $('notes').checked,
    own: byId('own'),
    customGenre: byId('customGenre')
  };
  for (const id of options) s[id] = $(id).checked;
  if (example) {
    for (const id of genreNames) s[id] = id === 'theology';
    s.customGenre = '';
  }
  return s;
}
function readyLanguage() {
  const { source, target } = settings();
  show('error', false);
  if (!source || !target) {
    show('langPanel', false);
    fail(
      !source ? 'srcOther' : 'dstOther',
      !source
        ? local(
            'Kirjoita alkuperäisen tekstin kieli tai valitse ”Pyydä tunnistamaan”.',
            'Enter the source language or select “Ask the assistant to identify it”.'
          )
        : local('Kirjoita käännöksen kieli.', 'Enter the language of the translation.')
    );
    return false;
  }
  if (languageKey(source) === languageKey(target)) {
    show('langPanel', false);
    fail(
      byId('dst') === 'other' ? 'dstOther' : 'dst',
      local(
        'Kielet ovat samat. Valitse käännökselle eri kieli.',
        'The languages are the same. Choose a different language for the translation.'
      )
    );
    return false;
  }
  return true;
}

function describeLanguages() {
  $('ownFi').append($('fiPanel'));
  const { check, source, target } = settings();
  $('langTitle').textContent = check
    ? local('Millä kielillä tekstit ovat?', 'What languages are the texts in?')
    : local('Mille kielelle haluat käännöksen?', 'Which language would you like to translate into?');
  $('langLead').textContent = check
    ? local(
        'Valitse ensin alkuperäisen tekstin kieli ja sitten valmiin käännöksen kieli. Jos et tunne alkukieltä, voit jättää sen tunnistamisen tekoälylle.',
        'Choose the language of the original first and then the language of the translation. If you don’t know the source language, you can leave it for the assistant to identify.'
      )
    : local(
        'Valitse alkuperäisen tekstin kieli, jos tiedät sen. Valitse sitten kieli, jolle haluat tekstin käännettävän.',
        'Choose the language of the original if you know it. Then choose the language you want to translate into.'
      );
  document.querySelector('label[for="src"]').textContent = local(
    'Alkuperäisen tekstin kieli',
    'Language of the original'
  );
  document.querySelector('label[for="dst"]').textContent = local('Käännöksen kieli', 'Language of the translation');
  $('langEffect').textContent =
    !source || !target
      ? local(
          'Kun annat molemmat kielet, näet tässä, mitä ohjeeseen tulee.',
          'Once you’ve chosen both languages, you’ll see what the prompt will say here.'
        )
      : languageKey(source) === languageKey(target)
        ? local(
            'Kielet ovat samat. Valitse kaksi eri kieltä.',
            'The languages are the same. Choose two different languages.'
          )
        : (source === 'auto'
            ? local(
                'Tekoälyä pyydetään tunnistamaan alkuperäisen tekstin kieli. ',
                'The assistant will be asked to identify the source language. '
              )
            : local('Alkuperäisen tekstin kieli on ', 'The source language is ') + source + '. ') +
          (check
            ? local('Tarkistettavan käännöksen kieli on ', 'The translation to check is in ')
            : local('Pyydetyn käännöksen kieli on ', 'The requested translation is in ')) +
          target +
          local('. Huomautukset pyydetään suomeksi.', '. The prompt asks for comments in English.');
  show('error', false);
  show('langPanel');
  showSuomi();
}
function renderIntro() {
  const { check, corrected } = ctx;
  $('introTitle').textContent = check
    ? local('Kenelle julistetaan?', 'Who is the proclamation addressed to?')
    : local('Miten jae kääntyisi suomeksi?', 'How might this verse read in English?');
  $('introLead').textContent = check
    ? corrected
      ? local(
          'Nyt näet korjatun suomennoksen. Kokeile, millaista vastausta pyydämme, kun korjattavaa ei löydy.',
          'Here is the corrected translation. See what kind of answer we ask for when there’s nothing to correct.'
        )
      : local(
          'Vaihdoimme harjoitusta varten kahden sanan paikkaa. Katso korostettuja sanoja. Kenelle julistetaan ja kenelle elämä tuli ilmi?',
          'We’ve swapped two words for this exercise. Look at the highlighted phrases. Who is the proclamation addressed to? To whom was life revealed?'
        )
    : local(
        'Esimerkkinä on yksi jae Ensimmäisestä Johanneksen kirjeestä (1. Joh. 1:2). Voit katsoa mallisuomennoksen, vaikka et osaisi kreikkaa.',
        'Our example is a verse from the First Letter of John (1 John 1:2). You can explore a sample translation even if you don’t know Greek.'
      );
  show('verseCard', check);
  $('verseLabel').textContent =
    (corrected
      ? local('Korjattu suomennos', 'Corrected translation')
      : local('Harjoitussuomennos', 'Practice translation')) + local(' · 1. Joh. 1:2', ' · 1 John 1:2');
  const text = corrected ? clean : draft;
  $('reading').replaceChildren(
    ...text
      .split(isFinnish ? /\b(meille|teille)\b/g : /\b(to us|to you)\b/g)
      .map((w, i) => (i % 2 ? el('mark', w) : w))
  );
  $('sample').open = !check;
  $('greekSummary').textContent = check
    ? local('Alkuteksti ja sanojen merkitykset', 'The original and what the words mean')
    : local('Alkuperäinen teksti kreikaksi', 'The original in Greek');
  $('exampleGoal').textContent = check
    ? local(
        'Kreikkaa ei tarvitse osata. Pyydämme tekoälyä vertaamaan suomennosta kreikankieliseen jakeeseen. Tekstilajiksi on valittu teologinen teksti.',
        'You don’t need to know Greek. The prompt asks the assistant to compare the English translation with the Greek verse. The selected text type is theological.'
      )
    : local(
        'Tekstilajiksi on valittu teologinen teksti. Pyydämme tekoälyltä ensin suomennoksen ja sitten selityksen epävarmoista kohdista.',
        'The selected text type is theological. The prompt asks for an English translation first and then an explanation of any uncertain choices.'
      );

  $('toModel').textContent = check
    ? local('Katso mallivastaus', 'See a sample answer')
    : local('Katso mallisuomennos', 'See a sample translation');
}
const genreDescription = {
  general: local(
    'Suosi ymmärrettäviä ilmaisuja. Luonteva muutos sanajärjestyksessä ei yksin muuta merkitystä.',
    'Use clear language. A change in word order alone need not change the meaning.'
  ),
  theology: local(
    'Tarkastele käsitteitä kirjoittajan omassa asiayhteydessä. Erota raamatunlainaukset kirjoittajan selityksistä.',
    'Consider concepts in the writer’s own context. Distinguish quotations from the Bible from the writer’s explanations.'
  ),
  history: local(
    'Ota huomioon, mitä sanat merkitsivät tekstin syntyaikana.',
    'Consider what words meant when the text was written.'
  ),
  literature: local(
    'Kiinnitä huomiota kertojaan, kuvakieleen ja siihen, voiko useampi tulkinta olla tarkoituksellinen.',
    'Pay attention to the narrator, imagery and any deliberate ambiguity.'
  ),
  science: local(
    'Erota toisistaan havainnot, oletukset ja johtopäätökset.',
    'Distinguish observations, assumptions and conclusions.'
  ),
  technical: local(
    'Säilytä tunnukset, mitat ja työvaiheiden järjestys. Erota suositukset vaatimuksista.',
    'Preserve identifiers, measurements and the order of steps. Distinguish recommendations from requirements.'
  ),
  other: local(
    'Ota huomioon tekstin käyttötarkoitus. Kysy taustatietoja, jos ratkaisu riippuu niistä.',
    'Consider the purpose of the text. Ask for background where it affects a choice.'
  )
};
const genreLabel = {
  general: local('yleiskieli', 'general'),
  theology: local('teologinen teksti', 'theological'),
  history: local('historiallinen teksti', 'historical'),
  literature: local('kaunokirjallisuus', 'literary'),
  science: local('tieteellinen teksti', 'scientific'),
  technical: local('tekninen teksti', 'technical'),
  other: local('muu tekstilaji', 'other')
};
function describeType() {
  const s = settings(),
    keys = genreNames.filter((id) => s[id]);
  show('forOther', s.other);
  const box = $('genreEffect');
  const head = $('genreInfo').querySelector('b');
  head.textContent = keys.length
    ? local('Mitä tekoälyltä pyydetään?', 'What does the prompt ask for?')
    : local('Miksi tekstilajia kysytään?', 'Why choose a type of text?');
  if (!keys.length) {
    box.replaceChildren(
      el(
        'p',
        local(
          'Tekstilaji kertoo tekoälylle, mihin sen kannattaa kiinnittää erityistä huomiota. Ilman valintaa saat yleisen ',
          'This tells the assistant what deserves particular attention. If you skip this step, you’ll get a general prompt for '
        ) +
          (s.check
            ? local('tarkistusohjeen.', 'checking a translation.')
            : local('käännösohjeen.', 'translating a text.'))
      )
    );
    return;
  }
  box.replaceChildren(
    ...keys.map((k) => {
      const line = el('p'),
        label = genreLabel[k];
      line.append(el('strong', label[0].toUpperCase() + label.slice(1) + '. '), genreDescription[k]);
      return line;
    })
  );
}
function chosen(s) {
  return [
    s.grammar && local('sanojen rakenne', 'word structure'),
    s.notes && local('viitenumerot', 'numbered notes'),
    s.voice && local('kirjoittajan ääni', 'the writer’s voice'),
    s.terms && local('sanasto', 'glossary'),
    s.long && local('jatkomuistio', 'handover note'),
    s.own && local('lisäohje omin sanoin', 'your own instruction')
  ].filter(Boolean);
}
function showExtras() {
  const s = settings(),
    { example, check, level: kind } = s;
  const notesAvailable = !check && kind !== 'basic';
  show('noteChoice', notesAvailable);
  $('extraIntro').textContent = example
    ? local(
        'Voit kokeilla alla olevia valintoja ja palata sitten mallivastaukseen.',
        'Try the options below, then go back to the sample answer.'
      )
    : local(
        'Voit valita useita toiveita tai kirjoittaa omasi. Jos et halua lisätä mitään, paina ”Muodosta ohje”.',
        'Choose several requests or write your own. To continue without any, select “Build my prompt”.'
      );
  $('grammarCaution').textContent =
    kind === 'basic'
      ? local(
          'Pyydät enintään kolme esimerkkiä siitä, mitä sanan eri osat ilmaisevat.',
          'Ask for up to three examples of what the parts of a word mean.'
        )
      : local(
          'Pyydät selityksen siitä, miten sanan eri osat ilmaisevat esimerkiksi tekijän tai omistajan.',
          'Ask how the parts of a word identify, for instance, the person acting or the owner.'
        );
  $('noteChoice').querySelector('small').textContent = local(
    'Pyydät ensin puhtaan käännöksen ja sitten saman tekstin viitenumeroineen.',
    'Ask for a clean translation followed by the same text with numbered notes.'
  );
  show('exampleNotes', example);
  $('exampleNotes').textContent =
    (notesAvailable
      ? local('Sanojen rakenne ja viitenumerot näkyvät', 'Word structure and numbered notes also appear')
      : local('Sanojen rakenne näkyy', 'Word structure also appears')) +
    local(
      ' myös mallivastauksessa. Muut lisätoiveet näkyvät vain tekoälylle annettavassa ohjeessa.',
      ' in the sample answer. Other requests appear only in the prompt.'
    );
  $('freeHelp').textContent = local(
    'Lisäohjeesi liitetään pyyntöön sellaisenaan. Voit jättää kentän tyhjäksi.',
    'Your instruction will be included as written. You can leave this field blank.'
  );
  $('own').placeholder = example
    ? local(
        'Esimerkiksi ”Selitä lyhyesti, keitä tässä tarkoitetaan sanalla me.”',
        'For example, “Briefly explain who ‘we’ refers to here.”'
      )
    : check
      ? local(
          'Esimerkiksi ”Tarkista erityisesti, kenelle kirje on osoitettu.”',
          'For example, “Pay particular attention to who the letter is addressed to.”'
        )
      : local(
          'Esimerkiksi ”Säilytä henkilöiden nimet alkuperäisessä muodossaan.”',
          'For example, “Keep the characters’ names in their original form.”'
        );
  $('build').textContent = example
    ? local('Palaa mallivastaukseen', 'Back to the sample answer')
    : local('Muodosta ohje', 'Build my prompt');
}
function showLength() {
  const s = settings(),
    { example, check, corrected, grammar, level: kind } = s;
  $('sizeTitle').textContent = example
    ? local('Miltä vastaus voisi näyttää?', 'What might an answer look like?')
    : local('Kuinka paljon haluat lukea?', 'How much would you like to read?');
  $('sizeLead').textContent = example
    ? local(
        'Kokeile vaihtaa vastauksen laajuutta. Valinta muuttaa sekä alla olevaa valmiiksi kirjoitettua mallia että tekoälylle annettavaa ohjetta.',
        'Try changing the level of detail. It affects both the sample answer below and the prompt.'
      )
    : local(
        'Lyhyt vastaus riittää alkuun. Kun vaihdat valintaa, näet tästä, mitä tekoälyltä pyydetään.',
        'A brief answer is a good starting point. Change the selection to see what the prompt asks for.'
      );
  const help = check
    ? {
        basic: local(
          'Ensin tulos. Sen jälkeen vain tarpeelliset korjaukset ja perustellut epäilyt.',
          'The finding first, then only necessary corrections and well-founded doubts.'
        ),
        focus: local(
          'Lisäksi lyhyt selitys siitä, keihin tekstin tärkeimmät ilmaukset viittaavat.',
          'Also explain briefly who the key expressions refer to.'
        ),
        all: local(
          'Lisäksi kaikki henkilöviittaukset rinnakkain alkutekstin kanssa. Sopii lyhyille katkelmille.',
          'Also show every reference to a person alongside the original. Best for short passages.'
        )
      }
    : {
        basic: local(
          'Ensin käännös. Sen jälkeen vain epävarmat ratkaisut ja mahdolliset puuttuvat kohdat.',
          'The translation first, then only uncertain choices and any missing passages.'
        ),
        focus: local(
          'Käännöksen lisäksi perustelut sille, keihin tärkeimmät ilmaukset viittaavat.',
          'Give the translation and explain who the key expressions refer to and why.'
        ),
        all: local(
          'Käännöksen lisäksi kaikki henkilöviittaukset perusteluineen rinnakkain alkutekstin kanssa.',
          'Give the translation and explain every reference to a person alongside the original.'
        )
      };
  $('lengthHint').textContent = help[kind];
  show('demo', example);
  show('ownEffect', !example);
  if (example) {
    if ($('fiPanel').parentElement !== $('sampleFi')) $('sampleFi').append($('fiPanel'));
    showSuomi();
    drawDemo(s);
    show('compare', check);
    $('compare').textContent = corrected
      ? local('Palaa harjoitussuomennokseen', 'Back to the practice translation')
      : local('Kokeile korjattua suomennosta', 'Try the corrected translation');
    $('demoNote').textContent = grammar
      ? local(
          'Näet mallissa myös sanojen rakenteen. Tekoälyn vastaus voi olla erilainen.',
          'The sample also shows word structure. An AI assistant may answer differently.'
        )
      : local('Tekoälyn vastaus voi olla erilainen.', 'An AI assistant may answer differently.');
  }
  $('ownImpact').textContent =
    kind === 'basic'
      ? check
        ? local(
            'Jos tekoäly ei löydä korjattavaa eikä epäselvää, sitä pyydetään sanomaan se yhdellä virkkeellä.',
            'If nothing needs correcting or clarifying, the prompt asks the assistant to say so in one sentence.'
          )
        : local(
            'Jos tekoäly on epävarma sanan merkityksestä, sitä pyydetään perustelemaan valintansa käännöksen jälkeen.',
            'If the assistant is unsure about a word’s meaning, the prompt asks it to explain the choice after the translation.'
          )
      : kind === 'focus'
        ? local(
            'Jos tekstissä lukee esimerkiksi ”hän”, tekoälyä pyydetään selittämään, ketä sana tarkoittaa, kun se vaikuttaa merkitykseen.',
            'If a pronoun such as “she” affects the meaning, the prompt asks the assistant to explain who it refers to.'
          )
        : local(
            'Tekoälyä pyydetään näyttämään myös pelkästä taivutuksesta ilmenevät henkilöt. Esimerkiksi sanan ”kirjoitamme” pääte kertoo, että kirjoittaja lukee itsensä mukaan joukkoon.',
            'Ask the assistant to identify people even when only a word ending indicates them. For example, the Finnish verb “kirjoitamme” (we write) includes the writer in the group.'
          );
  show('fromDemo', example);
  show('finishIntro', example);
  show('sampleBuild', example);
  $('toExtras').classList.toggle('link', example);
  $('toExtras').textContent = example
    ? chosen(s).length
      ? local('Muuta lisätoiveita', 'Change additional requests')
      : local('Lisätoiveet', 'Additional requests')
    : local('Jatka lisätoiveisiin', 'Continue to additional requests');
  const pieces = makePrompt(s).split('\n\n');
  $('chosenWords').textContent =
    pieces.find((line) =>
      line.startsWith(
        kind === 'basic'
          ? check
            ? local('Pidä vastaus lyhyenä.', 'Keep the answer brief.')
            : local('Pidä selitykset lyhyinä.', 'Keep explanations brief.')
          : local('Lisää tämän jälkeen osio', 'Then add a section')
      )
    ) || '';
  $('noteChoice').querySelector('small').textContent = local(
    'Pyydät ensin puhtaan käännöksen ja sitten saman tekstin viitenumeroineen.',
    'Ask for a clean translation followed by the same text with numbered notes.'
  );
  $('pairTip').textContent = check
    ? local(
        'Anna samasta osasta sekä alkuteksti että käännös.',
        'Supply both the original and the translation of the same section.'
      )
    : local(
        'Anna tekoälylle vain käsiteltävän osan alkuteksti.',
        'Give the assistant just the section of the original you want translated.'
      );
}
let returnToResult = false,
  omitMaterial = false;
function presence(s, omit = false) {
  const original = s.example || (!omit && !!byId('original'));
  const translated = s.check && (s.example || (!omit && !!byId('translated')));
  return { original, translated, complete: original && (!s.check || translated), any: original || translated };
}
function contents(s, p) {
  if (s.example)
    return s.check
      ? s.corrected
        ? local('Kreikankielinen jae ja korjattu suomennos', 'The Greek verse and the corrected translation')
        : local('Kreikankielinen jae ja harjoitussuomennos', 'The Greek verse and the practice translation')
      : local('Kreikankielinen jae', 'The Greek verse');
  if (p.complete)
    return s.check
      ? local('Ohje, alkuperäinen teksti ja käännös.', 'The prompt, original and translation.')
      : local('Ohje ja alkuperäinen teksti.', 'The prompt and original.');
  if (!p.any) return local('Pelkkä ohje.', 'The prompt alone.');
  return p.original
    ? local('Ohje ja alkuperäinen teksti.', 'The prompt and original.')
    : local('Ohje ja käännös.', 'The prompt and translation.');
}
function refreshMaterial() {
  const p = presence(ctx);
  for (const id of ['original', 'translated']) {
    if (id === 'translated' && !ctx.check) continue;
    const text = $(id).value;
    const amt = text.trim() ? (text.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g) || []).length : 0;
    const size = text.trim() ? text.length - amt : 0;
    $(id + 'Count').textContent = size
      ? size.toLocaleString(local('fi-FI', 'en-GB')) +
        (size === 1 ? local(' merkki', ' character') : local(' merkkiä', ' characters'))
      : '';
  }
  const summary = p.complete
    ? contents(ctx, p)
    : !p.any
      ? local('Jos jatkat nyt, saat pelkän ohjeen.', 'If you continue now, you’ll get the prompt alone.')
      : (p.original
          ? local(
              'Alkuperäinen teksti on mukana. Voit liittää käännöksen',
              'The original is included. You can paste the translation'
            )
          : local(
              'Käännös on mukana. Voit liittää alkuperäisen tekstin',
              'The translation is included. You can paste the original'
            )) +
        local(
          ' yllä olevaan kenttään tai lisätä sen myöhemmin tekoälypalvelussa.',
          ' in the box above or add it later in the AI chat.'
        );
  if ($('dataEffect').textContent !== summary) $('dataEffect').textContent = summary;
  show('onlyPrompt', p.any && !ctx.quick);
  $('acceptMaterial').textContent = returnToResult
    ? local('Päivitä viesti', 'Update the message')
    : ctx.quick
      ? local('Muodosta tarkistusohje', 'Build the checking prompt')
      : local('Jatka tekstilajin valintaan', 'Choose the type of text');
}
function displayMaterial() {
  const check = ctx.check;
  $('materialTitle').textContent = returnToResult
    ? check
      ? local('Mitkä tekstit liitetään viestiin?', 'Which texts should the message include?')
      : local('Mikä teksti liitetään viestiin?', 'Which text should the message include?')
    : check
      ? local('Haluatko liittää tekstit nyt?', 'Would you like to add the texts now?')
      : local('Haluatko liittää tekstin nyt?', 'Would you like to add the text now?');
  $('materialIntro').textContent = returnToResult
    ? local(
        'Voit täydentää tai vaihtaa viestiin tulevan aineiston. Paina lopuksi ”Päivitä viesti”.',
        'Add to or replace the material in the message. Then select “Update the message”.'
      )
    : check
      ? local(
          'Voit koota ohjeen, alkutekstin ja käännöksen yhdeksi viestiksi. Voit myös jättää kentät tyhjiksi ja lisätä tekstit itse myöhemmin.',
          'Combine the prompt, original and translation in one message. You can also leave both boxes empty and add the texts later.'
        )
      : local(
          'Voit koota ohjeen ja käännettävän tekstin yhdeksi viestiksi. Voit myös jättää kentän tyhjäksi ja lisätä tekstin itse myöhemmin.',
          'Combine the prompt and the text to translate in one message. You can also leave the box empty and add the text later.'
        );
  const fast = ctx.quick && !returnToResult;
  show('handoffHint', fast);
  show('customise', fast);
  if (fast) {
    const p = presence(ctx),
      s = settings();
    $('materialTitle').textContent = p.complete
      ? local('Tarkista tekstit', 'Check the texts')
      : p.original
        ? local('Liitä saamasi käännös', 'Paste the translation you received')
        : local('Liitä molemmat tekstit', 'Paste both texts');
    $('materialIntro').textContent = p.original
      ? local(
          'Alkuperäinen teksti on mukana. Varmista, että se on sama teksti, jonka annoit käännettäväksi.',
          'The original is included. Check that it’s the same text you asked the assistant to translate.'
        )
      : local(
          'Tarvitset tarkistukseen alkuperäisen tekstin ja sitä vastaavan käännöksen.',
          'The check needs both the original and the corresponding translation.'
        );
    const languageSummary =
      (s.source === 'auto'
        ? local(
            'Tekoälyä pyydetään tunnistamaan alkukieli',
            'The assistant will be asked to identify the source language'
          )
        : local('Alkukieli on ', 'The source language is ') + s.source) +
      local('. Käännöksen kieli on ', '. The translation is in ') +
      s.target +
      '.';
    const genres = genreNames
      .filter((id) => s[id])
      .map((id) => (id === 'other' ? s.customGenre || genreLabel[id] : genreLabel[id]));
    $('handoffHint').textContent =
      languageSummary +
      (genres.length
        ? ' ' +
          (genres.length === 1
            ? local('Tekstilajina on ', 'The type of text is ')
            : local('Tekstilajeina ovat ', 'The types of text are ')) +
          genres.join(', ') +
          '.'
        : '') +
      local(' Tekoälyltä pyydetään lyhyt vastaus.', ' The prompt asks for a brief answer.') +
      (s.long ? local(' Mukana on pyyntö jatkomuistiosta.', ' It includes a request for a handover note.') : '');
  }
  show('translatedRow', check);
  $('translated').disabled = !check;
  $('longHint').textContent =
    (check
      ? local(
          'Liitä kerrallaan yksi osa alkutekstistä ja sitä vastaava käännös.',
          'Paste one section of the original and the corresponding translation at a time.'
        )
      : local(
          'Liitä kerrallaan yksi yhtenäinen osa alkutekstistä.',
          'Paste one continuous section of the original at a time.'
        )) +
    local(' Voit myös jättää ', ' You can also leave ') +
    (check ? local('kentät tyhjiksi', 'both boxes empty') : local('kentän tyhjäksi', 'the box empty')) +
    local(' ja käyttää samaa ohjetta useita kertoja.', ' and reuse the prompt.');
  $('longHelp').open = false;
  refreshMaterial();
}
function acceptTexts(omit) {
  omitMaterial = omit;
  const target = returnToResult || ctx.quick ? 'result' : 'textType';
  returnToResult = false;
  go(target);
}
function getEnvelope() {
  const msg = $('prompt').value;
  if (msg === automatic) return presence(current, omitMaterial);
  // A manually edited message can contain arbitrary headings. Avoid guessing if ambiguous.
  const parts = msg.split(isFinnish ? /^ALKUTEKSTI[ \t]*$/m : /^SOURCE TEXT[ \t]*$/m);
  if (parts.length !== 2) return { unknown: true };
  const pair = parts[1].split(isFinnish ? /^KÄÄNNÖS[ \t]*$/m : /^TRANSLATION[ \t]*$/m);
  if (pair.length !== (current.check ? 2 : 1)) return { unknown: true };
  const original = !!pair[0].trim(),
    translated = current.check && !!pair[1].trim();
  return {
    original,
    translated,
    complete: original && (!current.check || translated),
    any: original || translated
  };
}
function presentMessage() {
  const s = current,
    p = getEnvelope(),
    edited = automatic !== $('prompt').value;
  const what = $('summaryList').querySelector('[data-material]');
  if (!what) return;
  what.textContent =
    p.unknown || (edited && s.example)
      ? local('Tarkista muokkaamasi viestin sisältö.', 'Check the contents of your edited message.')
      : contents(s, p);
  $('outTitle').textContent = edited
    ? local('Muokattu viesti', 'Edited message')
    : s.example
      ? s.check
        ? local('Tarkistusohje on valmis', 'Your checking prompt is ready')
        : local('Käännösohje on valmis', 'Your translation prompt is ready')
      : p.complete
        ? local('Viesti on valmis', 'Your message is ready')
        : p.any
          ? local('Viestistä puuttuu vielä yksi teksti', 'One text is still missing')
          : local('Ohje on valmis', 'Your prompt is ready');
  $('readyLead').textContent = edited
    ? local(
        'Kopioitavassa viestissä ovat mukana tekemäsi muutokset. Tarkista viesti ennen lähettämistä.',
        'The copy will include your changes. Check the message before you send it.'
      )
    : s.example
      ? local(
          'Voit nyt kokeilla, miten valitsemasi tekoäly vastaa. Ohjeessa on jo kaikki tarvittava. Mallivastaus jää tänne.',
          'You can now try the prompt with an AI assistant of your choice. It includes everything you need. The sample answer stays on this page.'
        )
      : p.complete
        ? local('Saat kaiken yhdellä kopioinnilla. ', 'Copy everything in one go. ') +
          (s.check
            ? local('Molemmat tekstit ovat', 'Both texts are')
            : local('Käännettävä teksti on', 'The text to translate is')) +
          local(' jo ohjeen lopussa.', ' already at the end of the prompt.')
        : p.any
          ? p.original
            ? local(
                'Voit lisätä käännöksen tässä tai myöhemmin tekoälypalvelussa.',
                'Add the translation here or later in the AI chat.'
              )
            : local(
                'Voit lisätä alkuperäisen tekstin tässä tai myöhemmin tekoälypalvelussa.',
                'Add the original here or later in the AI chat.'
              )
          : local('Voit kopioida ohjeen sellaisenaan ja liittää ', 'You can copy the prompt as it is and add ') +
            (s.check ? local('tekstit', 'the texts') : local('tekstin', 'the text')) +
            local(' vasta tekoälypalvelussa.', ' later in the AI chat.');
  $('copy').querySelector('span').textContent =
    (!edited && !p.any ? local('Kopioi ohje', 'Copy the prompt') : local('Kopioi viesti', 'Copy the message')) +
    local(' ja jatka', ' and continue');
  $('editData').textContent =
    p.any && !p.complete
      ? p.original
        ? local('Lisää käännös nyt', 'Add the translation now')
        : local('Lisää alkuperäinen teksti nyt', 'Add the original now')
      : p.complete || p.unknown
        ? s.check
          ? local('Muuta tekstejä', 'Edit texts')
          : local('Vaihda käännettävä teksti', 'Replace the text to translate')
        : s.check
          ? local('Lisää tekstit nyt', 'Add texts now')
          : local('Lisää teksti nyt', 'Add text now');
  $('nextTip').textContent = local(
    'Seuraavaksi näet, miten liität viestin tekoälypalveluun.',
    'Next you’ll see how to paste your message into an AI chat.'
  );
}
function updateEdits() {
  $('restore').dataset.reset = '';
  $('restore').textContent = local('Palauta alkuperäinen viesti', 'Restore the original message');
  const edited = $('prompt').value !== automatic;
  show('restore', edited);
  if (edited) edits.set(automatic, $('prompt').value);
  else edits.delete(automatic);
  presentMessage();
  $('editStatus').textContent = edited
    ? local(
        'Yhteenveto näyttää alkuperäiset valinnat. Kopioitavassa viestissä ovat mukana omat muokkauksesi.',
        'The summary shows your original choices. The copy will include your edits.'
      )
    : edits.size
      ? local(
          'Tämä viesti on koottu uudelleen. Aiemmat muokkauksesi palautuvat samoilla valinnoilla ja teksteillä, kun pidät sivun auki.',
          'This message has been rebuilt. While the page stays open, returning to the same choices and texts will bring back your edits.'
        )
      : '';
  $('copied').textContent = '';
  show('manualActions', false);
}
function prepare() {
  const s = settings(),
    { example, check } = s;
  current = s;
  automatic = composeMessage(
    s,
    example || omitMaterial ? '' : $('original').value,
    example || omitMaterial || !check ? '' : $('translated').value
  );
  $('prompt').value = edits.get(automatic) ?? automatic;
  setBig(false);
  $('editor').open = false;
  $('prompt').scrollTop = 0;
  show('editDataBar', !example);
  const items = [
    [
      local('Tehtävä', 'Task'),
      check
        ? local('Vertaa käännöstä alkuperäiseen tekstiin.', 'Compare the translation with the original.')
        : local(
            'Käännä teksti ja kerro epävarmoista ratkaisuista.',
            'Translate the text and explain any uncertain choices.'
          )
    ],
    [
      local('Kielet', 'Languages'),
      (s.source === 'auto'
        ? local(
            'Tekoälyä pyydetään tunnistamaan alkukieli',
            'The assistant will be asked to identify the source language'
          )
        : local('Alkukieli on ', 'The source language is ') + s.source) +
        local('. Käännöksen kieli on ', '. The translation is in ') +
        s.target +
        '.'
    ],
    [
      local('Vastaus', 'Answer'),
      levelTitles[s.level] +
        (check ? local(' · tulos ensin', ' · finding first') : local(' · käännös ensin', ' · translation first'))
    ],
    [local('Tekstit', 'Texts'), '']
  ];
  const genres = genreNames
    .filter((id) => s[id])
    .map((id) => (id === 'other' ? s.customGenre || genreLabel[id] : genreLabel[id]));
  if (genres.length)
    items.splice(1, 0, [
      genres.length > 1 ? local('Tekstilajit', 'Text types') : local('Tekstilaji', 'Text type'),
      genres.join(', ')
    ]);
  if (chosen(s).length) items.push([local('Lisäksi', 'Also included'), chosen(s).join(', ')]);
  $('summaryList').replaceChildren(
    ...items.map(([name, value]) => {
      const row = el('div'),
        desc = el('dd', value);
      if (name === local('Tekstit', 'Texts')) desc.dataset.material = 'yes';
      row.append(el('dt', name), desc);
      return row;
    })
  );
  updateEdits();
  $('prepLong').append($('longGuide'));
  show('longGuide', s.long);
  $('longGuide').open = false;
  $('findHere').append($('findAI'));
  $('findAI').open = false;
}
function usage() {
  const { example, check, long } = current,
    p = getEnvelope();
  const object = p.any || p.unknown ? local('viesti', 'the message') : local('ohje', 'the prompt');
  $('useTitle').textContent = copied
    ? object === local('viesti', 'the message')
      ? local('Viesti on kopioitu', 'Message copied')
      : local('Ohje on kopioitu', 'Prompt copied')
    : local('Näin käytät ohjetta', 'How to use your prompt');
  $('pasteIntro').textContent = copied
    ? local('Mitään ei ole vielä lähetetty. Liitä ', 'Nothing has been sent yet. Paste ') +
      object +
      local(' ennen kuin kopioit mitään muuta.', ' before copying anything else.')
    : local(
        'Voit tutustua vaiheisiin etukäteen. Palaa sitten kopioimaan ',
        'You can read the steps first. Then go back and copy '
      ) +
      object +
      '.';
  const need = !p.complete && !p.unknown;
  const steps = [
    [
      local('Avaa tekoälypalvelu.', 'Open an AI service.'),
      local(
        'Pidä tämä sivu auki. Avaa valitsemasi tekoälypalvelu toisessa välilehdessä tai sovelluksessa ja aloita uusi keskustelu.',
        'Keep this page open. Open the service you chose in another tab or app and start a new chat.'
      )
    ],
    [
      local('Liitä ', 'Paste ') + object + local(' viestikenttään.', ' into the message box.'),
      local(
        'Paina tietokoneella Ctrl + V tai Macilla ⌘ + V. Puhelimessa paina kenttää pitkään ja valitse Liitä.',
        'Press Ctrl + V on a computer or ⌘ + V on a Mac. On a phone, press and hold the box, then choose Paste.'
      ) + (need ? local(' Älä lähetä vielä.', ' Wait before sending.') : '')
    ]
  ];
  if (need) {
    const both = check && !p.original && !p.translated;
    const title = both
      ? local('Lisää molemmat tekstit.', 'Add both texts.')
      : p.original
        ? local('Lisää käännös.', 'Add the translation.')
        : local('Lisää alkuperäinen teksti.', 'Add the original.');
    const source =
      local('alkuperäisen tekstin', 'the next section of') + local(' käsiteltävä osa', ' the original');
    let instruction = local(
      'Täydennä samaa viestiä tekoälypalvelussa. ',
      'Complete the same message in the AI chat. '
    );
    if (!p.original)
      instruction +=
        local('Liitä ', 'Paste ') +
        (long ? source : local('alkuperäinen teksti', 'the original text')) +
        local(' otsikon ALKUTEKSTI alle. ', ' under SOURCE TEXT. ');
    if (check && !p.translated)
      instruction += local(
        'Liitä vastaava käännös otsikon KÄÄNNÖS alle.',
        'Paste the corresponding translation under TRANSLATION.'
      );
    steps.push([title, instruction.trim()]);
  }
  let finalText = p.unknown
    ? local(
        'Tarkista, että muokkaamassasi viestissä ovat ohje ja kaikki tarvittavat tekstit.',
        'Check that the edited message includes the prompt and all the necessary texts.'
      )
    : need
      ? local(
          'Tarkista, että kaikki tarvittava on samassa viestissä.',
          'Check that everything you need is in the same message.'
        )
      : check
        ? local(
            'Alkuperäinen teksti ja käännös ovat jo mukana. Tarkista, että molemmat näkyvät kokonaan.',
            'The original and the translation are already included. Check that both appear in full.'
          )
        : local(
            'Alkuperäinen teksti on jo mukana. Tarkista, että se näkyy kokonaan.',
            'The original is already included. Check that it appears in full.'
          );
  if (long && !example)
    finalText += local(
      ' Merkitse osan numero. Tekoälyltä pyydetään lopuksi lyhyt jatkomuistio.',
      ' Add the section number. The prompt asks for a short handover note at the end.'
    );
  steps.push([local('Tarkista viesti ja lähetä se.', 'Check your message and send it.'), finalText]);
  $('pasteSteps').replaceChildren(
    ...steps.map(([a, b]) => {
      const li = el('li');
      li.append(el('strong', a), b);
      return li;
    })
  );
  $('findThere').append($('findAI'));
  $('findAI').open = false;
  $('copyAgain').textContent = copied
    ? local('Kopioi ', 'Copy ') + object + local(' uudelleen', ' again')
    : local('Palaa kopioimaan ', 'Go back to copy ') + object;
  $('againStatus').textContent = '';
}
function review() {
  const s = current;
  afterResponse(s);
  $('reviewTitle').textContent = s.check
    ? local('Miten arvioin tarkistusta?', 'How do I assess the check?')
    : local('Miten arvioin käännöstä?', 'How do I assess the translation?');
  show('answer', s.example);
  show('reviewHome', s.example);
  $(s.example ? 'reviewSlot' : 'reviewMain').append($('review'));
  $('reviewExtra').open = false;
  $('longAfter').append($('longGuide'));
  show('longGuide', s.long);
  $('longGuide').open = false;
  $('pairTip').textContent = s.check
    ? local(
        'Anna samasta osasta sekä alkuteksti että käännös.',
        'Supply both the original and the translation of the same section.'
      )
    : local(
        'Anna tekoälylle vain käsiteltävän osan alkuteksti.',
        'Give the assistant just the section of the original you want translated.'
      );
  show('secondRun', s.check);
  $('compareIntro').textContent = s.check
    ? s.corrected
      ? local(
          'Tässä suomennoksessa molemmat sanat ovat oikeilla paikoillaan. Ehdottiko tekoäly silti, että niitä pitäisi vaihtaa?',
          'In this version both pronouns are in the right places. Did the assistant still suggest swapping them?'
        )
      : local(
          'Löysikö tekoäly molemmat vaihtuneet sanat? Vertaa sen ehdotusta näihin kohtiin.',
          'Did the assistant find both swapped pronouns? Compare its suggestion with these passages.'
        )
    : local(
        'Etsi saamastasi käännöksestä näitä kahta kohtaa vastaavat ilmaukset.',
        'Find the expressions that correspond to these two passages in the translation you received.'
      );
  $('switchDraft').textContent = s.corrected
    ? local('Palaa harjoitussuomennokseen', 'Back to the practice translation')
    : local('Kokeile korjattua suomennosta', 'Try the corrected translation');
  $('secondText').textContent = local(
    'Voit vaihtaa vertailutekstiä ja säilyttää muut valinnat. Jos kokeilet tekoälyllä, aloita uusi keskustelu.',
    'You can switch versions and keep your other choices. If you use an AI assistant, start a new chat.'
  );
  $('finish').textContent = s.example
    ? local('Tee ohje omalle tekstille', 'Make a prompt for my own text')
    : local('Palaa alkuun', 'Back to the start');
  $('again').textContent = ctx.quick
    ? local('Käy valinnat läpi', 'Review my choices')
    : local('Muuta valintoja', 'Change my choices');
  offerReview();
}
function paint(where) {
  page = where;
  for (const id of pages) show(id, page === id);
  const stepping = page !== 'home' && page !== 'toolStart';
  show('trail', stepping);
  show('fallback', false);

  show('heading', page === 'home');
  $('title').classList.toggle('visually-hidden', page !== 'home');
  document.title = (page === 'home' ? translationPages[lang].label : toolName()) + ' · Oikumene';
  for (const anchor of document.querySelectorAll('a[data-language-choice]')) {
    const other = anchor.dataset.languageChoice;
    if (toolLinks[other]) anchor.hash = page === 'home' ? '' : toolLinks[other][active];
  }
  if (stepping) {
    const steps = stepsNow(),
      n = steps.indexOf(
        page === 'material' && returnToResult ? 'result' : page === 'extras' && ctx.example ? 'length' : page
      );
    $('stepName').textContent = local('Vaihe ', 'Step ') + (n + 1) + ' / ' + steps.length + ' · ' + names[page];
    $('track').replaceChildren(...steps.map((id, i) => el('span', '', i < n ? 'done' : i === n ? 'current' : '')));
    const initial = n === 0 && !ctx.via;
    show('homeLink', !initial);
    $('back').textContent = initial ? local('Alkuun', 'Start') : local('Takaisin', 'Back');
    $('trail').classList.toggle('first', initial);
  }
  if (page === 'toolStart') showStart();
  if (page === 'intro') renderIntro();
  if (page === 'material') displayMaterial();
  if (page === 'textType') describeType();
  if (page === 'languages') describeLanguages();
  if (page === 'length') showLength();
  if (page === 'extras') showExtras();
  if (page === 'result') prepare();
  if (page === 'use') usage();
  if (page === 'reviewPage') review();
  const heading =
    page === 'home' ? $('title') : page === 'toolStart' ? $('toolTitle') : $(page).querySelector('h2');
  if (started || page !== 'home') {
    heading.focus({ preventScroll: true });
    (stepping ? $('trail') : page === 'toolStart' ? $('toolStart') : $('title')).scrollIntoView({ block: 'start' });
  }
  started = true;
}
function go(where) {
  if (where === 'result' && route === 'own' && !readyLanguage()) {
    ctx.quick = false;
    paint('languages');
    readyLanguage();
    return;
  }
  paint(where);
}
function previous() {
  if (page === 'material') {
    if (returnToResult) cancelMaterial();
    else if (ctx.via) returnToTranslation();
    else go('toolStart');
    return;
  }
  if (page === 'extras' && ctx.example) {
    go('length');
    return;
  }
  const steps = stepsNow();
  go(steps[steps.indexOf(page) - 1] || 'toolStart');
}
function beginOwn() {
  changeRoute('own');
  go('material');
}
bind('try', () => {
  changeRoute('example');
  go('intro');
});
bind('resumeCheck', () => {
  if (!lastTransfer || active !== 'review') return;
  changeRoute('own', lastTransfer);
  go('material');
});
bind('useOwn', beginOwn);
bind('fromDemo', beginOwn);
bind('homeLink', () => {
  oldFields = null;
  returnToResult = false;
  go('toolStart');
});
bind('back', previous);
bind('toModel', () => go('length'));
$('carrySource').addEventListener('change', () => {
  ctx.withText = $('carrySource').checked;
  bridgeCopy();
});
bind('toCheck', transferToReview);
bind('customise', () => {
  ctx.quick = false;
  acceptTexts(false);
});
let oldFields = null;
function cancelMaterial() {
  if (!oldFields) return;
  $('original').value = oldFields[0];
  $('translated').value = oldFields[1];
  oldFields = null;
  returnToResult = false;
  go('result');
}

bind('editData', () => {
  returnToResult = true;
  oldFields = [$('original').value, $('translated').value];
  go('material');
});
bind('acceptMaterial', () => {
  oldFields = null;
  acceptTexts(false);
});
bind('onlyPrompt', () => {
  oldFields = null;
  acceptTexts(true);
});
for (const id of ['original', 'translated']) $(id).addEventListener('input', refreshMaterial);
bind('toLanguages', () => go('languages'));
bind('toLength', () => {
  if (readyLanguage()) go('length');
});
bind('compare', () => {
  ctx.corrected = !ctx.corrected;
  showLength();
  $('demoCheckTitle').tabIndex = -1;
  $('demoCheckTitle').focus({ preventScroll: true });
  $('demo').scrollIntoView({ block: 'nearest' });
});
bind('switchDraft', () => {
  ctx.corrected = !ctx.corrected;
  go('length');
});
bind('toExtras', () => go('extras'));
bind('sampleBuild', () => go('result'));
bind('build', () => go(ctx.example ? 'length' : 'result'));
bind('restore', () => {
  const old = $('prompt').value;
  if ($('restore').dataset.reset === 'yes') {
    $('prompt').value = $('restore').saved;
    $('restore').saved = null;
    $('restore').dataset.reset = '';
    $('restore').textContent = local('Palauta alkuperäinen viesti', 'Restore the original message');
    updateEdits();
    sizeText();
    return;
  }
  $('prompt').value = automatic;
  updateEdits();
  sizeText();
  $('restore').saved = old;
  $('restore').dataset.reset = 'yes';
  $('restore').textContent = local('Kumoa palautus', 'Undo restore');
  show('restore');
});
bind('selectAll', () => {
  selectBox($('prompt'));
  $('copied').textContent = local(
    'Teksti on valittu. Kopioi se painamalla Ctrl + C, Macilla ⌘ + C tai puhelimessa Kopioi.',
    'Text selected. Press Ctrl + C, ⌘ + C on a Mac, or choose Copy on a phone.'
  );
  show('manualActions');
});
$('copy').addEventListener('click', async () => {
  if (!$('prompt').value.trim()) {
    $('editor').open = true;
    $('prompt').focus();
    $('copied').textContent = local(
      'Ohje on tyhjä. Kirjoita ohje tai palauta alkuperäinen teksti.',
      'The prompt is empty. Write a prompt or restore the original text.'
    );
    return;
  }
  const btn = $('copy');
  btn.disabled = true;
  try {
    const ok = await copyText(
      $('prompt').value,
      btn,
      $('copied'),
      local('Ohje kopioitu.', 'Prompt copied.'),
      $('prompt')
    );
    if (page !== 'result') return;
    if (ok) {
      copied = true;
      go('use');
    } else {
      show('manualActions');
      $('copied').textContent = local(
        'Kopioi valittu teksti painamalla Ctrl + C, Macilla ⌘ + C tai puhelimessa Kopioi. Jatka sitten käyttöohjeeseen.',
        'Copy the selected text with Ctrl + C, ⌘ + C on a Mac or Copy on a phone. Then continue to the instructions.'
      );
    }
  } finally {
    btn.disabled = false;
  }
});
$('closeFallback').addEventListener('click', () => {
  show('fallback', false);
  if (lastCopyButton) lastCopyButton.focus();
});
bind('manualDone', () => {
  copied = true;
  go('use');
});
bind('skipCopy', () => {
  copied = false;
  go('use');
});
bind('copyAgain', async () => {
  if (!copied) {
    go('result');
    return;
  }
  await copyText(
    $('prompt').value,
    $('copyAgain'),
    $('againStatus'),
    local('Kopioitu uudelleen. Liitä teksti uuteen viestiin.', 'Copied again. Paste the text into a new message.')
  );
});
bind('received', () => go('reviewPage'));
bind('again', () => {
  if (ctx.quick) {
    ctx.quick = false;
    go('textType');
  } else go('length');
});
bind('finish', () => (ctx.example ? beginOwn() : go('toolStart')));
$('prompt').addEventListener('input', updateEdits);
$('editor').addEventListener('toggle', () => {
  if ($('editor').open) sizeText();
});
$('settings').addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || e.target.type !== 'text' || e.isComposing) return;
  e.preventDefault();
  if (page === 'textType') go('languages');
  else if (page === 'languages' && readyLanguage()) go('length');
});
function reflect(e) {
  if (page === 'textType' && e.target.id !== 'customGenre') describeType();
  if (page === 'languages') describeLanguages();
  if (page === 'length') showLength();
}
$('settings').addEventListener('input', reflect);
$('settings').addEventListener('change', reflect);

let started = false;
show('staticHelp', false);
show('interactive');
window.addEventListener('hashchange', openAddress);
openAddress();

// SPDX-License-Identifier: MPL-2.0
import {beforePaste} from './research-prompts.mjs';
import {passageText} from './passage-text.js';

const queries = {
  fi: 'ilmainen tekoälychat ilman kirjautumista suomeksi',
  en: 'free AI chat online without registration or login'
};

export function renderPassage(c, {t, link, contactLink}) {
  const fi = c.locale === 'fi', lang = c.locale;
  const msg = passageText(lang);
  const local = (f, e) => t(fi ? f : e);
  const button = (id, label, cls='vj-link', attrs='') =>
    `<button type="button" class="${cls}" id="vj-${id}"${attrs}>${label}</button>`;
  const close = `<button type="button" class="vj-link vj-small" data-close>${local('Sulje valinnat','Close options')}</button>`;
  const fold = (id, title, inside, hint='') => `<details id="vj-${id}" class="folder">
    <summary><span>${title}${hint?`<small id="vj-${hint}"></small>`:''}</span></summary>
    <div class="vj-inside">${inside}</div>
  </details>`;
  const versions = [
    ['kr92', 'Kirkkoraamattu 1992 (GetBible)', 'Finnish 1992 (GetBible)'],
    ['kr38', 'Kirkkoraamattu 1933/38 (FABC 2020.3)', 'Finnish 1933/38 (FABC 2020.3)'],
    ['eng', 'Englanninkielinen numerointi (SIL)', 'English numbering (SIL)'],
    ['lxx', 'Septuaginta (SIL)', 'Septuagint (SIL)'],
    ['vul', 'Vulgata (SIL)', 'Vulgate (SIL)'],
    ['rso', 'Venäjän ortodoksinen numerointi (SIL)', 'Russian Orthodox numbering (SIL)']
  ];
  const numbers = fold('config',local('Viitteet ja numerointi','References and numbering'),`
    <label for="vj-version">${local('Tarkista luku- ja jaerajat tämän numeroinnin mukaan','Check chapter and verse numbers against')}</label>
    <select id="vj-version" autocomplete="off">
    ${versions.map(([key,f,e])=>`<option value="${key}"${key===(fi?'kr92':'eng')?' selected':''}>${local(f,e)}</option>`).join('\n')}
    </select>
    <p>${local('Voit käyttää suomen- tai englanninkielisiä kirjan nimiä ja lyhenteitä. Erota eri kohdat puolipisteellä. Jos tulkinta jää epäselväksi, saat valita vaihtoehdoista tai korjata viitteen.', 'You can use Finnish or English book names and abbreviations. Separate passages with a semicolon. If a reference is unclear, you can choose a reading or correct it.')}</p>
    ${fold('trials',local('Kokeile muita esimerkkejä','Try more examples'),'<div id="vj-samples" class="vj-samples"></div>')}
    <p>${local('Tunnistin tarkistaa kirjojen nimiä sekä lukujen ja jakeiden numerorajoja. Sama numero voi eri laitoksissa tarkoittaa eri tekstiä. Tarkista omasta laitoksestasi sanamuoto, jakeen mukanaolo ja mahdollinen jako osiin.', 'The tool checks book names and the limits of chapter and verse numbers. The same number can refer to different text in different editions. Check your edition for the wording, whether a verse is present and how it is divided.')}</p>
    <p>${local('Suomalaisissa taulukoissa on 66 kirjaa. Muissa taulukoissa on myös muita kirjoja. Kaikkia nimimuotoja ei tunnisteta. Kirjojen välit noudattavat tässä 66 kirjan luetteloa. Numerointi ei määritä, mitkä kirjat kuuluvat jonkin kirkon Raamattuun.', 'The Finnish tables cover 66 books. The other tables also include additional books. Some names may be unrecognised. Ranges of books here follow the 66-book list. Numbering does not determine which books a church includes in its Bible.')}</p>
    <p>${local('Numerotiedot perustuvat GetBiblen vuoden 1992 aineistoon, HELFI-projektin FABC 2020.3 -tekstilaitokseen ja SIL.Scripturen numerointitaulukoihin. Tunnistin ei sisällä Raamatun tekstiä.', 'Numbering data come from GetBible’s Finnish 1992 edition, HELFI’s FABC 2020.3 Text Edition and the SIL.Scripture tables. The tool includes no Bible text.')}</p>`);
  const how = fold('how',local('Miten tämä toimii?', 'How does this work?'),`
    <p>${local('Et tarvitse aiempaa kokemusta tekoälystä. Kirjoita raamatunviite tai valitse esimerkki. Jos muistat vain sanoja, tapahtuman tai aiheen, valitse ”En tiedä viitettä”.', 'You don’t need any experience with AI. Enter a Bible reference or try the example. If you remember only a few words, a story or a topic, choose “I don’t know the reference”.')}</p>
    <p>${local('Valitse ”Muodosta tutkimusohje”. Saat tekstin, jolla voit pyytää tekoälyä tutkimaan kohtaa. Voit muokata ohjetta ennen kopiointia. Seuraavaksi saat apua myös tekoälypalvelun löytämiseen.', 'Choose “Create a study prompt”. You’ll get a request you can give to an AI to explore the passage. You can edit it before copying it. The next step also shows you how to find an AI chat service.')}</p>
    <p>${local('Sivu käsittelee tietosi selaimessasi. Se ei tallenna niitä eikä lähetä niitä tekoälylle. Jos vaihdat sivun kieltä tai lataat sivun uudelleen, aloitat alusta.', 'This page processes your entries in your browser. It neither saves them nor sends them to an AI service. Changing the page language or reloading starts a new study.')}</p>`);
  const query = code => `<div class="vj-query">
    <label for="vj-query-${code}">${code==='fi'?local('Hakulause suomeksi','Search in Finnish'):local('Hakulause englanniksi','Search in English')}</label>
    <textarea id="vj-query-${code}" readonly rows="2" lang="${code}" spellcheck="false" translate="no">${queries[code]}</textarea>
    ${button('copy-'+code,local('Kopioi hakulause','Copy search query'),'vj-option',` data-search="${code}" aria-describedby="vj-query-${code}"`)}
    <p role="status" class="vj-status"></p></div>`;
  const service = fold('service',local('Mistä löydän tekoälyn?', 'Where can I find an AI chat service?'),`
    <p>${local('Voit etsiä verkosta maksutonta tekoälypalvelua, jota voi käyttää rekisteröitymättä tai kirjautumatta. Kopioi jompikumpi hakulause ja liitä se hakukoneeseen uudessa välilehdessä.', 'You can search the web for a free AI chat service you can use without registering or signing in. Copy either search query and paste it into a search engine in a new tab.')}</p>
    ${query(lang)}${query(fi?'en':'fi')}
    <p>${local('Avaa valitsemasi palvelu uuteen välilehteen. Jos palvelu vaatii kirjautumista tai maksutietoja, voit kokeilla seuraavaa hakutulosta.', 'Open the service in a new tab. If it asks you to sign in or provide payment details, you can try the next search result.')}</p>
    <p>${local('Palaa sitten tänne kopioimaan tutkimusohje. Näin hakulause ei korvaa leikepöydälle kopioimaasi ohjetta. Jaa vain tietoja, jotka haluat antaa palvelulle.', 'Then return here to copy your study prompt. This way the search query won’t replace the prompt on your clipboard. Share only information you want the service to have.')}</p>`);
  const directions = `<ol class="vj-steps">
    <li>${local('Lue ohje. Voit muokata sitä ennen kopiointia.', 'Read the prompt. You can edit it before copying it.')}</li>
    <li>${local('Kopioi ohje. Avaa valitsemasi tekoälypalvelu tai siirry sen välilehteen.', 'Copy the prompt. Open your chosen AI chat service or switch to its tab.')}</li>
    <li>${local('Aloita uusi keskustelu ja liitä ohje viestikenttään.', 'Start a new chat and paste the prompt into the message box.')}</li>
    <li>${local('Tarkista viesti, lähetä se ja odota vastausta. Tarkista tärkeät väitteet ja lähteet itse.', 'Review the message, send it and wait for an answer. Check important claims and sources yourself.')}</li>
  </ol>
  <p class="vj-note">${t(beforePaste[lang])}</p>
  ${fold('paste',local('Miten kopioin ja liitän tekstin?', 'How do I copy and paste?'),`
    <p><strong>${local('Puhelimella','On a phone')}</strong> ${local('Napauta kopiointipainiketta. Jos selain ei salli kopiointia, paina tekstiä pitkään ja valitse tarvittaessa ”Valitse kaikki” ja sitten ”Kopioi”. Paina viestikenttää pitkään ja valitse ”Liitä”.', 'Tap the copy button. If the browser blocks copying, touch and hold the text, choose “Select all” if needed, then “Copy”. Touch and hold the message box and choose “Paste”.')}</p>
    <p><strong>${local('Tietokoneella','On a computer')}</strong> ${local('Napsauta kopiointipainiketta. Jos teksti jää valituksi, kopioi se painamalla Ctrl+C (Macissa ⌘+C). Napsauta viestikenttää ja paina Ctrl+V (Macissa ⌘+V).', 'Click the copy button. If the text remains selected, press Ctrl+C (⌘+C on a Mac). Click the message box and press Ctrl+V (⌘+V on a Mac).')}</p>`)}`;
  const languages = fi ? [['suomeksi','Suomi'],['englanniksi','Englanti'],['ruotsiksi','Ruotsi'],['saksaksi','Saksa']] :
    [['English','English'],['Finnish','Finnish'],['Swedish','Swedish'],['German','German']];
  const format = `<label class="vj-field">${local('Mitä lähteitä haluat käyttää tai rajata pois?', 'Which sources would you like to use or exclude?')}
    <textarea id="vj-sources" rows="2" spellcheck="false" autocomplete="off" placeholder="${local('Esim. alkuperäislähteet ja tutkimuskirjallisuus', 'For example, primary sources and scholarly studies')}"></textarea></label>
    <label class="vj-field">${local('Millaista vastausta toivot?', 'What kind of answer would you like?')}
    <select id="vj-style" autocomplete="off">
    <option value="plain">${local('Perusteellinen ja yleistajuinen', 'Thorough and accessible')}</option>
    <option value="short">${local('Tiivis, tärkeimmät havainnot ensin', 'Concise, key findings first')}</option>
    <option value="academic">${local('Akateeminen, viitteet väitteittäin', 'Academic, with references for each claim')}</option>
    </select></label>
    <label class="vj-field">${local('Vastauksen kieli','Answer language')}
    <select id="vj-lang" autocomplete="off">${languages.map(([v,label])=>`<option value="${v}">${label}</option>`).join('')}</select></label>
    <label class="vj-choice"><input type="checkbox" autocomplete="off" id="vj-checks"><span>${local('Listaa lopuksi, mitä minun kannattaisi tarkistaa itse.', 'End with a list of things I should check myself.')}</span></label>`;
  const more = [
    ['own','Vertaa vastausta omaan käsitykseeni','Compare the answer with my interpretation'],
    ['audit','Tarkista, voinko luottaa vastaukseen','Check whether I can trust the answer'],
    ['compare','Vertaa kahta tai useampaa vastausta','Compare two or more answers'],
    ['other','Pyydä toinen arvio','Ask for a second opinion'],
    ['talk','Tutki yhdessä toisen ihmisen kanssa','Explore the passage with another person'],
    ['more','Etsi uusia kysymyksiä','Find new questions'],
    ['notes','Ota tutkimus talteen','Keep a record of my study']
  ];
  const example = [msg.helpMe+msg.singular+'\n'+msg.example+(fi?' (KR 1992)':' (English numbering)'),
    msg.respond+msg.defaultAnswer+'. '+msg.clear, msg.checkNumbering,
    msg.basicContext,msg.basicFair,msg.sourcesBasic].join('\n\n');
  const answered = local('Saitko jo vastauksen?', 'Already have an answer?');
  const credit = fi
    ? `${link(c.paths.cg,'CG')} laati suomenkielisen mallin. Tekoälyagentti ${link(c.paths.codex,'Codex')} sovitti sen sivustolle, käänsi sen englanniksi ja testasi molemmat versiot (GPT-6.3 Astra, suurin päättelyteho).`
    : `${link(c.paths.cg,'CG')} created the Finnish prototype. ${link(c.paths.codex,'Codex')}, an AI agent, adapted it for this site, translated it into English and tested both versions (GPT-6.3 Astra, Max reasoning effort).`;
  return `<div class="passage" data-depth="basic">
  <p class="question-back">${link(c.paths.perspectives,c.perspectives.heading)}</p>
  <h1>${t(c.passage.heading)}</h1>
  <div id="vj-fallback">
    <p>${local('Viitteiden tunnistamiseen ja omiin valintoihin tarvitaan JavaScript. Voit kopioida tämän esimerkin käsin ja vaihtaa siihen haluamasi raamatunkohdan.', 'Reference checks and custom options need JavaScript. You can copy this example by hand and replace the reference with your own.')}</p>
    <pre translate="no">${t(example)}</pre>
    <p>${t(beforePaste[lang])}</p>
  </div>
  <div id="vj-enhanced" hidden>
    <div id="vj-form" class="vj-screen">
      <p class="vj-intro vj-basic">${local('Pelkkä viite riittää. Saat tutkimusohjeen, jonka voit kopioida tekoälylle.', 'A single reference is enough. Create a study prompt you can copy into an AI chat.')}</p>
      <div class="vj-deep">
        ${button('basic',local('Takaisin perusnäkymään', 'Back to basic study'))}
        <h2>${local('Raamatunkohdan syvätutkimus', 'In-depth Bible study')}</h2>
        <p>${local('Voit muodostaa ohjeen heti. Avaa vain ne kohdat, jotka kiinnostavat sinua.', 'You can create your prompt now. Open only the sections that interest you.')}</p>
      </div>
      <div class="vj-line vj-start">${how}${button('returning',answered,'vj-link')}</div>
      <div class="vj-field" id="vj-ref-group">
        <div class="vj-line">
          <label id="vj-ref-label" for="vj-ref">${t(msg.ref)}</label>
          ${button('example',local('Kokeile esimerkkiä', 'Try an example'),'vj-link vj-small')}
          ${button('clear',local('Tyhjennä kenttä', 'Clear field'),'vj-link vj-small',' hidden')}
        </div>
        <textarea id="vj-ref" rows="1" autocomplete="off" spellcheck="false" placeholder="${t(msg.placeholder)}" required aria-describedby="vj-error vj-mode-memo vj-readout"></textarea>
        <p id="vj-error" class="vj-error" role="alert" hidden></p>
        <p id="vj-mode-memo" class="vj-note" hidden></p>
        <div id="vj-readout"></div>
        <div id="vj-under" class="vj-under">
          ${button('no-ref',t(msg.noRef),'vj-link vj-small',' aria-expanded="false" aria-controls="vj-readout"')}
          ${button('change-mode',t(msg.enterRef),'vj-link vj-small',' hidden')}
        </div>
      </div>
      <div class="vj-field">
        <label for="vj-question"><span id="vj-question-label">${t(msg.question)}</span> <span id="vj-optional">${local('(voit jättää tyhjäksi)','(you can leave this blank)')}</span></label>
        <textarea id="vj-question" rows="1" spellcheck="false" autocomplete="off" aria-describedby="vj-askerr" placeholder="${t(msg.questionExample)}"></textarea>
        <p class="vj-error" id="vj-askerr" role="alert" hidden>${local('Kirjoita aihe tai valitse toinen tapa tutkia kokonaisuutta.', 'Enter a topic or choose another way to explore these passages.')}</p>
      </div>
      <div class="vj-folds vj-basic">
        ${fold('preferences',local('Tarkenna tutkimusta', 'Customise your study'),`<div id="vj-quick"></div><div id="vj-numbers">${numbers}</div>${close}`,'short')}
      </div>
      <div class="vj-folds vj-deep">
        ${fold('text',local('Teksti ja sen tausta','Text and background'),`<div id="vj-text-list"></div><div id="vj-numbers-deep"></div>${close}`,'text-hint')}
        ${fold('interpret',local('Erilaiset tulkinnat','Different interpretations'),`<div id="vj-interpret-list"></div>${close}`,'interpret-hint')}
        ${fold('thinking',local('Päätelmät ja omat oletukseni','Conclusions and my assumptions'),`<div id="vj-thinking-list"></div>${close}`,'thinking-hint')}
        ${fold('format',local('Lähteet ja vastaustapa','Sources and response'),format+close,'format-hint')}
      </div>
      <label class="vj-choice vj-learn">
        <input type="checkbox" id="vj-guide" autocomplete="off">
        <span>${local('Haluan oivaltaa itse.', 'I want to work it out for myself.')}<small>${local('Pyydä tekoälyä opastamaan minua kysymys kerrallaan.', 'Ask the AI to guide me one question at a time.')}</small></span>
      </label>
      <p class="vj-note vj-basic" id="vj-parked" hidden>${local('Syvätutkimuksen lisävalinnat odottavat siellä, kun palaat. Ne jäävät pois tästä ohjeesta.', 'Your extra in-depth choices will be there when you return. They are left out of this prompt.')}</p>
      <div class="vj-actions">
        ${button('build',t(msg.make),'vj-primary')}
        ${button('advanced',local('Siirry syvätutkimukseen', 'Switch to in-depth study'),'vj-link vj-basic')}
      </div>
      <p class="vj-note vj-local">${local('Syötteet käsitellään vain selaimessasi. Sinä päätät, mitä jaat.', 'Your entries stay in this browser. You decide what to share.')}</p>
    </div>
    <div class="vj-screen" id="vj-receipt" hidden>
      ${button('backform',local('Muuta valintoja','Change my choices'))}
      <h2 id="vj-ready-title" tabindex="-1">${t(msg.readyTitle)}</h2>
      <p id="vj-ready-intro"></p>
      <p class="vj-note" id="vj-ready-info"></p>
      <p class="vj-memo" id="vj-own-reminder" hidden>${local('Oma käsityksesi jäi pyynnöstäsi pois tästä ohjeesta. Kun saat vastauksen, voit ottaa käsityksesi mukaan vertailuun.', 'As requested, your interpretation is left out of this prompt. You can compare it with the answer later.')}</p>
      ${service}
      ${directions}
      <div id="vj-primary-output"></div>
      <div id="vj-found-line" hidden>${button('found',local('Löysin viitteen. Jatkan siitä samoilla valinnoilla.', 'I found the reference. Keep my choices and continue.'))}</div>
      ${button('fromresult',local('Siirry samoilla valinnoilla syvätutkimukseen','Keep my choices for an in-depth study'),'vj-link vj-basic')}
      <div class="vj-sep">${button('next',answered,'vj-option')}</div>
    </div>
    <div class="vj-screen" id="vj-after" hidden>
      <button type="button" class="vj-link" id="vj-backresult"><span id="vj-backlabel"></span></button>
      <h2 tabindex="-1">${local('Miten haluaisit jatkaa?', 'How would you like to continue?')}</h2>
      <p id="vj-after-intro"></p>
      <div class="vj-menu">${more.map(([id,f,e])=>button('after-'+id,local(f,e),'vj-option',` data-action="${id}"`)).join('\n')}</div>
    </div>
    <div class="vj-screen" id="vj-continue" hidden>
      ${button('backafter',local('Muut jatkomahdollisuudet', 'Other ways to continue'))}
      <h2 id="vj-subtitle" tabindex="-1"></h2>
      <p id="vj-blurb"></p>
      <div id="vj-branch-fields"></div>
      <div id="vj-extra-output"></div>
    </div>
    <div id="vj-alert" role="status" aria-live="polite" class="visually-hidden"></div>
  </div>
  <p class="vj-note vj-credit">${credit}</p>
  ${contactLink(c)}
</div>`;
}

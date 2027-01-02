// SPDX-License-Identifier: MPL-2.0
import { practice, toolLinks, translationTools } from './translation-text.js';

// Manual prompts remain available if the interactive module cannot run.
function manualPrompts(lang, local, t) {
  const { makePrompt } = translationTools(lang);
  return `<div id="manual">
 <p>${local('Ilman JavaScriptiä voit kopioida alla olevan perusohjeen. Vaihda [kohdekieli] haluamasi kielen nimeksi ja lisää tekstisi otsikoiden alle valitsemassasi tekoälypalvelussa.', 'Without JavaScript, you can copy a basic prompt below. Replace [target language] with the language you want and add your texts under the headings in the AI service you choose.')}</p>
 ${[false, true]
   .map((check) => {
     const prompt = makePrompt({ source: 'auto', target: local('[kohdekieli]', '[target language]'), check, manual: true, level: 'basic' });
     return `<details><summary>${check ? local('Käännöksen tarkistus', 'Check a translation') : local('Kääntäminen', 'Translate a text')}</summary>
 <pre translate="no">${t(prompt)}</pre></details>`;
   })
   .join('\n')}
 </div>`;
}
export function renderTranslation(c, { t, link }) {
  const lang = c.locale,
    routes = toolLinks[lang],
    local = (fi, en) => (lang === 'fi' ? fi : en);
  const cg = link(c.paths.cg, 'CG'),
    cx = link(c.paths.codex, 'Codex');
  const credit = local(
    cg +
      ' laati suomenkielisen mallin. Tekoälyagentti ' +
      cx +
      ' sovitti työkalut sivustolle, käänsi ne englanniksi ja testasi molemmat kieliversiot (GPT-6.3 Astra, suurin päättelyteho).',
    cg +
      ' created the Finnish prototype. ' +
      cx +
      ', an AI agent, adapted both tools for this site, translated them into English and tested both language versions (GPT-6.3 Astra, Max reasoning effort).'
  );
  return `<div class="translation">
 <p class="question-back" id="${routes.home.slice(1)}">${link(c.paths.home + '#entry-translation-help', c.home.reflection)}</p>
 <h1 id="title" tabindex="-1">${t(c.translation.heading)}</h1>
 <div id="interactive" hidden>
<div class="hero" id="heading">
  <div>
    <p>${local('Valitse työkalu ja kokoa ohje, jonka voit antaa tekoälylle. Kumpaakin työkalua voi kokeilla esimerkillä.', 'Choose a tool to build a prompt for an AI assistant. You can try either tool with an example.')}</p></div>
  <svg class="art" aria-hidden="true" viewBox="0 0 178 130" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="92" cy="111" rx="74" ry="7" fill="var(--pale)" stroke="none"/>
    <g transform="rotate(-11 59 61)" stroke-width="1.55">
      <path d="M22 18Q22 14 26 14H83L97 29V103Q97 107 93 107H26Q22 107 22 103Z" fill="var(--white)"/>
      <path d="M82 14V27Q82 30 85 30H97" fill="var(--pale)"/>
      <path d="M33 31H65M33 39H73M33 47H62M33 55H77M33 63H65M33 71H74M33 79H57M33 87H50" stroke-opacity=".63"/>
      <path d="M30 50H59" stroke="var(--gold)" stroke-width="2"/>
    </g>
    <g transform="rotate(6 106 64)" stroke-width="1.65">
      <rect x="61" y="23" width="79" height="89" rx="4" fill="var(--white)"/>
      <path d="M74 39H101M74 48H126M74 57H121M74 66H111M74 75H124M74 84H102M74 93H111" stroke-opacity=".65"/>
      <path d="M89 69h20m-36 18h24" stroke="var(--gold)" stroke-width="2"/>
      <path d="M115 35l4 4 8-10" stroke="var(--green)" stroke-width="2.4"/>
    </g>
    <g transform="rotate(34 144 66)" stroke-width="1.5"><rect x="137" y="20" width="13" height="72" rx="2" fill="var(--honeypaper)"/>
      <path d="M137 92l6.5 16 6.5-16M137 31h13m-13 4h13m-6.5 0v57" fill="var(--white)"/>
      <path d="M141 102l2.5 6 2.5-6Z" fill="currentColor"/></g>
  </svg>
</div>
<section id="home" aria-labelledby="title">
  <h2 class="questionTitle">${local('Mitä haluat tehdä?', 'What would you like to do?')}</h2>
  <div class="routes" id="toolChoices">
    <a class="path toolChoice" id="${routes.translation.slice(1)}" href="${routes.translation}">
    <span class="disc"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h15M10.5 3v4M15 7c-.8 5-4 9.5-11.2 13M6 11c1.7 4 5.2 7.2 8.5 8.4M15 28l6.5-16L28 28M17.5 22h8"/></svg></span>
    <span><b>${local('Haluan kääntää tekstin', 'Translate a text')}</b><small>${local('Pyydä tekoälyltä käännös ja perustelut epävarmoille sanavalinnoille.', 'Ask AI for a translation and an explanation of any uncertain word choices.')}</small></span>
    <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>
  </a>
    <a class="path toolChoice" id="${routes.review.slice(1)}" href="${routes.review}">
    <span class="disc"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M15 25.8C12 23 7 22.7 3 23V5c4-.5 9 0 12 3 4-3 8-3.5 13-3v9M15 8v17M6.5 10c1.8-.2 3.5.2 5 1M6.5 14.5c2-.2 3.6.1 5 .9M19 11l5-1M19 22l3.5 3.5L30 17"/></svg></span>
    <span><b>${local('Haluan tarkistaa käännöksen', 'Check a translation')}</b><small>${local('Pyydä tekoälyä vertaamaan käännöstä alkuperäiseen tekstiin. Onko merkitys säilynyt?', 'Ask AI to compare a translation with the original. Does it convey the same meaning?')}</small></span>
    <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>
  </a>
  </div>
  <details id="howItWorks" class="inside copyHelp"><summary>${local('Mitä ohjeella tehdään?', 'What do I do with a prompt?')}</summary>
    <p>${local('Ohje on teksti, jonka voit liittää tekoälyn viestikenttään. Siinä voi lukea vaikkapa näin.', 'A prompt is a message you can paste into an AI chat. Here’s one example.')}</p>
    <blockquote>${local('Vertaa käännöstä alkutekstiin. Tarkista erityisesti, kuka tekee mitä ja kenelle.', 'Compare the translation with the original. Pay particular attention to who does what to whom.')}</blockquote>
    <p>${local('Tämä sivu kokoaa pyynnön valintojesi perusteella. Saat lopuksi vaiheittaiset ohjeet kopioimiseen, lähettämiseen ja vastauksen arviointiin.', 'This page builds your prompt from your choices. At the end you’ll get step-by-step help with copying it, sending it and assessing the answer.')}</p></details>
  <p class="hint privacy">${local('Sivu ei lähetä mitään tekoälylle. Päätät itse, käytätkö ohjetta.', 'This page sends nothing to an AI service. You decide whether to use the prompt.')}</p>
</section>
<section id="toolStart" hidden aria-labelledby="toolTitle">
  <a href="${routes.home}" class="both"><span aria-hidden="true">←</span> ${local('Molemmat työkalut', 'Both tools')}</a>
  <h2 id="toolTitle" tabindex="-1">${local('Kääntäminen', 'Translate a text')}</h2>
  <p class="lead" id="toolIntro"></p>
  <h3 class="questionTitle">${local('Mistä haluat aloittaa?', 'Where would you like to start?')}</h3>
  <div class="routes">
    <button type="button" id="try" class="path primary"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M12 6C9 4.1 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-.9-10 1Z"/><path d="M12 6v14"/></svg><span><b>${local('Kokeilen esimerkillä', 'Try an example')}</b><small id="sampleDescription">${local('Näet valmiin mallin ilman tekoälyä.', 'See a sample answer without using AI.')}</small></span></button>
    <button type="button" id="useOwn" class="path"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8M8 16l1-4L19 2l3 3-10 10-4 1Z"/></svg><span><b>${local('Käytän omaa tekstiä', 'Use my own text')}</b><small id="ownDescription">${local('Voit liittää tekstisi heti tai tehdä pelkän ohjeen ja lisätä tekstisi myöhemmin.', 'Paste your text now or make a prompt and add the text later.')}</small></span></button>
  </div>
  <button type="button" class="link" id="resumeCheck" hidden>${local('Jatka viimeisintä kääntämisestä aloitettua tarkistusta', 'Resume the last check started from a translation')}</button>
  <p class="hint privacy">${local('Sivu kokoaa ohjeen selaimessasi. Päätät itse, lähetätkö sen tekoälylle.', 'This page builds the prompt in your browser. You decide whether to send it to an AI service.')}</p>
</section>
<nav id="trail" aria-label="${local('Vaiheissa liikkuminen', 'Move between steps')}" hidden>
  <div class="flowHead"><button type="button" id="back" class="link">${local('Takaisin', 'Back')}</button><span id="stepName"></span><button type="button" id="homeLink" class="link">${local('Alkuun', 'Start')}</button></div>
  <div id="track" aria-hidden="true"></div>
</nav>
<div id="settings">
  <section class="page" id="intro" hidden>
    <h2 tabindex="-1" id="introTitle">${local('Kenelle julistetaan?', 'Who is the proclamation addressed to?')}</h2>
    <p id="introLead" class="lead"></p>
    <div id="verseCard">
      <p id="verseLabel" class="eyebrow">${local('Harjoitussuomennos · 1. Joh. 1:2', 'Practice translation · 1 John 1:2')}</p>
      <p id="draft" hidden class="quote">${t(practice[lang].draft)}</p>
      <p class="quote" id="reading"></p>
    </div>
    <div id="greekHere"><details id="sample"><summary id="greekSummary">${local('Katso alkutekstiä ja sanojen merkityksiä', 'See the original and what the words mean')}</summary>
        <p id="verse" lang="grc" translate="no">${t(practice.verse)}</p>
        <div class="verseHelp">
          <details id="translit">
            <summary>${local('Näytä teksti latinalaisin kirjaimin', 'Show the text in Latin letters')}</summary>
            <p class="latin" lang="grc-Latn">kai hē zōē ephanerōthē, kai heōrakamen kai martyroumen kai apangellomen hymin tēn zōēn tēn aiōnion hētis ēn pros ton patera kai ephanerōthē hēmin</p>
            <p class="hint">${local('Translitterointi auttaa tunnistamaan sanat. Painomerkkejä ei ole merkitty. Pitkiä vokaaleja kuvaavat ē ja ō.', 'The transliteration helps you identify the words. It omits accent marks. The letters ē and ō represent long vowels.')}</p>
          </details>
          <details id="gloss">
            <summary>${local('Näytä jakeen sanat ja niiden merkitykset', 'Show the words in the verse and their meanings')}</summary>
            <p class="hint">${local('Sanat ovat jakeen mukaisessa järjestyksessä. Vastineet kuvaavat niiden merkitystä tässä yhteydessä.', 'The words appear in the order of the verse. The translations give their meaning in this context.')}</p>
            <dl class="words">
              <div><dt><bdi lang="grc">καὶ ἡ ζωὴ</bdi><small lang="grc-Latn">kai hē zōē</small></dt><dd>${local('ja elämä', 'and life')}</dd></div>
              <div><dt><bdi lang="grc">ἐφανερώθη</bdi><small lang="grc-Latn">ephanerōthē</small></dt><dd>${local('tuli ilmi, tuli näkyviin', 'was revealed, became visible')}</dd></div>
              <div><dt><bdi lang="grc">καὶ ἑωράκαμεν</bdi><small lang="grc-Latn">kai heōrakamen</small></dt><dd>${local('ja olemme nähneet', 'and we have seen')}</dd></div>
              <div><dt><bdi lang="grc">καὶ μαρτυροῦμεν</bdi><small lang="grc-Latn">kai martyroumen</small></dt><dd>${local('ja todistamme', 'and we testify')}</dd></div>
              <div><dt><bdi lang="grc">καὶ ἀπαγγέλλομεν</bdi><small lang="grc-Latn">kai apangellomen</small></dt><dd>${local('ja julistamme, ilmoitamme', 'and we proclaim, we announce')}</dd></div>
              <div><dt><bdi lang="grc">ὑμῖν</bdi><small lang="grc-Latn">hymin</small></dt><dd>${local('teille', 'to you')}</dd></div>
              <div><dt><bdi lang="grc">τὴν ζωὴν τὴν αἰώνιον</bdi><small lang="grc-Latn">tēn zōēn tēn aiōnion</small></dt><dd>${local('ikuista elämää', 'the eternal life')}</dd></div>
              <div><dt><bdi lang="grc">ἥτις ἦν πρὸς τὸν πατέρα</bdi><small lang="grc-Latn">hētis ēn pros ton patera</small></dt><dd>${local('joka oli Isän luona', 'that was with the Father')}</dd></div>
              <div><dt><bdi lang="grc">καὶ ἐφανερώθη</bdi><small lang="grc-Latn">kai ephanerōthē</small></dt><dd>${local('ja tuli ilmi, tuli näkyviin', 'and was revealed, became visible')}</dd></div>
              <div><dt><bdi lang="grc">ἡμῖν</bdi><small lang="grc-Latn">hēmin</small></dt><dd>${local('meille', 'to us')}</dd></div>
            </dl>
          </details>
          <details id="source">
            <summary>${local('Näytä alkutekstin lähde', 'Show the source of the Greek text')}</summary>
            <p>${local('Ensimmäinen Johanneksen kirje 1:2. Kreikankielinen teksti on Westcottin ja Hortin laitoksesta vuodelta 1881. Jakeen lopun välimerkit on jätetty pois.', 'First Letter of John 1:2. The Greek text comes from Westcott and Hort’s 1881 edition. The punctuation at the end of the verse has been omitted.')}</p>
            <p><a href="https://biblehub.com/texts/1_john/1-2.htm" target="_blank" rel="noopener noreferrer">${local('Kreikankieliset laitokset rinnakkain (Bible Hub)', 'Compare Greek editions (Bible Hub)')}</a></p>
            <p><a href="https://biblehub.com/text/1_john/1-2.htm" target="_blank" rel="noopener noreferrer">${local('Sanojen muodot ja merkitykset (Bible Hub)', 'Word forms and meanings (Bible Hub)')}</a></p>
            <p class="hint">${local('Linkit avautuvat uuteen välilehteen. Selitykset ovat englanniksi.', 'Both links open in a new tab.')}</p>
          </details>
        </div>
      </details></div>
    <p class="intent" id="exampleGoal"></p>
    <div class="do"><button type="button" id="toModel">${local('Katso mallivastaus', 'See a sample answer')}</button></div>
  </section>
  <section id="material" class="page" hidden>
    <h2 tabindex="-1" id="materialTitle">${local('Haluatko liittää tekstisi nyt?', 'Would you like to add your text now?')}</h2>
    <p class="lead" id="materialIntro"></p>
    <p id="handoffHint" class="intent" hidden></p>
    <div class="dataRow">
      <div class="inputBar"><label class="lbl" for="original">${local('Alkuperäinen teksti', 'Original text')}</label><span class="meter" id="originalCount"></span></div>
      <textarea autocomplete="off" rows="5" id="original" dir="auto" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${local('Liitä tai kirjoita alkuperäinen teksti tähän.', 'Paste or type the original here.')}"></textarea>
    </div>
    <div class="dataRow" id="translatedRow">
      <div class="inputBar"><label class="lbl" for="translated">${local('Tarkistettava käännös', 'Translation to check')}</label><span class="meter" id="translatedCount"></span></div>
      <textarea autocomplete="off" rows="5" id="translated" dir="auto" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${local('Liitä tähän saman kohdan käännös.', 'Paste the translation of the same passage here.')}"></textarea>
    </div>
    <p class="hint" id="onlyHere">${local('Tämä työkalu käsittelee tekstit selaimessasi. Se ei lähetä niitä minnekään. Säilytä alkuperäiset tekstit myös omalla laitteellasi.', 'This tool handles your texts in your browser. It doesn’t send them anywhere. Keep your own copies on your device.')}</p>
    <div class="intent" id="dataPlan"><b>${local('Mitä viestiin tulee?', 'What will the message include?')}</b><p id="dataEffect" role="status"></p></div>
    <div class="do"><button type="button" id="acceptMaterial">${local('Jatka tekstilajin valintaan', 'Choose the type of text')}</button><button type="button" id="customise" class="link" hidden>${local('Käy valinnat läpi', 'Review my choices')}</button><button type="button" id="onlyPrompt" class="link" hidden>${local('Käytä pelkkää ohjetta', 'Use the prompt alone')}</button></div>
    <details class="inside copyHelp" id="longHelp"><summary>${local('Entä jos teksti on pitkä?', 'What if the text is long?')}</summary>
      <p id="longHint"></p>
      <p>${local('Valitse myöhemmin lisätoiveista', 'Under additional requests, select')} <i>${local('Käsittelen pitkää tekstiä osissa.', 'I’m working on a long text in sections.')}</i> ${local('Silloin tekoälyltä pyydetään lyhyt muistio seuraavaa osaa varten.', 'This asks the AI assistant to write a short note for the next section.')}</p>
    </details>
  </section>
  <section class="page" id="textType" hidden>
    <h2 tabindex="-1" id="genreTitle">${local('Millaista tekstiä käsittelet?', 'What kind of text are you working on?')}</h2>
    <p id="genreHelp" class="lead">${local('Valitse yksi tai useampi tekstilaji. Jos et ole varma, voit jatkaa valitsematta mitään.', 'Choose one or more types. If you’re unsure, you can continue without choosing any.')}</p>
    <fieldset id="genre" aria-labelledby="genreTitle" aria-describedby="genreHelp">
      <div class="genreGrid">
        <label class="check"><input autocomplete="off" type="checkbox" id="general">${local('Yleiskielistä', 'General')}</label>
        <label class="check"><input autocomplete="off" type="checkbox" id="theology">${local('Teologista', 'Theological')}</label>
        <label class="check"><input autocomplete="off" type="checkbox" id="history">${local('Historiallista', 'Historical')}</label>
        <label class="check"><input autocomplete="off" type="checkbox" id="literature">${local('Kaunokirjallista', 'Literary')}</label>
        <label class="check"><input autocomplete="off" type="checkbox" id="science">${local('Tieteellistä', 'Scientific')}</label>
        <label class="check"><input autocomplete="off" type="checkbox" id="technical">${local('Teknistä', 'Technical')}</label>
        <label class="check"><input autocomplete="off" type="checkbox" id="other">${local('Muunlaista', 'Other')}</label>
      </div>
      <div id="forOther" hidden><label class="lbl" for="customGenre">${local('Miten kuvailisit tekstiäsi?', 'How would you describe your text?')} <span class="optional">${local('(voit jättää tyhjäksi)', '(optional)')}</span></label>
        <input autocomplete="off" id="customGenre" maxlength="160" type="text" spellcheck="false" placeholder="${local('Esim. seurakuntalehden pääkirjoitus', 'For example, an editorial in a parish magazine')}"></div>
    </fieldset>
    <div class="intent" id="genreInfo"><b>${local('Näin valinta vaikuttaa', 'How this affects the prompt')}</b>
      <div id="genreEffect" role="status" aria-atomic="true"></div></div>
    <div class="do"><button type="button" id="toLanguages">${local('Jatka kielivalintaan', 'Choose the languages')}</button></div>
  </section>
  <section class="page" id="languages" hidden>
    <h2 tabindex="-1" id="langTitle">${local('Mitkä ovat tekstien kielet?', 'What languages are the texts in?')}</h2>
    <p class="lead" id="langLead"></p>
    <div class="grid langs">
      <div><label class="lbl" for="src">${local('Mistä kielestä?', 'From which language?')}</label><div class="select"><select autocomplete="off" id="src" required></select></div>
        <input autocomplete="off" type="text" spellcheck="false" id="srcOther" aria-label="${local('Kirjoita alkukieli', 'Enter the source language')}" placeholder="${local('Kirjoita alkukieli', 'Enter the source language')}" maxlength="70" hidden disabled></div>
      <div><label class="lbl" for="dst">${local('Mille kielelle?', 'Into which language?')}</label><div class="select"><select autocomplete="off" id="dst" required></select></div>
        <input autocomplete="off" type="text" spellcheck="false" id="dstOther" aria-label="${local('Kirjoita kohdekieli', 'Enter the target language')}" placeholder="${local('Kirjoita kohdekieli', 'Enter the target language')}" maxlength="70" hidden disabled></div>
    </div>
    <p class="err" role="alert" id="error" hidden></p>
    <div id="langPanel" class="intent" aria-live="polite"><b>${local('Näin valinta vaikuttaa', 'How this affects the prompt')}</b><p id="langEffect"></p></div>
    <div id="ownFi"><details id="fiPanel" class="inside">
        <summary><span>${local('Miten suomen päätteet huomioidaan?', 'How does the prompt handle Finnish word endings?')}</span></summary>
        <p id="fiRule"></p>
        <div class="fiTry">
          <h3>${local('Kenen terveiset?', 'Whose greetings?')}</h3>
          <p>${local('Kokeile, miten kahden omistusliitteen vaihtaminen vaikuttaa virkkeen merkitykseen.', 'Try swapping two possessive suffixes and see how the meaning changes.')}</p>
          <div id="fiPair" aria-live="polite" aria-atomic="true">
            <p lang="fi" translate="no" class="fiQuote">Lähetä<strong>mme</strong> terveise<mark id="fiGreeting">mme</mark> seurakunna<span class="fiCase">lle</span><mark id="fiParish">nne</mark>.</p>
            <dl class="fiRoles">
              <div><dt>${local('Kuka lähettää?', 'Who sends the greetings?')}</dt><dd>${local('Me.', 'We do.')}</dd></div>
              <div><dt>${local('Kenen terveiset?', 'Whose greetings?')}</dt><dd id="fiWhose">${local('Meidän.', 'Ours.')}</dd></div>
              <div><dt>${local('Kenelle?', 'To whom?')}</dt><dd id="fiWhom">${local('Teidän seurakunnallenne.', 'To your congregation.')}</dd></div>
            </dl>
          </div>
          <button type="button" class="smallAction" id="fiSwap" aria-controls="fiPair"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h17l-4-4M21 16H4l4 4"/></svg><span id="fiSwapText">${local('Vaihda omistusliitteet', 'Swap the possessive suffixes')}</span></button>
          ${local('<p class="fiExplain">Sanan <i>lähetämme</i> persoonapääte <b>‑mme</b> kertoo, että me lähetämme. Sijapääte <b>‑lle</b> osoittaa tässä, että vastaanottaja on seurakunta. Kumpikin pysyy paikallaan.</p>', '<p class="fiExplain">In <i lang="fi">lähetämme</i> (we send), the personal ending <b lang="fi">‑mme</b> tells us who is sending the greetings. The case ending <b lang="fi">‑lle</b> identifies the congregation as the recipient. Both endings stay in place.</p>')}
          ${local('<p class="fiExplain">Vain alleviivatut omistusliitteet <b>‑mme</b> ja <b>‑nne</b> vaihtavat paikkaa. Ne kertovat, kenen terveiset välitämme ja kenen seurakunnalle.</p>', '<p class="fiExplain">Only the underlined possessive suffixes <b lang="fi">‑mme</b> and <b lang="fi">‑nne</b> swap places. They tell us whose greetings we’re sending and whose congregation will receive them.</p>')}
        </div>
        <details id="fiMore">
          <summary>${local('Mitä muuta sanamuoto voi kertoa?', 'What else can a word form tell us?')}</summary>
          ${local('<p><b>Meille vai teille?</b> Vertaa muotoja <i>mei‑lle</i> ja <i>tei‑lle</i>. Persoona selviää sanan alkuosasta. Sijapääte on molemmissa <i>‑lle</i>. Vertaa myös ilmauksia <i>meille kerrottiin teistä</i> ja <i>teille kerrottiin meistä</i>. Kertojaa ei nimetä kummassakaan.</p>', '<p><b>To us or to you?</b> Compare <i lang="fi">mei‑lle</i> and <i lang="fi">tei‑lle</i>. The stem tells you which group is meant. Both words have the same case ending, <i lang="fi">‑lle</i>. Compare <i lang="fi">meille kerrottiin teistä</i> (we were told about you) with <i lang="fi">teille kerrottiin meistä</i> (you were told about us). Neither sentence tells us who did the telling.</p>')}
          ${local('<p><b>Tultuamme</b> voi tarkoittaa esimerkiksi <i>kun olimme tulleet</i>. Omistusliite kertoo tässä, kuka tuli.</p>', '<p><b lang="fi">Tultuamme</b> can mean <i lang="fi">kun olimme tulleet</i> (after we had arrived). Here the possessive suffix tells us who arrived.</p>')}
          ${local('<p><b>Ilmoitamme.</b> Vertaa muotoja <i>hän ilmoittaa</i> ja <i>me ilmoitamme</i>. Kun erotat jälkimmäisestä päätteen <i>‑mme</i>, jäljelle jää <i>ilmoita‑</i> yhdellä t-kirjaimella. Tätä vaihtelua kutsutaan astevaihteluksi.</p>', '<p><b lang="fi">Ilmoitamme</b> means “we announce”. Compare <i lang="fi">hän ilmoittaa</i> (he or she announces) with <i lang="fi">me ilmoitamme</i> (we announce). Remove <i lang="fi">‑mme</i> from the latter and the stem is <i lang="fi">ilmoita‑</i>, with one t. This alternation is called consonant gradation.</p>')}
          ${local('<p><b>Kiitos kirjeestänne.</b> Kirjoittaja voi kiittää useita ihmisiä tai teititellä yhtä. Pelkkä <i>‑nne</i> ei ratkaise asiaa. Jos kyse on suomennoksesta, tarkista alkuperäisestä tekstistä, keitä puhutellaan.</p>', '<p><b lang="fi">Kiitos kirjeestänne</b> means “Thank you for your letter.” The writer may be addressing several people or one person formally. The suffix <i lang="fi">‑nne</i> alone doesn’t settle it. If you’re reading a Finnish translation, check the original to see who is being addressed.</p>')}
          <p class="hint">${local('Lisätietoa Kielitoimiston ohjepankissa', 'More from the Finnish language office (in Finnish)')}</p>
          <p class="fiLinks"><a href="https://kielitoimistonohjepankki.fi/ohje/omistusliitteet/" target="_blank" rel="noopener noreferrer">${local('Omistusliitteet', 'Possessive suffixes')}</a> <a href="https://kielitoimistonohjepankki.fi/ohje/teitittely-oletteko-kokeillut-tata/" target="_blank" rel="noopener noreferrer">${local('Teitittely', 'Formal address')}</a></p>
        </details>
        <details id="fiText">
          <summary>${local('Näytä ohjeeseen tuleva lisäys', 'Show the additional instructions in the prompt')}</summary>
          <p id="fiPreview"></p>
        </details>
        <p class="hint fiEnd">${local('Kokeilu ei muuta valintojasi. Terveisiä koskevat virkkeet jäävät tälle sivulle.', 'This exercise leaves your choices unchanged. The sentences about greetings stay on this page.')}</p>
      </details></div>
    <div class="do"><button type="button" id="toLength">${local('Valitse vastauksen laajuus', 'Choose how much detail you want')}</button></div>
  </section>
  <section class="page" id="length" hidden>
    <h2 tabindex="-1" id="sizeTitle">${local('Kuinka paljon haluat lukea?', 'How much would you like to read?')}</h2>
    <p class="lead" id="sizeLead"></p>
    <fieldset id="levels" aria-describedby="lengthHint">
      <legend class="sr">${local('Vastauksen laajuus', 'Length of the answer')}</legend>
      <div class="lengthChoices">
        <label><input autocomplete="off" type="radio" name="level" value="basic" checked>${local('Lyhyt', 'Brief')}</label>
        <label><input autocomplete="off" type="radio" name="level" value="focus">${local('Tarkennettu', 'Focused')}</label>
        <label><input autocomplete="off" type="radio" name="level" value="all">${local('Yksityiskohtainen', 'Detailed')}</label>
      </div>
      <p class="hint" id="lengthHint" role="status"></p>
    </fieldset>
    <div id="demo" hidden>
      <div id="demoOutput">
        <p id="demoCaption" class="eyebrow"></p>
        <div id="demoCheck">
          <h3 id="demoCheckTitle">${local('Kaksi korjausta', 'Two corrections')}</h3>
          ${local('<p id="demoWrong">…julistamme <del>meille</del> <ins>teille</ins> ikuista elämää, joka oli Isän luona ja tuli ilmi <del>teille</del> <ins>meille</ins>.</p>', '<p id="demoWrong">…we proclaim <del>to us</del> <ins>to you</ins> the eternal life that was with the Father and was revealed <del>to you</del> <ins>to us</ins>.</p>')}
          <p id="demoReason">${local('Julistus on osoitettu teille', 'The proclamation is addressed to you')} (<span lang="grc">ὑμῖν</span>). ${local('Elämä tuli ilmi meille', 'Life was revealed to us')} (<span lang="grc">ἡμῖν</span>).</p>
        </div>
        <div id="demoTranslation" hidden>
          <h3>${local('Yksi mahdollinen suomennos', 'One possible English translation')}</h3>
          <p class="quote" id="cleanText">${t(practice[lang].clean)}</p>
          <div id="annotated" hidden><h4>${local('Suomennos viitteineen', 'Translation with numbered notes')}</h4><p class="quote" id="markedText"></p></div>
        </div>
        <div id="demoRefs" hidden>
          <h4 id="refTitle">${local('Tärkeimmät henkilöviittaukset', 'Key references to people')}</h4>
          <dl id="demoList"></dl>
        </div>
        <div id="demoStructure" hidden>
          <h4>${local('Sanojen rakenne', 'Word structure')}</h4>
          <p id="structureIntro"></p>
          <dl id="wordList"></dl>
          <p class="hint">${local('Tarkista etenkin, mihin vartalo päättyy ja mistä pääte alkaa. Sanan voi jakaa väärästäkin kohdasta, vaikka osista saisi kootuksi saman sanan.', 'Look at the whole expression. English often uses separate words where a Greek ending tells us who is acting.')}</p>
        </div>
      </div>
      <p class="hint" id="demoNote">${local('Tämä on etukäteen kirjoitettu malli. Tekoälyn vastaus voi olla erilainen.', 'This sample was written in advance. An AI assistant may answer differently.')}</p>
      <button type="button" class="smallAction" id="compare">${local('Kokeile korjattua suomennosta', 'Try the corrected translation')}</button>
    </div>
    <div id="ownEffect" class="intent"><b>${local('Mitä tekoälyä pyydetään tekemään?', 'What does the prompt ask the AI assistant to do?')}</b><p id="ownImpact"></p></div>
    <p id="sameCheck">${local('Myös lyhyessä vastauksessa tekoälyä pyydetään tarkistamaan, kuka tekee mitä ja kenelle.', 'Even for a brief answer, the prompt asks the assistant to check who does what to whom.')}</p>
    <div class="do" id="sizeActions">
      <button type="button" id="sampleBuild">${local('Katso valmista ohjetta', 'See the finished prompt')}</button>
      <button type="button" id="toExtras">${local('Jatka lisätoiveisiin', 'Continue to additional requests')}</button>
    </div>
    <p class="hint" id="finishIntro">${local('Jos halusit vain tutustua, voit lopettaa tähän.', 'If you just wanted to try the example, you can stop here.')} <button type="button" id="fromDemo" class="link">${local('Käytän omaa tekstiä', 'Use my own text')}</button></p>
    <details id="why" class="inside"><summary>${local('Miten valinta näkyy ohjeessa?', 'How does my choice appear in the prompt?')}</summary>
      <p>${local('Ote tekoälylle annettavasta ohjeesta', 'An excerpt from your prompt')}</p>
      <blockquote id="chosenWords"></blockquote>
      <p class="hint">${local('Tämä on pyyntö. Tekoäly voi silti vastata toisin.', 'This is a request. The AI assistant may still respond differently.')}</p>
    </details>
    <div id="peopleHere"><details class="inside copyHelp" id="whatPeople"><summary>${local('Miten henkilöviittaukset tarkistetaan?', 'How does the prompt check references to people?')}</summary>
        <p>${local('Tekoälyä pyydetään selvittämään, kuka puhuu, ketä puhutellaan ja kenestä puhutaan. Se vertaa näitä tietoja alkutekstissä ja käännöksessä. Myös puhujan vaihdokset ja omistussuhteet tarkistetaan.', 'It asks the assistant to identify who is speaking, who is being addressed and who is being discussed in both texts. It also asks about changes of speaker and who owns what.')}</p>
        <p>${local('Suomen sanassa', 'The Finnish word')} <i lang="fi">kirjoitamme</i> ${local('on jo mukana', '(we write) already conveys')} <i>${local('me', 'we')}</i>${local('. Sanassa', '. The word')} <i lang="fi">kirjeenne</i> ${local('on mukana', '(your letter) already conveys')} <i>${local('teidän', 'your')}</i>${local('. Erillistä pronominia ei aina tarvita.', '. A separate pronoun isn’t always necessary.')}</p>
        <p>${local('Tekoälyä pyydetään arvioimaan puhuttelua alkukielen ja tekstin syntyajan perusteella. Jos esimerkiksi', 'The prompt asks the assistant to consider how people addressed one another in the original language at the time of writing. If a pronoun such as')} <i>${local('hän', 'she')}</i> ${local('voi tarkoittaa kahta eri ihmistä, tekoälyä pyydetään näyttämään, mitä kumpikin tulkinta muuttaisi. Jos asiaa ei voi ratkaista, sen pitää kertoa, mikä jäi auki.', 'could refer to two people, the assistant should show how each reading affects the meaning and explain what remains uncertain.')}</p>
      </details></div><div id="sampleFi"></div>
  </section>
  <section class="page" id="extras" hidden>
    <h2 tabindex="-1">${local('Onko sinulla lisätoiveita?', 'Do you have any other requests?')}</h2>
    <p class="lead" id="extraIntro"></p>
    <fieldset id="wishes">
      <legend class="sr">${local('Lisätoiveet tekoälylle', 'Additional requests for the AI assistant')}</legend>
      <label class="check" id="grammarChoice"><input autocomplete="off" type="checkbox" id="grammar" aria-describedby="grammarCaution"><span><b>${local('Näytä myös sanojen kieliopillinen rakenne.', 'Show how words are formed.')}</b><small id="grammarCaution">${local('Tekoäly voi ymmärtää sanan merkityksen oikein ja silti erehtyä sen rakenteesta.', 'AI can get a word’s meaning right and still get its structure wrong.')}</small></span></label>
      <label class="check" id="noteChoice" hidden><input autocomplete="off" type="checkbox" id="notes"><span><b>${local('Lisää käännökseen numeroidut viitteet.', 'Add numbered notes to the translation.')}</b><small>${local('Saat myös puhtaan tekstin ilman viitenumeroita.', 'You’ll also get a clean copy without numbers.')}</small></span></label>
      <label class="check"><input autocomplete="off" type="checkbox" id="voice"><span><b>${local('Huomioi myös kirjoittajan tyyli.', 'Pay attention to the writer’s style.')}</b><small>${local('Tekoälyä pyydetään kiinnittämään huomiota tekstin sävyyn ja sanaleikkeihin.', 'Ask the assistant to consider tone and wordplay.')}</small></span></label>
      <label class="check"><input autocomplete="off" type="checkbox" id="terms"><span><b>${local('Kokoa sanasto.', 'Make a glossary.')}</b><small>${local('Tekoälyltä pyydetään luettelo tärkeistä sanoista ja niiden käännöksistä.', 'Ask for a list of key terms and their translations.')}</small></span></label>
      <label class="check"><input autocomplete="off" type="checkbox" id="long"><span><b>${local('Käsittelen pitkää tekstiä osissa.', 'I’m working on a long text in sections.')}</b><small>${local('Pyydät seuraavaa osaa varten lyhyen muistion siitä, mihin jäitte ja mitä sovitte.', 'Ask for a short note on where you left off and what you agreed, ready for the next section.')}</small></span></label>
    </fieldset>
    <p id="exampleNotes" class="hint" hidden></p>
    <div id="freeWish">
      <label for="own" class="lbl">${local('Lisäohje omin sanoin', 'An instruction in your own words')}</label>
      <p id="freeHelp" class="hint">${local('Kirjoittamasi lisäohje liitetään pyyntöön sellaisenaan. Voit jättää kentän tyhjäksi.', 'Your instruction will be included as written. You can leave this field blank.')}</p>
      <textarea autocomplete="off" id="own" aria-describedby="freeHelp" rows="3" placeholder="${local('Esimerkiksi ”Säilytä henkilöiden nimet alkuperäisessä muodossaan.”', 'For example, “Keep the characters’ names in their original form.”')}" maxlength="2400" spellcheck="false"></textarea>
    </div>
    <div class="do"><button type="button" id="build">${local('Muodosta ohje', 'Build my prompt')}</button></div>
  </section>
</div>
<section class="page" id="result" hidden>
  <h2 id="outTitle" tabindex="-1">${local('Ohje on valmis', 'Your prompt is ready')}</h2>
  <p id="readyLead" class="lead"></p>
  <div id="recap" class="panel"><dl id="summaryList"></dl></div>
  <div id="editDataBar"><button type="button" class="link" id="editData">${local('Muuta tekstejä', 'Edit texts')}</button></div>
  <p class="hint" id="editStatus" role="status"></p>
  <details id="editor"><summary>${local('Lue ja muokkaa koko viestiä', 'Read and edit the full message')}</summary>
    <p class="hint">${local('Kopioitavaksi tulee kaikki alla oleva teksti. Tässä tehdyt muutokset koskevat tätä viestiä. Ne eivät muuta alussa antamiasi tekstejä.', 'Everything below will be copied. Changes here apply only to this message. The texts you entered at the start stay as they are.')}</p>
    <div class="prompthead"><label class="lbl" for="prompt">${local('Viesti tekoälylle', 'Message for the AI assistant')} <span class="optional">${local('(voit muokata)', '(editable)')}</span></label>
      <button type="button" id="fullText" class="link" aria-controls="prompt" aria-expanded="false">${local('Näytä koko viesti', 'Show the whole message')}</button></div>
    <textarea autocomplete="off" id="prompt" rows="11" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
    <div class="editTools"><button type="button" class="link" id="selectAll">${local('Valitse koko teksti', 'Select all the text')}</button><button type="button" class="link" id="restore" hidden>${local('Palauta alkuperäinen viesti', 'Restore the original message')}</button></div>
  </details>
  <p id="nextTip" class="helper"></p>
  <div class="do"><button type="button" id="copy"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3H16V5"/></svg><span>${local('Kopioi ohje ja jatka', 'Copy the prompt and continue')}</span></button><button type="button" class="link" id="skipCopy">${local('Katso ensin käyttöohje', 'Read the instructions first')}</button></div>
  <p role="status" id="copied"></p>
  <div id="manualActions" hidden><button type="button" class="smallAction" id="manualDone">${local('Kopioin itse, jatka', 'I’ve copied it myself, continue')}</button></div>
  <div id="findHere"></div><div id="prepLong"></div>
  <p class="hint privacy">${local('Kopioiminen ei lähetä mitään. Jaa vain sellaista aineistoa, jonka voit antaa valitsemasi palvelun käsiteltäväksi.', 'Copying sends nothing. Only share material you can entrust to the service you choose.')}</p>
</section>
<section class="page" id="use" hidden>
  <h2 id="useTitle" tabindex="-1">${local('Miten käytän ohjetta?', 'How do I use the prompt?')}</h2>
  <p class="lead" id="pasteIntro"></p>
  <ol id="pasteSteps" class="guide"></ol>

  <div id="findThere"><details id="findAI" class="inside copyHelp"><summary>${local('Mistä löydän tekoälyn?', 'Where can I find an AI assistant?')}</summary>
      <p>${local('Jos sinulla on jo käytössäsi tekoälypalvelu, voit kokeilla sitä. Muuten voit etsiä selaimesi hakukoneella esimerkiksi seuraavilla sanoilla.', 'If you already use an AI service, you can try it. Otherwise, try searching the web with words like these.')}</p>
      <p class="findline">${local('ilmainen tekoäly suomeksi ilman kirjautumista', 'free AI chat in English without signing in')}</p>
      <p>${local('Tarkista palvelun sivulta, onnistuuko kokeilu maksutta ja ilman kirjautumista. Jos et tunne palvelua, kokeile ensin tämän sivun esimerkkitekstillä.', 'Check whether the service lets you try it free without signing in. If you’re unfamiliar with it, start with the example on this page.')}</p>
    </details></div>
  <details class="inside copyHelp" id="keys"><summary>${local('Entä jos liittäminen ei onnistu?', 'What if I can’t paste the message?')}</summary>
    <p>${local('Jos viestikenttä jää tyhjäksi tai siihen ilmestyy väärä teksti, kopioi viesti uudelleen. Valitse tekoälypalvelun tyhjä viestikenttä ja liitä viesti siihen ennen kuin kopioit muuta.', 'If the message box is empty or the wrong text appears, copy the message again. Select the empty message box in the AI chat and paste the message before you copy anything else.')}</p>
    <p>${local('Jos viesti lähti liian aikaisin, voit lähettää puuttuvan tekstin otsikkoineen seuraavassa viestissä.', 'If you sent the message too soon, you can send the missing text with its heading in a follow-up message.')}</p>
  </details>
  <div id="repeatGroup" class="do"><button type="button" id="copyAgain" class="link">${local('Kopioi ohje uudelleen', 'Copy the prompt again')}</button></div>
  <p role="status" class="hint" id="againStatus"></p>
  <p class="helper">${local('Kun olet saanut vastauksen, palaa tälle sivulle.', 'Once you have an answer, come back to this page.')}</p>
  <div class="do"><button type="button" id="received">${local('Sain vastauksen', 'I’ve received an answer')}</button></div>
</section>
<section class="page" id="reviewPage" hidden>
  <h2 tabindex="-1" id="reviewTitle">${local('Miten arvioin vastausta?', 'How do I assess the answer?')}</h2>
  <p class="lead">${local('Tekoäly voi erehtyä. Vertaa sen vastausta alkuperäiseen tekstiin ja arvioi itse, mihin voit luottaa.', 'AI can make mistakes. Compare the answer with the original and decide for yourself what to trust.')}</p>
  <div id="answer" class="explain" hidden>
    <h3>${local('Kenelle julistetaan, kenelle elämä tuli ilmi?', 'Who is the proclamation addressed to? To whom was life revealed?')}</h3>
    <p id="compareIntro"></p>
    <figure>
      <figcaption><span lang="grc">ἀπαγγέλλομεν ὑμῖν</span></figcaption>
      <blockquote>${local('Julistamme', 'We proclaim')} <em>${local('teille', 'to you')}</em> ${local('ikuista elämää.', 'the eternal life.')}</blockquote>
    </figure>
    <figure>
      <figcaption><span lang="grc">ἐφανερώθη ἡμῖν</span></figcaption>
      <blockquote>${local('Elämä tuli ilmi', 'Life was revealed')} <em>${local('meille', 'to us')}</em>.</blockquote>
    </figure>
    <p>${local('Sanat', 'The words')} <span lang="grc">ὑμῖν</span> (<i lang="grc-Latn">hymin</i>${local(') ja', ') and')} <span lang="grc">ἡμῖν</span> (<i lang="grc-Latn">hēmin</i>${local(') eroavat toisistaan vain alkukirjaimeltaan. Katso, liittyykö kumpikin oikeaan verbiin. Suomen sanoissa', ') differ only in their first letter. Check which verb goes with each. In English,')} <i>${local('teille', 'to you')}</i> ${local('ja', 'and')} <i>${local('meille', 'to us')}</i> ${local('on sama pääte', 'both start with')} <i>${local('‑lle', 'to')}</i>${local('. Ratkaiseva ero onkin sanan alussa.', '. The pronoun that follows makes all the difference.')}</p>
    <p>${local('Entä kuka näki, todistaa ja julistaa? Se selviää jo verbien taivutuksesta. Erillistä', 'Who saw, testifies and proclaims? Greek verb endings tell us. English uses the pronoun')} <i>${local('me', 'we')}</i>${local('-sanaa ei tarvita.', '.')}</p>
    <div id="secondRun" hidden>
      <h4>${local('Haluatko kokeilla toisin päin?', 'Would you like to try the other version?')}</h4>
      <p id="secondText"></p>
      <button type="button" class="smallAction" id="switchDraft">${local('Kokeile korjattua suomennosta', 'Try the corrected translation')}</button>
    </div>
    <details class="inside variant" id="variant">
      <summary>${local('Voisivatko ”meidän” ja ”teidän” olla molemmat oikein?', 'Could “our” and “your” both be right?')}</summary>
      <p>${local('Joskus kääntäjillä on edessään eri alkuteksti. Kaksi jaetta myöhemmin, kohdassa 1. Joh. 1:4, Westcottin ja Hortin laitoksessa (1881) lukee', 'Translators sometimes work from different source texts. Two verses later, in 1 John 1:4, Westcott and Hort’s 1881 edition reads')} <span lang="grc">ἡ χαρὰ ἡμῶν</span>${local(', ”meidän ilomme”. Scrivenerin laitoksessa (1894) lukee', ', “our joy”. Scrivener’s 1894 edition reads')} <span lang="grc">ἡ χαρὰ ὑμῶν</span>${local(', ”teidän ilonne”.', ', “your joy”.')}</p>
      <p>${local('Kumpikin suomennos vastaa omaa lähtötekstiään. Siksi tekoälyä pyydetään vertaamaan käännöstä juuri sille annettuun tekstiin.', 'Each translation matches its own source. That’s why the prompt asks the assistant to compare the translation with the exact text provided.')}</p>
      <p><a href="https://biblehub.com/texts/1_john/1-4.htm" target="_blank" rel="noopener noreferrer">${local('Vertaa jakeen 4 tekstilaitoksia (Bible Hub, uusi välilehti)', 'Compare editions of verse 4 (Bible Hub, new tab)')}</a></p>
    </details>
    <p class="hint">${local('Tekoäly saattaa tunnistaa tutun jakeen. Yhdestä vastauksesta ei vielä voi päätellä, miten se selviytyy vieraasta tekstistä.', 'An AI assistant may recognise a familiar verse. One answer tells you little about how it will handle an unfamiliar text.')}</p>
  </div>
  <div id="reviewHome"><details class="inside" id="reviewExtra"><summary>${local('Mitä muuta kannattaa tarkistaa?', 'What else should I check?')}</summary><div id="reviewSlot"></div></details></div>
  <div id="reviewMain"><ol id="review" class="guide"></ol></div>
  <details class="inside copyHelp"><summary>${local('Pyydä tekoälyltä perusteluja', 'Ask the AI assistant to explain')}</summary>
    <p>${local('Valitse alta kysymys ja liitä se samaan keskusteluun. Kerro, mitä kohtaa tarkoitat.', 'Choose a question below and paste it into the same chat. Say which passage you mean.')}</p>
    <div id="questions"></div></details>
  <div id="longAfter"></div>
  <section id="bridge" aria-labelledby="bridgeTitle" hidden>
    <h3 id="bridgeTitle">${local('Haluatko vielä tarkistaa käännöksen?', 'Would you also like to check the translation?')}</h3>
    <p id="bridgeGuide"></p>
    <p id="bridgeOptions" class="hint">${local('Vastauksen laajuudeksi palautuu ”Lyhyt”. Muut lisätoiveet ja oma lisäohje eivät siirry. Jos haluat muuttaa valintoja tai kirjoittaa lisäohjeen uudelleen, valitse seuraavassa vaiheessa ”Käy valinnat läpi”.', 'The answer length resets to “Brief”. Other requests and your own instruction don’t carry over. To add them again, select “Review my choices” in the next step.')}
      <span id="bridgeNotes" hidden>${local('Numeroituja viitteitä voi pyytää vain käännettäessä.', 'Numbered notes are available only when translating.')}</span></p>
    <label class="check" id="carryRow"><input autocomplete="off" type="checkbox" id="carrySource" checked><span id="carryLabel">${local('Ota alkuperäinen teksti mukaan', 'Include the original text')}</span></label>
    <p id="carryNotice" class="hint" role="status"></p>
    <button type="button" id="toCheck">${local('Siirry tarkistamaan käännöstä', 'Go to the translation check')}</button>
    <p class="hint">${local('Aloita tarkistusta varten uusi keskustelu. Voit myös kokeilla toista tekoälyä.', 'Start a new chat for the check. You could also try a different AI assistant.')}</p>
  </section>

  <div class="do"><button type="button" id="finish">${local('Palaa alkuun', 'Back to the start')}</button><button type="button" class="link" id="again">${local('Muuta valintoja', 'Change my choices')}</button></div>
</section>
<details id="longGuide" hidden>
  <summary>${local('Pitkä teksti osa kerrallaan', 'Work through a long text in sections')}</summary>
  <p>${local('Vastauksen loppuun pyydetään lyhyt muistio siitä, mihin jäitte ja mitä seuraavassa osassa tarvitset. Muistioon pyydetään enintään viisi kohtaa ja yhteensä enintään 70 sanaa. Yksikin kohta voi riittää.', 'The prompt asks for a brief note at the end of the answer to record where you left off and what you’ll need next. It asks for up to five points and no more than 70 words in total. One point may be enough.')}</p>
  <ol>
    <li><strong>${local('Aloita yhdestä osasta.', 'Start with one section.')}</strong> ${local('Numeroi osat. Jos kappaleilla on numerot, säilytä ne. Jos viittaus riippuu edellisestä kappaleesta, liitä se mukaan otsikolla ASIAYHTEYS.', 'Number the sections. Keep any existing paragraph numbers. If a reference depends on the previous paragraph, include it under the heading CONTEXT.')} <span id="pairTip"></span></li>
    <li><strong>${local('Tarkista tulos.', 'Check the result.')}</strong> ${local('Vertaa sitä alkutekstiin. Kerro tekoälylle, mitkä ratkaisut hyväksyt ja mitkä haluat jättää auki.', 'Compare it with the original. Tell the assistant which choices you accept and which you want to leave open.')}</li>
    <li><strong>${local('Pyydä päivitetty jatkomuistio.', 'Ask for an updated handover note.')}</strong> ${local('Voit kopioida alla olevan pyynnön samaan keskusteluun.', 'You can copy the request below into the same chat.')}</li>
    <li><strong>${local('Tallenna muistio.', 'Save the note.')}</strong> ${local('Tarkista, että muistiossa on erotettu omat päätöksesi tekoälyn ehdotuksista. Säilytä työohje, käännös ja pysyvät sanavalinnat myös erikseen. Lyhyt muistio ei välttämättä sisällä niitä kaikkia.', 'Check that the note distinguishes your decisions from the assistant’s suggestions. Keep separate copies of the prompt, the translation and any agreed wording. A short note may omit some of them.')}</li>
    <li><strong>${local('Jatka seuraavaan osaan.', 'Move to the next section.')}</strong> ${local('Uudessa keskustelussa liitä ensin sama työohje. Liitä uusin muistio otsikkoineen juuri ennen kohtaa ALKUTEKSTI. Korvaa edellisen osan tekstit seuraavan osan teksteillä. Lähetä vasta lopuksi.', 'In a new chat, paste the same prompt first. Insert the latest note with its heading just before SOURCE TEXT. Replace any texts from the previous section with those for the next one. Send the message once everything is in place.')}</li>
  </ol>
  <div id="memo"></div>
  <p class="hint">${local('Jos jatkat samassa keskustelussa, kerro seuraavan osan numero ja liitä uusi aineisto. Tarkista, että aiemmin sopimasi ratkaisut ovat yhä mukana.', 'If you’re continuing in the same chat, give the next section number and add the new material. Check that the choices you agreed on are still there.')}</p>
</details>
<div id="fallback" hidden>
  <label for="fallbackText" class="lbl">${local('Valittu teksti on valmis kopioitavaksi', 'The selected text is ready to copy')}</label>
  <p id="copyHint" class="hint">${local('Käytä laitteesi Kopioi-toimintoa.', 'Use your device’s Copy command.')}</p>
  <textarea spellcheck="false" autocomplete="off" id="fallbackText" aria-describedby="copyHint" readonly rows="4"></textarea>
  <button type="button" class="link" id="closeFallback">${local('Sulje', 'Close')}</button>
</div>
 </div>
 <div id="staticHelp">${manualPrompts(lang, local, t)}</div>
 <p class="hint tr-credit">${credit}</p>
 <div class="question-contact">${link(c.paths.feedback, local('Anna palautetta työkaluista', 'Give feedback on the tools'))}</div>
 </div>`;
}

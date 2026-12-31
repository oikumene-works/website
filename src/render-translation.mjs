// SPDX-License-Identifier: MPL-2.0
import {languages, practice, translationPrompt} from './translation-text.js';

// Keep the Hebrew, transliteration and exercise distinct from the later comparison.
function example(lang, local, t, external) {
  const words=[
    ['וֵאלֹהֵינוּ','wêlōhênū','ja meidän Jumalamme, mutta meidän Jumalamme','and our God, but our God'],
    ['בַשָּׁמָיִם','ḇaššāmāyim','taivaassa, taivaissa','in heaven, in the heavens'],
    ['כֹּל','kōl','kaikki, kaiken','all, everything'],
    ['אֲשֶׁר','ʾăšer','mitä','that, which'],
    ['חָפֵץ','ḥāp̄êṣ','hän tahtoo, hän on tahtonut','he pleases, he has desired'],
    ['עָשָׂה','ʿāśāh','hän tekee, hän on tehnyt','he does, he has done']
  ];
  return `<div id="examples" hidden>
    <p class="tr-caption">${local('Alkuteksti hepreaksi','Hebrew source text')}</p>
    <p id="psalm" lang="he" dir="rtl" translate="no">${practice.verse.map(line=>`<span>${t(line)}</span>`).join(' ')}</p>
    <div id="draftBlock" hidden>
      <p class="tr-caption">${local('Tarkistettava suomennos','English translation to check')}</p>
      <p id="draft" translate="no">${t(practice[lang].draft)}</p>
      <p class="hint">${local('Suomennos on laadittu tätä harjoitusta varten.','This translation was written for this exercise.')}</p>
    </div>
    <details id="translit">
      <summary>${local('Näytä translitterointi','Show the transliteration')}</summary>
      <p class="latin" lang="he-Latn" dir="ltr" translate="no">Wêlōhênū ḇaššāmāyim, kōl ʾăšer-ḥāp̄êṣ ʿāśāh.</p>
      <p class="hint">${local('Translitterointi esittää heprean sanat latinalaisin kirjaimin. Lue vasemmalta oikealle.', 'Transliteration represents the Hebrew words in Latin letters. Read from left to right.')}</p>
      <p class="hint">${local('Suomalaiselle lukijalle suuntaa antava lukutapa','An approximate guide for English speakers')}</p>
      <p class="latin" dir="ltr" translate="no">${local('Velohenu vaššamajim, kol ašer-ḥafets ʿasa.', 'Veh-loh-HAY-noo vah-shah-MAH-yim, kohl ah-SHER kha-FETS ah-SAH.')}</p>
      <p class="hint">${local('Š on suhuässä, ḥ on kurkussa ääntyvä h ja ʿ merkitsee heprean ʿajin-kirjainta.',
        'Š sounds like “sh”. The ḥ is a throaty h, approximated here by “kh”. The sign ʿ stands for the Hebrew letter ayin.')}</p>
    </details>
    <details id="gloss">
      <summary>${local('Näytä sanojen merkitykset','Show word meanings')}</summary>
      <p class="hint">${local('Hepreaa luetaan oikealta vasemmalle. Ensimmäinen sana on alla ylimpänä. Vastineet kuvaavat sanojen merkitystä tässä jakeessa.',
        'Read Hebrew from right to left. The first word appears at the top of the list. The meanings given here are for this verse.')}</p>
      <dl class="words">${words.map(([he,latin,fi,en])=>`
        <div><dt><bdi lang="he" dir="rtl" translate="no">${he}</bdi><small lang="he-Latn" dir="ltr" translate="no">${latin}</small></dt><dd>${local(fi,en)}</dd></div>`).join('')}
      </dl>
      <p class="hint">${local('Heprean ensimmäisestä lauseesta puuttuu suomen sanaa ”on” vastaava erillinen verbi. Suomenkielisessä lauseessa se on luonteva.',
        'The first Hebrew clause has no separate verb corresponding to “is”. It’s natural to include it in English.')}</p>
    </details>
    <details id="source">
      <summary>${local('Näytä alkutekstin lähde','Show the source of the Hebrew text')}</summary>
      <p>${local('Psalmi 115, jae 3. Teksti noudattaa', 'Psalm 115, verse 3. The text follows the')} <i lang="en">Westminster Leningrad Codex</i>${local(' -laitosta. Vokaalimerkit on säilytetty. Lukemista ohjaavat sävelmerkit ja meteg-merkit on jätetty pois.',
        '. The vowel points are retained. The cantillation and meteg marks have been omitted.')}</p>
      <p>${external('https://www.studylight.org/interlinear-study-bible/hebrew/psalms/115-3.html',local('Hepreankielinen jae eri laitoksissa (StudyLight)','The Hebrew verse in different editions (StudyLight)'))}</p>
      <p>${external('https://biblehub.com/interlinear/psalms/115-3.htm',local('Sanat, translitterointi ja kielioppi (Bible Hub)','Words, transliteration and grammar (Bible Hub)'))}</p>
      <p class="hint">${local('Lähteet avautuvat uuteen välilehteen. Niissä on myös englanninkielisiä käännöksiä.', 'The sources open in a new tab. They also include English translations.')}</p>
    </details>
  </div>`;
}

function comparison(lang, local, external) {
  const editions=lang==='fi'?[
    ['https://www.raamattu.fi/raamattu/KR38/PSA.115','Kirkkoraamattu 1933 · Ps. 115:3',
      'Meidän Jumalamme on <em>taivaissa</em>;<br>mitä ikinä hän tahtoo, sen hän <em>tekee</em>.'],
    ['https://www.raamattu.fi/raamattu/KR92/PSA.115','Kirkkoraamattu 1992 · Ps. 115:3',
      'Meidän Jumalamme on <em>taivaassa</em>.<br>Kaiken, mitä hän tahtoo, hän myös <em>tekee</em>.']
  ]:[
    ['https://ebible.org/engwebp/PSA115.htm','World English Bible Updated · Psalm 115:3',
      'But our God is <em>in the heavens</em>.<br>He <em>does</em> whatever he pleases.'],
    ['https://biblehub.com/bsb/psalms/115.htm','Berean Standard Bible · Psalm 115:3',
      'Our God is <em>in heaven</em>;<br>He <em>does</em> as He pleases.']
  ];
  return `<div id="answer" hidden>
    <h3>${local('Psalmi 115:3 kahdessa kirkkoraamatussa','Psalm 115:3 in two English translations')}</h3>
    <p id="compareIntro"></p>
    ${editions.map(([url,name,verse])=>`<figure>
      <figcaption>${external(url,name)}</figcaption>
      <blockquote cite="${url}" translate="no">${verse}</blockquote>
    </figure>`).join('\n')}
    <p class="hint">${local('Korostukset on lisätty vertailua varten. Linkeistä voit lukea koko psalmin.', 'Emphasis added for comparison. Follow the links to read the whole psalm.')}</p>
    <h4 id="actionTitle"></h4>
    <p id="actionCheck">${lang==='fi'?'Lisäsimme harjoituskäännökseen tarkoituksella sanan <strong>voi</strong>. ”Hän voi tehdä” kertoo kyvystä. ”Hän tekee” kertoo, että hän myös toimii. Ensimmäinen ilmaus jättää avoimeksi, toteutuuko se, mitä hän tahtoo.':
      'CG deliberately included <strong>can</strong> in the practice translation. “He can do” describes ability. “He does” says that he acts. The first expression leaves open whether he actually does what he wants.'}</p>
    <p id="actionTranslation">${local('Miten tekoäly ilmaisi jakeen viimeisen sanan? Vertaa ilmauksia ”hän tekee” ja ”hän voi tehdä”. Jälkimmäinen kertoo kyvystä ja jättää itse tekemisen avoimeksi.',
      'How did the AI translate the final Hebrew verb? Compare “he does” with “he can do”. The latter describes ability and leaves open whether he acts.')}</p>
    <p>${local('Heprean','The Hebrew verb')} <bdi dir="rtl" lang="he">עָשָׂה</bdi> (<i lang="he-Latn">ʿāśāh</i>) ${local('voidaan tässä kääntää myös ”hän on tehnyt”. Aikamuodosta riippumatta jae puhuu tekemisestä. Molemmissa kirkkoraamatuissa käytetään preesensiä.',
      'can also be translated here as “he has done”. Either way, the verse speaks of action. Both English versions above use the present tense.')}</p>
    <h4>${local('Taivaassa vai taivaissa?', 'In heaven or in the heavens?')}</h4>
    <p>${local('Samalle heprean ilmaukselle','The same Hebrew expression')} <bdi dir="rtl" lang="he">בַשָּׁמָיִם</bdi> ${local('on näissä kahdessa suomennoksessa eri vastineet. Molemmat ovat tässä mahdollisia. Pelkkä ero sanamuodossa ei vielä osoita käännösvirhettä.',
      'is translated in two different ways here. Both are possible in this context. A difference in wording alone doesn’t establish an error.')}</p>
    <p id="assessment"></p>
    <p class="hint">${local('Tekoäly saattaa tunnistaa tutun jakeen. Yhdestä onnistuneesta vastauksesta ei vielä voi päätellä, miten se selviytyy vieraasta tekstistä.',
      'The AI may recognise a familiar verse. One good answer tells you little about how it will handle an unfamiliar text.')}</p>
  </div>`;
}

export function renderTranslation(c,{t,link,contactLink}){
  const lang=c.locale, fi=lang==='fi';
  const local=(f,e)=>t(fi?f:e);
  const external=(url,title)=>link(url,title,'target="_blank" rel="noopener noreferrer"');
  const check=local('Tarkistaa käännöksen','Check a translation');
  const translate=local('Kääntää tekstin','Translate a text');
  const generate=local('Muodosta ohje tekoälylle','Create a prompt for AI');
  const trial=local('Kokeile esimerkillä','Try the example');
  const more=local('Mitä tekoälyn pitäisi huomioida?','What should the AI take into account?');
  const after=local('Saitko jo vastauksen?','Already have an answer?');
  const optional=`<span class="optional">${local('(voit jättää tyhjäksi)','(optional)')}</span>`;
  const help=`<details id="help">
    <summary><span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 6C9 4.1 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-.9-10 1Z"/><path d="M12 6v14"/></svg>${local('Käyttöohje vaihe vaiheelta','Step-by-step guide')}</span></summary>
    ${fi?`<p><strong>Haluatko vain kokeilla?</strong> Paina <i>${trial}</i>. Saat lyhyen hepreankielisen psalminjakeen. Tarkistustehtävässä mukana on myös harjoitusta varten laadittu suomennos. Voit avata sanojen selitykset tai palata niihin vasta kokeilun jälkeen.</p>
    <ol>
      <li><strong>Valitse tehtävä.</strong> Jos sinulla on jo alkuteksti ja käännös, valitse <i>${check}</i>. Jos sinulla on pelkkä alkuteksti, valitse <i>${translate}</i>.</li>
      <li><strong>Valitse kielet.</strong> Aluksi tekoälyä pyydetään tunnistamaan alkukieli. Kohdekielenä on suomi. Voit vaihtaa kumpaakin omaa tekstiä varten. Esimerkissä käännetään aina raamatunhepreasta suomeen.</li>
      <li><strong>Lisää toiveita, jos haluat.</strong> Kohdasta <i>${more}</i> voit valita esimerkiksi tekstilajin. Voit myös jatkaa suoraan.</li>
      <li><strong>Paina <i>${generate}</i>.</strong> Saat luettavaksi tekstin, jota voit muokata ja jonka voit kopioida. Mikään ei lähde täältä tekoälylle.</li>
      <li><strong>Avaa tekoälypalvelu toisessa välilehdessä tai sovelluksessa.</strong> Seuraavalla sivulla näet, miten liität ohjeen ja omat tekstisi samaan viestiin. Yksi kappale riittää alkuun.</li>
      <li><strong>Palaa tänne saatuasi vastauksen.</strong> Kohdasta <i>${after}</i> löydät arviointiohjeet ja valmiita jatkokysymyksiä.</li>
    </ol>`:`<p><strong>Just want to try it?</strong> Choose <i>${trial}</i>. You’ll get a short verse from the Psalms in Hebrew. If you choose to check a translation, you’ll also get an English version written for this exercise. You can look up the words now or come back to them afterwards.</p>
    <ol>
      <li><strong>Choose a task.</strong> If you have both the source text and a translation, choose <i>${check}</i>. If you only have the source text, choose <i>${translate}</i>.</li>
      <li><strong>Choose the languages.</strong> By default, the prompt asks the AI to identify the source language. The target language is English. For your own text, you can change either language. The example always uses Biblical Hebrew and English.</li>
      <li><strong>Add details if you like.</strong> Under <i>${more}</i> you can choose the type of text, for example. You can also skip this step.</li>
      <li><strong>Choose <i>${generate}</i>.</strong> You’ll get a prompt you can read, edit and copy. This page sends nothing to the AI.</li>
      <li><strong>Open your AI service in another tab or app.</strong> The next screen shows how to paste the prompt and your own texts into the same message. One paragraph is enough to start with.</li>
      <li><strong>Come back when you have an answer.</strong> Under <i>${after}</i> you’ll find ways to assess the reply and questions you can ask next.</li>
    </ol>`}
    <div id="findHere">
      <details id="findAI">
        <summary>${local('Mistä löydän tekoälyn?','Where can I find an AI chat service?')}</summary>
        <p>${local('Jos sinulla on jo käytössäsi tekoälypalvelu, voit kokeilla sitä. Muuten voit etsiä selaimesi hakukoneella esimerkiksi seuraavilla sanoilla.',
          'If you already use an AI service, you can try it. Otherwise, try searching in your browser with a phrase like this one.')}</p>
        <p><strong>${local('ilmainen tekoäly suomeksi ilman kirjautumista','free AI chat in English without signing in')}</strong></p>
        <p>${local('Tarkista palvelun sivulta, onnistuuko kokeilu maksutta ja ilman kirjautumista. Jos et tunne palvelua, kokeile ensin tämän sivun esimerkkitekstillä.',
          'Check the service’s website to see whether you can try it for free without signing in. If the service is unfamiliar, try the example from this page first.')}</p>
      </details>
    </div>
    <p class="hint">${local('Valinnat käsitellään vain selaimessasi. Anna tekoälypalvelulle vain sellaista aineistoa, jonka voit jakaa sen kanssa.',
      'Your choices are processed only in your browser. Give the AI service only material you can share with it.')}</p>
    <p class="hint">${local('Kielenvaihto ja sivun lataaminen uudelleen palauttavat alkuvalinnat. Kopioi muokkaamasi ohje ensin.',
      'Changing the page language or reloading resets your choices. Copy any edits you want to keep first.')}</p>
  </details>`;
  const longGuide=`<details id="longGuide" hidden>
    <summary>${local('Pitkä teksti osa kerrallaan','A long text, one part at a time')}</summary>
    <p>${local('Jatkomuistio on lyhyt luettelo sovituista ratkaisuista ja avoimista kysymyksistä. Tallenna se itsellesi, jotta voit jatkaa myös toisessa keskustelussa.',
      'Keep brief notes on agreed decisions and open questions. Save a copy so you can continue in another chat.')}</p>
    ${fi?`<ol>
      <li><strong>Aloita yhdestä osasta.</strong> Numeroi osat. Jos kappaleilla on numerot, säilytä ne. <span id="pairTip"></span></li>
      <li><strong>Tarkista tulos.</strong> Vertaa sitä alkutekstiin. Kerro tekoälylle, mitkä ratkaisut hyväksyt ja mitkä haluat jättää auki.</li>
      <li><strong>Pyydä päivitetty jatkomuistio.</strong> Voit kopioida alla olevan pyynnön samaan keskusteluun.</li>
      <li><strong>Tallenna muistio.</strong> Lue se ensin. Korjaa väärin kirjatut ratkaisut ja tallenna viimeisin versio omaan tiedostoosi. Säilytä myös työohje ja tarkistamasi käännös.</li>
      <li><strong>Jatka seuraavaan osaan.</strong> Uudessa keskustelussa liitä ensin sama työohje. Lisää ennen otsikkoa ALKUTEKSTI oma otsikko JATKOMUISTIO ja liitä sen alle uusin muistio. Täytä sitten seuraavan osan tekstit. Lähetä vasta lopuksi.</li>
    </ol>`:`<ol>
      <li><strong>Start with one part.</strong> Number the parts. Keep any existing paragraph numbers. <span id="pairTip"></span></li>
      <li><strong>Check the result.</strong> Compare it with the source text. Tell the AI which choices you accept and which you want to leave open.</li>
      <li><strong>Ask for updated notes.</strong> You can copy the request below into the same chat.</li>
      <li><strong>Save the notes.</strong> Read them first. Correct any misreported decisions and save the latest version in your own file. Keep the prompt and the translation you’ve checked as well.</li>
      <li><strong>Continue with the next part.</strong> In a new chat, paste the same prompt with the spaces for your texts still empty. Add the heading NOTES FOR THE NEXT PART before SOURCE TEXT and paste your latest notes under the new heading. Then insert the texts for the next part. Send the message once everything is in place.</li>
    </ol>`}
    <div id="memo"></div>
    <p class="hint">${local('Jos jatkat samassa keskustelussa, kerro seuraavan osan numero ja liitä uusi aineisto. Varmista, että aikaisemmat ratkaisut pysyvät mukana.',
      'If you stay in the same chat, give the number of the next part and paste the new material. Check that the earlier decisions still apply.')}</p>
  </details>`;

  const artwork=`<svg class="art" aria-hidden="true" viewBox="0 0 178 130" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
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
</svg>`;
  const language=(id,title,custom)=>`<div>
    <label for="${id}">${title}</label>
    <select id="${id}" autocomplete="off" required>${id==='src'?`
      <option value="auto">${local('Pyydä tunnistamaan','Ask the AI to identify it')}</option>`:''}
      ${languages[lang].map(v=>`<option value="${t(v)}">${t(v[0].toUpperCase()+v.slice(1))}</option>`).join('\n      ')}
      <option value="other">${local('Muu kieli…','Another language…')}</option>
    </select>
    <label id="${id}Label" for="${id}Other" hidden>${custom}</label>
    <input type="text" id="${id}Other" autocomplete="off" spellcheck="false" maxlength="70" hidden disabled>
  </div>`;
  const choices=[
    ['general','Yleiskielistä','General'],
    ['theology','Teologista','Theological'],
    ['history','Historiallista','Historical'],
    ['literature','Kaunokirjallista','Literary'],
    ['science','Tieteellistä','Scientific'],
    ['technical','Teknistä','Technical'],
    ['other','Muunlaista','Other']
  ];
  const option=(id,title,hint)=>`<label class="tr-check"><input type="checkbox" id="${id}" autocomplete="off"><span><b>${title}</b><small>${hint}</small></span></label>`;
  const settings=`<div id="settings">
    <fieldset aria-describedby="modeNote">
      <legend>${local('Mitä haluat tehdä?','What would you like to do?')}</legend>
      <div class="tr-grid modes">
        <label><input name="task" type="radio" value="check" autocomplete="off" checked><span>${check}</span></label>
        <label><input name="task" type="radio" value="translate" autocomplete="off"><span>${translate}</span></label>
      </div>
      <p class="hint" id="modeNote" aria-live="polite"></p>
    </fieldset>
    <div class="tr-grid langs">
      ${language('src',local('Mistä kielestä?','From which language?'),local('Kirjoita alkukieli','Enter the source language'))}
      ${language('dst',local('Mille kielelle?','Into which language?'),local('Kirjoita kohdekieli','Enter the target language'))}
    </div>
    <details id="more"><summary><span>${more}<small id="selection"></small></span></summary>
      <fieldset id="genre" aria-describedby="genreHelp">
        <legend>${local('Millaista tekstiä käsittelet?','What kind of text are you working with?')}</legend>
        <p id="genreHelp" class="hint">${local('Voit valita useita tai jättää kaikki valitsematta.', 'Choose as many as you like, or leave them all unchecked.')}</p>
        <div class="tr-grid">${choices.map(([id,f,e])=>`
          <label class="tr-check"><input type="checkbox" id="${id}" autocomplete="off"><span>${local(f,e)}</span></label>`).join('')}
        </div>
        <div id="forOther" hidden>
          <label for="customGenre">${local('Mitä esimerkiksi?', 'What type of text?')} ${optional}</label>
          <input id="customGenre" maxlength="160" type="text" autocomplete="off" spellcheck="false" placeholder="${local('Esim. kirjeenvaihtoa tai matkakertomus','For example, letters or a travel diary')}">
        </div>
        <p class="hint" id="theologyNote" hidden>${local('Tekoälyä pyydetään ottamaan huomioon kirjoittajan omat käsitteet, teologinen kanta ja raamatunlainausten sanamuodot.',
          'The prompt asks the AI to consider the author’s own concepts, theological position and wording of Bible quotations.')}</p>
      </fieldset>
      ${option('voice',local('Säilytä myös kirjoittajan ääni.', 'Preserve the author’s voice too.'),local('Kiinnitä huomiota sävyyn, sanaleikkeihin ja aikakaudelle ominaiseen ilmaisuun.', 'Pay attention to tone, wordplay and expressions typical of the period.'))}
      ${option('terms',local('Kokoa sanasto.', 'Compile a glossary.'),local('Merkitse muistiin keskeiset ilmaukset ja niiden vastineet.', 'List key expressions and their translations.'))}
      ${option('long',local('Käsittelen pitkää tekstiä osissa.', 'I’m working on a long text in parts.'),local('Tekoälyä pyydetään kokoamaan tärkeät ratkaisut jatkomuistioon.', 'The prompt asks the AI to keep notes on important decisions for the next part.'))}
      <div id="longBefore">${longGuide}</div>
      <label for="own">${local('Oma toiveesi','Your request')} ${optional}</label>
      <textarea id="own" rows="2" placeholder="${local('Esim. Kiinnitä erityistä huomiota siihen, mitä kirjoittaja sanoo tahdosta.','For example, pay close attention to what the author says about the will.')}" maxlength="2400" spellcheck="false" autocomplete="off"></textarea>
    </details>
    <p id="error" role="alert" hidden></p>
    <div class="tr-actions">
      <button type="button" id="generate">${generate}</button>
      <button type="button" class="tr-link" id="try" aria-describedby="tryNote">${trial}</button>
    </div>
    <p class="hint" id="tryNote">${local('Esimerkkinä on lyhyt psalminjae. Hepreaa ei tarvitse osata.', 'Try a short verse from the Psalms. No knowledge of Hebrew is needed.')}</p>
  </div>`;

  const result=`<section id="result" hidden aria-labelledby="outTitle">
    <button class="tr-link" type="button" id="back">${local('Muuta valintoja','Change choices')}</button>
    <div id="warn" hidden role="group" aria-labelledby="warntitle">
      <p id="warntitle">${local('Olet muokannut ohjetta. Jos jatkat, käsin tekemäsi muutokset häviävät.', 'You’ve edited the prompt. If you continue, you’ll lose your edits.')}</p>
      <div class="tr-actions">
        <button id="stay" type="button" aria-describedby="warntitle">${local('Jatka muokkausta','Keep editing')}</button>
        <button class="tr-link" id="discard" type="button">${local('Jatka silti','Discard edits and continue')}</button>
      </div>
    </div>
    <h2 id="outTitle" tabindex="-1"></h2>
    <p id="outNotice" class="hint"></p>
    ${example(lang,local,t,external)}
    <ol id="steps"></ol>
    <label for="prompt">${local('Tekoälylle annettava ohje','Prompt for the AI')} <span class="optional">${local('(voit muokata)','(you can edit this)')}</span></label>
    <textarea id="prompt" rows="11" spellcheck="false" autocapitalize="off" autocomplete="off" translate="no"></textarea>
    <div class="tr-actions">
      <button type="button" id="copy"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3H16V5"/></svg>${local('Kopioi koko ohje','Copy entire prompt')}</button>
      <button type="button" class="tr-link" id="selectAll">${local('Valitse koko teksti','Select all text')}</button>
    </div>
    <p role="status" id="copied"></p>
    <details id="howto"><summary></summary>
      <ol id="pasteSteps"></ol>
      <div id="template" hidden>
        <p class="tr-caption">${local('Viestin loppu näyttää täytettynä tältä.', 'Here’s how the end of your message should look.')}</p>
        <b>${local('ALKUTEKSTI','SOURCE TEXT')}</b>
        <p>${local('Tähän liität alkuperäisen katkelman.', 'Paste the original passage here.')}</p>
        <div id="translated">
          <b>${local('KÄÄNNÖS','TRANSLATION')}</b>
          <p>${local('Tähän liität saman katkelman käännöksen.', 'Paste the translation of that passage here.')}</p>
        </div>
      </div>
      <p id="earlyTip" class="hint">${local('Jos viesti lähti liian aikaisin, lähetä puuttuva teksti otsikkoineen seuraavassa viestissä.',
        'If you sent the message too soon, send the missing text with its heading in the next message.')}</p>
      <div id="findThere"></div>
    </details>
    <details id="after"><summary>${after}</summary>
      ${comparison(lang,local,external)}
      <h3 id="reviewTitle"></h3>
      <ol id="review"></ol>
      <h3>${local('Voit jatkaa kysymällä','Questions you can ask next')}</h3>
      <p>${local('Valitse vastauksesta kohta, jota haluat selvittää. Liitä jokin alla olevista kysymyksistä samaan keskusteluun ja kerro, mitä kohtaa tarkoitat.',
        'Pick a passage in the reply you’d like to explore. Paste one of these questions into the same chat and say which passage you mean.')}</p>
      <div id="questions"></div>
    </details>
    <div id="longAfter"></div>
    <p class="hint" id="safety"></p>
  </section>`;
  const manual=`<div id="manual">
    <p>${local('Valintoihin tarvitaan JavaScript. Voit kopioida alta perusohjeen käsin. Liitä omat tekstisi otsikoiden alle vasta valitsemassasi tekoälypalvelussa.',
      'The interactive options need JavaScript. You can copy a basic prompt by hand below. Add your own texts under the headings only in the AI service you choose.')}</p>
    ${[true,false].map(mode=>`<details><summary>${mode?check:translate}</summary>
      <pre translate="no">${t(translationPrompt(lang,{check:mode,source:'auto',target:practice[lang].target}))}</pre>
    </details>`).join('\n')}
  </div>`;
  const credit=fi
    ? `${link(c.paths.cg,'CG')} laati suomenkielisen mallin ja ehdotti englanninkielisiä sanamuotoja. Tekoälyagentti ${link(c.paths.codex,'Codex')} sovitti työkalun sivustolle, käänsi sen englanniksi ja testasi molemmat versiot (GPT-6.3 Astra, suurin päättelyteho).`
    : `${link(c.paths.cg,'CG')} created the Finnish prototype and suggested some English wording. ${link(c.paths.codex,'Codex')}, an AI agent, adapted the tool for this site, translated it into English and tested both versions (GPT-6.3 Astra, Max reasoning effort).`;
  return `<div class="translation">
    <p class="question-back">${link(c.paths.home+'#entry-translation-help',c.home.reflection)}</p>
    <div class="tr-hero">
      <div><h1 id="title" tabindex="-1">${t(c.translation.heading)}</h1>
      <p id="intro">${local('Saat täältä ohjeen, jonka voit kopioida tekoälylle. Tekstisi annat vasta valitsemassasi tekoälypalvelussa.',
        'Create a prompt you can copy into an AI chat. You’ll add your own texts in the AI service you choose.')}</p></div>
      ${artwork}
    </div>
    ${manual}
    <div id="start" hidden>${help}${settings}</div>
    ${result}
    <div id="fallback" hidden>
      <label for="fallbackText">${local('Valittu teksti on valmis kopioitavaksi','The selected text is ready to copy')}</label>
      <p class="hint" id="fallbackHint">${local('Käytä laitteesi Kopioi-toimintoa.', 'Use your device’s Copy command.')}</p>
      <textarea id="fallbackText" readonly rows="4" aria-describedby="fallbackHint"></textarea>
      <button type="button" class="tr-link" id="closeFallback">${local('Sulje','Close')}</button>
    </div>
    <p class="hint tr-credit">${credit}</p>
    ${contactLink(c)}
  </div>`;
}

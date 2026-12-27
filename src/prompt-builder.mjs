// Editorial copy for the two local prompt builders. The Finnish prompt follows
// the approved standalone prototype. Keep each option together with its reason
// and the actual passage added to the prompt.
import { beforePaste } from './research-prompts.mjs';

export const builders = {
  fi: {
    path: '/fi/tutkimusohje/',
    heading: 'Syvätutkimusohjeen muodostaja',
    action: 'Haluan tutkia aihetta tai kysymystä',
    intro: 'Kirjoita oma aihe tai kokeile esimerkkiä. Näet heti, miten valintasi muuttavat tekoälylle annettavaa ohjetta.',
    skip: 'Siirry tutkimusohjeeseen',
    help: 'Käyttöohje', helpTitle: 'Näin käytät muodostajaa',
    steps: [
      'Kirjoita aihe tai kysymys esimerkin tilalle. Voit halutessasi antaa lisätietoja tai vaihtaa vastauksen kielen.',
      ['Oletusvalinnoilla pääset alkuun. Jos muutat valintoja, näet samalla, miten tutkimusohje muuttuu. ', {strong:'Miksi?'}, ' avaa valinnan perustelun.'],
      'Lue valmis ohje. Voit kopioida sen leikepöydälle tai tallentaa sen tekstitiedostona. Voit muokata tekstiä vapaasti esimerkiksi omassa tekstieditorissasi. Kopioi silloin lopuksi muokkaamasi versio.',
      ['Aloita uusi keskustelu valitsemassasi tekoälypalvelussa. ', beforePaste.fi, ' Napsauta viestikenttää ja paina ', {strong:'Ctrl+V'}, ' (Macissa ', {strong:'⌘+V'}, '). Puhelimessa paina kenttää hetken ajan ja valitse ', {strong:'Liitä'}, '.'],
      'Kun olet valmis, lähetä viesti.'
    ],
    notice: 'Tekoälypalvelut voivat toteuttaa saman pyynnön eri tavoin. Itsellesi tärkeät väitteet kannattaa tarkistaa alkuperäisistä lähteistä.',
    close: 'Sulje',
    question: 'Mitä haluat tutkia?', placeholder: 'Pelkkä aihekin riittää.',
    sample: 'Miten Uuden testamentin kirjakokoelma muotoutui eri kristillisissä yhteisöissä?',
    problem: 'Kirjoita ensin aihe tai kysymys. Pelkkä aihekin riittää.',
    extra: 'Taustatiedot ja kieli', context: 'Taustatiedot ja erityiset kiinnostuksen kohteet',
    optional: '(vapaaehtoinen)', more: 'Mitä haluaisit erityisesti ymmärtää?',
    language: 'Millä kielellä haluat vastauksen?', defaultLanguage: 'Suomi',
    langHint: 'Jos jätät kentän tyhjäksi, ohje pyytää vastausta suomeksi.',
    customise: 'Muokkaa tutkimusohjetta', start: 'Miten haluat tutkimuksen alkavan?', extras: 'Muita toiveita',
    why: 'Miksi?', reset: 'Palauta oletusvalinnat', keep: 'Kirjoittamasi tiedot säilyvät.',
    core: 'Miksi osa ohjeesta pysyy samana?',
    principles: 'Nämä pyynnöt ovat mukana jokaisessa versiossa, jotta voit arvioida, mihin tekoälyn vastaus perustuu.',
    reasons: [
      ['Lähdekritiikki.', 'Lähde voi kuvata hyvin yhteisön omia käsityksiä, vaikka se ei pystyisi osoittamaan niitä oikeiksi.'],
      ['Tarkistettavat viitteet.', 'Tarkan viitteen avulla voit lukea itse, mitä lähteessä sanotaan.'],
      ['Epävarmuudet.', 'On hyvä tietää, mikä jää avoimeksi ja mihin aineistoon tekoäly ei päässyt käsiksi.'],
      ['Tosiasioiden ja tulkintojen erottaminen.', 'Samoista havainnoista voidaan tehdä erilaisia päätelmiä.'],
      ['Tasapuolinen arviointi.', 'Eri näkemyksiä arvioidaan samoin perustein. Niitä tukeva näyttö voi silti olla hyvin erivahvuista.']
    ],
    editable: 'Voit muokata myös näitä kohtia kopioituasi ohjeen.',
    paper: 'Ohje tekoälylle', region: 'Kopioitava tutkimusohje', copy: 'Kopioi ohje',
    top: 'Ohjeen alkuun', save: 'Tallenna .txt', filename: 'Tutkimusohje.txt',
    privacy: 'Ohje muodostuu omassa selaimessasi. Työkalu ei tallenna syötteitäsi eikä lähetä niitä tekoälypalveluun.',
    manual: 'Kopioi ohje käsin', select: 'Valitse koko teksti', plain: 'Tutkimusohje',
    manualHint: ['Selain ei sallinut suoraa kopiointia. Kopioi valittu teksti painamalla ', {strong:'Ctrl+C'}, ' (Macissa ', {strong:'⌘+C'}, '). Puhelimessa paina tekstiä pitkään ja valitse ', {strong:'Kopioi'}, '.'],
    fallback: 'Valinnat tarvitsevat JavaScriptiä. Voit myös kopioida alla olevan perusohjeen käsin, kirjoittaa aiheesi hakasulkeissa olevan tekstin tilalle ja muokata ohjetta vapaasti.',
    fields: { heading: 'Tutkimuksen lähtökohdat', topic: 'Tutkittava aihe tai kysymys', replace: '[Kirjoita tähän aihe tai kysymys]', language: 'Tutkimusvastauksen kieli' },
    messages: {
      clear: 'Tyhjennä esimerkki', example: 'Käytä esimerkkiä', missing: '[Aihe tai kysymys puuttuu]',
      empty: 'Aihe puuttuu', needTopic: 'Kirjoita aihe tai kysymys, niin voit kopioida ohjeen.',
      topic: 'Tutkittava aihe päivitettiin.', context: 'Taustatiedot päivitettiin.', noContext: 'Taustatiedot poistettiin.', language: 'Vastauksen kieli päivitettiin.',
      show: 'Näytä ohje', back: 'Palaa valintoihin', words: 'sanaa',
      copied: 'Tutkimusohje kopioitiin leikepöydälle.', reset: 'Oletusvalinnat palautettiin. Kirjoittamasi tiedot säilyivät.',
      initial: 'Valintasi vaikutus näkyy tässä tekstissä.',
      newStart: 'Aloitusohje vaihtui', added: 'Ohjeeseen lisättiin', removed: 'Ohjeesta poistettiin',
      reminder: 'Pyyntö jää pois. Tekoäly voi silti tehdä tämän oma-aloitteisesti.',
      mode: 'Uusi aloitusohje näkyy korostettuna kohdassa 1.', addition: 'Lisätty pyyntö näkyy korostettuna kohdassa 6.', deletion: 'Pyyntö poistui kohdasta 6. Muut pyynnöt säilyivät.'
    },
    modes: [
      {
        "key": "clarify",
        "label": "Auta minua tarvittaessa rajaamaan aihetta.",
        "why": "Pelkästä aiheesta voi lähteä moneen suuntaan. Saat ensin muutaman ehdotuksen, jos tekoäly joutuisi muuten valitsemaan suunnan puolestasi. Jos kysymys on jo riittävän tarkka, tutkimus voi alkaa heti.",
        "text": [
          "Jos antamani aihe tai kysymys on niin laaja, että joutuisit tekemään puolestani tutkimuksen sisältöön olennaisesti vaikuttavia valintoja, auta minua ensin rajaamaan tutkimusta.",
          "Ehdota muutamaa keskenään erilaista tutkimussuuntaa. Kerro kustakin lyhyesti, mitä sen avulla voisi saada selville. Ota mukaan myös näkökulmia, joita aiheeseen perehtymätön ei ehkä tulisi ajatelleeksi.",
          "Kysy, mihin suuntaan haluaisin lähteä. Kerro, että voin yhdistellä ehdotuksiasi, ehdottaa muuta suuntaa tai pyytää ensin yleiskuvaa. Odota silloin vastaustani ennen varsinaisen tutkimuksen aloittamista.",
          "Jos olen jo pyytänyt laajaa yleiskuvaa tai rajannut aiheen riittävästi, aloita tutkimus suoraan."
        ]
      },
      {
        "key": "overview",
        "label": "Anna ensin yleiskuva aiheesta.",
        "why": "Yleiskuva voi auttaa sinua löytämään kysymyksen, jota et vielä osannut muotoilla. Saat tilaisuuden valita suunnan ennen perusteellisempaa tutkimusta. Tämä edellyttää, että voit jatkaa keskustelua palvelussa.",
        "text": [
          "Anna ensin lyhyt, yleiskielinen yleiskuva aiheesta. Avaa olennaiset käsitteet ja tuo esiin muutama erilainen näkökulma, josta aihetta voisi tutkia.",
          "Kysy sitten, mitä haluaisin selvittää tarkemmin. Odota vastaustani ennen kuin aloitat perusteellisemman tutkimuksen."
        ]
      },
      {
        "key": "direct",
        "label": "Aloita tutkimus suoraan.",
        "why": "Tämä sopii esimerkiksi tilanteeseen, jossa haluat selvityksen yhdellä pyynnöllä. Jos aihe on laaja, tekoäly joutuu valitsemaan, mitä se käsittelee. Ohje pyytää sitä perustelemaan valintansa.",
        "text": [
          "Aloita tutkimus suoraan odottamatta minulta tarkennuksia. Jos aihe on hyvin laaja, anna siitä ensin jäsennelty yleiskuva ja keskity tutkimuksessa olennaisimpiin kysymyksiin.",
          "Kerro, miten rajasit tutkimuksen, miksi valitsit juuri nämä näkökulmat ja mitä olennaista jäi rajauksen ulkopuolelle."
        ]
      }
    ],
    wishes: [
      {
        "key": "terms",
        "label": "Selitä käyttämäsi erikoiskäsitteet.",
        "on": true,
        "why": "Tutkimuksessa voi tulla vastaan sanoja, joita et vielä tunne. Myös tavallisella sanalla voi olla tutkimusalalla oma, arkikielestä poikkeava merkityksensä.",
        "text": "Selitä käyttämäsi erikoiskäsitteet yleiskielellä, kun ne tulevat ensimmäisen kerran esiin."
      },
      {
        "key": "further",
        "label": "Ehdota tutkimuksen lopuksi uusia tutkimuskysymyksiä.",
        "on": true,
        "why": "Selvitys voi avata uusia näkökulmia alkuperäiseen aiheeseen. Jatkokysymykset auttavat sinua päättämään, mihin mahdollisesti haluat perehtyä seuraavaksi.",
        "text": "Ehdota tutkimuksen lopuksi uusia tutkimisen arvoisia kysymyksiä, jotka nousivat esiin selvityksen aikana. Kerro lyhyesti, mitä niiden avulla voisi saada selville."
      },
      {
        "key": "search",
        "label": "Anna hakulauseita omaa tiedonhakuani varten.",
        "on": false,
        "why": "Omilla hauilla voit tarkistaa, mitä lähteitä tekoälyltä on ehkä jäänyt huomaamatta. Vieraskieliset hakusanat voivat auttaa löytämään esimerkiksi alkuperäislähteitä.",
        "text": "Ehdota tutkimuksen lopuksi hakulauseita, joiden avulla voin etsiä itsenäisesti lisätietoa aiheesta. Käytä tarvittaessa myös muita kieliä kuin tutkimusvastauksen kieltä."
      }
    ],
    sections: [
      {
        "heading": "Tavoite",
        "body": [
          "Haluan perehtyä aiheeseen perusteellisesti ja muodostaa siitä oman käsitykseni.",
          "Haluan ymmärtää, mitä asiasta tiedetään, millä perusteella se tiedetään, millaisia erilaisia tulkintoja ja selityksiä on esitetty sekä mitä emme vielä tiedä.",
          "Haluan myös saada tietää sellaisista asian ymmärtämisen kannalta olennaisista seikoista, joita en ole itse tullut ajatelleeksi tai osannut kysyä."
        ]
      },
      {
        "heading": "1. Tutkimuskysymyksen muodostaminen ja rajaaminen",
        "id": "start",
        "body": [
          {
            "slot": "mode"
          },
          "Jos olen antanut pelkän aiheen, muodosta sen ymmärtämisen kannalta keskeiset tutkimuskysymykset. Ota mahdolliset tarkennukseni huomioon.",
          "Tunnista monitulkintaiset käsitteet, piilevät oletukset ja kysymyksenasettelun ongelmat. Arvioi, onko kysymykseni lähtöoletuksille riittäviä perusteita.",
          "Säilytä alkuperäisen kysymykseni tarkoitus, rajaukset ja epävarmuutta ilmaisevat sanavalinnat. Tuo tekemäsi olennaiset tulkinnat ja rajaukset näkyviin."
        ]
      },
      {
        "heading": "2. Tutkimuksen toteuttaminen",
        "body": [
          "Valitse tutkimusmenetelmät ja lähteet tutkittavan asian luonteen perusteella.",
          "Selvitä asian ymmärtämisen kannalta olennaiset taustat, käsitteet, tapahtumat, ilmiöt ja niiden väliset yhteydet.",
          "Erota tarvittaessa toisistaan havainnot, tosiasiaväitteet, tulkinnat, oletukset, arvostelmat ja johtopäätökset.",
          "Tutki myös oman alustavan käsityksesi kanssa ristiriidassa olevaa aineistoa. Arvioi, antavatko tutkimuksen aikana tekemäsi havainnot aihetta tarkistaa alkuperäistä kysymyksenasettelua tai tutkimuksesi suuntaa."
        ]
      },
      {
        "heading": "3. Erilaiset näkemykset ja selitykset",
        "body": [
          "Jos asiasta on olennaisesti erilaisia perusteltuja näkemyksiä tai kilpailevia selityksiä, esittele ne sellaisessa muodossa, jonka niiden asiantuntevat kannattajat voisivat tunnistaa omakseen.",
          "Selvitä niiden vahvimmat perustelut, keskeiset vastaväitteet ja mahdolliset vastaukset vastaväitteisiin.",
          "Arvioi eri näkemyksiä johdonmukaisin perustein. Suhteuta niille antamasi painoarvo niitä tukevan näytön vahvuuteen.",
          "Selvitä, mistä olennaiset erimielisyydet johtuvat ja millaiset havainnot voisivat auttaa niiden ratkaisemisessa."
        ]
      },
      {
        "heading": "4. Lähteet ja lähdekritiikki",
        "body": [
          "Käytä mahdollisuuksien mukaan alkuperäislähteitä ja luotettavaa tutkimuskirjallisuutta. Hyödynnä myös muilla kielillä julkaistua aineistoa.",
          "Arvioi kunkin lähteen soveltuvuutta juuri sen asian selvittämiseen, johon sitä käytät.",
          "Selvitä olennaisten tietojen alkuperä ja lähteiden keskinäinen riippumattomuus. Saman alkuperäisen tiedon toistuminen useissa lähteissä ei itsessään vahvista sen paikkansapitävyyttä.",
          "Tarkastele lähteitä asiayhteydessään. Erota lähteissä suoraan ilmaistut tiedot omista tulkinnoistasi ja päätelmistäsi.",
          "Anna olennaisille väitteille mahdollisimman täsmälliset lähdeviitteet ja mahdollisuuksien mukaan suorat linkit tarkistettaviin lähteisiin.",
          "Älä keksi lähteitä, viitteitä, lainauksia tai tutkimustuloksia."
        ]
      },
      {
        "heading": "5. Johtopäätökset ja epävarmuudet",
        "body": [
          "Kerro, millaisiin johtopäätöksiin tutkimuksesi perusteella voidaan päätyä ja kuinka vahvat perusteet niille on. Tee näkyväksi tie lähteistä johtopäätöksiin.",
          "Tuo esiin olennaiset epävarmuudet, ristiriitaiset tiedot, puutteet tutkimusaineistossa ja vaihtoehtoiset selitykset.",
          "Selvitä myös, missä määrin johtopäätökset riippuvat lähtöoletuksista, tulkintaperiaatteista tai arvovalinnoista.",
          "Älä tee oletuksia vakaumuksestani, mielipiteistäni tai siitä, millaisia tutkimustuloksia mahdollisesti toivon."
        ]
      },
      {
        "heading": "6. Tutkimuksen esittäminen",
        "id": "presentation",
        "body": [
          "Aloita varsinainen tutkimusvastaus lyhyellä, yleiskielisellä yhteenvedolla. Esitä sen jälkeen perusteellinen, selkeästi jäsennelty tutkimuksesi valitsemallani kielellä.",
          {
            "slot": "terms"
          },
          "Kerro lopuksi, mitkä olennaiset kysymykset jäivät avoimiksi, mistä lähteistä voin itse tarkistaa keskeiset tulokset ja miten voisin jatkaa asian tutkimista itsenäisesti.",
          {
            "slot": "further"
          },
          {
            "slot": "search"
          }
        ]
      },
      {
        "heading": "7. Tutkimuksen tekniset rajoitukset",
        "body": [
          "Ilmoita, mitä lähteitä olet itse pystynyt avaamaan ja tarkistamaan. Kerro, miten mahdolliset tiedonsaannin rajoitukset vaikuttavat tutkimuksesi tuloksiin.",
          "Jos et pysty lainkaan tarkistamaan lähteitä, kerro siitä heti aluksi. Jäsennä siinä tapauksessa tutkimuskysymys, laadi tutkimussuunnitelma ja ehdota soveltuvia lähdetyyppejä itsenäistä tutkimusta varten.",
          "Älä esitä tekemätöntä lähdetutkimusta tehdyksi."
        ]
      }
    ]
  },
  en: {
    path: '/en/research-prompt/',
    heading: 'Deep Research Prompt Builder',
    action: 'I want to explore a topic or question',
    intro: 'Enter your own topic or try the example. You can see how each choice changes the prompt as you go.',
    skip: 'Skip to the research prompt',
    help: 'How to use it', helpTitle: 'How to use the prompt builder',
    steps: [
      'Replace the example with your topic or question. If you like, add some background or choose a different language for the response.',
      ['The default options are enough to get started. As you change them, you can see how they affect the prompt. Select ', {strong:'Why?'}, ' to find out what an option is for.'],
      'Read the finished prompt. You can copy it to the clipboard or save it as a text file. Feel free to edit it, for example in your own text editor. If you do, copy the edited version when you are ready.',
      ['Start a new chat in an AI service of your choice. ', beforePaste.en, ' Click the message box and press ', {strong:'Ctrl+V'}, ' (', {strong:'⌘+V'}, ' on a Mac). On a phone, touch and hold the message box, then select ', {strong:'Paste'}, '.'],
      'When you are ready, send the message.'
    ],
    notice: 'AI services may respond to the same request in different ways. It is worth checking claims that matter to you against the original sources.',
    close: 'Close',
    question: 'What would you like to explore?', placeholder: 'A topic is enough to get started.',
    sample: 'How did the collection of books in the New Testament take shape in different Christian communities?',
    problem: 'Enter a topic or question first. A topic alone is enough.',
    extra: 'Background and language', context: 'Background and particular areas of interest',
    optional: '(optional)', more: 'What would you particularly like to understand?',
    language: 'What language would you like the response in?', defaultLanguage: 'English',
    langHint: 'If you leave this blank, the prompt will ask for a response in English.',
    customise: 'Customise the prompt', start: 'How would you like the research to begin?', extras: 'Other requests',
    why: 'Why?', reset: 'Restore default options', keep: 'Your own text will stay in place.',
    core: 'Why do some parts of the prompt stay the same?',
    principles: 'Every version includes these requests to help you assess what the AI bases its answer on.',
    reasons: [
      ['Assessing sources.', 'A source may give a good account of what a community believes, even if it cannot establish whether those beliefs are true.'],
      ['References you can check.', 'A precise reference lets you read what the source says for yourself.'],
      ['Uncertainty.', 'It helps to know what remains unclear and which materials the AI could not access.'],
      ['Distinguishing facts from interpretations.', 'People can draw different conclusions from the same observations.'],
      ['Fair assessment.', 'The same criteria apply to different views. The strength of the evidence for each may still vary considerably.']
    ],
    editable: 'Once you have copied the prompt, you can edit these parts too.',
    paper: 'Prompt for the AI', region: 'Research prompt to copy', copy: 'Copy prompt',
    top: 'Top of prompt', save: 'Save as .txt', filename: 'Research-prompt.txt',
    privacy: 'Your browser builds the prompt. The tool does not store what you enter or send it to an AI service.',
    manual: 'Copy the prompt manually', select: 'Select all text', plain: 'Research prompt',
    manualHint: ['Your browser did not allow automatic copying. Press ', {strong:'Ctrl+C'}, ' (', {strong:'⌘+C'}, ' on a Mac) to copy the selected text. On a phone, touch and hold the text, then select ', {strong:'Copy'}, '.'],
    fallback: 'The interactive options need JavaScript. You can also copy the default prompt below by hand, replace the text in brackets with your topic and edit the prompt as you wish.',
    fields: { heading: 'Starting points for the research', topic: 'Topic or question', replace: '[Enter your topic or question here]', language: 'Language of the response' },
    messages: {
      clear: 'Clear example', example: 'Use example', missing: '[Topic or question missing]',
      empty: 'Topic missing', needTopic: 'Enter a topic or question to copy the prompt.',
      topic: 'Topic updated.', context: 'Background updated.', noContext: 'Background removed.', language: 'Response language updated.',
      show: 'View prompt', back: 'Back to options', words: 'words',
      copied: 'Research prompt copied to the clipboard.', reset: 'Default options restored. Your own text is unchanged.',
      initial: 'You can see the effect of your choices here.',
      newStart: 'New opening instructions', added: 'Added to the prompt', removed: 'Removed from the prompt',
      reminder: 'The prompt no longer asks for this. The AI may still do it on its own.',
      mode: 'The new opening instructions are highlighted in section 1.', addition: 'The new request is highlighted in section 6.', deletion: 'This request was removed from section 6. The others are unchanged.'
    },
    modes: [
      {
        key: 'clarify', label: 'Help me narrow the topic if needed.',
        why: 'A topic can lead in many directions. If the AI would otherwise have to choose one for you, this asks it to suggest a few options first. If your question is already specific enough, research can begin straight away.',
        text: [
          'If my topic or question is so broad that you would have to make choices on my behalf that would substantially affect the content of the research, help me narrow the scope first.',
          'Suggest a few distinct directions for the research. Briefly explain what each could help me find out. Include perspectives that someone new to the subject might not think of.',
          'Ask which direction I would like to take. Let me know that I can combine suggestions, propose another direction or ask for an overview first. In that case, wait for my reply before starting the research.',
          'If I have already asked for a broad overview or defined the scope clearly enough, start the research straight away.'
        ]
      },
      {
        key: 'overview', label: 'Give me an overview first.',
        why: 'An overview can help you find a question you could not yet put into words. You get a chance to choose a direction before the research goes further. This requires a service that lets you continue the conversation.',
        text: [
          'Start with a short overview of the topic in plain language. Explain the key concepts and suggest a few different perspectives from which to explore the topic.',
          'Then ask what I would like to explore in more detail. Wait for my reply before starting the in-depth research.'
        ]
      },
      {
        key: 'direct', label: 'Start the research straight away.',
        why: 'This can be useful when you want a report from a single request. If the topic is broad, the AI will have to choose what to cover. The prompt asks it to explain those choices.',
        text: [
          'Start the research straight away without waiting for me to clarify anything. If the topic is very broad, first give a structured overview and focus the research on the most important questions.',
          'Explain how you defined the scope, why you chose these perspectives and what important aspects you left out.'
        ]
      }
    ],
    wishes: [
      {
        key: 'terms', label: 'Explain any specialist terms you use.', on: true,
        why: 'You may come across unfamiliar words. Even an everyday word can have a different meaning in a particular field.',
        text: 'Explain specialist terms in plain language the first time you use them.'
      },
      {
        key: 'further', label: 'Suggest further questions at the end.', on: true,
        why: 'Research can reveal new ways to look at the original topic. Further questions can help you decide what, if anything, you would like to explore next.',
        text: 'At the end, suggest new questions worth exploring that came up during the research. Briefly explain what they could help me find out.'
      },
      {
        key: 'search', label: 'Suggest search terms I can use myself.', on: false,
        why: 'Your own searches may turn up sources the AI missed. Search terms in other languages may help you find original sources, for example.',
        text: 'At the end, suggest search queries I can use to find more information on my own. Where useful, include queries in languages other than the language of the response.'
      }
    ],
    sections: [
      {
        heading: 'Aim',
        body: [
          'I want to explore this topic in depth and form my own view.',
          'I want to understand what is known, how we know it, what different interpretations and explanations have been put forward, and what we still do not know.',
          'I also want to learn about anything essential to understanding the subject that I may not have considered or known to ask about.'
        ]
      },
      {
        heading: '1. Formulating the research question and defining its scope', id: 'start',
        body: [
          {slot:'mode'},
          'If I have given you only a topic, formulate the key questions needed to understand it. Take any clarifications I provide into account.',
          'Identify ambiguous concepts, implicit assumptions and problems with the way the question is framed. Assess whether there are sufficient grounds for the assumptions behind my question.',
          'Preserve the intent and scope of my original question and any wording that expresses uncertainty. Make your own significant interpretations and choices of scope clear.'
        ]
      },
      {
        heading: '2. Conducting the research',
        body: [
          'Choose research methods and sources suited to the subject.',
          'Explore the background, concepts, events and phenomena essential to understanding the subject, and the connections between them.',
          'Where relevant, distinguish observations, factual claims, interpretations, assumptions, value judgements and conclusions.',
          'Examine material that conflicts with your initial view as well. Consider whether your findings give you reason to revisit the framing of the question or the direction of your research.'
        ]
      },
      {
        heading: '3. Different views and explanations',
        body: [
          'If there are substantially different, well-reasoned views or competing explanations, present them in terms their knowledgeable advocates could recognise as their own.',
          'Examine the strongest arguments in their favour, the main objections and possible replies to those objections.',
          'Assess different views using consistent criteria. Give each view weight in proportion to the strength of the evidence supporting it.',
          'Explore the reasons for the main disagreements and identify observations that might help resolve them.'
        ]
      },
      {
        heading: '4. Sources and their assessment',
        body: [
          'Use primary sources and reliable scholarly research wherever possible. Draw on material published in other languages as well.',
          'Assess how suitable each source is for the specific point you use it to investigate.',
          'Trace important information back to its origins and assess whether the sources are independent of one another. Repetition of the same original information in several sources does not in itself confirm its accuracy.',
          'Read sources in context. Distinguish what they state directly from your own interpretations and inferences.',
          'Give precise references for key claims and, where possible, direct links to sources I can check.',
          'Do not invent sources, references, quotations or research findings.'
        ]
      },
      {
        heading: '5. Conclusions and uncertainties',
        body: [
          'Explain what conclusions the research supports and how strong the grounds for them are. Show how the sources lead to those conclusions.',
          'Identify significant uncertainties, conflicting information, gaps in the material and alternative explanations.',
          'Examine the extent to which the conclusions depend on initial assumptions, principles of interpretation or value judgements.',
          'Do not make assumptions about my beliefs, opinions or the results I might hope for.'
        ]
      },
      {
        heading: '6. Presenting the research', id: 'presentation',
        body: [
          'Start the research report itself with a short summary in plain language. Then present a thorough, clearly structured account of your research in my chosen language.',
          {slot:'terms'},
          'Conclude by identifying the important questions that remain open, the sources I can use to check the main findings and ways I could continue exploring the topic on my own.',
          {slot:'further'},
          {slot:'search'}
        ]
      },
      {
        heading: '7. Technical limitations',
        body: [
          'State which sources you were able to open and check yourself. Explain how any limits on access to information affect your findings.',
          'If you cannot check any sources, say so at the outset. In that case, break down the research question, draw up a research plan and suggest suitable types of sources for me to explore on my own.',
          'Do not claim to have examined sources you have not checked.'
        ]
      }
    ]
  }
};

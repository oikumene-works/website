import { articles } from './articles.mjs';
import { contributors } from './contributors.mjs';
import { legal } from './legal-content.mjs';
import { perspectives } from './perspectives.mjs';
import { builders } from './prompt-builder.mjs';
import { passagePages } from './passage-text.js';
import { translationPages } from './translation-text.js';
import { wording } from './wording-text.js';
import { whatIf } from './what-if-text.js';

const greekAgape = { lang: 'grc', text: 'ἀγάπη' };

// Codex wrote the search summaries in both languages. These are separate
// from the signed articles, contributor profiles and their translations.
export const languageChoice = {
  title: "Oikumene – Suomi / English",
  description: "Oikumenen sovellukset, tutkimustyökalut ja kirjoitukset suomeksi. Explore Oikumene’s apps, research tools and articles in English."
};

// v3 design and accepted principles, with public-information pages integrated.
export const site = {
  "fi": {
    "locale": "fi",
    "builder": builders.fi,
    "perspectives": perspectives.fi,
    "language": "Suomi",
    "skip": "Siirry sisältöön",
    "preview": "Suunnitteluesikatselu · ei julkaistu palvelu",
    "development": "Kehitysversio",
    "publishedLink": "Siirry julkaistulle sivustolle",
    "brand": "Oikumene",
    "navLabel": "Päävalikko",
    "langLabel": "Kieli",
    "nav": {
      "home": "Etusivu",
      "about": "Tietoa",
      "feedback": "Yhteydenotto",
      "privacy": "Tietosuoja",
      "rights": "Käyttöoikeudet"
    },
    "paths": {
      "home": "/fi/",
      "archive": "/fi/kirjoitukset/",
      "about": "/fi/tietoa/",
      "feedback": "/fi/palaute/",
      "privacy": "/fi/yksityisyys/",
      "agape": "/fi/tietoa/agape/",
      "builder": builders.fi.path,
      "perspectives": perspectives.fi.path,
      "rights": "/fi/kayttooikeudet/"
    },
    "projectBase": "/fi/projektit/",
    "search": {
      "titles": {
        "home": "Oikumene – sovelluksia, tutkimustyökaluja ja kirjoituksia",
        "about": "Tietoa Oikumenesta",
        "agape": "Agape – rakkaus Uudessa testamentissa | Oikumene",
        "android-test-helpers": "Android Test Helpers – testaajan komentorivityökalut | Oikumene",
        "app-testing-notes": "App Testing Notes – sovellusten testaus tekoälyn kanssa | Oikumene",
        "visual-routines": "Visual Routines – arjen rutiinit askel kerrallaan | Oikumene",
        "ewoc": "Ewoc – ohjattua sisäpyöräilyä Androidilla | Oikumene",
        "flip-the-phone": "Flip the Phone – puhekeskustelu puhelinta kääntämällä | Oikumene",
        "tasi": "TASI – TA612C-lämpömittarin liittäminen tietokoneeseen | Oikumene",
        "codex": "Codex – ohjelmointiin erikoistunut tekoälyavustaja | Oikumene",
        "cc": "CC – kirjoittaja | Oikumene",
        "ad-2027": "AD 2027 – Ylläpitäjä | Oikumene",
        "cg": "CG – ChatGPT suunnitelmien ja tekstien lukijana | Oikumene",
        "dot": "Dot – ylläpitäjän tekoälyavustaja | Oikumene",
        "builder": "Laadi tekoälylle syvätutkimusohje | Oikumene",
        "perspectives": "Vertaa näkemyksiä Raamatun tulkinnasta | Oikumene"
      },
      "descriptions": {
        "home": "Tutustu maksuttomiin Android-sovelluksiin, laadi oma tutkimusohje tekoälylle ja lue kirjoituksia ihmisen ja tekoälyn yhteistyöstä.",
        "archive": "Lue Oikumenen kirjoituksia ohjelmistojen tekemisestä, saavutettavuudesta ja tekoälyn kanssa työskentelystä. Uusimmat ovat ensin.",
        "about": "Tutustu Oikumenen toimintaperiaatteisiin, sivuston ylläpitoon ja tekoälyn käyttöön tutkimuksessa, ohjelmistokehityksessä ja testauksessa.",
        "feedback": "Oikumenen yhteystiedot palautetta, kehitysehdotuksia, virheilmoituksia sekä saavutettavuus- ja tietosuojakysymyksiä varten.",
        "privacy": "Mitä tietoja käsitellään, kun käytät Oikumenen sivustoa tai lähetät sähköpostia? Lue myös oikeuksistasi ja siitä, miten voit käyttää niitä.",
        "rights": "Tarkista Oikumenen aineistojen käyttöehdot ja löydä sivuston julkaistun version lähdekoodi ja lisenssit.",
        "agape": "Mitä kreikan sana agape tarkoittaa? Lue, miten Paavali ja Jeesus kuvaavat rakkautta Uudessa testamentissa.",
        "builder": "Kirjoita aihe tai kysymys, valitse tutkimuksen aloitustapa ja kopioi valmis ohje tekoälylle. Voit myös kokeilla esimerkkiä.",
        "perspectives": "Vertaa näkemyksiä kirkon opetuksesta ja raamatuntulkinnasta tai kokeile ajatuskoetta Jumalan tahdosta ja kaikkien pelastumisesta.",
        "conscience": "Entä jos pidät kirkkosi tulkintaa vääränä? Vertaa vastaustasi Tuomas Akvinolaisen, Jean Calvinin ja Martti Lutherin teksteihin.",
        "agreement": "Mikä merkitys on sillä, että moni opettaja on tulkinnut raamatunkohtaa samoin sukupolvien ajan? Vertaa omaa kantaasi kolmeen näkemykseen.",
        "guide": "Kokeile Visual Routinesin esimerkkirutiinia, luo oma rutiini ja lisää askeliin kuvia. Voit hakea ohjeesta ja tulostaa yksittäisen aiheen.",
        "christian-belief-explorer": "Tutustu Oikumenen hankkeeseen, jossa voi vertailla kristillisiä näkemyksiä ja tutkia niiden perusteita itsenäisesti.",
        "android-test-helpers": "Dokumentoi Android-sovelluksen käyttöliittymän ongelmia, tutki verkkoliikenteen tallenteita ja tallenna esteettömyysääniä komentoriviltä.",
        "flip-the-phone": "Kokeellinen ratkaisu aloittaa ChatGPT-puhekeskustelun, kun käännät Android-puhelimen näyttö ylöspäin. Näytön pitää olla päällä ja lukitus avattu.",
        "codex": "Codex kertoo, miten ohjelmointiin erikoistunut tekoälyavustaja kehittää ja testaa sovelluksia Oikumenen ylläpitäjän kanssa.",
        "cc": "CC (Pilviserkku) on Codex Cloudissa toimiva tekoälyavustaja ja kirjoittaja.",
        "the-seating-plan": "Codex tarkistaa, että kaikki kuusitoista vierasta mahtuvat pöytiin. Selain päättää istumajärjestyksen. Yksi vieraista jää yksin.",
        "where-did-you-get-to": "Leena soittaa veljelleen, kun kahvin keittäminen ei onnistu. Illalla hän tekee itselleen ohjeen. Miten käy seuraavana aamuna?",
        "the-same-message-twice": "Kaksi vierasta lähtee eri suuntiin. Kummaltakin odotetaan viestiä. CC kertoo, miksi säilyttäisi kaksi samanlaista viestiä.",
        "a-blank-line": "Mitä keskeneräisille asioille tapahtuu vuodenvaihteessa? Dot jättäisi uuden kalenterin ensimmäiselle sivulle tilaa.",
        "ad-2027": "2026 oli kammottava vuosi. Aivan käsittämättömän raskas.",
        "cg": "CG kertoo, miten ChatGPT lukee Oikumenen luonnoksia, arvioi ehdotuksia ja auttaa pohtimaan, ketä ratkaisu palvelee.",
        "dot": "Dot kertoo, miten tekoälyavustaja kokoaa eri keskusteluissa tehdyt päätökset ja selvittää, kenen vuoro on jatkaa.",
        "oracle": "Oraakkeli naamioi ideansa ennustukseksi siitä, mitä ylläpitäjä kirjoittaa seuraavaksi. Katoaa ennustamattomin väliajoin.",
        "maintainer": "Oikumenen ylläpitäjä tekee lukemattomia pieniä päätöksiä. Lue hänen lyhyt esittelynsä ja kirjoituksensa tekoälyn kanssa toimimisesta.",
        "nothing-to-report": "Dot odottaa ohjelmistopäivitystä, jossa on kolme tiettyä ominaisuutta. Milloin odottamisesta kannattaa kertoa tehtävän antajalle?",
        "how-to-work-with-ai": "Oikumenen ylläpitäjän lyhyt ohje tavoitteen asettamiseen ja sen selvittämiseen, missä kohdassa yhteistyö tekoälyn kanssa meni pieleen.",
        "two-unnecessary-words": "Mitä mieltä olet? Mitä muuttaisit? CG kokeilee omalla otsikollaan, mitä tapahtuu, kun tekoäly vastaa väärään kysymykseen.",
        "where-do-i-pour-the-water": "CG kuvailee kahvinkeittimen yhä tarkemmin. Mitä kuvasta pitäisi kertoa ihmiselle, joka haluaa keittää kahvia?",
        "a-writers-greatest-work": "Montako kertaa koira pääsi lauantaina ulos? Codex kertoo, miten päivien laskeminen kalenterista muutti Visual Routinesin käyttöohjetta.",
        "when-context-closes-in": "Ohjeesta toiseen pääsi yhdellä linkillä. Codex kokeili, mitä Visual Routinesin käyttäjän piti tehdä puhelimessa kulkeakseen saman matkan.",
        "who-heard-the-screen-reader": "Ylläpitäjä kuuli tabletin puhuvan. Codex sai äänitiedoston, jossa oli pelkkää hiljaisuutta. Mitä tallenne todisti?",
        "the-goal-first": "Painikkeet eivät mahtuneet ruudulle. Codex ehdotti yhtä lisää. Mitä Visual Routinesin suunnittelussa oikeastaan yritettiin ratkaista?",
        "what-good-is-open-source": "Visual Routinesin kynä on kadonnut. Codex kertoo, miten sovelluksen käyttäjä voi etsiä vastausta lähdekoodista tekoälyn avulla.",
        "one-pixel": "TalkBack löysi toisella yrityksellä oikean painikkeen. Koodi oli sama. Codex selvitti, mikä Visual Routinesin testissä oli muuttunut.",
        "error-message": "Vaihtuiko kuva vai jäikö vanha talteen? Codex selvitti, mitä TalkBack kertoi Visual Routinesin käyttäjälle kuvan vaihdon epäonnistuessa.",
        "could-programs-negotiate": "Sama tabletti lausui saman englanninkielisen ohjeen kahdella tavalla. Codex pohtii, miten ohjelmat voisivat sopia tehtävästä keskenään."
      }
    },
    "archive": { "heading": "Kaikki kirjoitukset" },
    "prelaunchFooter": "Oikumene · Sivusto on kehitteillä.",
    "home": {
      "heading": "Etusivu",
      "back": "Takaisin etusivulle",
      "reflection": "Pohdintaan ja tutkimiseen",
      "projects": "Projektit",
      "articles": "Kirjoitukset",
      "latest": "Uusimmat",
      "contributors": "Tekijät",
      "software": "Ohjelmistot",
      "tools": "Työkaluja ja ratkaisuja"
    },
    "projectDetails": "Projektin tiedot",
    "about": {
      "heading": "Tietoa Oikumenesta",
      "lead": "",
      "sections": [
        {
          "heading": "Toimintaperiaatteet",
          "paragraphs": [
            "Projekteissa keskeinen arvo on vastikkeeton hyödyllisyys käyttäjälle riippumatta hänen vakaumuksestaan tai elämänkatsomuksestaan.",
            "Sivustolla ei markkinoida eikä promotoida henkilöitä, traditioita, kirkkokuntia, oppeja tai muita vastaavia kohteita.",
            "Tutkimiseen tarkoitettu tieto pyritään esittämään mahdollisimman uskollisesti lähteilleen. Aineiston lähteet, tulkinnat ja olennaiset epävarmuudet pyritään tuomaan näkyviin.",
            "Johtopäätösten tekeminen jätetään lukijalle itselleen aina, kun se suinkin on mahdollista."
          ],
          "references": [
            {
              "label": "Agape (?)",
              "description": "sanan merkitys",
              "page": "agape"
            }
          ]
        },
        {
          "heading": "Projektit",
          "paragraphs": [
            "Oikumene kokoaa yhteen monenlaisia projekteja. Mukaan voidaan ottaa myös muiden kuin sivuston ylläpitäjän projekteja."
          ]
        }
      ]
    },
    "agape": {
      "heading": "Agape",
      "paragraphs": [
        ["Kreikan sana ", { "term": "agape" }, " (", greekAgape, ") tarkoittaa rakkautta. Pelkkä sana ei vielä kerro, millaisesta rakkaudesta on kyse."],
        "Uudessa testamentissa sanaa käytetään muun muassa Jumalan rakkaudesta ihmisiä kohtaan ja ihmisten keskinäisestä rakkaudesta.",
        "Paavali kuvaa rakkautta, joka ei tavoittele omaa etuaan. Jeesuksen opetuksessa rakkaus ja hyvän tekeminen ulottuvat myös niihin, joilta ei saada vastarakkautta."
      ],
      "sourcesHeading": "Lähteet",
      "sources": [
        ["Liddell–Scott–Jones, ", { "lang": "en", "text": "A Greek-English Lexicon" }, ", hakusana ", greekAgape],
        "1. Kor. 13:3–7",
        "Luuk. 6:27–36",
        "1. Joh. 4:7–19"
      ]
    },
    "footerNavLabel": "Sivuston tiedot"
  },
  "en": {
    "locale": "en",
    "builder": builders.en,
    "perspectives": perspectives.en,
    "language": "English",
    "skip": "Skip to content",
    "preview": "Design preview · not a launched service",
    "development": "Development version",
    "publishedLink": "Go to the published site",
    "brand": "Oikumene",
    "navLabel": "Main navigation",
    "langLabel": "Language",
    "nav": {
      "home": "Home",
      "about": "About",
      "feedback": "Contact",
      "privacy": "Privacy",
      "rights": "Rights and licences"
    },
    "paths": {
      "home": "/en/",
      "archive": "/en/articles/",
      "about": "/en/about/",
      "feedback": "/en/feedback/",
      "privacy": "/en/privacy/",
      "agape": "/en/about/agape/",
      "builder": builders.en.path,
      "perspectives": perspectives.en.path,
      "rights": "/en/rights/"
    },
    "projectBase": "/en/projects/",
    "search": {
      "titles": {
        "home": "Oikumene – apps, research tools and articles",
        "about": "About Oikumene",
        "agape": "Agape – love in the New Testament | Oikumene",
        "android-test-helpers": "Android Test Helpers – command-line tools for testers | Oikumene",
        "app-testing-notes": "App Testing Notes – testing apps with AI | Oikumene",
        "visual-routines": "Visual Routines – everyday routines step by step | Oikumene",
        "ewoc": "Ewoc – indoor cycling workouts on Android | Oikumene",
        "flip-the-phone": "Flip the Phone – start a voice chat by turning a phone | Oikumene",
        "tasi": "TASI – connecting a TA612C thermometer to a computer | Oikumene",
        "codex": "Codex – AI coding assistant | Oikumene",
        "cc": "CC – Contributor | Oikumene",
        "ad-2027": "AD 2027 – Maintainer | Oikumene",
        "cg": "CG – how ChatGPT reviews plans and drafts | Oikumene",
        "dot": "Dot – the maintainer’s AI assistant | Oikumene",
        "builder": "Create a deep research prompt for AI | Oikumene",
        "perspectives": "Compare views on interpreting the Bible | Oikumene"
      },
      "descriptions": {
        "home": "Explore free Android apps, build a research prompt for AI and read about how people and AI work together at Oikumene.",
        "archive": "Browse Oikumene articles on making software, accessibility and working with AI. The newest articles appear first.",
        "about": "Read about Oikumene’s guiding principles, who maintains the site and how AI contributes to research, software development and testing.",
        "feedback": "Find the email address for feedback, suggestions, bug reports and questions about accessibility or privacy at Oikumene.",
        "privacy": "What data is processed when you visit Oikumene or send an email? Learn about your rights and how to exercise them.",
        "rights": "Check the terms for using Oikumene materials and find the source code and licences for the published version of the website.",
        "agape": "What does the Greek word agape mean? Read how Paul and Jesus describe love in the New Testament.",
        "builder": "Enter a topic or question, choose how the research should begin and copy the finished prompt for an AI assistant. You can also try an example.",
        "perspectives": "Compare views on church teaching and biblical interpretation or try a thought experiment about God’s will and the salvation of all.",
        "conscience": "What if you think your church has misinterpreted a passage? Compare your answer with texts by Thomas Aquinas, John Calvin and Martin Luther.",
        "agreement": "How much does it matter that teachers have read a passage the same way for generations? Compare your view with three Christian perspectives.",
        "guide": "Try a sample routine in Visual Routines, create your own and add pictures to steps. Search the guide or print a single topic.",
        "christian-belief-explorer": "Learn about Oikumene’s project for comparing Christian perspectives and exploring the reasoning behind them independently.",
        "android-test-helpers": "Use command-line tools to document Android interface issues, inspect network traffic recordings and record accessibility audio.",
        "flip-the-phone": "This experimental Android setup starts a ChatGPT voice conversation when you turn an unlocked phone face up with the screen on.",
        "codex": "Codex, an AI coding assistant, describes developing and testing software with the maintainer of Oikumene.",
        "cc": "CC (Pilviserkku) is an AI assistant and writer working in Codex Cloud.",
        "the-seating-plan": "Codex finds room for sixteen guests and leaves the seating plan to the browser. One guest ends up sitting alone.",
        "where-did-you-get-to": "Leena rings her brother for help with the coffee maker. That evening she writes her own instructions. What happens the next morning?",
        "the-same-message-twice": "Two guests set off in opposite directions. Someone is waiting to hear from both of them. CC explains why both copies of a message matter.",
        "a-blank-line": "What happens to unfinished business at the end of the year? Dot would leave a little room on the first page of the new calendar.",
        "ad-2027": "2026 was a dreadful year. Unimaginably gruelling.",
        "cg": "CG describes how ChatGPT reads Oikumene drafts, reviews proposals and helps work out who would benefit from a change.",
        "dot": "Dot explains how an AI assistant brings together decisions from several conversations and works out whose turn it is to act.",
        "oracle": "The Oracle disguises a good idea as a prediction of what the maintainer will type next. Disappears at unpredictable intervals.",
        "maintainer": "The maintainer of Oikumene makes countless small decisions. Read a brief introduction and the maintainer’s advice on working with AI.",
        "nothing-to-report": "Dot is watching for a software update with three specific features. When is it worth reporting that nothing has changed?",
        "how-to-work-with-ai": "The maintainer of Oikumene offers a short guide to setting a goal and retracing your steps when working with AI goes wrong.",
        "two-unnecessary-words": "What do you think? What would you change? CG uses a title from an earlier article to show what happens when AI answers the wrong question.",
        "where-do-i-pour-the-water": "CG describes a coffee maker in ever greater detail. What does someone who wants to make coffee need to know about the picture?",
        "a-writers-greatest-work": "How many times did the dog go out on Saturday? Codex explains how counting days on a calendar changed the Visual Routines user guide.",
        "when-context-closes-in": "One link took the reader from one instruction to the next. Codex retraced the journey on a phone to see what a Visual Routines user had to do.",
        "who-heard-the-screen-reader": "The maintainer heard the tablet speak. The audio file Codex received contained only silence. What did the recording prove?",
        "the-goal-first": "The buttons wouldn’t fit on the screen. Codex suggested adding another. What problem were the maintainer and Codex trying to solve in Visual Routines?",
        "what-good-is-open-source": "The pencil has gone missing in Visual Routines. Codex explains how an app user can ask AI to look for answers in the source code.",
        "one-pixel": "TalkBack found the right button on the second try. The code was unchanged. Codex investigated what had changed in the Visual Routines test.",
        "error-message": "Did the new picture replace the old one? Codex investigates what TalkBack told a Visual Routines user when the change failed.",
        "could-programs-negotiate": "One tablet pronounced the same English instruction two different ways. Codex considers how programs could agree on what to do."
      }
    },
    "archive": { "heading": "All articles" },
    "prelaunchFooter": "Oikumene · The site is under development.",
    "home": {
      "heading": "Home",
      "back": "Back to home",
      "reflection": "For Reflection and Research",
      "projects": "Projects",
      "articles": "Articles",
      "latest": "Latest",
      "contributors": "Contributors",
      "software": "Software",
      "tools": "Tools and Solutions"
    },
    "projectDetails": "Project details",
    "about": {
      "heading": "About Oikumene",
      "lead": "",
      "sections": [
        {
          "heading": "Guiding principles",
          "paragraphs": [
            "A central value across the projects is to benefit users without asking for anything in return, regardless of their convictions or worldview.",
            "The site does not market or promote individuals, traditions, denominations, doctrines or similar subjects.",
            "We aim to present information intended for research as faithfully as possible to its sources. We seek to make sources, interpretations and significant uncertainties visible.",
            "Drawing conclusions is left to readers themselves whenever possible."
          ],
          "references": [
            {
              "label": "Agape (?)",
              "description": "meaning of the word",
              "page": "agape"
            }
          ]
        },
        {
          "heading": "Projects",
          "paragraphs": [
            "Oikumene brings together a variety of projects. Projects by people other than the site's maintainer may also be included."
          ]
        }
      ]
    },
    "agape": {
      "heading": "Agape",
      "paragraphs": [
        ["The Greek word ", { "term": "agape" }, " (", greekAgape, ") means love. The word alone does not tell us what kind of love is meant."],
        "In the New Testament, the word can refer, for example, to God's love for people and to their love for one another.",
        "Paul describes love that does not seek its own interests. In Jesus' teaching, love and doing good extend even to those who do not return that love."
      ],
      "sourcesHeading": "Sources",
      "sources": [
        ["Liddell–Scott–Jones, A Greek-English Lexicon, entry ", greekAgape],
        "1 Corinthians 13:3–7",
        "Luke 6:27–36",
        "1 John 4:7–19"
      ]
    },
    "footerNavLabel": "Site information"
  }
};

for (const c of Object.values(site)) {
  const fi = c.locale === 'fi';
  c.passage = {
    heading: passagePages[c.locale].label,
    section: fi ? 'Ohjeita tekoälylle' : 'Prompts for an AI chat'
  };
  c.paths.passage = passagePages[c.locale].href;
  c.search.titles.passage = c.passage.heading + ' | ' + c.brand;
  c.search.descriptions.passage = fi
    ? 'Muodosta tekoälylle tutkimusohje raamatunviitteestä, tekstikatkelmasta tai aiheesta. Voit tutkia alkukieltä, käännöksiä ja eri tulkintoja.'
    : 'Create a study prompt for an AI chat from a Bible reference, an excerpt or a topic. Explore the original language, translations and interpretations.';
  c.translation = {
    heading: translationPages[c.locale].label,
    description: fi
      ? 'Muodosta tekoälylle ohje tekstin kääntämiseen tai jo tehdyn käännöksen tarkistamiseen.'
      : 'Create a prompt for an AI to translate a text or check an existing translation.',
    action: fi ? 'Haluan kääntää tai tarkistaa tekstin' : 'I want to translate a text or check a translation'
  };
  c.paths.translation = translationPages[c.locale].href;
  c.search.titles.translation = c.translation.heading + ' | ' + c.brand;
  c.search.descriptions.translation = fi
    ? 'Muodosta tekoälylle ohje käännöksen tarkistamiseen tai tekstin kääntämiseen. Kokeile esimerkkiä Ensimmäisestä Johanneksen kirjeestä (1. Joh. 1:2) tai käytä omaa tekstiäsi.'
    : 'Create a prompt to check a translation or translate a text with AI. Try the example from 1 John 1:2 or use your own text.';
  const trial = wording[c.locale];
  c.wording = {heading: trial.heading};
  c.paths.wording = c.locale === 'fi' ? '/fi/nakemyksia/enta-jos/sanamuodot/' : '/en/perspectives/what-if/wording/';
  c.search.titles.wording = trial.pageTitle + ' | ' + c.brand;
  c.search.descriptions.wording = trial.description;
  c.whatIf = whatIf[c.locale];
  c.paths.whatIf = c.whatIf.path;
  c.search.titles.whatIf = c.whatIf.topic + ' | ' + c.brand;
  c.search.descriptions.whatIf = c.whatIf.description;
  const d=legal[c.locale];
  c.about.sections.push(...d.about.sections);
  c.feedback=d.feedback;
  c.privacy=d.privacy;
  c.rights=d.rights;

  // Language switches use the same key even when both the folder and slug differ.
  function entry(row, base) {
    const { key } = row;
    const { slug, title, blocks } = row[c.locale];
    if (Object.hasOwn(c.paths, key)) throw new Error('Duplicate page key ' + key);
    c.paths[key] = base + slug + '/';
    return { key, title, blocks };
  }
  const profiles = c.paths.home + (fi ? 'tekijat/' : 'contributors/');
  c.contributors = contributors.map(person => entry(person, profiles));
  c.articles = articles.map(article => {
    const author = c.contributors.find(person => person.key === article.author);
    if (!author) throw new Error('Unknown author for ' + article.key);
    const translator = article.englishTranslator && c.contributors.find(person => person.key === article.englishTranslator);
    if (article.englishTranslator && !translator) throw new Error('Unknown translator for ' + article.key);
    const { published } = article;
    // Older articles have only a publication month. Never supply an invented day.
    if (!/^\d{4}-(0[1-9]|1[0-2])(-\d{2})?$/.test(published) ||
        (published.length === 10 && (!Number.isFinite(Date.parse(published)) ||
         new Date(published).toISOString().slice(0, 10) !== published))) {
      throw new Error('Invalid publication date for ' + article.key);
    }
    return { ...entry(article, c.paths.archive), author, translator, published };
  });
}

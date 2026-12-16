import { legal } from './legal-content.mjs';
import { perspectives } from './perspectives.mjs';
import { aiAnswers } from './ai-answers.mjs';

// Luke 6:37, SBLGNT. Omit the apparatus marker, retaining the edition's
// punctuation. In the transliteration ē represents η, y represents υ.
// Keep each expression, its transliteration and both glosses together.
// The two particles in οὐ μὴ form a single emphatic negative.
const word = (greek, latin, fi, en) => ({ greek, latin, fi, en });
const lukeGreek = {
  sentences: [
    [
      [
        word('Καὶ', 'Kai', 'Ja', 'And'),
        word('μὴ', 'mē', 'älkää', 'do not'),
        word('κρίνετε,', 'krinete,', 'tuomitko,', 'judge,')
      ],
      [
        word('καὶ', 'kai', 'niin', 'and'),
        word('οὐ μὴ', 'ou mē', 'ei varmasti', 'by no means'),
        word('κριθῆτε·', 'krithēte·', 'teitä tuomita.', 'will you be judged.')
      ]
    ],
    [
      [
        word('καὶ', 'kai', 'Ja', 'And'),
        word('μὴ', 'mē', 'älkää', 'do not'),
        word('καταδικάζετε,', 'katadikazete,', 'langettako tuomiota,', 'condemn,')
      ],
      [
        word('καὶ', 'kai', 'niin', 'and'),
        word('οὐ μὴ', 'ou mē', 'ei varmasti', 'by no means'),
        word('καταδικασθῆτε.', 'katadikasthēte.', 'teille langeteta tuomiota.', 'will you be condemned.')
      ]
    ],
    [
      [
        word('ἀπολύετε,', 'apolyete,', 'Vapauttakaa,', 'Release,'),
        word('καὶ', 'kai', 'niin', 'and'),
        word('ἀπολυθήσεσθε·', 'apolythēsesthe·', 'teidät vapautetaan.', 'you will be released.')
      ]
    ]
  ],
  credit: [
    {label: 'The Greek New Testament: SBL Edition', url: 'https://ebible.org/grcsbl/LUK06.htm#V37'},
    ' (Michael W. Holmes). © 2010 Society of Biblical Literature and Logos Bible Software. ',
    {label: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/'},
    '.'
  ]
};

// v3 design and accepted principles, with public-information pages integrated.
export const site = {
  "fi": {
    "locale": "fi",
    "perspectives": perspectives.fi,
    "aiAnswers": aiAnswers.fi,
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
      "about": "Tietoa Oikumenesta",
      "feedback": "Yhteydenotto",
      "privacy": "Tietosuoja",
      "rights": "Käyttöoikeudet"
    },
    "paths": {
      "home": "/fi/",
      "about": "/fi/tietoa/",
      "feedback": "/fi/palaute/",
      "privacy": "/fi/yksityisyys/",
      "agape": "/fi/tietoa/agape/",
      "luke": "/fi/tietoa/luuk-6-37/",
      "perspectives": perspectives.fi.path,
      "aiAnswers": aiAnswers.fi.path,
      "rights": "/fi/kayttooikeudet/"
    },
    "projectBase": "/fi/projektit/",
    "prelaunchFooter": "Oikumene · Sivusto on kehitteillä.",
    "home": {
      "heading": "Etusivu",
      "back": "Takaisin etusivulle",
      "reflection": "Pohdintaan ja tutkimiseen",
      "projects": "Projektit",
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
              "label": "Luuk. 6:37",
              "page": "luke"
            },
            {
              "label": "Mitä agape tarkoittaa?",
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
    "luke": {
      "heading": "Luuk. 6:37",
      "intro": "Itselleni:",
      "lines": [
        "Älkää tuomitko, niin teitä ei varmasti tuomita.",
        "Älkää langettako tuomiota, niin teille ei varmasti langeteta tuomiota.",
        "Vapauttakaa, niin teidät vapautetaan."
      ],
      "credit": "Suomennos kreikasta, Oikumene.",
      "greek": lukeGreek,
      "greekHeading": "Kreikka, translitterointi ja suomenkieliset vastineet",
      "sourceNote": "Tekstikriittiset merkinnät on jätetty pois. Translitterointi ja suomenkieliset vastineet ovat Oikumenen.",
      "noteHeading": "Käännöksestä",
      "note": "Viimeisen lauseen voi kääntää myös ”Antakaa anteeksi, niin teille annetaan anteeksi.”"
    },
    "agape": {
      "heading": "Agape",
      "paragraphs": [
        "Agape (kreik. ἀγάπη) tarkoittaa rakkautta. Sana ei itsessään rajaa rakkautta yhteen tiettyyn lajiin.",
        "Uudessa testamentissa sanaa käytetään muun muassa Jumalan rakkaudesta ihmisiä kohtaan ja ihmisten keskinäisestä rakkaudesta. Paavali kuvaa rakkautta, joka ei tavoittele omaa etuaan. Jeesuksen opetuksessa rakkaus ja hyvän tekeminen ulottuvat myös niihin, joilta ei saada vastarakkautta."
      ],
      "sourcesHeading": "Lähteet",
      "sources": "Liddell–Scott–Jones, A Greek-English Lexicon, hakusana ἀγάπη; 1. Kor. 13:4–7; Luuk. 6:27–36; 1. Joh. 4:7–19."
    },
    "footerNavLabel": "Sivuston tiedot"
  },
  "en": {
    "locale": "en",
    "perspectives": perspectives.en,
    "aiAnswers": aiAnswers.en,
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
      "about": "About Oikumene",
      "feedback": "Contact",
      "privacy": "Privacy",
      "rights": "Rights and licences"
    },
    "paths": {
      "home": "/en/",
      "about": "/en/about/",
      "feedback": "/en/feedback/",
      "privacy": "/en/privacy/",
      "agape": "/en/about/agape/",
      "luke": "/en/about/luke-6-37/",
      "perspectives": perspectives.en.path,
      "aiAnswers": aiAnswers.en.path,
      "rights": "/en/rights/"
    },
    "projectBase": "/en/projects/",
    "prelaunchFooter": "Oikumene · The site is under development.",
    "home": {
      "heading": "Home",
      "back": "Back to home",
      "reflection": "For Reflection and Research",
      "projects": "Projects",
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
              "label": "Luke 6:37",
              "page": "luke"
            },
            {
              "label": "What does agape mean?",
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
    "luke": {
      "heading": "Luke 6:37",
      "intro": "Note to self:",
      "lines": [
        "Do not judge, and by no means will you be judged.",
        "Do not condemn, and by no means will you be condemned.",
        "Release, and you will be released."
      ],
      "credit": "Translated from the Greek by Oikumene.",
      "greek": lukeGreek,
      "greekHeading": "Greek text, transliteration and English equivalents",
      "sourceNote": "Textual notes omitted. Transliteration and English equivalents by Oikumene.",
      "noteHeading": "About the translation",
      "note": "The last sentence can also be translated “Forgive, and you will be forgiven.”"
    },
    "agape": {
      "heading": "Agape",
      "paragraphs": [
        "Agape (Greek: ἀγάπη) means love. The word itself does not restrict love to any one particular kind.",
        "In the New Testament, the word is used, among other things, for God's love for human beings and for the love people have for one another. Paul describes love that does not seek its own interests. In Jesus' teaching, love and doing good extend even to those who do not return that love."
      ],
      "sourcesHeading": "Sources",
      "sources": "Liddell–Scott–Jones, A Greek-English Lexicon, entry ἀγάπη; 1 Corinthians 13:4–7; Luke 6:27–36; 1 John 4:7–19."
    },
    "footerNavLabel": "Site information"
  }
};

for (const c of Object.values(site)) {
  const d=legal[c.locale];
  c.about.sections.push(...d.about.sections);
  c.feedback=d.feedback;
  c.privacy=d.privacy;
  c.rights=d.rights;
}

import { articles } from './articles.mjs';
import { contributors } from './contributors.mjs';
import { legal } from './legal-content.mjs';
import { perspectives } from './perspectives.mjs';
import { builders } from './prompt-builder.mjs';

const greekAgape = { lang: 'grc', text: 'ἀγάπη' };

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
  const d=legal[c.locale];
  c.about.sections.push(...d.about.sections);
  c.feedback=d.feedback;
  c.privacy=d.privacy;
  c.rights=d.rights;

  // Language switches use the same key even when both the folder and slug differ.
  const fi = c.locale === 'fi';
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
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(published)) throw new Error('Invalid publication month for ' + article.key);
    return { ...entry(article, c.paths.archive), author, translator, published };
  });
}

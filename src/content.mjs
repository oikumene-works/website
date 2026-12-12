import { legal } from './legal-content.mjs';

// Working copy for the technical preview. Editorial approval is separate.
// Keep FI and EN independent, but preserve matching page identities.
export const site = {
  fi: {
    locale: 'fi', language: 'Suomi', other: 'English',
    skip: 'Siirry sisältöön', preview: 'Tekninen esikatselu · ei julkaistu palvelu',
    nav: {"home":"Etusivu","about":"Tietoa Oikumenesta","feedback":"Yhteydenotto","privacy":"Tietosuoja","rights":"Käyttöoikeudet"},
    paths: {"home":"/fi/","about":"/fi/tietoa/","feedback":"/fi/palaute/","privacy":"/fi/yksityisyys/","rights":"/fi/kayttooikeudet/"},
    brand: 'Oikumene Works',
    footer: 'Sivusto on kehitteillä. Tämä versio on tekninen kokeilu, ei valmis teologinen palvelu.',
    home: {
      kicker: 'Kristillinen ajattelu',
      heading: 'Tutki kysymyksiä. Vertaa näkemyksiä.',
      lead: 'Oikumene Works kehittää kysymyksiin ja lähteisiin perustuvia välineitä kristillisten näkemysten tarkasteluun.',
      section: 'Kehitteillä: Christian Belief Explorer',
      description: 'Tavoitteena on auttaa käyttäjää ymmärtämään omia käsityksiään ja tarkastelemaan niiden yhtäläisyyksiä ja eroja muihin kristillisiin näkemyksiin. Käyttäjää ei pyritä sijoittamaan yhteen valmiiseen luokkaan.',
      status: 'Kysymykset ja lähdeaineisto ovat vielä kehitysvaiheessa. Tässä esikatselussa ei esitetä valmiita tuloksia tai kysymyssarjaa.',
      cta: 'Tutustu hankkeeseen'
    },
    about: {
      heading: legal.fi.about.heading,
      lead: legal.fi.about.lead,
      section: legal.fi.about.section,
      sections: legal.fi.about.sections,
      paragraphs: ['Kysymysten tarkoitus on auttaa käyttäjää jäsentämään omaa ajatteluaan. Vertailut perustuvat nimettyihin näkemyksiin ja lähteisiin; ne eivät ole arvio käyttäjän uskosta.', 'Ensimmäisen pilotin aihe on Raamattu ja sen tulkinnan auktoriteetti. Varsinainen kysymyssisältö ja vertailut ovat vielä kokeiluasteella.', 'Tavoitteena on kaksikielinen palvelu, jossa kysymykset, selitykset ja lähteet tarkistetaan kummallakin kielellä.'],
      sources: 'Projektin lähdekoodi ja dokumentaatio', license: 'Projektin alkuperäisen aineiston lisenssi (CC0 1.0)',
      disclaimer: 'Tämä tekstiluonnos perustuu projektin nykyiseen README-dokumenttiin; lopullinen esittelyteksti ja nimi tarkistetaan ennen julkaisua.'
    },
    feedback: legal.fi.feedback,
    privacy: legal.fi.privacy,
    rights: legal.fi.rights
  },
  en: {
    locale: 'en', language: 'English', other: 'Suomi',
    skip: 'Skip to content', preview: 'Technical preview · not a launched service',
    nav: {"home":"Home","about":"About Oikumene","feedback":"Contact","privacy":"Privacy","rights":"Rights and licences"},
    paths: {"home":"/en/","about":"/en/about/","feedback":"/en/feedback/","privacy":"/en/privacy/","rights":"/en/rights/"},
    brand: 'Oikumene Works',
    footer: 'The site is under development. This is a technical preview, not a finished theological service.',
    home: {
      kicker: 'Christian thought',
      heading: 'Explore questions. Compare perspectives.',
      lead: 'Oikumene Works develops question-based, source-based tools for exploring Christian views.',
      section: 'In development: Christian Belief Explorer',
      description: 'The aim is to help people clarify their own views and explore similarities and differences with other Christian perspectives, rather than assign each person to one predefined category.',
      status: 'The questions and sources are still being developed. This preview does not offer a finished questionnaire or results.',
      cta: 'Explore the project'
    },
    about: {
      heading: legal.en.about.heading,
      lead: legal.en.about.lead,
      section: legal.en.about.section,
      sections: legal.en.about.sections,
      paragraphs: ['The questions aim to help people clarify their own thinking. Comparisons refer to named views and sources; they are not judgments of a person’s faith.', 'The first pilot concerns the Bible and interpretive authority. The questions and comparisons are still experimental.', 'The intended service is bilingual, with questions, explanations and sources reviewed separately in each language.'],
      sources: 'Project source code and documentation', license: 'License for original project material (CC0 1.0)',
      disclaimer: 'This draft follows the project’s current README; the final description and naming will be reviewed before launch.'
    },
    feedback: legal.en.feedback,
    privacy: legal.en.privacy,
    rights: legal.en.rights
  }
};

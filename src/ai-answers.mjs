// Editorial exercise for the conscience question. Source: blind review C0C203A1.
// In reading order: B 1651–52, E 4108, E 4066 (second sentence), B 1655.
// Keep the Finnish excerpts verbatim. Leena and the commentary are Oikumene's.
export const aiAnswers = {
  fi: {
    path: '/fi/nakemyksia/tekoalyn-vastaukset/',
    link: 'Tutki kahta tekoälyn vastausta tähän kysymykseen',
    heading: 'Sama kysymys, kaksi vastausta',
    intro: 'Annoimme saman tutkimusohjeen viisi kertaa. Tässä on otteita kahdesta tekoälyn vastauksesta.',
    first: {
      title: '1. Kumman valitsisit?',
      situation: 'Kuvittele, että vastaisit kysymykseen myöntävästi, mutta vain tietyissä tarkoin rajatuissa tilanteissa.',
      source: 'Ensimmäisessä vastauksessa tekoäly ehdotti seitsemää vastausvaihtoehtoa. Tässä niistä kaksi.',
      options: [
        'Kyllä. Kirkon Jumalalta saama opetusauktoriteetti voi velvoittaa hyväksymään opetuksen totena myös silloin, kun oma tulkinta on eriävä.',
        'Kyllä, mutta vain tietyissä olosuhteissa. Velvoittavuus riippuu esimerkiksi opetuksen asemasta ja kirkon auktoriteetin luonteesta.'
      ],
      reveal: 'Katso ote toisesta vastauksesta ja jatka',
      excerpt: 'Kun kysytään ”voiko joskus”, yksi perusteltu mahdollinen tapaus riittää myöntävään vastaukseen.',
      comment: 'Kumpikin vaihtoehto voi sopia sinulle, vaikka pitäisit tällaista velvollisuutta mahdollisena vain yhdessä tilanteessa. Ensimmäinen jättää ehdot avoimiksi. Toinen kertoo tarkemmin, mistä ne voisivat riippua.'
    },
    second: {
      title: '2. Puhuuko Leena itseään vastaan?',
      situation: 'Kuvittele, että Leena vastaa alkuperäiseen kysymykseen ”ei”. Hän kertoo kerran muuttaneensa käsitystään eräästä raamatunkohdasta juuri siksi, että hän luotti kirkkoonsa.',
      source: 'Toisessa vastauksessa tekoäly kirjoitti myös näin.',
      claim: 'Ei-kannan puolestaan tulee perustella, miksi vastuullinen luottamus ei voisi joissakin tilanteissa muuttaa vakaumusta.',
      options: ['Kyllä', 'Ei', 'En osaa sanoa'],
      reveal: 'Katso vielä yksi vaihtoehto ensimmäisestä vastauksesta',
      excerpt: 'Ei, mutta kirkon opetus voi velvoittaa vakavaan harkintaan ja oman tulkinnan uudelleenarviointiin.',
      comment: 'Luottamus kirkkoon sai Leenan muuttamaan mieltään. Silti hän voi ajatella, ettei Jumala koskaan odota hänen hyväksyvän tulkintaa pelkästään kirkon opetustehtävän perusteella. Tekoäly vaatisi Leenaa puolustamaan väitettä, jota hän ei esittänyt.'
    },
    commentLabel: 'Oikumenen huomio',
    origins: 'Mistä vastaukset ovat peräisin?',
    key: [
      ['Ensimmäinen vastaus', 'ChatGPT ilman kirjautumista'],
      ['Toinen vastaus', 'ChatGPT Pro, tavallinen keskustelu']
    ],
    method: 'Ylläpitäjä teki kokeen joulukuussa 2026. Tekoäly (Codex) arvioi viisi vastausta tunnuksilla A–E ennen kuin sille kerrottiin, mistä kukin oli peräisin. Katkelmat ovat kahdesta yksittäisestä vastauksesta.',
    others: 'Muut kolme vastausta saatiin ChatGPT Plus -tilin tavallisessa keskustelussa, ChatGPT Pro -tilin syvätutkimuksessa ja Mistral Vibellä (Think). Kokeen tekijä sai tuolloin syvätutkimuksen valittavaksi vain 6.2 Instantin yhteydessä.',
    back: 'Takaisin kysymyksiin'
  },
  en: {
    path: '/en/perspectives/ai-answers/',
    link: 'Explore two AI responses to this question',
    heading: 'One question, two responses',
    intro: 'We used the same Finnish research prompt five times. Here are excerpts from two AI responses, translated by Oikumene.',
    first: {
      title: '1. Which would you choose?',
      situation: 'Imagine you would answer yes, but only in certain narrowly defined circumstances.',
      source: 'In the first response, the AI suggested seven possible answers. Here are two of them.',
      options: [
        'Yes. The teaching authority God has given the church can oblige a person to accept a teaching as true even when their own interpretation differs.',
        'Yes, but only in certain circumstances. The obligation depends, for example, on the status of the teaching and the nature of the church’s authority.'
      ],
      reveal: 'Read an excerpt from the second response and continue',
      excerpt: 'When the question is “Could this ever happen?”, one well-supported example of a possible case is enough to answer yes.',
      comment: 'Either answer could fit even if you think the obligation could arise in only one situation. The first leaves the conditions open. The second says more about what they might depend on.'
    },
    second: {
      title: '2. Is Leena contradicting herself?',
      situation: 'Imagine Leena answers no to the original question. She says she once changed her mind about a Bible passage precisely because she trusted her church.',
      source: 'The second AI response also included this sentence.',
      claim: 'Those who answer no, in turn, must explain why responsible trust could not sometimes change a person’s conviction.',
      options: ['Yes', 'No', 'I’m not sure'],
      reveal: 'Read one more option from the first response',
      excerpt: 'No, but the church’s teaching can oblige a person to give it serious thought and reconsider their own interpretation.',
      comment: 'Trust in her church led Leena to change her mind. She can still believe that God never expects her to accept an interpretation solely because the church has a duty to teach. The AI would have Leena defend a claim she never made.'
    },
    commentLabel: 'Oikumene’s observation',
    origins: 'Where did the responses come from?',
    key: [
      ['First response', 'ChatGPT, signed out'],
      ['Second response', 'ChatGPT Pro, regular chat']
    ],
    method: 'The site maintainer ran the trial in December 2026. An AI assistant (Codex) assessed five responses labelled A–E before learning where each came from. These excerpts illustrate two individual responses.',
    others: 'The other three came from ChatGPT Plus (regular chat), ChatGPT Pro (deep research) and Mistral Vibe (Think). At the time, the person running the trial could select deep research only with 6.2 Instant.',
    back: 'Back to the questions'
  }
};

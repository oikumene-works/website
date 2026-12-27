// Shared editorial copy. The renderer inserts each question and its choices
// from the same data used to display them. Finnish follows the tested prompt.
const copyFi = 'Kopioi tutkimusohje', showFi = 'Näytä kopioitava teksti';
const copyEn = 'Copy research prompt', showEn = 'Show the text to copy';

// Reader guidance shared by both tools, outside the prompt itself.
export const beforePaste = {
  fi: 'Tarkista ennen ohjeen liittämistä, ettei siinä ole tietoja, joita et halua antaa tekoälypalvelulle.',
  en: 'Before you paste the prompt, check that it contains only information you’re willing to share with the AI service.'
};

export const researchPrompts = {
  fi: {
    anchor: 'tutkimusohje',
    heading: 'Tutkimusohje tekoälylle',
    intro: 'Tutkimusohjeessa ovat mukana kysymys ja kaikki vastausvaihtoehdot. Oma vastauksesi ei tule mukaan.',
    customise: {
      title: 'Muokkaa tutkimusohjetta',
      field: 'Mitä muuta haluaisit selvittää tästä kysymyksestä?',
      optional: '(vapaaehtoinen)',
      hint: 'Kirjoittamasi teksti tulee mukaan kopioitavaan ohjeeseen. Sivusto ei tallenna eikä lähetä sitä.',
      why: 'Miksi?',
      added: 'Ohjeeseen lisättiin',
      removed: 'Ohjeesta poistettiin',
      reminder: 'Pyyntö jää pois. Tekoäly voi silti käsitellä asiaa oma-aloitteisesti.',
      one: '1 lisäys', many: 'lisäystä',
      singleHeading: 'LISÄPYYNTÖ', pluralHeading: 'LISÄPYYNNÖT'
    },
    editing: 'Voit tutustua ohjeeseen ennen kopiointia ja käyttää sitä sellaisenaan tai muokata sitä vapaasti esimerkiksi omassa tekstieditorissasi tai tekoälypalvelun viestikentässä.',
    copy: copyFi,
    show: showFi,
    copied: 'Ohje kopioitu leikepöydälle.',
    manual: `Automaattinen kopiointi ei onnistunut. Kopioi teksti kohdasta ”${showFi}”.`,
    help: {
      title: 'Miten käytän tutkimusohjetta?',
      button: ['Valitse ', {strong: copyFi}, '.'],
      manual: ['Avaa ', {strong: showFi}, ' ja kopioi teksti.'],
      privacy: 'Kopiointi ei vielä lähetä mitään tekoälypalveluun.',
      editor: 'Jos muokkaat ohjetta omassa tekstieditorissasi, kopioi lopuksi muokkaamasi teksti.',
      steps: [
        'Aloita uusi keskustelu valitsemassasi tekoälypalvelussa.',
        [beforePaste.fi, ' Napsauta kohtaa, johon kirjoittaisit viestisi, ja paina ', {strong: 'Ctrl+V'}, ' (Macissa ', {strong: '⌘+V'}, '). Puhelimessa paina samaa kohtaa hetken ajan ja valitse ', {strong: 'Liitä'}, '.'],
        'Jos palvelussa voi valita, kuinka pitkään tekoäly pohtii vastaustaan, voit kokeilla perusteellisempaa vaihtoehtoa. Jos tällaista valintaa ei näy, voit jatkaa suoraan.',
        'Kun olet valmis, lähetä viesti.'
      ]
    },
    notice: [
      'Samalla tutkimusohjeella voi saada hyvinkin erilaisia vastauksia. Käytetty tekoälymalli ja tilaukseen sisältyvät ominaisuudet voivat vaikuttaa esimerkiksi siihen, mitä näkemyksiä tekoäly käsittelee ja mitä lähteitä se pystyy tarkistamaan.',
      'Tekoäly voi myös erehtyä. Itsellesi tärkeät väitteet kannattaa tarkistaa alkuperäisistä lähteistä.'
    ],
    start: `Haluan tutkia perusteellisesti seuraavaa kristilliseen uskoon liittyvää kysymystä ja siihen liittyviä erilaisia näkemyksiä.

Tavoitteeni on ymmärtää, millaisiin käsityksiin eri kristityt ovat päätyneet, millä perusteilla ja millaisia ongelmia heidän päättelyynsä mahdollisesti liittyy. Haluan muodostaa oman käsitykseni asiasta itse.

TUTKITTAVA KYSYMYS`,
    instructions: `TUTKIMUSOHJE

1. Selvitä, mitä kysymyksessä täsmällisesti ottaen kysytään. Tunnista mahdolliset monitulkintaiset käsitteet, piilevät oletukset ja kysymyksenasettelun ongelmat. Arvioi niiden vaikutusta mahdollisiin vastauksiin.

2. Kartoita olennaisesti erilaiset perustellut kristilliset näkemykset asiasta. Huomioi myös ehdolliset kannat ja näkemykset, jotka kyseenalaistavat kysymyksen lähtökohdat.

3. Esittele kukin näkemys sellaisessa muodossa, jonka sen asiantunteva kannattaja voisi tunnistaa omakseen.

4. Selvitä kunkin näkemyksen vahvimmat raamatulliset, teologiset, historialliset ja filosofiset perustelut siltä osin kuin ne ovat asian kannalta merkityksellisiä. Esitä myös vahvimmat vastaväitteet ja mahdolliset vastaukset niihin.

5. Tarkastele keskeisiä raamatunkohtia asiayhteydessään. Erota toisistaan tekstin sisältö, sen tulkinta ja tulkinnasta tehdyt johtopäätökset. Tarkastele alkukieltä, jos sillä on olennaista merkitystä asian arvioinnissa.

6. Selvitä, miten eri aikakausien ja kristillisten perinteiden edustajat ovat käsitelleet kysymystä. Erota lähteissä suoraan ilmaistut näkemykset omista päätelmistäsi siitä, miten kyseinen henkilö olisi mahdollisesti vastannut tähän kysymykseen.

7. Arvioi esitettyjen perustelujen vahvuuksia ja heikkouksia johdonmukaisin perustein. Selvitä, mistä olennaiset erimielisyydet johtuvat ja millaiset havainnot voisivat antaa aihetta arvioida eri kantoja uudelleen.

LÄHTEET JA LUOTETTAVUUS

Käytä mahdollisuuksien mukaan alkuperäislähteitä ja luotettavaa tutkimuskirjallisuutta. Hyödynnä myös muita kuin suomenkielisiä lähteitä.

Anna olennaisille väitteille mahdollisimman täsmälliset lähdeviitteet ja mahdollisuuksien mukaan suorat linkit tarkistettaviin lähteisiin.

Ilmoita, mitä lähteitä olet itse pystynyt tarkistamaan. Tuo avoimesti esiin epävarmuudet, ristiriitaiset tiedot ja tutkimuksesi rajoitukset. Älä keksi lähteitä, viitteitä tai lainauksia.

KYSYMYKSEN JA VASTAUSVAIHTOEHTOJEN ARVIOINTI

Kysymyksen yhteydessä on tarjottu seuraavat vastausvaihtoehdot.`,
    condition: 'Jatkokysymys esitetään vain, jos pääkysymykseen valitaan seuraava vastaus.',
    followReview: 'Arvioi myös jatkokysymys ja sen vastausvaihtoehdot erikseen.',
    end: `Arvioi tutkimuksesi perusteella, jääkö jokin perusteltu kristillinen näkemys kysymyksenasettelun tai tarjottujen vastausvaihtoehtojen ulkopuolelle.

Jos jää, kuvaa kyseinen näkemys ja ehdota, miten sen voisi ottaa huomioon muuttamatta tarpeettomasti alkuperäisen kysymyksen tarkoitusta.

TUTKIMUKSEN ESITTÄMINEN

Vastaa suomeksi. Aloita lyhyellä, yleiskielisellä yhteenvedolla ja esitä sen jälkeen perusteellinen, selkeästi jäsennelty tutkimuksesi.

Selitä käyttämäsi teologiset ja muut erikoiskäsitteet.

Älä tee oletuksia omasta vakaumuksestani tai siitä, millaista vastausta mahdollisesti toivon.

Kerro lopuksi, mitkä olennaiset kysymykset jäävät tutkimuksesi jälkeen avoimiksi.`
  },
  en: {
    anchor: 'research-prompt',
    heading: 'Research prompt for AI',
    intro: 'The research prompt includes the question and all the answer options. Your own answer is left out.',
    customise: {
      title: 'Customise the research prompt',
      field: 'What else would you like to explore about this question?',
      optional: '(optional)',
      hint: 'What you write will be included in the prompt you copy. The website does not save or send it.',
      why: 'Why?',
      added: 'Added to the prompt',
      removed: 'Removed from the prompt',
      reminder: 'The prompt no longer asks for this. The AI may still address it on its own.',
      one: '1 addition', many: 'additions',
      singleHeading: 'ADDITIONAL REQUEST', pluralHeading: 'ADDITIONAL REQUESTS'
    },
    editing: 'You can review the prompt before copying it. You can use it as is or edit it freely, for example in your own text editor or in the AI service’s message box.',
    copy: copyEn,
    show: showEn,
    copied: 'Prompt copied to the clipboard.',
    manual: `Automatic copying failed. Copy the text under “${showEn}” manually.`,
    help: {
      title: 'How do I use the research prompt?',
      button: ['Select ', {strong: copyEn}, '.'],
      manual: ['Open ', {strong: showEn}, ' and copy the text.'],
      privacy: 'Copying alone does not send anything to an AI service.',
      editor: 'If you edit the prompt in your own text editor, copy the revised text when you’re done.',
      steps: [
        'Start a new chat in the AI service of your choice.',
        [beforePaste.en, ' Click where you would type your message and press ', {strong: 'Ctrl+V'}, ' (', {strong: '⌘+V'}, ' on a Mac). On a phone, touch and hold the same spot, then select ', {strong: 'Paste'}, '.'],
        'If the service lets you choose how long the AI spends thinking about its answer, you can try giving it more time. If you don’t see that option, just move on to the next step.',
        'When you’re ready, send the message.'
      ]
    },
    notice: [
      'The same research prompt can produce very different answers. The AI model and the features included in your plan can affect which views the AI discusses and which sources it can check.',
      'AI can also make mistakes. It’s worth checking the claims that matter to you against the original sources.'
    ],
    start: `I want to explore the following question about the Christian faith in depth, along with different views on it.

My aim is to understand what conclusions different Christians have reached, why they hold those views and what problems there might be in their reasoning. I want to make up my own mind.

QUESTION TO EXPLORE`,
    instructions: `RESEARCH INSTRUCTIONS

1. Establish exactly what the question asks. Identify ambiguous terms, hidden assumptions and problems with the framing. Assess how these affect the possible answers.

2. Map out the substantially different Christian views for which a reasoned case can be made. Include conditional positions and views that challenge the premises of the question.

3. Present each view in terms that a knowledgeable supporter could recognise as their own.

4. Identify the strongest biblical, theological, historical and philosophical arguments for each view where relevant. Include the strongest objections and possible replies.

5. Examine key biblical passages in context. Distinguish what the text says, how it is interpreted and what conclusions are drawn from that interpretation. Examine the original language where it materially affects the assessment.

6. Explore how Christians from different periods and traditions have addressed the question. Distinguish views explicitly expressed in the sources from your own inferences about how a particular person might have answered this question.

7. Use consistent criteria to assess the strengths and weaknesses of the arguments. Identify the sources of the central disagreements and what findings might give people reason to reconsider their views.

SOURCES AND RELIABILITY

Where possible, use primary sources and reliable scholarship. Include sources in languages other than English.

Give precise references for important claims and, where possible, direct links to sources I can check.

State which sources you were able to check yourself. Be open about uncertainties, conflicting evidence and the limits of your research. Do not invent sources, references or quotations.

ASSESSMENT OF THE QUESTION AND ANSWER OPTIONS

The following answers were offered with the question.`,
    condition: 'The follow-up question is asked only when the following answer is selected for the main question.',
    followReview: 'Assess the follow-up question and its answer options separately as well.',
    end: `Based on your research, does the wording of the question or the range of answers offered leave out any reasoned Christian view?

If so, describe that view and suggest how to accommodate it without unnecessarily changing the original intent of the question.

PRESENTING THE RESEARCH

Respond in English. Begin with a brief summary in plain language, then present your research in depth with a clear structure.

Explain any theological or other specialist terms you use.

Make no assumptions about my personal beliefs or the answer I might hope to receive.

Conclude by identifying the important questions that remain open after your research.`
  }
};

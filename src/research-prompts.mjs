// Shared editorial copy. The renderer inserts each question and its choices
// from the same data used to display them. Finnish follows the tested prompt.
export const researchPrompts = {
  fi: {
    heading: 'Tutkimusohje tekoälylle',
    intro: 'Voit liittää ohjeen valitsemaasi tekoälypalveluun. Mukana ovat kysymys ja kaikki vastausvaihtoehdot. Omat valintasi jäävät pois.',
    copy: 'Kopioi tutkimusohje',
    show: 'Lue ohje',
    copied: 'Ohje kopioitu leikepöydälle.',
    manual: 'Automaattinen kopiointi ei onnistunut. Kopioi alla oleva teksti itse.',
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
    heading: 'Research prompt for AI',
    intro: 'You can paste this prompt into an AI service of your choice. It includes the question and all the options. Your selections are left out.',
    copy: 'Copy research prompt',
    show: 'Read the prompt',
    copied: 'Prompt copied to the clipboard.',
    manual: 'Automatic copying failed. Please copy the text below manually.',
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

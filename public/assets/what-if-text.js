// Editorial material from CG's bilingual thought experiment and research prompt.
// Keep each claim in one place for the page, the example and the copied text.
export const whatIf = {
  "fi": {
    "path": "/fi/nakemyksia/enta-jos/",
    "heading": "Entä jos…",
    "topic": "Jumalan tahto ja kaikkien pelastuminen",
    "type": "Ajatuskoe",
    "description": "Kokeile, mitä neljästä Jumalan tahtoa ja pelastumista koskevasta väitteestä seuraa. Voit myös muodostaa oman tutkimusohjeen tekoälylle.",
    "lead": "Voit kokeilla mitä tahansa oletusta sitoutumatta siihen itse.",
    "meaning": "Miten väitteet tässä ymmärretään?",
    "terms": [
      "Kaikkivaltius koskee sitä, mitä Jumala voi tehdä. Väite 4 koskee sitä, mitä hän todella tekee. Sana ”haluaa” merkitsee samaa väitteissä 2 ja 4.",
      "Väitteessä 2 ”kaikki” tarkoittaa jokaista ihmistä. Väite 3 tarkoittaa, että ainakin yksi ihminen jää lopullisesti pelastumatta.",
      "Kun valitset ”Auki”, et oleta väitettä todeksi etkä epätodeksi. Muista oletuksista voi silti seurata jotakin sen totuudesta."
    ],
    "claims": [
      "Jumala on kaikkivaltias.",
      "Jumala haluaa, että kaikki pelastuvat.",
      "Kaikki eivät pelastu.",
      "Jumala toteuttaa kaiken, mitä hän haluaa."
    ],
    "options": [
      "Tosi",
      "Auki",
      "Epätosi"
    ],
    "example": "Aluksi väitteet 1–3 oletetaan tosiksi ja väite 4 jätetään auki.",
    "change": "Voit muuttaa jokaista oletusta erikseen.",
    "static": "Valintojen muuttamiseen tarvitaan JavaScript.",
    "alternateTitle": "Entä jos väite 4 koskisikin päätöksiä?",
    "replace": "Pidetään valintasi 1–3 ennallaan ja oletetaan neljännen väitteen sijasta todeksi seuraava väite.",
    "alternative": "4′. Jumala toteuttaa kaiken, mitä hän on päättänyt toteuttaa.",
    "compare": {
      "wantAndLost": "Väitteet 2, 3 ja 4′ voivat kaikki olla tosia, jos haluaminen ja päättäminen erotetaan toisistaan. Silloin Jumala haluaisi jokaisen pelastuvan, mutta ei olisi päättänyt toteuttaa kaikkien pelastumista.",
      "lost": "Väitteistä 3 ja 4′ seuraa, ettei Jumala olisi päättänyt toteuttaa kaikkien pelastumista. Pelkästään niistä ei selviä, haluaako hän kaikkien pelastuvan.",
      "saved": "Kaikki pelastuisivat. Pelkästä lopputuloksesta ei voi päätellä, oliko Jumala päättänyt toteuttaa sen.",
      "want": "Väitteistä 2 ja 4′ ei vielä seuraa, että kaikki pelastuvat. Siihen riittäisi lisäoletus, että Jumala on päättänyt toteuttaa kaikkien pelastumisen.",
      "denyWant": "Vaikka väite 2 olisi epätosi, näistä oletuksista ei voi päätellä, mitä Jumala on päättänyt tehdä kenenkin hyväksi.",
      "open": "Väite 4′ jättää avoimeksi, mitä Jumala on päättänyt ja miten hänen päätöksensä liittyvät siihen, mitä hän haluaa."
    },
    "result": {
      "conflict": "Ristiriita",
      "impossible": "Väitteet 2, 3 ja 4 eivät voi kaikki olla tosia.",
      "reason": "Väitteistä 2 ja 4 seuraa, että kaikki pelastuvat. Väitteen 3 mukaan ainakin yksi jää pelastumatta. Väite 1 ei vaikuta tähän ristiriitaan.",
      "basis": "Päätelmä väitteistä {pair}",
      "forced": "Väite {n} olisi epätosi.",
      "already": "Väite {n} olisi jo näiden kahden perusteella epätosi.",
      "consistent": "Oletukset sopivat yhteen.",
      "pairs": [
        {
          "label": "2 ja 3",
          "reason": "Ainakin yksi ihminen jäisi pelastumatta, vaikka Jumala haluaisi hänen pelastuvan."
        },
        {
          "label": "2 ja 4",
          "reason": "Kaikki pelastuisivat, koska Jumala haluaisi sitä ja toteuttaisi kaiken haluamansa."
        },
        {
          "label": "3 ja 4",
          "reason": "Jos Jumala haluaisi kaikkien pelastuvan, kaikki pelastuisivat. Väitteen 2 kiistämisestä ei seuraa, että hän haluaisi jonkun jäävän pelastumatta."
        }
      ],
      "assumptions": "Oletukset",
      "allOpen": "Kaikki neljä väitettä ovat auki.",
      "compatibility": "Yhteensopivuus",
      "othersOpen": "Muiden väitteiden totuus jää auki.",
      "savedOther": "Kaikki pelastuisivat. Jumala voisi silti jättää jonkin muun haluamansa asian toteuttamatta.",
      "savedDenyWant": "Kaikki pelastuisivat. Pelkästä lopputuloksesta ei voi päätellä, että Jumala olisi halunnut kaikkien pelastuvan.",
      "savedWant": "Jumala haluaisi kaikkien pelastuvan ja kaikki pelastuisivat. Tästä ei voi päätellä, toteuttaako hän kaiken muunkin haluamansa.",
      "saved": "Jos väite 3 on epätosi, kaikki pelastuvat. Tämä ei yksin kerro, mitä Jumala haluaa.",
      "denyWant": "Väitteen 2 kiistämisestä ei seuraa, että Jumala haluaisi jonkun jäävän pelastumatta.",
      "denyAll": "Ainakin yhtä haluamaansa asiaa Jumala ei toteuttaisi. Tästä ei yksin selviä, mikä asia se olisi.",
      "want": "Väite 2 jättää auki, toteutuuko Jumalan tahto jokaisen ihmisen kohdalla.",
      "lost": "Ainakin yksi ihminen jäisi pelastumatta. Siitä ei yksin selviä, haluaako Jumala hänen pelastuvan.",
      "all": "Väite 4 jättää auki, keiden Jumala haluaa pelastuvan.",
      "omnipotent": "Kaikkivaltiudesta ei yksin seuraa, että Jumala toteuttaa kaiken haluamansa.",
      "limited": "Vaikka Jumala ei olisi kaikkivaltias, hän voisi silti toteuttaa kaiken haluamansa."
    },
    "research": "Tutki lisää tekoälyllä",
    "include": "Ota valintani mukaan ohjeeseen",
    "variant": "Tutki myös päätöksiä koskeva väite 4′",
    "own": "Oma lisäkysymys",
    "optional": "(valinnainen)",
    "local": "Sivusto ei tallenna eikä lähetä valintojasi tai lisäkysymystäsi.",
    "scope": "Ohjeeseen tulevat mukaan kaikki neljä väitettä. Sivun päätelmä jää pois.",
    "questions": {
      "general": "Millä raamatullisilla perusteilla kutakin neljää väitettä voi puolustaa ja vastustaa? Mitkä niistä voivat olla yhtä aikaa tosia?",
      "conflict": "Voivatko väitteet 2, 3 ja 4 olla yhtä aikaa tosia, jos käsitteiden merkitykset pysyvät samoina? Jos syntyy ristiriita, mitkä väitteet riittävät siihen?",
      "allFour": "Voivatko kaikki neljä väitettä olla yhtä aikaa tosia, jos käsitteiden merkitykset pysyvät samoina? Jos syntyy ristiriita, mitkä väitteet riittävät siihen?",
      "open4": "Jos väitteet 2 ja 3 ovat tosia, mitä siitä seuraa väitteen 4 kannalta?",
      "open3": "Jos väitteet 2 ja 4 ovat tosia, mitä voidaan päätellä jokaisen ihmisen lopullisesta kohtalosta?",
      "open2": "Jos väitteet 3 ja 4 ovat tosia, mitä voidaan päätellä siitä, keiden Jumala haluaa pelastuvan? Mitä jää avoimeksi?",
      "deny4": "Mitkä raamatunkohdat tukevat oletusta, että joku jää lopullisesti pelastumatta, vaikka Jumala haluaa hänen pelastuvan? Mitkä puhuvat sitä vastaan?",
      "deny3": "Millä raamatullisilla perusteilla voi puolustaa tai vastustaa kaikkien lopullista pelastumista? Tarvitaanko sen perustelemiseen väitettä 4 koko laajuudessaan?",
      "deny2": "Mitä raamatullisia perusteita on väitteen 2 kiistämiselle ja mitä sitä vastaan? Seuraako kiistämisestä, että Jumala haluaa jonkun jäävän pelastumatta?",
      "savedOther": "Voisivatko kaikki pelastua, vaikka Jumala ei toteuttaisi kaikkea haluamaansa? Miten tätä yhdistelmää voisi arvioida Raamatun perusteella?",
      "savedDenyWant": "Voivatko kaikki pelastua, vaikka väite 2 olisi epätosi? Millä tavoin Raamattu liittää lopputuloksen Jumalan tahtoon?",
      "lostDenyWant": "Jos joku jää lopullisesti pelastumatta, voiko Raamatun perusteella päätellä, halusiko Jumala hänen pelastuvan?",
      "saved": "Miten Raamatun teksteissä voi erottaa kaikille tarjotun pelastuksen ja jokaisen ihmisen lopullisen pelastumisen?",
      "denyWant": "Mikä olisi väitteen 2 täsmällinen vastaväite? Millä perusteilla sen voisi hyväksyä tai hylätä?",
      "denyAll": "Kuvaako Raamattu tilanteita, joissa Jumala ei toteuta jotakin haluamaansa? Mistä voisi päätellä, onko kyse vain viiveestä?",
      "lost": "Millä perusteilla pelastumatta jäämistä koskevan varoituksen voi tulkita kuvaukseksi jonkun lopullisesta kohtalosta? Mitä tätä tulkintaa vastaan puhuu?",
      "want": "Keitä sana ”kaikki” tarkoittaa Jumalan pelastustahtoa koskevissa teksteissä? Mitä tekstit kertovat tahdon toteutumisesta?",
      "all": "Millä perusteilla tiettyjä Jumalan tekoja koskevista teksteistä voisi päätellä, että hän toteuttaa kaiken haluamansa? Mikä rajoittaisi tätä päätelmää?",
      "omnipotent": "Mitä Raamatussa tarkoitetaan Jumalan kaikkivaltiudella? Mitä siitä seuraa muiden kolmen väitteen kannalta?",
      "limited": "Millä perusteilla Jumalan vallan voi tulkita rajalliseksi? Miten tällaisen tulkinnan voisi erottaa siitä, että Jumala jättää käyttämättä valtaansa?"
    },
    "follow": {
      "general": "Tutki ensin jokaista väitettä erikseen ja vasta sitten niiden yhteensopivuutta.",
      "limited": "Mihin päättelyssä vaikuttaa se, että kaikkivaltius oletetaan epätodeksi?",
      "canDo": "Miten erotat sen, mitä Jumala voi tehdä, siitä, mitä hän tekee?",
      "omnipotent": "Muuttuuko arvio, jos jätät kaikkivaltiuden avoimeksi? Seuraako väite 4 jo väitteestä 1?",
      "wantAndLost": "Missä merkityksessä sanaa ”haluaa” käytetään väitteissä 2 ja 4?",
      "wantAndAll": "Mitä eroa on pelastumisen mahdollisuuden ja lopputuloksen välillä?",
      "lostAndAll": "Mikä olisi vahvin raamatullinen vastaväite tälle päättelylle?",
      "other": "Mikä muu tulkinta selittäisi samat raamatunkohdat?"
    },
    "prompt": {
      "intro": "Tutki Jumalan tahtoa ja kaikkien pelastumista Raamatun valossa. Älä oleta, mitä minä uskon tai millaista vastausta toivon.",
      "question": "TUTKIMUSKYSYMYS",
      "study": "TUTKI VÄITTEET ENSIN ERIKSEEN",
      "sourcesFirst": "Jätä ajatuskokeen oletukset tässä vaiheessa sivuun. Etsi kullekin väitteelle vahvimmat raamatulliset perusteet puolesta ja vastaan. Käsittele tekstejä asiayhteydessään. Kerro, kuka puhuu, kenelle ja missä tilanteessa. Erota tekstin sanat, niiden tulkinta ja päätelmän vaatimat lisäoletukset.",
      "true": "Väite {n} oletetaan todeksi.",
      "false": "Väite {n} oletetaan epätodeksi.",
      "open": "Väite {n} jätetään avoimeksi.",
      "example": "AJATUSKOE",
      "each": "Sana ”jos” koskee jokaista oletusta. Kun väite jää auki, älä oleta sitä todeksi äläkä epätodeksi. Tutki, voiko asian päätellä muista oletuksista.",
      "consistency": "YHTEENSOPIVUUS",
      "noChoices": "Älä pidä yhtäkään väitettä annettuna. Tutki itsenäisesti, mitä eri yhdistelmistä seuraa.",
      "reading": "Kokeile ensin tulkintaa, jossa väite 2 koskee jokaisen ihmisen lopullista pelastumista ja väite 3 tarkoittaa, että ainakin yksi ihminen jää lopullisesti pelastumatta. Käytä sanaa ”haluaa” samassa merkityksessä väitteissä 2 ja 4. Arvioi sitten erikseen, missä määrin raamatuntekstit tukevat näitä tulkintoja.",
      "logic": "Päättele itse, mitä oletuksista seuraa ja mikä jää auki. Jos löydät ristiriidan, osoita pienin sen synnyttävä oletusjoukko. Erota väitteen kiistäminen sen merkityksen rajaamisesta. Jos muutat jonkin sanan merkitystä, kerro missä ja millä perusteella.",
      "alternative": "VAIHTOEHTOINEN SANAMUOTO",
      "change": "Mitä päättelyssä muuttuu, jos oletat tämän uuden väitteen todeksi alkuperäisen väitteen 4 sijasta?",
      "keep": "Pidä väitteitä 1–3 koskevat valinnat ennallaan.",
      "try": "Kokeile eri yhdistelmiä väitteiden 1–3 kanssa.",
      "contrast": "Mitkä raamatunkohdat tukevat haluamisen ja päättämisen erottamista ja mitkä haastavat sen?",
      "extra": "LISÄKYSYMYS",
      "sources": "LÄHTEET JA VASTAUS",
      "evidence": "Käytä ensisijaisesti Raamattua sekä luotettavaa tutkimuskirjallisuutta. Vertaa ratkaisevissa kohdissa kirkkoraamattuja 1933/38 ja 1992 alkutekstiin. Anna tarkistettavat jae- ja lähdeviitteet sekä mahdollisuuksien mukaan suorat linkit. Kerro, mikä jäi tarkistamatta. Älä keksi lähteitä tai lainauksia.",
      "answer": "Vastaa suomeksi. Aloita lyhyellä yhteenvedolla. Arvioi erikseen päättelyn johdonmukaisuutta ja raamatullisten perustelujen vahvuutta. Esitä myös vahvin vastatulkinta ja sen vaikein ongelma. Kerro lopuksi, mikä jää avoimeksi.",
      "also": "Miten tämä muuttaisi päättelyä?"
    }
  },
  "en": {
    "path": "/en/perspectives/what-if/",
    "heading": "What if…",
    "topic": "God’s will and the salvation of all",
    "type": "Thought experiment",
    "description": "Explore what follows from four statements about God’s will and salvation. You can also create a research prompt for an AI tool.",
    "lead": "You can try out any assumption without committing yourself to it.",
    "meaning": "What do these statements mean here?",
    "terms": [
      "Omnipotence concerns what God can do. Statement 4 concerns what he actually does. The word “wants” has the same meaning in statements 2 and 4.",
      "In statement 2, “everyone” means every human being. Statement 3 means that at least one person will ultimately remain unsaved.",
      "Choosing “Open” means you make no assumption about whether the statement is true or false. Your other assumptions may still settle the question."
    ],
    "claims": [
      "God is omnipotent.",
      "God wants everyone to be saved.",
      "Not everyone will be saved.",
      "God brings about everything he wants."
    ],
    "options": [
      "True",
      "Open",
      "False"
    ],
    "example": "To start, statements 1–3 are assumed to be true and statement 4 is left open.",
    "change": "You can change each assumption independently.",
    "static": "Changing the assumptions requires JavaScript.",
    "alternateTitle": "What if statement 4 were about God’s decisions?",
    "replace": "Keep your choices for statements 1–3. In place of statement 4, assume the following statement is true.",
    "alternative": "4′. God brings about everything he has decided to bring about.",
    "compare": {
      "wantAndLost": "Statements 2, 3 and 4′ could all be true if we distinguish what God wants from what he decides. God would want everyone to be saved without having decided to bring about everyone’s salvation.",
      "lost": "Statements 3 and 4′ imply that God has not decided to bring about everyone’s salvation. On their own, they leave open whether he wants everyone to be saved.",
      "saved": "Everyone would be saved. The outcome alone does not tell us whether God decided to bring it about.",
      "want": "Statements 2 and 4′ alone do not imply that everyone will be saved. That conclusion would follow if we also assumed that God has decided to bring about everyone’s salvation.",
      "denyWant": "Even if statement 2 were false, these assumptions would leave open what God has decided to do for each person.",
      "open": "Statement 4′ leaves open what God has decided and how his decisions relate to what he wants."
    },
    "result": {
      "conflict": "Contradiction",
      "impossible": "Statements 2, 3 and 4 cannot all be true.",
      "reason": "Statements 2 and 4 imply that everyone will be saved. Statement 3 says that at least one person will remain unsaved. The contradiction is independent of statement 1.",
      "basis": "What follows from statements {pair}",
      "forced": "Statement {n} would be false.",
      "already": "Statement {n} would be false on the strength of these two statements alone.",
      "consistent": "These assumptions are consistent.",
      "pairs": [
        {
          "label": "2 and 3",
          "reason": "At least one person would remain unsaved even though God wants them to be saved."
        },
        {
          "label": "2 and 4",
          "reason": "Everyone would be saved because God wants this to happen and brings about everything he wants."
        },
        {
          "label": "3 and 4",
          "reason": "If God wanted everyone to be saved, everyone would be saved. Denying statement 2 does not imply that God wants anyone to remain unsaved."
        }
      ],
      "assumptions": "Assumptions",
      "allOpen": "All four statements remain open.",
      "compatibility": "Consistency",
      "othersOpen": "The other statements remain open.",
      "savedOther": "Everyone would be saved. There could still be something else God wants but does not bring about.",
      "savedDenyWant": "Everyone would be saved. The outcome alone would not establish that God wanted everyone to be saved.",
      "savedWant": "God would want everyone to be saved, and everyone would be saved. That leaves open whether he brings about everything else he wants.",
      "saved": "If statement 3 is false, everyone will be saved. That alone tells us nothing about what God wants.",
      "denyWant": "Denying statement 2 does not imply that God wants anyone to remain unsaved.",
      "denyAll": "There would be at least one thing God wants but does not bring about. This alone leaves open what that might be.",
      "want": "Statement 2 leaves open whether God’s will is fulfilled for every person.",
      "lost": "At least one person would remain unsaved. That alone does not tell us whether God wants that person to be saved.",
      "all": "Statement 4 leaves open whom God wants to be saved.",
      "omnipotent": "Omnipotence alone does not imply that God brings about everything he wants.",
      "limited": "Even if God were not omnipotent, he could still bring about everything he wants."
    },
    "research": "Explore further with AI",
    "include": "Include my choices in the prompt",
    "variant": "Also examine statement 4′ about decisions",
    "own": "Your own follow-up question",
    "optional": "(optional)",
    "local": "This site does not save or send your choices or your follow-up question.",
    "scope": "The prompt includes all four statements. It leaves out the conclusion shown here.",
    "questions": {
      "general": "What biblical grounds are there for and against each of the four statements? Which statements can be true together?",
      "conflict": "Can statements 2, 3 and 4 be true at the same time if the terms keep the same meanings throughout? If a contradiction arises, which statements are enough to produce it?",
      "allFour": "Can all four statements be true at the same time if the terms keep the same meanings throughout? If a contradiction arises, which statements are enough to produce it?",
      "open4": "If statements 2 and 3 are true, what does that imply about statement 4?",
      "open3": "If statements 2 and 4 are true, what can we conclude about the ultimate fate of each person?",
      "open2": "If statements 3 and 4 are true, what can we conclude about whom God wants to be saved? What remains open?",
      "deny4": "Which biblical passages support the assumption that someone will ultimately remain unsaved even though God wants them to be saved? Which passages challenge it?",
      "deny3": "What biblical grounds are there for and against the view that everyone will ultimately be saved? Does the case for this view require statement 4 in its full scope?",
      "deny2": "What biblical grounds are there for rejecting statement 2 and for retaining it? Does rejecting it imply that God wants anyone to remain unsaved?",
      "savedOther": "Could everyone be saved even if God does not bring about everything he wants? How might we assess this combination in light of the Bible?",
      "savedDenyWant": "Could everyone be saved even if statement 2 were false? How does the Bible relate the outcome to God’s will?",
      "lostDenyWant": "If someone ultimately remains unsaved, can we tell from the Bible whether God wanted that person to be saved?",
      "saved": "How can we tell whether a biblical passage speaks of salvation being offered to everyone or of everyone ultimately being saved?",
      "denyWant": "What exactly would it mean to deny statement 2? On what grounds could we accept or reject that denial?",
      "denyAll": "Does the Bible describe situations in which God does not bring about something he wants? How could we tell whether it is simply a matter of delay?",
      "lost": "What would justify reading a warning about missing out on salvation as a description of someone’s ultimate fate? What weighs against that reading?",
      "want": "Whom does “everyone” refer to in passages about God’s desire to save? What do these passages say about whether that desire is fulfilled?",
      "all": "What would justify concluding from passages about particular acts of God that he brings about everything he wants? What limits might there be to that inference?",
      "omnipotent": "What does divine omnipotence mean in the Bible? What implications does it have for the other three statements?",
      "limited": "On what grounds might we interpret God’s power as limited? How could we distinguish that reading from one in which God refrains from exercising his power?"
    },
    "follow": {
      "general": "Examine each statement separately before considering whether they are consistent with one another.",
      "limited": "How does assuming that God is not omnipotent affect the reasoning?",
      "canDo": "How do you distinguish what God can do from what he actually does?",
      "omnipotent": "Does the assessment change if you leave the question of omnipotence open? Does statement 4 follow from statement 1 alone?",
      "wantAndLost": "What does “wants” mean in statements 2 and 4?",
      "wantAndAll": "How does the possibility of salvation differ from the actual outcome?",
      "lostAndAll": "What is the strongest biblical objection to this reasoning?",
      "other": "What other interpretation could account for the same passages?"
    },
    "prompt": {
      "intro": "Examine God’s will and the question of whether everyone will be saved in light of the Bible. Do not assume what I believe or what answer I hope for.",
      "question": "RESEARCH QUESTION",
      "study": "EXAMINE EACH STATEMENT SEPARATELY FIRST",
      "sourcesFirst": "Set aside the assumptions of the thought experiment for now. Find the strongest biblical arguments for and against each statement. Read the passages in context. Identify who is speaking, to whom and under what circumstances. Distinguish the words of the text, their interpretation and any additional assumptions needed to draw a conclusion.",
      "true": "Statement {n} is assumed to be true.",
      "false": "Statement {n} is assumed to be false.",
      "open": "Statement {n} is left open.",
      "example": "THOUGHT EXPERIMENT",
      "each": "The word “if” applies to every assumption. When a statement is left open, make no assumption about whether it is true or false. Examine whether the other assumptions settle the question.",
      "consistency": "CONSISTENCY",
      "noChoices": "Take none of the statements for granted. Work out independently what follows from different combinations.",
      "reading": "Begin with a reading in which statement 2 concerns the ultimate salvation of every human being and statement 3 means that at least one person will ultimately remain unsaved. Give “wants” the same meaning in statements 2 and 4. Then assess separately how far the biblical texts support these readings.",
      "logic": "Work out for yourself what follows from the assumptions and what remains open. If you find a contradiction, identify the smallest set of assumptions that produces it. Distinguish denying a statement from narrowing its scope. If you change the meaning of a word, explain where and why.",
      "alternative": "ALTERNATIVE WORDING",
      "change": "How does the reasoning change if you assume this new statement is true in place of the original statement 4?",
      "keep": "Keep the choices for statements 1–3 unchanged.",
      "try": "Try different combinations of statements 1–3.",
      "contrast": "Which biblical passages support a distinction between what God wants and what he decides, and which challenge it?",
      "extra": "FOLLOW-UP QUESTION",
      "sources": "SOURCES AND RESPONSE",
      "evidence": "Use the Bible as your primary source and draw on reliable scholarship. For key passages, compare several established English Bible translations with the texts in their original languages. Provide verifiable verse references and citations, with direct links where possible. Identify anything you could not verify. Do not invent sources or quotations.",
      "answer": "Answer in English. Start with a brief summary. Assess the consistency of the reasoning and the strength of the biblical evidence separately. Present the strongest competing interpretation and the most serious difficulty it faces. End by identifying what remains open.",
      "also": "How would this change the reasoning?"
    }
  }
};

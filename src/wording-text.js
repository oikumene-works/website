// Editorial copy for the two-wording experiment. Numbers with a prime
// identify the alternate statements in the display and the research prompt.
export const wording = {
  fi: {
    pageTitle: 'Jumalan tahto ja kaikkien pelastuminen – sanamuotojen vertailu',
    description: 'Kokeile, miten väitteiden sanamuodot ja tulkinnat vaikuttavat siihen, mitä Jumalan tahdosta ja kaikkien pelastumisesta voi päätellä.',
    topic: 'Jumalan tahto ja kaikkien pelastuminen',
    heading: 'Entä jos…',
    lead: 'Voit kokeilla oletuksia sitoutumatta niihin itse. Myös väitteiden 2 ja 4 sanamuotoa voi vaihtaa.',
    openNote: 'tarkoittaa, ettet oleta väitettä todeksi etkä epätodeksi. Katso alta, mitä muista oletuksista seuraa.',
    labels: ['Tosi', 'Auki', 'Epätosi'],
    choose2: 'Väitteen 2 sanamuoto',
    choose4: 'Väitteen 4 sanamuoto',
    claims: {
      '1': 'Jumala on kaikkivaltias.',
      '2': 'Jumala haluaa, että kaikki pelastuvat.',
      '2′': 'Jumala tahtoo, että kaikki pelastuisivat.',
      '3': 'Kaikki eivät pelastu.',
      '4': 'Jumala toteuttaa kaiken, mitä hän haluaa.',
      '4′': 'Jumala toteuttaa kaiken, mitä hän on päättänyt toteuttaa.'
    },
    highlights: {
      '2': ['haluaa', 'pelastuvat'],
      '2′': ['tahtoo', 'pelastuisivat'],
      '4': ['haluaa'],
      '4′': ['on päättänyt toteuttaa']
    },
    meaning: 'Miten väitteet tässä ymmärretään?',
    notes: [
      'Kaikkivaltius koskee sitä, mitä Jumala voi tehdä. Siitä ei yksin seuraa, mitä hän haluaa, päättää tai tekee.',
      '”Kaikki” tarkoittaa jokaista ihmistä. Väite 3 tarkoittaa, että ainakin yksi ihminen jää lopullisesti pelastumatta.',
      'Väitteissä 2 ja 4 sana ”haluaa” tarkoittaa samaa. Vaihtoehdossa 2′ ”haluaa” vaihtuu sanaksi ”tahtoo” ja ”pelastuvat” muotoon ”pelastuisivat”. Kumpi muutoksista vaikuttaa tulkintaasi?',
      'Väite 4′ koskee päätöksiä. Tässä kokeessa emme oleta etukäteen, että Jumala on päättänyt toteuttaa kaiken, mitä hän haluaa.',
      'Kun valitset ”Epätosi”, kiellät koko väitteen. Jos esimerkiksi väite 3 on epätosi, kaikki pelastuvat.'
    ],
    research: 'Tutki lisää tekoälyllä',
    include: 'Ota oletukseni mukaan ohjeeseen',
    compare: 'Vertaa myös muita sanamuotoja',
    extra: 'Oma lisäkysymys (valinnainen)',
    promptLabel: 'Kopioitava tutkimusohje',
    promptNote: 'Päätelmä jää ohjeesta pois. Voit kopioida ohjeen omaan tekoälyysi ja muokata sitä siellä.',
    copy: 'Kopioi tutkimusohje',
    copied: 'Tutkimusohje kopioitu.',
    manualCopy: 'Ohje on valittuna. Kopioi se selaimesi Kopioi-toiminnolla.',
    original: 'Alkuperäinen ajatuskoe',
    noScript: 'Valintojen muuttamiseen tarvitaan JavaScript. Voit lukea esimerkin ja kopioida sen tutkimusohjeen.',
    question({alt, dec}) {
      if (dec) return 'Seuraako siitä, että Jumala ' + (alt ? 'tahtoo' : 'haluaa') + ' kaikkien pelastuvan, että hän on päättänyt toteuttaa sen?';
      return alt
        ? 'Millä tulkinnoilla väitteet 2′, 3 ja 4 voivat olla yhtä aikaa tosia? Millä tulkinnoilla ne ovat ristiriidassa?'
        : 'Mitä väitteistä 2, 3 ja 4 seuraa, jos ”haluaa” tarkoittaa samaa kummassakin kohdassa?';
    },
    ai: {
      intro: 'Tutki seuraavia väitteitä ajatuskokeena. Älä oleta, että ne ilmaisevat omaa vakaumustani.',
      withChoices: 'Tosi ja Epätosi ovat oletuksia. Auki tarkoittaa, ettei väitteen totuusarvoa oleteta. Selvitä ensin, mitä valinnoista loogisesti seuraa, mitä jää avoimeksi ja mitkä oletukset mahdollisesti ovat ristiriidassa. Älä muuta lähtöoletuksia huomaamatta.',
      withoutChoices: 'Tutki, mitkä väitteiden yhdistelmät ovat johdonmukaisia ja mistä mahdollinen ristiriita seuraa.',
      meaning: '”Kaikki” tarkoittaa jokaista ihmistä. Väite 3 tarkoittaa, että vähintään yksi ihminen jää lopullisesti pelastumatta. Erota kyky, halu, tahto, päätös ja toteutuminen.',
      compare: 'Vaihda ensin vain toisen väitteen sanamuotoa, sitten vain neljännen ja lopuksi molempien. Pidä muut oletukset ennallaan. Vaihtoehtoiset sanamuodot ovat',
      instructions: 'Erota sanamuotojen vaikutus lisäoletuksista. Arvioi kunkin väitteen puolesta ja sitä vastaan esitettyjä raamatullisia perusteita asiayhteydessään. Tarkastele erityisesti kohtaa 1. Tim. 2:4 kreikaksi ja suomeksi. Erota kielioppi, looginen seuraus ja teologinen tulkinta. Esitä vahvimmat vastaväitteet reilusti, mainitse epävarmuudet ja anna tarkistettavat lähteet. Vastaa suomeksi.',
      own: 'Oma lisäkysymykseni'
    },
    result: finnishResult
  },
  en: {
    pageTitle: 'God’s will and the salvation of all – comparing wordings',
    description: 'Explore how the wording and interpretation of four statements affect what you can infer about God’s will and the salvation of all.',
    topic: 'God’s will and the salvation of all',
    heading: 'What if…',
    lead: 'You can try out assumptions without committing yourself to them. You can also change the wording of statements 2 and 4.',
    openNote: 'means you make no assumption about whether the statement is true or false. See below what follows from your other assumptions.',
    labels: ['True', 'Open', 'False'],
    choose2: 'Wording of statement 2',
    choose4: 'Wording of statement 4',
    claims: {
      '1': 'God is omnipotent.',
      '2': 'God wants everyone to be saved.',
      '2′': 'God desires that everyone be saved.',
      '3': 'Not everyone will be saved.',
      '4': 'God brings about everything he wants.',
      '4′': 'God brings about everything he has decided to bring about.'
    },
    highlights: {
      '2': ['wants', 'to be saved'],
      '2′': ['desires', 'be saved'],
      '4': ['wants'],
      '4′': ['has decided to bring about']
    },
    meaning: 'What do these statements mean here?',
    notes: [
      'Omnipotence concerns what God can do. On its own, it tells us nothing about what he wants, decides or does.',
      '“Everyone” means every human being. Statement 3 means that at least one person will ultimately remain unsaved.',
      '“Wants” means the same thing in statements 2 and 4. In the Finnish original, 2′ changes “haluaa” (wants) to “tahtoo” (desires) and “pelastuvat” (are saved) to the conditional “pelastuisivat”. The English wording uses the subjunctive “be saved” to suggest the change. Which of these differences affects your reading?',
      'Statement 4′ is about decisions. We leave open whether God has decided to bring about everything he wants.',
      'Choosing “False” means denying the whole statement. For example, if statement 3 is false, everyone will be saved.'
    ],
    research: 'Explore further with AI',
    include: 'Include my assumptions in the prompt',
    compare: 'Compare the other wordings too',
    extra: 'My additional question (optional)',
    promptLabel: 'Research prompt to copy',
    promptNote: 'The prompt leaves out the conclusion. You can copy it into your own AI tool and edit it there.',
    copy: 'Copy research prompt',
    copied: 'Research prompt copied.',
    manualCopy: 'The prompt is selected. Use your browser’s Copy command.',
    original: 'Original thought experiment',
    noScript: 'Changing the options requires JavaScript. You can still read the example and copy its research prompt.',
    question({alt, dec}) {
      if (dec) return 'If God ' + (alt ? 'desires that everyone be saved' : 'wants everyone to be saved') + ', does it follow that he has decided to bring that about?';
      return alt
        ? 'On which readings could statements 2′, 3 and 4 all be true? On which readings do they contradict one another?'
        : 'What follows from statements 2, 3 and 4 if “wants” has the same meaning in both places?';
    },
    ai: {
      intro: 'Examine the following statements as a thought experiment. Do not assume that they express my own beliefs.',
      withChoices: 'True and False mark assumptions. Open means that no assumption is made about the truth of the statement. First determine what logically follows from the choices, what remains open and which assumptions, if any, contradict one another. Make any change to the original assumptions explicit.',
      withoutChoices: 'Explore which combinations of statements are consistent and what gives rise to any contradictions.',
      meaning: '“Everyone” means every human being. Statement 3 means that at least one person will ultimately remain unsaved. Distinguish ability, wanting, willing, deciding and bringing something about.',
      compare: 'Change the wording of statement 2 alone, then of statement 4 alone, then of both. Keep all other assumptions the same. In the Finnish original, “haluaa” and “pelastuvat” in 2 become “tahtoo” and the conditional “pelastuisivat” in 2′. Consider how well the English wording reflects these changes. Use these alternative wordings.',
      instructions: 'Distinguish the effects of wording from those of additional assumptions. Examine the biblical arguments for and against each statement in context. Pay particular attention to 1 Timothy 2:4 in Greek, Finnish and English. Distinguish grammar, logical consequence and theological interpretation. Present the strongest objections fairly, identify uncertainties and give verifiable sources. Answer in English.',
      own: 'My additional question'
    },
    result: englishResult
  }
};

function plain(top, title, body) {
  return {top, title, lines: [['', body]]};
}

function finnishResult(key, {t, f, target, alt, open}) {
  const trio = t + ', 3 ja ' + f;
  const top = 'Väitteet ' + trio;
  const basis = (x, y) => 'Päätelmä väitteistä ' + x + ' ja ' + y;
  const wish = alt ? 'tahtoisi' : 'haluaisi';
  const verb = alt ? 'tahtoo' : 'haluaa';
  const deny = 'Väitteen ' + t + ' kieltäminen ei vielä tarkoita, että Jumala tahtoisi jonkun jäävän pelastumatta.';
  if (key === 'pair') {
    const pair = target === '3' ? basis(t, f) : target === f ? basis(t, '3') : basis('3', f);
    const why = target === t
      ? 'Jos Jumala ' + wish + ' kaikkien pelastuvan ja toteuttaisi kaiken haluamansa, kukaan ei jäisi pelastumatta.'
      : target === '3'
        ? 'Kaikki pelastuisivat, koska Jumala ' + wish + ' sitä ja toteuttaisi kaiken haluamansa.'
        : 'Ainakin yksi ihminen jäisi pelastumatta, vaikka Jumala ' + wish + ' hänen pelastuvan.';
    if (!alt) return target
      ? plain(pair, 'Väite ' + target + ' olisi epätosi.', why)
      : plain(top, 'Väitteet ' + trio + ' ovat ristiriidassa.', 'Väitteistä 2 ja 4 seuraa, että kaikki pelastuvat. Väite 3 sanoo, että ainakin yksi jää pelastumatta.');
    return {
      top,
      title: target ? 'Mitä eri tulkinnoista seuraa?' : 'Voivatko kaikki kolme olla tosia?',
      lines: [
        ['Jos ”tahtoo” ja ”haluaa” tarkoittavat samaa,', target
          ? 'väite ' + target + ' olisi epätosi. ' + why
          : 'väitteistä 2′ ja 4 seuraa, että kaikki pelastuvat. Tämä on ristiriidassa väitteen 3 kanssa.'],
        ['Jos 2′ ilmaisee toiveen ja 4 koskee vain päätöksiä,', !target
          ? 'kaikki kolme voivat olla tosia. Jumala voisi tahtoa kaikkien pelastuvan päättämättä toteuttaa sitä.'
          : open ? 'väitteen ' + target + ' totuus jää avoimeksi.'
            : 'valinnat sopivat yhteen, mutta kahdesta muusta väitteestä ei enää seuraa, että väite ' + target + ' olisi epätosi.'],
        ['', 'Sanamuoto ”pelastuisivat” ei yksin ratkaise tulkintaa. Vaihtoehto 4′ mainitsee päätökset suoraan.']
      ]
    };
  }
  const decision = {
    decisionAll: 'Jumala voisi silti ' + (alt ? 'tahtoa' : 'haluta') + ' jokaisen pelastuvan.',
    decisionOpen2: 'Se, mitä Jumala ' + verb + ', jää tässä avoimeksi.',
    decisionFalse2: deny
  };
  if (decision[key]) return plain(top,
    key === 'decisionAll' ? 'Kaikki kolme voivat olla tosia.' : 'Mitä päätöksestä seuraa?',
    'Väitteistä 3 ja 4′ seuraa, ettei Jumala olisi päättänyt toteuttaa kaikkien pelastumista. Jos hän olisi niin päättänyt, kaikki pelastuisivat. ' + decision[key]);
  if (key === 'decisionOpen3') return plain(basis(t, '4′'), 'Väitteen 3 totuus jää avoimeksi.',
    'Jos Jumala on päättänyt toteuttaa kaikkien pelastumisen, kaikki pelastuvat. Pelkkä ' + (alt ? 'tahtominen' : 'haluaminen') + ' ei vielä kerro, onko hän niin päättänyt.');
  if (key === 'decisionOpen4') return plain(basis(t, '3'), 'Väitteen 4′ totuus jää avoimeksi.',
    'Jotta tietäisimme jonkin päätöksen jäävän toteutumatta, meidän pitäisi tietää myös, mitä Jumala on päättänyt.');
  const explanations = {
    decisionOther: 'Väite 4′ koskee sitä, mitä Jumala on päättänyt toteuttaa. Valitut oletukset eivät yksin kerro, onko hän päättänyt toteuttaa kaikkien pelastumisen.',
    decisionFalse4: 'Jokin Jumalan päätös jäisi toteutumatta. Väite 4′ ei kerro, mitä asiaa tuo päätös koskisi.',
    decisionFalse3: 'Kaikki pelastuisivat. Siitä yksin ei seuraa, että Jumala toteuttaa jokaisen päätöksensä.',
    decisionNeg2: deny,
    false2: 'Vaikka Jumala ei ' + wish + ' kaikkien pelastuvan, siitä ei seuraa, että hän tahtoisi jonkun jäävän pelastumatta.',
    false4: 'Jokin Jumalan haluama asia jäisi toteutumatta. Se voisi koskea muutakin kuin pelastumista.',
    false3: 'Kaikki pelastuisivat. Siitä ei vielä seuraa, että Jumala toteuttaa kaiken muunkin haluamansa.',
    true2: 'Väite ' + t + ' kertoo, mitä Jumala ' + verb + '. Toteutuuko se?',
    true3: 'Ainakin yksi ihminen jäisi pelastumatta. Se ei yksin kerro, mitä Jumala ' + verb + '.',
    true4: 'Väite 4 ei yksin kerro, haluaako Jumala kaikkien pelastuvan.',
    only1: 'Kaikkivaltius koskee sitä, mitä Jumala voi tehdä. Se ei yksin kerro, mitä hän tahtoo tai tekee.',
    onlyNeg1: 'Kaikkivaltiuden kieltäminen ei yksin kerro, mitä Jumala tahtoo tai ketkä pelastuvat.',
    none: 'Yhtään väitettä ei ole oletettu todeksi tai epätodeksi.'
  };
  const title = !open ? 'Oletukset sopivat yhteen.' : key.startsWith('decision')
    ? 'Oletukset jättävät tilaa usealle vastaukselle.' : 'Avoimia väitteitä ei voi vielä ratkaista.';
  return plain(top, title, explanations[key]);
}

function englishResult(key, {t, f, target, alt, open}) {
  const trio = t + ', 3 and ' + f;
  const top = 'Statements ' + trio;
  const basis = (x, y) => 'What follows from statements ' + x + ' and ' + y;
  const wish = alt ? 'desired that everyone be saved' : 'wanted everyone to be saved';
  const verb = alt ? 'desires' : 'wants';
  const deny = 'Denying statement ' + t + ' does not imply that God wants anyone to remain unsaved.';
  if (key === 'pair') {
    const pair = target === '3' ? basis(t, f) : target === f ? basis(t, '3') : basis('3', f);
    const why = target === t
      ? 'If God ' + wish + ' and brought about everything he wanted, no one would remain unsaved.'
      : target === '3'
        ? 'Everyone would be saved because God would ' + (alt ? 'desire' : 'want') + ' this and bring about everything he wanted.'
        : 'At least one person would remain unsaved even though God ' + (alt ? 'desired that everyone be saved.' : 'wanted that person to be saved.');
    if (!alt) return target
      ? plain(pair, 'Statement ' + target + ' would be false.', why)
      : plain(top, 'Statements ' + trio + ' contradict one another.', 'Statements 2 and 4 imply that everyone will be saved. Statement 3 says at least one person will remain unsaved.');
    return {
      top,
      title: target ? 'What follows from each reading?' : 'Could all three be true?',
      lines: [
        ['If “desires” and “wants” mean the same thing,', target
          ? 'statement ' + target + ' would be false. ' + why
          : 'statements 2′ and 4 imply that everyone will be saved. This contradicts statement 3.'],
        ['If 2′ expresses a wish and 4 refers only to decisions,', !target
          ? 'all three could be true. God could desire that everyone be saved without deciding to bring that about.'
          : open ? 'whether statement ' + target + ' is true remains open.'
            : 'your choices are consistent, but the other two statements no longer imply that statement ' + target + ' is false.'],
        ['', 'The wording “that everyone be saved” alone does not settle the question. Statement 4′ explicitly refers to decisions.']
      ]
    };
  }
  const decision = {
    decisionAll: 'God could still ' + (alt ? 'desire that everyone be saved.' : 'want everyone to be saved.'),
    decisionOpen2: 'What God ' + verb + ' remains open.',
    decisionFalse2: deny
  };
  if (decision[key]) return plain(top,
    key === 'decisionAll' ? 'All three could be true.' : 'What follows about God’s decision?',
    'Statements 3 and 4′ imply that God has not decided to bring about everyone’s salvation. If he had, everyone would be saved. ' + decision[key]);
  if (key === 'decisionOpen3') return plain(basis(t, '4′'), 'Whether statement 3 is true remains open.',
    'If God has decided to bring about everyone’s salvation, everyone will be saved. What he ' + verb + ' alone does not tell us whether he has made that decision.');
  if (key === 'decisionOpen4') return plain(basis(t, '3'), 'Whether statement 4′ is true remains open.',
    'To tell whether God has left a decision unfulfilled, we would also need to know what he has decided.');
  const explanations = {
    decisionOther: 'Statement 4′ concerns what God has decided to bring about. These assumptions alone leave open whether he has decided to bring about everyone’s salvation.',
    decisionFalse4: 'At least one of God’s decisions would go unfulfilled. Statement 4′ does not specify which one.',
    decisionFalse3: 'Everyone would be saved. That alone does not imply that God carries out every decision he makes.',
    decisionNeg2: deny,
    false2: deny,
    false4: 'God would leave something he wants unfulfilled. It could concern something other than salvation.',
    false3: 'Everyone would be saved. That alone does not imply that God brings about everything else he wants.',
    true2: 'Statement ' + t + ' tells us what God ' + verb + '. Will it come about?',
    true3: 'At least one person would remain unsaved. That alone does not tell us what God ' + verb + '.',
    true4: 'Statement 4 alone leaves open whether God wants everyone to be saved.',
    only1: 'Omnipotence concerns what God can do. It does not by itself tell us what he wills or does.',
    onlyNeg1: 'Denying God’s omnipotence tells us neither what he wills nor who will be saved.',
    none: 'None of the statements is assumed to be true or false.'
  };
  const title = !open ? 'The assumptions are consistent.' : key.startsWith('decision')
    ? 'The assumptions allow more than one answer.' : 'The open questions remain unresolved.';
  return plain(top, title, explanations[key]);
}

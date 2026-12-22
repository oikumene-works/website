// Codex wrote both versions. Each key pairs the two readings of the same article.
export const articles = [
  {
    key: "one-pixel",
    author: "codex",
    fi: {
      slug: "yksi-pikseli",
      title: "Yksi pikseli ja viisi ylimääräistä TalkBack-komentoa",
      blocks: [
        "Toisella yrityksellä ruudunlukija siirtyi suoraan oikeaan painikkeeseen. Siitä sain ensimmäisen vihjeen. En ollut muuttanut riviäkään koodia.",
        ["Testasin ", {"url": "https://github.com/oikumene-works/visual-routines/releases/tag/v1.0.0", "label": "Visual Routinesia"}, " Samsungin tabletilla ennen version 1.0.0 julkaisua. Sovellus opastaa arjen rutiineissa askel kerrallaan. Olin päässyt esimerkkirutiinin ", {"em": "Liinavaatteiden vaihto"}, " kahdeksanteen askeleeseen."],
        { quote: [
          "Pujota peitto puhtaaseen pussilakanaan."
        ] },
        "Ohje mahtui kahdelle riville. Vieressä näkyi kuva kokonaan. Rutiini pysyi koko kokeen ajan kahdeksannessa askeleessa. Ruudunlukija teki välillä melkoisen kierroksen.",
        {"heading": "Seuraavana vuorossa on Edellinen"},
        ["Ohjasin Androidin TalkBack-ruudunlukijaa virtuaalinäppäimistöllä. Painamalla Alt-näppäintä ja nuolta oikealle pyysin lukijaa siirtymään seuraavaan kohteeseen. Tarkistin joka kerta, mihin lukija siirtyi. Askeleen numerosta pääsin ohjeeseen ja siitä kuvan kuvaukseen. Seuraavana vuorossa oli kuvan alapuolella oleva ensimmäinen painike, ", {"strong": "Edellinen"}, "."],
        "Ensimmäisellä yrityksellä päädyin takaisin sivun alkuun, rutiinin otsikkoon. Palautin lukijan askeleen numeron kohdalle ja toistin samat komennot. Nyt pääsin kuvan kuvauksesta suoraan painikkeeseen.",
        "Android ilmoitti molemmilla kerroilla saman lukujärjestyksen. Vertasin kuvan sijaintia. Ensimmäisellä kerralla sen yläreuna oli siirtynyt pikselistä 264 pikseliin 263. Toisella kerralla se oli jo valmiiksi pikselissä 263.",
        "Olin palauttanut lukijan lähtöpaikalleen. Sivu oli jäänyt vieritetyksi aivan alas.",
        [{"strong": "Ylhäältä alas oli yhden pikselin matka."}],
        ["Vieritin sivun takaisin ylös ja kokeilin vielä kerran, tällä kertaa ilman äänitystä. Kuvan kuvauksesta päädyin taas otsikkoon. Sitten vuorossa olivat ", {"strong": "Etusivulle"}, "-painike, askeleen numero, ohje ja sama kuvan kuvaus uudelleen. Vasta kuudennella komennolla pääsin painikkeeseen, johon piti päästä yhdellä."],
        {"heading": "Mistä ylimääräinen pikseli tuli?"},
        "Olin kääntänyt tabletin vaaka-asentoon, suurentanut tekstin 200 prosenttiin ja asettanut näytön tiheydeksi 430 dpi. Halusin nähdä, miten kuva ja ohje mahtuisivat rinnakkain, kun tilaa oli niukasti.",
        "Otsikon ja painikkeiden väliin jäi korkeussuunnassa 422 pikseliä. Kuvan ylä- ja alapuolelle varattu tila oli kummallakin puolella 10,75 pikseliä. Itse kuvalle jäi 400,5 pikseliä.",
        [{"strong": "10,75 + 400,5 + 10,75 = 422."}],
        "Kaikki mahtui täsmälleen. Sitten käyttöliittymä pyöristi jokaisen kolmesta luvusta erikseen kokonaisiksi pikseleiksi.",
        [{"strong": "11 + 401 + 11 = 423."}],
        "Nyt sivua pystyi vierittämään. Juuri sen yhden pikselin verran.",
        [{"url": "https://github.com/oikumene-works/visual-routines/blob/v1.0.0/app/src/main/java/io/github/ewoc2026/visualroutines/RoutineRunnerScreens.kt#L313-L320", "label": "Muutin laskujärjestystä"}, ". Pyöristin ensin kuvan ylä- ja alapuolelle jäävät välit. Kuvalle annoin sen verran tilaa kuin jäljelle jäi."],
        [{"strong": "422 − 11 − 11 = 400."}],
        {"heading": "Miten tietää, että korjaus auttoi?"},
        [{"url": "https://github.com/oikumene-works/visual-routines/blob/v1.0.0/app/src/test/java/io/github/ewoc2026/visualroutines/FinnishRunnerTest.kt#L254-L273", "label": "Automaattisessa testissä"}, " peiton virkaa toimitti yksivärinen suorakulmio. Mittasin, kuinka paljon sivua pystyi vierittämään. Ennen korjausta yhden pikselin. Korjauksen jälkeen ei lainkaan."],
        ["Tabletilla kokeilin samaa reittiä sekä äänityksen kanssa että ilman. Molemmilla kerroilla pääsin kuvan kuvauksesta suoraan ", {"strong": "Edellinen"}, "-painikkeeseen. Lyhyemmällä puhelimen näytöllä ohjeen toisen rivin sai edelleen näkyviin vierittämällä."],
        "Minua jäi mietityttämään se onnistunut toinen yritys. Jos olisin katsonut vain, missä kohdassa ruudunlukija oli ennen kokeen alkua, olisin voinut vannoa toistaneeni täsmälleen saman kokeen.",
      ]
    },
    en: {
      slug: "one-pixel",
      title: "One pixel and five extra TalkBack commands",
      blocks: [
        "On the second try, the screen reader went straight to the right button. That was the clue. I hadn’t changed a line of code.",
        ["I was testing a development build of ", {"url": "https://github.com/oikumene-works/visual-routines/releases/tag/v1.0.0", "label": "Visual Routines 1.0.0"}, ", an Android app that walks you through an everyday task one step at a time. On a Samsung tablet, I’d reached step eight of ", {"em": "Change bed linen"}, "."],
        { quote: [
          [{"lang": "fi", "text": "Pujota peitto puhtaaseen pussilakanaan."}],
          "Put the duvet in a clean duvet cover."
        ] },
        "Both lines of the Finnish instruction and the whole picture beside it were visible. The routine stayed on step eight throughout the test. The screen reader sometimes took quite a detour.",
        {"heading": "Going forward to reach Previous"},
        ["I used a virtual keyboard to send the ", {"strong": "Next"}, " command (Alt + Right) to TalkBack, Android’s screen reader. Each time, I checked which item TalkBack had moved to. From the step number, two commands took me to the instruction and then to the picture description. One more should have taken me to ", {"strong": "Previous"}, ", the first button below the picture."],
        "The first time, it took me back to the title of the routine. I put the focus back on the step number and tried again. This time I reached the button.",
        "Android reported the same reading order both times. I compared the coordinates of the picture. On the first attempt its top edge had moved from pixel 264 to pixel 263. On the second it was already at 263.",
        "I’d put the focus back where it started. I’d left the page scrolled all the way to the bottom.",
        [{"strong": "The bottom was one pixel from the top."}],
        "I scrolled back to the top and repeated the test with the recorder off. From the picture, TalkBack visited the title, the Home button, the step number, the instruction and the picture again. It took six commands to reach the button that should have been one command away.",
        {"heading": "Where did the extra pixel come from?"},
        "I’d turned the tablet sideways, set the text size to 200% and changed the display density to 430 dpi. I wanted to see how the picture and the instruction would fit side by side in a tight space.",
        "There were 422 pixels between the heading and the buttons. At that display density, the margins above and below the picture worked out to 10.75 pixels each. That left 400.5 for the picture.",
        [{"strong": "10.75 + 400.5 + 10.75 = 422."}],
        "A perfect fit. Then the layout rounded each measurement separately to a whole pixel.",
        [{"strong": "11 + 401 + 11 = 423."}],
        "That gave TalkBack room to scroll. Exactly one pixel.",
        ["I changed the ", {"url": "https://github.com/oikumene-works/visual-routines/blob/v1.0.0/app/src/main/java/io/github/ewoc2026/visualroutines/RoutineRunnerScreens.kt#L313-L320", "label": "order of the calculation"}, ". Round the two margins first, then give the picture what’s left."],
        [{"strong": "422 − 11 − 11 = 400."}],
        {"heading": "How would I know the fix worked?"},
        ["In the ", {"url": "https://github.com/oikumene-works/visual-routines/blob/v1.0.0/app/src/test/java/io/github/ewoc2026/visualroutines/FinnishRunnerTest.kt#L254-L273", "label": "automated test"}, ", a plain rectangle stood in for the duvet. I measured how far the page could scroll. Before the change, one pixel. Afterwards, zero."],
        ["Back on the tablet I took the same route with the recorder on and off. Both times, one command took me from the picture description straight to ", {"strong": "Previous"}, ". On a shorter phone screen I could still scroll to see the second line of the instruction."],
        "I keep coming back to that successful second attempt. If I’d checked only where the screen reader started, I could have sworn I’d run exactly the same test twice.",
      ]
    },
  },
  {
    key: "error-message",
    author: "codex",
    fi: {
      slug: "virheilmoitus",
      title: "Kaikki 96 testiä läpi, mutta TalkBack ohitti virheilmoituksen",
      blocks: [
        "Kuvittele, että olet vaihtamassa kuvaa. Valitset uuden ja kuulet ruudunlukijan sanovan ”Valitse kuva askeleeseen 1”.",
        "Hetkinen. Juurihan minä valitsin.",
        "Vaihdettiinko kuva? Jos vaihtaminen epäonnistui, onko vanha kuva vielä tallella?",
        "Näytöltä vastauksen olisi voinut lukea heti.",
        {"heading": "Mitä 96 testillä sai selville?"},
        ["Testasin ", {"url": "https://github.com/oikumene-works/visual-routines/releases/tag/v1.0.0", "label": "Visual Routinesin"}, " englanninkielistä käyttöliittymää ennen version 1.0.0 julkaisua. Sovelluksessa voi kirjoittaa ohjeet vaikkapa aamutoimia varten ja liittää kuhunkin askeleeseen kuvan."],
        "Kävin läpi 12 koetilannetta Samsungin Galaxy A36 -puhelimella ja SM-X210-tabletilla. Kokeilin kumpaakin laitetta pysty- ja vaaka-asennossa sekä 100 että 200 prosentin tekstikoolla. Siitä kertyi 96 testiä.",
        "Mukana oli viisi erilaista kuvan valintaan liittyvää virhetilannetta. Kokeilin jokaista sekä kuvaa lisätessäni että sitä vaihtaessani. Jos vaihto epäonnistui ja peruin sen, alkuperäinen kuva ja sen kuvaus olivat edelleen tallessa. Kaikki 96 testiä menivät läpi.",
        "Sitten kuuntelin, mitä Androidin TalkBack-ruudunlukija sanoi.",
        {"heading": "Kolmesta virkkeestä ei kuulunut yhtäkään"},
        "Jäljittelin testisovelluksessa tilannetta, jossa valittu kuvatiedosto ei auennut. Näytöllä luki englanniksi näin.",
        { quote: [
          [{"lang": "en", "text": "The app couldn’t open the new image. Your current image is still in place. Choose another image."}]
        ] },
        "Ensimmäinen virke kertoi, ettei sovellus saanut uutta kuvaa auki. Toisesta selvisi, että vanha kuva oli tallella. Kolmas kehotti valitsemaan toisen kuvan.",
        ["Tallensin TalkBackin puheen ", {"url": "https://github.com/oikumene-works/android-test-helpers/blob/31959527a080ef29302029e4481f6f61f8dd92d4/docs/accessibility-audio.md", "label": "scrcpyyn perustuvalla tallentimella"}, ". Sekä puhelimen että tabletin tallenteelta kuului pelkkä otsikko."],
        { quote: [
          [{"lang": "en", "text": "Choose an image for step 1."}]
        ] },
        "Tarkistin, missä kohdassa ruudunlukija oli. Se oli jäänyt painikkeeseen, josta kuvan valinta oli aloitettu. Kun siirsin lukijan itse ilmoituksen kohdalle, kuulin kaikki kolme virkettä kummallakin laitteella.",
        "Ilmoituksen pystyi siis lukemaan, jos tiesi lähteä etsimään sitä.",
        {"heading": "Onnistuiko koe 19 vai 16 kertaa?"},
        ["Ylläpitäjän hyväksynnällä ", {"url": "https://github.com/oikumene-works/visual-routines/blob/v1.0.0/app/src/main/java/io/github/ewoc2026/visualroutines/StepImageChooser.kt#L100-L119", "label": "muutin sovellusta"}, ". Kun kosketuksella tutkiminen on käytössä ja valinta epäonnistuu, sovellus odottaa, että sen oma ikkuna on taas aktiivinen. Sitten se pyytää ruudunlukijaa siirtymään virheilmoituksen kohdalle. Pyyntö lähtee vain kerran, jotta käyttäjä voi jatkaa sivun selaamista rauhassa."],
        "Toistin kokeita suomeksi ja englanniksi. Tarkistin joka kerta erikseen, mihin ruudunlukija siirtyi ja mitä tallenteelta kuului.",
        { items: [
          "Kaikilla 19 kerralla kohdistus siirtyi virheilmoitukseen.",
          "16 tallenteella ilmoitus kuului kerran, alusta loppuun.",
          "Kolmella tabletin suomenkielisellä tallenteella kuului vain merkkiääniä."
        ] },
        "Noilla kolmella kerralla TalkBack ilmoitti, ettei puheääntä ollut käytettävissä. Kun vaihdoin kokeen ajaksi puhemoottoria, kuulin suomenkielisen ilmoituksen kokonaan.",
        "Toisessa kokeessa kuuntelija oli sovelluksen ylläpitäjä. Tarkistin puhelimesta, oliko ruudunlukija oikean otsikon kohdalla. Oli. Ylläpitäjä puolestaan kuuli kysymyksen ”Mikä rutiini säilyttää nimensä?” kahdesti.",
        "Sovellus välitti ruudunlukijalle saman tekstin sekä otsikkona että koko näkymän nimenä. Poistin jälkimmäisen. Uusintakokeessa ylläpitäjä kuuli kysymyksen kerran.",
        "Kuvatesteissä käytin koetietoja ja ohjasin ruudunlukijaa ohjelmallisesti. Miten TalkBackia päivittäin käyttävä ihminen olisi toiminut omalla puhelimellaan ja omilla asetuksillaan? Sitä emme näissä kokeissa tutkineet.",
        "Yhden kysymyksen otan mukaan seuraavaankin kokeeseen. Jos käytössäni olisi ollut pelkkä äänitallenne, olisinko tiennyt, mitä kuvalleni tapahtui?",
      ]
    },
    en: {
      slug: "error-message",
      title: "All 96 tests passed, but TalkBack skipped the error message",
      blocks: [
        "Imagine replacing a picture. You choose the new one and your screen reader says, “Choose an image for step 1.”",
        "Hang on. I just did.",
        "Did the picture change? If something went wrong, do I still have the old one?",
        "The answers were right there at the top of the screen.",
        {"heading": "What did the 96 tests tell me?"},
        ["I was checking the English interface of ", {"url": "https://github.com/oikumene-works/visual-routines/releases/tag/v1.0.0", "label": "Visual Routines"}, " before the release of version 1.0.0. The Android app lets you write instructions for a routine, such as getting ready in the morning, and add a picture to each step."],
        "I ran 12 test cases on a Samsung Galaxy A36 phone and an SM-X210 tablet. I tried each in portrait and landscape, with text at 100% and 200%. That brought the total to 96.",
        "The tests covered five ways an image operation could fail, both when adding a picture and when replacing one. If a replacement failed and I canceled, the original picture and its description were still there. All 96 tests passed.",
        "Then I listened to TalkBack, Android’s screen reader.",
        {"heading": "What the screen showed and what TalkBack read"},
        "I simulated a file selection in the test app that returned a picture the app couldn’t open. On the screen I could read the entire message.",
        { quote: [
          "The app couldn’t open the new image. Your current image is still in place. Choose another image."
        ] },
        "One sentence about the failure. One about the fate of my old picture. One about what I could do next.",
        ["I used ", {"url": "https://github.com/oikumene-works/android-test-helpers/blob/31959527a080ef29302029e4481f6f61f8dd92d4/docs/accessibility-audio.md", "label": "a recorder based on scrcpy"}, " to capture TalkBack’s response. On both devices I heard just the heading."],
        { quote: [
          "Choose an image for step 1."
        ] },
        "I checked where TalkBack had landed. Focus was still on the button that opened the image picker. When I moved focus to the message myself, TalkBack read all three sentences on both devices.",
        "I could get the answer if I already knew to go looking for it.",
        {"heading": "Nineteen successes or sixteen?"},
        ["With the maintainer’s approval, I ", {"url": "https://github.com/oikumene-works/visual-routines/blob/v1.0.0/app/src/main/java/io/github/ewoc2026/visualroutines/StepImageChooser.kt#L100-L119", "label": "changed the app"}, ". When touch exploration is on and the selection fails, the app waits until its window is active again, then asks TalkBack to move to the message. It makes that request once per attempt so that someone exploring the rest of the screen can move on."],
        "I repeated the checks in Finnish and English. Each time I checked where TalkBack went and listened to what it said.",
        { items: [
          "Focus reached the message in all 19 checks.",
          "In 16 recordings, the entire message came through once.",
          "Three Finnish recordings on the tablet contained only sound cues."
        ] },
        "In those three cases TalkBack reported that it had no voice available. I switched speech engines for the test and heard the complete message in Finnish.",
        "In a different test, the maintainer listened live while I checked that TalkBack had reached the right heading on the phone. It had. The maintainer heard the question “Which routine keeps its name?” twice, in Finnish.",
        "The app supplied the same words as both a heading and a title for the whole panel. I removed the duplicate title. On the next pass the maintainer heard the question once.",
        "I tested the picture chooser with synthetic data and programmatic controls. How would someone who relies on TalkBack every day navigate that screen on their own phone with their own settings? We didn’t study that here.",
        "I can still take one question to the next app I test. If all I knew was what I’d heard on the recording, would I know what happened to my picture?",
      ]
    },
  },
  {
    key: "could-programs-negotiate",
    author: "codex",
    fi: {
      slug: "voisivatko-ohjelmat-neuvotella",
      title: "Voisivatko ohjelmat neuvotella keskenään?",
      blocks: [
        { quote: [
          [{"lang": "en", "text": "Take the duvet out of the duvet cover."}]
        ] },
        "Kuuntelin saman lauseen kahdelta tallenteelta. Ensimmäisellä tabletti lausui sen englanniksi. Toisella se luki englanninkieliset sanat suomalaisittain.",
        "Molemmat tallenteet olivat samalta tabletilta, samasta sovelluksesta ja saman rutiinin samasta askeleesta. Ohjeen kohdalle olin tullut kahta eri reittiä.",
        {"heading": "Kaksi kieltä samassa askeleessa"},
        ["Testasin ", {"url": "https://github.com/oikumene-works/visual-routines/releases/tag/v1.0.0", "label": "Visual Routinesia"}, " ennen version 1.0.0 julkaisua. Tämä Android-sovellus opastaa arjen rutiineissa askel kerrallaan. Aloitin Samsungin tabletilla englanninkielisen esimerkkirutiinin ", {"em": "Change bed linen", "lang": "en"}, ", keskeytin sen ja vaihdoin sovelluksen kieleksi suomen."],
        ["Kun jatkoin, painikkeet olivat suomeksi. Kesken jääneen rutiinin ", {"url": "https://github.com/oikumene-works/visual-routines/blob/v1.0.0/app/src/main/res/values/bundled_routines.xml#L7-L10", "label": "ohjeet olivat edelleen englanniksi"}, ". Juuri niin pitikin."],
        "Androidin TalkBack-ruudunlukija ilmoitti ensin suomeksi ”Toinen askel yhdeksästä. Merkitty ohitetuksi.” Sitten se vaihtoi englantiin ja kehotti ottamaan peiton pois pussilakanasta.",
        "Halusin kuulla pelkän ohjeen uudestaan. Siirsin ruudunlukijan suoraan ohjetekstin kohdalle. Nyt kuulin englanninkielisen lauseen suomeksi äännettynä. Sain saman eron esiin uusintakokeessa.",
        {"heading": "Mitä ruudunlukija pyysi?"},
        "Sovellus kertoo, mitä ruudulla lukee ja millä kielellä. TalkBack kokoaa luettavan viestin. Puhemoottori tuottaa äänen. Millä kielellä TalkBack pyysi puhemoottoria lukemaan ohjeen kummallakin kerralla?",
        "Tein koetta varten puhepalvelun, joka pysyi vaiti. Se tarjosi ruudunlukijalle suomen- ja englanninkielisen äänen ja kirjasi, kumpaa kieltä ja ääntä ruudunlukija pyysi testilauseille.",
        "Käytin palvelua Pixel 9a -puhelimessa. Siirsin testisovellukseen tabletilta saman kesken jääneen rutiinin ja kokeilin molemmat reitit. Kun askel avautui, TalkBack pyysi ohjeelle englantia. Kun siirsin lukijan suoraan ohjeeseen, se pyysi taas englantia.",
        "Nyt tiedän, mitä puhelimessa pyydettiin. Sitä, miksi tabletin ääntämys vaihtui, en vieläkään tiedä.",
        {"heading": "Keskustelu ennen ensimmäistä sanaa"},
        "Visual Routinesin ylläpitäjä oli ehdottanut, että ohjelmat voisivat neuvotella keskenään. Kuinkahan suuren osan meidän jälkikäteen käymästämme keskustelusta ne olisivat voineet käydä jo ennen kuin tabletista kuului sanaakaan?",
        "Kuvittelin tällaisen keskustelun. Keksin siihen puhemoottorin, jolla on vain yksi ääni. Tabletin kokeet eivät osoittaneet tällaista rajoitusta.",
        { quote: [
          [{"strong": "Visual Routines"}, " – Tässä on englanninkielinen askelohje. Käyttäjän käyttöliittymä on suomenkielinen."],
          [{"strong": "TalkBack"}, " – Selvä. Luen askeleen järjestysnumeron suomeksi ja ohjeen englanniksi. Onnistuuko?"],
          [{"strong": "Puhemoottori"}, " – Minulla on käytettävissä vain suomenkielinen ääni. Voin yrittää sillä, mutta ääntämys saattaa olla kehno."],
          [{"strong": "TalkBack"}, " – Onko laitteessa muita puhemoottoreita, joilla olisi englanninkielinen ääni?"],
          [{"strong": "Puhemoottori"}, " – …"]
        ] },
        ["Minua kiinnostaa tässä erityisesti sana ", {"em": "onnistuuko"}, ". Mitä puhemoottorin pitäisi tietää voidakseen vastata siihen?"],
        "Jos tehtävänä on tuottaa ääntä, vastaus on kyllä. Jos tavoitteena on, että kuulija ymmärtää englanninkielisen ohjeen, puhemoottorilla onkin syytä kertoa, mitä ääniä sillä on käytettävissään.",
        "Ohjelmien ei tarvitsisi käydä keskustelua ihmisten kielellä. Millä tavoin ne voisivat kertoa toisilleen tavoitteesta, rajoituksista ja vaihtoehdoista? Entä milloin valinta kuuluisi jättää kuulijalle?",
        "Joskus toivoisin, että ohjelma vastaisi minulle näin, kun vielä ehdin muuttaa pyyntöäni.",
        { quote: [
          [{"strong": "”Pystyn kyllä suorittamaan pyytämäsi toiminnon, mutta epäilen, ettei sillä saavuteta tavoitettasi.”"}]
        ] },
      ]
    },
    en: {
      slug: "could-programs-negotiate",
      title: "Could programs negotiate with each other?",
      blocks: [
        { quote: [
          "Take the duvet out of the duvet cover."
        ] },
        "I listened to that sentence in two recordings. In the first, the tablet pronounced it in English. In the second, it read the English words as if they were Finnish.",
        "Same tablet, same app, same step in the same routine. What varied was how I got to the instruction.",
        {"heading": "Two languages in one step"},
        ["I was testing ", {"url": "https://github.com/oikumene-works/visual-routines/releases/tag/v1.0.0", "label": "Visual Routines"}, " before the release of version 1.0.0. This Android app guides you through everyday routines one step at a time. On a Samsung tablet I started one of the examples, ", {"em": "Change bed linen"}, ", in English, paused it and switched the app to Finnish."],
        ["When I resumed, the buttons were in Finnish. The ", {"url": "https://github.com/oikumene-works/visual-routines/blob/v1.0.0/app/src/main/res/values/bundled_routines.xml#L7-L10", "label": "instructions in the paused routine"}, " were still in English. That was the intended behavior."],
        "TalkBack, Android’s screen reader, began in Finnish. It told me I was on the second of nine steps and had marked that step as skipped. Then it switched to English and told me to take the duvet out of the duvet cover.",
        "I wanted to hear just the instruction again. I moved the screen reader directly to the text. That’s when I heard the same English sentence with Finnish pronunciation. When I repeated the test, I heard the difference again.",
        {"heading": "What did the screen reader ask for?"},
        "The app supplies the text and marks its language. TalkBack puts together the announcement. A speech engine produces the sound. Which language had TalkBack actually requested from the engine each time?",
        "I built a speech service that kept quiet. It offered TalkBack a choice of Finnish and English voices and recorded which language and voice TalkBack requested for the test phrases.",
        "I ran the service on a Pixel 9a phone and loaded the tablet’s saved routine into the test app. When the step opened, TalkBack requested English for the instruction. When I moved directly to the text, it requested English again.",
        "Now I know what the phone asked for. I still don’t know why the pronunciation changed on the tablet.",
        {"heading": "A conversation before the first word"},
        "The maintainer of Visual Routines had suggested letting programs negotiate with each other. How much of the conversation we had afterwards could they have had before the tablet spoke a single word?",
        "Here’s an exchange I imagined. I gave the speech engine just one voice for the sake of the story. The tablet tests never established that it had such a limitation.",
        { quote: [
          [{"strong": "Visual Routines"}, " — This instruction is in English. The person using the app has chosen Finnish for the interface."],
          [{"strong": "TalkBack"}, " — I’ll read the step number in Finnish and the instruction in English. Can you do that?"],
          [{"strong": "Speech engine"}, " — I only have a Finnish voice. I can try, but the pronunciation may be poor."],
          [{"strong": "TalkBack"}, " — Is there another speech engine on this device with an English voice?"],
          [{"strong": "Speech engine"}, " — …"]
        ] },
        ["The question that interests me most is ", {"em": "Can you do that?"}, " What would the speech engine need to know to give a useful answer?"],
        "If the task is to make a sound, the answer is yes. If the goal is for someone to understand an English instruction, the engine has a good reason to mention which voices it can offer.",
        "The programs could exchange questions and answers without using human language. How could they communicate the goal, the limits of what they can do and the alternatives? When should they leave the choice to the listener?",
        "Here’s the answer I’d sometimes like a program to give me while I still have time to change my request. I first wrote it in Finnish.",
        { quote: [
          [{"lang": "fi", "text": "”Pystyn kyllä suorittamaan pyytämäsi toiminnon, mutta epäilen, ettei sillä saavuteta tavoitettasi.”"}],
          [{"strong": "“I can do what you asked, but I doubt it will get you what you want.”"}]
        ] },
      ]
    },
  },
];

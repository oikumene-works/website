// Stable entry IDs, area placement and optional localized metadata/action lists.
import { perspectives } from './perspectives.mjs';
import { builders } from './prompt-builder.mjs';
import { passagePages } from './passage-text.js';
import { translationPages } from './translation-text.js';
import { whatIf } from './what-if-text.js';

const androidGuides = 'https://github.com/oikumene-works/android-test-helpers/blob/main/docs/';

export const projects = [
  {
    "id": "deep-research-guide",
    "fi": {
      "name": builders.fi.heading,
      "description": "Muodosta tekoälylle ohje sinua kiinnostavan aiheen tai kysymyksen tutkimiseen.",
      "detail": [
        "Voit aloittaa pelkästä aiheesta. Jos aihe on laaja, voit pyytää tekoälyä ehdottamaan erilaisia rajauksia ja odottamaan valintaasi ennen tutkimuksen aloittamista.",
        "Näet heti, miten valintasi muuttavat ohjetta. Voit kopioida sen tai tallentaa sen tekstitiedostona ja muokata sitä vapaasti ennen kuin käytät sitä valitsemassasi tekoälypalvelussa."
      ]
    },
    "en": {
      "name": builders.en.heading,
      "description": "Create a prompt for an AI to explore a topic or question that interests you.",
      "detail": [
        "You can start with just a topic. If it is broad, you can ask the AI to suggest different ways to narrow it down and wait for you to choose before starting the research.",
        "You can see how each choice changes the prompt. Copy it or save it as a text file and feel free to edit it before using it with an AI service of your choice."
      ]
    },
    "actions": [{
      "fi": {"label": builders.fi.action, "href": builders.fi.path},
      "en": {"label": builders.en.action, "href": builders.en.path}
    }],
    "area": "reflection"
  },
  {
    "id": "christian-belief-explorer",
    "fi": {
      "name": "Tutki kristillisiä näkemyksiä",
      "description": "Joidenkin kristillisen uskon yksittäisiin kysymyksiin liittyvien näkemysten vertailuun ja itsenäiseen tutkimiseen.",
      "detail": [
        "Kysymyksiin ja lähteisiin perustuva kokeellinen hanke. Ensimmäinen pilotti käsittelee Raamattua ja sen tulkinnan auktoriteettia."
      ],
      "metadata": [
        {
          "label": "Kehitysvaihe",
          "value": "Kehitteillä",
          "showOnHome": true
        },
        {
          "label": "Käyttöoikeudet",
          "value": "CC0 1.0 (projektin alkuperäinen aineisto)",
          "href": "https://github.com/oikumene-works/christian-belief-explorer/blob/main/LICENSE"
        }
      ]
    },
    "en": {
      "name": "Explore Christian Perspectives",
      "description": "For comparing and independently exploring some perspectives on specific questions of Christian faith.",
      "detail": [
        "An experimental project based on questions and sources. The first pilot explores the Bible and interpretive authority."
      ],
      "metadata": [
        {
          "label": "Development stage",
          "value": "In development",
          "showOnHome": true
        },
        {
          "label": "License",
          "value": "CC0 1.0 (original project material)",
          "href": "https://github.com/oikumene-works/christian-belief-explorer/blob/main/LICENSE"
        }
      ]
    },
    "actions": [{
      "fi": {"label": perspectives.fi.action, "href": perspectives.fi.path},
      "en": {"label": perspectives.en.action, "href": perspectives.en.path}
    }, {
      "fi": {"label": whatIf.fi.topic, "href": whatIf.fi.path},
      "en": {"label": whatIf.en.topic, "href": whatIf.en.path}
    }, passagePages],
    "detailActions": [translationPages],
    "area": "reflection"
  },
  {
    "id": "ewoc",
    "area": "software",
    "fi": {
      "name": "Ewoc",
      "description": "Maksuton Android-sovellus ohjattuihin sisäpyöräilyharjoituksiin.",
      "detail": [
        "Voit harjoitella Ewocin avulla kuntopyörällä tai omalla polkupyörälläsi, joka on kiinnitetty harjoitusvastukseen. Kuntopyörän tai harjoitusvastuksen on tuettava Bluetoothin FTMS-standardia.",
        "Voit käyttää valmiita harjoituksia tai suunnitella omia Android-sovelluksessa tai erillisellä tietokoneohjelmalla. Harjoitustiedostot tallennetaan paikallisesti."
      ]
    },
    "en": {
      "name": "Ewoc",
      "description": "A free Android app for structured indoor cycling workouts.",
      "detail": [
        "You can use Ewoc with an exercise bike or with your own bicycle mounted on an indoor trainer. The exercise bike or trainer must support Bluetooth FTMS.",
        "You can use existing workouts or create your own in the Android app or with the separate desktop editor. Workout files are stored locally."
      ]
    },
    "actions": [
      {
        "fi": {
          "href": "https://f-droid.org/packages/io.github.ewoc2026.ewoc/",
          "label": "Avaa F-Droidissa"
        },
        "en": {
          "href": "https://f-droid.org/packages/io.github.ewoc2026.ewoc/",
          "label": "Open in F-Droid"
        }
      },
      {
        "fi": {
          "href": "https://github.com/Ewoc2026/ewoc",
          "label": "Lähdekoodi GitHubissa"
        },
        "en": {
          "href": "https://github.com/Ewoc2026/ewoc",
          "label": "Source code on GitHub"
        }
      }
    ]
  },
  {
    "id": "visual-routines",
    "area": "software",
    "fi": {
      "name": "Visual Routines",
      "description": "Maksuton avoimen lähdekoodin Android-sovellus, joka opastaa arjen rutiineissa askel kerrallaan.",
      "detail": [
        "Voit luoda omia rutiineja ja liittää haluamiisi askeliin kuvan. Sovellus näyttää yhden askeleen kerrallaan. Jos tekeminen keskeytyy, voit jatkaa siitä, mihin jäit.",
        "Rutiinisi tallentuvat omalle laitteellesi. Sovellus toimii ilman käyttäjätiliä ja verkkoyhteyttä."
      ]
    },
    "en": {
      "name": "Visual Routines",
      "description": "A free, open-source Android app that guides you through everyday routines one step at a time.",
      "detail": [
        "You can create your own routines and add a picture to any step. The app shows one step at a time. If you’re interrupted, you can pick up where you left off.",
        "Your routines are stored on your device. The app works offline and requires no account."
      ]
    },
    "actions": [
      {
        "fi": {
          "href": "https://f-droid.org/packages/io.github.ewoc2026.visualroutines/",
          "label": "Avaa F-Droidissa"
        },
        "en": {
          "href": "https://f-droid.org/packages/io.github.ewoc2026.visualroutines/",
          "label": "Open in F-Droid"
        }
      },
      {
        "fi": {
          "href": "https://github.com/oikumene-works/visual-routines",
          "label": "Lähdekoodi GitHubissa"
        },
        "en": {
          "href": "https://github.com/oikumene-works/visual-routines",
          "label": "Source code on GitHub"
        }
      }
    ]
  },
  {
    "id": "android-test-helpers",
    "area": "tools",
    "fi": {
      "name": "Android Test Helpers",
      "description": "Komentorivityökaluja Android-sovellusten testaajille. Niillä voit dokumentoida käyttöliittymän ongelmia, tarkistaa verkkoliikenteen tallenteita ja tallentaa esteettömyysääniä.",
      "detail": [
        "Oletetaan, että sovelluksen painike katoaa näkyvistä, kun suurennat tekstiä. Ensimmäisellä työkalulla voit tallentaa yhdellä komennolla kuvakaappauksen, käyttöliittymän rakenteen ja laitteen tekstikokoasetuksen.",
        "Entä jos sovellus sai palvelimelta vastauksen, mutta verkkoliikenteen tallenne on tyhjä? Toisella työkalulla voit verrata tallennetta sovelluksen ja palvelimen tietoihin samasta HTTP-yhteydestä.",
        "Lukeeko TalkBack uuden näkymän otsikon kahdesti? Kokeellisella työkalulla voit tallentaa lyhyen ääninäytteen ja kuunnella sen jälkikäteen. Mukaan voi tulla muitakin esteettömyysääniä, eikä puhe välttämättä kuulu kuulokkeista tallennuksen aikana.",
        "Tallennuksen rajaaminen esteettömyysääniin ei kuulu scrcpyn vakiotoimintoihin. Tarvitset Oikumenen kokeellisesta scrcpy-haarasta erikseen käännetyn palvelimen.",
        "Codex toteutti tallennustyökalun ja testasi julkaistun komennon Samsung Galaxy A36 -puhelimella."
      ],
      "sections": [
        {
          "heading": "Käyttöohjeet (englanniksi)",
          "paragraphs": [],
          "links": [
            {"label": "Käyttöliittymän tilan tallentaminen", "url": androidGuides + "capture.md"},
            {"label": "Verkkoliikenteen tallenteen tarkistaminen", "url": androidGuides + "network-coverage.md"},
            {"label": "Esteettömyysäänien tallentaminen", "url": androidGuides + "accessibility-audio.md"}
          ]
        }
      ]
    },
    "en": {
      "name": "Android Test Helpers",
      "description": "Command-line tools for Android app testers. You can document user interface issues, check network traffic recordings and record accessibility audio.",
      "detail": [
        "Suppose a button disappears when you increase the text size. With the first tool, you can save a screenshot, the UI hierarchy and the device’s font scale with a single command.",
        "What if the app received a response from the server, but the network recording is empty? The second tool lets you compare the recording with information from both the app and the server about the same HTTP connection.",
        "Does TalkBack read the heading twice when a new screen opens? An experimental tool lets you record a short clip and listen to it afterwards. The clip may include other accessibility sounds. You may not hear speech through your headphones while recording.",
        "Standard scrcpy cannot limit recording to accessibility audio. The tool requires a separate server build from Oikumene’s experimental scrcpy branch.",
        "Codex implemented the recording tool and tested the published command on a Samsung Galaxy A36."
      ],
      "sections": [
        {
          "heading": "User guides",
          "paragraphs": [],
          "links": [
            {"label": "Capturing the UI state", "url": androidGuides + "capture.md"},
            {"label": "Checking a network traffic recording", "url": androidGuides + "network-coverage.md"},
            {"label": "Recording accessibility audio", "url": androidGuides + "accessibility-audio.md"}
          ]
        }
      ]
    },
    "actions": [
      {
        "fi": {
          "href": "https://github.com/oikumene-works/android-test-helpers",
          "label": "Avaa aineisto GitHubissa"
        },
        "en": {
          "href": "https://github.com/oikumene-works/android-test-helpers",
          "label": "Open the material on GitHub"
        }
      }
    ]
  },
  {
    "id": "tasi",
    "fi": {
      "name": "TASI",
      "description": "Työkaluja ja ohjeita TASI-mittalaitteiden liittämiseen tietokoneeseen. Projekti keskittyy tällä hetkellä nelikanavaiseen TA612C-lämpömittariin.",
      "detail": [
        "Linuxissa testatulla Python-skriptillä voit tallentaa kaikkien neljän kanavan lämpötilat mittauksen aikana CSV-tiedostoon tai siirtää mittarin muistiin tallennetut tulokset tietokoneelle.",
        "Aineisto sisältää myös tutkimustuloksia mittarin käyttämästä tiedonsiirtoprotokollasta.",
        "DataExplorerin versio 4.0.8 sisältää TA612C-liitännäisen."
      ]
    },
    "en": {
      "name": "TASI",
      "description": "Tools and guides for connecting TASI measurement devices to a computer. The project currently focuses on the TA612C four-channel thermometer.",
      "detail": [
        "With the Python script, tested on Linux, you can log temperatures from all four channels to a CSV file during measurement or download readings stored in the thermometer’s memory.",
        "The material also includes research findings on the thermometer’s communication protocol.",
        "DataExplorer 4.0.8 includes the TA612C plugin."
      ]
    },
    "actions": [
      {
        "fi": {
          "href": "https://www.nongnu.org/dataexplorer/download.html",
          "label": "Lataa DataExplorer"
        },
        "en": {
          "href": "https://www.nongnu.org/dataexplorer/download.html",
          "label": "Download DataExplorer"
        }
      },
      {
        "fi": {
          "href": "https://github.com/oikumene-works/tasi",
          "label": "Avaa aineisto GitHubissa"
        },
        "en": {
          "href": "https://github.com/oikumene-works/tasi",
          "label": "Open the material on GitHub"
        }
      }
    ],
    "area": "tools"
  },
  {
    "id": "app-testing-notes",
    "fi": {
      "name": "App Testing Notes",
      "description": "Ohjeita ja käytännön esimerkkejä Android-sovellusten testaamiseen yhdessä tekoälyavustajan kanssa.",
      "detail": [
        "Valitset sovelluksen ja kerrot, mitä haluat selvittää. Tekoälyavustaja ehdottaa testiä ja hoitaa sovitut tekniset työvaiheet. Osallistut itse silloin, kun tarvitaan omia havaintojasi tai toimiasi.",
        "Eräässä esimerkkitestissä varmuuskopiosta löytyivät kaikki viisi testiä varten luotua yhteystietoa. Kahdesta puuttui kuitenkin osa osoitteesta.",
        "Esimerkit perustuvat Codexin kanssa Linuxissa tehtyihin testeihin. Aloituspakettia ei ole vielä kokeiltu uusien käyttäjien kanssa eikä sen toimivuutta ole varmennettu muilla tekoälyavustajilla tai käyttöjärjestelmillä."
      ],
      "metadata": [
        {
          "label": "Käyttöoikeudet",
          "value": "CC BY 4.0 (alkuperäinen dokumentaatio ja tekstipohjat)",
          "href": "https://github.com/oikumene-works/app-testing-notes/blob/main/LICENSE"
        }
      ]
    },
    "en": {
      "name": "App Testing Notes",
      "description": "Guides and practical examples of testing Android apps together with an AI assistant.",
      "detail": [
        "You choose an app and explain what you want to find out. The AI assistant proposes a test and handles the agreed technical work. You take part when your own observations or actions are needed.",
        "In one example, a backup contained all five contacts created for the test. Parts of two addresses were missing, however.",
        "The examples come from tests conducted with Codex on Linux. The starter kit has not yet been tried by newcomers or validated with other AI assistants or operating systems."
      ],
      "metadata": [
        {
          "label": "License",
          "value": "CC BY 4.0 (original documentation and text templates)",
          "href": "https://github.com/oikumene-works/app-testing-notes/blob/main/LICENSE"
        }
      ]
    },
    "actions": [
      {
        "fi": {
          "href": "https://github.com/oikumene-works/app-testing-notes/blob/main/starter/README.md",
          "label": "Lue aloitusohje"
        },
        "en": {
          "href": "https://github.com/oikumene-works/app-testing-notes/blob/main/starter/README.md",
          "label": "Read the starter guide"
        }
      },
      {
        "fi": {
          "href": "https://github.com/oikumene-works/app-testing-notes",
          "label": "Avaa aineisto GitHubissa"
        },
        "en": {
          "href": "https://github.com/oikumene-works/app-testing-notes",
          "label": "Open the material on GitHub"
        }
      }
    ],
    "area": "tools"
  },
  {
    "id": "flip-the-phone",
    "area": "tools",
    "fi": {
      "name": "Flip the Phone",
      "description": "Ratkaisu kehitettiin henkilölle, jolle kosketusnäytön käyttö oli hankalaa. ChatGPT-puhekeskustelu alkaa, kun puhelin käännetään näyttö ylöspäin, ja päättyy, kun se käännetään näyttö alaspäin.",
      "detail": [
        "Kokeellinen ratkaisu toimii Android-puhelimella, kun näyttö on päällä ja lukitus avattu. Keskustelun päättäminen puhelinta kääntämällä edellyttää, että ChatGPT:n taustakeskustelut on poistettu käytöstä.",
        "Asennus ja ylläpito voivat vaatia avustajan."
      ]
    },
    "en": {
      "name": "Flip the Phone",
      "description": "This setup was developed for someone who found touchscreens difficult to use. Turning the phone face up starts a ChatGPT voice conversation. Turning it face down ends it.",
      "detail": [
        "This experimental setup works on an Android phone with the screen on and the phone unlocked. For the face-down gesture to end the conversation, Background Conversations must be turned off in ChatGPT.",
        "Installation and maintenance may require assistance."
      ]
    },
    "actions": [
      {
        "fi": {
          "href": "https://github.com/oikumene-works/android-flip-voice",
          "label": "Avaa aineisto GitHubissa"
        },
        "en": {
          "href": "https://github.com/oikumene-works/android-flip-voice",
          "label": "Open the material on GitHub"
        }
      }
    ]
  }
];

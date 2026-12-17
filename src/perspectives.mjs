// Website preview of two independent Christian Belief Explorer exercises.
// Adapted from the CBE prototypes at 831901e3c04d8a8d8ccda10fdc6787253fbb43d6.
// Source texts are linked. The short descriptions and comparisons are editorial.
import { researchPrompts } from './research-prompts.mjs';

const topics = ['conscience', 'agreement'];
const sources = {
  faith: 'https://www.newadvent.org/summa/3005.htm#article3',
  councils: 'https://www.biblestudytools.com/history/calvin-institutes-christianity/book4/chapter-9.html',
  worms: 'https://germanhistorydocs.org/en/from-the-reformations-to-the-thirty-years-war-1500-1648/ghdi:document-4371#section-1-1',
  erasmus: 'https://www.joelkell.com/resources/other/luther-bondage-of-the-will/section-5-1/#main-content',
  agreement: 'https://www.newadvent.org/fathers/3506.htm',
  doctors: 'https://www.newadvent.org/summa/1001.htm#article8'
};

const openFi = {
  unsettled: 'En ole muodostanut kantaani.',
  missing: 'Minulla on kanta, mutta sitä ei löydy vaihtoehdoista.'
};
const openEn = {
  unsettled: 'I haven’t formed a view on this.',
  missing: 'I have a view, but none of these options fits it.'
};

export const perspectives = {
  fi: {
    topics,
    path: '/fi/nakemyksia/',
    heading: 'Tutki kristillisiä näkemyksiä',
    action: 'Kokeile kahta kysymystä',
    intro: 'Valitse kysymys. Kun vastaat siihen, voit verrata näkemystäsi kolmen kristillisen ajattelijan teksteihin.',
    all: 'Kaikki kysymykset',
    previous: 'Edellinen kysymys',
    next: 'Seuraava kysymys',
    research: researchPrompts.fi,
    privacy: 'Sivusto ei tallenna eikä lähetä valintojasi.',
    change: 'Vaihda vastausta',
    follow: 'Jatkokysymys',
    compare: 'Kolme näkökulmaa',
    editorial: 'Oikumene on laatinut tiivistelmät ja vertailut etukäteen tekoälyn avulla. Lähdetekstit ovat englanniksi. Voit käyttää niiden lukemiseen selaimesi käännöstoimintoa.',
    contact: 'Anna palautetta kysymyksistä',
    feedback: 'Omaa vastaustasi ei tarvitse kertoa.',
    conscience: {
      slug: 'omatunto',
      title: 'Voiko kirkon opetus sitoa omaatuntoa?',
      situation: 'Olet tutkinut erästä raamatunkohtaa huolellisesti ja olet edelleen sitä mieltä, että kirkkosi tulkitsee sen väärin.',
      prompt: 'Voiko joskus olla niin, että Jumala odottaa sinun hyväksyvän kirkkosi tulkinnan oikeaksi sillä perusteella, että kirkon tehtävänä on opettaa jäseniään?',
      note: 'Kyse on siitä, mitä itse pidät totena. Pelkkä kirkon ohjeen noudattaminen on eri asia.',
      answers: {yes: 'Kyllä', no: 'Ei', unsettled: openFi.unsettled},
      readings: {
        yes: 'Pidät sitä ainakin joskus mahdollisena. Vastauksesi jättää avoimeksi, missä tilanteissa näin voisi olla.',
        no: 'Kirkon opetustehtävä ei mielestäsi yksin velvoita sinua pitämään oikeana tulkintaa, jota pidät vääränä. Kirkon opetuksella voi silti olla sinulle paljonkin painoa.',
        unsettled: 'Voit tutustua näihin teksteihin ottamatta itse kantaa.'
      },
      voices: [
        {
          name: 'Tuomas Akvinolainen', period: '1200-luku',
          text: 'Tuomaan mukaan uskova pitää kirkon opetusta uskonasioissa erehtymättömänä ohjeena. Hän ei valitse oman harkintansa mukaan, mitkä uskonkohdat hyväksyy.',
          yes: 'Yhtymäkohta on velvollisuus hyväksyä kirkon opetus. Tuomas puhuu nimenomaan uskonkohdista.',
          no: 'Tässä on mahdollinen ero. Tuomas antaa kirkon opetukselle uskonkohdissa ratkaisevan aseman.',
          limit: 'Teksti käsittelee uskonkohtia. Siitä ei käy ilmi, mitkä yksittäiset raamatuntulkinnat kuuluvat niihin.',
          source: 'Summa theologiae II–II, kysymys 5, artikla 3', href: sources.faith
        },
        {
          name: 'Jean Calvin', period: '1500-luku',
          text: 'Calvin antaa kirkolliskokouksen päätökselle painoa jo ennen asian tutkimista. Hän haluaa selvittää päätöksen taustan ja koetella sen sisältöä Raamatun valossa.',
          yes: 'Päätöksen paino on Calvinille selvä. Tässä jää avoimeksi, voiko se velvoittaa sinua hyväksymään tulkinnan vastoin omaa käsitystäsi.',
          no: 'Calvinille kirkolliskokouksen päätös ei yksin ratkaise asiaa. Hän ei tässä sano, miten toimia, jos erimielisyys jatkuu.',
          limit: 'Calvin käsittelee päätöksen arviointia. Jäsenen velvollisuus arvioinnin jälkeen jää avoimeksi.',
          source: 'Institutio IV, 9, 8', href: sources.councils
        },
        {
          name: 'Martti Luther', period: '1500-luku',
          text: 'Wormsissa Luther kieltäytyi peruuttamasta kirjoituksiaan, ellei häntä vakuutettaisi Raamatun tai selvien järkisyiden avulla. Hänen omatuntonsa oli sidottu Jumalan sanaan.',
          yes: 'Luther kieltäytyi tässä tilanteessa. Vastauksesi sallii sen, että jossakin toisessa tilanteessa velvollisuus olisi toinen.',
          no: 'Tässä tapauksessa suunta on sama. Paavien ja kirkolliskokousten arvovalta ei yksin riittänyt Lutherille.',
          limit: 'Luther perustelee omaa ratkaisuaan yhdessä kiistassa. Muiden tilanteiden arviointi jää avoimeksi.',
          source: 'Luther Wormsin valtiopäivillä 1521, osa A', href: sources.worms
        }
      ]
    },
    agreement: {
      slug: 'vakiintunut-tulkinta',
      researchOptions: [{
        label: 'Tutki myös yksimielisyyden syntytavan merkitystä.',
        why: 'Samaan tulkintaan voidaan päätyä toisistaan riippumatta. Tulkinta voi myös välittyä opettajalta toiselle sukupolvien ajan.',
        text: `Vertaile kahta muuten samanlaista tilannetta. Ensimmäisessä opettajat ovat päätyneet samaan tulkintaan toisistaan riippumatta. Toisessa myöhemmät opettajat ovat omaksuneet aikaisempien opettajien tulkinnan.

Selvitä, vaikuttaako tämä ero eri näkemysten mukaan yksimielisyyden itsenäiseen painoarvoon ja millä perusteilla.`
      }],
      title: 'Kuinka paljon vakiintunut tulkinta painaa?',
      situation: 'Eräälle raamatunkohdalle on useita uskottavia tulkintoja. Monet kristityt opettajat ovat sukupolvesta toiseen kannattaneet yhtä niistä.',
      prompt: 'Jos jätämme hetkeksi sivuun heidän esittämänsä perustelut, kuinka paljon painoarvoa heidän pitkäaikaisella yksimielisyydellään itsessään pitäisi olla?',
      note: 'Oletetaan, ettei mitään näistä tulkinnoista ole julistettu erehtymättömäksi.',
      answers: {
        decisive: 'Se ratkaisee asian.',
        preference: 'Se antaa kyseiselle tulkinnalle etusijan, mutta painavammat perusteet voivat muuttaa asian.',
        none: 'Sillä ei ole itsenäistä painoarvoa.',
        ...openFi
      },
      followUp: {
        when: 'preference',
        prompt: 'Voisiko oma huolellinen Raamatun tutkimisesi joskus yksinään riittää tämän etusijan kumoamiseen, vaikka muut eivät yhtyisi tulkintaasi?',
        answers: {yes: 'Kyllä', no: 'Ei', ...openFi},
        readings: {
          yes: 'Oma tutkimisesi voisi mielestäsi joskus riittää, vaikka jäisit kantasi kanssa yksin.',
          no: 'Etusijan voi mielestäsi kumota, mutta oma tutkimisesi ei yksin riitä. Se, mitä muuta tarvittaisiin, jää avoimeksi.',
          unsettled: 'Annat vakiintuneelle tulkinnalle etusijan. Et vielä ole muodostanut kantaa siihen, voisiko oma tutkimisesi yksin riittää sen kumoamiseen.',
          missing: 'Annat vakiintuneelle tulkinnalle etusijan. Jatkokysymyksen vaihtoehdot eivät kuvaa kantaasi, joten vertailu koskee vain ensimmäistä vastaustasi.'
        }
      },
      readings: {
        decisive: 'Näiden opettajien pitkäaikainen yksimielisyys riittää sinulle ratkaisemaan, mikä tulkinta tässä tapauksessa pitäisi hyväksyä.',
        none: 'Opettajien esittämät perustelut voivat vakuuttaa sinut. Heidän yksimielisyytensä ei itsessään tuo niihin lisää painoa.',
        unsettled: 'Voit tutustua näihin teksteihin ottamatta itse kantaa.',
        missing: 'Vaihtoehdoista ei löytynyt kantaasi. Voit vertailla tekstejä itse.'
      },
      voices: [
        {
          name: 'Vincentius Lerinensis', period: '400-luku',
          text: 'Vincentius etsii uskonasioissa sitä, mihin on uskottu kaikkialla ja aina. Hän kysyy, olivatko kaikki tai lähes kaikki entisajan papit ja opettajat asiasta yhtä mieltä.',
          decisive: 'Yksimielisyys voi ratkaista asian teille molemmille. Vincentius edellyttää laajempaa yksimielisyyttä kuin kysymyksessä kuvataan.',
          preference: 'Sinäkin annat yksimielisyydelle painoa. Vincentius pitää sitä sitovana, kun hänen tiukemmat ehtonsa täyttyvät.',
          none: 'Vincentius antaa yksimielisyydelle itsenäistä painoa. Hänen ehtonsa ovat kuitenkin tiukemmat kuin tässä esimerkissä.',
          limit: 'Monet opettajat useassa sukupolvessa eivät vielä merkitse samaa kuin kaikki tai lähes kaikki.',
          source: 'Commonitorium, luvut 2–3, kohdat 6–8', href: sources.agreement
        },
        {
          name: 'Tuomas Akvinolainen', period: '1200-luku',
          text: 'Tuomaan mukaan kirkon opettajien arvovaltaan voi vedota teologisessa perustelussa. Se voi tehdä väitteen uskottavaksi, mutta ei todista sitä aukottomasti.',
          decisive: 'Opettajien arvovalta ei yksin ratkaise asiaa Tuomaalle. Tässä kohdassa hän ei erikseen punnitse monen sukupolven yksimielisyyttä.',
          preference: 'Tuomaallakin opettajien sanalla on painoa, joka ei yksin ratkaise asiaa. Hän ei tässä punnitse erikseen heidän yksimielisyyttään.',
          none: 'Tuomaalle opettajien arvovalta on jo itsessään peruste. Avoimeksi jää, mitä yksimielisyys siihen lisäisi.',
          limit: 'Tuomas puhuu opettajien arvovallasta yleisesti. Hän ei käsittele tässä erikseen heidän yksimielisyyttään.',
          source: 'Summa theologiae I, kysymys 1, artikla 8, vastaus toiseen vastaväitteeseen', href: sources.doctors
        },
        {
          name: 'Martti Luther', period: '1500-luku',
          text: 'Erasmus vetosi monien sukupolvien arvostamiin oppineisiin. Luther kertoi heidän arvovaltansa vaikuttaneen häneen vahvasti yli kymmenen vuoden ajan. Omatunto ja asian puolesta puhuvat perusteet saivat hänet kuitenkin muuttamaan kantaansa.',
          decisive: 'Lutherille oppineiden arvovalta ei lopulta ratkaissut asiaa. Hän kuvaa omaa ratkaisuaan kiistassa tahdonvapaudesta.',
          preference: 'Lutherin kertomuksessa aiempi kanta väistyi painavampien syiden tieltä. Hän kuvaa omaa kokemustaan kiistassa tahdonvapaudesta.',
          follow: {
            yes: 'Luther päätyi eri kannalle kuin monet oppineet. Hän ei tässä sano, että pelkkä oma raamatuntutkimus olisi riittänyt.',
            no: 'Luther mainitsee useita syitä kantansa muuttumiseen. Hän ei kerro, olisiko oma raamatuntutkimus voinut joskus yksin riittää.'
          },
          none: 'Luther kuvaa, kuinka paljon oppineiden arvovalta häneen vaikutti. Eri asia on, kuinka paljon sen olisi hänen mielestään pitänyt vaikuttaa.',
          limit: 'Luther kuvaa omaa kokemustaan kiistassa tahdonvapaudesta. Siitä ei suoraan seuraa yleistä tulkintaohjetta.',
          source: 'Sidottu ratkaisuvalta, kohta XXVIII', href: sources.erasmus
        }
      ]
    }
  },
  en: {
    topics,
    path: '/en/perspectives/',
    heading: 'Explore Christian Perspectives',
    action: 'Try two questions',
    intro: 'Choose a question. Once you answer it, you can compare your view with the writings of three Christian thinkers.',
    all: 'All questions',
    previous: 'Previous question',
    next: 'Next question',
    research: researchPrompts.en,
    privacy: 'This site does not save or send your choices.',
    change: 'Change answer',
    follow: 'Follow-up question',
    compare: 'Three perspectives',
    editorial: 'Oikumene used AI to prepare these summaries and comparisons in advance. The links lead to English translations.',
    contact: 'Give feedback on the questions',
    feedback: 'You don’t need to share your answer.',
    conscience: {
      slug: 'conscience',
      title: 'Can church teaching bind the conscience?',
      situation: 'You have studied a Bible passage carefully and still think your church interprets it wrongly.',
      prompt: 'Could God ever expect you to accept your church’s interpretation as correct on the grounds that the church has a responsibility to teach its members?',
      note: 'The question concerns what you personally accept as true. Following your church’s instructions is a separate matter.',
      answers: {yes: 'Yes', no: 'No', unsettled: openEn.unsettled},
      readings: {
        yes: 'You think this could happen in at least one case. Your answer leaves open which circumstances would qualify.',
        no: 'In your view, the church’s teaching role alone cannot oblige you to accept an interpretation you still think is wrong. You may still give church teaching considerable weight.',
        unsettled: 'You can explore these texts while leaving the question open.'
      },
      voices: [
        {
          name: 'Thomas Aquinas', period: '13th century',
          text: 'For Aquinas, a believer accepts the Church’s teaching as an unfailing guide in matters of faith. Believers cannot pick and choose which articles of faith to accept on their own judgment.',
          yes: 'The point of contact is the duty to accept church teaching. Aquinas is speaking specifically about articles of faith.',
          no: 'There may be a difference here. Aquinas gives the Church’s teaching a decisive role in matters of faith.',
          limit: 'The text deals with articles of faith. It leaves open which particular biblical interpretations fall into this category.',
          source: 'Summa theologiae II–II, question 5, article 3', href: sources.faith
        },
        {
          name: 'John Calvin', period: '16th century',
          text: 'Calvin gives a church council’s decision weight even before examining it. He wants to understand the circumstances of the decision and test its substance against Scripture.',
          yes: 'For Calvin, the decision carries weight. Whether it can oblige you to accept an interpretation against your own judgment remains open here.',
          no: 'For Calvin, the council’s decision alone does not settle the matter. He leaves open what to do if the disagreement persists.',
          limit: 'Calvin discusses how to assess a decision. A church member’s duty after that assessment remains open.',
          source: 'Institutes IV.9.8', href: sources.councils
        },
        {
          name: 'Martin Luther', period: '16th century',
          text: 'At Worms, Luther refused to retract his writings unless convinced by Scripture or clear reason. He said his conscience was bound by the word of God.',
          yes: 'Luther refused in this instance. Your answer allows for a different obligation in another situation.',
          no: 'In this case there is a parallel. The authority of popes and councils alone was insufficient for Luther.',
          limit: 'Luther explains his decision in one dispute. How he would assess other situations remains open.',
          source: 'Luther at the Diet of Worms, 1521, part A', href: sources.worms
        }
      ]
    },
    agreement: {
      slug: 'established-interpretation',
      researchOptions: [{
        label: 'Explore whether it matters how the teachers came to agree.',
        why: 'Teachers can arrive at the same interpretation independently. An interpretation can also be passed down from one teacher to another over generations.',
        text: `Compare two situations that are otherwise the same. In the first, the teachers have arrived at the same interpretation independently of one another. In the second, later teachers have adopted the interpretation of earlier teachers.

For each view, examine whether this difference affects the weight the teachers’ agreement carries in its own right. Explain the reasons given in each case.`
      }],
      title: 'How much weight does an established interpretation carry?',
      situation: 'A Bible passage has several plausible interpretations. Many Christian teachers have favoured one of them for generations.',
      prompt: 'Setting aside their reasons for a moment, how much weight should their long-standing agreement carry in its own right?',
      note: 'Assume that none of these interpretations has been declared infallible.',
      answers: {
        decisive: 'It settles the question.',
        preference: 'It gives that interpretation an initial advantage, but stronger reasons can outweigh it.',
        none: 'It carries no weight of its own.',
        ...openEn
      },
      followUp: {
        when: 'preference',
        prompt: 'Could your own careful study of Scripture ever be enough to overturn that preference, even if others did not share your interpretation?',
        answers: {yes: 'Yes', no: 'No', ...openEn},
        readings: {
          yes: 'You think your own study could sometimes be sufficient even if no one else agreed.',
          no: 'You think the preference can be overturned, but your own study alone would be insufficient. What else it would take remains open.',
          unsettled: 'You give the established interpretation an initial advantage. You haven’t formed a view on whether your own study alone could outweigh it.',
          missing: 'You give the established interpretation an initial advantage. The follow-up options did not fit your view, so the comparison concerns only your first answer.'
        }
      },
      readings: {
        decisive: 'For you, the long-standing agreement of these teachers is enough to settle which interpretation to accept in this case.',
        none: 'The teachers’ arguments may convince you. Their agreement adds no weight of its own.',
        unsettled: 'You can explore these texts while leaving the question open.',
        missing: 'None of the choices expressed your view. You can compare the texts for yourself.'
      },
      voices: [
        {
          name: 'Vincent of Lérins', period: '5th century',
          text: 'In matters of faith Vincent looks for what has been believed everywhere and always. He asks whether all or nearly all priests and teachers of antiquity agreed.',
          decisive: 'Agreement can be decisive for both of you. Vincent requires broader agreement than the situation describes.',
          preference: 'You both give agreement weight. Vincent considers it binding when his stricter conditions are met.',
          none: 'Vincent gives agreement weight in its own right. His conditions are more demanding than those in this example.',
          limit: 'Many teachers over several generations need not amount to all or nearly all.',
          source: 'Commonitorium, chapters 2–3, sections 6–8', href: sources.agreement
        },
        {
          name: 'Thomas Aquinas', period: '13th century',
          text: 'For Aquinas, the authority of teachers of the Church can support a theological argument. It can make a claim credible without proving it conclusively.',
          decisive: 'For Aquinas the teachers’ authority alone is insufficient to settle the issue. He does not weigh agreement across generations separately here.',
          preference: 'For Aquinas too, teachers’ views can carry weight without settling the issue. He does not assess their agreement separately here.',
          none: 'Aquinas gives the teachers’ authority weight of its own. What agreement would add remains open.',
          limit: 'Aquinas discusses the authority of teachers in general. He does not address their agreement separately here.',
          source: 'Summa theologiae I, question 1, article 8, reply to objection 2', href: sources.doctors
        },
        {
          name: 'Martin Luther', period: '16th century',
          text: 'Erasmus appealed to scholars held in esteem for generations. Luther replied that their authority had weighed heavily with him for over ten years. His conscience and the evidence eventually led him to change his mind.',
          decisive: 'For Luther, the scholars’ authority did not finally settle the matter. He is describing his decision in a dispute over free will.',
          preference: 'In Luther’s account, stronger reasons displaced an earlier view. He is describing his experience in a dispute over free will.',
          follow: {
            yes: 'Luther came to disagree with many scholars. He does not say here that his own study of Scripture alone would have sufficed.',
            no: 'Luther gives several reasons for his change of mind. He leaves open whether his own study of Scripture could ever have been sufficient on its own.'
          },
          none: 'Luther describes how much the scholars’ authority affected him. How much he thought it ought to have affected him is a separate issue.',
          limit: 'Luther describes his experience in a dispute over free will. That experience alone does not establish a general rule of interpretation.',
          source: 'The Bondage of the Will, section XXVIII', href: sources.erasmus
        }
      ]
    }
  }
};

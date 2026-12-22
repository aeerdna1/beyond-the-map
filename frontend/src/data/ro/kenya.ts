import type { DestinationTranslation } from '../../types';

// Romanian text for src/data/kenya.ts. Only texts that differ from English are listed.
// Places are keyed by slug, activities by rank and gallery captions follow the English order.
export const kenya: DestinationTranslation = {
  tagline: 'Lei la răsărit în Maasai Mara, elefanți sub Kilimanjaro și plaje albe swahili la Oceanul Indian.',
  description:
    'Kenya este țara safariului clasic: savane aurii unde Marea Migrație trece în tropot râul Mara, turme de elefanți sub vârful înzăpezit al Kilimanjaro și lodge-uri unde adormi ascultând leii. După praful safariurilor, coasta Oceanului Indian te așteaptă cu plaje cu palmieri, recife de corali și vechile orașe swahili Mombasa și Lamu.',
  bestTimeToVisit:
    'Sfârșitul lui iunie - octombrie pentru sezonul uscat și Marea Migrație în Maasai Mara (traversările râului de obicei în iulie - septembrie); ianuarie - februarie este tot uscat și excelent pentru safari și pentru coastă; ploile lungi din aprilie - mai aduc perioada cea mai liniștită și mai ieftină',
  places: {
    'maasai-mara': {
      description: 'Cea mai faimoasă rezervație din Kenya: o câmpie nesfârșită presărată cu acacii, feline mari pe aproape fiecare deal și, în sezonul uscat, cel mai mare spectacol al naturii de pe Pământ.',
      funFact: 'Mara este capătul nordic al ecosistemului Serengeti. În fiecare an, aproximativ 1,5 milioane de antilope gnu, împreună cu sute de mii de zebre și gazele, urmează ploile într-o buclă uriașă între Serengeti din Tanzania și Maasai Mara.',
      activities: {
        1: { title: 'Traversările râului în Marea Migrație', description: 'Între iulie și septembrie, așteaptă pe malul râului Mara până când mii de antilope gnu își fac curaj și se aruncă în apă, pe lângă crocodilii care le pândesc.' },
        2: { title: 'Safari în căutarea celor Big Five', description: 'Ture dis-de-dimineață și după-amiaza târziu cu un ghid local, ca să găsești lei, leoparzi, gheparzi, elefanți și bivoli atunci când sunt cei mai activi.' },
        3: { title: 'Zbor cu balonul la răsărit', description: 'Plutește în liniște deasupra savanei în timp ce răsare soarele, privind de sus turmele și bălțile cu hipopotami, apoi aterizează pentru un mic-dejun cu șampanie în mijlocul naturii.' },
        4: { title: 'Vizită într-un sat masai', description: 'Cunoaște o comunitate masai, află cum se construiește o manyatta, privește faimosul dans cu sărituri și ascultă cum se trăiește din creșterea vitelor în jurul rezervației.' },
        5: { title: 'Safari pe jos într-o rezervație privată', description: 'În rezervațiile private din jurul parcului, mergi pe jos cu un ranger masai, învață să citești urmele și descoperă lucrurile mărunte pe care le ratezi din mașină.' },
      },
      gallery: ['Savana din Maasai Mara', 'În safari'],
    },
    amboseli: {
      description: 'O câmpie prăfuită cu mlaștini și pajiști la poalele Kilimanjaro, faimoasă pentru elefanții cu colți mari și priveliștea ca de carte poștală asupra muntelui acoperit de zăpadă.',
      funFact: 'Kilimanjaro, cu cei 5.895 m ai săi cel mai înalt munte din Africa, se află în Tanzania - dar cele mai frumoase priveliști spre el sunt din Amboseli, chiar dincolo de graniță, în Kenya. Elefanții din parc sunt studiați din 1972, unul dintre cele mai lungi proiecte de cercetare a elefanților din lume.',
      activities: {
        1: { title: 'Elefanți cu Kilimanjaro în fundal', description: 'Pornește în zori, când norii se ridică de obicei de pe vârf, ca să vezi familii întregi de elefanți traversând câmpia de sub munte.' },
        2: { title: 'Observation Hill', description: 'Urcă dealul mic din mijlocul parcului pentru o priveliște peste mlaștini, albia secată a lacului și turmele de dedesubt.' },
        3: { title: 'Mlaștinile și viața lor sălbatică', description: 'Mlaștinile hrănite de izvoare rămân verzi tot anul și atrag elefanți care se scaldă în noroi, hipopotami, bivoli și sute de specii de păsări.' },
        4: { title: 'Mirajele de pe lacul Amboseli', description: 'Albia lacului este uscată aproape tot anul, iar în arșița amiezii mirajele tremurătoare fac zebrele și antilopele gnu să pară că merg pe apă.' },
        5: { title: 'Apus cu un pahar în mână', description: 'Încheie ziua cu o băutură într-un punct de belvedere, privind cum muntele se colorează în roz în timp ce animalele se întorc spre mlaștini.' },
      },
      gallery: ['Kilimanjaro văzut din Amboseli', 'Câmpia în zori'],
    },
    nairobi: {
      description: 'Capitala plină de viață a Kenyei și punctul de plecare al celor mai multe safariuri, cu un parc național la marginea orașului, pui de elefant orfani și cea mai bună scenă culinară din Africa de Est.',
      funFact: 'Parcul Național Nairobi începe la doar aproximativ 7 km de centrul orașului, așa că poți privi lei, girafe și rinoceri cu zgârie-norii la orizont - nu există aproape niciun alt loc din lume unde o capitală și leii sălbatici să fie atât de aproape.',
      activities: {
        1: { title: 'Parcul Național Nairobi', description: 'Un safari de dimineață chiar lângă oraș, cu șanse mari să vezi rinoceri negri și albi, lei și girafe, cu orașul în fundal.' },
        2: { title: 'Orfelinatul puilor de elefant', description: 'La Sheldrick Wildlife Trust, privește puii de elefant orfani hrăniți cu biberonul și jucându-se în noroi, în ora zilnică de vizită.' },
        3: { title: 'Giraffe Centre', description: 'Hrănește girafele Rothschild, specie pe cale de dispariție, de la egal la egal, de pe o platformă înaltă - și primește drept mulțumire o limbă foarte lungă și foarte lipicioasă.' },
        4: { title: 'Muzeul Karen Blixen', description: 'Casa de fermă de la poalele dealurilor Ngong unde a locuit autoarea romanului Out of Africa, cu mobila și grădinile ei.' },
        5: { title: 'Nyama choma și Maasai Market', description: 'Încearcă nyama choma, carnea la grătar preferată a kenyenilor, apoi negociază mărgele, țesături kikoi și sculpturi la Maasai Market, piața care își schimbă locul în fiecare zi.' },
      },
      gallery: [null, 'Parcul Național Nairobi'],
    },
    'diani-and-the-coast': {
      name: 'Diani și coasta swahili',
      description: 'Plaje albe ca pudra, recife de corali și corăbii dhow pe Oceanul Indian, amestecate cu istoria arabă, indiană și africană a vechilor orașe comerciale swahili.',
      funFact: 'Orașul vechi Lamu, mai la nord pe coastă, este cea mai veche și mai bine păstrată așezare swahili din Africa de Est. Pe insulă aproape că nu există mașini: oamenii se deplasează pe jos, cu măgarul sau cu corabia dhow.',
      activities: {
        1: { title: 'Plaja Diani', description: 'Kilometri de nisip alb și fin și apă turcoaz și caldă, perfectă pentru câteva zile de lenevit după safari, cu kitesurfing când se întețește vântul.' },
        2: { title: 'Delfini și snorkeling la Kisite', description: 'Pornește cu o corabie dhow din Shimoni spre parcul marin Kisite-Mpunguti, fă snorkeling la recife și, cu puțin noroc, înoată lângă delfini sălbatici, cu prânz cu fructe de mare pe insula Wasini.' },
        3: { title: 'Maimuțele colobus din Diani', description: 'Vizitează centrul local care protejează maimuțele colobus alb-negre din pădurea de coastă - și care construiește poduri din funii ca să poată traversa drumul în siguranță.' },
        4: { title: 'Fort Jesus și orașul vechi Mombasa', description: 'O fortăreață construită de portughezi în 1593 ca să păzească portul, și străduțele înguste, ușile sculptate și prăvăliile cu mirodenii ale orașului vechi din jurul ei.' },
        5: { title: 'Apus pe o corabie dhow în Lamu', description: 'Navighează la apus cu o corabie tradițională din lemn printre canalele cu mangrove, apoi plimbă-te pe aleile orașului vechi, unde timpul pare să se fi oprit.' },
      },
      gallery: ['Plaja Diani', 'Orașul vechi Mombasa'],
    },
  },
};

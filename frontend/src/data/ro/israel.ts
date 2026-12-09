import type { DestinationTranslation } from '../../types';

// Romanian text for src/data/israel.ts. Only texts that differ from English are listed.
// Places are keyed by slug, activities by rank and gallery captions follow the English order.
export const israel: DestinationTranslation = {
  tagline: 'Plaje și clădiri Bauhaus în Tel Aviv, 3.000 de ani de istorie în Ierusalim și o mare atât de sărată încât plutești pe ea.',
  description:
    'Israelul adună multe într-o țară mică: plajele, piețele și viața de noapte din Tel Aviv, străduțele de piatră și locurile sfinte ale Ierusalimului și Marea Moartă, în cel mai jos punct de pe uscat, unde plutești fără niciun efort - cu fortăreața Masada și oaza Ein Gedi pe țărm.',
  bestTimeToVisit:
    'Martie - mai și septembrie - noiembrie pentru zile calde și plăcute; vara este cald și umed pe coastă și peste 40°C la Marea Moartă; iarna este blândă, dar la Ierusalim poate fi frig și ploios',
  places: {
    'tel-aviv': {
      description: 'Un oraș mediteranean care nu doarme niciodată: plaje lungi cu nisip, străzi albe în stil Bauhaus, piețe pline de viață și vechiul port Jaffa la capătul sudic.',
      funFact: 'Tel Avivul a fost fondat pe dune de nisip în 1909. „Orașul Alb” are peste 4.000 de clădiri în stil Bauhaus, majoritatea construite în anii 1930 de arhitecți fugiți din Europa - patrimoniu mondial UNESCO din 2003.',
      activities: {
        1: { title: 'Orașul vechi Jaffa și portul', description: 'Plimbă-te pe străduțele de piatră ale unuia dintre cele mai vechi porturi din lume, apoi privește apusul peste Tel Aviv din grădina de pe deal.' },
        2: { title: 'Piața Carmel', description: 'Sucuri proaspete, condimente, hummus și mâncare stradală în cea mai mare piață din oraș - vino flămând(ă), iar vineri dimineața atmosfera e cea mai bună.' },
        3: { title: 'Orașul Alb și bulevardul Rothschild', description: 'Mergi pe jos sau cu bicicleta pe bulevardul cu copaci, pe lângă clădiri albe Bauhaus, chioșcuri și cafenele, până în Piața Habima.' },
        4: { title: 'Plajele și promenada', description: 'Închiriază o bicicletă și mergi pe faleză de la Jaffa până la Portul Vechi, cu oprire pe plaja Gordon sau Frishman pentru o baie și o partidă de matkot (tenis de plajă).' },
        5: { title: 'Neve Tzedek și Sarona', description: 'Primul cartier construit în afara zidurilor Jaffei, plin de buticuri și cafenele mici, apoi cina în hala gastronomică Sarona Market.' },
      },
      gallery: ['Plajă în Tel Aviv', 'Orașul vechi Jaffa'],
    },
    jerusalem: {
      name: 'Ierusalim',
      description: 'Un oraș sfânt pentru iudaism, creștinism și islam, cu un Oraș Vechi din piatră aurie, unde patru cartiere se întâlnesc între ziduri otomane. Ține cont de Sabat: de vineri după-amiază până sâmbătă seara majoritatea magazinelor și transportul public se opresc.',
      funFact: 'Orașul Vechi are mai puțin de un kilometru pătrat, dar adăpostește Zidul Plângerii, Biserica Sfântului Mormânt și Domul Stâncii. Zidurile de azi au fost construite în anii 1530 de sultanul otoman Suleiman Magnificul.',
      activities: {
        1: { title: 'Zidul Plângerii', description: 'Un zid de sprijin al vechiului Munte al Templului și cel mai sfânt loc în care evreii se pot ruga. Vino vineri la apus, când începe Sabatul, și rezervă un tur prin Tunelurile Zidului.' },
        2: { title: 'Biserica Sfântului Mormânt', description: 'Urmează Via Dolorosa prin Orașul Vechi până la biserica ridicată acolo unde creștinii cred că Iisus a fost răstignit și îngropat.' },
        3: { title: 'Muntele Măslinilor la răsărit', description: 'Priveliștea clasică peste Orașul Vechi și cupola aurie a Domului Stâncii, apoi coboară pe lângă morminte străvechi până în Grădina Ghetsimani.' },
        4: { title: 'Piața Mahane Yehuda', description: 'Halva, pâine proaspătă și condimente ziua; joi seara tarabele se transformă în baruri, iar piața se umple de muzică.' },
        5: { title: 'Turnul lui David și plimbarea pe ziduri', description: 'Urcă în citadelă pentru priveliștea peste acoperișuri, mergi pe zidurile Orașului Vechi și rămâi pentru spectacolul de lumini de seară.' },
      },
      gallery: ['Orașul Vechi din Ierusalim', 'Priveliștea de pe Muntele Măslinilor'],
    },
    'dead-sea': {
      name: 'Marea Moartă',
      description: 'Un lac albastru între stânci de deșert, atât de sărat încât plutești ca un dop - cu Masada și oaza Ein Gedi chiar pe țărm.',
      funFact: 'Țărmul Mării Moarte este cel mai jos punct de pe uscat, la aproximativ 430 de metri sub nivelul mării. Apa este de aproape zece ori mai sărată decât oceanul, iar nivelul ei scade cu peste un metru în fiecare an.',
      activities: {
        1: { title: 'Plutește în Marea Moartă', description: 'Întinde-te pe spate și citește pe apă la Ein Bokek. Ține capul deasupra apei și sarea departe de ochi și nu te bărbieri în ziua aceea - orice zgârietură ustură.' },
        2: { title: 'Masada la răsărit', description: 'Urcă pe Poteca Șarpelui înainte de zori (sau cu telecabina) la fortăreața regelui Irod de pe un platou din deșert și privește soarele răsărind peste Marea Moartă și munții Iordaniei.' },
        3: { title: 'Rezervația naturală Ein Gedi', description: 'O oază în deșert cu cascade și bazine naturale, unde caprele ibex trec chiar pe lângă tine pe traseul pârâului David.' },
        4: { title: 'Nămolul de la Marea Moartă', description: 'Acoperă-te cu nămolul negru, bogat în minerale, lasă-l să se usuce la soare, apoi clătește-te în mare - pielea îți va mulțumi.' },
        5: { description: 'Peșterile în care un păstor beduin a găsit în 1947 Manuscrisele de la Marea Moartă - cele mai vechi manuscrise cunoscute ale Bibliei ebraice.' },
      },
      gallery: ['Plutind în Marea Moartă', 'Masada'],
    },
  },
};

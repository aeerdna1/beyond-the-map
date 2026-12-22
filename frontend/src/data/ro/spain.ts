import type { DestinationTranslation } from '../../types';

// Romanian text for src/data/spain.ts. Only texts that differ from English are listed.
// Places are keyed by slug, activities by rank and gallery captions follow the English order.
export const spain: DestinationTranslation = {
  name: 'Spania',
  tagline: 'Visurile lui Gaudí, tapas până târziu în noapte, flamenco în curți maure și apusuri care încep la zece seara.',
  description:
    'Spania trăiește după propriul ceas: prânzul la trei, cina la zece și străzi încă pline la miezul nopții. Barcelona îl îmbină pe Gaudí cu Mediterana, Madridul are muzee de artă de talie mondială și cele mai animate baruri de tapas, iar Andaluzia - Sevilla și Granada - înseamnă portocali, palate maure și flamenco. Trenurile rapide leagă marile orașe, așa că într-o singură călătorie le poți vedea ușor pe mai multe.',
  bestTimeToVisit:
    'Aprilie - iunie și septembrie - octombrie, cald și însorit, fără aglomerația din vârful sezonului; iulie - august este foarte cald în interior și în sud (în Sevilla trece adesea de 40°C), iar iarna este blândă în Andaluzia',
  places: {
    barcelona: {
      description: 'Capitala Cataloniei, între mare și dealuri: clădiri de Gaudí care par vii, străduțe medievale în Cartierul Gotic, o plajă în oraș și o piață cu bunătăți la fiecare colț.',
      funFact: 'Gaudí a lucrat la Sagrada Família mai bine de 40 de ani, știind că n-o va vedea niciodată terminată. A vrut ca cel mai înalt turn să rămână puțin sub dealul Montjuïc, pentru că, spunea el, opera lui nu trebuie să se ridice deasupra operei lui Dumnezeu.',
      activities: {
        1: { description: 'Bazilica lui Gaudí, încă în construcție după mai bine de un secol. Mergi dimineața, când soarele aprinde vitraliile în albastru și verde, și rezervă din timp online un bilet cu oră fixă.' },
        2: { description: 'Bănci cu mozaic, o căsuță de la intrare care pare din turtă dulce și o priveliște peste tot orașul până la mare. Intrarea în zona monumentală se face pe intervale orare, așa că rezervă online.' },
        3: { title: 'Cartierul Gotic și El Born', description: 'Străduțe medievale înguste, piațete ascunse și catedrala, apoi biserica Santa Maria del Mar și barurile și magazinele mici din El Born.' },
        4: { title: 'La Boqueria și o seară de tapas', description: 'Sucuri proaspete, jamón și fructe de mare în piața de lângă La Rambla, apoi pintxos și vermut în barurile din El Born sau Poble Sec.' },
        5: { title: 'Apus la Bunkers del Carmel', description: 'Vechi buncăre antiaeriene pe un deal, cu priveliște de 360 de grade asupra orașului - ia ceva de băut și privește cum se aprind luminile.' },
      },
      gallery: [null, 'Cartierul Gotic'],
    },
    madrid: {
      description: 'Capitala însorită și sociabilă din mijlocul țării: trei mari muzee de artă la câțiva pași unul de altul, un palat regal, un parc uriaș și o viață de noapte care începe după cină.',
      funFact: 'Sobrino de Botín, un restaurant deschis în Madrid în 1725, este recunoscut de Guinness World Records drept cel mai vechi restaurant din lume. Cuptorul său cu lemne frige purcel de lapte de atunci, iar Hemingway a scris despre el.',
      activities: {
        1: { title: 'Muzeul Prado', description: 'Velázquez, Goya, El Greco și Grădina desfătărilor a lui Bosch. Intrarea este gratuită în ultimele două ore ale zilei, dar coada e lungă - un bilet plătit dimineața este mai liniștit.' },
        2: { title: 'Parcul Retiro', description: 'Plimbă-te cu barca pe lacul mare, apoi caută printre copaci Palacio de Cristal, palatul de sticlă. Duminica parcul e plin de muzicieni și familii.' },
        3: { title: 'Palatul Regal și Almudena', description: 'Unul dintre cele mai mari palate regale din Europa, cu peste 3.000 de camere, și catedrala chiar peste piață. Apusul de la Templo de Debod, aproape, este un clasic.' },
        4: { title: 'Tapas în La Latina', description: 'Pe Calle Cava Baja, mergi din bar în bar pentru patatas bravas, croquetas și huevos rotos - duminica, după târgul de vechituri El Rastro, tot cartierul e pe stradă.' },
        5: { title: 'Excursie de o zi la Toledo sau Segovia', description: 'La o jumătate de oră cu trenul rapid: Toledo, orașul celor trei culturi cocoțat pe deal, sau Segovia, cu apeductul roman și Alcázarul de basm.' },
      },
      gallery: [null, 'Lacul din Parcul Retiro'],
    },
    seville: {
      name: 'Sevilla',
      description: 'Inima Andaluziei: portocali pe fiecare stradă, un palat regal maur, cea mai mare catedrală gotică din lume și flamenco în barurile din Triana, de cealaltă parte a râului.',
      funFact: 'În loc de scări, turnul-clopotniță Giralda al Catedralei din Sevilla are în interior 35 de rampe, construite pe vremea când era minaretul unei moschei, ca muezinul să poată urca până sus călare. Vizitatorii urcă și azi pe aceleași rampe.',
      activities: {
        1: { description: 'Un palat regal încă folosit, plin de arcade sculptate, faianță și grădini cu fântâni și păuni - aici s-au filmat câteva scene din Game of Thrones. Rezervă online un interval orar.' },
        2: { title: 'Catedrala și Giralda', description: 'Urcă pe rampele Giraldei pentru priveliștea peste acoperișuri și caută în catedrală mormântul lui Cristofor Columb.' },
        3: { description: 'Un semicerc uriaș din cărămidă și faianță pictată, cu un canal mic pentru bărci cu vâsle și câte o bancă din plăci ceramice pentru fiecare provincie a Spaniei.' },
        4: { title: 'Flamenco în Triana', description: 'Treci râul în Triana, vechiul cartier al olarilor și al cântăreților de flamenco, pentru un spectacol într-un tablao mic sau unul spontan într-un bar local.' },
        5: { title: 'Setas de Sevilla la apus', description: 'O „ciupercă” uriașă din lemn deasupra orașului vechi, cu o pasarelă pe acoperiș - urcă la apus, apoi mănâncă tapas pe străzile din jur.' },
      },
      gallery: [null, 'Grădinile Real Alcázar'],
    },
    granada: {
      description: 'Un oraș la poalele Sierrei Nevada înzăpezite, încoronat de Alhambra, ultimul palat al regilor mauri ai Spaniei, cu un cartier alb de străduțe înguste pe dealul din fața lui.',
      funFact: 'Numele Alhambra vine din arabă și înseamnă „cea roșie”, după culoarea zidurilor la apus. Iar în multe baruri din Granada primești și azi o tapa gratuită la fiecare băutură comandată.',
      activities: {
        1: { title: 'Alhambra și Generalife', description: 'Stucaturi sculptate, curți cu bazine și grădinile Generalife. Intrarea în Palatele Nasride se face la ora fixă de pe bilet - rezervă cu săptămâni sau chiar luni înainte.' },
        2: { title: 'Apus la Mirador de San Nicolás', description: 'Din Albaicín, vechiul cartier maur, privește cum Alhambra se înroșește în fața Sierrei Nevada - adesea cu un chitarist cântând în apropiere.' },
        3: { title: 'Tur de tapas gratuite', description: 'Comanzi o băutură și tapa vine de la sine - la fiecare rând, alt fel de mâncare. Calle Navas și străzile din jurul Plaza Nueva sunt locuri bune de început.' },
        4: { title: 'Flamenco în peșterile din Sacromonte', description: 'Spectacole de flamenco în peșteri văruite, săpate în deal, unde comunitatea romă din Granada trăiește de secole.' },
        5: { title: 'Băile arabe', description: 'Încheie ziua într-un hammam inspirat de vechile băi maure, trecând prin bazine calde, fierbinți și reci, sub arcade luminate de felinare.' },
      },
      gallery: [null, 'Granada și Sierra Nevada'],
    },
  },
};

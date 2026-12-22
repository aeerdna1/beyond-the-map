import type { DestinationTranslation } from '../../types';

// Romanian text for src/data/dominicanRepublic.ts. Only texts that differ from English are listed.
// Places are keyed by slug, activities by rank and gallery captions follow the English order.
export const dominicanRepublic: DestinationTranslation = {
  name: 'Republica Dominicană',
  tagline: 'Plaje albe cu palmieri, merengue pe străzi și cel mai vechi oraș colonial din cele două Americi.',
  description:
    'Republica Dominicană împarte insula Hispaniola cu Haiti și este mult mai mult decât resorturi all-inclusive: Punta Cana și Bávaro au nisip alb cât vezi cu ochii, Santo Domingo ascunde prima catedrală și prima stradă pavată din Lumea Nouă, iar peninsula sălbatică Samaná are cascade, plaje pustii și, în fiecare iarnă, balene cu cocoașă. Adaugă merengue, bachata, o bere Presidente rece și mango proaspăt, și atmosfera e completă.',
  bestTimeToVisit:
    'Decembrie - aprilie, uscat și însorit, în jur de 28-30°C, cu balene cu cocoașă în Golful Samaná de la jumătatea lui ianuarie până în martie; mai - noiembrie este mai cald și mai umed, iar august - octombrie este vârful sezonului de uragane',
  places: {
    'punta-cana': {
      description: 'Vârful estic al insulei, cu peste 50 km de plaje albe mărginite de cocotieri, apă turcoaz și liniștită, protejată de o barieră de corali, și resorturi pentru orice fel de călătorie.',
      funFact: 'Aeroportul Internațional Punta Cana, unul dintre cele mai aglomerate din Caraibe, te întâmpină cu terminale în aer liber acoperite cu acoperișuri din frunze de palmier - simți adesea briza caldă înainte să-ți iei bagajul.',
      activities: {
        1: { title: 'Plaja Bávaro', description: 'Kilometri de nisip alb și fin și apă puțin adâncă și limpede - plimbă-te pe malul mării la răsărit, când plaja e încă goală.' },
        2: { title: 'Cenota Hoyo Azul', description: 'Un bazin turcoaz cu apă dulce la poalele unei stânci de calcar, la capătul unei scurte poteci prin junglă - perfect pentru o baie răcoritoare.' },
        3: { title: 'Plaja Macao', description: 'O plajă mai sălbatică, fără hoteluri mari, cu valuri pentru surferii începători și mici chioșcuri unde se prăjesc pește proaspăt și tostones.' },
        4: { title: 'Parcul Ecologic Indigenous Eyes', description: 'O rezervație naturală cu o duzină de lagune cu apă dulce în pădure, unde poți înota printre plante și păsări tropicale.' },
        5: { title: 'Catamaran și snorkeling', description: 'Navighează de-a lungul coastei până la recif, fă snorkeling printre pești colorați, apoi relaxează-te într-o piscină naturală în mijlocul mării.' },
      },
      gallery: ['Plaja Bávaro', 'Palmieri lângă mare'],
    },
    'santo-domingo': {
      description: 'Capitala plină de viață de la Marea Caraibilor, fondată în 1496: un cartier colonial cu biserici de piatră și case în culori pastelate, pe lista UNESCO, o faleză numită Malecón și merengue la fiecare colț.',
      funFact: 'Santo Domingo este cel mai vechi oraș european locuit continuu din cele două Americi. Calle Las Damas este prima stradă pavată din Lumea Nouă, numită după doamnele de la curtea soției lui Diego Columb, fiul lui Cristofor Columb, care se plimbau pe aici seara.',
      activities: {
        1: { description: 'Plimbă-te pe străzile pietruite din jurul Parque Colón, printre prima catedrală din cele două Americi, fortărețe vechi și curțile umbroase ale caselor coloniale.' },
        2: { description: 'Palatul din piatră de coral al lui Diego Columb, deasupra râului Ozama, cu încăperile originale mobilate ca în secolul al XVI-lea.' },
        3: { description: 'Un șir de peșteri de calcar cu lacuri subterane limpezi, traversate cu o plută mică - o bucată neașteptată de natură sălbatică în mijlocul orașului.' },
        4: { title: 'Seară de merengue și bachata', description: 'În serile de weekend, muzica live umple piețele cartierului colonial - dansează alături de localnici sau ia mai întâi o scurtă lecție de dans.' },
        5: { title: 'Malecón la apus', description: 'Plimbă-te pe lunga faleză în timp ce apune soarele, cu o nucă de cocos sau un suc proaspăt de la o tarabă.' },
      },
      gallery: ['Zona Colonială', null],
    },
    samana: {
      description: 'O peninsulă verde în nord-est, acoperită de cocotieri și pădure tropicală: cascade, plaje sălbatice, sate mici de pescari și, iarna, balenele din Golful Samaná.',
      funFact: 'În fiecare iarnă, mii de balene cu cocoașă înoată aproximativ 5.000 km din Atlanticul de Nord rece până în apele calde din jurul Samanei, ca să se împerecheze și să nască. Masculii cântă cântece lungi și complexe, care se aud sub apă pe distanțe de kilometri.',
      activities: {
        1: { title: 'Observarea balenelor', description: 'De la jumătatea lui ianuarie până în martie, din orașul Samaná pleacă bărci de unde poți vedea balenele cu cocoașă sărind, lovind apa cu coada și înotând cu puii lor.' },
        2: { title: 'Cascada El Limón', description: 'O drumeție pe jos sau călare prin pădure până la o cascadă de aproximativ 40 m, care cade într-un bazin natural unde poți înota.' },
        3: { description: 'Una dintre cele mai frumoase plaje din țară: o curbă lungă de nisip, aproape pustie, cu palmieri până la apă și un râu rece la un capăt.' },
        4: { title: 'Parcul Național Los Haitises', description: 'Cu barca prin mangrove și printre insulițe de calcar pline de fregate și pelicani, până la peșteri cu desene lăsate de poporul taíno.' },
        5: { description: 'Un sat de plajă relaxat, cu un amestec de arome dominicane și europene, colibe colorate de pescari transformate în restaurante și plaje liniștite în apropiere.' },
      },
      gallery: ['Cascada El Limón', null],
    },
    bayahibe: {
      name: 'Bayahibe și Insula Saona',
      description: 'Un mic sat de pescari pe coasta de sud-est și poarta spre Insula Saona, în Parcul Național de Est, cu plaje ca din vederi, o piscină naturală puțin adâncă în mijlocul mării și unele dintre cele mai bune locuri de scufundări din țară.',
      funFact: 'Altos de Chavón, satul de piatră de pe stânca de deasupra râului Chavón, pare vechi de 500 de ani, dar a fost construit în anii 1970 - 1980 ca replică a unui sat mediteranean. Amfiteatrul său în stil grecesc a fost inaugurat în 1982 cu un concert al lui Frank Sinatra.',
      activities: {
        1: { title: 'Insula Saona', description: 'O excursie de o zi cu barca rapidă sau cu catamaranul la plaje albe cu palmieri aplecați, în Parcul Național de Est. Mergi cu un grup mic, ca să eviți aglomerația.' },
        2: { title: 'Piscina naturală', description: 'Un banc de nisip în mijlocul mării, unde apa îți vine până la brâu și e limpede cristal, cu stele de mare pe fund - privește-le, dar lasă-le în apă.' },
        3: { title: 'Snorkeling și scufundări la Insula Catalina', description: 'Pereți de corali și apă limpede plină de pești, iar în apropiere epava unei corăbii de pirați transformată în muzeu subacvatic.' },
        4: { description: 'Străduțe pietruite, o bisericuță și ateliere de artiști pe o stâncă deasupra râului, cu o priveliște minunată la apus.' },
        5: { title: 'Pește proaspăt în Bayahibe', description: 'Seara, așază-te lângă apă în sat și mănâncă peștele zilei cu tostones și o băutură rece, în timp ce se întorc bărcile pescarilor.' },
      },
      gallery: ['Insula Saona', null],
    },
  },
};

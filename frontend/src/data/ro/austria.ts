import type { DestinationTranslation } from '../../types';

// Romanian text for src/data/austria.ts. Only texts that differ from English are listed.
// Places are keyed by slug, activities by rank and gallery captions follow the English order.
export const austria: DestinationTranslation = {
  tagline: 'Palate imperiale și cafenele vieneze, Mozart la Salzburg și lacuri în care se oglindesc Alpii.',
  description:
    'Austria strânge două călătorii foarte diferite într-o țară mică: cafenelele, palatele și sălile de concert din Viena și Salzburg, și o lume alpină de lacuri limpezi, sate de poveste precum Hallstatt și munți la care ajungi cu telecabina direct din oraș. Trenurile sunt punctuale și au priveliști superbe, iar iarna e vremea târgurilor de Crăciun și a pârtiilor de schi.',
  bestTimeToVisit:
    'Mai - septembrie pentru drumeții, lacuri de munte și sate alpine; sfârșitul lui noiembrie - decembrie pentru târgurile de Crăciun; decembrie - martie pentru schi; primăvara și toamna sunt mai liniștite și plăcute în orașe',
  places: {
    vienna: {
      name: 'Viena',
      description: 'Fosta capitală a Habsburgilor: palate imperiale, bulevarde impunătoare, artă și muzică celebre în toată lumea și cafenele în care poți sta ore întregi la o singură melange.',
      funFact: 'Grădina zoologică Schönbrunn, deschisă în 1752 în grădinile Palatului Schönbrunn, este cea mai veche grădină zoologică din lume care funcționează și astăzi.',
      activities: {
        1: { title: 'Palatul Schönbrunn', description: 'Reședința de vară a Habsburgilor, cu saloane somptuoase, grădini franceze și Gloriette pe deal, de unde ai cea mai frumoasă priveliște asupra palatului și a orașului.' },
        2: { title: 'Catedrala Sfântul Ștefan', description: 'Inima gotică a orașului, cu acoperișul ei din țigle colorate. Urcă cele 343 de trepte ale turnului de sud pentru priveliștea peste orașul vechi.' },
        3: { title: 'O cafenea vieneză clasică', description: 'Café Central, Sacher sau Demel: comandă o melange și o felie de tort Sacher sau de ștrudel cu mere și nu te grăbi - nimeni nu te va zori.' },
        4: { title: 'Belvedere și Sărutul lui Klimt', description: 'Un palat baroc cu cea mai mare colecție de picturi ale lui Gustav Klimt, inclusiv capodopera aurie Sărutul.' },
        5: { title: 'Naschmarkt și Prater', description: 'Gustă câte ceva de la tarabele pieței preferate a vienezilor, apoi urcă în roata uriașă din Prater, care se învârte din 1897.' },
      },
      gallery: ['Palatul Schönbrunn', 'Străzile orașului vechi'],
    },
    salzburg: {
      description: 'Orașul baroc al lui Mozart, pe malul râului Salzach, dominat de o fortăreață impunătoare și înconjurat de munți - și locul unde s-a filmat Sunetul muzicii.',
      funFact: 'Mozart s-a născut în 1756 în casa galbenă de pe Getreidegasse 9. Celebra Mozartkugel, o bomboană de ciocolată cu marțipan de fistic, a fost inventată mult mai târziu, în 1890, de cofetarul salzburghez Paul Fürst - cofetăria lui le face și azi de mână.',
      activities: {
        1: { title: 'Fortăreața Hohensalzburg', description: 'Unul dintre cele mai mari și mai bine păstrate castele medievale din Europa. Urcă cu funicularul pentru priveliștea peste cupolele orașului vechi și peste Alpi.' },
        2: { title: 'Getreidegasse și casa natală a lui Mozart', description: 'O străduță îngustă cu firme din fier forjat și curți ascunse, unde se află casa în care s-a născut Mozart, azi muzeu.' },
        3: { title: 'Grădinile Mirabell', description: 'Straturi de flori, fântâni și treptele pe care Maria și copiii cântă „Do-Re-Mi”, cu fortăreața în fundal.' },
        4: { title: 'Fântânile-surpriză de la Hellbrunn', description: 'Palatul de plăcere al unui prinț-arhiepiscop din secolul al XVII-lea, cu jeturi de apă ascunse care îi surprind și azi pe vizitatori - așteaptă-te să te uzi puțin.' },
        5: { title: 'Salina din Hallein', description: 'Chiar lângă oraș, îmbracă salopeta de miner, coboară pe toboganele de lemn adânc în munte și traversează un lac subteran de sare.' },
      },
      gallery: ['Salzburg și fortăreața', null],
    },
    hallstatt: {
      name: 'Hallstatt și Salzkammergut',
      description: 'O regiune de lacuri cu apă de smarald și munți abrupți, la est de Salzburg, cu micul sat Hallstatt înghesuit între lac și stânci.',
      funFact: 'Deasupra satului Hallstatt se extrage sare de aproximativ 7.000 de ani, așa că este una dintre cele mai vechi saline din lume. Satul este atât de admirat încât în 2012 i s-a construit o copie în mărime naturală în provincia Guangdong din China.',
      activities: {
        1: { title: 'Satul Hallstatt și priveliștea clasică', description: 'Plimbă-te pe străduțele de lângă lac dis-de-dimineață, înainte să sosească excursioniștii, până la faimosul punct de belvedere cu turla bisericii și lacul.' },
        2: { title: 'Salina și Skywalk', description: 'Un funicular te urcă până la platforma Skywalk, sus deasupra satului, apoi intri în cea mai veche salină din lume.' },
        3: { title: 'Platforma 5 Fingers', description: 'Pe muntele Krippenstein, cinci pasarele de oțel ies deasupra unui hău de 400 m, cu priveliște spre lac. Se ajunge cu telecabina.' },
        4: { title: 'Peștera de gheață Dachstein', description: 'O peșteră cu cascade înghețate și săli de gheață, unde temperatura rămâne sub zero chiar și vara - ia o geacă groasă.' },
        5: { title: 'Wolfgangsee și trenul pe Schafberg', description: 'Traversează lacul cu vaporul până la St. Wolfgang, apoi urcă cu cea mai abruptă cale ferată cu cremalieră din Austria pe Schafberg, pentru priveliștea peste o duzină de lacuri.' },
      },
      gallery: ['Hallstatt pe malul lacului', 'Munții Dachstein'],
    },
    innsbruck: {
      name: 'Innsbruck și Tirol',
      description: 'Capitala Alpilor: un oraș vechi colorat, într-o vale înconjurată de piscuri, cu telecabine care te duc din centru la munte în câteva minute.',
      funFact: 'Acoperișul de Aur din orașul vechi strălucește datorită celor 2.657 de țigle de cupru aurite în foc. A fost construit în jurul anului 1500 pentru împăratul Maximilian I, care privea de pe balconul lui sărbătorile și turnirurile din piață.',
      activities: {
        1: { title: 'Orașul vechi și Acoperișul de Aur', description: 'Case în culori pastelate pe malul râului Inn, străzi cu arcade, Acoperișul de Aur și palatul imperial Hofburg, toate la câteva minute de mers pe jos.' },
        2: { title: 'Telecabina Nordkette', description: 'Din centrul orașului, un funicular și două telecabine te urcă la aproximativ 2.300 m în circa 20 de minute, cu priveliști peste oraș și piscurile Karwendel.' },
        3: { title: 'Swarovski Kristallwelten', description: 'Un cap uriaș cu ochi verzi ascunde un șir de săli de cristal ca din vis, create de artiști, la Wattens, la câteva minute de Innsbruck.' },
        4: { title: 'Trambulina Bergisel', description: 'Trambulina de sărituri cu schiurile proiectată de Zaha Hadid, cu o cafenea în vârf de unde privești direct în jos pe pistă, spre oraș.' },
        5: { title: 'Drumeții sau schi în văile Tirolului', description: 'Văile Stubai și Zillertal sunt aproape: vara, cabane alpine cu Kaiserschmarrn; iarna, ghețari și pârtii de schi.' },
      },
      gallery: ['Nordkette deasupra Innsbruckului', 'Orașul vechi și Acoperișul de Aur'],
    },
  },
};

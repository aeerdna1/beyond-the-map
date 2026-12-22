import type { DestinationTranslation } from '../../types';

// Romanian text for src/data/southKorea.ts. Only texts that differ from English are listed.
// Places are keyed by slug, activities by rank and gallery captions follow the English order.
export const southKorea: DestinationTranslation = {
  name: 'Coreea de Sud',
  tagline: 'Palate regale lângă zgârie-nori cu neoane, grătar coreean sfârâind, nopți în temple de munte și o insulă vulcanică în mare.',
  description:
    'Coreea de Sud se mișcă repede și își iubește tradițiile: Seulul îmbină palatele dinastiei Joseon și satele de case hanok cu K-pop, mâncare stradală până noaptea târziu și unul dintre cele mai bune sisteme de transport public din lume. Trenul rapid KTX te duce la plajele și piețele de pește din Busan și la Gyeongju, „muzeul fără ziduri”, iar la un zbor scurt distanță se află Jeju, o insulă vulcanică de cratere, peșteri de lavă și livezi de mandarini.',
  bestTimeToVisit:
    'Aprilie - mai pentru cireșii înfloriți și vreme blândă, septembrie - noiembrie pentru cer senin și frunze roșii de toamnă; iulie - august este cald, umed și ploios (muson), iar decembrie - februarie este frig și uscat, bun pentru schi',
  places: {
    seoul: {
      name: 'Seul',
      description: 'O capitală uriașă, sigură și foarte modernă, unde palatele regale și casele tradiționale hanok stau printre zgârie-nori, iar tarabele cu mâncare stradală rămân deschise până noaptea târziu.',
      funFact: 'La Palatul Gyeongbokgung, vizitatorii îmbrăcați în hanbok, costumul tradițional coreean, intră gratuit - de aceea vezi atâția oameni, coreeni și turiști deopotrivă, pozând în hanbok-uri colorate prin palate.',
      activities: {
        1: { title: 'Palatul Gyeongbokgung în hanbok', description: 'Închiriază un hanbok din apropiere (și intri gratuit), privește schimbarea gărzii regale la poarta principală, apoi mergi până la pavilionul de pe lacul cu lotuși.' },
        2: { title: 'Satul Bukchon Hanok', description: 'Străduțe cu case tradiționale din lemn cu acoperișuri de țiglă, pe dealul dintre două palate. Aici încă locuiesc oameni, așa că vorbește încet.' },
        3: { title: 'Piața Gwangjang', description: 'Una dintre cele mai vechi piețe din oraș: clătite crocante bindaetteok, gimbap, yukhoe (vită crudă) și vin de orez makgeolli la tarabele cu mâncare.' },
        4: { title: 'N Seoul Tower la apus', description: 'Urcă pe jos sau cu telecabina pe muntele Namsan pentru priveliștea peste luminile nesfârșite ale orașului - și lacătele îndrăgostiților de pe garduri.' },
        5: { title: 'Excursie de o zi în DMZ', description: 'O excursie ghidată la granița cu Coreea de Nord: un observator, tunelurile de infiltrare și Zona Comună de Securitate (ia pașaportul, e nevoie de rezervare).' },
      },
      gallery: ['Palatul Gyeongbokgung', 'Satul Bukchon Hanok'],
    },
    busan: {
      description: 'Al doilea oraș al Coreei și cel mai mare port: plaje în oraș, temple pe stâncile de la mare, un sat colorat pe deal și cea mai mare piață de pește din țară.',
      funFact: 'Shinsegae Centum City din Busan este înregistrat de Guinness World Records drept cel mai mare magazin universal din lume - are chiar și un patinoar, un spa cu ape termale și un teren de golf în interior.',
      activities: {
        1: { title: 'Satul cultural Gamcheon', description: 'Case în culori pastelate îngrămădite pe un deal abrupt, cu picturi murale, mici galerii și celebra statuie a Micului Prinț care privește spre port.' },
        2: { title: 'Templul Haedong Yonggungsa', description: 'Unul dintre puținele temple coreene construite chiar la malul mării, printre stânci și valuri - superb la răsărit.' },
        3: { title: 'Piața de pește Jagalchi', description: 'Alege fructe de mare vii la parter și cere să ți le gătească la etaj, cu priveliște spre port.' },
        4: { title: 'Plaja Haeundae și Blueline Park', description: 'O plajă lungă în oraș, apoi trenulețul Sky Capsule de-a lungul stâncilor până la Cheongsapo, cu marea alături.' },
        5: { title: 'Plaja Gwangalli noaptea', description: 'Pui prăjit și bere pe nisip, privind cum se aprinde podul Gwangan în culori schimbătoare.' },
      },
      gallery: ['Satul cultural Gamcheon', 'Templul Haedong Yonggungsa'],
    },
    gyeongju: {
      description: 'Capitala vechiului regat Silla timp de aproape o mie de ani, azi un oraș liniștit cu movile funerare regale, temple și pavilioane, numit adesea „muzeul fără ziduri”.',
      funFact: 'Cheomseongdae din Gyeongju, construit în secolul al VII-lea, este cel mai vechi observator astronomic păstrat din Asia de Est. Este făcut din 362 de pietre - aproximativ câte una pentru fiecare zi a anului lunar.',
      activities: {
        1: { title: 'Templul Bulguksa', description: 'Un templu de pe lista UNESCO, cu scări de piatră și săli din lemn pictat, unul dintre cele mai frumoase exemple de artă budistă Silla.' },
        2: { title: 'Grota Seokguram', description: 'Mai sus pe munte față de Bulguksa, un Buddha de granit stă într-o peșteră artificială și privește spre Marea de Est de peste 1.200 de ani.' },
        3: { title: 'Complexul de morminte Daereungwon', description: 'Movile funerare înverzite ale regilor Silla, în mijlocul orașului - poți intra în mormântul Cheonmachong.' },
        4: { title: 'Palatul Donggung și lacul Wolji noaptea', description: 'Pavilioanele vechiului palat regal oglindite în lac, când sunt luminate după apus.' },
        5: { title: 'Satul Gyochon Hanok', description: 'Case tradiționale, un pod de piatră și gustări locale precum pâinea Gyeongju, o prăjitură mică umplută cu pastă de fasole roșie.' },
      },
      gallery: ['Templul Bulguksa', 'Lacul Wolji noaptea'],
    },
    jeju: {
      name: 'Insula Jeju',
      description: 'O insulă vulcanică în largul coastei de sud: plaje cu stânci negre, cascade care cad direct în mare, tuneluri de lavă, livezi de mandarini și Hallasan, cel mai înalt munte din Coreea de Sud.',
      funFact: 'Haenyeo, „femeile mării” din Jeju, se scufundă fără butelii de oxigen ca să culeagă scoici și alge, ținându-și respirația până la două minute. Multe au peste 70 de ani, iar tradiția lor este pe lista UNESCO a patrimoniului imaterial.',
      activities: {
        1: { title: 'Răsărit la Seongsan Ilchulbong', description: 'Urcă pe marginea acestui crater care se ridică direct din mare, cam 20-30 de minute de urcat, ca să privești răsăritul.' },
        2: { title: 'Drumeție pe Hallasan', description: 'O drumeție lungă de o zi până la lacul din craterul vulcanului stins (1.947 m). Rezervă traseul online și pornește devreme.' },
        3: { title: 'Tunelul de lavă Manjanggul', description: 'Mergi printr-un tunel uriaș de lavă format de o erupție de acum mii de ani, răcoros chiar și vara.' },
        4: { title: 'Cascadele Jeongbang și Cheonjiyeon', description: 'Jeongbang cade direct în mare, iar Cheonjiyeon este luminată noaptea, într-un defileu subtropical.' },
        5: { title: 'Grătar cu porc negru de Jeju', description: 'Felul de mâncare celebru al insulei: felii groase de porc negru, fripte la masa ta și înmuiate în sos de anșoa.' },
      },
      gallery: [null, 'Cascada Jeongbang'],
    },
  },
};

import type { DestinationTranslation } from '../../types';

// Romanian text for src/data/portugal.ts. Only texts that differ from English are listed.
// Places are keyed by slug, activities by rank and gallery captions follow the English order.
export const portugal: DestinationTranslation = {
  name: 'Portugalia',
  tagline: 'Insule vulcanice în mijlocul Atlanticului, faleze aurii în Algarve și dealurile Lisabonei.',
  description:
    'Portugalia de pe continent până în mijlocul oceanului: lacuri în cratere, izvoare termale și balene în Azore, lagunele și plajele din Faro și Algarve, tramvaie, fado și prăjituri în Lisabona, plus falezele și potecile de-a lungul levadelor din Madeira, insula primăverii veșnice.',
  bestTimeToVisit:
    'Aprilie - iunie și septembrie - octombrie pentru Lisabona și Algarve (cald, mai puțină aglomerație); iunie - septembrie pentru Azore (mare mai liniștită, ideal pentru balene și drumeții); în Madeira e blând tot anul',
  places: {
    'sao-miguel': {
      name: 'São Miguel (Azore)',
      description: 'Cea mai mare insulă din Azore: lacuri gemene în cratere, izvoare termale aburinde, plantații de ceai și dealuri verzi care coboară până la ocean.',
      funFact: 'În Furnas, tocana locală „cozido das Furnas” se gătește timp de aproximativ șase ore în oale îngropate în pământul vulcanic fierbinte. Pe São Miguel se află și cele mai vechi plantații de ceai din Europa, care funcționează încă din secolul al XIX-lea.',
      activities: {
        1: { title: 'Belvederea Sete Cidades', description: 'Celebrele lacuri gemene, albastru și verde, într-un crater uriaș - cel mai frumos se văd de la Vista do Rei într-o dimineață senină.' },
        2: { title: 'Izvoarele termale din Furnas', description: 'Înoată în bazinul cald, portocaliu de la fier, din parcul Terra Nostra și privește cum este scos cozido din pământ.' },
        3: { description: 'Un lac sălbatic într-un crater sus în munți, cu o scurtă drumeție până la malul lui cu nisip alb.' },
        4: { title: 'Plantația de ceai Gorreana', description: 'Plimbă-te printre rândurile de ceai deasupra oceanului și gustă gratuit ceaiul verde și negru.' },
        5: { title: 'Balene din Ponta Delgada', description: 'Cașaloți și delfini se văd în majoritatea excursiilor; apoi plimbă-te pe străzile alb-negru ale orașului.' },
      },
      gallery: ['Lacurile din craterul Sete Cidades', 'Dealurile verzi din Azore'],
    },
    'pico-faial': {
      name: 'Pico și Faial (Azore)',
      description: 'Două insule vecine, la o scurtă călătorie cu feribotul: vulcanul Pico, cel mai înalt munte din Portugalia, și portul marinarilor din Horta, pe Faial.',
      funFact: 'Muntele Pico (2.351 m) este cel mai înalt punct din Portugalia. În portul din Horta, marinarii care traversează Atlanticul își pictează numele bărcii pe zidul portului - se spune că plecarea fără să o faci aduce ghinion.',
      activities: {
        1: { title: 'Urcă pe Muntele Pico', description: 'O drumeție abruptă de 7-8 ore dus-întors până la craterul din vârf, cu răsărit deasupra norilor dacă pleci noaptea. Înregistrează-te la casa muntelui.' },
        2: { title: 'Podgoriile din Pico', description: 'Viță-de-vie crescută între ziduri din piatră de lavă neagră lângă mare, peisaj al patrimoniului mondial UNESCO - gustă vinul local.' },
        3: { title: 'Balene în Lajes do Pico', description: 'Un fost sat de vânători de balene care organizează acum unele dintre cele mai bune excursii de observare a balenelor din Europa.' },
        4: { title: 'Portul din Horta și Peter Café Sport', description: 'Citește mesajele pictate pe zidul portului, apoi bea un gin în legendarul bar al marinarilor.' },
        5: { title: 'Vulcanul Capelinhos', description: 'Un peisaj selenar creat de erupția din 1957-58, care a adăugat pământ nou insulei Faial.' },
      },
      gallery: ['Muntele Pico', 'Coasta Atlanticului'],
    },
    terceira: {
      name: 'Terceira (Azore)',
      description: 'Insula festivă din Azore: un oraș renascentist colorat, un vulcan în care poți intra și piscine naturale din lavă.',
      funFact: 'Timp de secole, Angra do Heroísmo a fost o escală importantă pentru corăbiile care se întorceau din India și din Americi. A fost primul oraș din Azore inclus în patrimoniul mondial UNESCO, în 1983.',
      activities: {
        1: { description: 'Străzi în culori pastel, biserici și priveliștea de pe Monte Brasil peste vechiul port.' },
        2: { description: 'Coboară într-un horn vulcanic străvechi, cu un mic lac pe fund - unul dintre puținele din lume în care poți intra.' },
        3: { title: 'Piscinele naturale din Biscoitos', description: 'Înoată în bazine liniștite formate de roci negre de lavă chiar lângă ocean.' },
        4: { title: 'Belvederea Serra do Cume', description: 'Celebra „plapumă din petice” de câmpuri verzi despărțite de ziduri de piatră.' },
        5: { title: 'Festivalurile de vară', description: 'Din mai până în septembrie satele sărbătoresc festivalurile Sfântului Duh cu supă gratuită, muzică și petreceri pe stradă.' },
      },
      gallery: ['Câmpurile din Terceira', 'Angra do Heroísmo'],
    },
    flores: {
      name: 'Flores (Azore)',
      description: 'Cea mai sălbatică insulă din Azore, la marginea de vest a Europei: cascade peste tot, lacuri în cratere și faleze spectaculoase.',
      funFact: 'Micul islet Monchique, chiar lângă Flores, este cel mai vestic punct al Europei. Din punct de vedere geologic, Flores și vecina ei Corvo se află pe placa nord-americană.',
      activities: {
        1: { description: 'O plimbare scurtă până la un lac sub zeci de cascade care curg pe o stâncă verde.' },
        2: { description: 'Coloane uriașe și verticale de bazalt care se ridică din deal ca tuburile unei orgi.' },
        3: { title: 'Lacuri în cratere', description: 'Lagoa Negra și Lagoa Comprida, două lacuri unul lângă altul în centrul insulei.' },
        4: { description: 'Un sat sub faleze, cu piscine naturale și cele mai frumoase apusuri din Azore.' },
        5: { title: 'Excursie cu barca la Corvo', description: 'Navighează pe lângă peșteri marine până la cea mai mică insulă din Azore și plimbă-te în jurul craterului ei uriaș.' },
      },
      gallery: ['Cascadele din Flores', 'Lac în crater'],
    },
    faro: {
      description: 'Poarta spre Algarve: un oraș vechi înconjurat de ziduri, lagunele din Ria Formosa și plaje pe insule la o scurtă plimbare cu barca.',
      funFact: 'În spatele bisericii Igreja do Carmo din Faro se află o Capelă a Oaselor, cu pereții acoperiți de oasele a peste 1.000 de călugări carmeliți. Primăvara, orașul vechi e plin de berze care își fac cuiburi pe clopotnițe.',
      activities: {
        1: { title: 'Excursie cu barca în Ria Formosa', description: 'O lagună cu canale, mlaștini sărate și flamingi - oprește-te pe insulele Deserta sau Culatra pentru o baie.' },
        2: { description: 'Intră în orașul vechi prin Arco da Vila și urcă în turnul catedralei pentru priveliștea peste lagună.' },
        3: { title: 'Capela Oaselor', description: 'O capelă mică și neobișnuită în spatele bisericii baroce Igreja do Carmo.' },
        4: { title: 'Peștera Benagil și falezele din Algarve', description: 'Intră cu caiacul în celebra peșteră marină și vezi arcadele de stâncă aurie de la Ponta da Piedade, în Lagos.' },
        5: { title: 'Fructe de mare și cataplana', description: 'O tocană de fructe de mare gătită în vas de cupru, sardine la grătar și un pahar de vin local lângă port.' },
      },
      gallery: ['Ria Formosa', 'Falezele din Algarve'],
    },
    lisbon: {
      name: 'Lisabona',
      description: 'O capitală însorită pe șapte coline: tramvaie galbene, fațade cu plăci de faianță, fado în cartierele vechi și belvedere peste râul Tejo.',
      funFact: 'Originalele Pastéis de Belém se coc din 1837 după o rețetă secretă a călugărilor de la Jerónimos, despre care se spune că o știu doar câțiva oameni. Podul 25 de Abril seamănă cu Golden Gate pentru că a fost construit de aceeași companie care a făcut Bay Bridge din San Francisco.',
      activities: {
        1: { title: 'Tramvaiul 28 și Alfama', description: 'Mergi cu vechiul tramvai galben pe ulițele înguste, apoi pierde-te prin Alfama și ascultă fado seara.' },
        2: { description: 'Mănăstirea Jerónimos, Turnul Belém și tarte calde cu cremă, direct din cuptor.' },
        3: { title: 'Belvederele (miradouros) la apus', description: 'Senhora do Monte, Santa Luzia și Portas do Sol - cele mai frumoase priveliști ale orașului peste acoperișuri.' },
        4: { title: 'Bairro Alto și LX Factory', description: 'Baruri pe stradă seara și un târg creativ de weekend într-o fostă fabrică.' },
        5: { title: 'Excursie de o zi la Sintra', description: 'Palatul colorat Pena, fântâna misterioasă de la Quinta da Regaleira și Cabo da Roca, lângă ocean.' },
      },
      gallery: ['Străzile Lisabonei', 'Belém'],
    },
    madeira: {
      description: 'Insula primăverii veșnice: păduri de lauri, vârfuri deasupra norilor, poteci de-a lungul levadelor și Funchal, capitala plină de flori.',
      funFact: 'Madeira are peste 2.000 km de levade - canale înguste de apă construite începând cu secolul al XV-lea, devenite azi trasee de drumeție. Pădurea Laurisilva este sit al patrimoniului mondial UNESCO, iar Cristiano Ronaldo s-a născut în Funchal.',
      activities: {
        1: { title: 'De pe Pico do Arieiro pe Pico Ruivo', description: 'O drumeție spectaculoasă pe creastă între cele mai înalte vârfuri ale insulei, adesea deasupra unei mări de nori.' },
        2: { title: 'Plimbări pe levade', description: '25 Fontes și Caldeirão Verde: trasee ușoare de-a lungul canalelor de apă până la cascade în pădurea de lauri.' },
        3: { title: 'Coborârea cu sania din Monte', description: 'Alunecă din Monte până în Funchal într-o sanie de răchită condusă de doi bărbați cu pălării de pai.' },
        4: { title: 'Platforma de sticlă Cabo Girão', description: 'O platformă de sticlă pe una dintre cele mai înalte faleze din Europa, la aproape 600 de metri deasupra oceanului.' },
        5: { title: 'Piscinele de lavă din Porto Moniz', description: 'Înoată în piscine vulcanice naturale umplute de valurile Atlanticului.' },
      },
      gallery: ['Vârfurile din Madeira', 'Potecă pe levadă'],
    },
  },
};

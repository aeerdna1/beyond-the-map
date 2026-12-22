import type { DestinationTranslation } from '../../types';

// Romanian text for src/data/sriLanka.ts. Only texts that differ from English are listed.
// Places are keyed by slug, activities by rank and gallery captions follow the English order.
export const sriLanka: DestinationTranslation = {
  tagline: 'O fortăreață pe o stâncă în junglă, dealuri cu ceai în nori, leoparzi sălbatici și plaje aurii - toate pe aceeași insulă.',
  description:
    'Sri Lanka adună o varietate uimitoare pe o insulă mică: orașe budiste străvechi și fortăreața de pe stânca Sigiriya în nord, plantații de ceai în ceață și un tren celebru pentru priveliștile din munți, leoparzi și elefanți în parcurile naționale și plaje cu palmieri în sud. Adaugă oameni calzi, curry-uri iuți și nenumărate cești de ceai de Ceylon.',
  bestTimeToVisit:
    'Decembrie - aprilie pentru coastele de sud și de vest și pentru zona muntoasă; mai - septembrie pentru coasta de est (Trincomalee, Arugam Bay), când musonul de sud-vest aduce ploi pe cealaltă parte a insulei',
  places: {
    sigiriya: {
      name: 'Sigiriya și Triunghiul Cultural',
      description: 'Inima Sri Lankăi antice: un palat construit în vârful unei stânci uriașe, temple în peșteri pline de statui aurite ale lui Buddha și ruinele unor orașe regale ascunse în junglă.',
      funFact: 'Regele Kashyapa și-a construit palatul în vârful stâncii Sigiriya, înaltă de 200 m, în secolul al V-lea. Vizitatorii intrau printre labele unui leu uriaș din cărămidă și ipsos - labele gigantice păzesc și azi scările.',
      activities: {
        1: { title: 'Urcarea pe stânca Sigiriya', description: 'Aproximativ 1.200 de trepte, pe lângă frescele vechi, Zidul Oglindă și Labele Leului, până la ruinele palatului din vârf. Pornește la 7 dimineața, înainte de căldură și aglomerație.' },
        2: { title: 'Răsărit pe stânca Pidurangala', description: 'Stânca vecină, cu o urcare scurtă dar abruptă și o cățărare la final, îți oferă cea mai frumoasă priveliște asupra stâncii Sigiriya la răsărit.' },
        3: { title: 'Templul din peșterile Dambulla', description: 'Cinci peșteri săpate în stâncă, cu tavane pictate și peste 150 de statui ale lui Buddha, unele vechi de peste 2.000 de ani.' },
        4: { title: 'Polonnaruwa cu bicicleta', description: 'Pedalează printre palatele, templele și statuile uriașe ale lui Buddha sculptate în stâncă de la Gal Vihara, în acest oraș regal medieval.' },
        5: { title: 'Safari cu elefanți la Minneriya', description: 'În sezonul secetos (aproximativ iulie - octombrie), sute de elefanți se adună la lacul de acumulare Minneriya - una dintre cele mai mari adunări de elefanți din Asia.' },
      },
      gallery: ['Stânca Sigiriya', 'Templul din peșterile Dambulla'],
    },
    kandy: {
      description: 'Ultima capitală regală, așezată în jurul unui lac printre dealuri verzi: aici se află Templul Dintelui, cel mai sacru loc budist al țării, și poarta de intrare în ținutul ceaiului.',
      funFact: 'Templul Relicvei Sacre a Dintelui păstrează un dinte despre care se spune că i-a aparținut lui Buddha. Secole la rând, cine deținea relicva avea dreptul să conducă insula, iar în fiecare vară este sărbătorită prin Esala Perahera, o paradă de noapte cu dansatori, toboșari și elefanți împodobiți.',
      activities: {
        1: { title: 'Templul Dintelui', description: 'Vino la puja de seară, când tobele și ofrandele de flori umplu templul. Acoperă-ți umerii și genunchii și descalță-te.' },
        2: { title: 'Grădina Botanică Regală din Peradeniya', description: 'Smochini uriași, o alee de palmieri regali și o seră de orhidee, chiar lângă oraș.' },
        3: { title: 'Plimbare în jurul lacului Kandy', description: 'O plimbare liniștită în jurul lacului la apus, cu priveliște spre templu și dealurile din jurul orașului.' },
        4: { title: 'Spectacol de dans kandyan', description: 'Un spectacol de seară cu dansatori tradiționali în costume argintii, toboșari și, la final, mers pe jar.' },
        5: { title: 'Vizită într-o grădină de condimente', description: 'Pe drumul spre Matale, află cum cresc scorțișoara, cardamomul, cuișoarele și piperul - și gustă-le într-un curry gătit în casă.' },
      },
      gallery: ['Lacul Kandy', 'Templul Dintelui'],
    },
    ella: {
      name: 'Ella și zona muntoasă',
      description: 'Un sat de munte liniștit, printre plantații de ceai și cascade, la care ajungi cu una dintre cele mai frumoase călătorii cu trenul din lume.',
      funFact: 'Podul cu Nouă Arcade de lângă Ella a fost construit doar din piatră, cărămidă și ciment, fără nicio bucată de oțel. O poveste populară spune că oțelul comandat pentru el a fost luat pentru război în Primul Război Mondial, așa că meșterii locali au găsit altă soluție.',
      activities: {
        1: { title: 'Trenul de la Kandy la Ella', description: 'Aproximativ șapte ore printre plantații de ceai, cascade și dealuri în ceață. Rezervă din timp un loc sau mergi cu localnicii la clasa a doua, cu ușile deschise.' },
        2: { title: 'Podul cu Nouă Arcade', description: 'Mergi prin plantațiile de ceai până la podul de piatră și așteaptă să treacă un tren albastru - orarul e afișat la căsuțele de ceai din apropiere.' },
        3: { title: 'Little Adam\'s Peak', description: 'O drumeție ușoară de aproximativ o oră prin plantații de ceai, până la un vârf cu priveliște spre Ella Gap - perfectă la răsărit.' },
        4: { title: 'Vizită la o fabrică de ceai', description: 'Vezi cum frunzele verzi culese de mână sunt ofilite, rulate și uscate până devin ceai de Ceylon, apoi gustă o ceașcă proaspătă cu priveliște spre dealuri.' },
        5: { title: 'Cascada Ravana', description: 'O cascadă înaltă într-un defileu împădurit, chiar lângă Ella, legată de legenda regelui Ravana din Ramayana.' },
      },
      gallery: ['Trenul Kandy - Ella', 'Plantații de ceai'],
    },
    galle: {
      name: 'Galle și coasta de sud',
      description: 'Un oraș-cetate colonial la malul mării, cu străzi de case vechi, cafenele și magazine între ziduri, și o coastă cu golfuri aurii, valuri pentru surf și plaje cu țestoase.',
      funFact: 'Fortul Galle a fost început de portughezi în secolul al XVI-lea și reconstruit de olandezi în secolul al XVII-lea. În 2004, zidurile lui groase au protejat orașul vechi de tsunamiul care a distrus mare parte din orașul nou de dincolo de ele.',
      activities: {
        1: { title: 'Fortul Galle la apus', description: 'Plimbă-te pe zidurile fortului până la far și privește cum apune soarele peste Oceanul Indian, în timp ce copiii joacă cricket pe metereze.' },
        2: { title: 'Mirissa și Coconut Tree Hill', description: 'Un orășel de plajă cu un deal faimos acoperit de palmieri pe un promontoriu și excursii cu barca pentru a vedea balene albastre între noiembrie și aprilie.' },
        3: { title: 'Surf la Weligama', description: 'Un golf larg și liniștit, cu valuri blânde, perfect pentru prima lecție de surf.' },
        4: { title: 'Pescarii pe picioroange din Koggala', description: 'Pescari cocoțați pe stâlpi de lemn în apa puțin adâncă, o imagine din vremurile de demult ale coastei de sud - cel mai frumos la răsărit sau la apus.' },
        5: { title: 'Safari cu leoparzi în Yala', description: 'Mai la est, Parcul Național Yala are una dintre cele mai mari densități de leoparzi din lume, alături de elefanți, crocodili și urși buzați.' },
      },
      gallery: ['Fortul Galle', 'Plaja Mirissa'],
    },
  },
};

import type { DestinationTranslation } from '../../types';

// Romanian text for src/data/france.ts. Only texts that differ from English are listed.
// Places are keyed by slug, activities by rank and gallery captions follow the English order.
export const france: DestinationTranslation = {
  name: 'Franța',
  tagline: 'Alsacia ca din povești, orașul iubirii, strălucirea Rivierei și o insulă sălbatică în mijlocul mării.',
  description:
    'Franța în toate stările ei: sate cu case din bârne și târguri de Crăciun în Alsacia, magia Parisului, orășele galbene ca lămâia și golfuri turcoaz pe Coasta de Azur, iahturile din Saint-Tropez, turlele gotice din Rouen și frumusețea Corsicii, unde munții se întâlnesc cu marea.',
  bestTimeToVisit:
    'Aprilie - iunie și septembrie - octombrie pentru orașe și litoral (blând, mai puțină aglomerație); iulie - august pentru plaje și Corsica; sfârșitul lui noiembrie - decembrie pentru târgurile de Crăciun din Alsacia',
  places: {
    alsace: {
      description: 'Case colorate din bârne, canale pline de flori și sate viticole în Alsacia, aproape de granița cu Germania.',
      funFact: 'Colmar este orașul natal al lui Frédéric Auguste Bartholdi, sculptorul Statuii Libertății - o replică de 12 metri te întâmpină la intrarea de nord în oraș.',
      activities: {
        1: { title: 'Mica Veneție din Colmar', description: 'Case în culori pastel de-a lungul canalului Lauch - ia o bărcuță cu fund plat sau plimbă-te pe jos la apus.' },
        2: { title: 'Petite France în Strasbourg', description: 'Casele din bârne ale tăbăcarilor, poduri acoperite și ecluze în orașul vechi, sit al patrimoniului mondial UNESCO.' },
        3: { title: 'Catedrala din Strasbourg', description: 'O capodoperă din gresie roz, cu un ceas astronomic care prinde viață în fiecare zi la 12:30.' },
        4: { title: 'Drumul Vinului din Alsacia', description: 'Riquewihr, Eguisheim și Kaysersberg: sate ca din cărțile de povești, cu degustări de Riesling și Gewurztraminer.' },
        5: { title: 'Târgurile de Crăciun', description: 'De la sfârșitul lui noiembrie toată regiunea strălucește de lumini, vin fiert și turtă dulce.' },
      },
      gallery: ['Case din bârne', 'Podgoriile din Alsacia'],
    },
    paris: {
      description: 'Orașul luminilor și al iubirii: bulevarde largi, terase de cafenea, muzee de renume mondial și Turnul Eiffel sclipind noaptea.',
      funFact: 'Turnul Eiffel crește vara cu până la 15 cm, pentru că fierul se dilată la căldură. Trebuia să stea în picioare doar 20 de ani după Expoziția Universală din 1889.',
      activities: {
        1: { title: 'Turnul Eiffel sclipind', description: 'Timp de cinci minute la fiecare oră după lăsarea întunericului turnul sclipește - privește-l de la Trocadéro sau dintr-o croazieră pe Sena.' },
        2: { title: 'Luvrul și Muzeul d\'Orsay', description: 'Mona Lisa, apoi impresioniștii într-o fostă gară. Rezervă din timp bilete cu oră fixă.' },
        3: { description: 'Sacré-Coeur, pictorii din Place du Tertre și cea mai frumoasă priveliște la apus peste acoperișuri.' },
        4: { title: 'Le Marais și un picnic pe malul Senei', description: 'Buticuri, falafel pe Rue des Rosiers, apoi brânză, o baghetă și vin pe malul râului.' },
        5: { title: 'Excursie de o zi la Versailles', description: 'Galeria Oglinzilor și grădinile Mariei Antoaneta, la 40 de minute cu trenul.' },
      },
      gallery: ['Paris', 'Străzile Parisului'],
    },
    'cote-d-azur': {
      name: 'Coasta de Azur (Menton, Nisa, Villefranche)',
      description: 'Riviera Franceză la cel mai fermecător nivel: orașul vechi, colorat ca lămâia, din Menton, faleza din Nisa și golful din Villefranche-sur-Mer.',
      funFact: 'Promenade des Anglais din Nisa poartă numele turiștilor englezi veniți la iernat, care au plătit prima alee de pe malul mării în anii 1820. Menton își sărbătorește lămâile cu un uriaș Festival al Lămâii în fiecare februarie.',
      activities: {
        1: { title: 'Orașul vechi din Menton', description: 'Ulițe abrupte cu case portocalii și galbene care urcă spre Bazilica Saint-Michel, chiar înainte de granița cu Italia.' },
        2: { title: 'Promenade des Anglais și Nisa veche', description: 'Plimbă-te pe faleză, apoi prin piața de flori de pe Cours Saleya și gustă socca (clătită din năut) în orașul vechi.' },
        3: { title: 'Dealul Castelului din Nisa', description: 'Urcă (sau ia liftul) pentru priveliștea clasică peste Baie des Anges.' },
        4: { description: 'Un sat pescăresc în culori pastel, pe unul dintre cele mai adânci golfuri naturale din Mediterana - înoată, apoi ia prânzul lângă port.' },
        5: { title: 'Cu trenul de-a lungul coastei', description: 'Trenul local leagă Nisa, Villefranche, Monaco și Menton pe malul mării - simplu și ieftin.' },
      },
      gallery: ['Golf pe Riviera', 'Orașul vechi din Menton'],
    },
    'saint-tropez': {
      description: 'Un mic port pescăresc devenit legendă: super-iahturi, case în culori pastel, plaje aurii și prânzuri lungi provensale.',
      funFact: 'Saint-Tropez a fost un sat pescăresc liniștit până când filmul din 1956 „Și Dumnezeu a creat femeia”, cu Brigitte Bardot, l-a transformat în cel mai glamuros loc de pe Riviera.',
      activities: {
        1: { title: 'Portul Vechi la apus', description: 'Privește iahturile intrând în port de pe o terasă, cu pictorii care își montează șevaletele pe chei.' },
        2: { title: 'Plaja Pampelonne', description: 'Cinci kilometri de nisip auriu, cu cluburi de plajă celebre și porțiuni publice mai liniștite.' },
        3: { title: 'Citadela și La Ponche', description: 'Urcă la fortăreața din secolul al XVII-lea pentru priveliște, apoi plimbă-te prin vechiul cartier al pescarilor.' },
        4: { title: 'Piața din Place des Lices', description: 'Marțea și sâmbăta dimineața: produse provensale, apoi o partidă de petanque sub platani.' },
        5: { title: 'Poteca de coastă', description: 'Sentier du littoral trece pe lângă golfulețe ascunse și pini - ia-ți costumul de baie.' },
      },
      gallery: ['Portul din Saint-Tropez', 'Plaja Pampelonne'],
    },
    rouen: {
      description: 'Capitala medievală a Normandiei: o catedrală gotică, străduțe strâmbe cu case din bârne și povestea Ioanei d\'Arc.',
      funFact: 'Claude Monet a pictat fațada Catedralei din Rouen de peste 30 de ori, ca să surprindă cum o schimbă lumina la diferite ore. Ioana d\'Arc a fost judecată și arsă pe rug la Rouen în 1431.',
      activities: {
        1: { title: 'Catedrala din Rouen', description: 'Catedrala pictată iar și iar de Monet - vara, noaptea, pe fațada ei este proiectat un spectacol de lumini.' },
        2: { description: 'Un ceas astronomic renascentist așezat într-o arcadă deasupra străzii principale; poți urca în clopotniță.' },
        3: { title: 'Piața Veche', description: 'Locul unde a murit Ioana d\'Arc, astăzi cu o biserică modernă spectaculoasă și restaurante pline de viață.' },
        4: { title: 'Orașul vechi cu case din bârne', description: 'Rue du Gros-Horloge, Rue Eau-de-Robec și Aître Saint-Maclou, un cimitir medieval al victimelor ciumei.' },
        5: { title: 'Excursie de o zi la Giverny sau Étretat', description: 'Grădina cu nuferi a lui Monet sau falezele albe și arcadele de pe coasta Normandiei.' },
      },
      gallery: ['Rouen-ul vechi', 'Catedrala din Rouen'],
    },
    corsica: {
      description: '„Insula Frumuseții”: munți de granit care coboară în apă turcoaz, plaje sălbatice și sate mândre cocoțate pe dealuri.',
      funFact: 'Napoleon Bonaparte s-a născut la Ajaccio, în Corsica, în 1769. Pe insulă se află și GR20, considerat adesea cel mai dificil traseu de drumeție pe distanțe lungi din Europa.',
      activities: {
        1: { description: 'Un oraș vechi pe faleze albe, suspendat deasupra mării - ia o excursie cu barca să-l vezi de jos.' },
        2: { title: 'Plajele Palombaggia și Santa Giulia', description: 'Nisip fin, pini și apă mică, limpede ca cristalul, în sudul insulei.' },
        3: { description: 'Faleze de granit roșu deasupra Golfului Porto, sit UNESCO - mergi cu mașina sau pe jos la apus.' },
        4: { title: 'O etapă din GR20', description: 'Sau o plimbare mai ușoară spre lacuri montane și piscine naturale în valea Restonica.' },
        5: { title: 'Ajaccio și mâncarea corsicană', description: 'Locul nașterii lui Napoleon, apoi cârnați figatellu, brânză brocciu și prăjitură cu castane.' },
      },
      gallery: ['Munții Corsicii', 'Golfulețe turcoaz'],
    },
  },
};

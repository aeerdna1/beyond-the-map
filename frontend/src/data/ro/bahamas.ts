import type { DestinationTranslation } from '../../types';

// Romanian text for src/data/bahamas.ts. Only texts that differ from English are listed.
// Places are keyed by slug, activities by rank and gallery captions follow the English order.
export const bahamas: DestinationTranslation = {
  tagline: 'Porci care înoată, plaje cu nisip roz și cea mai limpede apă turcoaz pe care o vei vedea vreodată.',
  description:
    'Bahamas sunt o mulțime de aproximativ 700 de insule și insulițe între Florida și Cuba, înconjurate de o apă atât de limpede și de albastră încât astronauții o recunosc din spațiu. Stai câteva zile în animatul Nassau, apoi mergi cu barca sau cu un avion mic spre Out Islands: porcii care înoată și bancurile de nisip din Exuma, plajele roz din Harbour Island, gropile albastre, recifele și satele de pescari liniștite unde nimeni nu se grăbește.',
  bestTimeToVisit:
    'Mijlocul lui decembrie - aprilie pentru vreme uscată și însorită și mare liniștită (perioada cea mai căutată și cea mai scumpă); mai și noiembrie sunt calde, mai liniștite și mai ieftine; iunie - noiembrie este sezonul uraganelor, cu riscul cel mai mare în august - octombrie',
  places: {
    'nassau-and-paradise-island': {
      name: 'Nassau și Paradise Island',
      description: 'Capitala colorată de pe insula New Providence, cu clădiri coloniale în culori pastelate, un port plin de viață, chioșcuri cu pește prăjit și, chiar peste pod, stațiunile și plajele de pe Paradise Island.',
      funFact: 'La începutul anilor 1700, Nassau era capitala unei „Republici a Piraților”: timp de aproximativ zece ani, pirați celebri precum Barbă Neagră și-au avut baza aici, până când în 1718 a sosit un guvernator care le-a oferit iertarea regelui.',
      activities: {
        1: { title: 'Cable Beach și plajele de pe Paradise Island', description: 'Începe cu lunga fâșie albă a plajei Cable Beach, apoi treci pe Paradise Island la Cabbage Beach și la Paradise Beach, mai liniștită și mai retrasă.' },
        2: { title: 'Arawak Cay Fish Fry', description: 'Un șir de chioșcuri colorate unde localnicii vin pentru cracked conch, salată de scoici conch făcută sub ochii tăi, pește prăjit și o bere Kalik rece.' },
        3: { title: 'Queen\'s Staircase și Fort Fincastle', description: '66 de trepte tăiate de mână în calcar în anii 1790, care urcă la un fort mic cu priveliște peste oraș și port.' },
        4: { title: 'Rose Island cu barca', description: 'O plimbare scurtă cu barca din Nassau până la o insulă liniștită cu bancuri de nisip, apă turcoaz puțin adâncă și snorkeling la recif.' },
        5: { title: 'Centrul vechi și distileria John Watling\'s', description: 'Plimbă-te pe străzile pastelate din centru și prin Straw Market, apoi gustă rom local într-un conac din secolul al XVIII-lea.' },
      },
      gallery: ['Plajele de pe Paradise Island', 'Străzile pastelate din Nassau'],
    },
    exumas: {
      name: 'Insulele Exuma',
      description: 'Un lanț de peste 360 de insule și insulițe cu cea mai faimoasă apă din Bahamas: nenumărate nuanțe de turcoaz, bancuri de nisip alb care apar la reflux și porcii care înoată, cei originali.',
      funFact: 'Nimeni nu știe sigur cum au ajuns porcii pe Big Major Cay: o poveste spune că i-au lăsat acolo niște marinari care voiau să se întoarcă după ei, alta că au înotat până la mal după un naufragiu. Azi înoată spre fiecare barcă ce sosește, în speranța unei gustări.',
      activities: {
        1: { title: 'Porcii care înoată de pe Big Major Cay', description: 'Intră în apa puțin adâncă de la Pig Beach în timp ce porcii înoată spre barca ta să te întâmpine - un clasic al Bahamasului, amuzant și de neuitat.' },
        2: { title: 'Thunderball Grotto', description: 'Înoată cu masca într-o insulă de calcar goală pe dinăuntru, unde lumina soarelui cade prin găurile din tavan peste peștii tropicali - aici s-au filmat scene din două filme cu James Bond.' },
        3: { title: 'Iguanele de pe Allan\'s Cay', description: 'Cunoaște rarele iguane de stâncă din Bahamas, care trăiesc doar pe câteva insulițe și se încălzesc la soare pe plajă când sosesc bărcile.' },
        4: { title: 'Bancuri de nisip și rechini-doică la Compass Cay', description: 'Plimbă-te pe bancuri de nisip în mijlocul mării, apoi înoată cu blânzii rechini-doică ce se adună în jurul debarcaderului.' },
        5: { title: 'Exuma Cays Land and Sea Park', description: 'Primul parc terestru și marin din lume, o zonă protejată de recife neatinse, insulițe și poteci, la care se ajunge doar cu barca.' },
      },
      gallery: ['Apa turcoaz din Exuma', 'O insuliță pustie'],
    },
    'harbour-island-and-eleuthera': {
      name: 'Harbour Island și Eleuthera',
      description: 'O insulă lungă și îngustă cu plaje liniștite, faleze și plantații de ananas, iar lângă ea micuța Harbour Island, cu căsuțe în culori de bomboane, mașinuțe de golf în loc de mașini și o celebră plajă roz.',
      funFact: 'Plaja de pe Harbour Island își datorează culoarea roz delicată foraminiferelor, niște viețuitoare marine microscopice cu cochilii roșii sau roz aprins, pe care valurile le aduc la mal și care se amestecă cu nisipul alb.',
      activities: {
        1: { title: 'Pink Sands Beach', description: 'Cinci kilometri de nisip roz pal și apă turcoaz liniștită pe partea dinspre ocean a insulei Harbour Island, cea mai frumoasă în lumina blândă a dimineții.' },
        2: { title: 'Dunmore Town cu mașinuța de golf', description: 'Închiriază o mașinuță de golf și plimbă-te prin cel mai vechi oraș din Bahamas, pe lângă căsuțe de lemn pastelate, garduri albe și bougainvillea.' },
        3: { title: 'Glass Window Bridge', description: 'O fâșie îngustă de stâncă pe Eleuthera, de unde vezi de o parte Atlanticul de un albastru adânc și de cealaltă apa turcoaz și liniștită a golfului Bight of Eleuthera.' },
        4: { title: 'Queen\'s Baths', description: 'Piscine naturale în stâncile de lângă ocean, încălzite de soare și umplute de valuri - cel mai bine la reflux, într-o zi fără vânt.' },
        5: { title: 'Ananas și Gregory Town', description: 'Eleuthera a crescut cândva ananas pentru toată lumea. Gustă unul proaspăt, sau romul de ananas, în satul de pe deal Gregory Town.' },
      },
      gallery: [null, null],
    },
    andros: {
      description: 'Cea mai mare și mai sălbatică insulă din Bahamas: mangrove, păduri de pin și canale în interior, și una dintre cele mai lungi bariere de corali din lume chiar lângă coasta de est.',
      funFact: 'Bariera de corali din Andros se întinde pe aproximativ 225 km, una dintre cele mai lungi din lume. Imediat după ea, fundul mării coboară în Tongue of the Ocean, o groapă oceanică de aproape 2 km adâncime.',
      activities: {
        1: { title: 'Scufundări și snorkeling la bariera de corali', description: 'Grădini de corali, broaște țestoase și pești de recif în apă puțin adâncă, și scufundări spectaculoase de-a lungul peretelui unde reciful coboară în adâncul albastru.' },
        2: { title: 'Gropile albastre', description: 'Andros are mai multe gropi albastre (blue holes) decât oriunde altundeva pe Pământ: bazine adânci, rotunde, de un albastru închis, în pădure și în mare. Fă o baie în Captain Bill\'s Blue Hole.' },
        3: { title: 'Pescuit de bonefish în apele puțin adânci', description: 'Andros este numită capitala mondială a pescuitului de bonefish. Ieși cu un ghid local în lagunele puțin adânci și încearcă pescuitul „prinde și eliberează”.' },
        4: { title: 'Caiac printre mangrove', description: 'Vâslește pe canale liniștite printre mangrove, pline de pui de pește, păsări și, din când în când, câte un rechin mic.' },
        5: { title: 'Batik Androsia', description: 'Vizitează atelierul unde se imprimă de mână țesăturile colorate Androsia, cu motive inspirate de insulă.' },
      },
      gallery: ['Mangrovele din Andros', 'O groapă albastră'],
    },
  },
};

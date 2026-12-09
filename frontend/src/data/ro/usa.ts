import type { DestinationTranslation } from '../../types';

// Romanian text for src/data/usa.ts. Only texts that differ from English are listed.
// Places are keyed by slug, activities by rank and gallery captions follow the English order.
export const usa: DestinationTranslation = {
  name: 'SUA',
  tagline: 'Canioane de piatră roșie, nopți de neon în Las Vegas, plajele din Miami și siluetele orașelor New York și Seattle.',
  description:
    'SUA sunt un road trip care abia așteaptă să înceapă: canioane înguste care strălucesc și râul Colorado în Arizona, luminile din Las Vegas, plajele Art Deco din Miami, energia New Yorkului, istoria americană în Philadelphia și Washington, D.C., cafeaua și munții din Seattle și apusurile din Los Angeles.',
  bestTimeToVisit:
    'Aprilie - mai și septembrie - octombrie sunt cele mai bune aproape peste tot; vara este ideală în Seattle, dar adesea peste 40°C în Arizona și Nevada; iarna este perfectă pentru Miami, blândă în Los Angeles și friguroasă în New York',
  places: {
    'arizona-nevada': {
      name: 'Arizona și Nevada',
      description: 'Marele road trip prin deșertul din sud-vestul Americii: canioane înguste care strălucesc portocaliu, râul Colorado curbându-se în jurul unei stânci, valuri de gresie și neonul din Las Vegas. Page este baza perfectă, la aproximativ 4 ore și jumătate cu mașina de Las Vegas.',
      funFact: 'Arizona nu trece la ora de vară, dar Națiunea Navajo - unde se află Antelope Canyon - trece. Din martie până în noiembrie, un tur pe teritoriul Navajo poate fi cu o oră înaintea orașului Page, așa că verifică mereu după ce oră este rezervarea ta.',
      activities: {
        1: { description: 'Un canion îngust săpat de apă în gresie portocalie, pe pământ Navajo, care se vizitează doar cu un ghid Navajo. În Upper Antelope, în jurul prânzului cad raze de lumină până pe fundul canionului (cel mai bine aprilie - septembrie); Lower Antelope este mai îngust, cu scări și trepte. Rezervă cu câteva săptămâni înainte.' },
        2: { description: 'Râul Colorado face o potcoavă perfectă la 300 de metri sub marginea stâncii. O plimbare ușoară de 2,4 km dus-întors de la parcare - mergi la răsărit sau la apus și stai departe de marginea fără balustradă.' },
        3: { description: 'Dungi unduite de gresie roșie și albă în Vermilion Cliffs, la granița dintre Arizona și Utah. Sunt permiși doar 64 de excursioniști pe zi, aleși prin loterie pe recreation.gov, iar traseul de 10 km nu este marcat - ia multă apă cu tine.' },
        4: { title: 'Page și lacul Powell', description: 'Un orășel construit în 1957 pentru muncitorii de la barajul Glen Canyon. Mergi cu caiacul pe lacul Powell până în capătul inundat al Antelope Canyon sau cu barca printre pereții roșii ai canionului.' },
        5: { description: 'Plimbă-te seara pe Strip, privește fântânile arteziene de la Bellagio, vezi un spectacol și treci pe vechea stradă Fremont - apoi evadează la stâncile roșii din Red Rock Canyon sau la barajul Hoover, ambele la mai puțin de o oră distanță.' },
      },
      gallery: [null, null],
    },
    miami: {
      description: 'Apă turcoaz, hoteluri Art Deco în culori pastelate, cafea cubaneză și artă stradală - un oraș care pare pe jumătate american, pe jumătate latino-american.',
      funFact: 'Miami este singurul mare oraș din SUA fondat de o femeie: Julia Tuttle, care l-a convins pe magnatul căilor ferate Henry Flagler să-și aducă trenul spre sud în 1896.',
      activities: {
        1: { title: 'South Beach și Ocean Drive', description: 'Nisip alb, foișoare colorate ale salvamarilor și o promenadă mărginită de hoteluri Art Deco pastelate din anii 1930 - cea mai frumoasă seara, când se aprind neoanele.' },
        2: { description: 'Foste depozite acoperite cu picturi murale uriașe ale artiștilor stradali din toată lumea, înconjurate de galerii, berării și cafenele.' },
        3: { description: 'Plimbă-te pe Calle Ocho pentru un cafecito și un sandviș cubanez, privește bătrânii jucând domino în parcul Máximo Gómez și încheie seara cu salsa live.' },
        4: { title: 'Cu barca airboat prin Everglades', description: 'La aproximativ o oră distanță, un uriaș „râu de iarbă” peste care aluneci cu barca și vezi aligatori, broaște țestoase și stârci.' },
        5: { title: 'Road trip până la Key West', description: 'Autostrada Overseas sare din insulă în insulă peste Florida Keys pe 42 de poduri, printre care Seven Mile Bridge - oprește-te să faci snorkeling, apoi privește apusul din Mallory Square.' },
      },
      gallery: [null, 'Cartierul Art Deco'],
    },
    'new-york': {
      description: 'Orașul care nu doarme niciodată: zgârie-nori, taxiuri galbene, Broadway, muzee de talie mondială și o altă atmosferă în fiecare cartier.',
      funFact: 'Central Park este mai mare decât întreaga țară Monaco. A fost proiectat în anii 1850, iar fiecare deal, lac și stâncă din el a fost așezat de mâna omului - aproape nimic nu este natural.',
      activities: {
        1: { description: 'Închiriază o bicicletă sau o barcă cu vâsle, găsește fântâna Bethesda și Strawberry Fields și fă un picnic pe Sheep Meadow, cu zgârie-norii de jur împrejur.' },
        2: { title: 'Statuia Libertății și Ellis Island', description: 'Ia feribotul până la Statuia Libertății și pe insula unde au sosit 12 milioane de imigranți. Pentru o priveliște gratuită, ia în schimb feribotul spre Staten Island.' },
        3: { title: 'Podul Brooklyn și DUMBO', description: 'Traversează podul pe jos din Manhattan dis-de-dimineață, apoi fă fotografia clasică a podului Manhattan de pe Washington Street din DUMBO.' },
        4: { title: 'Orașul de sus', description: 'Top of the Rock oferă cea mai bună priveliște spre Empire State Building; Summit One Vanderbilt are podele de sticlă și camere cu oglinzi. Mergi chiar înainte de apus.' },
        5: { title: 'Broadway și Times Square', description: 'Vezi un musical pe Broadway - chioșcul TKTS din Times Square vinde bilete reduse pentru aceeași zi - apoi plimbă-te seara printre luminile din Times Square.' },
      },
      gallery: ['Zgârie-norii din Manhattan', null],
    },
    philadelphia: {
      description: 'Locul în care s-au născut Statele Unite: străzi din cărămidă, case coloniale, un clopot crăpat celebru, treptele lui Rocky și cele mai bune cheesesteak-uri din țară.',
      funFact: 'Philadelphia a fost capitala Statelor Unite timp de zece ani (1790 - 1800), cât timp se construia Washington, D.C. Atât Declarația de Independență, cât și Constituția au fost semnate în Independence Hall.',
      activities: {
        1: { title: 'Independence Hall și Clopotul Libertății', description: 'Vezi sala în care a fost semnată Declarația de Independență în 1776 (bilete gratuite cu oră fixă), apoi celebrul clopot crăpat de peste drum.' },
        2: { title: 'Treptele lui Rocky', description: 'Urcă în fugă cele 72 de trepte ale Muzeului de Artă din Philadelphia ca Rocky Balboa, fă o poză cu statuia lui - apoi intră să vezi una dintre cele mai bune colecții de artă din SUA.' },
        3: { title: 'Reading Terminal Market și cheesesteak', description: 'O piață acoperită uriașă din 1893, cu brutari amish și mâncare locală, apoi marea dezbatere despre cheesesteak: Pat\'s sau Geno\'s, în South Philly?' },
        4: { description: 'Căsuțe mici din cărămidă cu jardiniere pe cea mai veche stradă din America pe care încă locuiesc oameni, din 1702.' },
        5: { title: 'Magic Gardens și picturile murale', description: 'O clădire întreagă acoperită cu mozaicuri din cioburi de faianță, oglinzi și sticle - și peste 4.000 de picturi murale în tot orașul, cea mai mare colecție de artă în aer liber din țară.' },
      },
      gallery: ['Orașul vechi din Philadelphia', 'Muzeul de Artă din Philadelphia'],
    },
    'washington-dc': {
      description: 'Capitala SUA: monumente din marmură albă, Capitoliul și Casa Albă și unele dintre cele mai bune muzee din lume - majoritatea gratuite.',
      funFact: 'Cireșii japonezi din jurul Tidal Basin au fost un cadou de la primarul orașului Tokyo în 1912. Au fost plantați peste 3.000 și înfloresc doar o săptămână sau două, de obicei la sfârșitul lui martie sau începutul lui aprilie.',
      activities: {
        1: { title: 'National Mall noaptea', description: 'Mergi de la Capitoliu la Monumentul Washington și la Memorialul Lincoln, pe lângă Reflecting Pool - monumentele sunt luminate și mult mai liniștite după lăsarea întunericului.' },
        2: { title: 'Muzeele Smithsonian', description: 'Toate gratuite: Muzeul Aerului și Spațiului, Muzeul de Istorie Naturală cu diamantul Hope și emoționantul Muzeu de Istorie și Cultură Afro-Americană.' },
        3: { title: 'Capitoliul și Biblioteca Congresului', description: 'Rezervă un tur gratuit al Capitoliului, apoi treci prin tunel până la Biblioteca Congresului, cu una dintre cele mai frumoase săli de lectură din lume.' },
        4: { title: 'Casa Albă', description: 'Vezi-o din Lafayette Square, pe latura de nord, sau de pe Ellipse, pe latura de sud. Turul în interior trebuie cerut cu luni înainte, prin ambasada ta dacă nu ești cetățean american.' },
        5: { title: 'Georgetown și cireșii în floare', description: 'Străzi pietruite, case înșiruite și aleea de pe malul canalului în Georgetown - iar primăvara, o plimbare în jurul Tidal Basin, pe sub cireșii înfloriți.' },
      },
      gallery: ['Memorialul Lincoln', 'Cireși înfloriți la Tidal Basin'],
    },
    seattle: {
      description: 'Un oraș verde pe malul apei, între munți înzăpeziți: o piață celebră, Space Needle, feriboturi peste Puget Sound și muntele Rainier la orizont.',
      funFact: 'Seattle este cunoscut pentru ploaie, dar de fapt primește într-un an mai puțină ploaie decât New York sau Miami. Doar că plouă des, mărunt - localnicii rareori își mai iau umbrela.',
      activities: {
        1: { description: 'O piață din 1907 în care vânzătorii de pește aruncă somonii peste tejghea, cu tarabe de flori, zidul cu gumă de mestecat și cea mai veche cafenea Starbucks încă deschisă.' },
        2: { title: 'Space Needle și Chihuly Garden and Glass', description: 'Turnul Expoziției Universale din 1962, cu o podea rotativă de sticlă, iar alături o grădină cu sculpturi colorate din sticlă de Dale Chihuly.' },
        3: { title: 'Cu feribotul pe Bainbridge Island', description: 'O traversare de 35 de minute cu cea mai bună priveliște spre oraș și, într-o zi senină, spre muntele Rainier - apoi o plimbare și prânzul în satul de pe insulă.' },
        4: { title: 'Parcul Național Mount Rainier', description: 'La aproximativ două ore distanță: un vulcan acoperit de ghețari, cu pajiști pline de flori sălbatice în iulie și august în zona Paradise.' },
        5: { title: 'Kerry Park și trolul din Fremont', description: 'Priveliștea ca de carte poștală spre Space Needle cu muntele Rainier în spate, din Kerry Park la apus, și un trol uriaș care strivește o mașină sub un pod în Fremont.' },
      },
      gallery: ['Malul apei în Seattle', 'Muntele Rainier'],
    },
    'los-angeles': {
      description: 'Palmieri, plaje și Hollywood: un oraș uriaș și însorit, în care studiourile de film, plajele de surf și drumețiile prin canioane sunt la doar câțiva pași cu mașina.',
      funFact: 'Semnul Hollywood a fost ridicat în 1923 ca reclamă pentru un cartier nou de case și scria „HOLLYWOODLAND”. Ultimele patru litere au fost scoase în 1949.',
      activities: {
        1: { title: 'Observatorul Griffith și semnul Hollywood', description: 'Intrare gratuită, priveliște peste tot orașul și cea mai bună vedere spre semnul Hollywood - vino la apus, apoi rămâi să privești prin telescoape.' },
        2: { title: 'Santa Monica și Venice Beach', description: 'Cheiul cu roata panoramică, apoi închiriază o bicicletă și mergi de-a lungul plajei până la skaterii și artiștii stradali din Venice și canalele lui liniștite.' },
        3: { description: 'Caută-ți vedetele preferate pe Hollywood Boulevard și amprentele palmelor din fața TCL Chinese Theatre - sau fă un tur al studiourilor Warner Bros. sau Universal.' },
        4: { description: 'Artă gratuită, grădini și clădiri albe pe un deal, cu Irișii lui Van Gogh și o priveliște de la munți până la ocean.' },
        5: { description: 'Mergi pe Pacific Coast Highway până la plaja El Matador, cu stânci în mare și arcade de piatră - unul dintre cele mai frumoase locuri din California pentru a privi apusul.' },
      },
      gallery: ['Coasta din Malibu', 'Priveliștea de la Observatorul Griffith'],
    },
  },
};

import type { DestinationTranslation } from '../../types';

// Romanian text for src/data/switzerland.ts. Only texts that differ from English are listed.
// Places are keyed by slug, activities by rank and gallery captions follow the English order.
export const switzerland: DestinationTranslation = {
  name: 'Elveția',
  tagline: 'Văi cu cascade, Matterhorn, lacuri turcoaz și trenuri care urcă până în nori.',
  description:
    'Elveția înseamnă Alpii la perfecțiune: o vale cu 72 de cascade la Lauterbrunnen, vârful Eiger deasupra Grindelwaldului, satul fără mașini Zermatt sub Matterhorn, Interlaken între două lacuri turcoaz și podurile medievale din Lucerna - toate legate prin unele dintre cele mai spectaculoase trasee feroviare din lume.',
  bestTimeToVisit:
    'Iunie - septembrie pentru drumeții, lacuri și trenuri montane; sfârșitul lui mai - iunie pentru cascade la debit maxim; decembrie - martie pentru schi și sate înzăpezite',
  places: {
    'lauterbrunnen-grindelwald': {
      name: 'Lauterbrunnen și Grindelwald',
      description: 'Două sate din regiunea Jungfrau: o vale adâncă și verde, plină de cascade, și un sat de munte la poalele vârfului Eiger.',
      funFact: 'Valea Lauterbrunnen are 72 de cascade. J.R.R. Tolkien a făcut drumeții aici în 1911 și se spune că valea i-a inspirat Rivendell din Stăpânul Inelelor.',
      activities: {
        1: { title: 'Cascadele Staubbach și Trümmelbach', description: 'Treci prin spatele cascadei Staubbach, înaltă de 297 de metri, apoi vezi zece cascade glaciare care tună în interiorul muntelui la Trümmelbach.' },
        2: { title: 'Jungfraujoch - Acoperișul Europei', description: 'Cea mai înaltă gară din Europa (3.454 m), cu un palat de gheață și priveliște peste ghețarul Aletsch. Mergi într-o zi senină.' },
        3: { title: 'Grindelwald First și lacul Bachalpsee', description: 'Pasarela First Cliff Walk agățată de stâncă, apoi o drumeție ușoară până la un lac în care se oglindesc vârfurile înzăpezite.' },
        4: { title: 'Mürren și Wengen', description: 'Sate fără mașini, pe stâncile de deasupra văii, la care ajungi cu telecabina sau cu trenul - perfecte pentru o după-amiază liniștită.' },
        5: { title: 'Traseul Eiger', description: 'O drumeție chiar sub celebrul Perete Nordic, de la Eigergletscher până la Alpiglen.' },
      },
      gallery: ['Valea Lauterbrunnen', 'Lacul Bachalpsee'],
    },
    zermatt: {
      description: 'Un sat de munte fără mașini, cu cabane de lemn, taxiuri electrice și Matterhornul înălțându-se deasupra fiecărei străzi.',
      funFact: 'În Zermatt nu sunt permise mașinile pe benzină - doar mici taxiuri electrice și trăsuri cu cai. Matterhornul (4.478 m) a fost cucerit prima dată în 1865, iar patru dintre cei șapte alpiniști au murit la coborâre.',
      activities: {
        1: { title: 'Trenul Gornergrat', description: 'Un tren cu cremalieră urcă la 3.089 m, cu priveliște spre Matterhorn și 29 de vârfuri de peste 4.000 m.' },
        2: { title: 'Traseul celor Cinci Lacuri', description: 'O drumeție ușoară pe lângă cinci lacuri montane - în Stellisee se oglindește celebrul Matterhorn într-o dimineață fără vânt.' },
        3: { description: 'Cea mai înaltă stație de telecabină din Europa (3.883 m), cu un palat de gheață și zăpadă chiar și vara.' },
        4: { title: 'Răsăritul pe Matterhorn', description: 'Privește vârful colorându-se în roz și auriu de pe podul Kirchbrücke, din centrul satului.' },
        5: { description: '„Cel mai lent expres din lume” - aproximativ 8 ore până la St. Moritz, peste 291 de poduri și prin 91 de tuneluri.' },
      },
      gallery: ['Matterhornul', 'Munte oglindit în lac'],
    },
    interlaken: {
      description: 'Capitala aventurii din Elveția, între lacurile turcoaz Thun și Brienz, cu vârfurile Jungfrau în fundal.',
      funFact: 'Numele Interlaken vine din latinescul „inter lacus” - „între lacuri”. Lacul Brienz își datorează culoarea turcoaz strălucitoare mâlului fin adus de ghețari.',
      activities: {
        1: { title: 'Parapantă deasupra Interlakenului', description: 'Un zbor în tandem de la Beatenberg, cu aterizare în mijlocul orașului și lacurile de o parte și de alta.' },
        2: { title: 'Harder Kulm la apus', description: 'Un funicular până la o platformă de belvedere deasupra ambelor lacuri și a vârfurilor Eiger, Mönch și Jungfrau.' },
        3: { title: 'Lacul Brienz și Iseltwald', description: 'Traversează cu vaporul lacul turcoaz până la micul sat Iseltwald și celebrul lui ponton.' },
        4: { title: 'Castelele de pe lacul Thun', description: 'O croazieră pe lângă castelele Oberhofen și Spiez, apoi o plimbare prin orașul vechi Thun.' },
        5: { description: 'Un tren cu cremalieră de epocă până la o grădină cu flori alpine și o plimbare pe creastă cu priveliște spre lacuri.' },
      },
      gallery: ['Lacul Brienz', 'Priveliștea de pe Harder Kulm'],
    },
    lucerne: {
      name: 'Lucerna',
      description: 'Un oraș ca de pe o carte poștală, pe malul unui lac înconjurat de munți: case pictate, un pod medieval de lemn și vapoare cu zbaturi.',
      funFact: 'Podul Capelei, construit în secolul al XIV-lea, este unul dintre cele mai vechi poduri acoperite din lemn din Europa. Mark Twain a numit Monumentul Leului din oraș „cea mai tristă și mai emoționantă bucată de piatră din lume”.',
      activities: {
        1: { title: 'Podul Capelei și orașul vechi', description: 'Traversează podul de lemn plin de flori, apoi plimbă-te prin piațetele cu fațade pictate.' },
        2: { title: 'Muntele Pilatus', description: 'Urcă cu cel mai abrupt tren cu cremalieră din lume și coboară cu telecabina - „Turul de Aur”.' },
        3: { title: 'Lacul Lucerna cu vaporul cu zbaturi', description: 'Un vapor istoric până la Vitznau sau Weggis, pe lângă sate și maluri verzi și abrupte.' },
        4: { title: 'Muntele Rigi', description: '„Regina Munților”, la care urci cu primul tren montan din Europa (1871), cu priveliște peste o mare de nori.' },
        5: { title: 'Monumentul Leului și zidul Musegg', description: 'Leul muribund sculptat în stâncă, apoi o plimbare pe vechile ziduri ale orașului, cu turnuri în care urci gratuit.' },
      },
      gallery: ['Lacul Lucerna', 'Orașul vechi din Lucerna'],
    },
  },
};

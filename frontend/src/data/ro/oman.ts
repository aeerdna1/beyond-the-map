import type { DestinationTranslation } from '../../types';

// Romanian text for src/data/oman.ts. Only texts that differ from English are listed.
// Places are keyed by slug, activities by rank and gallery captions follow the English order.
export const oman: DestinationTranslation = {
  tagline: 'Wadi-uri turcoaz, Marele Canion al Arabiei și miros de tămâie în souk-urile vechi.',
  description:
    'Omanul este Arabia în forma ei cea mai autentică: capitala albă și liniștită Muscat, la malul mării, bazine de smarald ascunse în canioane de deșert precum Wadi Shab, stâncile amețitoare de pe Jebel Shams și fortărețele și piețele din chirpici ale orașului Nizwa. Drumurile sunt excelente, oamenii sunt renumiți pentru ospitalitate, iar un 4x4 închiriat îți deschide toată țara.',
  bestTimeToVisit:
    'Octombrie - aprilie, cu zile însorite de 25-30°C și nopți răcoroase la munte; mai - septembrie este foarte cald (adesea peste 40°C), cu excepția sudului verde din jurul orașului Salalah, răcorit de muson',
  places: {
    muscat: {
      description: 'O capitală joasă și albă, întinsă între munți stâncoși și Golful Oman, cu o moschee impresionantă, o operă, o faleză la mare și unul dintre cele mai vechi souk-uri din Arabia.',
      funFact: 'Covorul din sala de rugăciune a Marii Moschei Sultan Qaboos a fost țesut de mână de aproximativ 600 de țesătoare timp de patru ani și are în jur de 1,7 miliarde de noduri - ani la rând a fost cel mai mare covor dintr-o singură bucată din lume.',
      activities: {
        1: { title: 'Marea Moschee Sultan Qaboos', description: 'Curți de marmură, un candelabru uriaș de cristal și faimosul covor. Vizitatorii sunt primiți dimineața (sâmbătă - joi); acoperă-ți brațele și picioarele, iar femeile își acoperă și părul.' },
        2: { title: 'Souk-ul Mutrah și faleza', description: 'Pierde-te pe străduțele cu tămâie, argint și condimente, apoi plimbă-te pe faleză la apus, când intră în port corăbiile dhow.' },
        3: { title: 'Muscatul vechi', description: 'Colorat Palatul Al Alam, străjuit de fortărețele portugheze Al Jalali și Mirani din secolul al XVI-lea, cocoțate pe stâncile de deasupra golfului.' },
        4: { title: 'Insulele Daymaniyat', description: 'O excursie cu barca într-un arhipelag protejat, pentru snorkeling deasupra coralilor, printre broaște țestoase, adesea cu delfini pe drum.' },
        5: { title: 'Opera Regală din Muscat', description: 'O clădire elegantă din piatră albă și lemn sculptat - fă turul ghidat sau îmbracă-te frumos pentru un spectacol de seară.' },
      },
      gallery: ['Faleza Mutrah', 'Marea Moschee Sultan Qaboos'],
    },
    'wadi-shab': {
      description: 'Un canion adânc de piatră deschisă la culoare, la aproximativ două ore sud de Muscat, unde o drumeție scurtă și o tură de înot prin bazine de smarald te duc la o cascadă ascunsă într-o peșteră.',
      funFact: 'La peștera cu cascadă de la capătul Wadi Shab se ajunge înotând printr-o fantă în stâncă exact cât să-ți încapă capul - înăuntru, apa cade cu vuiet în semiîntuneric.',
      activities: {
        1: { title: 'Traversarea cu barca și drumeția prin canion', description: 'O bărcuță te trece râul de la intrare, apoi urmează vreo 45 de minute de mers pe jos printre palmieri, canale vechi de apă și stânci. Poartă încălțăminte cu talpă aderentă.' },
        2: { title: 'Înot până la cascada ascunsă', description: 'Înoată prin bazine până la fanta îngustă și intră în peștera cu cascadă. Ia o pungă impermeabilă și haine de baie care acoperă umerii și genunchii pentru drum.' },
        3: { title: 'Bimmah Sinkhole', description: 'Un bazin turcoaz într-un crater de calcar, pe drumul dinspre Muscat - localnicii îi spun „groapa stelei căzătoare”. Perfect pentru o baie de dimineață.' },
        4: { title: 'Wadi Tiwi și plaja Fins', description: 'Urcă cu mașina prin Wadi Tiwi până la satele dintre palmieri și bananieri, apoi răcorește-te pe nisipul alb al plajei Fins, între stânci și apă turcoaz.' },
        5: { title: 'Țestoasele de la Ras al Jinz', description: 'Mai la sud, rezervația unde țestoasele verzi ies noaptea pe plajă să-și depună ouăle - alătură-te unui tur ghidat de noapte sau de la răsărit.' },
      },
      gallery: ['Bazinele din Wadi Shab', 'Pereții canionului'],
    },
    'jebel-shams': {
      description: 'Cel mai înalt munte din Oman și marginea Wadi Ghul, „Marele Canion al Arabiei”: un perete abrupt de aproape un kilometru, o potecă pe buza prăpastiei și nopți pline de stele. Pentru ultima porțiune de drum se recomandă un 4x4.',
      funFact: 'Jebel Shams înseamnă „Muntele Soarelui”: la aproximativ 3.000 m, este primul loc din Oman care prinde răsăritul. Iarna temperatura pe vârf poate coborî sub zero, în timp ce pe coastă rămâne peste 20°C.',
      activities: {
        1: { title: 'Balcony Walk (W6)', description: 'O potecă pe marginea canionului până la satul părăsit As Sab, construit sub o streașină a stâncii - cam 3 ore dus-întors, cu prăpastia chiar lângă tine.' },
        2: { title: 'Apus pe marginea canionului', description: 'Privește cum pereții Wadi Ghul se colorează în portocaliu și violet de pe punctele de belvedere de lângă margine, cu un termos de ceai karak.' },
        3: { title: 'O noapte sub stele', description: 'Dormi într-un resort montan sau cu cortul lângă margine: aproape deloc poluare luminoasă, Calea Lactee deasupra și o dimineață rece și senină.' },
        4: { title: 'Misfat al Abriyeen', description: 'Un sat din chirpici pe coasta muntelui, cu grădini de palmieri în terase udate de un vechi canal falaj - mergi în liniște, aici locuiesc oameni.' },
        5: { title: 'Orașul vechi Al Hamra', description: 'Unul dintre cele mai bine păstrate sate din chirpici din Oman, cu casa-muzeu Bait al Safah, unde guști cafea, curmale și pâine omaneză proaspătă.' },
      },
      gallery: ['Wadi Ghul, Marele Canion al Arabiei', 'Balcony Walk'],
    },
    nizwa: {
      description: 'Vechea capitală a Omanului interior, la poalele Munților Hajar: o fortăreață rotundă impunătoare, un souk plin de viață și oaze cu palmieri de curmale udate de canale vechi de peste o mie de ani.',
      funFact: 'Aflaj, canalele de irigație care udă și azi oazele din jurul orașului Nizwa, sunt patrimoniu mondial UNESCO din 2006 - unele duc apa de munte la câmpuri de mult peste o mie de ani.',
      activities: {
        1: { title: 'Fortăreața Nizwa', description: 'Urcă în uriașul turn rotund din secolul al XVII-lea pentru priveliștea peste palmieri și munți și caută capcanele ascunse în scări.' },
        2: { title: 'Târgul de capre de vineri', description: 'Vineri dis-de-dimineață, fermierii își plimbă caprele și vacile în cerc, în timp ce cumpărătorii își strigă ofertele - ajunge până la 7:30.' },
        3: { title: 'Souk-ul din Nizwa', description: 'Curmale de toate felurile, halwa omaneză lipicioasă cu șofran și apă de trandafiri, ceramică și khanjar-ul de argint, pumnalul curbat de pe steagul Omanului.' },
        4: { title: 'Fortul Bahla și Castelul Jabrin', description: 'O fortăreață masivă din chirpici aflată pe lista UNESCO și, la câțiva kilometri, elegantul Castel Jabrin, cu tavane pictate și pasaje secrete.' },
        5: { title: 'Jebel Akhdar', description: '„Muntele Verde” de deasupra orașului Nizwa: terase cu rodii, nuci și trandafiri (înfloriți în jurul lunii aprilie) și sate cocoțate pe stâncă. Pe drumul de urcare este obligatoriu un 4x4.' },
      },
      gallery: ['Fortăreața Nizwa', 'Oază cu palmieri lângă Nizwa'],
    },
  },
};

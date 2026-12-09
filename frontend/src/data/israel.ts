import type { Destination } from '../types';
import { img } from './img';

// Photos are generic placeholders (see img.ts) until they are replaced with your own.
export const israel: Destination = {
  slug: 'israel',
  name: 'Israel',
  flag: '\u{1F1EE}\u{1F1F1}',
  region: 'Asia',
  vibes: ['Culture', 'Beach', 'Nature'],
  tagline: 'Bauhaus beaches in Tel Aviv, 3,000 years of history in Jerusalem and a salty sea you float on.',
  description:
    'Israel packs a lot into a small country: the beaches, markets and nightlife of Tel Aviv, the stone alleys and holy sites of Jerusalem, and the Dead Sea at the lowest point on land, where you float without trying - with the fortress of Masada and the oasis of Ein Gedi on its shore.',
  bestTimeToVisit:
    'March - May and September - November for warm, pleasant days; summer is hot and humid on the coast and over 40°C at the Dead Sea; winter is mild, but Jerusalem can be cold and rainy',
  heroImageUrl: img('hawaii1'),
  lat: 31.5,
  lng: 34.9,
  places: [
    {
      slug: 'tel-aviv',
      name: 'Tel Aviv',
      description: 'A Mediterranean city that never sleeps: long sandy beaches, white Bauhaus streets, busy markets and the ancient port of Jaffa at its southern end.',
      funFact: 'Tel Aviv was founded on sand dunes in 1909. Its "White City" has more than 4,000 Bauhaus-style buildings, most of them built in the 1930s by architects who had fled Europe - a UNESCO World Heritage site since 2003.',
      heroImageUrl: img('hawaii1'),
      activities: [
        { rank: 1, title: 'Old Jaffa and the port', description: 'Wander the stone alleys of one of the oldest ports in the world, then watch the sun set over the Tel Aviv skyline from the hilltop garden.', imageUrl: img('road', 800) },
        { rank: 2, title: 'Carmel Market', description: 'Fresh juices, spices, hummus and street food in the biggest market in the city - go hungry, and on a Friday morning for the best atmosphere.', imageUrl: img('planning', 800) },
        { rank: 3, title: 'White City and Rothschild Boulevard', description: 'Walk or cycle the tree-lined boulevard past white Bauhaus buildings, kiosks and cafes, all the way to Habima Square.', imageUrl: img('road', 800) },
        { rank: 4, title: 'Beaches and the promenade', description: 'Rent a bike and ride the seafront from Jaffa to the Old Port, stopping at Gordon or Frishman beach for a swim and a game of matkot (beach paddle ball).', imageUrl: img('hawaii1', 800) },
        { rank: 5, title: 'Neve Tzedek and Sarona', description: 'The first neighbourhood built outside the walls of Jaffa, full of boutiques and little cafes, then dinner at the Sarona Market food hall.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('hawaii1', 1200), caption: 'Tel Aviv beach' },
        { url: img('road', 1200), caption: 'Old Jaffa' },
      ],
    },
    {
      slug: 'jerusalem',
      name: 'Jerusalem',
      description: 'A city holy to Judaism, Christianity and Islam, with an Old City of golden stone where four quarters meet inside Ottoman walls. Plan around Shabbat: from Friday afternoon to Saturday evening most shops and public transport stop.',
      funFact: 'The Old City is smaller than one square kilometre, yet it holds the Western Wall, the Church of the Holy Sepulchre and the Dome of the Rock. The walls you see today were built in the 1530s by the Ottoman sultan Suleiman the Magnificent.',
      heroImageUrl: img('planning'),
      activities: [
        { rank: 1, title: 'Western Wall', description: 'A retaining wall of the ancient Temple Mount and the holiest place where Jews can pray. Come at dusk on Friday as Shabbat begins, and book a tour of the Western Wall Tunnels.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'Church of the Holy Sepulchre', description: 'Follow the Via Dolorosa through the Old City to the church built where Christians believe Jesus was crucified and buried.', imageUrl: img('road', 800) },
        { rank: 3, title: 'Mount of Olives at sunrise', description: 'The classic view over the Old City and the golden Dome of the Rock, then walk down past ancient tombs to the Garden of Gethsemane.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Mahane Yehuda Market', description: 'Halva, fresh bread and spices by day; on Thursday evenings the stalls turn into bars and the market fills with music.', imageUrl: img('planning', 800) },
        { rank: 5, title: 'Tower of David and the Ramparts Walk', description: 'Climb the citadel for views over the rooftops, walk on top of the Old City walls, and stay for the evening light show.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('planning', 1200), caption: 'Jerusalem Old City' },
        { url: img('landscape', 1200), caption: 'View from the Mount of Olives' },
      ],
    },
    {
      slug: 'dead-sea',
      name: 'Dead Sea',
      description: 'A deep blue lake between desert cliffs, so salty that you float like a cork - with Masada and the oasis of Ein Gedi right on its shore.',
      funFact: 'The shore of the Dead Sea is the lowest point on land, about 430 metres below sea level. The water is almost ten times saltier than the ocean, and its level drops by more than a metre every year.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Float in the Dead Sea', description: 'Lie back and read on the water at Ein Bokek. Keep your head above the water and the salt out of your eyes, and do not shave that day - every little cut stings.', imageUrl: img('lake', 800) },
        { rank: 2, title: 'Masada at sunrise', description: 'Climb the Snake Path before dawn (or take the cable car) to King Herod\'s fortress on a desert plateau, and watch the sun rise over the Dead Sea and the mountains of Jordan.', imageUrl: img('landscape', 800) },
        { rank: 3, title: 'Ein Gedi Nature Reserve', description: 'A desert oasis with waterfalls and pools, where ibex walk right past you on the David Stream trail.', imageUrl: img('mountains', 800) },
        { rank: 4, title: 'Dead Sea mud', description: 'Cover yourself in the black mineral mud, let it dry in the sun, then rinse it off in the sea - your skin will thank you.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Qumran', description: 'The caves where a Bedouin shepherd found the Dead Sea Scrolls in 1947 - the oldest known manuscripts of the Hebrew Bible.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Floating in the Dead Sea' },
        { url: img('landscape', 1200), caption: 'Masada' },
      ],
    },
  ],
};

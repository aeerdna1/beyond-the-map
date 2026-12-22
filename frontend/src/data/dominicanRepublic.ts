import type { Destination } from '../types';
import { img } from './img';

// Photos are generic placeholders (see img.ts) until they are replaced with your own.
export const dominicanRepublic: Destination = {
  slug: 'dominican-republic',
  name: 'Dominican Republic',
  flag: '\u{1F1E9}\u{1F1F4}',
  region: 'Islands',
  vibes: ['Beach', 'Nature', 'Culture'],
  tagline: 'Palm-fringed white beaches, merengue in the streets and the oldest colonial city in the Americas.',
  description:
    'The Dominican Republic shares the island of Hispaniola with Haiti and is much more than all-inclusive resorts: Punta Cana and Bávaro have endless white sand, Santo Domingo hides the first cathedral and the first paved street of the Americas, and the wild Samaná peninsula has waterfalls, empty beaches and, every winter, humpback whales. Add merengue, bachata, cold Presidente beer and fresh mango, and the mood is set.',
  bestTimeToVisit:
    'December - April, dry and sunny at around 28-30°C, with humpback whales in Samaná Bay from mid-January to March; May - November is hotter and more humid, and August - October is the peak of the hurricane season',
  heroImageUrl: img('lake'),
  lat: 18.8,
  lng: -70.2,
  places: [
    {
      slug: 'punta-cana',
      name: 'Punta Cana',
      description: 'The eastern tip of the island, with more than 50 km of white beaches lined with coconut palms, calm turquoise water protected by a coral reef and resorts for every style of trip.',
      funFact: 'Punta Cana International Airport, one of the busiest in the Caribbean, greets you with open-air terminals covered by thatched palm roofs - you often feel the warm breeze before you even pick up your luggage.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Bávaro Beach', description: 'Kilometres of soft white sand and shallow, clear water - walk along the shore at sunrise, when the beach is still empty.', imageUrl: img('lake', 800) },
        { rank: 2, title: 'Hoyo Azul cenote', description: 'A turquoise freshwater pool at the foot of a limestone cliff, reached by a short jungle path - perfect for a cool swim.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Macao Beach', description: 'A wilder beach without big hotels, with waves for beginner surfers and small shacks frying fresh fish and tostones.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Indigenous Eyes Ecological Park', description: 'A nature reserve with a dozen freshwater lagoons in the forest, where you can swim among tropical plants and birds.', imageUrl: img('mountains', 800) },
        { rank: 5, title: 'Catamaran and snorkelling', description: 'Sail along the coast to the coral reef, snorkel among colourful fish, then relax in a natural pool in the middle of the sea.', imageUrl: img('lake', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Bávaro Beach' },
        { url: img('landscape', 1200), caption: 'Palm trees by the sea' },
      ],
    },
    {
      slug: 'santo-domingo',
      name: 'Santo Domingo',
      description: 'The lively capital on the Caribbean Sea, founded in 1496: a colonial quarter of stone churches and pastel houses listed by UNESCO, a seafront Malecón and merengue playing on every corner.',
      funFact: 'Santo Domingo is the oldest permanent European city in the Americas. Its Calle Las Damas is the first paved street of the New World, named after the ladies of the court of the wife of Diego Columbus, son of Christopher Columbus, who used to walk there in the evening.',
      heroImageUrl: img('road'),
      activities: [
        { rank: 1, title: 'Zona Colonial', description: 'Walk the cobbled streets around Parque Colón, between the first cathedral of the Americas, old fortresses and the shady courtyards of colonial houses.', imageUrl: img('road', 800) },
        { rank: 2, title: 'Alcázar de Colón', description: 'The coral-stone palace of Diego Columbus above the river Ozama, with its original rooms furnished as in the 16th century.', imageUrl: img('planning', 800) },
        { rank: 3, title: 'Los Tres Ojos', description: 'A chain of limestone caves with clear underground lakes, crossed by a small raft - an unexpected bit of wild nature in the middle of the city.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Merengue and bachata night', description: 'On weekend evenings, live music fills the squares of the colonial quarter - join the locals dancing, or take a short dance lesson first.', imageUrl: img('road', 800) },
        { rank: 5, title: 'The Malecón at sunset', description: 'Walk the long seafront promenade as the sun goes down, with a coconut or a fresh juice from a street stall.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('road', 1200), caption: 'The Zona Colonial' },
        { url: img('planning', 1200), caption: 'Alcázar de Colón' },
      ],
    },
    {
      slug: 'samana',
      name: 'Samaná',
      description: 'A green peninsula in the north-east, covered with coconut palms and rainforest: waterfalls, wild beaches, small fishing villages and, in winter, the whales of Samaná Bay.',
      funFact: 'Every winter, thousands of humpback whales swim about 5,000 km from the cold North Atlantic to the warm waters around Samaná to mate and give birth. The males sing long, complex songs that travel for kilometres underwater.',
      heroImageUrl: img('mountains'),
      activities: [
        { rank: 1, title: 'Whale watching', description: 'From mid-January to March, boat trips leave from the town of Samaná to watch humpback whales jump, slap their tails and swim with their calves.', imageUrl: img('lake', 800) },
        { rank: 2, title: 'El Limón waterfall', description: 'A walk or a horse ride through the forest to a waterfall of about 40 m falling into a natural pool where you can swim.', imageUrl: img('mountains', 800) },
        { rank: 3, title: 'Playa Rincón', description: 'One of the most beautiful beaches of the country: a long, almost empty curve of sand, with palms down to the water and a cold river at one end.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Los Haitises National Park', description: 'By boat through mangroves and between limestone islets full of frigatebirds and pelicans, to caves with drawings left by the Taíno people.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Las Terrenas', description: 'A relaxed beach village with a mix of Dominican and European flavours, colourful fishermen\'s huts turned into restaurants and quiet beaches nearby.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('mountains', 1200), caption: 'El Limón waterfall' },
        { url: img('lake', 1200), caption: 'Playa Rincón' },
      ],
    },
    {
      slug: 'bayahibe',
      name: 'Bayahibe and Saona Island',
      description: 'A small fishing village on the south-east coast and the gateway to Saona Island, in the East National Park, with postcard beaches, a shallow natural pool in the sea and some of the best diving of the country.',
      funFact: 'Altos de Chavón, the stone village on the cliff above the Chavón river, looks 500 years old but was built in the 1970s and 1980s as a replica of a Mediterranean village. Its Greek-style amphitheatre was opened in 1982 with a concert by Frank Sinatra.',
      heroImageUrl: img('landscape'),
      activities: [
        { rank: 1, title: 'Saona Island', description: 'A speedboat or catamaran day trip to white beaches with leaning palms, inside the East National Park. Go with a small group to avoid the crowds.', imageUrl: img('lake', 800) },
        { rank: 2, title: 'The natural pool', description: 'A sandbank in the middle of the sea where the water is waist-deep and crystal clear, with starfish on the sand - look at them, but leave them in the water.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Snorkelling and diving at Catalina Island', description: 'Coral walls and clear water full of fish, and nearby a pirate shipwreck turned into an underwater museum.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Altos de Chavón', description: 'Cobbled lanes, a small church and artists\' workshops on a cliff above the river, with a beautiful view at sunset.', imageUrl: img('planning', 800) },
        { rank: 5, title: 'Fresh fish in Bayahibe', description: 'In the evening, sit by the water in the village and eat the catch of the day with tostones and a cold drink, as the fishing boats come back.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Saona Island' },
        { url: img('planning', 1200), caption: 'Altos de Chavón' },
      ],
    },
  ],
};

import type { Destination } from '../types';
import { img } from './img';

// Photos are generic placeholders (see img.ts) until they are replaced with your own.
export const bahamas: Destination = {
  slug: 'bahamas',
  name: 'Bahamas',
  flag: '\u{1F1E7}\u{1F1F8}',
  region: 'Islands',
  vibes: ['Beach', 'Nature'],
  tagline: 'Swimming pigs, pink-sand beaches and the clearest turquoise water you will ever see.',
  description:
    'The Bahamas are a scatter of about 700 islands and cays between Florida and Cuba, wrapped in water so clear and so blue that astronauts can pick it out from space. Base yourself in lively Nassau, then hop by boat or small plane to the Out Islands: the swimming pigs and sandbars of the Exumas, the pink beaches of Harbour Island and blue holes, reefs and sleepy fishing villages where nobody is in a hurry.',
  bestTimeToVisit:
    'Mid-December - April for dry, sunny weather and calm seas (the most popular and most expensive time); May and November are warm, quieter and cheaper; June - November is hurricane season, with the highest risk in August - October',
  heroImageUrl: img('lake'),
  lat: 24.5,
  lng: -77.4,
  places: [
    {
      slug: 'nassau-and-paradise-island',
      name: 'Nassau and Paradise Island',
      description: 'The colourful capital on New Providence, with pastel colonial buildings, a busy harbour, fish fry shacks and the resorts and beaches of Paradise Island just across the bridge.',
      funFact: 'In the early 1700s Nassau was the capital of a "Republic of Pirates": for about ten years, famous pirates such as Blackbeard used the town as their base, until a governor arrived in 1718 and offered them a royal pardon.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Cable Beach and Paradise Island beaches', description: 'Start with the long white sweep of Cable Beach, then cross to Paradise Island for Cabbage Beach and the calmer, quieter Paradise Beach.', imageUrl: img('lake', 800) },
        { rank: 2, title: 'Arawak Cay Fish Fry', description: 'A row of colourful shacks where locals go for cracked conch, conch salad made in front of you, fried fish and a cold Kalik beer.', imageUrl: img('planning', 800) },
        { rank: 3, title: 'Queen\'s Staircase and Fort Fincastle', description: '66 steps carved out of the limestone by hand in the 1790s, leading up to a small fort with a view over the town and the harbour.', imageUrl: img('road', 800) },
        { rank: 4, title: 'Rose Island by boat', description: 'A short boat ride from Nassau to a quiet island with sandbars, shallow turquoise water and snorkelling on the reef.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Downtown and the John Watling\'s distillery', description: 'Walk the pastel streets of downtown and the Straw Market, then taste local rum in an 18th-century mansion.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'The beaches of Paradise Island' },
        { url: img('road', 1200), caption: 'The pastel streets of Nassau' },
      ],
    },
    {
      slug: 'exumas',
      name: 'The Exumas',
      description: 'A chain of more than 360 islands and cays with the most famous water in the Bahamas: endless shades of turquoise, white sandbars that appear at low tide and the original swimming pigs.',
      funFact: 'Nobody knows for sure how the pigs got to Big Major Cay: one story says sailors left them there to come back for later, another that they swam ashore from a shipwreck. Today they swim out to every boat that arrives, hoping for a snack.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'The swimming pigs of Big Major Cay', description: 'Wade into the shallow water at Pig Beach as the pigs paddle out to greet your boat - a silly, unforgettable Bahamian classic.', imageUrl: img('lake', 800) },
        { rank: 2, title: 'Thunderball Grotto', description: 'Snorkel into a hollow limestone island, where sunlight falls through holes in the roof onto tropical fish - it was a set in two James Bond films.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Iguanas of Allan\'s Cay', description: 'Meet the rare Bahamian rock iguanas that live only on a few small cays, sunbathing on the beach as boats pull in.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Sandbars and nurse sharks at Compass Cay', description: 'Walk out onto sandbars in the middle of the sea, then swim with the gentle nurse sharks that gather around the marina dock.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Exuma Cays Land and Sea Park', description: 'The first land-and-sea park in the world, a protected area of untouched reefs, cays and walking trails reached only by boat.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'The turquoise water of the Exumas' },
        { url: img('landscape', 1200), caption: 'A deserted cay' },
      ],
    },
    {
      slug: 'harbour-island-and-eleuthera',
      name: 'Harbour Island and Eleuthera',
      description: 'A long, thin island of quiet beaches, cliffs and pineapple farms, and next to it tiny Harbour Island, with candy-coloured cottages, golf carts instead of cars and a famous pink beach.',
      funFact: 'The beach on Harbour Island gets its soft pink colour from foraminifera, microscopic sea creatures with bright red or pink shells that wash ashore and mix with the white sand.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Pink Sands Beach', description: 'Five kilometres of pale pink sand and calm turquoise water on the ocean side of Harbour Island, most beautiful in the soft morning light.', imageUrl: img('lake', 800) },
        { rank: 2, title: 'Dunmore Town by golf cart', description: 'Rent a golf cart and drive through the oldest town in the Bahamas, past pastel wooden cottages, white picket fences and bougainvillea.', imageUrl: img('road', 800) },
        { rank: 3, title: 'Glass Window Bridge', description: 'A narrow strip of rock on Eleuthera where you can see the deep blue Atlantic on one side and the calm turquoise water of the Bight of Eleuthera on the other.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Queen\'s Baths', description: 'Natural pools in the rocks next to the ocean, warmed by the sun and filled by the waves - best at low tide on a calm day.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Pineapples and Gregory Town', description: 'Eleuthera once grew pineapples for the world. Try a fresh one, or the pineapple rum, in the hilltop village of Gregory Town.', imageUrl: img('planning', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Pink Sands Beach' },
        { url: img('road', 1200), caption: 'Dunmore Town' },
      ],
    },
    {
      slug: 'andros',
      name: 'Andros',
      description: 'The largest and wildest island of the Bahamas: mangroves, pine forests and creeks inland, and one of the longest barrier reefs in the world just off the east coast.',
      funFact: 'The Andros barrier reef runs for about 225 km, one of the longest in the world. Just past it the seabed drops into the Tongue of the Ocean, a deep-sea trench almost 2 km deep.',
      heroImageUrl: img('landscape'),
      activities: [
        { rank: 1, title: 'Diving and snorkelling the barrier reef', description: 'Coral gardens, sea turtles and reef fish in shallow water, and dramatic wall dives where the reef drops into the deep blue.', imageUrl: img('lake', 800) },
        { rank: 2, title: 'Blue holes', description: 'Andros has more blue holes than anywhere on Earth: deep, round, dark-blue pools in the forest and in the sea. Swim in Captain Bill\'s Blue Hole.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Bonefishing on the flats', description: 'Andros is called the bonefishing capital of the world. Go out with a local guide onto the shallow flats and try catch and release.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Kayaking in the mangroves', description: 'Paddle through quiet mangrove creeks full of baby fish, birds and the occasional small shark.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Androsia batik', description: 'Visit the workshop where the colourful, hand-made Androsia batik fabrics are printed with island designs.', imageUrl: img('planning', 800) },
      ],
      gallery: [
        { url: img('landscape', 1200), caption: 'The mangroves of Andros' },
        { url: img('lake', 1200), caption: 'A blue hole' },
      ],
    },
  ],
};

import type { Destination } from '../types';
import { img } from './img';

// Photos are generic placeholders (see img.ts) until they are replaced with your own.
export const kenya: Destination = {
  slug: 'kenya',
  name: 'Kenya',
  flag: '\u{1F1F0}\u{1F1EA}',
  region: 'Africa',
  vibes: ['Nature', 'Beach', 'Culture'],
  tagline: 'Lions at sunrise in the Maasai Mara, elephants under Kilimanjaro and white Swahili beaches on the Indian Ocean.',
  description:
    'Kenya is the classic safari country: golden savannahs where the Great Migration thunders across the Mara River, elephant herds walking beneath snowy Kilimanjaro and lodges where you fall asleep to the sound of lions. After the dust of the game drives, the Indian Ocean coast waits with palm-lined beaches, coral reefs and the old Swahili towns of Mombasa and Lamu.',
  bestTimeToVisit:
    'Late June - October for the dry season and the Great Migration in the Maasai Mara (river crossings July - September); January - February is also dry, great for safari and the coast; April - May (long rains) is quietest and cheapest',
  heroImageUrl: img('landscape'),
  lat: 0.2,
  lng: 37.9,
  places: [
    {
      slug: 'maasai-mara',
      name: 'Maasai Mara',
      description: 'Kenya\'s most famous reserve: endless grassland dotted with acacia trees, big cats on every other hill and, in the dry season, the greatest wildlife show on Earth.',
      funFact: 'The Mara is the northern end of the Serengeti ecosystem. Every year around 1.5 million wildebeest, together with hundreds of thousands of zebras and gazelles, follow the rains in a giant loop between Tanzania\'s Serengeti and the Maasai Mara.',
      heroImageUrl: img('landscape'),
      activities: [
        { rank: 1, title: 'Great Migration river crossings', description: 'Between July and September, wait on the banks of the Mara River as thousands of wildebeest gather their courage and plunge in, past waiting crocodiles.', imageUrl: img('landscape', 800) },
        { rank: 2, title: 'Game drives for the Big Five', description: 'Early-morning and late-afternoon drives with a local guide to find lions, leopards, cheetahs, elephants and buffalo when they are most active.', imageUrl: img('road', 800) },
        { rank: 3, title: 'Hot-air balloon at sunrise', description: 'Float silently over the savannah as the sun comes up, watching herds and hippo pools from above, then land for a champagne bush breakfast.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'A Maasai village visit', description: 'Meet a Maasai community, learn how a manyatta is built, watch the famous jumping dance and hear how herding life works around the reserve.', imageUrl: img('planning', 800) },
        { rank: 5, title: 'Walking safari in a conservancy', description: 'In the private conservancies around the reserve, walk with a Maasai ranger to read tracks and learn the small things you miss from the car.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('landscape', 1200), caption: 'The savannah of the Maasai Mara' },
        { url: img('road', 1200), caption: 'On a game drive' },
      ],
    },
    {
      slug: 'amboseli',
      name: 'Amboseli',
      description: 'A dusty plain of swamps and grassland at the foot of Kilimanjaro, famous for its big-tusked elephants and the postcard view of the snow-capped mountain.',
      funFact: 'Kilimanjaro, at 5,895 m the highest mountain in Africa, stands in Tanzania - but the best views of it are from Amboseli, just across the border in Kenya. The park\'s elephants have been studied since 1972, one of the longest elephant research projects in the world.',
      heroImageUrl: img('mountains'),
      activities: [
        { rank: 1, title: 'Elephants with Kilimanjaro behind', description: 'Head out at dawn, when the clouds usually lift off the summit, to see whole elephant families walking across the plain beneath it.', imageUrl: img('mountains', 800) },
        { rank: 2, title: 'Observation Hill', description: 'Climb the small hill in the middle of the park for a view over the swamps, the dry lake bed and the herds below.', imageUrl: img('landscape', 800) },
        { rank: 3, title: 'The swamps and their wildlife', description: 'Spring-fed swamps stay green all year and attract elephants bathing in the mud, hippos, buffalo and hundreds of bird species.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Mirages on Lake Amboseli', description: 'The lake bed is dry for most of the year, and in the midday heat the shimmering mirages make zebras and wildebeest look like they are walking on water.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Sundowners in the bush', description: 'End the day with a drink at a viewpoint, watching the mountain turn pink as the animals head back to the swamps.', imageUrl: img('mountains', 800) },
      ],
      gallery: [
        { url: img('mountains', 1200), caption: 'Kilimanjaro from Amboseli' },
        { url: img('landscape', 1200), caption: 'The plains at dawn' },
      ],
    },
    {
      slug: 'nairobi',
      name: 'Nairobi',
      description: 'Kenya\'s lively capital and the starting point of most safaris, with a national park on its doorstep, orphaned baby elephants and the best food scene in East Africa.',
      funFact: 'Nairobi National Park begins only about 7 km from the city centre, so you can watch lions, giraffes and rhinos with skyscrapers on the horizon - there is hardly anywhere else in the world where a capital city and wild lions are this close.',
      heroImageUrl: img('road'),
      activities: [
        { rank: 1, title: 'Nairobi National Park', description: 'A morning game drive just outside the city, with a good chance of black and white rhinos, lions, giraffes and the city skyline behind them.', imageUrl: img('landscape', 800) },
        { rank: 2, title: 'The baby elephant orphanage', description: 'At the Sheldrick Wildlife Trust, watch orphaned baby elephants being bottle-fed and playing in the mud during the daily visiting hour.', imageUrl: img('landscape', 800) },
        { rank: 3, title: 'Giraffe Centre', description: 'Feed the endangered Rothschild\'s giraffes eye to eye from a raised platform - and get a very long, very sticky tongue as a thank-you.', imageUrl: img('planning', 800) },
        { rank: 4, title: 'Karen Blixen Museum', description: 'The farmhouse at the foot of the Ngong Hills where the author of Out of Africa lived, with her furniture and gardens.', imageUrl: img('road', 800) },
        { rank: 5, title: 'Nyama choma and the Maasai Market', description: 'Try nyama choma, Kenya\'s favourite grilled meat, then bargain for beadwork, kikoi fabrics and carvings at the travelling Maasai Market.', imageUrl: img('planning', 800) },
      ],
      gallery: [
        { url: img('road', 1200), caption: 'Nairobi' },
        { url: img('landscape', 1200), caption: 'Nairobi National Park' },
      ],
    },
    {
      slug: 'diani-and-the-coast',
      name: 'Diani and the Swahili coast',
      description: 'Powder-white beaches, coral reefs and dhows on the Indian Ocean, mixed with the Arab, Indian and African history of the old Swahili trading towns.',
      funFact: 'Lamu Old Town, further up the coast, is the oldest and best-preserved Swahili settlement in East Africa. There are almost no cars on the island: people get around on foot, by donkey or by dhow.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Diani Beach', description: 'Kilometres of soft white sand and warm turquoise water, perfect for a few lazy days after the safari, with kitesurfing when the wind picks up.', imageUrl: img('lake', 800) },
        { rank: 2, title: 'Dolphins and snorkelling at Kisite', description: 'Take a dhow from Shimoni into the Kisite-Mpunguti Marine Park to snorkel the reefs and, with luck, swim near wild dolphins, with a seafood lunch on Wasini Island.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Colobus monkeys of Diani', description: 'Visit the local conservation centre that protects the black-and-white colobus monkeys living in the coastal forest - and builds rope bridges so they can cross the road safely.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Fort Jesus and Old Town Mombasa', description: 'A fortress built by the Portuguese in 1593 to guard the harbour, and the narrow lanes, carved doors and spice shops of the old town around it.', imageUrl: img('road', 800) },
        { rank: 5, title: 'A dhow sunset in Lamu', description: 'Sail a traditional wooden dhow through the mangrove channels at sunset, then wander the alleys of the old town, where time seems to have stopped.', imageUrl: img('lake', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Diani Beach' },
        { url: img('road', 1200), caption: 'Old Town Mombasa' },
      ],
    },
  ],
};

import type { Destination } from '../types';
import { img } from './img';

// Photos are generic placeholders (see img.ts) until they are replaced with your own.
export const southKorea: Destination = {
  slug: 'south-korea',
  name: 'South Korea',
  flag: '\u{1F1F0}\u{1F1F7}',
  region: 'Asia',
  vibes: ['Culture', 'Nature', 'Beach'],
  tagline: 'Royal palaces next to neon skyscrapers, sizzling Korean BBQ, temple stays in the mountains and a volcanic island in the sea.',
  description:
    'South Korea moves fast and loves its traditions: Seoul mixes Joseon palaces and hanok villages with K-pop, late-night street food and some of the best public transport in the world. The fast KTX train takes you to Busan\'s beaches and fish markets, to Gyeongju, the "museum without walls", and a short flight away lies Jeju, a volcanic island of craters, lava caves and tangerine groves.',
  bestTimeToVisit:
    'April - May for cherry blossoms and mild weather, September - November for clear skies and red autumn leaves; July - August is hot, humid and rainy (monsoon), and December - February is cold and dry, good for skiing',
  heroImageUrl: img('planning'),
  lat: 36.4,
  lng: 127.9,
  places: [
    {
      slug: 'seoul',
      name: 'Seoul',
      description: 'A huge, safe and very modern capital, where royal palaces and traditional hanok houses sit between skyscrapers, and the street food stalls stay open late into the night.',
      funFact: 'In Gyeongbokgung Palace, visitors wearing a hanbok, the traditional Korean dress, get in free - which is why you see so many people, Koreans and tourists alike, posing in colourful hanbok around the palaces.',
      heroImageUrl: img('planning'),
      activities: [
        { rank: 1, title: 'Gyeongbokgung Palace in a hanbok', description: 'Rent a hanbok nearby (and enter free), watch the changing of the royal guard at the main gate, then walk to the pavilion on the lotus pond.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'Bukchon Hanok Village', description: 'Alleys of traditional wooden houses with tiled roofs on the hill between two palaces. People still live here, so keep your voice down.', imageUrl: img('road', 800) },
        { rank: 3, title: 'Gwangjang Market', description: 'One of the oldest markets in the city: crispy bindaetteok pancakes, gimbap, raw beef yukhoe and makgeolli rice wine at the food stalls.', imageUrl: img('road', 800) },
        { rank: 4, title: 'N Seoul Tower at sunset', description: 'Walk or take the cable car up Namsan Mountain for the view over the endless city lights - and the love locks on the fences.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'DMZ day tour', description: 'A guided trip to the border with North Korea: an observatory, infiltration tunnels and the Joint Security Area (bring your passport, booking needed).', imageUrl: img('mountains', 800) },
      ],
      gallery: [
        { url: img('planning', 1200), caption: 'Gyeongbokgung Palace' },
        { url: img('road', 1200), caption: 'Bukchon Hanok Village' },
      ],
    },
    {
      slug: 'busan',
      name: 'Busan',
      description: 'Korea\'s second city and biggest port: city beaches, temples on the sea cliffs, a colourful hillside village and the largest fish market in the country.',
      funFact: 'Shinsegae Centum City in Busan is listed by Guinness World Records as the largest department store in the world - it even has an ice rink, a spa with hot springs and a golf range inside.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Gamcheon Culture Village', description: 'Pastel houses stacked on a steep hill, with murals, small galleries and the famous Little Prince statue looking over the harbour.', imageUrl: img('road', 800) },
        { rank: 2, title: 'Haedong Yonggungsa Temple', description: 'One of the few Korean temples built right on the sea, among rocks and crashing waves - beautiful at sunrise.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Jagalchi Fish Market', description: 'Pick live seafood downstairs and have it cooked for you upstairs, with a view of the port.', imageUrl: img('planning', 800) },
        { rank: 4, title: 'Haeundae Beach and the Blueline Park', description: 'A long city beach, then the small Sky Capsule train along the cliffs to Cheongsapo, with the sea on one side.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Gwangalli Beach at night', description: 'Fried chicken and beer on the sand, watching the Gwangan Bridge light up in changing colours.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('road', 1200), caption: 'Gamcheon Culture Village' },
        { url: img('lake', 1200), caption: 'Haedong Yonggungsa Temple' },
      ],
    },
    {
      slug: 'gyeongju',
      name: 'Gyeongju',
      description: 'The capital of the ancient Silla kingdom for almost a thousand years, now a quiet town of royal burial mounds, temples and pavilions, often called the "museum without walls".',
      funFact: 'Cheomseongdae in Gyeongju, built in the 7th century, is the oldest surviving astronomical observatory in East Asia. It is made of 362 stones - roughly one for each day of the lunar year.',
      heroImageUrl: img('landscape'),
      activities: [
        { rank: 1, title: 'Bulguksa Temple', description: 'A UNESCO-listed temple of stone stairways and painted wooden halls, and one of the finest examples of Silla Buddhist art.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'Seokguram Grotto', description: 'Up the mountain from Bulguksa, a granite Buddha has been sitting in an artificial cave and looking out to the East Sea for more than 1,200 years.', imageUrl: img('mountains', 800) },
        { rank: 3, title: 'Daereungwon Tomb Complex', description: 'Grassy burial mounds of the Silla kings in the middle of the town - you can go inside the Cheonmachong tomb.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Donggung Palace and Wolji Pond at night', description: 'Pavilions of the old royal palace reflected in the pond when they are lit up after sunset.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Gyochon Hanok Village', description: 'Traditional houses, a stone bridge and local snacks like Gyeongju bread, a small pastry filled with red bean paste.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('planning', 1200), caption: 'Bulguksa Temple' },
        { url: img('lake', 1200), caption: 'Wolji Pond at night' },
      ],
    },
    {
      slug: 'jeju',
      name: 'Jeju Island',
      description: 'A volcanic island off the south coast: black rock beaches, waterfalls falling into the sea, lava tubes, tangerine groves and Hallasan, the highest mountain in South Korea.',
      funFact: 'The haenyeo, the "women of the sea" of Jeju, dive without oxygen tanks to collect shellfish and seaweed, holding their breath for up to two minutes. Many are over 70 years old, and their tradition is on UNESCO\'s list of intangible heritage.',
      heroImageUrl: img('mountains'),
      activities: [
        { rank: 1, title: 'Sunrise at Seongsan Ilchulbong', description: 'Climb the rim of this crater rising straight out of the sea, about 20-30 minutes up, to watch the sunrise.', imageUrl: img('mountains', 800) },
        { rank: 2, title: 'Hike Hallasan', description: 'A long day hike to the crater lake at the summit of the extinct volcano (1,947 m). Book the trail online and start early.', imageUrl: img('mountains', 800) },
        { rank: 3, title: 'Manjanggul lava tube', description: 'Walk through a huge lava tunnel formed by an eruption thousands of years ago, cool even in summer.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Jeongbang and Cheonjiyeon waterfalls', description: 'Jeongbang falls straight into the sea, and Cheonjiyeon is lit up at night in a subtropical gorge.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Jeju black pork BBQ', description: 'The island\'s famous dish: thick slices of black pork grilled at your table and dipped in anchovy sauce.', imageUrl: img('planning', 800) },
      ],
      gallery: [
        { url: img('mountains', 1200), caption: 'Seongsan Ilchulbong' },
        { url: img('lake', 1200), caption: 'Jeongbang waterfall' },
      ],
    },
  ],
};

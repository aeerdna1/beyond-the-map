import type { Destination } from '../types';
import { img } from './img';

// Photos are generic placeholders (see img.ts) until they are replaced with your own.
export const oman: Destination = {
  slug: 'oman',
  name: 'Oman',
  flag: '\u{1F1F4}\u{1F1F2}',
  region: 'Asia',
  vibes: ['Nature', 'Culture', 'Beach'],
  tagline: 'Turquoise wadis, the Grand Canyon of Arabia and frankincense in the air of the old souqs.',
  description:
    'Oman is Arabia at its most authentic: the white, calm capital Muscat by the sea, emerald pools hidden in desert canyons like Wadi Shab, the dizzying cliffs of Jebel Shams and the mud-brick forts and markets of Nizwa. Roads are excellent, people are famously welcoming, and a rented 4x4 opens up the whole country.',
  bestTimeToVisit:
    'October - April, with sunny days around 25-30°C and cool nights in the mountains; May - September is very hot (often over 40°C) except in the green, monsoon-cooled south around Salalah',
  heroImageUrl: img('landscape'),
  lat: 21.5,
  lng: 57.0,
  places: [
    {
      slug: 'muscat',
      name: 'Muscat',
      description: 'A low, white capital stretched between rocky mountains and the Gulf of Oman, with a grand mosque, an opera house, a seafront corniche and one of the oldest souqs in Arabia.',
      funFact: 'The prayer hall carpet of the Sultan Qaboos Grand Mosque was hand-woven by about 600 weavers over four years and has around 1.7 billion knots - for years it was the largest single-piece carpet in the world.',
      heroImageUrl: img('road'),
      activities: [
        { rank: 1, title: 'Sultan Qaboos Grand Mosque', description: 'Marble courtyards, a giant crystal chandelier and the famous carpet. Visitors are welcome in the morning (Saturday - Thursday); cover arms and legs, and women also cover their hair.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'Mutrah Souq and the Corniche', description: 'Get lost in the alleys of frankincense, silver and spices, then walk the seafront at sunset as the dhows come in.', imageUrl: img('road', 800) },
        { rank: 3, title: 'Old Muscat', description: 'The colourful Al Alam Palace, flanked by the 16th-century Portuguese forts of Al Jalali and Mirani on the rocks above the bay.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Daymaniyat Islands', description: 'A boat trip to a protected chain of islands for snorkelling over coral with turtles, often with dolphins on the way.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Royal Opera House Muscat', description: 'An elegant building of white stone and carved wood - take the guided tour, or dress up for an evening performance.', imageUrl: img('planning', 800) },
      ],
      gallery: [
        { url: img('road', 1200), caption: 'Mutrah Corniche' },
        { url: img('planning', 1200), caption: 'Sultan Qaboos Grand Mosque' },
      ],
    },
    {
      slug: 'wadi-shab',
      name: 'Wadi Shab',
      description: 'A deep canyon of pale rock about two hours south of Muscat, where a short hike and a swim through emerald pools lead to a waterfall hidden inside a cave.',
      funFact: 'The waterfall cave at the end of Wadi Shab is reached by swimming through a gap in the rock that is just wide enough for your head - inside, the water roars down in the half-dark.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Boat crossing and canyon hike', description: 'A tiny boat takes you across the river at the entrance, then about 45 minutes on foot past palms, old water channels and cliffs. Wear shoes with grip.', imageUrl: img('mountains', 800) },
        { rank: 2, title: 'Swim to the hidden waterfall', description: 'Swim through the pools to the narrow gap and into the cave with the waterfall. Bring a waterproof bag and swimwear that covers shoulders and knees for the walk.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Bimmah Sinkhole', description: 'A turquoise pool in a limestone crater on the way from Muscat - locals call it the hole of the falling star. Perfect for a morning swim.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Wadi Tiwi and Fins Beach', description: 'Drive up Wadi Tiwi to villages among palm and banana groves, then cool off on the white sand of Fins Beach, between rocks and turquoise water.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Ras al Jinz turtles', description: 'Further south, the turtle reserve where green sea turtles come ashore at night to lay their eggs - join a guided night or dawn tour.', imageUrl: img('lake', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Pools of Wadi Shab' },
        { url: img('mountains', 1200), caption: 'The canyon walls' },
      ],
    },
    {
      slug: 'jebel-shams',
      name: 'Jebel Shams',
      description: 'The highest mountain of Oman and the edge of Wadi Ghul, the "Grand Canyon of Arabia": a sheer drop of about a kilometre, a cliff-edge trail and nights full of stars. A 4x4 is recommended for the last part of the road.',
      funFact: 'Jebel Shams means "Mountain of the Sun": at about 3,000 m it is the first place in Oman to catch the sunrise. In winter the temperature at the top can drop below zero, while the coast stays above 20°C.',
      heroImageUrl: img('mountains'),
      activities: [
        { rank: 1, title: 'Balcony Walk (W6)', description: 'A trail along the rim of the canyon to the abandoned village of As Sab, built under an overhang of the cliff - about 3 hours return, with the abyss right beside you.', imageUrl: img('mountains', 800) },
        { rank: 2, title: 'Sunset at the canyon edge', description: 'Watch the walls of Wadi Ghul turn orange and purple from the viewpoints near the rim, with a thermos of karak tea.', imageUrl: img('landscape', 800) },
        { rank: 3, title: 'A night under the stars', description: 'Sleep in a mountain resort or camp near the edge: almost no light pollution, the Milky Way overhead and a cold, clear morning.', imageUrl: img('mountains', 800) },
        { rank: 4, title: 'Misfat al Abriyeen', description: 'A mud-brick village on the mountainside with terraced palm gardens watered by an ancient falaj channel - walk quietly, people live here.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Al Hamra old town', description: 'One of the best-preserved mud-brick villages in Oman, with the Bait al Safah house museum where you can taste coffee, dates and fresh Omani bread.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('mountains', 1200), caption: 'Wadi Ghul, the Grand Canyon of Arabia' },
        { url: img('landscape', 1200), caption: 'The Balcony Walk' },
      ],
    },
    {
      slug: 'nizwa',
      name: 'Nizwa',
      description: 'The old capital of inner Oman, at the foot of the Hajar Mountains: a mighty round fort, a lively souq and date palm oases watered by channels more than a thousand years old.',
      funFact: 'The aflaj, the irrigation channels that still water the oases around Nizwa, are a UNESCO World Heritage site since 2006 - some have carried mountain water to the fields for well over a thousand years.',
      heroImageUrl: img('planning'),
      activities: [
        { rank: 1, title: 'Nizwa Fort', description: 'Climb the huge round tower from the 17th century for the view over the palm groves and the mountains, and look for the traps built into the stairs.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'Friday goat market', description: 'Early on Friday morning, farmers parade their goats and cows in a circle while buyers shout their offers - get there by 7:30.', imageUrl: img('road', 800) },
        { rank: 3, title: 'Nizwa Souq', description: 'Dates of every kind, sticky Omani halwa with saffron and rosewater, pottery and the silver khanjar, the curved dagger on the Omani flag.', imageUrl: img('planning', 800) },
        { rank: 4, title: 'Bahla Fort and Jabrin Castle', description: 'A massive mud-brick fort listed by UNESCO, and a short drive away the elegant Jabrin Castle with painted ceilings and hidden passages.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Jebel Akhdar', description: 'The "Green Mountain" above Nizwa: terraces of pomegranates, walnuts and roses (in bloom around April), with villages perched on the cliff. A 4x4 is required on the road up.', imageUrl: img('mountains', 800) },
      ],
      gallery: [
        { url: img('planning', 1200), caption: 'Nizwa Fort' },
        { url: img('landscape', 1200), caption: 'Palm oasis near Nizwa' },
      ],
    },
  ],
};

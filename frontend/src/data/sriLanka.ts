import type { Destination } from '../types';
import { img } from './img';

// Photos are generic placeholders (see img.ts) until they are replaced with your own.
export const sriLanka: Destination = {
  slug: 'sri-lanka',
  name: 'Sri Lanka',
  flag: '\u{1F1F1}\u{1F1F0}',
  region: 'Asia',
  vibes: ['Nature', 'Culture', 'Beach'],
  tagline: 'A rock fortress in the jungle, tea hills in the clouds, wild leopards and golden beaches - all on one island.',
  description:
    'Sri Lanka packs an astonishing variety into a small island: ancient Buddhist cities and the rock fortress of Sigiriya in the north, misty tea plantations and a famous scenic train in the hills, leopards and elephants in the national parks, and palm-lined beaches in the south. Add warm people, fiery curries and endless cups of Ceylon tea.',
  bestTimeToVisit:
    'December - April for the south and west coasts and the hill country; May - September for the east coast (Trincomalee, Arugam Bay), when the south-west monsoon brings rain to the other side of the island',
  heroImageUrl: img('landscape'),
  lat: 7.9,
  lng: 80.8,
  places: [
    {
      slug: 'sigiriya',
      name: 'Sigiriya and the Cultural Triangle',
      description: 'The heart of ancient Sri Lanka: a palace built on top of a giant rock, cave temples full of golden Buddhas and the ruins of royal cities hidden in the jungle.',
      funFact: 'King Kashyapa built his palace on top of the 200 m Sigiriya rock in the 5th century. Visitors entered through the paws of a huge lion carved from brick and plaster - the giant paws still guard the stairs today.',
      heroImageUrl: img('mountains'),
      activities: [
        { rank: 1, title: 'Climb Sigiriya Rock', description: 'About 1,200 steps past the ancient frescoes, the Mirror Wall and the Lion\'s Paws to the palace ruins at the top. Start at 7 am, before the heat and the crowds.', imageUrl: img('mountains', 800) },
        { rank: 2, title: 'Sunrise on Pidurangala Rock', description: 'The neighbouring rock, with a short but steep climb and a scramble at the end, rewards you with the best view of Sigiriya at sunrise.', imageUrl: img('landscape', 800) },
        { rank: 3, title: 'Dambulla Cave Temple', description: 'Five caves carved into a rock and covered with painted ceilings and more than 150 Buddha statues, some over 2,000 years old.', imageUrl: img('planning', 800) },
        { rank: 4, title: 'Polonnaruwa by bicycle', description: 'Cycle between the palaces, temples and the giant rock-cut Buddhas of the Gal Vihara in this medieval royal city.', imageUrl: img('road', 800) },
        { rank: 5, title: 'Elephant safari in Minneriya', description: 'In the dry season (around July - October), hundreds of elephants gather at the Minneriya reservoir - one of the largest elephant gatherings in Asia.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('mountains', 1200), caption: 'Sigiriya Rock' },
        { url: img('planning', 1200), caption: 'Dambulla Cave Temple' },
      ],
    },
    {
      slug: 'kandy',
      name: 'Kandy',
      description: 'The last royal capital, set around a lake in the green hills: home to the Temple of the Tooth, the most sacred Buddhist site of the country, and the gateway to the tea country.',
      funFact: 'The Temple of the Sacred Tooth Relic keeps a tooth said to belong to the Buddha. For centuries, whoever held the relic had the right to rule the island, and every summer it is honoured with the Esala Perahera, a night parade of dancers, drummers and decorated elephants.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Temple of the Tooth', description: 'Come for the evening puja, when drums and offerings of flowers fill the temple. Cover your shoulders and knees, and take off your shoes.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'Royal Botanical Gardens, Peradeniya', description: 'Huge fig trees, an avenue of royal palms and an orchid house, just outside the city.', imageUrl: img('landscape', 800) },
        { rank: 3, title: 'Walk around Kandy Lake', description: 'A peaceful walk around the lake at sunset, with a view of the temple and the hills around the city.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Kandyan dance show', description: 'An evening show of traditional dancers in silver costumes, drummers and, at the end, a fire walk.', imageUrl: img('road', 800) },
        { rank: 5, title: 'Spice garden visit', description: 'On the road to Matale, learn how cinnamon, cardamom, cloves and pepper are grown - and taste them in a home-cooked curry.', imageUrl: img('planning', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Kandy Lake' },
        { url: img('planning', 1200), caption: 'Temple of the Tooth' },
      ],
    },
    {
      slug: 'ella',
      name: 'Ella and the hill country',
      description: 'A relaxed mountain village among tea plantations and waterfalls, reached by one of the most beautiful train rides in the world.',
      funFact: 'The Nine Arch Bridge near Ella was built entirely of stone, brick and cement, without a single piece of steel. A popular story says that the steel ordered for it was taken for the war effort in World War I, so local builders found another way.',
      heroImageUrl: img('mountains'),
      activities: [
        { rank: 1, title: 'Train ride from Kandy to Ella', description: 'About seven hours through tea plantations, waterfalls and misty hills. Book a reserved seat well ahead, or join the locals in second class with the doors open.', imageUrl: img('road', 800) },
        { rank: 2, title: 'Nine Arch Bridge', description: 'Walk through the tea fields to the stone bridge and wait for a blue train to cross it - the timetable is posted at the tea huts nearby.', imageUrl: img('landscape', 800) },
        { rank: 3, title: 'Little Adam\'s Peak', description: 'An easy hike of about an hour through tea plantations to a summit with a view over the Ella Gap - perfect at sunrise.', imageUrl: img('mountains', 800) },
        { rank: 4, title: 'Tea factory visit', description: 'See how the green leaves picked by hand are withered, rolled and dried into Ceylon tea, then taste a fresh cup with a view of the hills.', imageUrl: img('planning', 800) },
        { rank: 5, title: 'Ravana Falls', description: 'A tall waterfall in a forest gorge just outside Ella, linked to the legend of King Ravana from the Ramayana.', imageUrl: img('lake', 800) },
      ],
      gallery: [
        { url: img('road', 1200), caption: 'The Kandy - Ella train' },
        { url: img('landscape', 1200), caption: 'Tea plantations' },
      ],
    },
    {
      slug: 'galle',
      name: 'Galle and the south coast',
      description: 'A colonial fort town on the sea, with streets of old houses, cafés and shops inside its walls, and a coast of golden bays, surf breaks and turtle beaches.',
      funFact: 'Galle Fort was started by the Portuguese in the 16th century and rebuilt by the Dutch in the 17th. In 2004 its thick walls protected the old town from the tsunami that destroyed much of the new town just outside.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Galle Fort at sunset', description: 'Walk on the walls around the fort to the lighthouse and watch the sun go down over the Indian Ocean, while kids play cricket on the ramparts.', imageUrl: img('landscape', 800) },
        { rank: 2, title: 'Mirissa and Coconut Tree Hill', description: 'A beach town with a famous palm-covered hill on a headland, and boat trips to see blue whales between November and April.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Surfing in Weligama', description: 'A wide, gentle bay with soft waves, perfect for a first surf lesson.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Stilt fishermen of Koggala', description: 'Fishermen perched on wooden poles in the shallow water, a sight from the old days of the south coast - best at sunrise or sunset.', imageUrl: img('road', 800) },
        { rank: 5, title: 'Leopard safari in Yala', description: 'Further east, Yala National Park has one of the highest densities of leopards in the world, along with elephants, crocodiles and sloth bears.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('landscape', 1200), caption: 'Galle Fort' },
        { url: img('lake', 1200), caption: 'Mirissa beach' },
      ],
    },
  ],
};

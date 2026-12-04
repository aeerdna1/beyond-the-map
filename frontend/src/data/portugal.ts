import type { Destination } from '../types';
import { img } from './img';

// Photos are generic placeholders (see img.ts) until they are replaced with your own.
export const portugal: Destination = {
  slug: 'portugal',
  name: 'Portugal',
  flag: '\u{1F1F5}\u{1F1F9}',
  region: 'Europe',
  vibes: ['Nature', 'Beach', 'Culture'],
  tagline: 'Volcanic islands in the middle of the Atlantic, golden Algarve cliffs and the hills of Lisbon.',
  description:
    'Portugal from the mainland to the middle of the ocean: crater lakes, hot springs and whales in the Azores, the lagoons and beaches of Faro and the Algarve, trams, fado and pastries in Lisbon, and the cliffs and levada trails of Madeira, the island of eternal spring.',
  bestTimeToVisit:
    'April - June and September - October for Lisbon and the Algarve (warm, fewer crowds); June - September for the Azores (calmer sea, best for whales and hiking); Madeira is mild all year round',
  heroImageUrl: img('lake'),
  lat: 39.4,
  lng: -8.2,
  places: [
    {
      slug: 'sao-miguel',
      name: 'São Miguel (Azores)',
      description: 'The largest island of the Azores: twin crater lakes, steaming hot springs, tea plantations and green hills right down to the ocean.',
      funFact: 'In Furnas, the local stew "cozido das Furnas" is cooked for about six hours in pots buried in the hot volcanic ground. Sao Miguel also has the oldest tea plantations in Europe, still working since the 19th century.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Sete Cidades viewpoint', description: 'The famous blue and green twin lakes inside a huge crater - best from Vista do Rei on a clear morning.', imageUrl: img('lake', 800) },
        { rank: 2, title: 'Furnas hot springs', description: 'Swim in the warm, iron-orange pool of Terra Nostra Park and watch the cozido being dug out of the ground.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Lagoa do Fogo', description: 'A wild crater lake high in the mountains, with a short hike down to its white-sand shore.', imageUrl: img('mountains', 800) },
        { rank: 4, title: 'Gorreana tea plantation', description: 'Walk the rows of tea above the ocean and taste the green and black teas for free.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Whale watching from Ponta Delgada', description: 'Sperm whales and dolphins are seen on most trips; then stroll the black-and-white streets of the town.', imageUrl: img('lake', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Sete Cidades crater lakes' },
        { url: img('landscape', 1200), caption: 'Green Azores hills' },
      ],
    },
    {
      slug: 'pico-faial',
      name: 'Pico & Faial (Azores)',
      description: 'Two neighbouring islands a short ferry ride apart: the volcano of Pico, the highest mountain in Portugal, and the sailors\' harbour of Horta on Faial.',
      funFact: 'Mount Pico (2,351 m) is the highest point in Portugal. In the marina of Horta, sailors crossing the Atlantic paint their boat\'s name on the harbour wall - leaving without one is said to bring bad luck.',
      heroImageUrl: img('mountains'),
      activities: [
        { rank: 1, title: 'Climb Mount Pico', description: 'A steep 7-8 hour return hike to the summit crater, with a sunrise above the clouds if you start at night. Register at the mountain house.', imageUrl: img('mountains', 800) },
        { rank: 2, title: 'Pico vineyards', description: 'Vines growing inside black lava-stone walls by the sea, a UNESCO World Heritage landscape - taste the local wine.', imageUrl: img('landscape', 800) },
        { rank: 3, title: 'Whales in Lajes do Pico', description: 'A former whaling village that now runs some of the best whale-watching trips in Europe.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Horta marina and Peter Cafe Sport', description: 'Read the painted messages on the harbour wall, then a gin at the legendary sailors\' bar.', imageUrl: img('road', 800) },
        { rank: 5, title: 'Capelinhos volcano', description: 'A moon-like landscape created by the 1957-58 eruption that added new land to Faial.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('mountains', 1200), caption: 'Mount Pico' },
        { url: img('lake', 1200), caption: 'Atlantic coast' },
      ],
    },
    {
      slug: 'terceira',
      name: 'Terceira (Azores)',
      description: 'The festive island of the Azores: a colourful Renaissance town, a volcano you can walk inside and natural lava swimming pools.',
      funFact: 'Angra do Heroismo was a key stop for the ships sailing back from India and the Americas for centuries. It was the first town in the Azores to become a UNESCO World Heritage site, in 1983.',
      heroImageUrl: img('landscape'),
      activities: [
        { rank: 1, title: 'Angra do Heroismo', description: 'Pastel streets, churches and the view from Monte Brasil over the old harbour.', imageUrl: img('road', 800) },
        { rank: 2, title: 'Algar do Carvao', description: 'Walk down into an ancient volcanic chimney with a small lake at the bottom - one of very few in the world you can enter.', imageUrl: img('mountains', 800) },
        { rank: 3, title: 'Biscoitos natural pools', description: 'Swim in calm pools formed by black lava rocks right next to the ocean.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Serra do Cume viewpoint', description: 'The famous "patchwork quilt" of green fields divided by stone walls.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Summer festivals', description: 'From May to September villages celebrate the Holy Spirit festivals with free soup, music and street parties.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('landscape', 1200), caption: 'Terceira fields' },
        { url: img('road', 1200), caption: 'Angra do Heroismo' },
      ],
    },
    {
      slug: 'flores',
      name: 'Flores (Azores)',
      description: 'The wildest island of the Azores, at the far western edge of Europe: waterfalls everywhere, crater lakes and dramatic cliffs.',
      funFact: 'The small islet of Monchique, just off Flores, is the westernmost point of Europe. Geologically, Flores and its neighbour Corvo sit on the North American plate.',
      heroImageUrl: img('landscape'),
      activities: [
        { rank: 1, title: 'Poco da Ribeira do Ferreiro', description: 'A short walk to a pool below dozens of waterfalls pouring down a green cliff.', imageUrl: img('landscape', 800) },
        { rank: 2, title: 'Rocha dos Bordoes', description: 'Huge vertical basalt columns rising from the hillside like organ pipes.', imageUrl: img('mountains', 800) },
        { rank: 3, title: 'Crater lakes', description: 'Lagoa Negra and Lagoa Comprida, two lakes side by side at the centre of the island.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Faja Grande', description: 'A village under the cliffs with natural pools and the most beautiful sunsets in the Azores.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Boat trip to Corvo', description: 'Sail along sea caves to the tiniest island of the Azores and walk around its giant crater.', imageUrl: img('lake', 800) },
      ],
      gallery: [
        { url: img('landscape', 1200), caption: 'Waterfalls of Flores' },
        { url: img('lake', 1200), caption: 'Crater lake' },
      ],
    },
    {
      slug: 'faro',
      name: 'Faro',
      description: 'The gateway to the Algarve: a walled old town, the lagoons of the Ria Formosa and island beaches just a short boat ride away.',
      funFact: 'Behind the Igreja do Carmo in Faro is a Chapel of Bones, its walls lined with the bones of more than 1,000 Carmelite monks. In spring the old town is full of storks nesting on bell towers.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Ria Formosa boat trip', description: 'A lagoon of channels, salt marshes and flamingos - stop at the islands of Deserta or Culatra for a swim.', imageUrl: img('lake', 800) },
        { rank: 2, title: 'Cidade Velha', description: 'Enter the old town through the Arco da Vila and climb the cathedral tower for the view over the lagoon.', imageUrl: img('road', 800) },
        { rank: 3, title: 'Chapel of Bones', description: 'A small, unusual chapel behind the baroque Igreja do Carmo.', imageUrl: img('road', 800) },
        { rank: 4, title: 'Benagil cave and the Algarve cliffs', description: 'Kayak into the famous sea cave and see the golden rock arches of Ponta da Piedade in Lagos.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Seafood and cataplana', description: 'A copper-pot seafood stew, grilled sardines and a glass of local wine by the marina.', imageUrl: img('lake', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Ria Formosa' },
        { url: img('landscape', 1200), caption: 'Algarve cliffs' },
      ],
    },
    {
      slug: 'lisbon',
      name: 'Lisbon',
      description: 'A sunny capital on seven hills: yellow trams, tiled facades, fado in the old quarters and viewpoints over the river Tagus.',
      funFact: 'The original Pasteis de Belem have been baked since 1837 from a secret recipe of the Jeronimos monks, said to be known by only a few people. The 25 de Abril bridge looks like the Golden Gate because it was built by the same company that built the Bay Bridge in San Francisco.',
      heroImageUrl: img('road'),
      activities: [
        { rank: 1, title: 'Tram 28 and Alfama', description: 'Ride the old yellow tram through the narrow lanes, then get lost in Alfama and listen to fado at night.', imageUrl: img('road', 800) },
        { rank: 2, title: 'Belem', description: 'The Jeronimos Monastery, the Belem Tower and warm custard tarts straight from the oven.', imageUrl: img('planning', 800) },
        { rank: 3, title: 'Miradouros at sunset', description: 'Senhora do Monte, Santa Luzia and Portas do Sol - the city\'s best viewpoints over the rooftops.', imageUrl: img('road', 800) },
        { rank: 4, title: 'Bairro Alto and LX Factory', description: 'Street bars in the evening and a creative weekend market in a former factory.', imageUrl: img('road', 800) },
        { rank: 5, title: 'Day trip to Sintra', description: 'The colourful Pena Palace, the mysterious well of Quinta da Regaleira and Cabo da Roca by the ocean.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('road', 1200), caption: 'Lisbon streets' },
        { url: img('planning', 1200), caption: 'Belem' },
      ],
    },
    {
      slug: 'madeira',
      name: 'Madeira',
      description: 'The island of eternal spring: laurel forests, mountain peaks above the clouds, levada trails and the flowery capital Funchal.',
      funFact: 'Madeira has more than 2,000 km of levadas - narrow water channels built since the 15th century that are now walking trails. Its Laurisilva forest is a UNESCO World Heritage site, and Cristiano Ronaldo was born in Funchal.',
      heroImageUrl: img('mountains'),
      activities: [
        { rank: 1, title: 'Pico do Arieiro to Pico Ruivo', description: 'A spectacular ridge hike between the island\'s highest peaks, often above a sea of clouds.', imageUrl: img('mountains', 800) },
        { rank: 2, title: 'Levada walks', description: '25 Fontes and Caldeirao Verde: easy trails along the water channels to waterfalls in the laurel forest.', imageUrl: img('landscape', 800) },
        { rank: 3, title: 'Monte toboggan ride', description: 'Slide down from Monte to Funchal in a wicker sledge steered by two men in straw hats.', imageUrl: img('road', 800) },
        { rank: 4, title: 'Cabo Girao skywalk', description: 'A glass platform on one of the highest sea cliffs in Europe, almost 600 metres above the ocean.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Porto Moniz lava pools', description: 'Swim in natural volcanic pools filled by the Atlantic waves.', imageUrl: img('lake', 800) },
      ],
      gallery: [
        { url: img('mountains', 1200), caption: 'Madeira peaks' },
        { url: img('landscape', 1200), caption: 'Levada trail' },
      ],
    },
  ],
};

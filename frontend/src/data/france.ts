import type { Destination } from '../types';
import { img } from './img';

// Photos are generic placeholders (see img.ts) until they are replaced with your own.
export const france: Destination = {
  slug: 'france',
  name: 'France',
  flag: '\u{1F1EB}\u{1F1F7}',
  region: 'Europe',
  vibes: ['Culture', 'Beach', 'Nature'],
  tagline: 'Fairy-tale Alsace, the city of love, the glamour of the Riviera and a wild island in the sea.',
  description:
    'France in all its moods: half-timbered villages and Christmas markets in Alsace, the magic of Paris, lemon-yellow towns and turquoise bays on the Cote d\'Azur, the yachts of Saint-Tropez, the Gothic spires of Rouen and the mountains-meet-the-sea beauty of Corsica.',
  bestTimeToVisit: 'April - June and September - October for cities and the coast (mild, fewer crowds); July - August for beaches and Corsica; late November - December for the Alsace Christmas markets',
  heroImageUrl: img('road'),
  lat: 46.6,
  lng: 2.4,
  places: [
    {
      slug: 'alsace',
      name: 'Colmar & Strasbourg',
      description: 'Colourful half-timbered houses, flower-filled canals and wine villages in Alsace, close to the German border.',
      funFact: 'Colmar is the birthplace of Frederic Auguste Bartholdi, the sculptor of the Statue of Liberty - a 12-metre replica greets you at the northern entrance of the town.',
      heroImageUrl: img('road'),
      activities: [
        { rank: 1, title: 'Little Venice in Colmar', description: 'Pastel houses along the Lauch canal - take a small flat-bottomed boat or walk it at golden hour.', imageUrl: img('road', 800) },
        { rank: 2, title: 'Petite France in Strasbourg', description: 'Half-timbered tanners\' houses, covered bridges and locks in the old town, a UNESCO World Heritage site.', imageUrl: img('road', 800) },
        { rank: 3, title: 'Strasbourg Cathedral', description: 'A pink sandstone masterpiece with an astronomical clock that comes alive every day at 12:30.', imageUrl: img('planning', 800) },
        { rank: 4, title: 'Alsace Wine Route', description: 'Riquewihr, Eguisheim and Kaysersberg: storybook villages with Riesling and Gewurztraminer tastings.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Christmas markets', description: 'From late November the whole region glows with lights, mulled wine and gingerbread.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('road', 1200), caption: 'Half-timbered houses' },
        { url: img('landscape', 1200), caption: 'Alsace vineyards' },
      ],
    },
    {
      slug: 'paris',
      name: 'Paris',
      description: 'The city of light and love: grand boulevards, cafe terraces, world-class museums and the Eiffel Tower sparkling at night.',
      funFact: 'The Eiffel Tower grows by up to 15 cm in summer, because its iron expands in the heat. It was meant to stand for only 20 years after the 1889 World\'s Fair.',
      heroImageUrl: img('planning'),
      activities: [
        { rank: 1, title: 'Eiffel Tower sparkle', description: 'For five minutes every hour after dark the tower glitters - watch it from Trocadero or a Seine cruise.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'The Louvre and the Musee d\'Orsay', description: 'The Mona Lisa, then the Impressionists in a former railway station. Book timed tickets ahead.', imageUrl: img('planning', 800) },
        { rank: 3, title: 'Montmartre', description: 'Sacre-Coeur, painters on Place du Tertre and the best sunset view over the rooftops.', imageUrl: img('road', 800) },
        { rank: 4, title: 'Le Marais and a picnic by the Seine', description: 'Boutiques, falafel on Rue des Rosiers, then cheese, a baguette and wine on the riverbank.', imageUrl: img('road', 800) },
        { rank: 5, title: 'Day trip to Versailles', description: 'The Hall of Mirrors and Marie Antoinette\'s gardens, 40 minutes away by train.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('planning', 1200), caption: 'Paris' },
        { url: img('road', 1200), caption: 'Parisian streets' },
      ],
    },
    {
      slug: 'cote-d-azur',
      name: 'Cote d\'Azur (Menton, Nice, Villefranche)',
      description: 'The French Riviera at its most charming: the lemon-coloured old town of Menton, the seafront of Nice and the bay of Villefranche-sur-Mer.',
      funFact: 'The Promenade des Anglais in Nice is named after the English winter visitors who paid for the first seaside path in the 1820s. Menton celebrates its lemons with a giant Lemon Festival every February.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Old town of Menton', description: 'Steep lanes of orange and yellow houses climbing to the Basilica of Saint-Michel, just before the Italian border.', imageUrl: img('landscape', 800) },
        { rank: 2, title: 'Promenade des Anglais and Old Nice', description: 'Walk the seafront, then the flower market on Cours Saleya and socca (chickpea pancake) in the old town.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Castle Hill in Nice', description: 'Climb (or take the lift) for the classic view over the Baie des Anges.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Villefranche-sur-Mer', description: 'A pastel fishing village on one of the deepest natural bays in the Mediterranean - swim, then lunch by the harbour.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Coastal train hop', description: 'The local train links Nice, Villefranche, Monaco and Menton along the sea - easy and cheap.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Riviera bay' },
        { url: img('landscape', 1200), caption: 'Menton old town' },
      ],
    },
    {
      slug: 'saint-tropez',
      name: 'Saint-Tropez',
      description: 'A small fishing port turned legend: superyachts, pastel houses, golden beaches and long Provencal lunches.',
      funFact: 'Saint-Tropez was a quiet fishing village until the 1956 film "And God Created Woman", starring Brigitte Bardot, made it the most glamorous spot on the Riviera.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'The Old Port at sunset', description: 'Watch the yachts come in from a cafe terrace, with painters setting up along the quay.', imageUrl: img('lake', 800) },
        { rank: 2, title: 'Pampelonne beach', description: 'Five kilometres of golden sand with famous beach clubs and quieter public stretches.', imageUrl: img('landscape', 800) },
        { rank: 3, title: 'Citadel and La Ponche', description: 'Climb to the 17th-century fortress for the view, then wander the old fishermen\'s quarter.', imageUrl: img('road', 800) },
        { rank: 4, title: 'Place des Lices market', description: 'Tuesday and Saturday mornings: Provencal produce, then a game of petanque under the plane trees.', imageUrl: img('road', 800) },
        { rank: 5, title: 'Coastal path', description: 'The sentier du littoral leads past hidden coves and pine trees - bring a swimsuit.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Saint-Tropez harbour' },
        { url: img('landscape', 1200), caption: 'Pampelonne beach' },
      ],
    },
    {
      slug: 'rouen',
      name: 'Rouen',
      description: 'The medieval capital of Normandy: a Gothic cathedral, crooked half-timbered streets and the story of Joan of Arc.',
      funFact: 'Claude Monet painted the facade of Rouen Cathedral more than 30 times, to capture how the light changed it at different hours. Joan of Arc was tried and burned in Rouen in 1431.',
      heroImageUrl: img('road'),
      activities: [
        { rank: 1, title: 'Rouen Cathedral', description: 'The cathedral Monet painted again and again - in summer a light show is projected on its facade at night.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'Gros-Horloge', description: 'A Renaissance astronomical clock set in an arch over the main street; you can climb the belfry.', imageUrl: img('road', 800) },
        { rank: 3, title: 'Old Market Square', description: 'Where Joan of Arc died, now home to a striking modern church and lively restaurants.', imageUrl: img('road', 800) },
        { rank: 4, title: 'Half-timbered old town', description: 'Rue du Gros-Horloge, Rue Eau-de-Robec and the Aitre Saint-Maclou, a medieval plague cemetery.', imageUrl: img('road', 800) },
        { rank: 5, title: 'Day trip to Giverny or Etretat', description: 'Monet\'s water-lily garden, or the white cliffs and arches of the Normandy coast.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('road', 1200), caption: 'Old Rouen' },
        { url: img('planning', 1200), caption: 'Rouen Cathedral' },
      ],
    },
    {
      slug: 'corsica',
      name: 'Corsica',
      description: 'The "Isle of Beauty": granite mountains dropping into turquoise water, wild beaches and proud hilltop villages.',
      funFact: 'Napoleon Bonaparte was born in Ajaccio, Corsica, in 1769. The island is also home to the GR20, often called the toughest long-distance hiking trail in Europe.',
      heroImageUrl: img('mountains'),
      activities: [
        { rank: 1, title: 'Bonifacio', description: 'A white-cliff old town hanging over the sea - take a boat trip to see it from below.', imageUrl: img('landscape', 800) },
        { rank: 2, title: 'Palombaggia and Santa Giulia beaches', description: 'Fine sand, pine trees and shallow, crystal-clear water in the south.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Calanques de Piana', description: 'Red granite cliffs above the Gulf of Porto, a UNESCO site - drive or hike at sunset.', imageUrl: img('mountains', 800) },
        { rank: 4, title: 'Hike a stage of the GR20', description: 'Or an easier walk to mountain lakes and natural pools in the Restonica valley.', imageUrl: img('mountains', 800) },
        { rank: 5, title: 'Ajaccio and Corsican food', description: 'Napoleon\'s birthplace, then figatellu sausage, brocciu cheese and chestnut cake.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('mountains', 1200), caption: 'Corsican mountains' },
        { url: img('lake', 1200), caption: 'Turquoise coves' },
      ],
    },
  ],
};

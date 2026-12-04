import type { Destination } from '../types';
import { img } from './img';

// Photos are generic placeholders (see img.ts) until they are replaced with your own.
export const switzerland: Destination = {
  slug: 'switzerland',
  name: 'Switzerland',
  flag: '\u{1F1E8}\u{1F1ED}',
  region: 'Europe',
  vibes: ['Nature', 'Culture'],
  tagline: 'Waterfall valleys, the Matterhorn, turquoise lakes and trains that climb into the clouds.',
  description:
    'Switzerland is the Alps at their most perfect: a valley of 72 waterfalls in Lauterbrunnen, the Eiger above Grindelwald, the car-free village of Zermatt under the Matterhorn, Interlaken between two turquoise lakes and the medieval bridges of Lucerne - all linked by some of the most scenic trains in the world.',
  bestTimeToVisit:
    'June - September for hiking, lakes and mountain trains; late May - June for the waterfalls at full power; December - March for skiing and snowy villages',
  heroImageUrl: img('mountains'),
  lat: 46.8,
  lng: 8.2,
  places: [
    {
      slug: 'lauterbrunnen-grindelwald',
      name: 'Lauterbrunnen & Grindelwald',
      description: 'Two villages in the Jungfrau region: a deep green valley lined with waterfalls, and a mountain village at the foot of the Eiger.',
      funFact: 'The Lauterbrunnen valley has 72 waterfalls. J.R.R. Tolkien hiked here in 1911, and the valley is said to have inspired Rivendell in The Lord of the Rings.',
      heroImageUrl: img('mountains'),
      activities: [
        { rank: 1, title: 'Staubbach and Trummelbach Falls', description: 'Walk behind the 297-metre Staubbach Falls, then see ten glacier waterfalls thundering inside the mountain at Trummelbach.', imageUrl: img('landscape', 800) },
        { rank: 2, title: 'Jungfraujoch - Top of Europe', description: 'The highest railway station in Europe (3,454 m), with an ice palace and a view over the Aletsch Glacier. Go on a clear day.', imageUrl: img('mountains', 800) },
        { rank: 3, title: 'Grindelwald First and Bachalpsee', description: 'The First Cliff Walk hanging off the rock, then an easy hike to a lake that mirrors the snowy peaks.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Murren and Wengen', description: 'Car-free villages on the cliffs above the valley, reached by cable car or train - perfect for a slow afternoon.', imageUrl: img('dolomites', 800) },
        { rank: 5, title: 'Eiger Trail', description: 'A hike right under the famous North Face, from Eigergletscher down to Alpiglen.', imageUrl: img('mountains', 800) },
      ],
      gallery: [
        { url: img('mountains', 1200), caption: 'Lauterbrunnen valley' },
        { url: img('lake', 1200), caption: 'Bachalpsee' },
      ],
    },
    {
      slug: 'zermatt',
      name: 'Zermatt',
      description: 'A car-free mountain village with wooden chalets, electric taxis and the Matterhorn rising above every street.',
      funFact: 'No petrol cars are allowed in Zermatt - only small electric taxis and horse carriages. The Matterhorn (4,478 m) was first climbed in 1865, and four of the seven climbers died on the way down.',
      heroImageUrl: img('dolomites'),
      activities: [
        { rank: 1, title: 'Gornergrat railway', description: 'A cog railway climbs to 3,089 m for a view of the Matterhorn and 29 peaks over 4,000 m.', imageUrl: img('mountains', 800) },
        { rank: 2, title: 'Five Lakes Walk', description: 'An easy hike past five mountain lakes - Stellisee gives the famous Matterhorn reflection on a calm morning.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Matterhorn Glacier Paradise', description: 'The highest cable car station in Europe (3,883 m), with an ice palace and snow even in summer.', imageUrl: img('mountains', 800) },
        { rank: 4, title: 'Sunrise on the Matterhorn', description: 'Watch the peak turn pink and gold from the Kirchbrucke bridge in the village centre.', imageUrl: img('dolomites', 800) },
        { rank: 5, title: 'Glacier Express', description: 'The "slowest express train in the world" - about 8 hours to St. Moritz over 291 bridges and through 91 tunnels.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('dolomites', 1200), caption: 'The Matterhorn' },
        { url: img('lake', 1200), caption: 'Mountain lake reflection' },
      ],
    },
    {
      slug: 'interlaken',
      name: 'Interlaken',
      description: 'The adventure capital of Switzerland, between the turquoise lakes of Thun and Brienz, with the Jungfrau peaks in the background.',
      funFact: 'Interlaken takes its name from the Latin "inter lacus" - "between the lakes". Lake Brienz gets its bright turquoise colour from fine glacier silt.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Paragliding over Interlaken', description: 'A tandem flight from Beatenberg, landing in the middle of town with the lakes on both sides.', imageUrl: img('landscape', 800) },
        { rank: 2, title: 'Harder Kulm at sunset', description: 'A funicular up to a viewing platform above both lakes and the Eiger, Monch and Jungfrau.', imageUrl: img('mountains', 800) },
        { rank: 3, title: 'Lake Brienz and Iseltwald', description: 'Take the boat across the turquoise lake to the little village of Iseltwald and its famous pier.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Lake Thun castles', description: 'Cruise past Oberhofen and Spiez castles, then walk the old town of Thun.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Schynige Platte', description: 'A vintage cog train to an alpine flower garden and a ridge walk with views over the lakes.', imageUrl: img('dolomites', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Lake Brienz' },
        { url: img('mountains', 1200), caption: 'View from Harder Kulm' },
      ],
    },
    {
      slug: 'lucerne',
      name: 'Lucerne',
      description: 'A postcard city on a lake surrounded by mountains: painted houses, a medieval wooden bridge and paddle steamers.',
      funFact: 'The Chapel Bridge, built in the 14th century, is one of the oldest covered wooden bridges in Europe. Mark Twain called the city\'s Lion Monument "the most mournful and moving piece of stone in the world".',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Chapel Bridge and old town', description: 'Cross the flower-covered wooden bridge, then wander the squares with painted facades.', imageUrl: img('road', 800) },
        { rank: 2, title: 'Mount Pilatus', description: 'Ride up on the steepest cogwheel railway in the world, then come down by cable car - the "Golden Round Trip".', imageUrl: img('mountains', 800) },
        { rank: 3, title: 'Lake Lucerne by paddle steamer', description: 'A historic steamboat to Vitznau or Weggis, past villages and steep green shores.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Mount Rigi', description: 'The "Queen of the Mountains", reached by Europe\'s first mountain railway (1871), with a sea-of-clouds view.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Lion Monument and Musegg Wall', description: 'The carved dying lion, then walk the old city walls and climb their towers for free.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Lake Lucerne' },
        { url: img('road', 1200), caption: 'Lucerne old town' },
      ],
    },
  ],
};

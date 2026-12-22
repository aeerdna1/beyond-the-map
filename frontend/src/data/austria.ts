import type { Destination } from '../types';
import { img } from './img';

// Photos are generic placeholders (see img.ts) until they are replaced with your own.
export const austria: Destination = {
  slug: 'austria',
  name: 'Austria',
  flag: '\u{1F1E6}\u{1F1F9}',
  region: 'Europe',
  vibes: ['Culture', 'Nature'],
  tagline: 'Imperial palaces and coffee houses in Vienna, Mozart in Salzburg and lakes mirrored under the Alps.',
  description:
    'Austria fits two very different trips into one small country: the grand cafés, palaces and concert halls of Vienna and Salzburg, and an Alpine world of glassy lakes, fairy-tale villages like Hallstatt and mountains you can reach by cable car straight from the city. Trains are punctual and scenic, and in winter the Christmas markets and ski slopes take over.',
  bestTimeToVisit:
    'May - September for hiking, mountain lakes and Alpine villages; late November - December for the Christmas markets; December - March for skiing; spring and autumn are quieter and pleasant in the cities',
  heroImageUrl: img('mountains'),
  lat: 47.5,
  lng: 14.5,
  places: [
    {
      slug: 'vienna',
      name: 'Vienna',
      description: 'The former Habsburg capital: imperial palaces, grand boulevards, world-famous art and music, and coffee houses where you can sit for hours over a single melange.',
      funFact: 'Schönbrunn Zoo, opened in 1752 in the gardens of Schönbrunn Palace, is the oldest zoo in the world that is still open today.',
      heroImageUrl: img('planning'),
      activities: [
        { rank: 1, title: 'Schönbrunn Palace', description: 'The summer residence of the Habsburgs, with lavish state rooms, French gardens and the Gloriette on the hill, which has the best view back over the palace and the city.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'St. Stephen\'s Cathedral', description: 'The Gothic heart of the city, with its colourful tiled roof. Climb the 343 steps of the south tower for a view over the old town.', imageUrl: img('road', 800) },
        { rank: 3, title: 'A classic coffee house', description: 'Café Central, Sacher or Demel: order a melange and a slice of Sachertorte or apple strudel, and take your time - nobody will rush you.', imageUrl: img('planning', 800) },
        { rank: 4, title: 'Belvedere and Klimt\'s The Kiss', description: 'A baroque palace with the largest collection of Gustav Klimt\'s paintings, including the golden masterpiece The Kiss.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Naschmarkt and the Prater', description: 'Graze through the stalls of the city\'s favourite market, then ride the giant Ferris wheel of the Prater, turning since 1897.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('planning', 1200), caption: 'Schönbrunn Palace' },
        { url: img('road', 1200), caption: 'The streets of the old town' },
      ],
    },
    {
      slug: 'salzburg',
      name: 'Salzburg',
      description: 'Mozart\'s baroque home town on the river Salzach, crowned by a mighty fortress and surrounded by mountains - and the setting of The Sound of Music.',
      funFact: 'Mozart was born in 1756 in the yellow house at Getreidegasse 9. The famous Mozartkugel, a chocolate ball with pistachio marzipan, was invented much later, in 1890, by the Salzburg confectioner Paul Fürst - his shop still makes them by hand.',
      heroImageUrl: img('landscape'),
      activities: [
        { rank: 1, title: 'Hohensalzburg Fortress', description: 'One of the largest and best-preserved medieval castles in Europe. Take the funicular up for the view over the domes of the old town and the Alps.', imageUrl: img('mountains', 800) },
        { rank: 2, title: 'Getreidegasse and Mozart\'s birthplace', description: 'A narrow lane of wrought-iron shop signs and hidden courtyards, with the house where Mozart was born, now a museum.', imageUrl: img('road', 800) },
        { rank: 3, title: 'Mirabell Gardens', description: 'Flower beds, fountains and the steps where Maria and the children sang "Do-Re-Mi", with the fortress in the background.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Hellbrunn trick fountains', description: 'A 17th-century prince-archbishop\'s pleasure palace with hidden water jets that still surprise visitors - expect to get a little wet.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Salt mine in Hallein', description: 'Just outside the city, put on miners\' overalls, ride the wooden slides deep into the mountain and cross an underground salt lake.', imageUrl: img('mountains', 800) },
      ],
      gallery: [
        { url: img('landscape', 1200), caption: 'Salzburg and the fortress' },
        { url: img('road', 1200), caption: 'Getreidegasse' },
      ],
    },
    {
      slug: 'hallstatt',
      name: 'Hallstatt and the Salzkammergut',
      description: 'A lake district of emerald water and steep mountains east of Salzburg, with the tiny village of Hallstatt squeezed between the lake and the cliffs.',
      funFact: 'Salt has been mined above Hallstatt for about 7,000 years, making it one of the oldest salt mines in the world. The village is so admired that in 2012 a full-size copy of it was built in Guangdong, China.',
      heroImageUrl: img('lake'),
      activities: [
        { rank: 1, title: 'Hallstatt village and the classic view', description: 'Walk the lakeside lanes early in the morning, before the day-trippers arrive, to the famous viewpoint over the church tower and the lake.', imageUrl: img('lake', 800) },
        { rank: 2, title: 'Salt mine and the Skywalk', description: 'A funicular takes you up to the Skywalk platform high above the village, then into the oldest salt mine in the world.', imageUrl: img('mountains', 800) },
        { rank: 3, title: '5 Fingers viewing platform', description: 'On the Krippenstein mountain, five steel walkways stick out over a 400 m drop, with a view down to the lake. Reached by cable car.', imageUrl: img('mountains', 800) },
        { rank: 4, title: 'Dachstein Giant Ice Cave', description: 'A cave with frozen waterfalls and halls of ice that stays below zero even in summer - bring a warm jacket.', imageUrl: img('landscape', 800) },
        { rank: 5, title: 'Wolfgangsee and the Schafberg railway', description: 'Take a boat across the lake to St. Wolfgang, then the steepest cog railway in Austria up the Schafberg for a view over a dozen lakes.', imageUrl: img('lake', 800) },
      ],
      gallery: [
        { url: img('lake', 1200), caption: 'Hallstatt on the lake' },
        { url: img('mountains', 1200), caption: 'The Dachstein mountains' },
      ],
    },
    {
      slug: 'innsbruck',
      name: 'Innsbruck and Tyrol',
      description: 'The capital of the Alps: a colourful old town in a valley ringed by peaks, with cable cars that take you from the city centre to the high mountains in minutes.',
      funFact: 'The Golden Roof in the old town shines thanks to 2,657 fire-gilded copper tiles. It was built around 1500 for Emperor Maximilian I, who watched festivals and tournaments in the square from its balcony.',
      heroImageUrl: img('mountains'),
      activities: [
        { rank: 1, title: 'Old town and the Golden Roof', description: 'Pastel houses along the river Inn, arcaded streets, the Golden Roof and the imperial Hofburg palace, all within a few minutes\' walk.', imageUrl: img('road', 800) },
        { rank: 2, title: 'Nordkette cable car', description: 'From the city centre, a funicular and two cable cars take you up to about 2,300 m in around 20 minutes, with views over the city and the Karwendel peaks.', imageUrl: img('mountains', 800) },
        { rank: 3, title: 'Swarovski Crystal Worlds', description: 'A giant green-eyed head hides a series of dreamlike crystal rooms created by artists, in Wattens, a short ride from Innsbruck.', imageUrl: img('planning', 800) },
        { rank: 4, title: 'Bergisel ski jump', description: 'The ski jump designed by Zaha Hadid, with a café at the top looking straight down the ramp to the city.', imageUrl: img('mountains', 800) },
        { rank: 5, title: 'Hiking or skiing in the Tyrolean valleys', description: 'The Stubai and Zillertal valleys are close by: alpine huts with Kaiserschmarrn in summer, glaciers and ski slopes in winter.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('mountains', 1200), caption: 'The Nordkette above Innsbruck' },
        { url: img('road', 1200), caption: 'The old town and the Golden Roof' },
      ],
    },
  ],
};

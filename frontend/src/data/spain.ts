import type { Destination } from '../types';
import { img } from './img';

// Photos are generic placeholders (see img.ts) until they are replaced with your own.
export const spain: Destination = {
  slug: 'spain',
  name: 'Spain',
  flag: '\u{1F1EA}\u{1F1F8}',
  region: 'Europe',
  vibes: ['Culture', 'Beach'],
  tagline: 'Gaudí dreams, late-night tapas, flamenco in Moorish courtyards and sunsets that start at ten.',
  description:
    'Spain lives on its own clock: lunch at three, dinner at ten and streets still full at midnight. Barcelona mixes Gaudí with the Mediterranean, Madrid has world-class art and the liveliest tapas bars, while Andalusia - Seville and Granada - is all orange trees, Moorish palaces and flamenco. Fast trains link the big cities, so one trip easily covers several of them.',
  bestTimeToVisit:
    'April - June and September - October, warm and sunny without the peak crowds; July - August is very hot inland and in the south (Seville often passes 40°C), while winter is mild in Andalusia',
  heroImageUrl: img('landscape'),
  lat: 40.2,
  lng: -3.7,
  places: [
    {
      slug: 'barcelona',
      name: 'Barcelona',
      description: 'The capital of Catalonia, between the sea and the hills: Gaudí buildings that look alive, medieval alleys in the Gothic Quarter, a city beach and a food market at every corner.',
      funFact: 'Gaudí worked on the Sagrada Família for more than 40 years and knew he would never see it finished. He wanted its tallest tower to stay just below the hill of Montjuïc, because, he said, his work should not rise above the work of God.',
      heroImageUrl: img('road'),
      activities: [
        { rank: 1, title: 'Sagrada Família', description: 'Gaudí\'s basilica, still being built after more than a century. Go in the morning, when the sun lights the stained glass in blue and green, and book a timed ticket online well ahead.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'Park Güell', description: 'Mosaic benches, a gingerbread-like gatehouse and a view over the whole city to the sea. Entry to the monumental area is timed, so book online.', imageUrl: img('landscape', 800) },
        { rank: 3, title: 'Gothic Quarter and El Born', description: 'Narrow medieval streets, hidden squares and the cathedral, then the Santa Maria del Mar church and the small bars and boutiques of El Born.', imageUrl: img('road', 800) },
        { rank: 4, title: 'La Boqueria and a tapas evening', description: 'Fresh juices, jamón and seafood at the market off La Rambla, then pintxos and vermouth in the bars of El Born or Poble Sec.', imageUrl: img('planning', 800) },
        { rank: 5, title: 'Sunset at the Bunkers del Carmel', description: 'Old anti-aircraft bunkers on a hill with a 360-degree view of the city - bring something to drink and watch the lights come on.', imageUrl: img('mountains', 800) },
      ],
      gallery: [
        { url: img('planning', 1200), caption: 'Sagrada Família' },
        { url: img('road', 1200), caption: 'The Gothic Quarter' },
      ],
    },
    {
      slug: 'madrid',
      name: 'Madrid',
      description: 'The sunny, sociable capital in the middle of the country: three great art museums within walking distance, a royal palace, a huge park and a nightlife that starts after dinner.',
      funFact: 'Sobrino de Botín, a restaurant opened in Madrid in 1725, is recognised by Guinness World Records as the oldest restaurant in the world. Its wood-fired oven has been roasting suckling pig ever since, and Hemingway wrote about it.',
      heroImageUrl: img('planning'),
      activities: [
        { rank: 1, title: 'Prado Museum', description: 'Velázquez, Goya, El Greco and Bosch\'s Garden of Earthly Delights. Entry is free for the last two hours of the day, but the queue is long - a paid ticket in the morning is calmer.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'Retiro Park', description: 'Row a boat on the big lake, then find the glass Palacio de Cristal among the trees. On Sundays the park is full of musicians and families.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Royal Palace and Almudena', description: 'One of the largest royal palaces in Europe, with more than 3,000 rooms, and the cathedral right across the square. The sunset from the Templo de Debod nearby is a classic.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Tapas in La Latina', description: 'On Calle Cava Baja, hop from bar to bar for patatas bravas, croquetas and huevos rotos - on Sunday after the El Rastro flea market the whole neighbourhood is out.', imageUrl: img('road', 800) },
        { rank: 5, title: 'Day trip to Toledo or Segovia', description: 'Half an hour by fast train: Toledo, the hilltop city of three cultures, or Segovia with its Roman aqueduct and fairy-tale Alcázar.', imageUrl: img('mountains', 800) },
      ],
      gallery: [
        { url: img('planning', 1200), caption: 'Gran Vía' },
        { url: img('lake', 1200), caption: 'The lake in Retiro Park' },
      ],
    },
    {
      slug: 'seville',
      name: 'Seville',
      description: 'The heart of Andalusia: orange trees on every street, a Moorish royal palace, the largest Gothic cathedral in the world and flamenco in the bars across the river in Triana.',
      funFact: 'Instead of stairs, the Giralda bell tower of Seville Cathedral has 35 ramps inside, built when it was the minaret of a mosque so that the muezzin could ride up on horseback. Visitors still walk up the same ramps.',
      heroImageUrl: img('landscape'),
      activities: [
        { rank: 1, title: 'Real Alcázar', description: 'A royal palace still in use, full of carved arches, tiles and gardens with fountains and peacocks - some scenes of Game of Thrones were filmed here. Book a time slot online.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'Cathedral and the Giralda', description: 'Walk up the ramps of the Giralda for the view over the rooftops, and look for the tomb of Christopher Columbus inside the cathedral.', imageUrl: img('mountains', 800) },
        { rank: 3, title: 'Plaza de España', description: 'A huge half-circle of brick and painted tiles, with a small canal for rowing boats and a tiled bench for every province of Spain.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Flamenco in Triana', description: 'Cross the river to Triana, the old quarter of potters and flamenco singers, for a show in a small tablao or a spontaneous one in a local bar.', imageUrl: img('road', 800) },
        { rank: 5, title: 'Setas de Sevilla at sunset', description: 'A giant wooden "mushroom" canopy over the old town, with a walkway on top - go up at sunset, then have tapas in the streets around it.', imageUrl: img('planning', 800) },
      ],
      gallery: [
        { url: img('landscape', 1200), caption: 'Plaza de España' },
        { url: img('planning', 1200), caption: 'The gardens of the Real Alcázar' },
      ],
    },
    {
      slug: 'granada',
      name: 'Granada',
      description: 'A city at the foot of the snowy Sierra Nevada, crowned by the Alhambra, the last palace of the Moorish kings of Spain, with a white hillside quarter of narrow lanes facing it.',
      funFact: 'The name Alhambra comes from the Arabic for "the red one", after the colour of its walls at sunset. And in many bars in Granada a small tapa still comes free with every drink you order.',
      heroImageUrl: img('mountains'),
      activities: [
        { rank: 1, title: 'The Alhambra and the Generalife', description: 'Carved stucco, courtyards with pools and the gardens of the Generalife. Entry to the Nasrid Palaces is at a fixed time on your ticket - book weeks or even months ahead.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'Sunset at Mirador de San Nicolás', description: 'From the Albaicín, the old Moorish quarter, watch the Alhambra glow red in front of the Sierra Nevada - often with a guitarist playing nearby.', imageUrl: img('landscape', 800) },
        { rank: 3, title: 'Free tapas crawl', description: 'Order a drink and the tapa comes on its own - each round is a different dish. Calle Navas and the streets around Plaza Nueva are good places to start.', imageUrl: img('road', 800) },
        { rank: 4, title: 'Cave flamenco in Sacromonte', description: 'Flamenco shows in whitewashed caves dug into the hillside, where the Roma community of Granada has lived for centuries.', imageUrl: img('mountains', 800) },
        { rank: 5, title: 'Arab baths', description: 'End the day in a hammam inspired by the old Moorish baths, moving between warm, hot and cold pools under arches lit by lanterns.', imageUrl: img('lake', 800) },
      ],
      gallery: [
        { url: img('planning', 1200), caption: 'The Alhambra' },
        { url: img('mountains', 1200), caption: 'Granada and the Sierra Nevada' },
      ],
    },
  ],
};

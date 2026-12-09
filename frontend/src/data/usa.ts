import type { Destination } from '../types';
import { img } from './img';

// Photos are generic placeholders (see img.ts) until they are replaced with your own.
// Hawaii has its own destination (hawaii.ts); this one covers the mainland.
export const usa: Destination = {
  slug: 'usa',
  name: 'USA',
  flag: '\u{1F1FA}\u{1F1F8}',
  region: 'North America',
  vibes: ['Culture', 'Nature', 'Beach'],
  tagline: 'Red-rock canyons, neon nights in Las Vegas, Miami beaches and the skylines of New York and Seattle.',
  description:
    'The USA is a road trip waiting to happen: glowing slot canyons and the Colorado River in Arizona, the lights of Las Vegas, Art Deco beaches in Miami, the energy of New York, American history in Philadelphia and Washington, D.C., coffee and mountains in Seattle and the sunsets of Los Angeles.',
  bestTimeToVisit:
    'April - May and September - October are best almost everywhere; summer is ideal in Seattle but often over 40°C in Arizona and Nevada; winter is perfect for Miami, mild in Los Angeles and cold in New York',
  heroImageUrl: img('road'),
  lat: 39.5,
  lng: -98.5,
  places: [
    {
      slug: 'arizona-nevada',
      name: 'Arizona & Nevada',
      description: 'The great desert road trip of the American Southwest: slot canyons that glow orange, the Colorado River bending around a cliff, sandstone waves and the neon of Las Vegas. Page is the perfect base, about 4.5 hours by car from Las Vegas.',
      funFact: 'Arizona does not change its clocks for summer time, but the Navajo Nation - where Antelope Canyon is - does. From March to November a tour on Navajo land can run an hour ahead of the town of Page, so always check which time your booking uses.',
      heroImageUrl: img('landscape'),
      activities: [
        { rank: 1, title: 'Antelope Canyon', description: 'A slot canyon carved by water into orange sandstone, on Navajo land and only visited with a Navajo guide. In Upper Antelope beams of light fall to the floor around midday (best April - September); Lower Antelope is narrower, with ladders and stairs. Book weeks ahead.', imageUrl: img('landscape', 800) },
        { rank: 2, title: 'Horseshoe Bend', description: 'The Colorado River makes a perfect horseshoe 300 metres below the cliff edge. An easy 2.4 km round-trip walk from the parking lot - go at sunrise or sunset, and keep well back from the unfenced edge.', imageUrl: img('mountains', 800) },
        { rank: 3, title: 'The Wave', description: 'Swirling stripes of red and white sandstone in the Vermilion Cliffs, on the Arizona - Utah border. Only 64 hikers a day are allowed, picked by lottery on recreation.gov, and the 10 km hike has no marked trail - take plenty of water.', imageUrl: img('landscape', 800) },
        { rank: 4, title: 'Page and Lake Powell', description: 'A small town built in 1957 for the workers of the Glen Canyon Dam. Kayak on Lake Powell into the flooded end of Antelope Canyon, or take a boat between the red canyon walls.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Las Vegas', description: 'Walk the Strip at night, watch the Bellagio fountains dance, see a show and visit old-school Fremont Street - then escape to the red rocks of Red Rock Canyon or the Hoover Dam, both under an hour away.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('landscape', 1200), caption: 'Antelope Canyon' },
        { url: img('mountains', 1200), caption: 'Horseshoe Bend' },
      ],
    },
    {
      slug: 'miami',
      name: 'Miami',
      description: 'Turquoise water, pastel Art Deco hotels, Cuban coffee and street art - a city that feels half American, half Latin American.',
      funFact: 'Miami is the only major city in the USA founded by a woman: Julia Tuttle, who convinced the railway owner Henry Flagler to bring his train south in 1896.',
      heroImageUrl: img('hawaii1'),
      activities: [
        { rank: 1, title: 'South Beach and Ocean Drive', description: 'White sand, colourful lifeguard towers and a promenade lined with pastel Art Deco hotels from the 1930s - most beautiful at night, when the neon comes on.', imageUrl: img('hawaii1', 800) },
        { rank: 2, title: 'Wynwood Walls', description: 'Former warehouses covered in giant murals by street artists from all over the world, surrounded by galleries, breweries and cafes.', imageUrl: img('road', 800) },
        { rank: 3, title: 'Little Havana', description: 'Walk Calle Ocho for a cafecito and a Cuban sandwich, watch the old men play dominoes in Maximo Gomez Park and end the evening with live salsa.', imageUrl: img('planning', 800) },
        { rank: 4, title: 'Everglades airboat ride', description: 'About an hour away, a huge "river of grass" where you glide across the wetlands and spot alligators, turtles and herons.', imageUrl: img('lake', 800) },
        { rank: 5, title: 'Road trip to Key West', description: 'The Overseas Highway hops across the Florida Keys on 42 bridges, including the Seven Mile Bridge - stop to snorkel, then watch the sunset at Mallory Square.', imageUrl: img('road', 800) },
      ],
      gallery: [
        { url: img('hawaii1', 1200), caption: 'South Beach' },
        { url: img('road', 1200), caption: 'Art Deco district' },
      ],
    },
    {
      slug: 'new-york',
      name: 'New York',
      description: 'The city that never sleeps: skyscrapers, yellow taxis, Broadway, world-class museums and a different mood in every neighbourhood.',
      funFact: 'Central Park is bigger than the whole country of Monaco. It was designed in the 1850s, and every hill, lake and rock in it was placed by hand - almost nothing is natural.',
      heroImageUrl: img('planning'),
      activities: [
        { rank: 1, title: 'Central Park', description: 'Rent a bike or a rowing boat, find Bethesda Fountain and Strawberry Fields, and picnic on Sheep Meadow with the skyline all around you.', imageUrl: img('landscape', 800) },
        { rank: 2, title: 'Statue of Liberty and Ellis Island', description: 'Take the ferry to Lady Liberty and the island where 12 million immigrants arrived. For a free view, ride the Staten Island Ferry instead.', imageUrl: img('lake', 800) },
        { rank: 3, title: 'Brooklyn Bridge and DUMBO', description: 'Walk across the bridge from Manhattan early in the morning, then take the classic photo of the Manhattan Bridge on Washington Street in DUMBO.', imageUrl: img('road', 800) },
        { rank: 4, title: 'The city from above', description: 'Top of the Rock gives the best view of the Empire State Building; Summit One Vanderbilt has glass floors and mirror rooms. Go just before sunset.', imageUrl: img('planning', 800) },
        { rank: 5, title: 'Broadway and Times Square', description: 'See a musical on Broadway - the TKTS booth in Times Square sells same-day tickets at a discount - then walk through the lights of Times Square at night.', imageUrl: img('planning', 800) },
      ],
      gallery: [
        { url: img('planning', 1200), caption: 'Manhattan skyline' },
        { url: img('landscape', 1200), caption: 'Central Park' },
      ],
    },
    {
      slug: 'philadelphia',
      name: 'Philadelphia',
      description: 'The birthplace of the United States: brick streets, colonial houses, a famous cracked bell, the Rocky steps and the best cheesesteaks in the country.',
      funFact: 'Philadelphia was the capital of the United States for ten years (1790 - 1800), while Washington, D.C. was being built. Both the Declaration of Independence and the Constitution were signed in Independence Hall.',
      heroImageUrl: img('road'),
      activities: [
        { rank: 1, title: 'Independence Hall and the Liberty Bell', description: 'See the room where the Declaration of Independence was signed in 1776 (free timed tickets), then the famous cracked bell across the street.', imageUrl: img('road', 800) },
        { rank: 2, title: 'The Rocky Steps', description: 'Run up the 72 steps of the Philadelphia Museum of Art like Rocky Balboa, take a photo with his statue - then go inside for one of the best art collections in the USA.', imageUrl: img('planning', 800) },
        { rank: 3, title: 'Reading Terminal Market and cheesesteaks', description: 'A huge indoor market from 1893 with Amish bakers and local food, then the great cheesesteak debate: Pat\'s or Geno\'s in South Philly?', imageUrl: img('planning', 800) },
        { rank: 4, title: 'Elfreth\'s Alley', description: 'Tiny brick houses with flower boxes on the oldest street in America that people still live on, dating from 1702.', imageUrl: img('road', 800) },
        { rank: 5, title: 'Magic Gardens and the murals', description: 'A whole building covered in mosaics of broken tiles, mirrors and bottles - and more than 4,000 murals around the city, the biggest outdoor art collection in the country.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('road', 1200), caption: 'Old City Philadelphia' },
        { url: img('planning', 1200), caption: 'Philadelphia Museum of Art' },
      ],
    },
    {
      slug: 'washington-dc',
      name: 'Washington, D.C.',
      description: 'The capital of the USA: white marble monuments, the Capitol and the White House, and some of the best museums in the world - most of them free.',
      funFact: 'The Japanese cherry trees around the Tidal Basin were a gift from the mayor of Tokyo in 1912. More than 3,000 were planted, and they bloom for only a week or two, usually in late March or early April.',
      heroImageUrl: img('planning'),
      activities: [
        { rank: 1, title: 'The National Mall at night', description: 'Walk from the Capitol to the Washington Monument and the Lincoln Memorial, past the Reflecting Pool - the monuments are lit up and much quieter after dark.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'The Smithsonian museums', description: 'All free: the Air and Space Museum, the Natural History Museum with the Hope Diamond, and the moving Museum of African American History and Culture.', imageUrl: img('planning', 800) },
        { rank: 3, title: 'The Capitol and the Library of Congress', description: 'Book a free tour of the Capitol, then walk through the tunnel to the Library of Congress, with one of the most beautiful reading rooms in the world.', imageUrl: img('road', 800) },
        { rank: 4, title: 'The White House', description: 'See it from Lafayette Square on the north side or from the Ellipse on the south. Tours inside must be requested months ahead, through your embassy if you are not American.', imageUrl: img('planning', 800) },
        { rank: 5, title: 'Georgetown and the cherry blossoms', description: 'Cobblestone streets, row houses and the canal towpath in Georgetown - and in spring, a walk around the Tidal Basin under the cherry blossoms.', imageUrl: img('landscape', 800) },
      ],
      gallery: [
        { url: img('planning', 1200), caption: 'Lincoln Memorial' },
        { url: img('landscape', 1200), caption: 'Cherry blossoms at the Tidal Basin' },
      ],
    },
    {
      slug: 'seattle',
      name: 'Seattle',
      description: 'A green city on the water between snowy mountains: a famous market, the Space Needle, ferries across Puget Sound and Mount Rainier on the horizon.',
      funFact: 'Seattle is known for rain, but it actually gets less rain in a year than New York or Miami. It just rains often, in a light drizzle - locals rarely bother with umbrellas.',
      heroImageUrl: img('norway2'),
      activities: [
        { rank: 1, title: 'Pike Place Market', description: 'A market from 1907 where fishmongers throw salmon across the counter, with flower stalls, the gum wall and the oldest Starbucks still open.', imageUrl: img('planning', 800) },
        { rank: 2, title: 'Space Needle and Chihuly Garden and Glass', description: 'The tower of the 1962 World\'s Fair, with a rotating glass floor, and next door a garden of colourful glass sculptures by Dale Chihuly.', imageUrl: img('planning', 800) },
        { rank: 3, title: 'Ferry to Bainbridge Island', description: 'A 35-minute ferry ride with the best view of the skyline and, on a clear day, Mount Rainier - then a walk and lunch in the island village.', imageUrl: img('lake', 800) },
        { rank: 4, title: 'Mount Rainier National Park', description: 'About two hours away: a volcano covered in glaciers, with meadows full of wildflowers in July and August around Paradise.', imageUrl: img('mountains', 800) },
        { rank: 5, title: 'Kerry Park and the Fremont Troll', description: 'The postcard view of the Space Needle with Mount Rainier behind it from Kerry Park at sunset, and a giant troll crushing a car under a bridge in Fremont.', imageUrl: img('norway2', 800) },
      ],
      gallery: [
        { url: img('norway2', 1200), caption: 'Seattle waterfront' },
        { url: img('mountains', 1200), caption: 'Mount Rainier' },
      ],
    },
    {
      slug: 'los-angeles',
      name: 'Los Angeles',
      description: 'Palm trees, beaches and Hollywood: a huge sunny city where film studios, surf beaches and canyon hikes are all a short drive apart.',
      funFact: 'The Hollywood Sign was put up in 1923 as an advert for a housing development and read "HOLLYWOODLAND". The last four letters were removed in 1949.',
      heroImageUrl: img('hawaii2'),
      activities: [
        { rank: 1, title: 'Griffith Observatory and the Hollywood Sign', description: 'Free entry, a view over the whole city and the best view of the Hollywood Sign - come for sunset, then stay to look through the telescopes.', imageUrl: img('landscape', 800) },
        { rank: 2, title: 'Santa Monica and Venice Beach', description: 'The pier with its Ferris wheel, then rent a bike and ride along the beach to the skaters and street performers of Venice and its quiet canals.', imageUrl: img('hawaii2', 800) },
        { rank: 3, title: 'Hollywood Walk of Fame', description: 'Find your favourite stars on Hollywood Boulevard and the handprints in front of the TCL Chinese Theatre - or take a studio tour at Warner Bros. or Universal.', imageUrl: img('road', 800) },
        { rank: 4, title: 'The Getty Center', description: 'Free art, gardens and white buildings on a hill, with Van Gogh\'s Irises and a view from the mountains to the ocean.', imageUrl: img('planning', 800) },
        { rank: 5, title: 'Malibu', description: 'Drive the Pacific Coast Highway to El Matador Beach, with sea stacks and rock arches - one of the best places in California to watch the sunset.', imageUrl: img('hawaii2', 800) },
      ],
      gallery: [
        { url: img('hawaii2', 1200), caption: 'Malibu coast' },
        { url: img('landscape', 1200), caption: 'View from Griffith Observatory' },
      ],
    },
  ],
};

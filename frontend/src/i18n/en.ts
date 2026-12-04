import type { Region, Vibe } from '../types';

// Fixed-length lists, so a translation with a missing item fails the build too.
type Step = { title: string; text: string };
type Steps = [Step, Step, Step];
type Budgets = [string, string, string, string];

// English interface text. This is the reference dictionary: ro.ts must provide every key
// with the same shape, which TypeScript checks at build time (`const ro: Dict`).
// Destination content (places, fun facts, top 5) lives in src/data and is not translated here.
const en = {
  meta: {
    siteName: 'Beyond the Map',
    defaultTitle: 'Beyond the Map - Craft a life that feels like you',
    description:
      'Craft a life that feels like you. Curated destinations and custom trips from someone who has travelled to 35+ countries.',
    notFound: 'Not found',
  },
  nav: {
    home: 'Home',
    destinations: 'Destinations',
    about: 'About me',
    planTrip: 'Plan my trip',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
  },
  footer: {
    tagline: 'Craft a life that feels like you. Custom trips inspired by 35+ countries of real experience.',
    explore: 'Explore',
    privacy: 'Privacy policy',
    sayHello: 'Say hello',
    photos: 'Placeholder photos from Unsplash',
  },
  common: { close: 'Close', back: 'Back' },
  regions: {
    Asia: 'Asia',
    Europe: 'Europe',
    Africa: 'Africa',
    'South America': 'South America',
    Islands: 'Islands',
  } as Record<Region, string>,
  vibes: { Beach: 'Beach', Nature: 'Nature', Culture: 'Culture' } as Record<Vibe, string>,
  hero: {
    badge: '🌍 35+ countries · real experiences',
    titleStart: 'Craft a life that ',
    titleEm: 'feels like you.',
    question: 'Do you want to see…',
    words: ['Tokyo?', 'the Sahara?', 'the Northern Lights?', "Bali's rice terraces?", 'the fjords?', 'the Pyramids?'],
    together: "Let's start this journey together.",
    start: 'Start the journey',
    plan: 'Plan my trip',
    captions: { kyoto: 'Kyoto', iceland: 'Iceland', chefchaouen: 'Chefchaouen' },
  },
  status: {
    loading: 'Loading',
    lostTitle: 'Looks like we got lost',
    notFound: {
      page: "We couldn't find this page.",
      destination: "We couldn't find this destination.",
      place: "We couldn't find this place.",
    },
    seeAll: 'See all destinations',
    loadErrorTitle: "This page didn't load",
    loadErrorText: 'Check your connection, then try again.',
    reload: 'Try again',
  },
  card: {
    places: (n: number) => `${n} ${n === 1 ? 'place' : 'places'} to discover`,
    explore: 'Explore →',
  },
  home: {
    aboutKicker: "Hi, I'm your travel friend",
    aboutTitle: '35+ countries, one story',
    aboutText:
      "After traveling to more than 35 countries, I've collected the places, moments and hidden gems that changed the way I see the world. This is my experience, and I want to share it with you, so your next journey feels like it was made just for you.",
    readStory: 'Read my story',
    roadAlt: 'On the road',
    featuredKicker: 'Where to next?',
    featuredTitle: 'Featured destinations',
    seeAll: 'See all destinations →',
    howKicker: 'How it works',
    howTitle: 'Your trip in 3 easy steps',
    step: (n: number) => `Step ${n}`,
    steps: [
      { title: 'Tell me your dream', text: 'Fill in a short form: where, when, who, and what kind of trip makes you happy.' },
      { title: 'I craft your itinerary', text: 'A day-by-day plan built from places I have actually been to and loved.' },
      { title: 'You live it', text: 'Pack your bags. I stay one message away for tips while you travel.' },
    ] as Steps,
    globeKicker: 'Spin the globe',
    globeTitle: 'Where will you go next?',
    globeText: 'Every pin is a destination I know well. Drag the globe to explore, then pick a place to see my favourite spots there.',
    globeLabel: 'A turning globe with a pin for each destination',
    ctaTitle: 'Ready when you are.',
    ctaText: "Tell me where your heart wants to go - I'll turn it into a trip that feels like you.",
    ctaButton: 'Plan my trip ✈',
  },
  destinations: {
    kicker: 'Explore',
    title: 'Destinations',
    intro: "Countries, islands and regions I have explored - each with the places I'd send my best friend to.",
    all: 'All',
    noMatch: 'No destinations match these filters yet - try another combination.',
  },
  country: {
    back: '← All destinations',
    bestTime: '☀️ Best time to visit',
    currency: '💰 Local currency',
    placesIn: (name: string) => `Places I love in ${name}`,
    comingSoon: 'Coming soon',
    top5: 'Top 5 things to do →',
    planTo: (name: string) => `Plan a trip to ${name} ✈`,
    travelConditions: 'Travel conditions from Romania',
    travelConditionsHint: (name: string) =>
      `Official entry requirements for Romanian citizens travelling to ${name} (Romanian Ministry of Foreign Affairs, opens in a new tab)`,
  },
  place: {
    didYouKnow: '💡 Did you know?',
    top5: 'Top 5 things to do',
    comingSoonTitle: (name: string) => `My top 5 for ${name} is coming soon`,
    comingSoonText: "I'm still writing this one up - but I'd love to plan it with you right now.",
    gallery: 'Gallery',
    dreaming: (name: string) => `Dreaming of ${name}?`,
    dreamingText: "I'll build a trip around it - with all the hidden gems.",
    planHere: 'Plan a trip here ✈',
    moreIn: (name: string) => `More in ${name}`,
  },
  about: {
    kicker: 'About me',
    titleStart: '35+ countries later, ',
    titleEm: 'this is my story',
    intro:
      'After traveling through more than 35 countries, I have gathered a collection of places, encounters, and hidden treasures that forever changed the way I see the world. Now, I want to share those stories with you, so your next journey feels like more than a destination. I want it to feel as if it were created especially for you.',
    story:
      'It all began with a backpack, a cheap flight, and the desire to discover what lay beyond the horizon. It grew into a life woven from sunrise hikes, the aromas of night markets, footsteps across glaciers, tropical beaches and conversations with strangers who eventually became friends. Today, I want to help you create an adventure of your own, one that reflects your rhythm, your curiosity, and your unique way of experiencing the world.',
    quoteLabel: 'My favourite quote',
    quote: 'I love travelling because it breaks the illusion that your current life is the only possible one.',
    cta: "Let's plan your trip",
    stats: {
      countries: 'countries',
      destinations: 'destinations on this site',
      places: 'places with my top 5',
      sunsets: 'sunsets watched',
    },
    beenTitle: "Where I've been",
    beenIntro: 'Hover over (or tap) a country to see its name, or zoom in on a continent.',
    mapWorld: 'Whole world',
    mapLabel: (n: number) => `World map with the ${n} countries I have visited highlighted`,
    continents: {
      europe: 'Europe',
      asia: 'Asia',
      africa: 'Africa',
      northAmerica: 'North America & the Caribbean',
      southAmerica: 'South America',
    },
  },
  planTrip: {
    kicker: 'Plan my trip',
    title: "Let's craft your journey",
    intro:
      "Tell me a little about the trip you're dreaming of. I'll reply within 24 hours with ideas and next steps - no commitment needed.",
    talkDirect: 'Prefer to talk directly?',
    chat: 'Chat with me',
    phone: 'Phone',
    email: 'Email',
  },
  form: {
    name: 'Your name *',
    namePlaceholder: 'Ana Popescu',
    email: 'Email *',
    emailPlaceholder: 'ana@email.com',
    phone: 'Phone / WhatsApp',
    travelers: 'Travellers *',
    where: 'Where would you like to go? *',
    notSure: '🤔 Not sure yet',
    from: 'From',
    to: 'To',
    budget: 'Budget *',
    chooseRange: 'Choose a range',
    // Same order as BUDGET_VALUES in ContactForm.tsx; only the label is translated.
    budgets: ['< 1,500 EUR / person', '1,500 - 3,000 EUR / person', '3,000 - 5,000 EUR / person', '5,000+ EUR / person'] as Budgets,
    style: 'Travel style *',
    styles: { relax: '🏝️ Relax', adventure: '🧗 Adventure', culture: '🏯 Culture', mix: '✨ A bit of everything' },
    message: 'Tell me about your dream trip',
    messagePlaceholder: 'Honeymoon? First big trip? Foodie adventure?',
    consentBefore: 'I agree that my data is used to contact me about my trip. See the ',
    consentLink: 'Privacy Policy',
    consentAfter: '. *',
    sending: 'Sending…',
    submit: 'Send my trip request ✈',
    sendError: 'Sorry, the form could not be sent right now. Please message me on WhatsApp or by email instead.',
    thanksTitle: 'Thank you!',
    thanksText: "I'll get back to you within 24h. A confirmation is on its way to your inbox.",
    errors: {
      name: 'Please tell me your name',
      email: 'That email does not look right',
      destinations: 'Pick at least one destination (or "Not sure yet")',
      travelers: 'How many people? (1 - 50)',
      budget: 'Choose a budget range',
      style: 'Choose a travel style',
      consent: 'Please accept so I can contact you',
      dates: 'Return date must be after departure',
    },
  },
  privacy: {
    title: 'Privacy policy',
    // Update the date in BOTH en.ts and ro.ts whenever the policy text changes.
    lastUpdated: 'Last updated: 25 November 2026',
    whoTitle: 'Who I am',
    who: (name: string) =>
      `This website, Beyond the Map, is run by ${name}, a private individual based in Romania. I am the data controller for the personal data you send through this site.`,
    contactTitle: 'How to contact me',
    email: 'Email',
    phone: 'Phone / WhatsApp',
    contactNote: 'For any privacy question or request, email is the fastest way to reach me.',
    collectTitle: 'What I collect',
    collect:
      'When you submit the "Plan my trip" form I collect your name, email, phone number (optional), the destinations you are interested in, travel dates, number of travellers, budget range, travel style and your message.',
    whyTitle: 'Why',
    why: 'Only to answer your request and plan your trip (legal basis: your consent, Art. 6(1)(a) GDPR). I never sell your data or use it for unrelated marketing. Filling in the form is voluntary, but without your contact details I cannot reply to you.',
    howLongTitle: 'How long',
    howLong: 'Trip requests are kept for up to 24 months after our last contact, then deleted.',
    rightsTitle: 'Your rights',
    rights:
      'You can ask to see, correct or delete your data, or withdraw your consent at any time, by writing to the email address above. Withdrawing consent does not affect anything done before you withdrew it. You can also complain to your national data protection authority (in Romania: ANSPDCP, www.dataprotection.ro).',
    processorsTitle: 'Processors',
    processors: 'Hosting provider, email delivery provider and image CDN - each bound by a data processing agreement.',
  },
};

export type Dict = typeof en;
export default en;

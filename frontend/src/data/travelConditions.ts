// Links to the Romanian Ministry of Foreign Affairs (MAE) page with the travel conditions
// for Romanian citizens going to each destination (visa, documents, health, customs ...).
//
// Keyed by destination slug. The value is the MAE page id from
// https://www.mae.ro/travel-conditions (the country index). Destinations that are part of a
// bigger country point to that country: Bali -> Indonesia, Hawaii -> USA.
// To add a destination: find the country on the MAE index and copy the number from its
// "Conditii de calatorie" link. A destination without an entry shows no button.

const MAE_BASE = 'https://www.mae.ro/travel-conditions/';

const MAE_IDS: Record<string, number> = {
  japan: 3712,
  iceland: 3709,
  morocco: 3726,
  thailand: 3751,
  bali: 3704, // Indonesia
  malaysia: 3722,
  singapore: 3743,
  hawaii: 3749, // USA
  egypt: 3691,
  italy: 3711,
  norway: 3729,
  argentina: 3667,
  chile: 3680,
  france: 3698,
  portugal: 3736,
  switzerland: 3692,
  israel: 3710,
  usa: 3749,
};

/** MAE travel-conditions URL for a destination, or undefined when none is known. */
export function travelConditionsUrl(slug: string): string | undefined {
  const id = MAE_IDS[slug];
  return id ? `${MAE_BASE}${id}` : undefined;
}

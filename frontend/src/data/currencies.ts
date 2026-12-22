// Local currency of each destination, shown on the destination page under "Best time to visit".
//
// Keyed by destination slug. `code` is the ISO 4217 currency code; the page uses it to get the
// currency name in the visitor's language (Intl.DisplayNames). `name` is the English name and
// the fallback for browsers without those translations. `symbol` is what you see on price tags.
// Destinations that are part of a bigger country use that country's currency
// (Bali -> Indonesian rupiah, Hawaii -> US dollar).
// To add a destination: add a row here. A destination without an entry shows no currency box.

export interface LocalCurrency {
  code: string;
  name: string;
  symbol: string;
}

const CURRENCIES: Record<string, LocalCurrency> = {
  japan: { code: 'JPY', name: 'Japanese yen', symbol: '¥' },
  iceland: { code: 'ISK', name: 'Icelandic krona', symbol: 'kr' },
  morocco: { code: 'MAD', name: 'Moroccan dirham', symbol: 'DH' },
  thailand: { code: 'THB', name: 'Thai baht', symbol: '฿' },
  bali: { code: 'IDR', name: 'Indonesian rupiah', symbol: 'Rp' },
  malaysia: { code: 'MYR', name: 'Malaysian ringgit', symbol: 'RM' },
  singapore: { code: 'SGD', name: 'Singapore dollar', symbol: 'S$' },
  hawaii: { code: 'USD', name: 'US dollar', symbol: '$' },
  egypt: { code: 'EGP', name: 'Egyptian pound', symbol: 'E£' },
  italy: { code: 'EUR', name: 'Euro', symbol: '€' },
  norway: { code: 'NOK', name: 'Norwegian krone', symbol: 'kr' },
  argentina: { code: 'ARS', name: 'Argentine peso', symbol: '$' },
  chile: { code: 'CLP', name: 'Chilean peso', symbol: '$' },
  france: { code: 'EUR', name: 'Euro', symbol: '€' },
  portugal: { code: 'EUR', name: 'Euro', symbol: '€' },
  switzerland: { code: 'CHF', name: 'Swiss franc', symbol: 'CHF' },
  israel: { code: 'ILS', name: 'Israeli new shekel', symbol: '₪' },
  usa: { code: 'USD', name: 'US dollar', symbol: '$' },
  oman: { code: 'OMR', name: 'Omani rial', symbol: 'ر.ع.' },
  spain: { code: 'EUR', name: 'Euro', symbol: '€' },
  'dominican-republic': { code: 'DOP', name: 'Dominican peso', symbol: 'RD$' },
  austria: { code: 'EUR', name: 'Euro', symbol: '€' },
  'sri-lanka': { code: 'LKR', name: 'Sri Lankan rupee', symbol: 'Rs' },
  'south-korea': { code: 'KRW', name: 'South Korean won', symbol: '₩' },
  kenya: { code: 'KES', name: 'Kenyan shilling', symbol: 'KSh' },
  bahamas: { code: 'BSD', name: 'Bahamian dollar', symbol: 'B$' },
};

/** Local currency of a destination, or undefined when none is known. */
export function localCurrency(slug: string): LocalCurrency | undefined {
  return CURRENCIES[slug];
}

const displayNames = new Map<string, Intl.DisplayNames | null>();

/**
 * Currency name in `lang`. English uses the names above; other languages use the browser's
 * built-in translations, falling back to English when the browser does not have them.
 */
export function currencyName(cur: LocalCurrency, lang: string): string {
  if (lang === 'en') return cur.name;
  let names = displayNames.get(lang);
  if (names === undefined) {
    try {
      names = new Intl.DisplayNames([lang], { type: 'currency' });
    } catch {
      names = null;
    }
    displayNames.set(lang, names);
  }
  return names?.of(cur.code) ?? cur.name;
}

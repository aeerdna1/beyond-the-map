// Travel packages with estimated prices, shown on the "Travel packages" page (/packages).
//
// Only the numbers and the included services live here; every text (group titles, package
// names, service names) is in i18n/en.ts and i18n/ro.ts under `packages`, so each language
// must provide them. Package names are shared by tier, so a new group reuses the existing
// "complete" / "itinerary" names. To add a region or trip length: add a group below and its
// title/duration to `packages.groups` in both language files (TypeScript reports the missing ones).

/** Services a package can include, in the order they are listed on every card. */
export const FEATURES = ['itinerary', 'flights', 'accommodation', 'food', 'assistance', 'requirements'] as const;
export type Feature = (typeof FEATURES)[number];

/** Package level; the name shown on the card comes from `packages.names[tier]`. */
export type PackageTier = 'full' | 'essential';
export type PackageGroupId = 'europe-short' | 'europe-long' | 'world-short' | 'world-long';

export interface TravelPackage {
  tier: PackageTier;
  /** Estimated price in euro. */
  price: number;
  includes: Feature[];
  /** Highlighted card with a badge. */
  featured?: boolean;
}

export interface PackageGroup {
  id: PackageGroupId;
  packages: TravelPackage[];
}

const FULL: Feature[] = ['itinerary', 'flights', 'accommodation', 'food', 'assistance', 'requirements'];
const ESSENTIAL: Feature[] = ['itinerary', 'food', 'assistance', 'requirements'];

export const PACKAGE_GROUPS: PackageGroup[] = [
  {
    id: 'europe-short',
    packages: [
      { tier: 'full', price: 89.99, includes: FULL, featured: true },
      { tier: 'essential', price: 59.99, includes: ESSENTIAL },
    ],
  },
  {
    id: 'europe-long',
    packages: [
      { tier: 'full', price: 139.99, includes: FULL, featured: true },
      { tier: 'essential', price: 109.99, includes: ESSENTIAL },
    ],
  },
  // Other continents: 20 EUR more than the matching Europe package.
  {
    id: 'world-short',
    packages: [
      { tier: 'full', price: 109.99, includes: FULL, featured: true },
      { tier: 'essential', price: 79.99, includes: ESSENTIAL },
    ],
  },
  {
    id: 'world-long',
    packages: [
      { tier: 'full', price: 159.99, includes: FULL, featured: true },
      { tier: 'essential', price: 129.99, includes: ESSENTIAL },
    ],
  },
];

/** Package reference used in links and in trip requests, e.g. "europe-short.full". */
export type PackageId = `${PackageGroupId}.${PackageTier}`;

/** Every package with its id, in page order (group by group). */
export const PACKAGE_OPTIONS = PACKAGE_GROUPS.flatMap((group) =>
  group.packages.map((pkg) => ({ id: `${group.id}.${pkg.tier}` as PackageId, group: group.id, pkg })),
);

/** True for an id from PACKAGE_OPTIONS; anything else (e.g. a mistyped URL) is ignored. */
export const isPackageId = (value: string | null | undefined): value is PackageId =>
  PACKAGE_OPTIONS.some((o) => o.id === value);

/**
 * Euro price in the visitor's language: "€89.99" in English, "89,99 €" in Romanian.
 * Whole prices without decimals ("119 €"), the others with two.
 */
export const formatPrice = (value: number, lang: string) =>
  new Intl.NumberFormat(lang, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);

// Local food and driving side of each destination, shown on the destination page under the
// currency box and the MAE travel-conditions button.
//
// Keyed by destination slug. Texts are given in every site language (en, ro). Destinations that
// are part of a bigger country use that country's driving rules (Bali -> Indonesia,
// Hawaii -> USA). To add a destination: add a row here. A destination without an entry shows
// neither box.

import type { Lang } from '../i18n';

type Text = Record<Lang, string>;

/** Which side of the road traffic keeps to. */
export type DrivingSide = 'left' | 'right';

export interface LocalInfo {
  /** One traditional dish worth trying. */
  dish: Text;
  /** Spices and flavours typical of the local cooking. */
  spices: Text;
  driving: DrivingSide;
}

const INFO: Record<string, LocalInfo> = {
  japan: {
    dish: { en: 'Sushi', ro: 'Sushi' },
    spices: { en: 'Wasabi, shichimi togarashi, sansho pepper', ro: 'Wasabi, shichimi togarashi, piper sansho' },
    driving: 'left',
  },
  iceland: {
    dish: { en: 'Kjötsúpa (lamb soup)', ro: 'Kjötsúpa (supă de miel)' },
    spices: { en: 'Arctic thyme, angelica, flaky sea salt', ro: 'Cimbru arctic, angelică, sare de mare' },
    driving: 'right',
  },
  morocco: {
    dish: { en: 'Tagine', ro: 'Tajine' },
    spices: { en: 'Ras el hanout, cumin, saffron, cinnamon', ro: 'Ras el hanout, chimion, șofran, scorțișoară' },
    driving: 'right',
  },
  thailand: {
    dish: { en: 'Pad Thai', ro: 'Pad Thai' },
    spices: { en: 'Lemongrass, galangal, kaffir lime leaves, Thai chilli', ro: 'Lemongrass, galangal, frunze de kaffir lime, ardei iute thailandez' },
    driving: 'left',
  },
  bali: {
    dish: { en: 'Babi guling (spit-roasted pork)', ro: 'Babi guling (porc la proțap)' },
    spices: { en: 'Turmeric, galangal, lemongrass, candlenut', ro: 'Turmeric, galangal, lemongrass, nucă de lumânare' },
    driving: 'left',
  },
  malaysia: {
    dish: { en: 'Nasi lemak', ro: 'Nasi lemak' },
    spices: { en: 'Sambal chilli, pandan, lemongrass, turmeric', ro: 'Sambal (pastă de ardei iute), pandan, lemongrass, turmeric' },
    driving: 'left',
  },
  singapore: {
    dish: { en: 'Hainanese chicken rice', ro: 'Orez cu pui Hainanese' },
    spices: { en: 'Ginger, garlic, chilli sauce, pandan', ro: 'Ghimbir, usturoi, sos de ardei iute, pandan' },
    driving: 'left',
  },
  hawaii: {
    dish: { en: 'Poke', ro: 'Poke' },
    spices: { en: 'Red alaea sea salt, inamona (roasted kukui nut), limu seaweed', ro: 'Sare roșie alaea, inamona (nucă kukui prăjită), alge limu' },
    driving: 'right',
  },
  egypt: {
    dish: { en: 'Koshari', ro: 'Koshari' },
    spices: { en: 'Cumin, coriander, dukkah', ro: 'Chimion, coriandru, dukkah' },
    driving: 'right',
  },
  italy: {
    dish: { en: 'Neapolitan pizza', ro: 'Pizza napoletană' },
    spices: { en: 'Basil, oregano, rosemary, peperoncino', ro: 'Busuioc, oregano, rozmarin, peperoncino' },
    driving: 'right',
  },
  norway: {
    dish: { en: 'Fårikål (lamb and cabbage stew)', ro: 'Fårikål (tocană de miel cu varză)' },
    spices: { en: 'Black pepper, dill, juniper berries', ro: 'Piper negru, mărar, boabe de ienupăr' },
    driving: 'right',
  },
  argentina: {
    dish: { en: 'Asado', ro: 'Asado' },
    spices: { en: 'Chimichurri: parsley, oregano, garlic, chilli flakes', ro: 'Chimichurri: pătrunjel, oregano, usturoi, fulgi de ardei iute' },
    driving: 'right',
  },
  chile: {
    dish: { en: 'Pastel de choclo', ro: 'Pastel de choclo' },
    spices: { en: 'Merkén (smoked chilli), cumin, oregano', ro: 'Merkén (ardei iute afumat), chimion, oregano' },
    driving: 'right',
  },
  france: {
    dish: { en: 'Bœuf bourguignon', ro: 'Bœuf bourguignon' },
    spices: { en: 'Herbes de Provence, thyme, tarragon, Dijon mustard', ro: 'Ierburi de Provence, cimbru, tarhon, muștar de Dijon' },
    driving: 'right',
  },
  portugal: {
    dish: { en: 'Bacalhau à Brás (salt cod)', ro: 'Bacalhau à Brás (cod sărat)' },
    spices: { en: 'Piri-piri, paprika, bay leaf, garlic', ro: 'Piri-piri, boia, foi de dafin, usturoi' },
    driving: 'right',
  },
  switzerland: {
    dish: { en: 'Cheese fondue', ro: 'Fondue de brânză' },
    spices: { en: 'Nutmeg, black pepper, garlic', ro: 'Nucșoară, piper negru, usturoi' },
    driving: 'right',
  },
  israel: {
    dish: { en: 'Falafel with hummus', ro: 'Falafel cu hummus' },
    spices: { en: "Za'atar, sumac, cumin", ro: "Za'atar, sumac, chimion" },
    driving: 'right',
  },
  usa: {
    dish: { en: 'Barbecue (smoked ribs and brisket)', ro: 'Barbecue (coaste și piept de vită afumate)' },
    spices: { en: 'Smoked paprika, Cajun seasoning, black pepper', ro: 'Boia afumată, condimente cajun, piper negru' },
    driving: 'right',
  },
  oman: {
    dish: { en: 'Shuwa (slow-cooked spiced lamb)', ro: 'Shuwa (miel condimentat gătit lent)' },
    spices: { en: 'Bezar spice mix, dried lime (loomi), cardamom, saffron', ro: 'Amestecul bezar, lămâie uscată (loomi), cardamom, șofran' },
    driving: 'right',
  },
  spain: {
    dish: { en: 'Paella valenciana', ro: 'Paella valenciana' },
    spices: { en: 'Saffron, smoked paprika (pimentón), garlic, rosemary', ro: 'Șofran, boia afumată (pimentón), usturoi, rozmarin' },
    driving: 'right',
  },
  'dominican-republic': {
    dish: { en: 'La bandera (rice, red beans and stewed meat)', ro: 'La bandera (orez, fasole roșie și carne înăbușită)' },
    spices: { en: 'Dominican oregano, sazón, cilantro, garlic', ro: 'Oregano dominican, sazón, coriandru, usturoi' },
    driving: 'right',
  },
};

/** Local food and driving info of a destination, or undefined when none is known. */
export function localInfo(slug: string): LocalInfo | undefined {
  return INFO[slug];
}

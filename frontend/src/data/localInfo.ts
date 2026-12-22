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
  /**
   * Set when an International Driving Permit may be needed on top of a Romanian (EU) licence,
   * by law or by rental companies. Shown on the destination page in a red warning box.
   * Leave it out where the EU licence is enough (EU/EEA countries, Switzerland ...).
   */
  permit?: Text;
}

const INFO: Record<string, LocalInfo> = {
  japan: {
    dish: { en: 'Sushi', ro: 'Sushi' },
    spices: { en: 'Wasabi, shichimi togarashi, sansho pepper', ro: 'Wasabi, shichimi togarashi, piper sansho' },
    driving: 'left',
    permit: {
      en: 'Required: Japan only accepts an International Driving Permit in the 1949 Geneva Convention format, carried together with your national licence. Without it you cannot rent a car, so ask for the Geneva 1949 model when you apply.',
      ro: 'Obligatoriu: Japonia acceptă doar permisul de conducere internațional în formatul Convenției de la Geneva din 1949, împreună cu permisul național. Fără el nu poți închiria o mașină, așa că cere modelul Geneva 1949 când îl soliciți.',
    },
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
    permit: {
      en: 'Recommended: your EU licence is usually accepted, but some rental companies and police checks ask for an International Driving Permit, so it is worth having one.',
      ro: 'Recomandat: permisul tău european este de obicei acceptat, dar unele firme de închirieri și unele controale ale poliției cer permisul de conducere internațional, așa că e bine să-l ai.',
    },
  },
  thailand: {
    dish: { en: 'Pad Thai', ro: 'Pad Thai' },
    spices: { en: 'Lemongrass, galangal, kaffir lime leaves, Thai chilli', ro: 'Lemongrass, galangal, frunze de kaffir lime, ardei iute thailandez' },
    driving: 'left',
    permit: {
      en: 'Required: foreign drivers must carry an International Driving Permit together with their national licence. Police checks are common, and travel insurance may not pay without it. For scooters you also need the motorcycle category (A).',
      ro: 'Obligatoriu: șoferii străini trebuie să aibă permisul de conducere internațional împreună cu cel național. Controalele poliției sunt frecvente, iar asigurarea de călătorie poate refuza plata fără el. Pentru scuter ai nevoie și de categoria A (motocicletă).',
    },
  },
  bali: {
    dish: { en: 'Babi guling (spit-roasted pork)', ro: 'Babi guling (porc la proțap)' },
    spices: { en: 'Turmeric, galangal, lemongrass, candlenut', ro: 'Turmeric, galangal, lemongrass, nucă de lumânare' },
    driving: 'left',
    permit: {
      en: 'Required: Indonesia asks for an International Driving Permit together with your national licence, for cars and scooters alike (scooters need category A). Police checks on tourists are frequent in Bali.',
      ro: 'Obligatoriu: Indonezia cere permisul de conducere internațional împreună cu cel național, atât pentru mașină, cât și pentru scuter (pentru scuter ai nevoie de categoria A). În Bali, controalele poliției la turiști sunt frecvente.',
    },
  },
  malaysia: {
    dish: { en: 'Nasi lemak', ro: 'Nasi lemak' },
    spices: { en: 'Sambal chilli, pandan, lemongrass, turmeric', ro: 'Sambal (pastă de ardei iute), pandan, lemongrass, turmeric' },
    driving: 'left',
    permit: {
      en: 'Recommended: a licence that is not in English or Malay should be backed by an International Driving Permit, and rental companies usually ask for one.',
      ro: 'Recomandat: un permis care nu este în engleză sau malaeză trebuie însoțit de permisul de conducere internațional, iar firmele de închirieri îl cer de obicei.',
    },
  },
  singapore: {
    dish: { en: 'Hainanese chicken rice', ro: 'Orez cu pui Hainanese' },
    spices: { en: 'Ginger, garlic, chilli sauce, pandan', ro: 'Ghimbir, usturoi, sos de ardei iute, pandan' },
    driving: 'left',
    permit: {
      en: 'Required: a licence that is not in English must be accompanied by an International Driving Permit (or an official English translation). Public transport is excellent, so most visitors never need a car.',
      ro: 'Obligatoriu: un permis care nu este în engleză trebuie însoțit de permisul de conducere internațional (sau de o traducere oficială în engleză). Transportul public este excelent, așa că majoritatea turiștilor nu au nevoie de mașină.',
    },
  },
  hawaii: {
    dish: { en: 'Poke', ro: 'Poke' },
    spices: { en: 'Red alaea sea salt, inamona (roasted kukui nut), limu seaweed', ro: 'Sare roșie alaea, inamona (nucă kukui prăjită), alge limu' },
    driving: 'right',
    permit: {
      en: 'May be required: a European licence is generally valid, but some rental companies ask for an International Driving Permit when the licence is not in English. It avoids problems at the rental desk or at a police stop.',
      ro: 'Poate fi cerut: permisul european este în general valabil, dar unele firme de închirieri cer permisul de conducere internațional dacă permisul nu este în engleză. Te scutește de probleme la ghișeul de închirieri sau la un control al poliției.',
    },
  },
  egypt: {
    dish: { en: 'Koshari', ro: 'Koshari' },
    spices: { en: 'Cumin, coriander, dukkah', ro: 'Chimion, coriandru, dukkah' },
    driving: 'right',
    permit: {
      en: 'Required: Egypt asks foreign drivers for an International Driving Permit together with the national licence. Most visitors hire a driver or use taxis instead.',
      ro: 'Obligatoriu: Egiptul cere șoferilor străini permisul de conducere internațional împreună cu cel național. Majoritatea turiștilor preferă un șofer sau taxiuri.',
    },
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
    permit: {
      en: 'Required: drivers from outside South America need an International Driving Permit together with their national licence. Rental companies and police checks ask for it.',
      ro: 'Obligatoriu: șoferii din afara Americii de Sud au nevoie de permisul de conducere internațional împreună cu cel național. Firmele de închirieri și poliția îl cer.',
    },
  },
  chile: {
    dish: { en: 'Pastel de choclo', ro: 'Pastel de choclo' },
    spices: { en: 'Merkén (smoked chilli), cumin, oregano', ro: 'Merkén (ardei iute afumat), chimion, oregano' },
    driving: 'right',
    permit: {
      en: 'Required: Chile asks foreign drivers for an International Driving Permit together with the national licence, and the Carabineros police may ask for it at checks.',
      ro: 'Obligatoriu: Chile cere șoferilor străini permisul de conducere internațional împreună cu cel național, iar poliția (Carabineros) îl poate cere la controale.',
    },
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
    permit: {
      en: 'Recommended: a foreign licence is valid for up to a year, but a licence that is not in English or Hebrew should be backed by an International Driving Permit, and rental companies often ask for it.',
      ro: 'Recomandat: permisul străin este valabil până la un an, dar un permis care nu este în engleză sau ebraică trebuie însoțit de permisul de conducere internațional, iar firmele de închirieri îl cer adesea.',
    },
  },
  usa: {
    dish: { en: 'Barbecue (smoked ribs and brisket)', ro: 'Barbecue (coaste și piept de vită afumate)' },
    spices: { en: 'Smoked paprika, Cajun seasoning, black pepper', ro: 'Boia afumată, condimente cajun, piper negru' },
    driving: 'right',
    permit: {
      en: 'May be required: a European licence is generally valid, but some states and rental companies ask for an International Driving Permit when the licence is not in English. It avoids problems at the rental desk or at a police stop.',
      ro: 'Poate fi cerut: permisul european este în general valabil, dar unele state și firme de închirieri cer permisul de conducere internațional dacă permisul nu este în engleză. Te scutește de probleme la ghișeul de închirieri sau la un control al poliției.',
    },
  },
  oman: {
    dish: { en: 'Shuwa (slow-cooked spiced lamb)', ro: 'Shuwa (miel condimentat gătit lent)' },
    spices: { en: 'Bezar spice mix, dried lime (loomi), cardamom, saffron', ro: 'Amestecul bezar, lămâie uscată (loomi), cardamom, șofran' },
    driving: 'right',
    permit: {
      en: 'May be required: some rental companies in Oman ask for an International Driving Permit together with your national licence, so check with the company before you book.',
      ro: 'Poate fi cerut: unele firme de închirieri din Oman cer permisul de conducere internațional împreună cu cel național, așa că întreabă firma înainte să rezervi.',
    },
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
    permit: {
      en: 'May be required: your national licence is valid for the first 30 days. For longer stays, or if the rental company asks for it, you need an International Driving Permit.',
      ro: 'Poate fi cerut: permisul național este valabil în primele 30 de zile. Pentru șederi mai lungi sau dacă firma de închirieri îl cere, ai nevoie de permisul de conducere internațional.',
    },
  },
  austria: {
    dish: { en: 'Wiener Schnitzel', ro: 'Wiener Schnitzel (șnițel vienez)' },
    spices: { en: 'Caraway, sweet paprika, marjoram, horseradish', ro: 'Chimen, boia dulce, maghiran, hrean' },
    driving: 'right',
  },
  'sri-lanka': {
    dish: { en: 'Rice and curry', ro: 'Orez cu curry' },
    spices: { en: 'Ceylon cinnamon, curry leaves, roasted curry powder, chilli, coconut', ro: 'Scorțișoară de Ceylon, frunze de curry, curry prăjit, ardei iute, nucă de cocos' },
    driving: 'left',
    permit: {
      en: 'Required: an International Driving Permit is not enough on its own - Sri Lanka asks foreign drivers for a temporary local permit, issued by the Department of Motor Traffic or arranged by the rental company. Most visitors hire a car with a driver or use tuk-tuks and trains instead.',
      ro: 'Obligatoriu: permisul de conducere internațional nu este suficient singur - Sri Lanka cere șoferilor străini un permis local temporar, eliberat de Departamentul de Circulație sau obținut prin firma de închirieri. Majoritatea turiștilor închiriază o mașină cu șofer sau folosesc tuk-tuk-uri și trenuri.',
    },
  },
  'south-korea': {
    dish: { en: 'Korean BBQ (samgyeopsal) with kimchi', ro: 'Grătar coreean (samgyeopsal) cu kimchi' },
    spices: { en: 'Gochujang, gochugaru chilli flakes, garlic, sesame oil, ginger', ro: 'Gochujang, fulgi de ardei gochugaru, usturoi, ulei de susan, ghimbir' },
    driving: 'right',
    permit: {
      en: 'Required: South Korea only accepts an International Driving Permit (1949 Geneva format) together with your national licence - rental companies will not give you a car without it.',
      ro: 'Obligatoriu: Coreea de Sud acceptă doar permisul de conducere internațional (formatul Geneva 1949) împreună cu permisul național - firmele de închirieri nu îți dau mașina fără el.',
    },
  },
  kenya: {
    dish: { en: 'Nyama choma (grilled meat) with ugali and kachumbari', ro: 'Nyama choma (carne la grătar) cu ugali și kachumbari' },
    spices: { en: 'Pilau masala, cumin, cardamom, cloves, coconut on the coast', ro: 'Pilau masala, chimion, cardamom, cuișoare, nucă de cocos pe coastă' },
    driving: 'left',
    permit: {
      en: 'Recommended: a foreign licence in English is valid for a short stay, but most rental companies ask for an International Driving Permit as well. On safari you are usually driven by a guide, so you rarely need to drive yourself.',
      ro: 'Recomandat: un permis străin în limba engleză este valabil pentru o ședere scurtă, dar majoritatea firmelor de închirieri cer și permisul de conducere internațional. În safari te conduce de obicei un ghid, așa că rareori trebuie să conduci tu.',
    },
  },
  bahamas: {
    dish: { en: 'Conch salad and cracked conch', ro: 'Salată de scoici conch și cracked conch (conch prăjit)' },
    spices: { en: 'Goat pepper (hot chilli), lime, thyme, allspice', ro: 'Ardei iute goat pepper, lime, cimbru, ienibahar' },
    driving: 'left',
    permit: {
      en: 'Recommended: a foreign licence is valid for up to 3 months, but a licence that is not in English is best backed by an International Driving Permit, which some rental companies ask for.',
      ro: 'Recomandat: un permis străin este valabil până la 3 luni, dar unul care nu este în limba engleză e bine să fie însoțit de permisul de conducere internațional, pe care unele firme de închirieri îl cer.',
    },
  },
};

/** Local food and driving info of a destination, or undefined when none is known. */
export function localInfo(slug: string): LocalInfo | undefined {
  return INFO[slug];
}

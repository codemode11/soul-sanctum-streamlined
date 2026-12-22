import type { DailySaintEntry } from './saints';
import { SAINTS_JAN_MAR_SEEDS, type CalendarSaintSeed } from './saintsJanMar';
import { SAINTS_APR_JUN_SEEDS } from './saintsAprJun';
import { SAINTS_JUL_OCT_SEEDS } from './saintsJulOct';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const ROMAN_VOLUMES = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function getCalendarPortraitPath(month: number, day: number): string {
  return `/images/saints/calendar/${pad2(month)}-${pad2(day)}.jpg`;
}

function slugifyId(name: string, month: number, day: number): string {
  const base = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${base}-${pad2(month)}-${pad2(day)}`;
}

function buildCollectPrayer(seed: CalendarSaintSeed): string {
  const shortName = seed.name.replace(/\s*\([^)]*\)\s*/g, '').trim();
  const isMarianOrLord =
    /^(Mary|Our Lady|The Presentation|The Annunciation|The Visitation|The Transfiguration|The Assumption|The Queenship|The Nativity|The Exaltation|The Holy Guardian|The Chair|Dedication|Most Holy Name)/i.test(shortName);

  if (isMarianOrLord) {
    return `O God, who in the mystery of ${shortName} reveal the splendor of Your redeeming love, grant that we who celebrate this sacred feast with joyful hearts may be drawn ever closer to Christ our Savior and share in the glory of Your Kingdom. Through our Lord Jesus Christ, Your Son, who lives and reigns with You in the unity of the Holy Spirit, God, for ever and ever. Amen.`;
  }

  if (seed.color === 'red') {
    return `Almighty ever-living God, who gave ${shortName} the grace to witness to the Gospel even unto the shedding of blood, grant through their glorious intercession that we may steadfastly profess the Catholic Faith in charity and courage all the days of our lives. Through Christ our Lord. Amen.`;
  }

  return `O God, who adorned ${shortName} with radiant holiness and burning charity for Your Church, grant that, imitating their virtues and aided by their loving intercession, we may walk faithfully in the way of Your commandments and attain eternal joy in Your presence. Through Christ our Lord. Amen.`;
}

function hydrateSeed(seed: CalendarSaintSeed): DailySaintEntry {
  const monthName = MONTH_NAMES[seed.month - 1] || 'January';
  const vol = ROMAN_VOLUMES[seed.month - 1] || 'I';
  return {
    id: slugifyId(seed.name, seed.month, seed.day),
    name: seed.name,
    title: seed.title,
    feastDate: `${monthName} ${seed.day}`,
    month: seed.month,
    day: seed.day,
    birthYear: seed.birthYear,
    deathYear: seed.deathYear,
    patronage: seed.patronage,
    symbols: seed.symbols,
    liturgicalColor: seed.color,
    wikiSlug: seed.wikiSlug,
    butlerReference: `Butler's Lives of the Saints, Vol. ${vol} — ${monthName} ${seed.day}`,
    imageUrl: getCalendarPortraitPath(seed.month, seed.day),
    biography: `From Butler's Lives of the Saints (${monthName} ${seed.day}): ${seed.biography}`,
    quote: {
      text: seed.quote,
      source: `${seed.name} · Roman Martyrology (${monthName} ${seed.day})`
    },
    prayer: buildCollectPrayer(seed),
    canonization: `General Roman Calendar & Alban Butler's Lives of the Saints (${monthName} ${seed.day})`,
    companionSaints: []
  };
}

export const YEAR_ROUND_SAINTS_JAN_TO_OCT: DailySaintEntry[] = [
  ...SAINTS_JAN_MAR_SEEDS,
  ...SAINTS_APR_JUN_SEEDS,
  ...SAINTS_JUL_OCT_SEEDS
].map(hydrateSeed);

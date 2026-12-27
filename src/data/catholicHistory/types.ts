export type CatholicHistoryCategory =
  | 'Councils & Doctrine'
  | 'Popes & Magisterium'
  | 'Saints & Martyrs'
  | 'Marian & Miracles'
  | 'Missions & Orders'
  | 'Sacred Art & Culture'
  | 'Church & World';

export type CatholicHistoryEra =
  | 'Apostolic & Patristic'
  | 'Medieval Christendom'
  | 'Reformation & Baroque'
  | 'Modern Era'
  | 'Contemporary Church';

export interface CatholicHistoryEntry {
  /** MM-DD key, e.g. '01-01' through '12-31' (366 days including Feb 29) */
  id: string;
  month: number; // 1–12
  day: number; // 1–31
  dateLabel: string; // e.g. 'January 1'
  year: number; // Positive integer AD
  yearDisplay: string; // e.g. '431 AD'
  era: CatholicHistoryEra;
  category: CatholicHistoryCategory;
  title: string;
  location: string;
  keyFigures: string[];
  /** Concise 1-sentence opening hook for daily history reels */
  summary: string;
  /** Historical background, theological stakes, and what unfolded */
  context: string;
  /** Why this milestone matters for Catholics and society today */
  currentRelevance: string;
  /** Visual & narrative direction for producing a 60–90s vertical reel */
  reelAngle: string;
}

export const CATHOLIC_HISTORY_CATEGORIES: CatholicHistoryCategory[] = [
  'Councils & Doctrine',
  'Popes & Magisterium',
  'Saints & Martyrs',
  'Marian & Miracles',
  'Missions & Orders',
  'Sacred Art & Culture',
  'Church & World',
];

export const CATHOLIC_HISTORY_MONTHS: { month: number; name: string; shortName: string; days: number }[] = [
  { month: 1, name: 'January', shortName: 'Jan', days: 31 },
  { month: 2, name: 'February', shortName: 'Feb', days: 29 },
  { month: 3, name: 'March', shortName: 'Mar', days: 31 },
  { month: 4, name: 'April', shortName: 'Apr', days: 30 },
  { month: 5, name: 'May', shortName: 'May', days: 31 },
  { month: 6, name: 'June', shortName: 'Jun', days: 30 },
  { month: 7, name: 'July', shortName: 'Jul', days: 31 },
  { month: 8, name: 'August', shortName: 'Aug', days: 31 },
  { month: 9, name: 'September', shortName: 'Sep', days: 30 },
  { month: 10, name: 'October', shortName: 'Oct', days: 31 },
  { month: 11, name: 'November', shortName: 'Nov', days: 30 },
  { month: 12, name: 'December', shortName: 'Dec', days: 31 },
];

export interface RawHistoryTuple {
  m: number;
  d: number;
  y: number;
  cat: CatholicHistoryCategory;
  title: string;
  loc: string;
  figs: string[];
  summary: string;
  context: string;
  relevance: string;
  reel: string;
}

export function deriveEra(year: number): CatholicHistoryEra {
  if (year <= 787) return 'Apostolic & Patristic';
  if (year <= 1499) return 'Medieval Christendom';
  if (year <= 1788) return 'Reformation & Baroque';
  if (year <= 1958) return 'Modern Era';
  return 'Contemporary Church';
}

export function hydrateEntries(items: RawHistoryTuple[]): CatholicHistoryEntry[] {
  return items.map((item) => {
    const monthInfo = CATHOLIC_HISTORY_MONTHS[item.m - 1];
    const id = `${String(item.m).padStart(2, '0')}-${String(item.d).padStart(2, '0')}`;
    return {
      id,
      month: item.m,
      day: item.d,
      dateLabel: `${monthInfo.name} ${item.d}`,
      year: item.y,
      yearDisplay: `${item.y} AD`,
      era: deriveEra(item.y),
      category: item.cat,
      title: item.title,
      location: item.loc,
      keyFigures: item.figs,
      summary: item.summary,
      context: item.context,
      currentRelevance: item.relevance,
      reelAngle: item.reel,
    };
  });
}

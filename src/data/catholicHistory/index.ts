import { Q1_HISTORY_ENTRIES } from './q1JanMar';
import { Q2_HISTORY_ENTRIES } from './q2AprJun';
import { Q3_HISTORY_ENTRIES } from './q3JulSep';
import { Q4_HISTORY_ENTRIES } from './q4OctDec';
import type { CatholicHistoryCategory, CatholicHistoryEntry } from './types';

export * from './types';

/**
 * Complete 366-day "This Day in Catholic History" database (January 1 – December 31, including Feb 29).
 * Main authoritative source for daily Catholic history reels, church calendar context, and daily Soul Sanctum updates.
 */
export const CATHOLIC_HISTORY_DATABASE: CatholicHistoryEntry[] = [
  ...Q1_HISTORY_ENTRIES,
  ...Q2_HISTORY_ENTRIES,
  ...Q3_HISTORY_ENTRIES,
  ...Q4_HISTORY_ENTRIES,
];

export const CATHOLIC_HISTORY_BY_MMDD: Record<string, CatholicHistoryEntry> = Object.fromEntries(
  CATHOLIC_HISTORY_DATABASE.map((entry) => [entry.id, entry])
);

/**
 * Look up an entry by 1-based month (1–12) and day (1–31).
 */
export function getCatholicHistoryByMonthDay(month: number, day: number): CatholicHistoryEntry {
  const key = `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return CATHOLIC_HISTORY_BY_MMDD[key] || CATHOLIC_HISTORY_DATABASE[0];
}

/**
 * Look up an entry by YYYY-MM-DD or MM-DD string (falls back cleanly to today's local date).
 */
export function getCatholicHistoryForDate(dateStr?: string): CatholicHistoryEntry {
  if (dateStr) {
    const ymd = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (ymd) {
      return getCatholicHistoryByMonthDay(parseInt(ymd[2], 10), parseInt(ymd[3], 10));
    }
    const md = dateStr.match(/^(\d{2})-(\d{2})$/);
    if (md) {
      return getCatholicHistoryByMonthDay(parseInt(md[1], 10), parseInt(md[2], 10));
    }
  }
  const now = new Date();
  return getCatholicHistoryByMonthDay(now.getMonth() + 1, now.getDate());
}

/**
 * Return all entries for a given 1-based month (1–12).
 */
export function getCatholicHistoryByMonth(month: number): CatholicHistoryEntry[] {
  return CATHOLIC_HISTORY_DATABASE.filter((entry) => entry.month === month);
}

/**
 * Step forward or backward through the 366-day archive with wrap-around.
 */
export function getAdjacentCatholicHistory(
  currentId: string,
  delta: -1 | 1
): CatholicHistoryEntry {
  const idx = CATHOLIC_HISTORY_DATABASE.findIndex((e) => e.id === currentId);
  const safeIdx = idx === -1 ? 0 : idx;
  const nextIdx = (safeIdx + delta + CATHOLIC_HISTORY_DATABASE.length) % CATHOLIC_HISTORY_DATABASE.length;
  return CATHOLIC_HISTORY_DATABASE[nextIdx];
}

/**
 * Filter & search across all 366 days by query and optional category/month.
 */
export function searchCatholicHistory(options: {
  query?: string;
  category?: CatholicHistoryCategory | 'All';
  month?: number | 'All';
}): CatholicHistoryEntry[] {
  const q = (options.query || '').trim().toLowerCase();
  return CATHOLIC_HISTORY_DATABASE.filter((entry) => {
    if (options.month && options.month !== 'All' && entry.month !== options.month) {
      return false;
    }
    if (options.category && options.category !== 'All' && entry.category !== options.category) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      entry.dateLabel,
      entry.id,
      entry.yearDisplay,
      entry.title,
      entry.location,
      entry.category,
      entry.era,
      entry.keyFigures.join(' '),
      entry.summary,
      entry.context,
      entry.currentRelevance,
      entry.reelAngle,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

/**
 * Formats a ready-to-produce 60–90 second vertical Daily Catholic History Reel brief.
 */
export function buildDailyReelBrief(entry: CatholicHistoryEntry): string {
  return [
    `THIS DAY IN CATHOLIC HISTORY — DAILY REEL PRODUCTION BRIEF`,
    `============================================================`,
    `Date: ${entry.dateLabel} (${entry.id})`,
    `Historical Year: ${entry.yearDisplay} · ${entry.era}`,
    `Category: ${entry.category}`,
    `Location: ${entry.location}`,
    `Key Figures: ${entry.keyFigures.join(', ')}`,
    ``,
    `TITLE`,
    `${entry.title}`,
    ``,
    `1. OPENING HOOK (0:00–0:15)`,
    `On ${entry.dateLabel}, ${entry.yearDisplay}: ${entry.summary}`,
    ``,
    `2. HISTORICAL CONTEXT (0:15–0:45)`,
    entry.context,
    ``,
    `3. CURRENT RELEVANCE (0:45–1:10)`,
    entry.currentRelevance,
    ``,
    `4. VISUAL & NARRATIVE DIRECTION`,
    entry.reelAngle,
    ``,
    `5. CLOSING TAG`,
    `This Day in Catholic History · Soul Sanctum`,
  ].join('\n');
}

/**
 * Generates RFC 4180 CSV export of the database for spreadsheet planning or automated reel pipelines.
 */
export function exportCatholicHistoryToCsv(entries: CatholicHistoryEntry[]): string {
  const escapeCsv = (value: string | number) => {
    const str = String(value).replace(/"/g, '""');
    return `"${str}"`;
  };
  const headers = [
    'ID (MM-DD)',
    'Date',
    'Year',
    'Era',
    'Category',
    'Title',
    'Location',
    'Key Figures',
    'Opening Hook / Summary',
    'Historical Context',
    'Current Relevance',
    'Reel Visual & Story Angle',
  ];
  const rows = entries.map((e) =>
    [
      e.id,
      e.dateLabel,
      e.yearDisplay,
      e.era,
      e.category,
      e.title,
      e.location,
      e.keyFigures.join('; '),
      e.summary,
      e.context,
      e.currentRelevance,
      e.reelAngle,
    ]
      .map(escapeCsv)
      .join(',')
  );
  return [headers.map(escapeCsv).join(','), ...rows].join('\n');
}

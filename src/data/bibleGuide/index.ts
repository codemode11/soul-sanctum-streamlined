export * from './types';
export {
  CANON_HISTORY_SECTIONS,
  FOUR_SENSES_OF_SCRIPTURE,
  SALVATION_HISTORY_ERAS,
  getSalvationEra,
} from './canonHistory';

import { OT_PART_1_BOOKS } from './otPart1';
import { OT_PART_2_BOOKS } from './otPart2';
import { NT_BOOKS } from './ntBooks';
import type { BibleGuideBook } from './types';

export const CATHOLIC_BIBLE_GUIDE_BOOKS: BibleGuideBook[] = [
  ...OT_PART_1_BOOKS,
  ...OT_PART_2_BOOKS,
  ...NT_BOOKS,
];

export const GUIDE_PAGE_LAYOUT = {
  coverPage: 1,
  tocStartPage: 2,
  tocEndPage: 3,
  canonHistoryStartPage: 4,
  canonHistoryEndPage: 7,
  masterTimelineStartPage: 8,
  masterTimelineEndPage: 9,
  booksStartPage: 10,
  /** Every one of the 73 books occupies exactly 2 pages: pages 10..155 */
  booksEndPage: 10 + 73 * 2 - 1, // 155
  finalWordmarkPage: 10 + 73 * 2, // 156
  totalPages: 10 + 73 * 2, // 156
} as const;

export function getBookStartPage(order: number): number {
  return GUIDE_PAGE_LAYOUT.booksStartPage + (order - 1) * 2;
}

export function getBookEndPage(order: number): number {
  return getBookStartPage(order) + 1;
}

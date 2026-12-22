/**
 * Liturgical date utilities supporting the Catholic Anticipated (Vigil) Sunday Mass.
 * Every Saturday beginning at 4:00 PM (16:00) local time, the effective liturgical day
 * automatically advances to Sunday so the faithful preparing for an Anticipated Mass
 * immediately see Sunday's Mass readings, Gospel commentary, and Liturgy of the Hours.
 */

export const ANTICIPATED_SUNDAY_START_HOUR = 16; // 4:00 PM local time on Saturday

export function formatLocalDateStr(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getCalendarTodayDateStr(now: Date = new Date()): string {
  return formatLocalDateStr(now);
}

/**
 * Returns true every Saturday from 4:00 PM (16:00) through 11:59 PM local time.
 */
export function isSaturdayAnticipatedWindow(now: Date = new Date()): boolean {
  return now.getDay() === 6 && now.getHours() >= ANTICIPATED_SUNDAY_START_HOUR;
}

/**
 * Returns tomorrow's local date (Sunday when called on Saturday).
 */
export function getTomorrowLocalDateStr(now: Date = new Date()): string {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return formatLocalDateStr(next);
}

/**
 * Returns the effective liturgical date:
 * - Saturday 4:00 PM – 11:59 PM local time -> Sunday's date (Anticipated Sunday Mass)
 * - All other times -> Today's local calendar date
 */
export function getEffectiveLiturgicalDateStr(now: Date = new Date()): string {
  if (isSaturdayAnticipatedWindow(now)) {
    return getTomorrowLocalDateStr(now);
  }
  return formatLocalDateStr(now);
}

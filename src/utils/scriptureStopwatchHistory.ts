export const SCRIPTURE_DAILY_GOAL_MS = 30 * 60 * 1000; // 30 minutes
export const SCRIPTURE_HISTORY_DAYS = 31;
export const SCRIPTURE_HISTORY_STORAGE_KEY = 'sanctum_scripture_stopwatch_history_v1';
export const SCRIPTURE_STOPWATCH_STATE_KEY = 'sanctum_scripture_stopwatch_v1';
export const SCRIPTURE_HISTORY_EVENT = 'sanctum:scripture-stopwatch-history-updated';

export type ScriptureHistoryMap = Record<string, number>;

export interface ScriptureDailyRecord {
  dateKey: string;
  weekdayShort: string;
  shortDateLabel: string;
  fullDateLabel: string;
  elapsedMs: number;
  formattedTime: string;
  reachedGoal: boolean;
  isToday: boolean;
}

export interface Scripture31DaySummary {
  days: ScriptureDailyRecord[]; // Newest first (Today -> 30 days ago)
  daysChronological: ScriptureDailyRecord[]; // Oldest first (30 days ago -> Today)
  total31DayMs: number;
  formattedTotal31Day: string;
  daysWithReading: number;
  daysReachedGoal: number;
  currentStreakDays: number;
}

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseLocalDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map((part) => parseInt(part, 10));
  if (!y || !m || !d) return new Date();
  return new Date(y, m - 1, d, 12, 0, 0, 0);
}

export function formatStopwatchTime(totalMs: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalMs / 1000));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatCompactDuration(totalMs: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalMs / 1000));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${String(seconds).padStart(2, '0')}s`;
  }
  return `${seconds}s`;
}

/**
 * Returns the 31 consecutive local calendar date keys ending on `anchorDate` (inclusive),
 * ordered oldest to newest: [anchor - 30 days, ..., anchor - 1 day, anchor].
 */
export function getConsecutive31DateKeys(anchorDate: Date = new Date()): string[] {
  const base = new Date(
    anchorDate.getFullYear(),
    anchorDate.getMonth(),
    anchorDate.getDate(),
    12,
    0,
    0,
    0
  );
  const keys: string[] = [];
  for (let offset = SCRIPTURE_HISTORY_DAYS - 1; offset >= 0; offset -= 1) {
    const d = new Date(base);
    d.setDate(base.getDate() - offset);
    keys.push(getLocalDateKey(d));
  }
  return keys;
}

export function pruneHistoryTo31Days(
  map: ScriptureHistoryMap,
  anchorDate: Date = new Date()
): ScriptureHistoryMap {
  const allowed = new Set(getConsecutive31DateKeys(anchorDate));
  const pruned: ScriptureHistoryMap = {};
  for (const key of allowed) {
    const val = map[key];
    if (typeof val === 'number' && Number.isFinite(val) && val > 0) {
      pruned[key] = Math.floor(val);
    }
  }
  return pruned;
}

export function readScriptureHistoryMap(anchorDate: Date = new Date()): ScriptureHistoryMap {
  if (typeof window === 'undefined') return {};
  const allowedKeys = getConsecutive31DateKeys(anchorDate);
  const allowedSet = new Set(allowedKeys);
  const merged: ScriptureHistoryMap = {};

  try {
    const raw = window.localStorage.getItem(SCRIPTURE_HISTORY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      if (parsed && typeof parsed === 'object') {
        for (const [key, value] of Object.entries(parsed)) {
          if (
            allowedSet.has(key) &&
            typeof value === 'number' &&
            Number.isFinite(value) &&
            value >= 0
          ) {
            merged[key] = Math.floor(value);
          }
        }
      }
    }

    // Backfill from any legacy per-day dashboard keys within the 31-day window
    for (const key of allowedKeys) {
      if (merged[key] === undefined) {
        const legacySecsRaw = window.localStorage.getItem(`sanctum_scripture_stopwatch_${key}`);
        if (legacySecsRaw) {
          const secs = parseInt(legacySecsRaw, 10);
          if (Number.isFinite(secs) && secs > 0) {
            merged[key] = secs * 1000;
          }
        }
      }
    }

    // Backfill from current stopwatch state if its date is in the 31-day window
    const stateRaw = window.localStorage.getItem(SCRIPTURE_STOPWATCH_STATE_KEY);
    if (stateRaw) {
      const st = JSON.parse(stateRaw) as { dateKey?: string; elapsedMs?: number };
      if (
        st &&
        typeof st.dateKey === 'string' &&
        allowedSet.has(st.dateKey) &&
        typeof st.elapsedMs === 'number' &&
        Number.isFinite(st.elapsedMs) &&
        st.elapsedMs > 0
      ) {
        merged[st.dateKey] = Math.max(merged[st.dateKey] ?? 0, Math.floor(st.elapsedMs));
      }
    }
  } catch {
    // Ignore storage access errors
  }

  return pruneHistoryTo31Days(merged, anchorDate);
}

export function writeScriptureHistoryMap(
  map: ScriptureHistoryMap,
  anchorDate: Date = new Date()
): ScriptureHistoryMap {
  const pruned = pruneHistoryTo31Days(map, anchorDate);
  if (typeof window === 'undefined') return pruned;
  try {
    window.localStorage.setItem(SCRIPTURE_HISTORY_STORAGE_KEY, JSON.stringify(pruned));
    window.dispatchEvent(new CustomEvent(SCRIPTURE_HISTORY_EVENT));
  } catch {
    // Ignore storage quota / private-mode restrictions
  }
  return pruned;
}

export function saveDayScriptureElapsedMs(
  dateKey: string,
  elapsedMs: number,
  anchorDate: Date = new Date()
): ScriptureHistoryMap {
  const current = readScriptureHistoryMap(anchorDate);
  const safeMs = Math.max(0, Math.floor(elapsedMs));
  if (safeMs > 0) {
    current[dateKey] = safeMs;
  } else {
    delete current[dateKey];
  }
  return writeScriptureHistoryMap(current, anchorDate);
}

export function buildConsecutive31DaySummary(
  historyMap: ScriptureHistoryMap,
  liveTodayMs?: number,
  anchorDate: Date = new Date()
): Scripture31DaySummary {
  const todayKey = getLocalDateKey(anchorDate);
  const chronologicalKeys = getConsecutive31DateKeys(anchorDate);

  const daysChronological: ScriptureDailyRecord[] = chronologicalKeys.map((dateKey) => {
    const isToday = dateKey === todayKey;
    const storedMs = historyMap[dateKey] ?? 0;
    const elapsedMs = isToday && typeof liveTodayMs === 'number' ? Math.max(0, Math.floor(liveTodayMs)) : storedMs;
    const dateObj = parseLocalDateKey(dateKey);

    return {
      dateKey,
      weekdayShort: dateObj.toLocaleDateString(undefined, { weekday: 'short' }),
      shortDateLabel: dateObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      fullDateLabel: dateObj.toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      elapsedMs,
      formattedTime: formatStopwatchTime(elapsedMs),
      reachedGoal: elapsedMs >= SCRIPTURE_DAILY_GOAL_MS,
      isToday,
    };
  });

  const days = [...daysChronological].reverse();

  let total31DayMs = 0;
  let daysWithReading = 0;
  let daysReachedGoal = 0;
  for (const d of daysChronological) {
    total31DayMs += d.elapsedMs;
    if (d.elapsedMs > 0) daysWithReading += 1;
    if (d.reachedGoal) daysReachedGoal += 1;
  }

  // Consecutive reading days ending today (or yesterday if today hasn't started yet)
  let currentStreakDays = 0;
  const startIdx = days[0] && days[0].elapsedMs > 0 ? 0 : 1;
  for (let i = startIdx; i < days.length; i += 1) {
    if (days[i].elapsedMs > 0) {
      currentStreakDays += 1;
    } else {
      break;
    }
  }

  return {
    days,
    daysChronological,
    total31DayMs,
    formattedTotal31Day: formatCompactDuration(total31DayMs),
    daysWithReading,
    daysReachedGoal,
    currentStreakDays,
  };
}

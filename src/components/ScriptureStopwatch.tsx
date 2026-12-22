import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Check,
  Timer,
  Volume2,
  VolumeX,
  CalendarDays,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { bellSynth } from '../utils/audioSynth';
import {
  SCRIPTURE_DAILY_GOAL_MS,
  SCRIPTURE_HISTORY_DAYS,
  SCRIPTURE_HISTORY_STORAGE_KEY,
  SCRIPTURE_STOPWATCH_STATE_KEY,
  SCRIPTURE_HISTORY_EVENT,
  ScriptureHistoryMap,
  Scripture31DaySummary,
  getLocalDateKey,
  parseLocalDateKey,
  formatStopwatchTime,
  readScriptureHistoryMap,
  saveDayScriptureElapsedMs,
  buildConsecutive31DaySummary,
} from '../utils/scriptureStopwatchHistory';

export { SCRIPTURE_DAILY_GOAL_MS, getLocalDateKey, formatStopwatchTime };

const STORAGE_KEY = SCRIPTURE_STOPWATCH_STATE_KEY;

interface StoredStopwatchState {
  dateKey: string;
  elapsedMs: number;
  startedAt: number | null;
  chimeEnabled: boolean;
  chimePlayed: boolean;
}

function getDefaultState(chimeEnabled = true, dateKey: string = getLocalDateKey()): StoredStopwatchState {
  return {
    dateKey,
    elapsedMs: 0,
    startedAt: null,
    chimeEnabled,
    chimePlayed: false,
  };
}

function getEndOfDayMs(dateKey: string): number {
  const d = parseLocalDateKey(dateKey);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999).getTime();
}

function getStartOfDayMs(dateKey: string): number {
  const d = parseLocalDateKey(dateKey);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0).getTime();
}

/**
 * Finalizes an older day's stopwatch state into the 31-day consecutive history map
 * before rolling over to `today`.
 */
function finalizePreviousDayIntoHistory(
  prev: Partial<StoredStopwatchState>,
  nowMs: number,
  todayKey: string
): StoredStopwatchState {
  const chimeEnabled = typeof prev.chimeEnabled === 'boolean' ? prev.chimeEnabled : true;
  const prevDateKey = typeof prev.dateKey === 'string' && prev.dateKey ? prev.dateKey : null;
  const prevElapsed =
    typeof prev.elapsedMs === 'number' && Number.isFinite(prev.elapsedMs) && prev.elapsedMs >= 0
      ? prev.elapsedMs
      : 0;
  const prevStartedAt =
    typeof prev.startedAt === 'number' && Number.isFinite(prev.startedAt) && prev.startedAt > 0
      ? prev.startedAt
      : null;

  if (prevDateKey && prevDateKey !== todayKey) {
    let finalPrevMs = prevElapsed;
    if (prevStartedAt !== null) {
      const endOfPrevDay = getEndOfDayMs(prevDateKey);
      const boundedEnd = Math.min(nowMs, endOfPrevDay);
      if (boundedEnd > prevStartedAt) {
        finalPrevMs += boundedEnd - prevStartedAt;
      }
    }
    if (finalPrevMs > 0) {
      saveDayScriptureElapsedMs(prevDateKey, finalPrevMs, new Date(nowMs));
    }

    // If the user kept the timer actively running right across midnight into today,
    // credit the portion since local midnight to today and keep running seamlessly.
    const startOfToday = getStartOfDayMs(todayKey);
    if (prevStartedAt !== null && nowMs >= startOfToday && nowMs - startOfToday < 12 * 3600 * 1000) {
      const todayExisting = readScriptureHistoryMap(new Date(nowMs))[todayKey] ?? 0;
      return {
        dateKey: todayKey,
        elapsedMs: todayExisting,
        startedAt: startOfToday,
        chimeEnabled,
        chimePlayed: todayExisting >= SCRIPTURE_DAILY_GOAL_MS,
      };
    }
  }

  const todayStoredMs = readScriptureHistoryMap(new Date(nowMs))[todayKey] ?? 0;
  return {
    dateKey: todayKey,
    elapsedMs: todayStoredMs,
    startedAt: null,
    chimeEnabled,
    chimePlayed: todayStoredMs >= SCRIPTURE_DAILY_GOAL_MS,
  };
}

function readStoredState(): StoredStopwatchState {
  const nowMs = Date.now();
  const today = getLocalDateKey(new Date(nowMs));
  if (typeof window === 'undefined') {
    return getDefaultState(true, today);
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const todayHistoryMs = readScriptureHistoryMap(new Date(nowMs))[today] ?? 0;
      return {
        ...getDefaultState(true, today),
        elapsedMs: todayHistoryMs,
        chimePlayed: todayHistoryMs >= SCRIPTURE_DAILY_GOAL_MS,
      };
    }
    const parsed = JSON.parse(raw) as Partial<StoredStopwatchState>;
    const chimeEnabled = typeof parsed.chimeEnabled === 'boolean' ? parsed.chimeEnabled : true;
    if (parsed.dateKey !== today) {
      const rolled = finalizePreviousDayIntoHistory(parsed, nowMs, today);
      writeStoredState(rolled);
      return rolled;
    }
    const elapsedMs =
      typeof parsed.elapsedMs === 'number' && Number.isFinite(parsed.elapsedMs) && parsed.elapsedMs >= 0
        ? parsed.elapsedMs
        : 0;
    const startedAt =
      typeof parsed.startedAt === 'number' && Number.isFinite(parsed.startedAt) && parsed.startedAt > 0
        ? parsed.startedAt
        : null;
    const chimePlayed = Boolean(parsed.chimePlayed);

    return {
      dateKey: today,
      elapsedMs,
      startedAt,
      chimeEnabled,
      chimePlayed,
    };
  } catch {
    return getDefaultState(true, today);
  }
}

function writeStoredState(state: StoredStopwatchState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

function playGoalReachedChime(): void {
  try {
    bellSynth.playCarillonNote(523.25, 2.6, 0.34); // C5
    window.setTimeout(() => {
      bellSynth.playCarillonNote(659.25, 3.0, 0.32); // E5
    }, 360);
  } catch {
    // Audio playback optional
  }
}

export interface ScriptureStopwatchController {
  totalElapsedMs: number;
  isRunning: boolean;
  hasReachedGoal: boolean;
  chimeEnabled: boolean;
  formattedTime: string;
  remainingMs: number;
  progressPercent: number;
  todayLabel: string;
  historySummary: Scripture31DaySummary;
  startOrPause: () => void;
  reset: () => void;
  toggleChime: () => void;
}

export function useScriptureStopwatch(): ScriptureStopwatchController {
  const [state, setState] = useState<StoredStopwatchState>(() => readStoredState());
  const [historyMap, setHistoryMap] = useState<ScriptureHistoryMap>(() => readScriptureHistoryMap());
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const chimeGuardRef = useRef<boolean>(state.chimePlayed);
  const lastSavedHistoryMsRef = useRef<number>(state.elapsedMs);
  const stateRef = useRef<StoredStopwatchState>(state);

  useEffect(() => {
    chimeGuardRef.current = state.chimePlayed;
    stateRef.current = state;
  }, [state]);

  const persistAndSet = useCallback(
    (updater: (prev: StoredStopwatchState) => StoredStopwatchState, syncHistory = false) => {
      setState((prev) => {
        const next = updater(prev);
        writeStoredState(next);
        if (syncHistory) {
          const currentNow = Date.now();
          const live = next.startedAt !== null ? Math.max(0, currentNow - next.startedAt) : 0;
          const totalForDay = next.elapsedMs + live;
          lastSavedHistoryMsRef.current = totalForDay;
          const updatedMap = saveDayScriptureElapsedMs(next.dateKey, totalForDay, new Date(currentNow));
          setHistoryMap(updatedMap);
        }
        return next;
      });
    },
    []
  );

  // Sync across browser tabs & with other in-page stopwatch widgets
  useEffect(() => {
    const syncFromStorage = () => {
      const currentNow = Date.now();
      const freshHistory = readScriptureHistoryMap(new Date(currentNow));
      setHistoryMap(freshHistory);
      const todayKey = getLocalDateKey(new Date(currentNow));
      const todayHistoryMs = freshHistory[todayKey] ?? 0;

      setState((prev) => {
        if (prev.startedAt !== null) return prev;
        if (prev.dateKey === todayKey && Math.abs(prev.elapsedMs - todayHistoryMs) >= 1000) {
          const synced: StoredStopwatchState = {
            ...prev,
            elapsedMs: todayHistoryMs,
            chimePlayed: prev.chimePlayed || todayHistoryMs >= SCRIPTURE_DAILY_GOAL_MS,
          };
          writeStoredState(synced);
          return synced;
        }
        return prev;
      });
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setState(readStoredState());
        setHistoryMap(readScriptureHistoryMap());
        setNowMs(Date.now());
      } else if (e.key === SCRIPTURE_HISTORY_STORAGE_KEY) {
        syncFromStorage();
      }
    };

    const handleCustomSync = () => {
      syncFromStorage();
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(SCRIPTURE_HISTORY_EVENT, handleCustomSync);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(SCRIPTURE_HISTORY_EVENT, handleCustomSync);
    };
  }, []);

  // Tick smoothly while running, checkpoint to 31-day history, and roll over cleanly at midnight
  useEffect(() => {
    const flushLiveToHistory = () => {
      const cur = stateRef.current;
      const currentNow = Date.now();
      const live = cur.startedAt !== null ? Math.max(0, currentNow - cur.startedAt) : 0;
      const totalForDay = cur.elapsedMs + live;
      if (totalForDay > 0 && Math.abs(totalForDay - lastSavedHistoryMsRef.current) >= 1000) {
        lastSavedHistoryMsRef.current = totalForDay;
        const updatedMap = saveDayScriptureElapsedMs(cur.dateKey, totalForDay, new Date(currentNow));
        setHistoryMap(updatedMap);
      }
    };

    const checkDateAndTick = () => {
      const currentNow = Date.now();
      const today = getLocalDateKey(new Date(currentNow));
      setNowMs(currentNow);

      setState((prev) => {
        if (prev.dateKey !== today) {
          const rolled = finalizePreviousDayIntoHistory(prev, currentNow, today);
          writeStoredState(rolled);
          setHistoryMap(readScriptureHistoryMap(new Date(currentNow)));
          chimeGuardRef.current = rolled.chimePlayed;
          lastSavedHistoryMsRef.current = rolled.elapsedMs;
          return rolled;
        }
        // Periodically persist running elapsed time every 5 seconds into the 31-day log
        if (prev.startedAt !== null) {
          const liveTotal = prev.elapsedMs + Math.max(0, currentNow - prev.startedAt);
          if (liveTotal - lastSavedHistoryMsRef.current >= 5000) {
            lastSavedHistoryMsRef.current = liveTotal;
            const updatedMap = saveDayScriptureElapsedMs(today, liveTotal, new Date(currentNow));
            setHistoryMap(updatedMap);
          }
        }
        return prev;
      });
    };

    const intervalMs = state.startedAt !== null ? 250 : 30_000;
    const timerId = window.setInterval(checkDateAndTick, intervalMs);
    const handleVisibility = () => {
      if (document.hidden) {
        flushLiveToHistory();
      } else {
        checkDateAndTick();
      }
    };
    const handleBeforeUnload = () => flushLiveToHistory();

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', checkDateAndTick);
    window.addEventListener('pagehide', handleBeforeUnload);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.clearInterval(timerId);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', checkDateAndTick);
      window.removeEventListener('pagehide', handleBeforeUnload);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [state.startedAt]);

  const isRunning = state.startedAt !== null;
  const liveDeltaMs = isRunning ? Math.max(0, nowMs - (state.startedAt as number)) : 0;
  const totalElapsedMs = state.elapsedMs + liveDeltaMs;
  const hasReachedGoal = totalElapsedMs >= SCRIPTURE_DAILY_GOAL_MS;
  const remainingMs = Math.max(0, SCRIPTURE_DAILY_GOAL_MS - totalElapsedMs);
  const progressPercent = Math.min(100, (totalElapsedMs / SCRIPTURE_DAILY_GOAL_MS) * 100);

  // Trigger a gentle chime once when actively crossing 30:00
  useEffect(() => {
    if (isRunning && hasReachedGoal && !chimeGuardRef.current) {
      chimeGuardRef.current = true;
      if (state.chimeEnabled) {
        playGoalReachedChime();
      }
      persistAndSet((prev) => ({ ...prev, chimePlayed: true }), true);
    }
  }, [isRunning, hasReachedGoal, state.chimeEnabled, persistAndSet]);

  const startOrPause = useCallback(() => {
    const currentNow = Date.now();
    const today = getLocalDateKey(new Date(currentNow));
    setNowMs(currentNow);

    persistAndSet((prev) => {
      const base =
        prev.dateKey === today
          ? prev
          : finalizePreviousDayIntoHistory(prev, currentNow, today);
      if (base.startedAt !== null) {
        const accumulated = base.elapsedMs + Math.max(0, currentNow - base.startedAt);
        return {
          ...base,
          elapsedMs: accumulated,
          startedAt: null,
        };
      }
      return {
        ...base,
        startedAt: currentNow,
      };
    }, true);
  }, [persistAndSet]);

  const reset = useCallback(() => {
    const currentNow = Date.now();
    const today = getLocalDateKey(new Date(currentNow));
    setNowMs(currentNow);
    chimeGuardRef.current = false;
    lastSavedHistoryMsRef.current = 0;
    persistAndSet((prev) => getDefaultState(prev.chimeEnabled, today), true);
  }, [persistAndSet]);

  const toggleChime = useCallback(() => {
    persistAndSet((prev) => ({
      ...prev,
      chimeEnabled: !prev.chimeEnabled,
    }));
  }, [persistAndSet]);

  const todayDateObj = useMemo(() => new Date(nowMs), [Math.floor(nowMs / 60_000)]);
  const todayLabel = useMemo(
    () =>
      todayDateObj.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      }),
    [todayDateObj]
  );

  // Live 31-consecutive-day summary (updates Today's row every second when running)
  const liveTodayWholeSecondsMs = Math.floor(totalElapsedMs / 1000) * 1000;
  const historySummary = useMemo(
    () => buildConsecutive31DaySummary(historyMap, liveTodayWholeSecondsMs, todayDateObj),
    [historyMap, liveTodayWholeSecondsMs, todayDateObj]
  );

  return {
    totalElapsedMs,
    isRunning,
    hasReachedGoal,
    chimeEnabled: state.chimeEnabled,
    formattedTime: formatStopwatchTime(totalElapsedMs),
    remainingMs,
    progressPercent,
    todayLabel,
    historySummary,
    startOrPause,
    reset,
    toggleChime,
  };
}

interface ScriptureStopwatchProps {
  controller: ScriptureStopwatchController;
}

export const ScriptureStopwatch: React.FC<ScriptureStopwatchProps> = ({ controller }) => {
  const {
    totalElapsedMs,
    isRunning,
    hasReachedGoal,
    chimeEnabled,
    formattedTime,
    remainingMs,
    progressPercent,
    todayLabel,
    historySummary,
    startOrPause,
    reset,
    toggleChime,
  } = controller;

  const [confirmingReset, setConfirmingReset] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  // Clear reset confirmation automatically if elapsed drops to 0
  useEffect(() => {
    if (totalElapsedMs === 0 && confirmingReset) {
      setConfirmingReset(false);
    }
  }, [totalElapsedMs, confirmingReset]);

  const handleResetClick = () => {
    // Protect against accidental reset once at least 1 minute is logged today
    if (totalElapsedMs >= 60_000 && !confirmingReset) {
      setConfirmingReset(true);
      return;
    }
    setConfirmingReset(false);
    reset();
  };

  const canReset = totalElapsedMs > 0 || isRunning;
  const roundedPercent = Math.floor(progressPercent);
  const overtimeMs = Math.max(0, totalElapsedMs - SCRIPTURE_DAILY_GOAL_MS);

  return (
    <div
      className="rounded-lg bg-stone-950 border border-white/25 p-3 space-y-2.5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
      aria-label="Daily Sacred Scripture Reading Stopwatch"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <Timer className="w-3.5 h-3.5 text-white shrink-0" />
          <span className="font-cinzel text-[10.5px] font-bold tracking-[0.09em] uppercase text-white truncate">
            Scripture Stopwatch
          </span>
        </div>
        <button
          type="button"
          onClick={toggleChime}
          className="p-1 rounded-md text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          title={chimeEnabled ? '30-minute bell chime: On' : '30-minute bell chime: Off'}
          aria-label={chimeEnabled ? 'Disable 30-minute bell chime' : 'Enable 30-minute bell chime'}
          aria-pressed={chimeEnabled}
        >
          {chimeEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-white" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-white/45" />
          )}
        </button>
      </div>

      {/* Main Time Readout */}
      <div className="rounded-md bg-[#14110f] border border-white/15 px-3 py-2.5 text-center space-y-1.5">
        <div
          className="text-[28px] leading-none font-serif font-semibold tracking-[0.06em] text-white tabular-nums select-all"
          role="timer"
          aria-live="off"
        >
          {formattedTime}
        </div>

        {hasReachedGoal ? (
          <div className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-md bg-white text-stone-950 text-[10.5px] font-semibold tracking-[0.03em]">
            <Check className="w-3 h-3 stroke-[2.75] shrink-0" />
            <span>30+ min read today</span>
          </div>
        ) : (
          <p className="text-[10.5px] text-white/70 tabular-nums">
            {formatStopwatchTime(remainingMs)} left to 30:00 goal
          </p>
        )}
      </div>

      {/* 30-Minute Goal Progress Track */}
      <div className="space-y-1">
        <div
          className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden"
          role="progressbar"
          aria-label="Daily 30-minute Sacred Scripture reading progress"
          aria-valuemin={0}
          aria-valuemax={30}
          aria-valuenow={Math.min(30, Math.floor(totalElapsedMs / 60_000))}
        >
          <div
            className="h-full rounded-full bg-white transition-[width] duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[10px] text-white/60 tabular-nums">
          <span>Today · {todayLabel}</span>
          <span>
            {hasReachedGoal
              ? overtimeMs >= 1000
                ? `+${formatStopwatchTime(overtimeMs)} past 30 min`
                : '30:00 reached · continuing'
              : `${roundedPercent}% of 30 min`}
          </span>
        </div>
      </div>

      {/* Controls */}
      {confirmingReset ? (
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="text-[10.5px] text-white/85">Reset today&apos;s time?</span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmingReset(false)}
              className="px-2 py-1 rounded-md bg-[#14110f] border border-white/25 text-[10.5px] font-medium text-white/85 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              Keep
            </button>
            <button
              type="button"
              onClick={handleResetClick}
              className="px-2 py-1 rounded-md bg-white text-stone-950 text-[10.5px] font-semibold hover:bg-white/90 transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-[1fr_auto] gap-2 pt-0.5">
          <button
            type="button"
            onClick={startOrPause}
            className={`flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              isRunning
                ? 'bg-white/15 text-white border border-white/65 hover:bg-white/25'
                : 'bg-white text-stone-950 border border-white hover:bg-white/90'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="w-3.5 h-3.5 shrink-0" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 shrink-0 fill-current" />
                <span>{totalElapsedMs > 0 ? 'Resume' : 'Start'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleResetClick}
            disabled={!canReset}
            className="flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#14110f] text-white/90 border border-white/25 hover:bg-white/10 hover:border-white/55 hover:text-white disabled:opacity-35 disabled:hover:bg-[#14110f] disabled:hover:border-white/25 disabled:cursor-not-allowed text-xs font-medium transition-colors cursor-pointer"
            title="Reset today's Scripture reading stopwatch"
            aria-label="Reset stopwatch"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>Reset</span>
          </button>
        </div>
      )}

      {/* 31-Consecutive-Day Reading History Toggle & Drawer */}
      <div className="pt-2 border-t border-white/15 space-y-2">
        <button
          type="button"
          onClick={() => setShowHistory((open) => !open)}
          aria-expanded={showHistory}
          className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md bg-[#14110f] border border-white/15 hover:border-white/40 text-left transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-1.5 text-[10.5px] font-cinzel font-semibold tracking-[0.06em] uppercase text-white/90">
            <CalendarDays className="w-3.5 h-3.5 text-white/80 shrink-0" />
            <span>{SCRIPTURE_HISTORY_DAYS}-Day Log</span>
          </span>
          <span className="flex items-center gap-1.5 text-[10px] text-white/65 tabular-nums">
            <span>
              {historySummary.daysWithReading}/{SCRIPTURE_HISTORY_DAYS}d
              {historySummary.total31DayMs > 0 ? ` · ${historySummary.formattedTotal31Day}` : ''}
            </span>
            {showHistory ? (
              <ChevronUp className="w-3.5 h-3.5 text-white/70 shrink-0" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-white/70 shrink-0" />
            )}
          </span>
        </button>

        {showHistory && (
          <div className="space-y-2 pt-0.5" aria-label="31 consecutive days Scripture reading log">
            {/* Summary Metrics */}
            <div className="grid grid-cols-3 gap-1.5 text-center">
              <div className="rounded-md bg-[#14110f] border border-white/12 px-1.5 py-1.5">
                <div className="text-[9px] uppercase tracking-[0.07em] text-white/55">Days</div>
                <div className="text-[11px] font-semibold text-white tabular-nums">
                  {historySummary.daysWithReading}/{SCRIPTURE_HISTORY_DAYS}
                </div>
              </div>
              <div className="rounded-md bg-[#14110f] border border-white/12 px-1.5 py-1.5">
                <div className="text-[9px] uppercase tracking-[0.07em] text-white/55">30m+</div>
                <div className="text-[11px] font-semibold text-white tabular-nums">
                  {historySummary.daysReachedGoal}
                </div>
              </div>
              <div className="rounded-md bg-[#14110f] border border-white/12 px-1.5 py-1.5">
                <div className="text-[9px] uppercase tracking-[0.07em] text-white/55">Total</div>
                <div className="text-[11px] font-semibold text-white tabular-nums truncate">
                  {historySummary.formattedTotal31Day}
                </div>
              </div>
            </div>

            {/* 31-Day Consecutive Visual Bar Strip (Oldest -> Today) */}
            <div className="rounded-md bg-[#14110f] border border-white/12 px-2 py-2 space-y-1">
              <div
                className="flex items-end gap-[2px] h-7"
                role="img"
                aria-label="31-day consecutive Scripture reading activity chart"
              >
                {historySummary.daysChronological.map((day) => {
                  const pct = Math.min(100, Math.round((day.elapsedMs / SCRIPTURE_DAILY_GOAL_MS) * 100));
                  const barHeight = day.elapsedMs > 0 ? Math.max(18, pct) : 10;
                  return (
                    <div
                      key={day.dateKey}
                      title={`${day.fullDateLabel} — ${day.formattedTime}`}
                      className={`flex-1 rounded-[1px] transition-all ${
                        day.reachedGoal
                          ? 'bg-white'
                          : day.elapsedMs > 0
                            ? 'bg-white/55'
                            : 'bg-white/15'
                      } ${day.isToday ? 'ring-1 ring-white/80' : ''}`}
                      style={{ height: `${barHeight}%` }}
                    />
                  );
                })}
              </div>
              <div className="flex items-center justify-between text-[9px] text-white/45 tabular-nums">
                <span>{historySummary.daysChronological[0]?.shortDateLabel}</span>
                <span>31 consecutive days</span>
                <span>{historySummary.daysChronological[historySummary.daysChronological.length - 1]?.shortDateLabel}</span>
              </div>
            </div>

            {/* Scrollable 31-Day Date & Reading Time List */}
            <div className="max-h-52 overflow-y-auto pr-1 space-y-1">
              {historySummary.days.map((day) => (
                <div
                  key={day.dateKey}
                  title={day.fullDateLabel}
                  className={`flex items-center justify-between gap-2 px-2 py-1 rounded-md border text-[10.5px] tabular-nums ${
                    day.isToday
                      ? 'bg-white/10 border-white/35 text-white'
                      : day.elapsedMs > 0
                        ? 'bg-[#14110f] border-white/15 text-white/90'
                        : 'bg-[#14110f]/60 border-white/8 text-white/45'
                  }`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="font-medium truncate">
                      {day.shortDateLabel}
                    </span>
                    <span className="text-[9.5px] opacity-65 shrink-0">
                      {day.weekdayShort}
                    </span>
                    {day.isToday && (
                      <span className="text-[9px] uppercase tracking-[0.06em] font-semibold text-white/90 shrink-0">
                        · Today
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10.5px]">
                    <span className={day.elapsedMs > 0 ? 'font-semibold text-white' : 'text-white/40'}>
                      {day.formattedTime}
                    </span>
                    {day.reachedGoal && (
                      <Check
                        className="w-3 h-3 text-white stroke-[2.75] shrink-0"
                        aria-label="30-minute goal reached"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

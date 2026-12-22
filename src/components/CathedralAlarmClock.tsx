import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  Bell,
  BellRing,
  BellOff,
  Play,
  Square,
  Volume2,
  VolumeX,
  Repeat,
  Minus,
  Plus,
  Clock,
  ChevronDown,
  ChevronUp,
  Trash2,
} from 'lucide-react';
import { bellSynth } from '../utils/audioSynth';

export type AlarmIntervalMinutes = 30 | 60;

export type CathedralSoundKind = 'bell' | 'rhodes';

export type CathedralBellId =
  | 'notre-dame-paris'
  | 'st-marks-venice'
  | 'cologne-cathedral'
  | 'strasbourg-cathedral'
  | 'frauenkirche-munich'
  | 'norwich-cathedral'
  | 'keys-rhodes-smooth-groove'
  | 'keys-rhodes-smooth-breeze'
  | 'keys-rhodes-sea-jazz'
  | 'keys-rhodes-sunlit-major';

export type CathedralBellSelection =
  | CathedralBellId
  | 'rotate'
  | 'rotate-bells'
  | 'rotate-rhodes';

export interface CathedralBellOption {
  id: CathedralBellId;
  kind: CathedralSoundKind;
  name: string;
  location: string;
  detail: string;
  audioUrl: string;
}

export const CATHEDRAL_BELLS: CathedralBellOption[] = [
  // Famous Cathedral & Church Bells
  {
    id: 'notre-dame-paris',
    kind: 'bell',
    name: 'Notre-Dame de Paris',
    location: 'Paris, France',
    detail: 'Festive Christmas Peal',
    audioUrl: '/audio/bells/notre-dame-paris.mp3',
  },
  {
    id: 'st-marks-venice',
    kind: 'bell',
    name: "St. Mark's Basilica",
    location: 'Venice, Italy',
    detail: 'Campanile di San Marco',
    audioUrl: '/audio/bells/st-marks-venice.mp3',
  },
  {
    id: 'cologne-cathedral',
    kind: 'bell',
    name: 'Cologne Cathedral',
    location: 'Cologne, Germany',
    detail: 'St. Petersglocke Peal',
    audioUrl: '/audio/bells/cologne-cathedral.mp3',
  },
  {
    id: 'strasbourg-cathedral',
    kind: 'bell',
    name: 'Strasbourg Cathedral',
    location: 'Strasbourg, France',
    detail: 'Cathédrale Full Plénum',
    audioUrl: '/audio/bells/strasbourg-cathedral.mp3',
  },
  {
    id: 'frauenkirche-munich',
    kind: 'bell',
    name: 'Munich Cathedral',
    location: 'Munich, Germany',
    detail: 'Frauenkirche Festive Peal',
    audioUrl: '/audio/bells/frauenkirche-munich.mp3',
  },
  {
    id: 'norwich-cathedral',
    kind: 'bell',
    name: 'Norwich Cathedral',
    location: 'Norwich, England',
    detail: 'Melodious Change Ringing',
    audioUrl: '/audio/bells/norwich-cathedral.mp3',
  },
  // Smooth Fender Rhodes Grooves
  {
    id: 'keys-rhodes-smooth-groove',
    kind: 'rhodes',
    name: 'Rhodes Smooth Groove',
    location: 'Fender Rhodes',
    detail: '123 BPM Bouncy Rhodes Chords',
    audioUrl: '/audio/bells/keys-rhodes-smooth-groove.mp3',
  },
  {
    id: 'keys-rhodes-smooth-breeze',
    kind: 'rhodes',
    name: 'Rhodes Smooth Breeze',
    location: 'Fender Rhodes',
    detail: 'Silky Rhythmic Studio Rhodes',
    audioUrl: '/audio/bells/keys-rhodes-smooth-breeze.mp3',
  },
  {
    id: 'keys-rhodes-sea-jazz',
    kind: 'rhodes',
    name: 'Rhodes Sea Jazz',
    location: 'Fender Rhodes',
    detail: 'Sunny Smooth-Jazz Groove',
    audioUrl: '/audio/bells/keys-rhodes-sea-jazz.mp3',
  },
  {
    id: 'keys-rhodes-sunlit-major',
    kind: 'rhodes',
    name: 'Rhodes Sunlit Major',
    location: 'Fender Rhodes',
    detail: 'Heartfelt C-Major Rhodes Chords',
    audioUrl: '/audio/bells/keys-rhodes-sunlit-major.mp3',
  },
];

export const BELL_ONLY_OPTIONS = CATHEDRAL_BELLS.filter((b) => b.kind === 'bell');
export const RHODES_ONLY_OPTIONS = CATHEDRAL_BELLS.filter((b) => b.kind === 'rhodes');

export interface CustomAlarmItem {
  id: string;
  time24: string; // "HH:MM"
  label: string;
  soundId: CathedralBellSelection;
  repeatDaily: boolean;
  enabled: boolean;
  lastFiredKey?: string;
}

export const ALARM_RING_DURATION_MS = 60_000; // Exactly 1 minute
const STORAGE_KEY = 'soul_sanctum_cathedral_alarm_v1';

interface StoredAlarmState {
  enabled: boolean;
  intervalMinutes: AlarmIntervalMinutes;
  targetTimeMs: number | null;
  repeat: boolean;
  bellSelection: CathedralBellSelection;
  rotationIndex: number;
  volume: number;
  customAlarms: CustomAlarmItem[];
}

export function getNextAlignedAlarmMs(nowMs: number, intervalMinutes: AlarmIntervalMinutes): number {
  const intervalMs = intervalMinutes * 60_000;
  const d = new Date(nowMs);
  const startOfHour = new Date(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), 0, 0, 0).getTime();
  let candidate = startOfHour;
  while (candidate <= nowMs + 1000) {
    candidate += intervalMs;
  }
  return candidate;
}

function getLocalDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getLocalTime24(d: Date): string {
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function formatTime24To12(time24: string): string {
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return time24;
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function getNextOccurrenceMsForTime24(time24: string, nowMs: number): number {
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  const d = new Date(nowMs);
  const candidate = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m, 0, 0).getTime();
  if (candidate > nowMs + 1000) return candidate;
  return candidate + 24 * 3600_000;
}

function getDefaultCustomTime24(nowMs: number): string {
  const d = new Date(nowMs + 15 * 60_000);
  const roundedMin = Math.ceil(d.getMinutes() / 5) * 5;
  d.setMinutes(roundedMin, 0, 0);
  return getLocalTime24(d);
}

const VALID_SOUND_SELECTIONS = new Set<string>([
  'rotate',
  'rotate-bells',
  'rotate-rhodes',
  ...CATHEDRAL_BELLS.map((b) => b.id),
]);

function sanitizeSoundSelection(value: unknown): CathedralBellSelection {
  if (typeof value === 'string') {
    if (VALID_SOUND_SELECTIONS.has(value)) {
      return value as CathedralBellSelection;
    }
    if (value === 'rotate-keys' || value === 'rotate-rhodes-dx7') {
      return 'rotate-rhodes';
    }
  }
  return 'notre-dame-paris';
}

function getDefaultAlarmState(nowMs = Date.now()): StoredAlarmState {
  return {
    enabled: false,
    intervalMinutes: 30,
    targetTimeMs: getNextAlignedAlarmMs(nowMs, 30),
    repeat: true,
    bellSelection: 'notre-dame-paris',
    rotationIndex: 0,
    volume: 0.85,
    customAlarms: [],
  };
}

function readStoredAlarmState(): StoredAlarmState {
  const nowMs = Date.now();
  const fallback = getDefaultAlarmState(nowMs);
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StoredAlarmState>;
    const intervalMinutes: AlarmIntervalMinutes = parsed.intervalMinutes === 60 ? 60 : 30;
    const repeat = typeof parsed.repeat === 'boolean' ? parsed.repeat : true;
    const enabled = Boolean(parsed.enabled);
    const bellSelection = sanitizeSoundSelection(parsed.bellSelection);
    const rotationIndex =
      typeof parsed.rotationIndex === 'number' && Number.isFinite(parsed.rotationIndex) && parsed.rotationIndex >= 0
        ? Math.floor(parsed.rotationIndex) % CATHEDRAL_BELLS.length
        : 0;
    const volume =
      typeof parsed.volume === 'number' && Number.isFinite(parsed.volume)
        ? Math.min(1, Math.max(0, parsed.volume))
        : 0.85;

    let targetTimeMs: number | null =
      typeof parsed.targetTimeMs === 'number' && Number.isFinite(parsed.targetTimeMs)
        ? parsed.targetTimeMs
        : null;

    if (targetTimeMs === null || targetTimeMs <= nowMs) {
      targetTimeMs = getNextAlignedAlarmMs(nowMs, intervalMinutes);
    }

    const customAlarms: CustomAlarmItem[] = Array.isArray(parsed.customAlarms)
      ? parsed.customAlarms
          .filter(
            (item): item is CustomAlarmItem =>
              Boolean(item) &&
              typeof item.id === 'string' &&
              typeof item.time24 === 'string' &&
              /^\d{2}:\d{2}$/.test(item.time24)
          )
          .map((item) => ({
            id: item.id,
            time24: item.time24,
            label: typeof item.label === 'string' ? item.label.slice(0, 40) : '',
            soundId: sanitizeSoundSelection(item.soundId),
            repeatDaily: typeof item.repeatDaily === 'boolean' ? item.repeatDaily : true,
            enabled: Boolean(item.enabled),
            lastFiredKey: typeof item.lastFiredKey === 'string' ? item.lastFiredKey : undefined,
          }))
      : [];

    return {
      enabled,
      intervalMinutes,
      targetTimeMs,
      repeat,
      bellSelection,
      rotationIndex,
      volume,
      customAlarms,
    };
  } catch {
    return fallback;
  }
}

function writeStoredAlarmState(state: StoredAlarmState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / private browsing errors
  }
}

function formatClockTime(ms: number): string {
  return new Date(ms).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  });
}

function formatShortAlarmTime(ms: number): string {
  return new Date(ms).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) {
    return `${hrs}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

function resolveSoundOption(selection: CathedralBellSelection, rotIdx: number): CathedralBellOption {
  if (selection === 'rotate') {
    return CATHEDRAL_BELLS[rotIdx % CATHEDRAL_BELLS.length] || CATHEDRAL_BELLS[0];
  }
  if (selection === 'rotate-bells') {
    return BELL_ONLY_OPTIONS[rotIdx % BELL_ONLY_OPTIONS.length] || BELL_ONLY_OPTIONS[0];
  }
  if (selection === 'rotate-rhodes') {
    return RHODES_ONLY_OPTIONS[rotIdx % RHODES_ONLY_OPTIONS.length] || RHODES_ONLY_OPTIONS[0];
  }
  return CATHEDRAL_BELLS.find((b) => b.id === selection) || CATHEDRAL_BELLS[0];
}

function getSoundLabel(selection: CathedralBellSelection): string {
  if (selection === 'rotate') return 'Rotate All';
  if (selection === 'rotate-bells') return 'Rotate Bells';
  if (selection === 'rotate-rhodes') return 'Rotate Rhodes';
  return CATHEDRAL_BELLS.find((b) => b.id === selection)?.name ?? 'Notre-Dame de Paris';
}

export interface CathedralAlarmController {
  enabled: boolean;
  intervalMinutes: AlarmIntervalMinutes;
  targetTimeMs: number;
  repeat: boolean;
  bellSelection: CathedralBellSelection;
  activeBell: CathedralBellOption;
  volume: number;
  nowMs: number;
  formattedNow: string;
  formattedNextAlarm: string;
  formattedCountdown: string;
  customAlarms: CustomAlarmItem[];
  activeCustomCount: number;
  nextCustomAlarm: { item: CustomAlarmItem; nextMs: number; formattedTime: string; countdown: string } | null;
  hasAnyActiveAlarm: boolean;
  isRinging: boolean;
  ringingRemainingMs: number;
  formattedRingingRemaining: string;
  ringingBell: CathedralBellOption | null;
  ringingLabel: string | null;
  isPreviewing: boolean;
  setIntervalMinutes: (interval: AlarmIntervalMinutes) => void;
  stepTargetTime: (direction: -1 | 1) => void;
  toggleEnabled: () => void;
  toggleRepeat: () => void;
  setBellSelection: (selection: CathedralBellSelection) => void;
  setVolume: (vol: number) => void;
  togglePreview: (soundOverride?: CathedralBellSelection) => void;
  stopRinging: () => void;
  addCustomAlarm: (input: {
    time24: string;
    label: string;
    soundId: CathedralBellSelection;
    repeatDaily: boolean;
  }) => void;
  toggleCustomAlarm: (id: string) => void;
  deleteCustomAlarm: (id: string) => void;
}

export function useCathedralAlarm(): CathedralAlarmController {
  const [state, setState] = useState<StoredAlarmState>(() => readStoredAlarmState());
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [ringingUntilMs, setRingingUntilMs] = useState<number | null>(null);
  const [ringingBell, setRingingBell] = useState<CathedralBellOption | null>(null);
  const [ringingLabel, setRingingLabel] = useState<string | null>(null);
  const [isPreviewing, setIsPreviewing] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ringStopTimeoutRef = useRef<number | null>(null);
  const lastFiredTargetRef = useRef<number | null>(null);
  const stateRef = useRef<StoredAlarmState>(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const persistUpdate = useCallback((updater: (prev: StoredAlarmState) => StoredAlarmState) => {
    setState((prev) => {
      const next = updater(prev);
      writeStoredAlarmState(next);
      return next;
    });
  }, []);

  const stopAudioEngine = useCallback(() => {
    if (ringStopTimeoutRef.current !== null) {
      window.clearTimeout(ringStopTimeoutRef.current);
      ringStopTimeoutRef.current = null;
    }
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } catch {
        // Safe cleanup
      }
    }
    bellSynth.stopBells();
  }, []);

  const ensureAudioElement = useCallback((): HTMLAudioElement | null => {
    if (typeof window === 'undefined') return null;
    if (!audioRef.current) {
      const el = new Audio();
      el.preload = 'auto';
      audioRef.current = el;
    }
    return audioRef.current;
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = state.volume;
    }
  }, [state.volume]);

  const stopRinging = useCallback(() => {
    stopAudioEngine();
    setRingingUntilMs(null);
    setRingingBell(null);
    setRingingLabel(null);
    setIsPreviewing(false);
  }, [stopAudioEngine]);

  const startBellPlayback = useCallback(
    (bell: CathedralBellOption, durationMs: number, vol: number, onComplete: () => void) => {
      stopAudioEngine();
      const audio = ensureAudioElement();
      if (audio) {
        audio.src = bell.audioUrl;
        audio.currentTime = 0;
        audio.volume = vol;
        audio.loop = true;
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            bellSynth.playGrandCathedralPeal();
          });
        }
      } else {
        bellSynth.playGrandCathedralPeal();
      }

      ringStopTimeoutRef.current = window.setTimeout(() => {
        stopAudioEngine();
        onComplete();
      }, durationMs);
    },
    [ensureAudioElement, stopAudioEngine]
  );

  const triggerIntervalAlarm = useCallback(
    (firedTargetMs: number) => {
      const cur = stateRef.current;
      const bell = resolveSoundOption(cur.bellSelection, cur.rotationIndex);
      const startNow = Date.now();
      const until = startNow + ALARM_RING_DURATION_MS;

      setIsPreviewing(false);
      setRingingBell(bell);
      setRingingLabel(cur.intervalMinutes === 30 ? '30-Min Interval' : '1-Hour Interval');
      setRingingUntilMs(until);

      startBellPlayback(bell, ALARM_RING_DURATION_MS, cur.volume, () => {
        setRingingUntilMs(null);
        setRingingBell(null);
        setRingingLabel(null);
      });

      persistUpdate((prev) => {
        const isRot = prev.bellSelection.startsWith('rotate');
        const nextRot = isRot ? (prev.rotationIndex + 1) % CATHEDRAL_BELLS.length : prev.rotationIndex;

        if (prev.repeat) {
          const stepMs = prev.intervalMinutes * 60_000;
          let nextTarget = firedTargetMs + stepMs;
          while (nextTarget <= startNow + 1000) {
            nextTarget += stepMs;
          }
          return {
            ...prev,
            targetTimeMs: nextTarget,
            rotationIndex: nextRot,
          };
        }
        return {
          ...prev,
          enabled: false,
          targetTimeMs: getNextAlignedAlarmMs(startNow, prev.intervalMinutes),
          rotationIndex: nextRot,
        };
      });
    },
    [persistUpdate, startBellPlayback]
  );

  const triggerCustomAlarm = useCallback(
    (alarm: CustomAlarmItem, firedKey: string) => {
      const cur = stateRef.current;
      const bell = resolveSoundOption(alarm.soundId, cur.rotationIndex);
      const startNow = Date.now();
      const until = startNow + ALARM_RING_DURATION_MS;

      setIsPreviewing(false);
      setRingingBell(bell);
      setRingingLabel(alarm.label.trim() || `Custom ${formatTime24To12(alarm.time24)}`);
      setRingingUntilMs(until);

      startBellPlayback(bell, ALARM_RING_DURATION_MS, cur.volume, () => {
        setRingingUntilMs(null);
        setRingingBell(null);
        setRingingLabel(null);
      });

      persistUpdate((prev) => {
        const isRot = alarm.soundId.startsWith('rotate');
        const nextRot = isRot ? (prev.rotationIndex + 1) % CATHEDRAL_BELLS.length : prev.rotationIndex;

        return {
          ...prev,
          rotationIndex: nextRot,
          customAlarms: prev.customAlarms.map((item) =>
            item.id === alarm.id
              ? {
                  ...item,
                  lastFiredKey: firedKey,
                  enabled: item.repeatDaily ? item.enabled : false,
                }
              : item
          ),
        };
      });
    },
    [persistUpdate, startBellPlayback]
  );

  useEffect(() => {
    return () => {
      stopAudioEngine();
    };
  }, [stopAudioEngine]);

  // 500ms clock tick for accurate interval + custom alarm firing
  useEffect(() => {
    const tick = () => {
      const current = Date.now();
      setNowMs(current);

      const cur = stateRef.current;

      // 1. Check 30-min / 1-hour interval alarm
      if (cur.enabled && cur.targetTimeMs !== null && current >= cur.targetTimeMs) {
        if (lastFiredTargetRef.current !== cur.targetTimeMs) {
          lastFiredTargetRef.current = cur.targetTimeMs;
          triggerIntervalAlarm(cur.targetTimeMs);
          return;
        }
      }

      // 2. Check independent custom alarms
      if (cur.customAlarms.length > 0) {
        const nowDate = new Date(current);
        const nowHHMM = getLocalTime24(nowDate);
        const firedKey = `${getLocalDateKey(nowDate)} ${nowHHMM}`;
        const due = cur.customAlarms.find(
          (a) => a.enabled && a.time24 === nowHHMM && a.lastFiredKey !== firedKey
        );
        if (due) {
          triggerCustomAlarm(due, firedKey);
        }
      }
    };

    const id = window.setInterval(tick, 500);
    window.addEventListener('focus', tick);
    return () => {
      window.clearInterval(id);
      window.removeEventListener('focus', tick);
    };
  }, [triggerCustomAlarm, triggerIntervalAlarm]);

  const setIntervalMinutes = useCallback(
    (interval: AlarmIntervalMinutes) => {
      const current = Date.now();
      setNowMs(current);
      lastFiredTargetRef.current = null;
      persistUpdate((prev) => ({
        ...prev,
        intervalMinutes: interval,
        targetTimeMs: getNextAlignedAlarmMs(current, interval),
      }));
    },
    [persistUpdate]
  );

  const stepTargetTime = useCallback(
    (direction: -1 | 1) => {
      const current = Date.now();
      setNowMs(current);
      lastFiredTargetRef.current = null;
      persistUpdate((prev) => {
        const stepMs = prev.intervalMinutes * 60_000;
        const base = prev.targetTimeMs ?? getNextAlignedAlarmMs(current, prev.intervalMinutes);
        const minAllowed = getNextAlignedAlarmMs(current, prev.intervalMinutes);
        const maxAllowed = minAllowed + 24 * 3600_000;
        const next = base + direction * stepMs;
        const clamped = Math.min(maxAllowed, Math.max(minAllowed, next));
        return {
          ...prev,
          targetTimeMs: clamped,
        };
      });
    },
    [persistUpdate]
  );

  const primeAudioForSelection = useCallback(
    (selection: CathedralBellSelection, rotIdx: number) => {
      const audio = ensureAudioElement();
      if (audio) {
        const bell = resolveSoundOption(selection, rotIdx);
        audio.src = bell.audioUrl;
        audio.load();
      }
    },
    [ensureAudioElement]
  );

  const toggleEnabled = useCallback(() => {
    const current = Date.now();
    setNowMs(current);

    if (ringingUntilMs !== null) {
      stopRinging();
    }

    persistUpdate((prev) => {
      const willEnable = !prev.enabled;
      if (willEnable) {
        primeAudioForSelection(prev.bellSelection, prev.rotationIndex);
      }
      const nextTarget =
        prev.targetTimeMs !== null && prev.targetTimeMs > current + 1000
          ? prev.targetTimeMs
          : getNextAlignedAlarmMs(current, prev.intervalMinutes);
      lastFiredTargetRef.current = null;
      return {
        ...prev,
        enabled: willEnable,
        targetTimeMs: nextTarget,
      };
    });
  }, [persistUpdate, primeAudioForSelection, ringingUntilMs, stopRinging]);

  const toggleRepeat = useCallback(() => {
    persistUpdate((prev) => ({ ...prev, repeat: !prev.repeat }));
  }, [persistUpdate]);

  const setBellSelection = useCallback(
    (selection: CathedralBellSelection) => {
      persistUpdate((prev) => ({ ...prev, bellSelection: selection }));
      if (isPreviewing) {
        const nextBell = resolveSoundOption(selection, stateRef.current.rotationIndex);
        startBellPlayback(nextBell, 15_000, stateRef.current.volume, () => {
          setIsPreviewing(false);
        });
      }
    },
    [isPreviewing, persistUpdate, startBellPlayback]
  );

  const setVolume = useCallback(
    (vol: number) => {
      const clamped = Math.min(1, Math.max(0, vol));
      persistUpdate((prev) => ({ ...prev, volume: clamped }));
    },
    [persistUpdate]
  );

  const togglePreview = useCallback(
    (soundOverride?: CathedralBellSelection) => {
      if (isPreviewing && !soundOverride) {
        stopAudioEngine();
        setIsPreviewing(false);
        return;
      }
      if (ringingUntilMs !== null) {
        stopRinging();
        return;
      }
      const cur = stateRef.current;
      const bell = resolveSoundOption(soundOverride ?? cur.bellSelection, cur.rotationIndex);
      setIsPreviewing(true);
      startBellPlayback(bell, 15_000, cur.volume, () => {
        setIsPreviewing(false);
      });
    },
    [isPreviewing, ringingUntilMs, startBellPlayback, stopAudioEngine, stopRinging]
  );

  const addCustomAlarm = useCallback(
    (input: {
      time24: string;
      label: string;
      soundId: CathedralBellSelection;
      repeatDaily: boolean;
    }) => {
      if (!/^\d{2}:\d{2}$/.test(input.time24)) return;
      primeAudioForSelection(input.soundId, stateRef.current.rotationIndex);
      const newAlarm: CustomAlarmItem = {
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        time24: input.time24,
        label: input.label.trim().slice(0, 40),
        soundId: sanitizeSoundSelection(input.soundId),
        repeatDaily: input.repeatDaily,
        enabled: true,
      };
      persistUpdate((prev) => ({
        ...prev,
        customAlarms: [...prev.customAlarms, newAlarm].sort((a, b) =>
          a.time24.localeCompare(b.time24)
        ),
      }));
    },
    [persistUpdate, primeAudioForSelection]
  );

  const toggleCustomAlarm = useCallback(
    (id: string) => {
      persistUpdate((prev) => ({
        ...prev,
        customAlarms: prev.customAlarms.map((item) => {
          if (item.id !== id) return item;
          const nextEnabled = !item.enabled;
          if (nextEnabled) {
            primeAudioForSelection(item.soundId, prev.rotationIndex);
          }
          return {
            ...item,
            enabled: nextEnabled,
            lastFiredKey: nextEnabled ? undefined : item.lastFiredKey,
          };
        }),
      }));
    },
    [persistUpdate, primeAudioForSelection]
  );

  const deleteCustomAlarm = useCallback(
    (id: string) => {
      persistUpdate((prev) => ({
        ...prev,
        customAlarms: prev.customAlarms.filter((item) => item.id !== id),
      }));
    },
    [persistUpdate]
  );

  const effectiveTargetMs = state.targetTimeMs ?? getNextAlignedAlarmMs(nowMs, state.intervalMinutes);
  const activeBell = resolveSoundOption(state.bellSelection, state.rotationIndex);
  const isRinging = ringingUntilMs !== null && ringingUntilMs > nowMs;
  const ringingRemainingMs = isRinging ? Math.max(0, (ringingUntilMs as number) - nowMs) : 0;
  const countdownMs = Math.max(0, effectiveTargetMs - nowMs);

  const activeCustomAlarms = useMemo(
    () => state.customAlarms.filter((a) => a.enabled),
    [state.customAlarms]
  );

  const nextCustomAlarm = useMemo(() => {
    if (activeCustomAlarms.length === 0) return null;
    let best: { item: CustomAlarmItem; nextMs: number } | null = null;
    for (const item of activeCustomAlarms) {
      const nextMs = getNextOccurrenceMsForTime24(item.time24, nowMs);
      if (!best || nextMs < best.nextMs) {
        best = { item, nextMs };
      }
    }
    if (!best) return null;
    return {
      item: best.item,
      nextMs: best.nextMs,
      formattedTime: formatTime24To12(best.item.time24),
      countdown: formatCountdown(best.nextMs - nowMs),
    };
  }, [activeCustomAlarms, nowMs]);

  return {
    enabled: state.enabled,
    intervalMinutes: state.intervalMinutes,
    targetTimeMs: effectiveTargetMs,
    repeat: state.repeat,
    bellSelection: state.bellSelection,
    activeBell,
    volume: state.volume,
    nowMs,
    formattedNow: formatClockTime(nowMs),
    formattedNextAlarm: formatShortAlarmTime(effectiveTargetMs),
    formattedCountdown: formatCountdown(countdownMs),
    customAlarms: state.customAlarms,
    activeCustomCount: activeCustomAlarms.length,
    nextCustomAlarm,
    hasAnyActiveAlarm: state.enabled || activeCustomAlarms.length > 0,
    isRinging,
    ringingRemainingMs,
    formattedRingingRemaining: formatCountdown(ringingRemainingMs),
    ringingBell,
    ringingLabel,
    isPreviewing,
    setIntervalMinutes,
    stepTargetTime,
    toggleEnabled,
    toggleRepeat,
    setBellSelection,
    setVolume,
    togglePreview,
    stopRinging,
    addCustomAlarm,
    toggleCustomAlarm,
    deleteCustomAlarm,
  };
}

interface SoundSelectOptionsProps {
  includeRotation?: boolean;
}

const SoundSelectOptions: React.FC<SoundSelectOptionsProps> = ({ includeRotation = true }) => (
  <>
    {includeRotation && (
      <optgroup label="Rotation">
        <option value="rotate">Rotate All Sounds</option>
        <option value="rotate-bells">Rotate Cathedral Bells Only</option>
        <option value="rotate-rhodes">Rotate Smooth Rhodes Only</option>
      </optgroup>
    )}
    <optgroup label="Famous Cathedral Bells">
      {BELL_ONLY_OPTIONS.map((bell) => (
        <option key={bell.id} value={bell.id}>
          {bell.name} — {bell.location}
        </option>
      ))}
    </optgroup>
    <optgroup label="Smooth Rhodes Grooves">
      {RHODES_ONLY_OPTIONS.map((loop) => (
        <option key={loop.id} value={loop.id}>
          {loop.name} — {loop.detail}
        </option>
      ))}
    </optgroup>
  </>
);

interface CathedralAlarmClockProps {
  controller: CathedralAlarmController;
}

export const CathedralAlarmClock: React.FC<CathedralAlarmClockProps> = ({ controller }) => {
  const {
    enabled,
    intervalMinutes,
    repeat,
    bellSelection,
    activeBell,
    volume,
    formattedNow,
    formattedNextAlarm,
    formattedCountdown,
    customAlarms,
    activeCustomCount,
    nextCustomAlarm,
    isRinging,
    ringingRemainingMs,
    formattedRingingRemaining,
    ringingBell,
    ringingLabel,
    isPreviewing,
    setIntervalMinutes,
    stepTargetTime,
    toggleEnabled,
    toggleRepeat,
    setBellSelection,
    setVolume,
    togglePreview,
    stopRinging,
    addCustomAlarm,
    toggleCustomAlarm,
    deleteCustomAlarm,
  } = controller;

  const [showCustomDrawer, setShowCustomDrawer] = useState<boolean>(false);
  const [newTime24, setNewTime24] = useState<string>(() => getDefaultCustomTime24(Date.now()));
  const [newLabel, setNewLabel] = useState<string>('');
  const [newSoundId, setNewSoundId] = useState<CathedralBellSelection>('keys-rhodes-smooth-groove');
  const [newRepeatDaily, setNewRepeatDaily] = useState<boolean>(true);

  const ringingPercent = isRinging
    ? Math.min(100, Math.max(0, (ringingRemainingMs / ALARM_RING_DURATION_MS) * 100))
    : 0;

  const handleAddCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTime24) return;
    addCustomAlarm({
      time24: newTime24,
      label: newLabel,
      soundId: newSoundId,
      repeatDaily: newRepeatDaily,
    });
    setNewLabel('');
  };

  return (
    <div
      className="rounded-lg bg-stone-950 border border-white/25 p-3 space-y-2.5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
      aria-label="Cathedral Bell Alarm Clock"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          {isRinging ? (
            <BellRing className="w-3.5 h-3.5 text-[#FFD700] shrink-0" />
          ) : (
            <Bell className="w-3.5 h-3.5 text-[#FFD700] shrink-0" />
          )}
          <span className="font-cinzel text-[10.5px] font-bold tracking-[0.09em] uppercase text-white truncate">
            Cathedral Alarm
          </span>
        </div>
        <span className="text-[10px] text-white/60 tabular-nums whitespace-nowrap shrink-0">
          1 min · 10 sounds
        </span>
      </div>

      {/* Clock Face & Schedule Readout */}
      <div className="rounded-md bg-[#14110f] border border-white/15 px-3 py-2.5 text-center space-y-1.5">
        <div
          className="text-[24px] leading-none font-serif font-semibold tracking-[0.04em] text-white tabular-nums"
          aria-live="off"
        >
          {formattedNow}
        </div>

        {isRinging ? (
          <div className="space-y-1.5 pt-0.5">
            <p className="text-[11px] font-medium text-[#FFD700] truncate">
              {ringingLabel ? `${ringingLabel} · ` : ''}
              {ringingBell?.name ?? activeBell.name} · {formattedRingingRemaining}
            </p>
            <div
              className="h-1 w-full rounded-full bg-white/15 overflow-hidden"
              role="progressbar"
              aria-label="One-minute cathedral bell alarm remaining"
              aria-valuemin={0}
              aria-valuemax={60}
              aria-valuenow={Math.ceil(ringingRemainingMs / 1000)}
            >
              <div
                className="h-full rounded-full bg-[#FFD700] transition-[width] duration-300 ease-out"
                style={{ width: `${ringingPercent}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-[10.5px] text-white/75 tabular-nums">
              <button
                type="button"
                onClick={() => stepTargetTime(-1)}
                className="p-0.5 rounded text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700]"
                title={`Earlier by ${intervalMinutes === 30 ? '30 min' : '1 hour'}`}
                aria-label="Move alarm earlier"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="whitespace-nowrap">
                {enabled ? `Interval ${formattedNextAlarm}` : `Interval ${formattedNextAlarm}`}
              </span>
              <button
                type="button"
                onClick={() => stepTargetTime(1)}
                className="p-0.5 rounded text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700]"
                title={`Later by ${intervalMinutes === 30 ? '30 min' : '1 hour'}`}
                aria-label="Move alarm later"
              >
                <Plus className="w-3 h-3" />
              </button>
              {enabled && (
                <>
                  <span aria-hidden="true" className="text-white/35">·</span>
                  <span className="text-[#FFD700] font-medium whitespace-nowrap">
                    in {formattedCountdown}
                  </span>
                </>
              )}
            </div>

            {nextCustomAlarm && (
              <div className="text-[10px] text-amber-200/85 tabular-nums truncate">
                Custom · {nextCustomAlarm.formattedTime}
                {nextCustomAlarm.item.label ? ` · ${nextCustomAlarm.item.label}` : ''} · in{' '}
                {nextCustomAlarm.countdown}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 30-Minute & 1-Hour Interval Selector + Repeat */}
      <div className="grid grid-cols-[1fr_1fr_auto] gap-1.5">
        <button
          type="button"
          onClick={() => setIntervalMinutes(30)}
          aria-pressed={intervalMinutes === 30}
          className={`px-2 py-1.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700] ${
            intervalMinutes === 30
              ? 'bg-[#FFD700] text-stone-950'
              : 'bg-[#14110f] text-white/75 border border-white/20 hover:text-white hover:border-white/45'
          }`}
        >
          30 Min
        </button>
        <button
          type="button"
          onClick={() => setIntervalMinutes(60)}
          aria-pressed={intervalMinutes === 60}
          className={`px-2 py-1.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700] ${
            intervalMinutes === 60
              ? 'bg-[#FFD700] text-stone-950'
              : 'bg-[#14110f] text-white/75 border border-white/20 hover:text-white hover:border-white/45'
          }`}
        >
          1 Hour
        </button>
        <button
          type="button"
          onClick={toggleRepeat}
          aria-pressed={repeat}
          title={
            repeat
              ? `Repeating every ${intervalMinutes === 30 ? '30 minutes' : 'hour'}`
              : 'Rings once at scheduled time'
          }
          aria-label={repeat ? 'Disable repeating interval' : 'Enable repeating interval'}
          className={`px-2 py-1.5 rounded-md border text-[11px] font-medium transition-colors cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700] ${
            repeat
              ? 'bg-white/15 text-white border-white/55'
              : 'bg-[#14110f] text-white/50 border-white/20 hover:text-white/80'
          }`}
        >
          <Repeat className="w-3 h-3 shrink-0" />
          <span className="sr-only">{repeat ? 'Repeat On' : 'Repeat Off'}</span>
        </button>
      </div>

      {/* Famous Cathedral Bells & Melodious Chimes Picker + Preview */}
      <div className="space-y-1.5">
        <div className="grid grid-cols-[1fr_auto] gap-1.5 items-center">
          <select
            value={bellSelection}
            onChange={(e) => setBellSelection(e.target.value as CathedralBellSelection)}
            aria-label="Select cathedral bell or melodious chime sound"
            className="w-full min-w-0 rounded-md bg-[#14110f] border border-white/20 px-2 py-1.5 text-[11px] text-white focus:outline-none focus:border-[#FFD700] cursor-pointer truncate"
          >
            <SoundSelectOptions />
          </select>

          <button
            type="button"
            onClick={() => togglePreview()}
            className={`px-2 py-1.5 rounded-md border text-[11px] font-medium flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD700] ${
              isPreviewing
                ? 'bg-[#FFD700]/20 text-[#FFD700] border-[#FFD700]/60'
                : 'bg-[#14110f] text-white/85 border-white/20 hover:border-white/45 hover:text-white'
            }`}
            title={isPreviewing ? 'Stop sound preview' : `Preview ${activeBell.name}`}
            aria-label={isPreviewing ? 'Stop sound preview' : 'Preview cathedral bells or chimes'}
          >
            {isPreviewing ? (
              <>
                <Square className="w-3 h-3 fill-current shrink-0" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current shrink-0" />
                <span>Test</span>
              </>
            )}
          </button>
        </div>

        {/* Quiet subtitle & compact Volume slider */}
        <div className="flex items-center justify-between gap-2 text-[10px] text-white/55">
          <span className="truncate">
            {bellSelection.startsWith('rotate')
              ? `Next: ${activeBell.name}`
              : `${activeBell.detail} · ${activeBell.location}`}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setVolume(volume > 0 ? 0 : 0.85)}
              className="text-white/65 hover:text-white transition-colors cursor-pointer"
              aria-label={volume > 0 ? 'Mute alarm audio' : 'Unmute alarm audio'}
            >
              {volume > 0 ? (
                <Volume2 className="w-3 h-3" />
              ) : (
                <VolumeX className="w-3 h-3 text-white/40" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Cathedral alarm volume"
              className="w-14 h-1 accent-[#FFD700] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Primary Action: Stop Ringing / Set Interval Alarm / Turn Off */}
      {isRinging ? (
        <button
          type="button"
          onClick={stopRinging}
          className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFD700] text-stone-950 font-semibold text-xs hover:bg-[#f5cb00] transition-colors cursor-pointer whitespace-nowrap"
        >
          <BellOff className="w-3.5 h-3.5 shrink-0" />
          <span>Stop Alarm ({formattedRingingRemaining})</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={toggleEnabled}
          className={`w-full flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            enabled
              ? 'bg-white/15 text-white border border-white/65 hover:bg-white/25'
              : 'bg-white text-stone-950 border border-white hover:bg-white/90'
          }`}
        >
          {enabled ? (
            <>
              <BellOff className="w-3.5 h-3.5 shrink-0" />
              <span>Turn Off {intervalMinutes === 30 ? '30-Min' : '1-Hour'} Alarm</span>
            </>
          ) : (
            <>
              <Bell className="w-3.5 h-3.5 shrink-0" />
              <span>Set {intervalMinutes === 30 ? '30-Min' : '1-Hour'} Alarm</span>
            </>
          )}
        </button>
      )}

      {/* Independent Custom Alarms Drawer */}
      <div className="pt-2 border-t border-white/15 space-y-2">
        <button
          type="button"
          onClick={() => setShowCustomDrawer((open) => !open)}
          aria-expanded={showCustomDrawer}
          className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md bg-[#14110f] border border-white/15 hover:border-white/40 text-left transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-1.5 text-[10.5px] font-cinzel font-semibold tracking-[0.06em] uppercase text-white/90">
            <Clock className="w-3.5 h-3.5 text-[#FFD700] shrink-0" />
            <span>Custom Alarms</span>
          </span>
          <span className="flex items-center gap-1.5 text-[10px] text-white/65 tabular-nums">
            <span>
              {activeCustomCount > 0
                ? `${activeCustomCount} active`
                : customAlarms.length > 0
                  ? `${customAlarms.length} saved`
                  : 'Add time'}
            </span>
            {showCustomDrawer ? (
              <ChevronUp className="w-3.5 h-3.5 text-white/70 shrink-0" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-white/70 shrink-0" />
            )}
          </span>
        </button>

        {showCustomDrawer && (
          <div className="space-y-2 pt-0.5" aria-label="Custom alarm scheduler">
            {/* Add New Custom Alarm Form */}
            <form onSubmit={handleAddCustomSubmit} className="rounded-md bg-[#14110f] border border-white/15 p-2 space-y-2">
              <div className="grid grid-cols-[auto_1fr] gap-1.5 items-center">
                <input
                  type="time"
                  value={newTime24}
                  onChange={(e) => setNewTime24(e.target.value)}
                  required
                  aria-label="Custom alarm time"
                  className="rounded-md bg-stone-950 border border-white/25 px-2 py-1 text-[11px] text-white tabular-nums focus:outline-none focus:border-[#FFD700] [color-scheme:dark]"
                />
                <input
                  type="text"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  placeholder="Label (e.g. Angelus, Mercy)"
                  maxLength={40}
                  aria-label="Custom alarm label"
                  className="w-full min-w-0 rounded-md bg-stone-950 border border-white/20 px-2 py-1 text-[11px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#FFD700]"
                />
              </div>

              <select
                value={newSoundId}
                onChange={(e) => setNewSoundId(e.target.value as CathedralBellSelection)}
                aria-label="Custom alarm bell or chime sound"
                className="w-full rounded-md bg-stone-950 border border-white/20 px-2 py-1 text-[11px] text-white focus:outline-none focus:border-[#FFD700] cursor-pointer truncate"
              >
                <SoundSelectOptions />
              </select>

              <div className="grid grid-cols-[auto_1fr] gap-1.5 items-center">
                <button
                  type="button"
                  onClick={() => setNewRepeatDaily((r) => !r)}
                  aria-pressed={newRepeatDaily}
                  className={`px-2 py-1 rounded-md border text-[10.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    newRepeatDaily
                      ? 'bg-white/15 text-white border-white/50'
                      : 'bg-stone-950 text-white/55 border-white/20 hover:text-white/85'
                  }`}
                >
                  {newRepeatDaily ? 'Daily' : 'Once'}
                </button>
                <button
                  type="submit"
                  className="px-2.5 py-1 rounded-md bg-[#FFD700] text-stone-950 text-[11px] font-semibold hover:bg-[#f5cb00] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Add Custom Alarm
                </button>
              </div>
            </form>

            {/* Saved Custom Alarms List */}
            {customAlarms.length === 0 ? (
              <p className="text-[10.5px] text-white/50 text-center py-1">
                No custom alarms yet. Add any prayer or daily time above.
              </p>
            ) : (
              <div className="max-h-44 overflow-y-auto pr-0.5 space-y-1.5">
                {customAlarms.map((alarm) => (
                  <div
                    key={alarm.id}
                    className={`flex items-center justify-between gap-2 px-2 py-1.5 rounded-md border text-[10.5px] ${
                      alarm.enabled
                        ? 'bg-[#14110f] border-white/25 text-white'
                        : 'bg-[#14110f]/55 border-white/10 text-white/45'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-serif font-semibold text-[12px] tabular-nums whitespace-nowrap">
                          {formatTime24To12(alarm.time24)}
                        </span>
                        {alarm.label && (
                          <span className="text-[10.5px] text-amber-200/90 truncate">
                            · {alarm.label}
                          </span>
                        )}
                      </div>
                      <div className="text-[9.5px] text-white/55 truncate">
                        {getSoundLabel(alarm.soundId)} · {alarm.repeatDaily ? 'Daily' : 'Once'}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleCustomAlarm(alarm.id)}
                        aria-pressed={alarm.enabled}
                        className={`px-1.5 py-0.5 rounded text-[10px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          alarm.enabled
                            ? 'bg-white text-stone-950 hover:bg-white/90'
                            : 'bg-white/10 text-white/65 hover:text-white'
                        }`}
                      >
                        {alarm.enabled ? 'On' : 'Off'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCustomAlarm(alarm.id)}
                        aria-label={`Delete custom alarm at ${formatTime24To12(alarm.time24)}`}
                        title="Delete alarm"
                        className="p-1 rounded text-white/45 hover:text-red-300 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

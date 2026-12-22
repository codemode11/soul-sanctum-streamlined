import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudRain,
  CloudLightning,
  RefreshCw,
  MapPin,
  Settings,
  Activity,
  ExternalLink,
} from 'lucide-react';
import {
  getLiturgicalDayInfo,
  getLiturgicalMonth,
  LITURGICAL_COLORS_INFO,
} from '../data/liturgicalCalendar';
import { getSaintForDate } from '../data/saints';
import { LiturgicalColor, LiturgicalDayInfo } from '../types';

interface LiturgicalCalendarPickerProps {
  selectedDateStr: string; // YYYY-MM-DD
  onSelectDate: (dateStr: string) => void;
  isOpen: boolean;
  onClose: () => void;
  align?: 'left' | 'right';
}

const ROSARY_MYSTERY_BY_WEEKDAY: Record<number, string> = {
  0: 'The Glorious Mysteries',
  1: 'The Joyful Mysteries',
  2: 'The Sorrowful Mysteries',
  3: 'The Glorious Mysteries',
  4: 'The Luminous Mysteries',
  5: 'The Sorrowful Mysteries',
  6: 'The Joyful Mysteries',
};

interface CalendarWeatherCity {
  id: string;
  name: string;
  lat: number;
  lon: number;
}

const CALENDAR_WEATHER_CITIES: CalendarWeatherCity[] = [
  { id: 'cebu', name: 'Cebu City', lat: 10.3157, lon: 123.8854 },
  { id: 'vatican', name: 'Vatican City', lat: 41.9029, lon: 12.4534 },
  { id: 'manila', name: 'Manila', lat: 14.5995, lon: 120.9842 },
  { id: 'jerusalem', name: 'Jerusalem', lat: 31.7683, lon: 35.2137 },
  { id: 'fatima', name: 'Fátima', lat: 39.6172, lon: -8.6521 },
  { id: 'lourdes', name: 'Lourdes', lat: 43.0915, lon: -0.0457 },
];

const WEATHER_CITY_STORAGE_KEY = 'sanctum_calendar_weather_city_v1';
const WEATHER_UNIT_STORAGE_KEY = 'sanctum_calendar_weather_unit_v1';

interface CalendarWeatherState {
  tempC: number | null;
  highC: number | null;
  lowC: number | null;
  humidity: number | null;
  windKmh: number | null;
  weatherCode: number;
  loading: boolean;
  error: boolean;
}

const EARTHQUAKE_SCOPE_STORAGE_KEY = 'sanctum_calendar_quake_scope_v1';

interface CalendarEarthquakeEvent {
  id: string;
  mag: number | null;
  place: string;
  time: number; // epoch ms
  depthKm: number | null;
  url: string;
}

interface CalendarEarthquakeState {
  todayLatest: CalendarEarthquakeEvent | null;
  todayCount: number;
  lastEvent: CalendarEarthquakeEvent | null;
  loading: boolean;
  error: boolean;
}

function formatEarthquakeTimestamp(epochMs: number): string {
  return new Date(epochMs).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function formatEarthquakeMag(mag: number | null): string {
  if (mag === null || Number.isNaN(mag)) return 'M—';
  return `M${mag.toFixed(1)}`;
}

function getWeatherConditionLabel(code: number): string {
  if (code === 0) return 'Clear Sky';
  if (code <= 3) return 'Partly Cloudy';
  if (code <= 48) return 'Misty';
  if (code <= 67) return 'Rain Showers';
  if (code <= 82) return 'Showers';
  return 'Thunderstorm';
}

function renderWeatherIcon(code: number) {
  const iconClass = 'w-4 h-4 text-[#6B3E1E] shrink-0';
  if (code === 0) return <Sun className={iconClass} />;
  if (code <= 2) return <CloudSun className={iconClass} />;
  if (code === 3) return <Cloud className={iconClass} />;
  if (code <= 48) return <CloudFog className={iconClass} />;
  if (code <= 82) return <CloudRain className={iconClass} />;
  return <CloudLightning className={iconClass} />;
}

function getColorBarClass(color: LiturgicalColor): string {
  switch (color) {
    case 'green':
      return 'bg-emerald-700';
    case 'white':
      return 'bg-amber-500';
    case 'violet':
      return 'bg-purple-700';
    case 'rose':
      return 'bg-rose-500';
    case 'black':
      return 'bg-stone-700';
    case 'red':
    default:
      return 'bg-red-700';
  }
}

const LITURGICAL_BAR_ITEMS: Array<{
  color: LiturgicalColor;
  label: string;
  meaning: string;
}> = [
  { color: 'green', label: 'Ordinary', meaning: 'Ordinary Time' },
  { color: 'white', label: 'Feast', meaning: 'Solemnities & Feasts' },
  { color: 'violet', label: 'Advent / Lent', meaning: 'Penance & Preparation' },
  { color: 'red', label: 'Martyr/Holy Spirit', meaning: 'Martyrs, Passion & Pentecost' },
  { color: 'rose', label: 'Gaudete / Laetare', meaning: 'Sundays of Joy' },
];

function normalizeAllCapsTitle(raw: string): string {
  const letters = raw.replace(/[^A-Za-z]/g, '');
  if (!letters || letters !== letters.toUpperCase()) return raw;
  const minorWords = new Set(['of', 'the', 'and', 'in', 'to', 'for', 'a', 'an', 'on', 'at', 'by', 'or']);
  return raw
    .toLowerCase()
    .replace(/\b([a-z']+)/g, (word, _match, offset) => {
      if (offset > 0 && minorWords.has(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    });
}

function stripLiturgicalPrefix(label: string): string {
  return label
    .replace(/^(optional\s+memorial|memorial|commemoration|solemnity|feast)\s+of\s+/i, '')
    .trim();
}

const GENERIC_DAY_PATTERN =
  /^(monday|tuesday|wednesday|thursday|friday|saturday|sunday|late advent weekday|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|twenty-|thirtieth|thirty-)/i;

function getSelectedCommemoration(
  dayInfo: LiturgicalDayInfo,
  month: number,
  day: number
): string {
  const rawTitle = (dayInfo.title || '').trim();
  const lower = rawTitle.toLowerCase();

  // 1. Named moveable religious events & major solemnities
  if (lower.includes('ash wednesday')) return 'Ash Wednesday';
  if (lower.includes('palm sunday')) return 'Palm Sunday of the Passion of the Lord';
  if (lower.includes('holy thursday')) return "Holy Thursday — Evening Mass of the Lord's Supper";
  if (lower.includes('good friday') || lower.includes('passion of the lord')) {
    return 'Good Friday (Passion of the Lord)';
  }
  if (lower.includes('holy saturday') || lower.includes('easter vigil')) {
    return 'Holy Saturday — The Easter Vigil';
  }
  if (lower.includes('easter sunday')) return 'Easter Sunday of the Resurrection of the Lord';
  if (lower.includes('divine mercy')) return 'Divine Mercy Sunday';
  if (lower.includes('ascension of the lord')) return 'The Ascension of the Lord';
  if (lower.includes('pentecost sunday')) return 'Pentecost Sunday';
  if (lower.includes('mother of the church')) return 'Blessed Virgin Mary, Mother of the Church';
  if (lower.includes('most holy trinity')) return 'The Most Holy Trinity';
  if (lower.includes('corpus christi')) return 'Corpus Christi (Most Holy Body and Blood of Christ)';
  if (lower.includes('most sacred heart of jesus')) return 'The Most Sacred Heart of Jesus';
  if (lower.includes('immaculate heart')) return 'The Immaculate Heart of the Blessed Virgin Mary';
  if (lower.includes('king of the universe')) return 'Our Lord Jesus Christ, King of the Universe';
  if (lower.includes('holy family')) return 'The Holy Family of Jesus, Mary, and Joseph';
  if (lower.includes('baptism of the lord')) return 'The Baptism of the Lord';
  if (lower.includes('nativity of the lord')) return 'The Nativity of the Lord (Christmas)';
  if (lower.includes('epiphany of the lord')) return 'The Epiphany of the Lord';
  if (lower.includes('mary, the holy mother of god')) return 'Mary, the Holy Mother of God';

  // 2. Fixed Solemnities & Feasts (excluding generic octave weekdays)
  const isGenericOctaveOrWeekday =
    /within the octave of|of the .* week|late advent weekday|of christmas time|of holy week/i.test(
      rawTitle
    );

  if (
    (dayInfo.rank === 'Solemnity' || dayInfo.rank === 'Feast') &&
    !isGenericOctaveOrWeekday &&
    !GENERIC_DAY_PATTERN.test(rawTitle)
  ) {
    const cleaned = stripLiturgicalPrefix(normalizeAllCapsTitle(rawTitle));
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }

  // 3. Weekday or Sunday combined with a commemorated saint/feast via " / "
  if (rawTitle.includes(' / ')) {
    const afterSlash = rawTitle.split(' / ').slice(1).join(' / ').trim();
    const cleaned = stripLiturgicalPrefix(normalizeAllCapsTitle(afterSlash));
    if (cleaned) return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }

  // 4. Transferred or parenthetical commemoration on Sundays
  const parenMatch = rawTitle.match(/\((?:Transferred|Commemoration):\s*([^)]+)\)/i);
  if (parenMatch && parenMatch[1]) {
    const cleaned = stripLiturgicalPrefix(normalizeAllCapsTitle(parenMatch[1].trim()));
    if (cleaned) return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }

  // 5. Saint name from liturgical day entry or daily Saints calendar
  if (dayInfo.saintName && dayInfo.saintName.trim()) {
    return dayInfo.saintName.trim();
  }

  const dailySaint = getSaintForDate(month, day);
  if (dailySaint?.name) {
    return dailySaint.name;
  }

  return stripLiturgicalPrefix(normalizeAllCapsTitle(rawTitle));
}

export const LiturgicalCalendarPicker: React.FC<LiturgicalCalendarPickerProps> = ({
  selectedDateStr,
  onSelectDate,
  isOpen,
  onClose,
  align = 'right',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const settingsMenuRef = useRef<HTMLDivElement>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const [selectedYear, selectedMonth, selectedDay] = selectedDateStr
    .split('-')
    .map(Number);
  const [viewYear, setViewYear] = useState<number>(selectedYear || 2026);
  const [viewMonth, setViewMonth] = useState<number>(
    selectedMonth ? selectedMonth - 1 : 0
  ); // 0-indexed

  useEffect(() => {
    if (!isOpen) setIsSettingsOpen(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isSettingsOpen) return;
    const handleOutsideSettings = (e: MouseEvent) => {
      if (
        settingsMenuRef.current &&
        !settingsMenuRef.current.contains(e.target as Node)
      ) {
        setIsSettingsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideSettings);
    return () => {
      document.removeEventListener('mousedown', handleOutsideSettings);
    };
  }, [isSettingsOpen]);

  const [weatherCityId, setWeatherCityId] = useState<string>(() => {
    try {
      return localStorage.getItem(WEATHER_CITY_STORAGE_KEY) || 'cebu';
    } catch {
      return 'cebu';
    }
  });
  const [customCoords, setCustomCoords] = useState<{
    name: string;
    lat: number;
    lon: number;
  } | null>(null);
  const [useFahrenheit, setUseFahrenheit] = useState<boolean>(() => {
    try {
      return localStorage.getItem(WEATHER_UNIT_STORAGE_KEY) === 'F';
    } catch {
      return false;
    }
  });
  const [weather, setWeather] = useState<CalendarWeatherState>({
    tempC: null,
    highC: null,
    lowC: null,
    humidity: null,
    windKmh: null,
    weatherCode: 1,
    loading: false,
    error: false,
  });

  const activeWeatherTarget =
    weatherCityId === 'local' && customCoords
      ? customCoords
      : CALENDAR_WEATHER_CITIES.find((c) => c.id === weatherCityId) ||
        CALENDAR_WEATHER_CITIES[0];

  const fetchWeather = useCallback(async (lat: number, lon: number) => {
    setWeather((prev) => ({ ...prev, loading: true, error: false }));
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Weather fetch failed');
      const data = await res.json();
      setWeather({
        tempC:
          typeof data.current?.temperature_2m === 'number'
            ? Math.round(data.current.temperature_2m)
            : null,
        highC:
          typeof data.daily?.temperature_2m_max?.[0] === 'number'
            ? Math.round(data.daily.temperature_2m_max[0])
            : null,
        lowC:
          typeof data.daily?.temperature_2m_min?.[0] === 'number'
            ? Math.round(data.daily.temperature_2m_min[0])
            : null,
        humidity:
          typeof data.current?.relative_humidity_2m === 'number'
            ? Math.round(data.current.relative_humidity_2m)
            : null,
        windKmh:
          typeof data.current?.wind_speed_10m === 'number'
            ? Math.round(data.current.wind_speed_10m)
            : null,
        weatherCode: data.current?.weather_code ?? 1,
        loading: false,
        error: false,
      });
    } catch {
      setWeather((prev) => ({ ...prev, loading: false, error: true }));
    }
  }, []);

  const [quakeScope, setQuakeScope] = useState<'nearby' | 'global'>(() => {
    try {
      return localStorage.getItem(EARTHQUAKE_SCOPE_STORAGE_KEY) === 'global'
        ? 'global'
        : 'nearby';
    } catch {
      return 'nearby';
    }
  });
  const [quakeState, setQuakeState] = useState<CalendarEarthquakeState>({
    todayLatest: null,
    todayCount: 0,
    lastEvent: null,
    loading: false,
    error: false,
  });

  const fetchEarthquakes = useCallback(
    async (lat: number, lon: number, scope: 'nearby' | 'global') => {
      setQuakeState((prev) => ({ ...prev, loading: true, error: false }));
      try {
        const now = new Date();
        const localTodayStartMs = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          0,
          0,
          0,
          0
        ).getTime();

        const lookbackDays = scope === 'global' ? 7 : 365;
        const startIso = new Date(
          Date.now() - lookbackDays * 86400000
        ).toISOString();

        const params = new URLSearchParams({
          format: 'geojson',
          starttime: startIso,
          orderby: 'time',
          limit: '25',
        });
        if (scope === 'nearby') {
          params.set('latitude', String(lat));
          params.set('longitude', String(lon));
          params.set('maxradiuskm', '500');
        } else {
          params.set('minmagnitude', '4.0');
        }

        const res = await fetch(
          `https://earthquake.usgs.gov/fdsnws/event/1/query?${params.toString()}`
        );
        if (!res.ok) throw new Error('Earthquake fetch failed');
        const data = await res.json();
        const rawFeatures = Array.isArray(data?.features) ? data.features : [];

        const events: CalendarEarthquakeEvent[] = rawFeatures
          .map((f: any) => {
            const props = f?.properties || {};
            const coords = Array.isArray(f?.geometry?.coordinates)
              ? f.geometry.coordinates
              : [];
            return {
              id: String(f?.id || props.code || Math.random()),
              mag: typeof props.mag === 'number' ? props.mag : null,
              place:
                typeof props.place === 'string' && props.place.trim()
                  ? props.place.trim()
                  : 'Unspecified region',
              time: typeof props.time === 'number' ? props.time : 0,
              depthKm:
                typeof coords[2] === 'number' ? Math.round(coords[2]) : null,
              url:
                typeof props.url === 'string'
                  ? props.url
                  : 'https://earthquake.usgs.gov/earthquakes/map/',
            };
          })
          .filter((ev: CalendarEarthquakeEvent) => ev.time > 0)
          .sort(
            (a: CalendarEarthquakeEvent, b: CalendarEarthquakeEvent) =>
              b.time - a.time
          );

        const todayEvents = events.filter((ev) => ev.time >= localTodayStartMs);
        const todayLatest = todayEvents[0] || null;
        const lastEvent = todayLatest ? events[1] || null : events[0] || null;

        setQuakeState({
          todayLatest,
          todayCount: todayEvents.length,
          lastEvent,
          loading: false,
          error: false,
        });
      } catch {
        setQuakeState((prev) => ({ ...prev, loading: false, error: true }));
      }
    },
    []
  );

  const handleToggleQuakeScope = () => {
    setQuakeScope((prev) => {
      const next = prev === 'nearby' ? 'global' : 'nearby';
      try {
        localStorage.setItem(EARTHQUAKE_SCOPE_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    if (!isOpen) return;
    fetchWeather(activeWeatherTarget.lat, activeWeatherTarget.lon);
    fetchEarthquakes(
      activeWeatherTarget.lat,
      activeWeatherTarget.lon,
      quakeScope
    );
  }, [
    isOpen,
    activeWeatherTarget.lat,
    activeWeatherTarget.lon,
    quakeScope,
    fetchWeather,
    fetchEarthquakes,
  ]);

  const handleSelectWeatherCity = (nextId: string) => {
    setWeatherCityId(nextId);
    if (nextId !== 'local') {
      try {
        localStorage.setItem(WEATHER_CITY_STORAGE_KEY, nextId);
      } catch {
        // Ignore storage errors
      }
    }
  };

  const handleToggleUnit = () => {
    setUseFahrenheit((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(WEATHER_UNIT_STORAGE_KEY, next ? 'F' : 'C');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleLocateWeather = () => {
    if (!navigator.geolocation) return;
    setWeather((prev) => ({ ...prev, loading: true, error: false }));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(4));
        const lon = Number(pos.coords.longitude.toFixed(4));
        setCustomCoords({ name: 'Local Weather', lat, lon });
        setWeatherCityId('local');
      },
      () => {
        setWeather((prev) => ({ ...prev, loading: false }));
      },
      { timeout: 8000 }
    );
  };

  const formatTemp = (c: number | null) => {
    if (c === null) return '—';
    return useFahrenheit ? `${Math.round((c * 9) / 5 + 32)}°F` : `${c}°C`;
  };

  useEffect(() => {
    if (!isOpen) return;

    const clearHeroRightVars = () => {
      document.documentElement.style.removeProperty('--sanctum-hero-right-w');
      document.documentElement.style.removeProperty('--sanctum-hero-right-h');
      document.documentElement.style.removeProperty('--sanctum-hero-right-top');
      document.documentElement.style.removeProperty('--sanctum-hero-right-right');
    };

    const syncHeroRightBounds = () => {
      const container = containerRef.current;
      // Only let the visible popover instance measure & set desktop overlay bounds
      if (!container || container.offsetParent === null) return;

      if (window.innerWidth < 1024) {
        clearHeroRightVars();
        return;
      }

      const heroRightNav = document.querySelector<HTMLElement>(
        'nav[aria-label="Other Articles"]'
      );
      if (!heroRightNav) {
        clearHeroRightVars();
        return;
      }

      const navRect = heroRightNav.getBoundingClientRect();
      const articles = heroRightNav.querySelectorAll<HTMLElement>(
        ':scope > button, :scope > article'
      );

      if (navRect.width >= 240) {
        document.documentElement.style.setProperty(
          '--sanctum-hero-right-w',
          `${navRect.width.toFixed(2)}px`
        );
      } else {
        document.documentElement.style.removeProperty('--sanctum-hero-right-w');
      }

      if (articles.length >= 2) {
        const firstRect = articles[0].getBoundingClientRect();
        const secondRect = articles[1].getBoundingClientRect();
        const parentEl = container.offsetParent as HTMLElement;
        const parentRect = parentEl.getBoundingClientRect();
        const twoArticleHeight = secondRect.bottom - firstRect.top;

        if (twoArticleHeight >= 300) {
          document.documentElement.style.setProperty(
            '--sanctum-hero-right-h',
            `${twoArticleHeight.toFixed(2)}px`
          );
          document.documentElement.style.setProperty(
            '--sanctum-hero-right-top',
            `${(firstRect.top - parentRect.top).toFixed(2)}px`
          );
          document.documentElement.style.setProperty(
            '--sanctum-hero-right-right',
            `${(parentRect.right - navRect.right).toFixed(2)}px`
          );
          return;
        }
      }

      document.documentElement.style.removeProperty('--sanctum-hero-right-h');
      document.documentElement.style.removeProperty('--sanctum-hero-right-top');
      document.documentElement.style.removeProperty('--sanctum-hero-right-right');
    };

    syncHeroRightBounds();
    const rafId = window.requestAnimationFrame(syncHeroRightBounds);
    window.addEventListener('resize', syncHeroRightBounds);

    const heroRightNav = document.querySelector<HTMLElement>(
      'nav[aria-label="Other Articles"]'
    );
    const resizeObserver =
      heroRightNav && typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(syncHeroRightBounds)
        : null;
    if (resizeObserver && heroRightNav) {
      resizeObserver.observe(heroRightNav);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncHeroRightBounds);
      resizeObserver?.disconnect();
      clearHeroRightVars();
    };
  }, [isOpen]);

  useEffect(() => {
    if (selectedDateStr) {
      const [y, m] = selectedDateStr.split('-').map(Number);
      if (y && m) {
        setViewYear(y);
        setViewMonth(m - 1);
      }
    }
  }, [selectedDateStr]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const container = containerRef.current;
      // Ignore hidden responsive instances (e.g. md:hidden vs hidden md:flex)
      if (!container || container.offsetParent === null) return;
      const target = e.target;
      if (
        target instanceof Element &&
        (target.closest('[data-liturgical-calendar-popover="true"]') ||
          target.closest('[data-liturgical-calendar-trigger="true"]'))
      ) {
        return;
      }
      if (!container.contains(target as Node)) {
        onClose();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const liturgicalDays = getLiturgicalMonth(viewYear, viewMonth);
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((prev) => prev - 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((prev) => prev + 1);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  const now = new Date();
  const todayDateStr = `${now.getFullYear()}-${String(
    now.getMonth() + 1
  ).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  const monthName = new Date(viewYear, viewMonth, 1).toLocaleDateString(
    'en-US',
    {
      month: 'long',
      year: 'numeric',
    }
  );

  const selectedDayInfo =
    selectedYear && selectedMonth && selectedDay
      ? getLiturgicalDayInfo(selectedYear, selectedMonth - 1, selectedDay)
      : liturgicalDays.find((d) => d.date === selectedDateStr);

  const selectedWeekday =
    selectedYear && selectedMonth && selectedDay
      ? new Date(selectedYear, selectedMonth - 1, selectedDay).getDay()
      : now.getDay();
  const rosaryMysteryName =
    ROSARY_MYSTERY_BY_WEEKDAY[selectedWeekday] || 'The Glorious Mysteries';

  return (
    <div
      ref={containerRef}
      data-liturgical-calendar-popover="true"
      onMouseDown={(e) => {
        e.stopPropagation();
        if (
          isSettingsOpen &&
          settingsMenuRef.current &&
          !settingsMenuRef.current.contains(e.target as Node)
        ) {
          setIsSettingsOpen(false);
        }
      }}
      className={`absolute top-full mt-2 lg:mt-0 lg:top-[var(--sanctum-hero-right-top,calc(100%+0.5rem))] z-50 ${
        align === 'left'
          ? 'left-0 right-auto'
          : 'right-0 lg:right-[var(--sanctum-hero-right-right,0px)] left-auto'
      } w-[320px] sm:w-[346px] lg:w-[var(--sanctum-hero-right-w,max(270px,calc((min(100vw,1420px)-84px)/3.75)))] xl:w-[var(--sanctum-hero-right-w,max(295px,calc((min(100vw,1420px)-88px)/3.85)))] lg:h-[var(--sanctum-hero-right-h,auto)] max-w-[calc(100vw-1.5rem)] max-h-[calc(100dvh-96px)] overflow-y-auto flex flex-col rounded-xl bg-white border border-stone-300 p-3.5 sm:p-4 shadow-[0_20px_48px_rgba(28,18,12,0.22)] text-stone-900 text-left animate-fadeIn`}
    >
      {/* Header: Month & Navigation */}
      <div className="shrink-0 flex items-center justify-between border-b border-stone-200 pb-2">
        <div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 leading-tight">
            {monthName}
          </h3>
        </div>
        <div className="flex items-center gap-1">
          <div ref={settingsMenuRef} className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsSettingsOpen((prev) => !prev);
              }}
              aria-label="Calendar Settings"
              aria-expanded={isSettingsOpen}
              title="Calendar Settings"
              className={`p-1.5 rounded-lg border cursor-pointer transition-colors ${
                isSettingsOpen
                  ? 'border-[#4A2A17] bg-[#F4EFE6] text-[#4A2A17]'
                  : 'border-stone-300 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Settings className="w-4 h-4" />
            </button>

            {isSettingsOpen && (
              <div
                onMouseDown={(e) => e.stopPropagation()}
                className="absolute right-0 top-full mt-1.5 z-50 w-56 rounded-xl bg-white border border-stone-200 p-3 shadow-[0_14px_32px_rgba(28,18,12,0.18)] font-sans animate-fadeIn"
                aria-label="Liturgical colors"
              >
                <div className="space-y-2">
                  {LITURGICAL_BAR_ITEMS.map((item) => (
                    <div
                      key={item.color}
                      title={LITURGICAL_COLORS_INFO[item.color].meaning}
                      className="flex items-center gap-2.5"
                    >
                      <span
                        className={`w-4 h-1 rounded-full shrink-0 ${getColorBarClass(
                          item.color
                        )}`}
                      />
                      <div className="min-w-0 leading-tight">
                        <div className="text-xs font-semibold text-stone-800">
                          {item.label}
                        </div>
                        <div className="text-[10px] text-stone-500">
                          {item.meaning}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={handlePrevMonth}
            className="p-1.5 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-100 cursor-pointer transition-colors"
            aria-label="Previous Month"
            title="Previous Month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className="p-1.5 rounded-lg border border-stone-300 text-stone-700 hover:bg-stone-100 cursor-pointer transition-colors"
            aria-label="Next Month"
            title="Next Month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Days of Week Header */}
      <div className="shrink-0 grid grid-cols-7 gap-1 text-center text-xs font-medium text-stone-500 pt-1.5 pb-1 font-sans">
        <span>Su</span>
        <span>Mo</span>
        <span>Tu</span>
        <span>We</span>
        <span>Th</span>
        <span>Fr</span>
        <span>Sa</span>
      </div>

      {/* Days Matrix */}
      <div className="grid grid-cols-7 gap-1 lg:flex-1 lg:min-h-0 lg:auto-rows-fr font-sans tabular-nums text-xs">
        {Array.from({ length: firstDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} className="h-8 lg:h-full lg:min-h-[24px]" />
        ))}

        {Array.from({ length: daysInMonth }).map((_, index) => {
          const dayNum = index + 1;
          const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(
            2,
            '0'
          )}-${String(dayNum).padStart(2, '0')}`;
          const isSelected = dateStr === selectedDateStr;
          const isToday = dateStr === todayDateStr;
          const dayData = liturgicalDays[index];
          const dayColor: LiturgicalColor = dayData?.color || 'green';
          const colorMeta = LITURGICAL_COLORS_INFO[dayColor];

          return (
            <button
              key={dateStr}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectDate(dateStr);
              }}
              className={`h-8 lg:h-full lg:min-h-[24px] flex flex-col items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#4A2A17] text-white border-[#4A2A17] font-semibold'
                  : isToday
                    ? 'bg-[#F4EFE6] text-[#9A3412] border-[#9A3412] font-semibold'
                    : 'bg-[#FBF9F5] text-stone-800 border-stone-200 hover:bg-stone-200/70'
              }`}
              title={
                dayData
                  ? `${dateStr}: ${dayData.title} (${colorMeta.name})`
                  : dateStr
              }
            >
              <span className="leading-none">{dayNum}</span>
              <span
                className={`w-3 h-0.5 mt-1 rounded-full ${getColorBarClass(
                  dayColor
                )}`}
              />
            </button>
          );
        })}
      </div>

      {/* Selected Day & Holy Rosary Summary */}
      {selectedDayInfo && (
        <div className="shrink-0 mt-2 pt-2 border-t border-stone-200 text-xs text-stone-600 space-y-0.5 font-sans">
          <div>
            <strong className="text-stone-900">Date Selected:</strong>{' '}
            {getSelectedCommemoration(
              selectedDayInfo,
              selectedMonth || viewMonth + 1,
              selectedDay || 1
            )}
          </div>
          <div>
            <strong className="text-stone-900">Holy Rosary:</strong>{' '}
            {rosaryMysteryName}
          </div>
        </div>
      )}

      {/* Weather Summary */}
      <div className="shrink-0 mt-2 pt-2 border-t border-stone-200 font-sans">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            {renderWeatherIcon(weather.weatherCode)}
            <select
              aria-label="Select weather city"
              value={weatherCityId}
              onChange={(e) => handleSelectWeatherCity(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="bg-transparent text-xs font-semibold text-stone-900 focus:outline-none cursor-pointer truncate max-w-[125px]"
            >
              {customCoords && (
                <option value="local">{customCoords.name}</option>
              )}
              {CALENDAR_WEATHER_CITIES.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <span className="text-sm font-bold tabular-nums text-stone-900 mr-0.5">
              {weather.loading && weather.tempC === null
                ? '…'
                : formatTemp(weather.tempC)}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleToggleUnit();
              }}
              className="px-1.5 py-0.5 rounded border border-stone-200 bg-[#FBF9F5] text-[10px] font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer transition-colors"
              title="Switch °C / °F"
            >
              {useFahrenheit ? '°F' : '°C'}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleLocateWeather();
              }}
              className="p-1 rounded border border-stone-200 bg-[#FBF9F5] text-stone-600 hover:bg-stone-100 hover:text-stone-900 cursor-pointer transition-colors"
              aria-label="Use my location"
              title="Use my location"
            >
              <MapPin className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                fetchWeather(activeWeatherTarget.lat, activeWeatherTarget.lon);
              }}
              className="p-1 rounded border border-stone-200 bg-[#FBF9F5] text-stone-600 hover:bg-stone-100 hover:text-stone-900 cursor-pointer transition-colors"
              aria-label="Refresh weather"
              title="Refresh weather"
            >
              <RefreshCw
                className={`w-3 h-3 ${weather.loading ? 'animate-spin' : ''}`}
              />
            </button>
          </div>
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-stone-600 tabular-nums">
          <span className="truncate">
            {weather.error
              ? 'Weather unavailable'
              : getWeatherConditionLabel(weather.weatherCode)}
          </span>
          <span className="shrink-0 text-stone-500">
            {weather.highC !== null && weather.lowC !== null
              ? `H:${formatTemp(weather.highC)} L:${formatTemp(weather.lowC)}`
              : ''}
            {weather.humidity !== null ? ` · ${weather.humidity}%` : ''}
          </span>
        </div>
      </div>

      {/* Earthquake Today & Last Earthquake */}
      <div className="shrink-0 mt-2 pt-2 border-t border-stone-200 font-sans">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <Activity className="w-4 h-4 text-[#9A3412] shrink-0" />
            <span className="text-xs font-semibold text-stone-900 truncate">
              Earthquakes
            </span>
            <span className="text-[10.5px] text-stone-500 truncate">
              {quakeScope === 'nearby'
                ? `· ${activeWeatherTarget.name} (500 km)`
                : '· Global (M4.0+)'}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleToggleQuakeScope();
              }}
              className="px-1.5 py-0.5 rounded border border-stone-200 bg-[#FBF9F5] text-[10px] font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer transition-colors"
              title="Switch between Nearby (500 km) and Global (M4.0+)"
            >
              {quakeScope === 'nearby' ? 'Nearby' : 'Global'}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                fetchEarthquakes(
                  activeWeatherTarget.lat,
                  activeWeatherTarget.lon,
                  quakeScope
                );
              }}
              className="p-1 rounded border border-stone-200 bg-[#FBF9F5] text-stone-600 hover:bg-stone-100 hover:text-stone-900 cursor-pointer transition-colors"
              aria-label="Refresh earthquakes"
              title="Refresh earthquakes"
            >
              <RefreshCw
                className={`w-3 h-3 ${quakeState.loading ? 'animate-spin' : ''}`}
              />
            </button>
          </div>
        </div>

        <div className="mt-1.5 space-y-1.5 text-[11px] leading-snug tabular-nums">
          {quakeState.loading &&
          !quakeState.todayLatest &&
          !quakeState.lastEvent ? (
            <div className="text-stone-500">Checking USGS seismic feed…</div>
          ) : quakeState.error &&
            !quakeState.todayLatest &&
            !quakeState.lastEvent ? (
            <div className="text-stone-500">Earthquake feed unavailable</div>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-stone-800">
                    Today:
                    {quakeState.todayLatest ? (
                      <>
                        {' '}
                        <span className="font-bold text-[#9A3412]">
                          {formatEarthquakeMag(quakeState.todayLatest.mag)}
                        </span>
                      </>
                    ) : (
                      <span className="font-normal text-stone-500">
                        {' '}
                        None reported today
                      </span>
                    )}
                  </span>
                  {quakeState.todayLatest && (
                    <span
                      className="shrink-0 text-[10px] text-stone-500"
                      title={new Date(
                        quakeState.todayLatest.time
                      ).toLocaleString('en-US', {
                        dateStyle: 'full',
                        timeStyle: 'long',
                      })}
                    >
                      {formatEarthquakeTimestamp(quakeState.todayLatest.time)}
                      {quakeState.todayCount > 1
                        ? ` (${quakeState.todayCount})`
                        : ''}
                    </span>
                  )}
                </div>
                {quakeState.todayLatest && (
                  <a
                    href={quakeState.todayLatest.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-stone-600 hover:text-[#9A3412] underline decoration-stone-300 underline-offset-2 truncate"
                    title={`${formatEarthquakeMag(quakeState.todayLatest.mag)} — ${quakeState.todayLatest.place}`}
                  >
                    <span className="truncate">
                      {quakeState.todayLatest.place}
                      {quakeState.todayLatest.depthKm !== null
                        ? ` · ${quakeState.todayLatest.depthKm} km depth`
                        : ''}
                    </span>
                    <ExternalLink className="w-2.5 h-2.5 shrink-0 text-stone-400" />
                  </a>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-stone-800">
                    {quakeState.todayLatest ? 'Previous:' : 'Last Earthquake:'}
                    {quakeState.lastEvent ? (
                      <>
                        {' '}
                        <span className="font-bold text-stone-900">
                          {formatEarthquakeMag(quakeState.lastEvent.mag)}
                        </span>
                      </>
                    ) : (
                      <span className="font-normal text-stone-500">
                        {' '}
                        {quakeState.todayLatest
                          ? 'None prior in 365 days'
                          : 'None in past 365 days'}
                      </span>
                    )}
                  </span>
                  {quakeState.lastEvent && (
                    <span
                      className="shrink-0 text-[10px] text-stone-500"
                      title={new Date(quakeState.lastEvent.time).toLocaleString(
                        'en-US',
                        {
                          dateStyle: 'full',
                          timeStyle: 'long',
                        }
                      )}
                    >
                      {formatEarthquakeTimestamp(quakeState.lastEvent.time)}
                    </span>
                  )}
                </div>
                {quakeState.lastEvent && (
                  <a
                    href={quakeState.lastEvent.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-stone-600 hover:text-[#9A3412] underline decoration-stone-300 underline-offset-2 truncate"
                    title={`${formatEarthquakeMag(quakeState.lastEvent.mag)} — ${quakeState.lastEvent.place}`}
                  >
                    <span className="truncate">
                      {quakeState.lastEvent.place}
                      {quakeState.lastEvent.depthKm !== null
                        ? ` · ${quakeState.lastEvent.depthKm} km depth`
                        : ''}
                    </span>
                    <ExternalLink className="w-2.5 h-2.5 shrink-0 text-stone-400" />
                  </a>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

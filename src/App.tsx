import React, { useState, useEffect } from 'react';
import { Analytics, type BeforeSendEvent } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Header } from './components/Header';
import {
  Navigation,
  ActiveTab,
  FROSTED_BG_COLORS,
  FrostedBackgroundColorId,
} from './components/Navigation';
import { DailyMassReadingsView } from './components/DailyMassReadingsView';
import { CatechismView } from './components/CatechismView';
import { CatholicAIAssistantView } from './components/CatholicAIAssistantView';
import { MagisteriumAIView } from './components/MagisteriumAIView';
import { SaintOfTheDayView } from './components/SaintOfTheDayView';
import { DivineOfficeView } from './components/DivineOfficeView';
import { CatholicBiblesView } from './components/CatholicBiblesView';
import { RosaryAndChapletView } from './components/RosaryAndChapletView';
import { NovenaTrackerView } from './components/NovenaTrackerView';
import { ChurchCalendarView } from './components/ChurchCalendarView';
import { WisdomTreasuryView } from './components/WisdomTreasuryView';
import { QuotationsView } from './components/QuotationsView';
import { CommentaryView } from './components/CommentaryView';
import { SacredArtView } from './components/SacredArtView';
import { SacredMusicView } from './components/SacredMusicView';
import { CatholicTermView } from './components/CatholicTermView';
import { CatholicNewsView } from './components/CatholicNewsView';
import { FaithflixView } from './components/FaithflixView';
import { CatholicArticlesView } from './components/CatholicArticlesView';
import { CatholicSocialView } from './components/CatholicSocialView';
import { PrayerWallAndTreasuryView } from './components/PrayerWallAndTreasuryView';
import { NotificationsModal } from './components/NotificationsModal';
import { AngelusModal } from './components/AngelusModal';
import { SanctumAdorationModal } from './components/SanctumAdorationModal';
import { VisioDivinaView } from './components/VisioDivinaView';
import { CebuParishesModal } from './components/CebuParishesModal';
import { MedjugorjeMessagesView } from './components/MedjugorjeMessagesView';
import { MarianApparitionsView } from './components/MarianApparitionsView';
import { CatholicProphecyView } from './components/CatholicProphecyView';
import { CatholicWarfareView } from './components/CatholicWarfareView';
import { CatholicApologeticsView } from './components/CatholicApologeticsView';
import { CatholicConfraternitiesView } from './components/CatholicConfraternitiesView';
import { DoctorsOfTheChurchView } from './components/DoctorsOfTheChurchView';
import { SpiritualBooksReaderView } from './components/SpiritualBooksReaderView';
import Hls from 'hls.js';
import { CatholicPodcastsView } from './components/CatholicPodcastsView';
import { CatholicRadioView } from './components/CatholicRadioView';
import {
  CatholicRadioPlayerBar,
  RadioPlaybackStatus
} from './components/CatholicRadioPlayerBar';
import { CatholicRadioStation } from './data/catholicRadio';
import { CatholicCinemaView } from './components/CatholicCinemaView';
import { FioAudioView } from './components/FioAudioView';
import { PodcastPlayerBar } from './components/PodcastPlayerBar';
import { PodcastEpisodeModal } from './components/PodcastEpisodeModal';
import { EucharisticCatechismView } from './components/EucharisticCatechismView';
import { HolyMassLivePlayerView } from './components/HolyMassLivePlayerView';
import { ParishFinderView } from './components/ParishFinderView';
import { VirtualPilgrimageView } from './components/VirtualPilgrimageView';
import { BibleFlashcardsView } from './components/BibleFlashcardsView';
import { ChurchHistoryInfographicView } from './components/ChurchHistoryInfographicView';
import { CatholicLinksView } from './components/CatholicLinksView';
import { PersonalPietyDashboard } from './components/PersonalPietyDashboard';
import { PersonalCatholicDashboardView } from './components/PersonalCatholicDashboardView';
import { HeroDailyDashboard } from './components/HeroDailyDashboard';
import {
  HeroViewMode,
  loadHeroViewMode,
  saveHeroViewMode,
} from './data/dailyDashboardWidgets';
import { InMemoriamView } from './components/InMemoriamView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PodcastEpisode } from './types';
import { getTopVaticanHeadline } from './data/news';
import { applySeoMetadata, getInitialTabFromLocation } from './utils/seo';
import { SacredReader } from './utils/speech';
import {
  CatholicArticleItem,
  CURATED_CATHOLIC_ARTICLES,
  HERO_RIGHT_ARTICLES,
  HeroRightArticleConfig
} from './data/catholicRssArticles';

import { getMassReadingsForDate } from './data/massReadings';
import {
  getEffectiveLiturgicalDateStr,
  getCalendarTodayDateStr,
  getTomorrowLocalDateStr,
  isSaturdayAnticipatedWindow,
} from './utils/liturgicalDate';
import { LITURGICAL_COLORS_INFO } from './data/liturgicalCalendar';
import { 
  getSavedEmblem, 
  SacredEmblem,
  SACRED_EMBLEMS,
  getSavedIconStyle,
  IconStyleConfig,
  ICON_COLOR_THEMES,
  ICON_FRAME_STYLES
} from './data/emblems';
import {
  getActiveScheduledMastheadForDate
} from './data/mastheadSchedule';
import {
  DashboardBackgroundId,
  getDashboardBackgroundOption,
  loadDashboardBackgroundId,
  saveDashboardBackgroundId,
} from './data/dashboardBackgrounds';
import { Sparkles } from 'lucide-react';
import { MaryAndBlessedSacramentIcon, GoldenMonstranceIcon } from './components/SanctumIcons';
import { NIEPOKALANOW_HIGH_RES_IMAGES, NiepokalanowHighResImage } from './data/sacredArt';

const ANALYTICS_EXCLUDE_STORAGE_KEY = 'sanctum_exclude_analytics';

function syncOwnerAnalyticsExclusion(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const flag = params.get('exclude_me');
    if (flag === '1' || flag === 'true') {
      localStorage.setItem(ANALYTICS_EXCLUDE_STORAGE_KEY, 'true');
      params.delete('exclude_me');
      const nextSearch = params.toString();
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState(null, '', nextUrl);
      return true;
    }
    if (flag === '0' || flag === 'false') {
      localStorage.removeItem(ANALYTICS_EXCLUDE_STORAGE_KEY);
      params.delete('exclude_me');
      const nextSearch = params.toString();
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState(null, '', nextUrl);
      return false;
    }
    return localStorage.getItem(ANALYTICS_EXCLUDE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

const IS_OWNER_ANALYTICS_EXCLUDED = syncOwnerAnalyticsExclusion();

const analyticsBeforeSend = (event: BeforeSendEvent): BeforeSendEvent | null => {
  try {
    if (
      IS_OWNER_ANALYTICS_EXCLUDED ||
      localStorage.getItem(ANALYTICS_EXCLUDE_STORAGE_KEY) === 'true' ||
      event.url.includes('exclude_me=1') ||
      event.url.includes('exclude_me=true')
    ) {
      return null;
    }
  } catch {
    if (IS_OWNER_ANALYTICS_EXCLUDED) return null;
  }
  return event;
};

const FROSTED_BG_COLOR_STORAGE_KEY = 'sanctum_frosted_bg_color_v1';

const LEGACY_BG_COLOR_MAP: Record<string, FrostedBackgroundColorId> = {
  current: 'transparent-white',
  'warm-limestone': 'limestone',
  'lenten-plum': 'plum',
  'smoked-espresso': 'espresso',
};

export default function App() {
  const [currentDateStr, setCurrentDateStr] = useState<string>(() => {
    return getEffectiveLiturgicalDateStr();
  });
  const [isSaturdayAnticipatedTime, setIsSaturdayAnticipatedTime] = useState<boolean>(() =>
    isSaturdayAnticipatedWindow()
  );
  const lastAutoLiturgicalDateRef = React.useRef<string>(getEffectiveLiturgicalDateStr());
  const [bgColor, setBgColor] = useState<FrostedBackgroundColorId>(() => {
    try {
      const saved =
        localStorage.getItem(FROSTED_BG_COLOR_STORAGE_KEY) ||
        localStorage.getItem('sanctum_frosted_bg_mood_v1');
      if (saved) {
        const mapped = LEGACY_BG_COLOR_MAP[saved] || saved;
        if (FROSTED_BG_COLORS.some((c) => c.id === mapped)) {
          return mapped as FrostedBackgroundColorId;
        }
      }
    } catch {
      // Ignore storage access errors in restricted embeds
    }
    return 'transparent-white';
  });

  const activeBgColor =
    FROSTED_BG_COLORS.find((c) => c.id === bgColor) || FROSTED_BG_COLORS[1];

  const handleSelectBgColor = (colorId: FrostedBackgroundColorId) => {
    setBgColor(colorId);
    try {
      localStorage.setItem(FROSTED_BG_COLOR_STORAGE_KEY, colorId);
    } catch {
      // Ignore storage access errors
    }
  };
  const [activeTab, setActiveTab] = useState<ActiveTab>(() => {
    if (typeof window !== 'undefined') {
      const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      if (navEntry?.type === 'reload' || window.history.state?.inAppTab) {
        if (window.location.pathname !== '/' && !window.location.pathname.startsWith('/dashboard')) {
          try {
            window.history.replaceState(null, '', '/');
          } catch {
            // Ignore restricted history mutations in sandboxed embeds
          }
        }
        return 'divine-office';
      }
    }
    return getInitialTabFromLocation();
  });
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isAngelusOpen, setIsAngelusOpen] = useState(false);
  const [isAdorationOpen, setIsAdorationOpen] = useState(false);
  const [isCebuParishesOpen, setIsCebuParishesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);
  const [showContactEmail, setShowContactEmail] = useState(false);
  const [currentEmblem] = useState<SacredEmblem>(getSavedEmblem);
  const [iconStyleConfig] = useState<IconStyleConfig>(getSavedIconStyle);
  const [selectedArtId, setSelectedArtId] = useState<string | undefined>(undefined);
  const [indexScrollToTopSignal, setIndexScrollToTopSignal] = useState<number>(0);
  const [isDivineOfficeParallaxEntering, setIsDivineOfficeParallaxEntering] = useState<boolean>(false);
  const divineOfficeParallaxTimerRef = React.useRef<number | null>(null);
  const lastDivineOfficeShortcutTsRef = React.useRef<number>(0);
  const [activeEstablishingImageId, setActiveEstablishingImageId] = useState<string>(() => {
    try {
      const stored = localStorage.getItem('sanctum_establishing_image_v9');
      if (!stored) {
        localStorage.setItem('sanctum_establishing_image_v9', 'first-sunday-advent-main-story');
        return 'first-sunday-advent-main-story';
      }
      return stored;
    } catch {
      return 'first-sunday-advent-main-story';
    }
  });

  // Automatically switch at Saturday 4:00 PM (Anticipated Sunday Mass) and at midnight
  useEffect(() => {
    const checkLiturgicalClock = () => {
      const now = new Date();
      const nextAutoDate = getEffectiveLiturgicalDateStr(now);
      const nextAnticipated = isSaturdayAnticipatedWindow(now);

      setIsSaturdayAnticipatedTime((prev) => (prev !== nextAnticipated ? nextAnticipated : prev));

      if (nextAutoDate !== lastAutoLiturgicalDateRef.current) {
        lastAutoLiturgicalDateRef.current = nextAutoDate;
        setCurrentDateStr(nextAutoDate);
      }
    };

    // Check every 30 seconds so Saturday 4:00 PM and midnight transitions trigger promptly
    const interval = setInterval(checkLiturgicalClock, 30000);
    // Check immediately when returning to the tab
    window.addEventListener('focus', checkLiturgicalClock);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', checkLiturgicalClock);
    };
  }, []);

  // Listen for Google Maps Platform quota-exceeded events at top-level App scope
  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const activeScheduledMasthead = getActiveScheduledMastheadForDate(currentDateStr);

  const effectiveEstablishingImageId = activeScheduledMasthead
    ? activeScheduledMasthead.establishingImageId
    : activeEstablishingImageId;

  const effectiveEmblem = activeScheduledMasthead
    ? SACRED_EMBLEMS.find((e) => e.id === activeScheduledMasthead.emblemId) || currentEmblem
    : currentEmblem;

  const effectiveIconStyleConfig: IconStyleConfig = activeScheduledMasthead
    ? {
        ...iconStyleConfig,
        colorTheme: activeScheduledMasthead.colorTheme,
        frameStyle: activeScheduledMasthead.frameStyle,
      }
    : iconStyleConfig;

  const activeEstablishingImage =
    NIEPOKALANOW_HIGH_RES_IMAGES.find((img) => img.id === effectiveEstablishingImageId) ||
    NIEPOKALANOW_HIGH_RES_IMAGES[0];

  const handleSelectEstablishingImage = (img: NiepokalanowHighResImage) => {
    setActiveEstablishingImageId(img.id);
    try {
      localStorage.setItem('sanctum_establishing_image_v9', img.id);
    } catch {
      // ignore storage errors
    }
  };

  // Ultra-Smooth 60/120fps GPU Vertical-Only Parallax (C2-Continuous Cascaded Filter, Zero Horizontal Movement)
  const imageParallaxRef = React.useRef<HTMLDivElement>(null);
  const haloParallaxRef = React.useRef<HTMLDivElement>(null);
  const gradientOverlayRef = React.useRef<HTMLDivElement>(null);
  const candleGlowRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobileParallaxDisabled = () =>
      typeof window !== 'undefined' &&
      (window.innerWidth < 768 ||
        (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches));

    const initialScroll = window.scrollY || 0;
    const state = {
      targetScrollY: initialScroll,
      midScrollY: initialScroll,
      currentScrollY: initialScroll,
      targetMouseY: 0,
      midMouseY: 0,
      currentMouseY: 0,
      rafId: 0,
      isRunning: false,
      lastTime: performance.now(),
    };

    const applyStaticMobileTransforms = () => {
      if (imageParallaxRef.current) {
        imageParallaxRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      }
      if (haloParallaxRef.current) {
        haloParallaxRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      }
      if (gradientOverlayRef.current) {
        gradientOverlayRef.current.style.opacity = '0.45';
      }
      if (candleGlowRef.current) {
        candleGlowRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      }
    };

    const applyParallaxTransforms = () => {
      if (isMobileParallaxDisabled()) {
        applyStaticMobileTransforms();
        return;
      }

      // Smooth asymptotic curve so vertical scroll parallax glides continuously without hitting a hard stop
      const maxScrollOffset = 95;
      const rawScrollOffset = -state.currentScrollY * 0.11;
      const smoothScrollY = maxScrollOffset * Math.tanh(rawScrollOffset / maxScrollOffset);

      // Strictly vertical movement only (0px horizontal shift) so left and right borders remain 100% equal
      const imgY = smoothScrollY + state.currentMouseY * 3.5;

      if (imageParallaxRef.current) {
        imageParallaxRef.current.style.transform = `translate3d(0px, ${imgY.toFixed(4)}px, 0px)`;
      }

      if (haloParallaxRef.current) {
        const haloY = smoothScrollY * 1.12 + state.currentMouseY * 4.5;
        haloParallaxRef.current.style.transform = `translate3d(0px, ${haloY.toFixed(4)}px, 0px)`;
      }

      if (gradientOverlayRef.current) {
        const nextOpacity = Math.min(1, 0.38 + state.currentScrollY * 0.0005);
        gradientOverlayRef.current.style.opacity = nextOpacity.toFixed(4);
      }

      if (candleGlowRef.current) {
        const glowY = Math.max(-24, smoothScrollY * 0.22);
        candleGlowRef.current.style.transform = `translate3d(0px, ${glowY.toFixed(4)}px, 0px)`;
      }
    };

    const tick = (now: number) => {
      if (isMobileParallaxDisabled()) {
        applyStaticMobileTransforms();
        state.isRunning = false;
        state.rafId = 0;
        return;
      }

      // Clamp dt to handle tab switches and high-refresh-rate monitors (60Hz / 120Hz / 144Hz)
      const dt = Math.min(Math.max((now - state.lastTime) / 1000, 0.001), 0.05);
      state.lastTime = now;

      // Two-stage cascaded exponential low-pass filter:
      // Stage 1 absorbs abrupt wheel-notch steps; Stage 2 produces a silky, zero-jerk velocity curve
      const scrollPreEase = 1 - Math.exp(-10.0 * dt);
      const scrollFinalEase = 1 - Math.exp(-5.2 * dt);
      state.midScrollY += (state.targetScrollY - state.midScrollY) * scrollPreEase;
      state.currentScrollY += (state.midScrollY - state.currentScrollY) * scrollFinalEase;

      const mousePreEase = 1 - Math.exp(-7.0 * dt);
      const mouseFinalEase = 1 - Math.exp(-3.6 * dt);
      state.midMouseY += (state.targetMouseY - state.midMouseY) * mousePreEase;
      state.currentMouseY += (state.midMouseY - state.currentMouseY) * mouseFinalEase;

      applyParallaxTransforms();

      const scrollDiff =
        Math.abs(state.targetScrollY - state.currentScrollY) +
        Math.abs(state.targetScrollY - state.midScrollY);
      const mouseYDiff =
        Math.abs(state.targetMouseY - state.currentMouseY) +
        Math.abs(state.targetMouseY - state.midMouseY);

      if (scrollDiff > 0.008 || mouseYDiff > 0.0004) {
        state.rafId = window.requestAnimationFrame(tick);
      } else {
        state.midScrollY = state.targetScrollY;
        state.currentScrollY = state.targetScrollY;
        state.midMouseY = state.targetMouseY;
        state.currentMouseY = state.targetMouseY;
        applyParallaxTransforms();
        state.isRunning = false;
      }
    };

    const startLoop = () => {
      if (isMobileParallaxDisabled()) return;
      if (!state.isRunning) {
        state.isRunning = true;
        state.lastTime = performance.now();
        state.rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleScroll = () => {
      if (isMobileParallaxDisabled()) return;
      state.targetScrollY = window.scrollY || 0;
      startLoop();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isMobileParallaxDisabled()) return;
      const { innerHeight } = window;
      if (innerHeight > 0) {
        state.targetMouseY = (e.clientY / innerHeight - 0.5) * 2;
        startLoop();
      }
    };

    const handleResize = () => {
      if (isMobileParallaxDisabled()) {
        if (state.rafId) {
          window.cancelAnimationFrame(state.rafId);
          state.rafId = 0;
        }
        state.isRunning = false;
        applyStaticMobileTransforms();
      } else {
        state.targetScrollY = window.scrollY || 0;
        state.midScrollY = state.targetScrollY;
        state.currentScrollY = state.targetScrollY;
        applyParallaxTransforms();
      }
    };

    // Initial transform placement
    applyParallaxTransforms();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
      }
    };
  }, []);

  // Get reading for selected date
  const currentMassReading = getMassReadingsForDate(currentDateStr);
  const colorMeta = LITURGICAL_COLORS_INFO[currentMassReading.liturgicalColor] || LITURGICAL_COLORS_INFO.white;

  const activeColorTheme = ICON_COLOR_THEMES.find(t => t.id === iconStyleConfig.colorTheme) || ICON_COLOR_THEMES[0];
  const activeFrame = ICON_FRAME_STYLES.find(f => f.id === iconStyleConfig.frameStyle) || ICON_FRAME_STYLES[0];

  // Top Vatican Headline & Featured Catholic Article state
  const topVaticanHeadline = getTopVaticanHeadline(currentDateStr);
  const [activeVaticanArticleId, setActiveVaticanArticleId] = useState<string | null>(null);
  const [activeCatholicArticleSourceId, setActiveCatholicArticleSourceId] = useState<string | null>(null);
  const [activeCatholicArticleId, setActiveCatholicArticleId] = useState<string | null>(null);
  const [activeCatholicArticleConfig, setActiveCatholicArticleConfig] = useState<HeroRightArticleConfig | null>(null);
  const [featuredMastheadArticle] = useState<CatholicArticleItem>(
    () => CURATED_CATHOLIC_ARTICLES.find(a => a.id === 'ce-marys-motherhood-heals-souls-families') || CURATED_CATHOLIC_ARTICLES[0]
  );
  const [heroViewMode, setHeroViewMode] = useState<HeroViewMode>(() => loadHeroViewMode());
  const handleChangeHeroViewMode = React.useCallback((mode: HeroViewMode) => {
    setHeroViewMode(mode);
    saveHeroViewMode(mode);
  }, []);
  const [dashboardBgId, setDashboardBgId] = useState<DashboardBackgroundId>(() =>
    loadDashboardBackgroundId()
  );
  const handleSelectDashboardBg = React.useCallback((id: DashboardBackgroundId) => {
    setDashboardBgId(id);
    saveDashboardBackgroundId(id);
  }, []);
  const activeDashboardBg = getDashboardBackgroundOption(dashboardBgId);

  // Audio state for Catholic Podcasts
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [currentPlayingEpisode, setCurrentPlayingEpisode] = useState<PodcastEpisode | null>(null);
  const [isPlayingPodcast, setIsPlayingPodcast] = useState(false);
  const [podcastModalEpisode, setPodcastModalEpisode] = useState<PodcastEpisode | null>(null);
  const [podcastCurrentTime, setPodcastCurrentTime] = useState(0);
  const [podcastDuration, setPodcastDuration] = useState(0);
  const [podcastPlaybackRate, setPodcastPlaybackRate] = useState(1.0);
  const [podcastAudioMode, setPodcastAudioMode] = useState<'stream' | 'narration'>('stream');

  // Audio state for Global Catholic Radio (direct HTTPS Icecast/MP3/AAC + HLS .m3u8)
  const radioAudioRef = React.useRef<HTMLAudioElement | null>(null);
  const radioHlsRef = React.useRef<Hls | null>(null);
  const [currentRadioStation, setCurrentRadioStation] = useState<CatholicRadioStation | null>(null);
  const [radioStatus, setRadioStatus] = useState<RadioPlaybackStatus>('idle');
  const [radioError, setRadioError] = useState<string | null>(null);
  const [radioVolume, setRadioVolume] = useState<number>(0.85);
  const [radioMuted, setRadioMuted] = useState<boolean>(false);
  const [favoriteRadioIds, setFavoriteRadioIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('sanctum_catholic_radio_fav_ids_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.filter((id): id is string => typeof id === 'string');
      }
    } catch {
      // ignore
    }
    return ['ewtn-radio-english', 'relevant-radio', 'radio-esperance-gregorien'];
  });
  const [favoriteRadioMap, setFavoriteRadioMap] = useState<Record<string, CatholicRadioStation>>(() => {
    try {
      const raw = localStorage.getItem('sanctum_catholic_radio_fav_map_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed as Record<string, CatholicRadioStation>;
      }
    } catch {
      // ignore
    }
    return {};
  });

  const teardownRadioAudio = React.useCallback(() => {
    if (radioHlsRef.current) {
      try {
        radioHlsRef.current.destroy();
      } catch {
        // ignore
      }
      radioHlsRef.current = null;
    }
    if (radioAudioRef.current) {
      try {
        radioAudioRef.current.pause();
        radioAudioRef.current.removeAttribute('src');
        radioAudioRef.current.load();
      } catch {
        // ignore
      }
      radioAudioRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      teardownRadioAudio();
    };
  }, [teardownRadioAudio]);

  const startRadioStream = React.useCallback(
    (
      station: CatholicRadioStation,
      useFallback: boolean = false,
      isReconnect: boolean = false
    ) => {
      SacredReader.stop();
      // Pause podcast playback if active so streams never overlap
      if (audioRef.current) {
        try {
          audioRef.current.pause();
        } catch {
          // ignore
        }
      }
      setIsPlayingPodcast(false);
      setCurrentPlayingEpisode(null);

      teardownRadioAudio();
      setCurrentRadioStation(station);
      setRadioStatus('connecting');
      setRadioError(null);

      const targetUrl =
        useFallback && station.fallbackStreamUrl ? station.fallbackStreamUrl : station.streamUrl;

      const audioEl = new Audio();
      audioEl.preload = 'none';
      audioEl.volume = radioMuted ? 0 : radioVolume;
      radioAudioRef.current = audioEl;

      let playingStartedAt: number | null = null;

      const handleStreamFailure = (customMessage?: string) => {
        if (radioAudioRef.current !== audioEl) return;
        if (!useFallback && station.fallbackStreamUrl) {
          startRadioStream(station, true, false);
          return;
        }
        setRadioStatus('error');
        setRadioError(
          customMessage ||
            'Unable to connect to this live stream right now. Try Retry or open the station site.'
        );
      };

      audioEl.onplaying = () => {
        if (radioAudioRef.current !== audioEl) return;
        if (playingStartedAt === null) {
          playingStartedAt = Date.now();
        }
        setRadioStatus('playing');
        setRadioError(null);
      };
      audioEl.onwaiting = () => {
        if (radioAudioRef.current !== audioEl) return;
        setRadioStatus('connecting');
      };
      audioEl.onended = () => {
        if (radioAudioRef.current !== audioEl) return;
        const playedMs = playingStartedAt ? Date.now() - playingStartedAt : 0;
        // If a live stream played steadily and then dropped (e.g. CDN handoff), try one clean reconnect
        if (playedMs >= 15000 && !isReconnect) {
          startRadioStream(station, useFallback, true);
          return;
        }
        handleStreamFailure(
          'This broadcast feed closed from the station server (it may be between live segments or temporarily off-air). Try Retry or choose another station.'
        );
      };
      audioEl.onerror = () => {
        handleStreamFailure();
      };

      const isHlsStream = Boolean(station.isHls) || /\.m3u8(\?|$)/i.test(targetUrl);

      if (isHlsStream && Hls.isSupported()) {
        const hls = new Hls({ enableWorker: true, lowLatencyMode: true });
        radioHlsRef.current = hls;
        hls.on(Hls.Events.ERROR, (_event, data) => {
          if (data.fatal) {
            handleStreamFailure();
          }
        });
        hls.loadSource(targetUrl);
        hls.attachMedia(audioEl);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          audioEl.play().catch(() => handleStreamFailure());
        });
      } else {
        audioEl.src = targetUrl;
        audioEl.play().catch(() => handleStreamFailure());
      }
    },
    [radioMuted, radioVolume, teardownRadioAudio]
  );

  const handlePauseRadio = React.useCallback(() => {
    teardownRadioAudio();
    setRadioStatus('paused');
  }, [teardownRadioAudio]);

  const handleSelectRadioStation = React.useCallback(
    (station: CatholicRadioStation) => {
      if (
        currentRadioStation?.id === station.id &&
        (radioStatus === 'playing' || radioStatus === 'connecting')
      ) {
        handlePauseRadio();
        return;
      }
      startRadioStream(station, false);
    },
    [currentRadioStation, radioStatus, handlePauseRadio, startRadioStream]
  );

  const handleToggleRadioPlay = React.useCallback(() => {
    if (!currentRadioStation) return;
    if (radioStatus === 'playing' || radioStatus === 'connecting') {
      handlePauseRadio();
    } else {
      startRadioStream(currentRadioStation, false);
    }
  }, [currentRadioStation, radioStatus, handlePauseRadio, startRadioStream]);

  const handleRetryRadio = React.useCallback(() => {
    if (!currentRadioStation) return;
    startRadioStream(currentRadioStation, false);
  }, [currentRadioStation, startRadioStream]);

  const handleRadioVolumeChange = React.useCallback((nextVol: number) => {
    const clamped = Math.max(0, Math.min(1, nextVol));
    setRadioVolume(clamped);
    setRadioMuted(clamped === 0);
    if (radioAudioRef.current) {
      radioAudioRef.current.volume = clamped;
    }
  }, []);

  const handleToggleRadioMute = React.useCallback(() => {
    setRadioMuted(prev => {
      const next = !prev;
      if (radioAudioRef.current) {
        radioAudioRef.current.volume = next ? 0 : radioVolume;
      }
      return next;
    });
  }, [radioVolume]);

  const handleCloseRadioPlayer = React.useCallback(() => {
    teardownRadioAudio();
    setCurrentRadioStation(null);
    setRadioStatus('idle');
    setRadioError(null);
  }, [teardownRadioAudio]);

  const handleToggleRadioFavorite = React.useCallback((station: CatholicRadioStation) => {
    setFavoriteRadioIds(prev => {
      const exists = prev.includes(station.id);
      const next = exists ? prev.filter(id => id !== station.id) : [station.id, ...prev];
      try {
        localStorage.setItem('sanctum_catholic_radio_fav_ids_v1', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    setFavoriteRadioMap(prev => {
      const next = { ...prev, [station.id]: station };
      try {
        localStorage.setItem('sanctum_catholic_radio_fav_map_v1', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handlePlayPodcast = (episode: PodcastEpisode) => {
    // 1. Always stop any active speech synthesis and live radio
    SacredReader.stop();
    if (currentRadioStation) {
      teardownRadioAudio();
      setCurrentRadioStation(null);
      setRadioStatus('idle');
    }

    // 2. Completely pause and tear down previous audio stream
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current.load();
      } catch {
        // ignore
      }
      audioRef.current = null;
    }

    // 3. If clicking the exact same episode that was playing and it's already playing: pause it
    if (currentPlayingEpisode?.id === episode.id && isPlayingPodcast) {
      setIsPlayingPodcast(false);
      return;
    }

    // 4. Set new playing episode state
    setCurrentPlayingEpisode(episode);
    setPodcastCurrentTime(0);
    setPodcastDuration(episode.durationSeconds || 1200);
    setIsPlayingPodcast(true);

    if (podcastAudioMode === 'narration') {
      const speech = `${episode.title}. From ${episode.podcastTitle}, hosted by ${episode.podcastHost}. ${episode.summary}. Key Quote: "${episode.keyQuote}".`;
      SacredReader.speak(speech, () => setIsPlayingPodcast(false));
      return;
    }

    // Play the actual podcast audio stream directly (do not fall back to website voice synthesis)
    const newAudio = new Audio(episode.audioUrl);
    newAudio.playbackRate = podcastPlaybackRate;
    newAudio.preload = 'auto';

    newAudio.ontimeupdate = () => {
      setPodcastCurrentTime(newAudio.currentTime);
    };
    newAudio.onloadedmetadata = () => {
      if (!isNaN(newAudio.duration) && newAudio.duration > 0) {
        setPodcastDuration(newAudio.duration);
      }
    };
    newAudio.onended = () => {
      setIsPlayingPodcast(false);
    };
    newAudio.onerror = () => {
      setIsPlayingPodcast(false);
    };

    audioRef.current = newAudio;
    newAudio.play().catch(() => {
      setIsPlayingPodcast(false);
    });
  };

  const handlePausePodcast = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    SacredReader.stop();
    setIsPlayingPodcast(false);
  };

  const handleSeekPodcast = (seconds: number) => {
    setPodcastCurrentTime(seconds);
    if (audioRef.current) {
      audioRef.current.currentTime = seconds;
    }
  };

  const handleChangePlaybackRate = (rate: number) => {
    setPodcastPlaybackRate(rate);
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  };

  const handleToggleAudioMode = () => {
    const nextMode = podcastAudioMode === 'stream' ? 'narration' : 'stream';
    setPodcastAudioMode(nextMode);
    if (currentPlayingEpisode) {
      handlePausePodcast();
    }
  };

  const handleClosePodcastPlayer = () => {
    handlePausePodcast();
    setCurrentPlayingEpisode(null);
  };

  const mainContentRef = React.useRef<HTMLDivElement>(null);
  const mainViewRef = React.useRef<HTMLElement>(null);
  const lastSettledScrollYRef = React.useRef<number>(0);
  const isProgrammaticSnapRef = React.useRef<boolean>(false);
  const programmaticSnapResetTimerRef = React.useRef<number | null>(null);
  const snapGlideRafRef = React.useRef<number | null>(null);
  const nativeSmoothScrollCleanupRef = React.useRef<(() => void) | null>(null);

  const cancelGridGlide = React.useCallback(() => {
    if (snapGlideRafRef.current !== null) {
      window.cancelAnimationFrame(snapGlideRafRef.current);
      snapGlideRafRef.current = null;
    }
    if (programmaticSnapResetTimerRef.current !== null) {
      window.clearTimeout(programmaticSnapResetTimerRef.current);
      programmaticSnapResetTimerRef.current = null;
    }
    if (divineOfficeParallaxTimerRef.current !== null) {
      window.clearTimeout(divineOfficeParallaxTimerRef.current);
      divineOfficeParallaxTimerRef.current = null;
    }
    if (nativeSmoothScrollCleanupRef.current) {
      const cleanup = nativeSmoothScrollCleanupRef.current;
      nativeSmoothScrollCleanupRef.current = null;
      cleanup();
    }
    isProgrammaticSnapRef.current = false;
  }, []);

  // Shared top grid line matching Navigation's sticky offset (md:top-6 = 24px)
  const getGridSnapTargetY = React.useCallback((): number | null => {
    if (typeof window === 'undefined') return null;
    const targetEl = mainContentRef.current || mainViewRef.current;
    if (!targetEl) return null;
    const topInset = window.innerWidth >= 768 ? 24 : 12;
    const rect = targetEl.getBoundingClientRect();
    return Math.max(0, Math.round(rect.top + window.scrollY - topInset));
  }, []);

  const glideWindowToY = React.useCallback(
    (targetY: number, durationMs: number, immediate = false) => {
      if (typeof window === 'undefined') return;
      cancelGridGlide();

      const roundedTargetY = Math.max(0, Math.round(targetY));
      const startY = window.scrollY;
      const deltaY = roundedTargetY - startY;

      if (Math.abs(deltaY) < 1) {
        lastSettledScrollYRef.current = roundedTargetY;
        return;
      }

      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (immediate || prefersReducedMotion) {
        isProgrammaticSnapRef.current = true;
        lastSettledScrollYRef.current = roundedTargetY;
        window.scrollTo({ top: roundedTargetY, behavior: 'auto' });
        programmaticSnapResetTimerRef.current = window.setTimeout(() => {
          isProgrammaticSnapRef.current = false;
          lastSettledScrollYRef.current = window.scrollY;
          programmaticSnapResetTimerRef.current = null;
        }, 60);
        return;
      }

      const isMobileTouch =
        window.innerWidth < 768 ||
        (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches);

      if (isMobileTouch) {
        // Use hardware-composited native smooth scroll on mobile so iOS Safari / Android Chrome
        // stay synchronized with dynamic address bars with zero JS frame jitter.
        isProgrammaticSnapRef.current = true;
        let idleTimer: number | null = null;
        let hardTimeout: number | null = null;

        const finishNativeScroll = () => {
          if (idleTimer !== null) {
            window.clearTimeout(idleTimer);
            idleTimer = null;
          }
          if (hardTimeout !== null) {
            window.clearTimeout(hardTimeout);
            hardTimeout = null;
          }
          window.removeEventListener('scroll', onNativeScrollProgress);
          window.removeEventListener('scrollend', finishNativeScroll as EventListener);
          nativeSmoothScrollCleanupRef.current = null;
          isProgrammaticSnapRef.current = false;
          lastSettledScrollYRef.current = window.scrollY;
        };

        const onNativeScrollProgress = () => {
          if (idleTimer !== null) window.clearTimeout(idleTimer);
          idleTimer = window.setTimeout(finishNativeScroll, 140);
        };

        nativeSmoothScrollCleanupRef.current = () => {
          if (idleTimer !== null) window.clearTimeout(idleTimer);
          if (hardTimeout !== null) window.clearTimeout(hardTimeout);
          window.removeEventListener('scroll', onNativeScrollProgress);
          window.removeEventListener('scrollend', finishNativeScroll as EventListener);
        };

        window.addEventListener('scroll', onNativeScrollProgress, { passive: true });
        window.addEventListener('scrollend', finishNativeScroll as EventListener, { once: true });
        hardTimeout = window.setTimeout(finishNativeScroll, 1600);

        window.scrollTo({ top: roundedTargetY, behavior: 'smooth' });
        return;
      }

      // Gradual, parallax-grade C2-continuous glide (smootherstep) on desktop:
      // zero abrupt kick on start, unhurried drift, and feather-soft landing onto the target position.
      const startTime = performance.now();
      isProgrammaticSnapRef.current = true;

      const step = (now: number) => {
        if (!isProgrammaticSnapRef.current) {
          snapGlideRafRef.current = null;
          return;
        }

        const elapsed = now - startTime;
        const t = Math.min(1, Math.max(0, elapsed / durationMs));
        // C2-continuous Ken Perlin smootherstep: zero velocity & zero acceleration discontinuity at both ends
        const eased = t * t * t * (t * (6 * t - 15) + 10);
        const nextY = Math.round(startY + deltaY * eased);

        window.scrollTo({ top: nextY, behavior: 'auto' });

        if (t < 1) {
          snapGlideRafRef.current = window.requestAnimationFrame(step);
        } else {
          window.scrollTo({ top: roundedTargetY, behavior: 'auto' });
          snapGlideRafRef.current = null;
          lastSettledScrollYRef.current = roundedTargetY;
          programmaticSnapResetTimerRef.current = window.setTimeout(() => {
            isProgrammaticSnapRef.current = false;
            lastSettledScrollYRef.current = window.scrollY;
            programmaticSnapResetTimerRef.current = null;
          }, 60);
        }
      };

      snapGlideRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelGridGlide]
  );

  const snapWindowToGrid = React.useCallback(
    (mode: 'glide' | 'tab' | 'auto' = 'glide') => {
      if (typeof window === 'undefined') return;
      const targetY = getGridSnapTargetY();
      if (targetY === null) return;

      const distance = Math.abs(targetY - window.scrollY);
      const durationMs =
        mode === 'tab'
          ? Math.min(720, Math.max(420, 380 + distance * 0.45))
          : Math.min(1320, Math.max(780, 640 + distance * 5.0));

      glideWindowToY(targetY, durationMs, mode === 'auto');
    },
    [getGridSnapTargetY, glideWindowToY]
  );

  // Clicking anywhere on the outer/side/top/bottom margins while reading or praying
  // gradually glides the masthead and main story back into view with parallax motion.
  const glideToMasthead = React.useCallback(() => {
    if (typeof window === 'undefined') return;
    const currentY = window.scrollY;
    if (currentY <= 40) return;

    const durationMs = Math.min(1850, Math.max(1100, 960 + currentY * 0.48));
    glideWindowToY(0, durationMs);
  }, [glideWindowToY]);

  const glideToDivineOffice = React.useCallback(() => {
    if (typeof window !== 'undefined') {
      const now = Date.now();
      if (now - lastDivineOfficeShortcutTsRef.current < 140) {
        return;
      }
      lastDivineOfficeShortcutTsRef.current = now;
    }

    cancelGridGlide();
    setIsAdorationOpen(false);
    setIsMobileMenuOpen(false);
    setActiveTab('divine-office');
    setIndexScrollToTopSignal((prev) => prev + 1);

    if (typeof window !== 'undefined') {
      if (divineOfficeParallaxTimerRef.current !== null) {
        window.clearTimeout(divineOfficeParallaxTimerRef.current);
      }
      setIsDivineOfficeParallaxEntering(false);
      window.requestAnimationFrame(() => {
        setIsDivineOfficeParallaxEntering(true);
        divineOfficeParallaxTimerRef.current = window.setTimeout(() => {
          setIsDivineOfficeParallaxEntering(false);
          divineOfficeParallaxTimerRef.current = null;
        }, 900);
      });

      if (window.location.pathname !== '/' && !window.location.pathname.startsWith('/dashboard')) {
        try {
          window.history.replaceState({ inAppTab: 'divine-office' }, '', '/');
        } catch {
          // Ignore restricted history mutations in sandboxed embeds
        }
      }

      // Wait one animation frame for Divine Office layout to mount, then perform
      // an unhurried, C2-continuous parallax glide into the exact Index/Banner grid line.
      window.requestAnimationFrame(() => {
        const targetY = getGridSnapTargetY();
        if (targetY === null) return;
        const distance = Math.abs(targetY - window.scrollY);
        const durationMs = Math.min(1850, Math.max(1050, 960 + distance * 0.48));
        glideWindowToY(targetY, durationMs);
      });
    }
  }, [cancelGridGlide, getGridSnapTargetY, glideWindowToY]);

  const handleHomepageCtrlClick = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!e.ctrlKey) return;
      if (e.type === 'click' && e.button !== 0) return;
      if (
        isAdorationOpen ||
        isAngelusOpen ||
        isNotificationsOpen ||
        isCebuParishesOpen ||
        Boolean(podcastModalEpisode)
      ) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      glideToDivineOffice();
    },
    [
      glideToDivineOffice,
      isAdorationOpen,
      isAngelusOpen,
      isCebuParishesOpen,
      isNotificationsOpen,
      podcastModalEpisode,
    ]
  );

  const handleIndexBackgroundCtrlClick = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!e.ctrlKey) return;
      if (e.type === 'click' && e.button !== 0) return;
      if (
        isAdorationOpen ||
        isAngelusOpen ||
        isNotificationsOpen ||
        isCebuParishesOpen ||
        Boolean(podcastModalEpisode)
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Trigger on the background margins around and inside the Index (outside buttons, links, inputs, and main content)
      if (
        target.closest(
          'main, footer, button, a, input, textarea, select, label, audio, video, iframe, [role="button"], [role="radio"], [role="dialog"], [aria-modal="true"]'
        )
      ) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      glideToDivineOffice();
    },
    [
      glideToDivineOffice,
      isAdorationOpen,
      isAngelusOpen,
      isCebuParishesOpen,
      isNotificationsOpen,
      podcastModalEpisode,
    ]
  );

  const handleMainBodyMarginClick = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.ctrlKey || e.button !== 0 || e.defaultPrevented) return;
      if (typeof window === 'undefined' || window.scrollY <= 40) return;
      if (
        isAdorationOpen ||
        isAngelusOpen ||
        isNotificationsOpen ||
        isMobileMenuOpen ||
        isCebuParishesOpen ||
        Boolean(podcastModalEpisode)
      ) {
        return;
      }

      const selection = window.getSelection?.();
      if (selection && selection.toString().trim().length > 0) return;

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Trigger only on margins outside the reading/praying column, navigation sidebar, and interactive controls
      if (
        target.closest(
          'main, aside, footer, header, button, a, input, textarea, select, label, audio, video, iframe, [role="button"], [role="dialog"], [aria-modal="true"]'
        )
      ) {
        return;
      }

      glideToMasthead();
    },
    [
      glideToMasthead,
      isAdorationOpen,
      isAngelusOpen,
      isCebuParishesOpen,
      isMobileMenuOpen,
      isNotificationsOpen,
      podcastModalEpisode,
    ]
  );

  // Direction-aware proximity glide-to-grid: gradually drifts Index and Banner tops into alignment
  // at the exact 24px margin with parallax-like motion, yielding immediately to any user scroll input.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    lastSettledScrollYRef.current = window.scrollY;

    let snapTimer: number | null = null;
    let isPointerDown = false;
    let lastIndexInteractionTs = 0;

    const interruptGlideOnUserInput = () => {
      if (snapTimer !== null) {
        window.clearTimeout(snapTimer);
        snapTimer = null;
      }
      if (snapGlideRafRef.current !== null || isProgrammaticSnapRef.current) {
        cancelGridGlide();
        lastSettledScrollYRef.current = window.scrollY;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      isPointerDown = true;
      interruptGlideOnUserInput();
      const target = e.target as HTMLElement | null;
      if (target?.closest('aside')) {
        lastIndexInteractionTs = Date.now();
      }
    };

    const handlePointerUp = () => {
      isPointerDown = false;
    };

    const handleTouchStart = () => {
      interruptGlideOnUserInput();
    };

    const handleWheel = (e: WheelEvent) => {
      interruptGlideOnUserInput();
      const target = e.target as HTMLElement | null;
      if (target?.closest('aside')) {
        lastIndexInteractionTs = Date.now();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'ArrowDown' ||
        e.key === 'ArrowUp' ||
        e.key === 'PageDown' ||
        e.key === 'PageUp' ||
        e.key === 'Home' ||
        e.key === 'End' ||
        e.key === ' '
      ) {
        interruptGlideOnUserInput();
      }
    };

    const handleWindowScroll = () => {
      if (isProgrammaticSnapRef.current) return;
      if (window.innerWidth < 768) {
        lastSettledScrollYRef.current = window.scrollY;
        return;
      }

      if (snapTimer !== null) {
        window.clearTimeout(snapTimer);
      }

      snapTimer = window.setTimeout(() => {
        if (isPointerDown || isProgrammaticSnapRef.current || window.innerWidth < 768) return;
        if (Date.now() - lastIndexInteractionTs < 400) {
          lastSettledScrollYRef.current = window.scrollY;
          return;
        }

        const snapY = getGridSnapTargetY();
        if (snapY === null) {
          lastSettledScrollYRef.current = window.scrollY;
          return;
        }

        const currentY = window.scrollY;
        const startY = lastSettledScrollYRef.current;
        const deltaFromGrid = currentY - snapY;
        const startedAtGrid = Math.abs(startY - snapY) <= 8;
        const movedTowardOrAcrossGrid =
          Math.abs(currentY - snapY) < Math.abs(startY - snapY) ||
          (startY - snapY) * (currentY - snapY) <= 0;

        // Gradually glide into the Index/Banner top margin when arriving near it (±140px); never yank back if moving away
        if (
          !startedAtGrid &&
          movedTowardOrAcrossGrid &&
          Math.abs(deltaFromGrid) > 1 &&
          Math.abs(deltaFromGrid) <= 140
        ) {
          snapWindowToGrid('glide');
        } else {
          lastSettledScrollYRef.current = currentY;
        }
      }, 130);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('keydown', handleKeyDown, { passive: true });
    window.addEventListener('scroll', handleWindowScroll, { passive: true });

    return () => {
      if (snapTimer !== null) window.clearTimeout(snapTimer);
      cancelGridGlide();
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleWindowScroll);
    };
  }, [cancelGridGlide, getGridSnapTargetY, snapWindowToGrid]);

  const handleSelectTab = (tab: ActiveTab) => {
    setIsAdorationOpen(false);
    setActiveTab(tab);

    if (typeof window !== 'undefined') {
      if (window.location.pathname !== '/' && !window.location.pathname.startsWith('/dashboard')) {
        try {
          window.history.replaceState({ inAppTab: tab }, '', '/');
        } catch {
          // Ignore restricted history mutations in sandboxed embeds
        }
      }

      window.requestAnimationFrame(() => {
        snapWindowToGrid('tab');
      });
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(getInitialTabFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenArtFromReadings = (artId: string) => {
    setSelectedArtId(artId);
    handleSelectTab('sacred-art');
  };

  const isStandaloneDashboardSite =
    typeof window !== 'undefined' &&
    (window.location.pathname.startsWith('/dashboard') ||
      new URLSearchParams(window.location.search).has('dashboard') ||
      window.location.hash === '#dashboard');

  useEffect(() => {
    applySeoMetadata(activeTab, isStandaloneDashboardSite);
  }, [activeTab, isStandaloneDashboardSite]);

  if (isStandaloneDashboardSite) {
    return (
      <div className="min-h-screen bg-[#18110C] text-[#24140B] py-6 sm:py-10 px-4 sm:px-6 lg:px-8">
        {!IS_OWNER_ANALYTICS_EXCLUDED && (
          <Analytics route="/dashboard" path="/dashboard" debug={false} beforeSend={analyticsBeforeSend} />
        )}
        <SpeedInsights route="/dashboard" debug={false} />
        <div className="max-w-7xl mx-auto">
          <PersonalCatholicDashboardView
            currentDateStr={currentDateStr}
            currentReading={currentMassReading}
            onSelectDate={(d) => setCurrentDateStr(d)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen relative flex flex-col overflow-x-clip text-stone-900 selection:bg-amber-300 selection:text-amber-950 ${
      effectiveEstablishingImageId === 'first-sunday-advent-main-story' ? 'bg-white' : 'bg-stone-950'
    }`}>
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      {!IS_OWNER_ANALYTICS_EXCLUDED && (
        <Analytics route={`/${activeTab}`} path={`/${activeTab}`} debug={false} beforeSend={analyticsBeforeSend} />
      )}
      <SpeedInsights route={`/${activeTab}`} debug={false} />
      
      {/* Fixed Full-Website Sacred Sanctum Background: Centered and Enlarged */}
      <div className={`fixed inset-0 z-0 select-none pointer-events-none overflow-hidden flex flex-col items-center justify-start ${
        activeEstablishingImage.id === 'christ-the-king-main-story' || activeEstablishingImage.id === 'first-sunday-advent-main-story'
          ? 'px-0'
          : 'px-4 sm:px-6 lg:px-8'
      }`}>
        {/* Full-Bleed Ambient Backdrop for Editorial Front-Page Layouts */}
        {activeEstablishingImage.id === 'first-sunday-advent-main-story' && (
          <div
            className={`absolute inset-0 overflow-hidden pointer-events-none transition-all duration-300 ${activeDashboardBg.bgClass}`}
            aria-hidden="true"
          >
            {activeDashboardBg.isFrostedGlass && (
              <>
                {/* Smooth frosted glass pane (no texture) */}
                <div className="absolute inset-0 bg-white/35 backdrop-blur-[64px] backdrop-saturate-125" />

                {/* Soft diagonal frosted glass sheen */}
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.52)_0%,rgba(255,255,255,0.12)_48%,rgba(255,255,255,0.24)_100%)]" />

                {/* Clean luminous top fade behind the masthead */}
                <div className="absolute inset-x-0 top-0 h-[22%] bg-gradient-to-b from-white/88 via-white/40 to-transparent" />
              </>
            )}
          </div>
        )}
        {activeEstablishingImage.id === 'christ-the-king-main-story' && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <img
              src={activeEstablishingImage.imageUrl}
              alt=""
              decoding="async"
              className="w-full h-full object-cover object-center scale-110 blur-2xl brightness-[0.95] contrast-[1.04] saturate-[1.12] transform-gpu"
            />
            <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl" />
          </div>
        )}

        {/* Enlarged and Centered Image Container with GPU-Accelerated Smooth Vertical-Only Parallax */}
        <div 
          ref={imageParallaxRef}
          className={`relative w-full mx-auto flex items-start justify-center overflow-hidden will-change-transform backface-hidden ${
            activeEstablishingImage.id === 'first-sunday-advent-main-story'
              ? 'hidden'
              : activeEstablishingImage.id === 'christ-the-king-main-story'
                ? 'hidden sm:flex max-w-[1440px]'
                : 'max-w-7xl'
          }`}
        >
          {activeEstablishingImage.id === 'faith-scholarship-science' ? (
            <div className="relative w-full overflow-hidden transform-gpu flex justify-center">
              <img
                src={activeEstablishingImage.imageUrl}
                alt={activeEstablishingImage.title}
                decoding="async"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes('Faith__Scholarship__and_Scientific_Discovery_c472d047.png')) {
                    target.src = '/assets/aistudio/Faith__Scholarship__and_Scientific_Discovery_c472d047.png';
                  }
                }}
                className="w-full min-h-[78vh] sm:min-h-0 h-auto object-cover object-center sm:object-contain block brightness-[1.02] contrast-[1.04] transform-gpu shrink-0"
              />
              {/* Subtle bottom edge feathering into the page background */}
              <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-stone-950/80 to-transparent pointer-events-none" />
            </div>
          ) : activeEstablishingImage.id === 'unsplash-eucharistic-adoration' ? (
            <div className="relative w-full overflow-hidden transform-gpu flex justify-center">
              <img
                src={activeEstablishingImage.imageUrl}
                alt={activeEstablishingImage.title}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes('images.unsplash.com')) {
                    target.src = 'https://images.unsplash.com/photo-1599752766954-57c001ba82cc?q=80&w=1471&auto=format&fit=crop';
                  } else {
                    target.src = '/images/sacred-art/eucharistic_adoration_altar.jpg';
                  }
                }}
                className="w-[135%] sm:w-[120%] -mt-[12%] sm:-mt-[24.5%] max-w-none h-auto block brightness-[1.06] contrast-[1.06] transform-gpu shrink-0"
              />
              {/* Subtle bottom edge feathering so the priest remains completely visible */}
              <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-stone-950/75 to-transparent pointer-events-none" />
            </div>
          ) : activeEstablishingImage.id === 'christ-the-king-main-story' ? (
            <div className="relative w-full sm:pt-[92px] lg:pt-0 flex flex-col items-center justify-start overflow-hidden transform-gpu">
              <div className="relative w-full flex items-center justify-center overflow-hidden">
                <img
                  src={activeEstablishingImage.imageUrl}
                  alt={activeEstablishingImage.title}
                  decoding="async"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.src.includes('niepokalanow_white_host_sanctuary.jpg')) {
                      target.src = '/images/sacred-art/niepokalanow_white_host_sanctuary.jpg';
                    }
                  }}
                  className="w-full h-auto max-h-[100vh] mx-auto object-contain block brightness-[0.99] contrast-[1.04] transform-gpu shadow-[0_12px_48px_rgba(0,0,0,0.28)]"
                />
              </div>
            </div>
          ) : activeEstablishingImage.id === 'our-lady-monstrance-connors' ? (
            <div className="relative w-full h-[84vh] sm:h-[100vh] flex items-center justify-center overflow-hidden transform-gpu">
              <img
                src={activeEstablishingImage.imageUrl}
                alt={activeEstablishingImage.title}
                decoding="async"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes('niepokalanow_white_host_sanctuary.jpg')) {
                    target.src = '/images/sacred-art/niepokalanow_white_host_sanctuary.jpg';
                  }
                }}
                className="w-full h-full mx-auto object-cover object-[50%_22%] brightness-[0.98] contrast-[1.04] transform-gpu"
              />
              {/* Subtle bottom gradient behind Main Story card */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-stone-950/85 to-transparent pointer-events-none" />
            </div>
          ) : activeEstablishingImage.id === 'pope-leo-peru-homecoming' ? (
            <div className="relative w-full h-[84vh] sm:h-[100vh] flex items-center justify-center overflow-hidden transform-gpu">
              <img
                src={activeEstablishingImage.imageUrl}
                alt={activeEstablishingImage.title}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes('img.aleteia.org')) {
                    target.src = 'https://img.aleteia.org/tr:w-1600,q-85/2026/11/AMPTPN1126-pope-leo-xiv-government-palace-plaza-mayor-lima-peru-2026-000_D78H9KF.jpg';
                  } else {
                    target.src = '/images/sacred-art/faith_scholarship_peaceful_sky.jpg?v=3';
                  }
                }}
                className="w-full h-full mx-auto object-cover object-[50%_20%] brightness-[0.97] contrast-[1.05] transform-gpu"
              />
              {/* Subtle bottom gradient behind Main Story card */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-stone-950/85 to-transparent pointer-events-none" />
            </div>
          ) : (
            <div className="relative w-full h-[80vh] sm:h-[100vh] -mt-6 sm:-mt-20 flex items-center justify-center overflow-hidden transform-gpu">
              <img
                src={activeEstablishingImage.imageUrl}
                alt={activeEstablishingImage.title}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.src = 'https://images.unsplash.com/photo-1599752766954-57c001ba82cc?q=80&w=1471&auto=format&fit=crop';
                }}
                className="w-full h-full mx-auto object-cover sm:object-contain object-center pt-2 sm:pt-3 brightness-[0.99] contrast-[1.08] transform-gpu"
              />
            </div>
          )}
          {/* Luminous Eucharistic halo centered on the Blessed Sacrament */}
          <div 
            ref={haloParallaxRef}
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(251,191,36,0.28)_0%,rgba(217,119,6,0.10)_45%,transparent_72%)] will-change-transform backface-hidden"
          />
        </div>

        {/* Seamless Atmospheric Gradient Transitions from Masthead into Contents */}
        {activeEstablishingImage.id !== 'christ-the-king-main-story' && activeEstablishingImage.id !== 'first-sunday-advent-main-story' && (
          <div className="absolute inset-0 bg-stone-950/5" />
        )}
        {/* Seamless vertical gradient fade */}
        <div 
          ref={gradientOverlayRef}
          className={`absolute inset-0 pointer-events-none will-change-[opacity] ${
            activeEstablishingImage.id === 'first-sunday-advent-main-story'
              ? 'bg-transparent'
              : activeEstablishingImage.id === 'christ-the-king-main-story'
                ? 'bg-gradient-to-b from-transparent via-transparent to-black/20'
                : 'bg-gradient-to-b from-transparent via-transparent to-stone-950/80'
          }`}
        />
        {/* Symmetrical left and right vignettes to frame non-frosted scenes */}
        {activeEstablishingImage.id !== 'christ-the-king-main-story' && activeEstablishingImage.id !== 'first-sunday-advent-main-story' && (
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(12,10,9,0.35)_0%,transparent_10%,transparent_90%,rgba(12,10,9,0.35)_100%)] pointer-events-none" />
        )}
        {/* Warm altar candlelight glow extending across bottom contents with gentle parallax rise */}
        {activeEstablishingImage.id !== 'first-sunday-advent-main-story' && (
          <div 
            ref={candleGlowRef}
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(217,119,6,0.14)_0%,transparent_65%)] pointer-events-none will-change-transform" 
          />
        )}
      </div>

      {/* Foreground Container with Frosted Glass Transparency and Sacred Ambiance */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Masthead Section: Clean stacked flow on smartphone; editorial showcase on desktop */}
        <div
          onClickCapture={handleHomepageCtrlClick}
          onContextMenuCapture={handleHomepageCtrlClick}
          className={`w-full flex flex-col ${
            effectiveEstablishingImageId === 'first-sunday-advent-main-story'
              ? heroViewMode === 'dashboard'
                ? 'justify-start min-h-0 lg:min-h-[100dvh] pb-8 sm:pb-10 lg:pb-12'
                : 'justify-start min-h-0 lg:h-[100dvh] lg:overflow-hidden pb-6 sm:pb-8 lg:pb-6'
              : effectiveEstablishingImageId === 'christ-the-king-main-story'
                ? 'justify-start sm:justify-between min-h-0 sm:min-h-[100dvh] pb-4 sm:pb-4'
                : 'justify-between min-h-[calc(100dvh-74px)] sm:min-h-[92vh] lg:min-h-screen pb-3 sm:pb-10'
          }`}
        >
          {/* Sacred Top Header */}
          <Header
            currentDateStr={currentDateStr}
            liturgicalColor={currentMassReading.liturgicalColor}
            liturgicalTitle={currentMassReading.liturgicalDay}
            onOpenAngelus={() => setIsAngelusOpen(true)}
            onSelectDate={(newDate) => setCurrentDateStr(newDate)}
            activeEmblem={effectiveEmblem}
            iconStyleConfig={effectiveIconStyleConfig}
            onOpenArtViewer={handleOpenArtFromReadings}
            onOpenAdoration={() => setIsAdorationOpen(true)}
            onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            activeEstablishingImageId={effectiveEstablishingImageId}
            onSelectEstablishingImage={handleSelectEstablishingImage}
            scheduledMasthead={activeScheduledMasthead}
            heroViewMode={heroViewMode}
            onToggleHeroViewMode={() =>
              handleChangeHeroViewMode(heroViewMode === 'dashboard' ? 'broadsheet' : 'dashboard')
            }
            forceDarkBackdrop={activeDashboardBg.topIsDark}
          />

          {effectiveEstablishingImageId === 'first-sunday-advent-main-story' ? (
            /* =====================================================================
               SOUL SANCTUM HERO: CUSTOMIZABLE DAILY DASHBOARD (DEFAULT) & BROADSHEET
               ===================================================================== */
            (() => {
              const openMainStory = () => {
                setActiveCatholicArticleSourceId(featuredMastheadArticle.sourceId);
                setActiveCatholicArticleId(featuredMastheadArticle.id);
                setActiveCatholicArticleConfig(null);
                handleSelectTab('catholic-articles');
              };

              return (
                <section
                  aria-label={
                    heroViewMode === 'dashboard'
                      ? 'Soul Sanctum Customizable Daily Dashboard'
                      : 'Featured Sunday Catholic Stories'
                  }
                  className={`w-full max-w-[1420px] mx-auto px-4 sm:px-6 lg:px-8 pt-1.5 sm:pt-2 pointer-events-auto ${
                    heroViewMode === 'broadsheet' ? 'lg:flex-1 lg:min-h-0 flex flex-col' : ''
                  }`}
                >
                  {/* Clean Editorial Hairline Divider Beneath Soul Sanctum Masthead */}
                  <div
                    className={`shrink-0 border-t mb-3 ${
                      activeDashboardBg.topIsDark ? 'border-amber-200/35' : 'border-stone-300/80'
                    }`}
                    aria-hidden="true"
                  />

                  {heroViewMode === 'dashboard' ? (
                    <HeroDailyDashboard
                      currentDateStr={currentDateStr}
                      currentMassReading={currentMassReading}
                      featuredArticle={featuredMastheadArticle}
                      currentRadioStation={currentRadioStation}
                      radioStatus={radioStatus}
                      radioMuted={radioMuted}
                      favoriteRadioIds={favoriteRadioIds}
                      onSelectRadioStation={handleSelectRadioStation}
                      onToggleRadioPlay={handleToggleRadioPlay}
                      onToggleRadioMute={handleToggleRadioMute}
                      onToggleRadioFavorite={handleToggleRadioFavorite}
                      onSelectTab={handleSelectTab}
                      onOpenAdoration={() => setIsAdorationOpen(true)}
                      onOpenVaticanNews={(articleId) => {
                        setActiveVaticanArticleId(articleId || null);
                        handleSelectTab('vatican-news');
                      }}
                      onOpenArticleInSection={(sourceId, articleId, config) => {
                        setActiveCatholicArticleSourceId(sourceId);
                        setActiveCatholicArticleId(articleId);
                        setActiveCatholicArticleConfig(config || null);
                        handleSelectTab('catholic-articles');
                      }}
                      backgroundId={dashboardBgId}
                      onSelectBackground={handleSelectDashboardBg}
                    />
                  ) : (
                    /* 1 Expansive Main Story (~74%) + 3 Equal-Height Other Stories (~26%) Fitted Inside Hero Viewport */
                    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2.75fr)_minmax(270px,1fr)] xl:grid-cols-[minmax(0,2.85fr)_minmax(295px,1fr)] gap-4 lg:gap-5 xl:gap-6 items-stretch lg:flex-1 lg:min-h-0">
                    {/* MAIN STORY — LARGE COMMANDING FEATURE */}
                    <article className="group rounded-xl overflow-hidden bg-white border border-[#DCCFC2]/90 hover:border-[#7A5D47]/80 shadow-[0_14px_40px_rgba(38,22,12,0.20)] transition-colors flex flex-col lg:h-full lg:min-h-0">
                      <button
                        type="button"
                        onClick={openMainStory}
                        className={`relative w-full aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-0 overflow-hidden block text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#593824] ${
                          featuredMastheadArticle.imageFit === 'contain' ? 'bg-[#0B0806]' : 'bg-[#24140B]'
                        }`}
                        title={`Read "${featuredMastheadArticle.title}"`}
                      >
                        {featuredMastheadArticle.imageFit === 'contain' && (
                          <img
                            src={featuredMastheadArticle.imageUrl || '/images/sunday-stories/advent-main-story.jpg?v=3'}
                            alt=""
                            aria-hidden="true"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-30 pointer-events-none"
                          />
                        )}
                        <img
                          src={featuredMastheadArticle.imageUrl || '/images/sunday-stories/advent-main-story.jpg?v=3'}
                          alt={
                            featuredMastheadArticle.imageCredit
                              ? `${featuredMastheadArticle.title} — ${featuredMastheadArticle.imageCredit}`
                              : featuredMastheadArticle.title
                          }
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className={`absolute inset-0 w-full h-full ${
                            featuredMastheadArticle.imageFit === 'contain'
                              ? 'object-contain object-center'
                              : `object-cover ${featuredMastheadArticle.imagePosition || 'object-[50%_20%]'}`
                          } group-hover:scale-[1.015] transition-transform duration-500 ease-out`}
                        />
                      </button>

                      {featuredMastheadArticle.imageCredit && (
                        <div className="shrink-0 px-4 sm:px-5 lg:px-6 xl:px-8 py-1.5 bg-[#FAF6F0] border-b border-[#EFE8E0] flex items-center justify-end">
                          <p className="font-serif italic text-[11px] sm:text-[11.5px] text-[#6B5744] text-right leading-snug">
                            {featuredMastheadArticle.imageCredit}
                          </p>
                        </div>
                      )}

                      <div className="shrink-0 p-4 sm:p-5 lg:px-6 lg:py-4 xl:px-8 xl:py-5 flex flex-col justify-between gap-2.5 lg:gap-3 bg-white">
                        <div className="space-y-1.5 sm:space-y-2">
                          <div className="font-cinzel text-[10.5px] font-bold tracking-[0.2em] uppercase text-[#8A6522]">
                            Main Story · {featuredMastheadArticle.sourceName}
                          </div>

                          <h2
                            onClick={openMainStory}
                            className="font-serif text-xl sm:text-2xl lg:text-[28px] xl:text-[34px] font-bold text-[#2C190E] group-hover:text-[#8A5A2B] leading-[1.12] tracking-tight text-balance cursor-pointer transition-colors"
                          >
                            {featuredMastheadArticle.title}
                          </h2>

                          <p className="font-serif text-[14px] sm:text-[14.5px] lg:text-[clamp(12.5px,1.08vw,15.5px)] text-slate-700 leading-relaxed line-clamp-2">
                            {featuredMastheadArticle.summary}
                          </p>

                          <p className="font-serif italic text-xs sm:text-[13.5px] xl:text-[14.5px] text-slate-500 pt-0.5">
                            by {featuredMastheadArticle.author}
                            {featuredMastheadArticle.publishedDate ? ` · ${featuredMastheadArticle.publishedDate}` : ''}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-[#EFE8E0] flex items-center justify-end gap-3">
                          <button
                            type="button"
                            onClick={openMainStory}
                            className="inline-flex items-center justify-center min-h-[38px] px-5 py-2 rounded-lg bg-[#3A2113] hover:bg-[#21120A] text-white font-cinzel text-[11px] font-bold tracking-[0.14em] uppercase transition-colors shadow-xs cursor-pointer"
                            title="Read this full story in Catholic Articles"
                          >
                            Read Full Story
                          </button>
                        </div>
                      </div>
                    </article>

                    {/* THREE OTHER STORIES — TOP OF ARTICLE 1 LEVEL WITH MAIN STORY; ALL THREE EQUAL; BOTTOM OF ARTICLE 3 LEVEL WITH MAIN STORY */}
                    <nav
                      aria-label="Other Articles"
                      className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 lg:grid-rows-3 lg:h-full lg:min-h-0 gap-4 lg:gap-3.5 xl:gap-4 items-stretch"
                    >
                      {HERO_RIGHT_ARTICLES.map((item) => {
                        const posClass =
                          item.imagePosition === 'object-bottom'
                            ? 'object-bottom'
                            : item.imagePosition === 'object-top'
                              ? 'object-top'
                              : 'object-center';
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveCatholicArticleSourceId(item.sourceId);
                              setActiveCatholicArticleId(item.id);
                              setActiveCatholicArticleConfig(item);
                              handleSelectTab('catholic-articles');
                            }}
                            title={`Read "${item.title}" in Catholic Articles (${item.sourceName})`}
                            className="group w-full lg:h-full lg:min-h-0 text-left rounded-xl overflow-hidden bg-white border border-[#DCCFC2]/90 hover:border-[#7A5D47]/80 shadow-[0_14px_40px_rgba(38,22,12,0.18)] flex flex-col cursor-pointer transition-colors"
                          >
                            {/* Flush Edge-to-Edge Image — Equal Height Across All Three Cards */}
                            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-0 overflow-hidden bg-amber-950/10">
                              <img
                                src={item.imageUrl || '/images/sunday-stories/advent-watch-for-him.jpg'}
                                alt={item.title}
                                decoding="async"
                                referrerPolicy="no-referrer"
                                className={`absolute inset-0 w-full h-full object-cover ${posClass} group-hover:scale-[1.03] transition-transform duration-300`}
                              />
                            </div>

                            {/* Story Headline & Metadata — Uniform Fixed Height on Desktop */}
                            <div className="min-w-0 shrink-0 flex flex-col justify-center gap-0.5 px-3.5 py-2.5 lg:px-3.5 lg:py-2 xl:px-4 xl:py-2.5 lg:h-[78px] xl:h-[86px] bg-white">
                              <span className="font-cinzel text-[9px] xl:text-[9.5px] font-bold tracking-[0.15em] uppercase text-[#8A6522] leading-tight truncate">
                                {item.sourceName}
                              </span>
                              <h3 className="font-serif text-[13px] xl:text-[14.5px] font-bold text-[#2C190E] group-hover:text-[#8A5A2B] leading-[1.2] line-clamp-2 transition-colors">
                                {item.title}
                              </h3>
                              <span className="font-serif italic text-[11px] xl:text-[11.5px] text-slate-500 group-hover:text-slate-700 leading-tight truncate transition-colors">
                                {item.byline}{item.publishedDate ? ` · ${item.publishedDate}` : ''}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </nav>
                  </div>
                  )}
                </section>
              );
            })()
          ) : (
            <>
              {/* Smartphone-Only Full-Width Uncropped Christ the King Artwork over Frosted Glass Backdrop */}
              {effectiveEstablishingImageId === 'christ-the-king-main-story' && (
                <div className="sm:hidden relative w-full overflow-hidden select-none shadow-[0_8px_28px_rgba(0,0,0,0.28)]">
                  <img
                    src={activeEstablishingImage.imageUrl}
                    alt={activeEstablishingImage.title}
                    decoding="async"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.src.includes('niepokalanow_white_host_sanctuary.jpg')) {
                        target.src = '/images/sacred-art/niepokalanow_white_host_sanctuary.jpg';
                      }
                    }}
                    className="w-full h-auto block brightness-[1.01] contrast-[1.04]"
                  />
                </div>
              )}

              {/* Lower Masthead: Transferred Motto & Liturgical Day + Right-Side Article Links + Main Story Card */}
              <div className={effectiveEstablishingImageId === 'christ-the-king-main-story' ? 'w-full mt-2.5 sm:mt-auto flex flex-col' : 'w-full flex flex-col'}>
                {(() => {
                  const showClassicLeftMotto =
                    effectiveEstablishingImageId === 'christ-the-king-main-story' &&
                    (!activeScheduledMasthead || activeScheduledMasthead.layoutVariant === 'classic-split');
                  const cleanLiturgicalTitle = currentMassReading.liturgicalDay.replace(/\s*\(Blessed Virgin Mary on Saturday\)/gi, '').trim();
                  const splitParts = cleanLiturgicalTitle.includes(' / ')
                    ? cleanLiturgicalTitle.split(' / ').map((p) => p.trim()).filter(Boolean)
                    : [cleanLiturgicalTitle];
                  const uniqueTitleParts = splitParts.filter(
                    (part, idx) => splitParts.findIndex((p) => p.toLowerCase() === part.toLowerCase()) === idx
                  );
                  const isChristTheKingTitle = /^solemnity of our lord jesus christ,\s*king of the universe$/i.test(cleanLiturgicalTitle);
                  const mainTitlePart = isChristTheKingTitle
                    ? 'Solemnity of Our Lord Jesus Christ'
                    : uniqueTitleParts[0] || cleanLiturgicalTitle;
                  const memorialPart = isChristTheKingTitle
                    ? 'King of the Universe'
                    : uniqueTitleParts.length > 1
                      ? uniqueTitleParts.slice(1).join(' / ')
                      : null;
                  const mottoText = activeScheduledMasthead?.mottoText || 'Pray without ceasing.';
                  const mottoCitation = activeScheduledMasthead?.mottoCitation || '1 Thessalonians 5:17';

                  return (
                    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 mb-3 sm:mb-3 md:mb-4 lg:mb-6 xl:mb-8 pointer-events-auto">
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3.5 sm:gap-6">
                        {showClassicLeftMotto ? (
                          <div className="pl-0 sm:pl-[64px] xl:pl-[74px] 2xl:pl-[84px] max-w-md sm:max-w-[380px] mx-auto sm:mx-0 text-center sm:text-left">
                            <div className="flex flex-row sm:flex-col items-baseline justify-center sm:items-start gap-x-2 flex-wrap">
                              <span className="sanctum-masthead-text text-sm sm:text-lg md:text-xl text-white [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.98))_drop-shadow(0_2px_8px_rgba(0,0,0,0.92))]">
                                {mottoText}
                              </span>
                              <span className="sanctum-masthead-text oldstyle-nums text-xs sm:text-base md:text-[17px] text-[#E8C55A] [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.98))_drop-shadow(0_2px_6px_rgba(0,0,0,0.95))] sm:mt-0.5">
                                {mottoCitation}
                              </span>
                            </div>

                            <div className="flex flex-col items-center sm:items-start gap-0.5 text-center sm:text-left pt-1 sm:pt-2">
                              <span className="sanctum-masthead-text text-xs sm:text-sm text-amber-100/95 sm:text-white leading-snug [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.98))_drop-shadow(0_2px_8px_rgba(0,0,0,0.92))]">
                                {mainTitlePart}
                              </span>
                              {memorialPart && (
                                <span className="sanctum-masthead-text text-xs sm:text-sm text-amber-100/95 sm:text-white leading-snug [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.98))_drop-shadow(0_2px_8px_rgba(0,0,0,0.92))]">
                                  {memorialPart}
                                </span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="hidden sm:block" aria-hidden="true" />
                        )}

                        {/* Right-Side Featured Catholic Articles Column */}
                        <nav
                          aria-label="Featured Catholic Articles"
                          className="w-full max-w-md sm:max-w-[330px] md:max-w-[360px] lg:max-w-[400px] xl:max-w-[420px] mx-auto sm:mx-0 sm:ml-auto sm:mr-2 lg:mr-6 xl:mr-10 rounded-xl bg-[#2B1A0F]/46 sm:bg-[#2B1A0F]/38 border border-amber-300/40 backdrop-blur-[4px] shadow-[0_8px_28px_rgba(0,0,0,0.38)] px-4 py-3 sm:px-5 sm:py-3.5"
                        >
                          <div className="divide-y divide-amber-200/20">
                            {HERO_RIGHT_ARTICLES.map((item, idx) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveCatholicArticleSourceId(item.sourceId);
                                  setActiveCatholicArticleId(item.id);
                                  setActiveCatholicArticleConfig(item);
                                  handleSelectTab('catholic-articles');
                                }}
                                title={`Read "${item.title}" in Catholic Articles (${item.sourceName})`}
                                className={`group w-full text-left flex items-start gap-3 cursor-pointer transition-colors ${
                                  idx === 0 ? 'pb-2.5 sm:pb-3' : idx === HERO_RIGHT_ARTICLES.length - 1 ? 'pt-2.5' : 'py-2.5'
                                }`}
                              >
                                {item.imageUrl && (
                                  <div className="w-20 h-16 shrink-0 rounded-md overflow-hidden bg-stone-900 border border-amber-200/25">
                                    <img
                                      src={item.imageUrl}
                                      alt={item.title}
                                      decoding="async"
                                      referrerPolicy="no-referrer"
                                      className={`w-full h-full object-cover ${item.imagePosition || 'object-center'}`}
                                    />
                                  </div>
                                )}
                                <div className="min-w-0 flex-1">
                                  <span
                                    className={`block font-serif text-white group-hover:text-amber-200 transition-colors [filter:drop-shadow(0_1px_3px_rgba(0,0,0,0.95))] ${
                                      item.isLead
                                        ? 'text-[16px] sm:text-[17px] font-bold leading-[1.24] tracking-tight'
                                        : 'text-[13px] sm:text-[13.5px] md:text-[14px] font-semibold leading-snug text-amber-50/95'
                                    }`}
                                  >
                                    {item.title}
                                  </span>
                                  <span
                                    className={`block font-serif italic text-amber-200/95 group-hover:text-amber-100 transition-colors [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.92))] ${
                                      item.isLead
                                        ? 'text-[12px] mt-1'
                                        : 'text-[11px] sm:text-[11.5px] mt-0.5 text-amber-200/85'
                                    }`}
                                  >
                                    {item.byline}{item.publishedDate ? ` · ${item.publishedDate}` : ''}
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </nav>
                      </div>
                    </div>
                  );
                })()}

                {/* Main Story: Featured Catholic Article Masthead Dispatch */}
                <div className={`max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 pt-0 ${
                  effectiveEstablishingImageId === 'christ-the-king-main-story'
                    ? 'mt-0'
                    : effectiveEstablishingImageId === 'our-lady-monstrance-connors'
                      ? 'mt-3 sm:mt-6 md:mt-8 lg:mt-10'
                      : 'sm:mt-64 md:mt-72 lg:mt-80'
                }`}>
                <div className={`w-full max-w-4xl mx-auto rounded-xl text-amber-100 transition-all text-center ${
                  effectiveEstablishingImageId === 'christ-the-king-main-story'
                    ? 'bg-[#2B1A0F]/32 sm:bg-[#2B1A0F]/22 hover:bg-[#2B1A0F]/36 border border-amber-300/45 sm:border-amber-400/50 hover:border-amber-300 backdrop-blur-md sm:backdrop-blur-[2px] shadow-[0_8px_32px_rgba(0,0,0,0.32)] py-3 px-3.5 sm:py-4 sm:px-7 space-y-1.5 sm:space-y-2'
                    : 'bg-black/30 sm:bg-black/40 hover:bg-black/50 border border-amber-500/45 hover:border-amber-400 backdrop-blur-[2px] shadow-[0_12px_40px_rgba(0,0,0,0.55)] py-3.5 px-4 sm:py-5 sm:px-8 space-y-2 sm:space-y-2.5'
                }`}>
                  <div className="flex items-center justify-center gap-2">
                    <span className="font-cinzel text-[10px] sm:text-xs font-bold tracking-[0.18em] sm:tracking-[0.25em] uppercase text-amber-300 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
                      CATHOLIC ARTICLES • {featuredMastheadArticle.sourceName}
                    </span>
                  </div>
                  
                  {/* Full Lead Headline */}
                  <h2 
                    onClick={() => {
                      setActiveCatholicArticleSourceId(featuredMastheadArticle.sourceId);
                      setActiveCatholicArticleId(featuredMastheadArticle.id);
                      handleSelectTab('catholic-articles');
                    }}
                    className="font-serif text-[19px] sm:text-2xl md:text-3xl font-extrabold text-white hover:text-amber-200 leading-snug max-w-4xl mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.98)] tracking-tight cursor-pointer transition-colors"
                  >
                    {featuredMastheadArticle.title}
                  </h2>

                  {/* Subtitle & Call to Action */}
                  <p className="text-[12.5px] sm:text-sm md:text-base text-stone-100 font-serif italic max-w-4xl mx-auto leading-relaxed pt-0.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                    {featuredMastheadArticle.summary}
                  </p>

                  <div className="pt-1.5 sm:pt-2 flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-2.5 md:gap-3">
                    <div className="hidden md:block" aria-hidden="true" />
                    <span className="text-[11px] sm:text-xs font-serif text-amber-200/90 text-center">
                      by {featuredMastheadArticle.author}
                      {featuredMastheadArticle.publishedDate ? ` · ${featuredMastheadArticle.publishedDate}` : ''}
                    </span>
                    <div className="w-full md:w-auto flex justify-center md:justify-self-end">
                      <button
                        onClick={() => {
                          setActiveCatholicArticleSourceId(featuredMastheadArticle.sourceId);
                          setActiveCatholicArticleId(featuredMastheadArticle.id);
                          handleSelectTab('catholic-articles');
                        }}
                        className="inline-flex items-center justify-center min-h-[40px] px-5 py-1.5 sm:px-5 sm:py-2 rounded-lg bg-[#A67C52] hover:bg-[#966B43] border border-[#C49B6E]/60 text-amber-50 font-cinzel text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-all shadow-[0_4px_18px_rgba(166,124,82,0.4)] hover:scale-102 cursor-pointer"
                        title="Read this full story in Catholic Articles"
                      >
                        <span>Read Full Story</span>
                      </button>
                    </div>
                  </div>
                </div>
                {effectiveEstablishingImageId !== 'our-lady-monstrance-connors' &&
                  (featuredMastheadArticle.imageCredit || activeEstablishingImage.creditShort) && (
                  <div className="max-w-4xl mx-auto mt-1.5 px-1 sm:px-2 text-center sm:text-right">
                    <span className="text-[10px] sm:text-[11px] font-cinzel tracking-wider uppercase text-amber-100/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
                      Credit: {featuredMastheadArticle.imageCredit || activeEstablishingImage.creditShort}
                    </span>
                  </div>
                )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Main Body Layout (clicking empty margins while reading/praying gradually reveals the Masthead & Main Story; Ctrl+click on Index background margins smoothly parallax-glides to Divine Office) */}
        <div
          onClick={handleMainBodyMarginClick}
          onClickCapture={handleIndexBackgroundCtrlClick}
          onContextMenuCapture={handleIndexBackgroundCtrlClick}
          className="flex-1 w-full mx-auto flex flex-col items-center transition-all duration-300"
        >
          {/* Seamless Lower Content Container (inherits full-bleed editorial backdrop with no horizontal seam on default Transparent White; preserves custom tinted frosted panels when selected or on photo backdrops) */}
          <div
            className={`w-full flex-1 ${
              effectiveEstablishingImageId === 'first-sunday-advent-main-story' &&
              bgColor === 'transparent-white'
                ? 'bg-transparent'
                : `backdrop-blur-md md:backdrop-blur-2xl ${activeBgColor.containerClass}`
            } pt-6 sm:pt-10 pb-20 sm:pb-28 px-3 sm:px-6 lg:px-12 text-[#1C120A] transition-[background-color,border-color,box-shadow] duration-300`}
          >
            <div className={`w-full mx-auto transition-all duration-300 ${
              activeTab === 'catholic-ai' ? 'max-w-none px-2 sm:px-4 lg:px-6' : 'max-w-7xl'
            }`}>
              {/* Dual Column Container: Left Navigation Index + Centered Main View */}
              <div 
                ref={mainContentRef}
                id="main-content-area"
                className="w-full flex flex-col md:flex-row gap-4 sm:gap-6 lg:gap-8 items-start justify-center transition-all duration-300"
              >
            
            {/* Left-Side Liturgical Menu */}
            <div className="shrink-0 md:self-stretch transition-all duration-300">
              <Navigation
                activeTab={activeTab}
                onSelectTab={(tab) => {
                  handleSelectTab(tab);
                }}
                onOpenNotifications={() => setIsNotificationsOpen(true)}
                bgColor={bgColor}
                onSelectBgColor={handleSelectBgColor}
                activeNovenasCount={2}
                isMobileOpen={isMobileMenuOpen}
                onOpenMobile={() => setIsMobileMenuOpen(true)}
                onCloseMobile={() => setIsMobileMenuOpen(false)}
                onOpenAdoration={() => setIsAdorationOpen(true)}
                onOpenAngelus={() => setIsAngelusOpen(true)}
                scrollIndexToTopSignal={indexScrollToTopSignal}
              />
            </div>

            {/* Main Content Area */}
            <main
              ref={mainViewRef}
              className={`flex-1 w-full min-w-0 transition-all duration-300 ${
                activeTab === 'catholic-ai' ? 'max-w-full' : 'max-w-4xl'
              }`}
            >

            {/* 1. Mass Readings */}
            {activeTab === 'readings' && (
              <DailyMassReadingsView
                reading={currentMassReading}
                onSelectDate={(date) => setCurrentDateStr(date)}
                onOpenArtViewer={handleOpenArtFromReadings}
                onSelectTab={handleSelectTab}
                isSaturdayAnticipatedTime={isSaturdayAnticipatedTime}
                saturdayDateStr={isSaturdayAnticipatedTime ? getCalendarTodayDateStr() : undefined}
                anticipatedSundayDateStr={isSaturdayAnticipatedTime ? getTomorrowLocalDateStr() : undefined}
              />
            )}

            {/* 2. Saint of the Day */}
            {activeTab === 'saints' && (
              <SaintOfTheDayView
                currentMonth={parseInt(currentDateStr.split('-')[1], 10)}
                currentDay={parseInt(currentDateStr.split('-')[2], 10)}
              />
            )}

            {/* 3. Catechism of the Catholic Church & Magisterium */}
            {activeTab === 'catechism' && (
              <CatechismView
                currentReading={currentMassReading}
                currentDateStr={currentDateStr}
                onSelectDate={(newDate) => setCurrentDateStr(newDate)}
              />
            )}

            {/* Magisterium AI (Official Church Teaching, CCC, Canon Law & Councils) */}
            {activeTab === 'magisterium-ai' && (
              <MagisteriumAIView
                onOpenCatholicAI={() => handleSelectTab('catholic-ai')}
              />
            )}

            {/* Catholic AI Assistant (Scripture, Catechism, Tradition & Patristics Research) */}
            {activeTab === 'catholic-ai' && <CatholicAIAssistantView />}

            {/* 4. Divine Office (Liturgy of the Hours) */}
            {activeTab === 'divine-office' && (
              <div
                className={
                  isDivineOfficeParallaxEntering
                    ? 'sanctum-divine-office-parallax-enter'
                    : undefined
                }
              >
                <DivineOfficeView currentDateStr={currentDateStr} />
              </div>
            )}

            {/* Catholic Bibles (73-Book In-App Bibles & Modern Catholic Translations) */}
            {activeTab === 'catholic-bibles' && <CatholicBiblesView />}

            {/* 6. Visio Divina */}
            {activeTab === 'visio-divina' && (
              <VisioDivinaView
                onOpenArtViewer={handleOpenArtFromReadings}
              />
            )}



            {/* Quotations */}
            {activeTab === 'quotations' && <QuotationsView />}

            {/* In-App Spiritual Books Reader */}
            {activeTab === 'spiritual-books' && <SpiritualBooksReaderView />}

            {/* Catholic Podcasts Hub */}
            {activeTab === 'catholic-podcasts' && (
              <CatholicPodcastsView 
                currentPlayingEpisode={currentPlayingEpisode}
                isPlaying={isPlayingPodcast}
                onPlayEpisode={handlePlayPodcast}
                onPauseEpisode={handlePausePodcast}
                onOpenDetailsModal={(ep) => setPodcastModalEpisode(ep)}
              />
            )}

            {/* Global Catholic Radio Live Broadcasts */}
            {activeTab === 'catholic-radio' && (
              <CatholicRadioView
                currentStation={currentRadioStation}
                playbackStatus={radioStatus}
                playbackError={radioError}
                volume={radioVolume}
                isMuted={radioMuted}
                favoriteStationIds={favoriteRadioIds}
                favoriteStationsMap={favoriteRadioMap}
                onSelectStation={handleSelectRadioStation}
                onTogglePlay={handleToggleRadioPlay}
                onRetryStation={handleRetryRadio}
                onVolumeChange={handleRadioVolumeChange}
                onToggleMute={handleToggleRadioMute}
                onToggleFavorite={handleToggleRadioFavorite}
              />
            )}

            {/* Catholic Cinema: Documentaries & Classic Movies Player */}
            {activeTab === 'catholic-cinema' && (
              <CatholicCinemaView
                onPlaybackStart={() => {
                  if (isPlayingPodcast) {
                    handlePausePodcast();
                  }
                  if (radioStatus === 'playing' || radioStatus === 'connecting') {
                    handlePauseRadio();
                  }
                  SacredReader.stop();
                }}
              />
            )}

            {/* Fio.fm Official Catholic Audio Hub */}
            {activeTab === 'fio-audio' && (
              <FioAudioView
                onStopSanctumAudio={() => {
                  if (isPlayingPodcast) {
                    handlePausePodcast();
                  }
                  if (radioStatus === 'playing' || radioStatus === 'connecting') {
                    handlePauseRadio();
                  }
                  SacredReader.stop();
                }}
                onOpenRadio={() => handleSelectTab('catholic-radio')}
                onOpenPodcasts={() => handleSelectTab('catholic-podcasts')}
              />
            )}

            {/* Worldwide Holy Mass and Vatican Livestreams Video Player */}
            {activeTab === 'live-mass' && (
              <HolyMassLivePlayerView 
                currentReading={currentMassReading}
              />
            )}

            {/* Nearby Mass, Confession & Adoration Finder */}
            {activeTab === 'parish-finder' && <ParishFinderView />}

            {/* Virtual Pilgrimages to Catholic Sacred Sites */}
            {activeTab === 'virtual-pilgrimage' && <VirtualPilgrimageView />}

            {/* 7. Vatican News */}
            {activeTab === 'vatican-news' && (
              <div className="max-w-4xl mx-auto space-y-6 pb-12">
                <CatholicNewsView 
                  currentDateStr={currentDateStr}
                  initialArticleId={activeVaticanArticleId}
                  onClearInitialArticle={() => setActiveVaticanArticleId(null)}
                  onSelectDate={(newDate) => setCurrentDateStr(newDate)}
                />
              </div>
            )}

            {/* Faithflix — Published Soul Sanctum Catholic Reels */}
            {activeTab === 'faithflix' && (
              <FaithflixView
                onPlaybackStart={() => {
                  if (isPlayingPodcast) {
                    handlePausePodcast();
                  }
                  if (radioStatus === 'playing' || radioStatus === 'connecting') {
                    handlePauseRadio();
                  }
                  SacredReader.stop();
                }}
              />
            )}

            {/* Catholic Articles (15 Catholic RSS Feeds) */}
            {activeTab === 'catholic-articles' && (
              <CatholicArticlesView
                initialSourceId={activeCatholicArticleSourceId}
                initialArticleId={activeCatholicArticleId}
                initialArticleConfig={activeCatholicArticleConfig}
                onClearInitialArticle={() => {
                  setActiveCatholicArticleSourceId(null);
                  setActiveCatholicArticleId(null);
                  setActiveCatholicArticleConfig(null);
                }}
              />
            )}

            {/* Catholic Social (EWTN, Facebook, Instagram & Christendom) */}
            {activeTab === 'catholic-social' && (
              <CatholicSocialView />
            )}

            {/* 8. Catholic Glossary */}
            {activeTab === 'catholic-glossary' && <CatholicTermView />}

            {/* 9. Treasury of Prayers */}
            {activeTab === 'treasury-prayers' && (
              <PrayerWallAndTreasuryView initialSection="treasury" />
            )}

            {/* 10. Rosary and Chaplet */}
            {activeTab === 'rosary' && <RosaryAndChapletView />}

            {/* Eucharistic Miracles */}
            {activeTab === 'eucharistic-miracles' && (
              <EucharisticCatechismView initialSection="miracles" />
            )}

            {/* Marian Messages and Apparitions */}
            {activeTab === 'medjugorje' && <MarianApparitionsView />}

            {/* Catholic Prophecy & End Times Archive */}
            {activeTab === 'catholic-prophecy' && <CatholicProphecyView />}

            {/* Catholic Warfare — Spiritual Combat & Armor of God */}
            {activeTab === 'catholic-warfare' && <CatholicWarfareView />}

            {/* Catholic Apologetics — Heresies, Controversies & Magisterial Resolutions */}
            {activeTab === 'apologetics' && <CatholicApologeticsView />}

            {/* Doctors of the Church — All 38 Universal Teachers (1298–2025) */}
            {activeTab === 'doctors-of-the-church' && <DoctorsOfTheChurchView />}

            {/* 11. Novena Tracker */}
            {activeTab === 'novenas' && (
              <NovenaTrackerView currentDateStr={currentDateStr} />
            )}

            {/* Catholic Confraternities — Rosary, Brown Scapular, Miraculous Medal & Three Hail Marys */}
            {activeTab === 'confraternities' && <CatholicConfraternitiesView />}

            {/* 12. Church Calendar */}
            {activeTab === 'calendar' && (
              <ChurchCalendarView
                selectedDateStr={currentDateStr}
                onSelectDate={(d) => {
                  setCurrentDateStr(d);
                  handleSelectTab('readings');
                }}
                onOpenCebuParishes={() => setIsCebuParishesOpen(true)}
              />
            )}

            {/* Church History Timeline and Global Catholic Infographics */}
            {activeTab === 'church-history' && <ChurchHistoryInfographicView />}

            {/* 13. Bible Study (commentary) */}
            {activeTab === 'bible-study' && (
              <CommentaryView
                currentGospelCitation={currentMassReading.gospel.citation}
                currentReading={currentMassReading}
                onSelectDate={(date) => setCurrentDateStr(date)}
              />
            )}

            {/* Bible Verse and Passage Memorization Flashcards Tool */}
            {activeTab === 'bible-flashcards' && <BibleFlashcardsView />}

            {/* 14. Sacred Art Gallery */}
            {activeTab === 'sacred-art' && (
              <SacredArtView initialArtId={selectedArtId} />
            )}

            {/* 15. Prayer Requests */}
            {activeTab === 'prayer-requests' && (
              <PrayerWallAndTreasuryView initialSection="wall" />
            )}

            {/* 16. In Memoriam (Deceased Priests, Former Seminarians & Laity) */}
            {activeTab === 'in-memoriam' && <InMemoriamView />}

            {/* 17. Catholic Links */}
            {activeTab === 'catholic-links' && <CatholicLinksView />}

            {/* 17. Spiritual Checklist (Bottom of Index) */}
            {activeTab === 'piety-dashboard' && (
              <PersonalPietyDashboard
                currentDateStr={currentDateStr}
                onOpenCebuParishes={() => setIsCebuParishesOpen(true)}
                onOpenAngelus={() => setIsAngelusOpen(true)}
                onOpenAdoration={() => setIsAdorationOpen(true)}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  </div>

        {/* Reverent Catholic Footer */}
        <footer className="bg-stone-950/85 backdrop-blur-xl text-stone-300 border-t border-amber-500/20 pt-10 pb-24 sm:py-16 text-xs shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <button 
                  onClick={() => setIsAdorationOpen(true)}
                  className={`w-11 h-11 flex items-center justify-center text-amber-200 text-xl shadow-md transition-all duration-300 hover:scale-105 cursor-pointer bg-[#120A05] ${activeColorTheme.bgGradient} ${activeFrame.previewClass} overflow-hidden border border-[#8B5A2B]/70 shrink-0 mt-0.5`}
                  title="Soul Sanctum Altar"
                >
                  {currentEmblem.id === 'eucharist-monstrance' ? (
                    <GoldenMonstranceIcon className="w-7 h-7 drop-shadow-md text-amber-200" />
                  ) : currentEmblem.id === 'mary-blessed-sacrament' ? (
                    <MaryAndBlessedSacramentIcon className="w-7 h-7 drop-shadow-md text-amber-200" />
                  ) : (
                    <span>{currentEmblem.symbol}</span>
                  )}
                </button>
                <div className="space-y-1.5 min-w-0">
                  <div className="relative inline-block">
                    <div 
                      className="absolute -inset-x-3 -inset-y-1 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.4)_0%,rgba(245,158,11,0.18)_45%,transparent_75%)] blur-md pointer-events-none -z-10" 
                      aria-hidden="true" 
                    />
                    <span className="sr-only">Soul Sanctum</span>
                    <img
                      src="/images/soul-sanctum-masthead-gold.png?v=8"
                      alt="Soul Sanctum"
                      width={1415}
                      height={152}
                      draggable={false}
                      className="h-[22px] sm:h-[26px] w-auto object-contain object-left [filter:drop-shadow(0_0_10px_rgba(251,191,36,0.55))]"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs sm:text-sm text-stone-300 font-serif-sacred whitespace-normal sm:whitespace-nowrap leading-relaxed">
                      Faith is to believe what you do not yet see; the reward for this faith is to see what you believe.
                    </p>
                    <p className="text-xs font-serif-sacred font-bold text-[#D4AF37] text-left">
                      St. Augustine
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Footer Navigation Links */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-3.5 text-stone-300 font-serif-sacred text-center">
              {/* 1. Holy Mass Live */}
              <button 
                onClick={() => handleSelectTab('live-mass')} 
                className="hover:text-amber-300 cursor-pointer transition-colors"
              >
                Holy Mass Live
              </button>
              <span>•</span>



              {/* 3. Treasury of Prayers */}
              <button 
                onClick={() => handleSelectTab('treasury-prayers')} 
                className="hover:text-amber-300 cursor-pointer transition-colors"
              >
                Treasury of Prayers
              </button>
              <span>•</span>

              {/* 4. The Angelus */}
              <button 
                onClick={() => setIsAngelusOpen(true)} 
                className="hover:text-amber-300 cursor-pointer transition-colors"
              >
                The Angelus
              </button>
              <span>•</span>

              {/* 5. Catholic Podcasts */}
              <button 
                onClick={() => handleSelectTab('catholic-podcasts')} 
                className="hover:text-amber-300 cursor-pointer transition-colors"
              >
                Catholic Podcasts
              </button>
              <span>•</span>

              {/* 5a. Catholic Radio */}
              <button 
                onClick={() => handleSelectTab('catholic-radio')} 
                className="hover:text-amber-300 cursor-pointer transition-colors"
              >
                Catholic Radio
              </button>
              <span>•</span>

              {/* 5aa. Catholic Cinema */}
              <button 
                onClick={() => handleSelectTab('catholic-cinema')} 
                className="hover:text-amber-300 cursor-pointer transition-colors"
              >
                Catholic Cinema
              </button>
              <span>•</span>

              {/* 5b. Fio.fm Audio */}
              <button 
                onClick={() => handleSelectTab('fio-audio')} 
                className="hover:text-amber-300 cursor-pointer transition-colors"
              >
                Fio.fm Audio
              </button>
              <span>•</span>

              {/* 5c. Magisterium AI */}
              <button 
                onClick={() => handleSelectTab('magisterium-ai')} 
                className="hover:text-amber-300 cursor-pointer transition-colors"
              >
                Magisterium AI
              </button>
              <span>•</span>

              {/* 6. Prayer Requests */}
              <button 
                onClick={() => handleSelectTab('prayer-requests')} 
                className="hover:text-amber-300 cursor-pointer transition-colors"
              >
                Prayer Requests
              </button>
              <span>•</span>

              {/* 7. Daily Reminders */}
              <button 
                onClick={() => setIsNotificationsOpen(true)} 
                className="hover:text-amber-300 cursor-pointer transition-colors"
              >
                Daily Reminders
              </button>
              <span>•</span>

              {/* 8. Holy Mass and Confession Schedules */}
              <button 
                onClick={() => setIsCebuParishesOpen(true)} 
                className="hover:text-amber-300 cursor-pointer transition-colors"
              >
                Holy Mass and Confession Schedules
              </button>
              <span>•</span>

              {/* 9. Contact */}
              <button
                type="button"
                onClick={() => setShowContactEmail((prev) => !prev)}
                className="hover:text-[#FFD700] transition-colors cursor-pointer text-[#D4AF37] font-medium"
              >
                Contact
              </button>

              {showContactEmail && (
                <div className="w-full pt-1 flex items-center justify-center">
                  <a
                    href="mailto:justdust_sd@yahoo.com"
                    className="text-xs sm:text-sm font-serif-sacred text-white hover:underline transition-all"
                  >
                    justdust_sd@yahoo.com
                  </a>
                </div>
              )}
            </div>
          </div>
        </footer>

      </div>

      {/* Global Modals */}
      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />

      <AngelusModal
        isOpen={isAngelusOpen}
        onClose={() => setIsAngelusOpen(false)}
      />

      <SanctumAdorationModal
        isOpen={isAdorationOpen}
        onClose={() => setIsAdorationOpen(false)}
        activeImageId={activeEstablishingImageId}
        onSelectImage={handleSelectEstablishingImage}
      />

      <CebuParishesModal
        isOpen={isCebuParishesOpen}
        onClose={() => setIsCebuParishesOpen(false)}
      />

      {/* PWA Offline Connectivity Indicator */}
      <OfflineIndicator />

      {/* Global Catholic Radio Floating Bottom Player Bar */}
      {currentRadioStation && !currentPlayingEpisode && (
        <CatholicRadioPlayerBar
          station={currentRadioStation}
          status={radioStatus}
          errorMessage={radioError}
          volume={radioVolume}
          isMuted={radioMuted}
          isFavorite={favoriteRadioIds.includes(currentRadioStation.id)}
          onTogglePlay={handleToggleRadioPlay}
          onRetry={handleRetryRadio}
          onVolumeChange={handleRadioVolumeChange}
          onToggleMute={handleToggleRadioMute}
          onToggleFavorite={handleToggleRadioFavorite}
          onOpenRadioView={() => handleSelectTab('catholic-radio')}
          onClose={handleCloseRadioPlayer}
        />
      )}

      {/* Catholic Podcast Floating Bottom Player Bar */}
      {currentPlayingEpisode && (
        <PodcastPlayerBar
          episode={currentPlayingEpisode}
          isPlaying={isPlayingPodcast}
          onTogglePlay={() => {
            if (isPlayingPodcast) {
              handlePausePodcast();
            } else {
              handlePlayPodcast(currentPlayingEpisode);
            }
          }}
          onClose={handleClosePodcastPlayer}
          onOpenDetails={(ep) => setPodcastModalEpisode(ep)}
          onSeek={handleSeekPodcast}
          currentTime={podcastCurrentTime}
          duration={podcastDuration}
          playbackRate={podcastPlaybackRate}
          onChangePlaybackRate={handleChangePlaybackRate}
          audioMode={podcastAudioMode}
          onToggleAudioMode={handleToggleAudioMode}
        />
      )}

      {/* Catholic Podcast Episode Study Guide and Notes Modal */}
      <PodcastEpisodeModal
        episode={podcastModalEpisode}
        isOpen={!!podcastModalEpisode}
        onClose={() => setPodcastModalEpisode(null)}
        isPlaying={isPlayingPodcast && currentPlayingEpisode?.id === podcastModalEpisode?.id}
        onTogglePlay={() => {
          if (!podcastModalEpisode) return;
          if (isPlayingPodcast && currentPlayingEpisode?.id === podcastModalEpisode.id) {
            handlePausePodcast();
          } else {
            handlePlayPodcast(podcastModalEpisode);
          }
        }}
      />

    </div>
  );
}

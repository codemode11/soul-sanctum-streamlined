import React, { useRef, useLayoutEffect, useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { 
  BookOpen, 
  Library,
  Sparkles,
  Quote, 
  Eye, 
  Scroll, 
  Globe, 
  BookMarked, 
  Heart, 
  Flame, 
  Calendar as CalendarIcon, 
  Image as ImageIcon,
  HeartHandshake, 
  BellRing,
  ShieldCheck,
  ChevronRight,
  Layers,
  Settings,
  Star,
  Tv,
  X,
  BookmarkCheck,
  Landmark,
  Rss
} from 'lucide-react';
import { 
  SaintWithHaloIcon,
  BetterScrollIcon,
  DoveWithHaloIcon,
  ThreePrayerBooksIcon,
  RosaryAndChapletIcon,
  MaryPrayingOutlineIcon,
  NovenaHands9Icon,
  BibleStudyHighlightedIcon,
  KneelingAdorationIcon,
  ThreePersonsPrayingIcon,
  CatholicPodcastNavIcon,
  GoldenMonstranceIcon,
  EucharisticMonstranceNavIcon,
  NotebookWithBallpenIcon,
  HolyWaterIcon,
  QuotationsRightFacingIcon,
  MassReadingsBookFlipIcon,
  ChurchTimelineIcon,
  VisioDivinaEyeBlinkIcon,
  BibleFlashcardsIcon,
  SpiritualClassicsBooksIcon,
  HolyMassLiveTvAltarIcon,
  StPetersBasilicaIcon,
  CatholicGlossaryBookIcon,
  ChurchCalendarPageFlipIcon,
  SacredArtGallerySwapIcon,
  CatholicLinksTightenIcon,
  DivineOfficeBreviaryIcon,
  CatholicBiblesBookIcon,
  CatholicArticlesRssIcon,
  CatholicSocialShareIcon,
  FioAudioNavIcon,
  MagisteriumKeysIcon,
  CatholicProphecyScrollIcon,
  ParishFinderPinIcon,
  VirtualPilgrimageShellIcon,
  CatholicRadioNavIcon,
  CatholicCinemaNavIcon,
  CatholicWarfareSwordShieldIcon,
  CatholicApologeticsIcon,
  CatholicConfraternitiesIcon,
  CatholicDoctorsIcon,
  FaithflixNavIcon
} from './SanctumIcons';
import { CathedralAlarmClock, useCathedralAlarm } from './CathedralAlarmClock';
import { ScriptureStopwatch, useScriptureStopwatch } from './ScriptureStopwatch';
import { SettingsFeatureSearch, type SettingsUtilityTarget } from './SettingsFeatureSearch';

export type ActiveTab = 
  | 'readings'
  | 'saints'
  | 'catechism'
  | 'magisterium-ai'
  | 'catholic-ai'
  | 'divine-office'
  | 'catholic-bibles'
  | 'visio-divina'
  | 'quotations'
  | 'spiritual-books'
  | 'catholic-podcasts'
  | 'catholic-radio'
  | 'catholic-cinema'
  | 'fio-audio'
  | 'live-mass'
  | 'parish-finder'
  | 'virtual-pilgrimage'
  | 'vatican-news'
  | 'faithflix'
  | 'catholic-articles'
  | 'catholic-social'
  | 'catholic-glossary'
  | 'treasury-prayers'
  | 'rosary'
  | 'eucharistic-miracles'
  | 'medjugorje'
  | 'catholic-prophecy'
  | 'catholic-warfare'
  | 'apologetics'
  | 'doctors-of-the-church'
  | 'novenas'
  | 'confraternities'
  | 'calendar'
  | 'church-history'
  | 'councils'
  | 'bible-study'
  | 'bible-flashcards'
  | 'sacred-art'
  | 'prayer-requests'
  | 'in-memoriam'
  | 'catholic-links'
  | 'piety-dashboard';

export type FrostedBackgroundColorId =
  | 'white'
  | 'transparent-white'
  | 'parchment'
  | 'beige'
  | 'light-limestone'
  | 'limestone'
  | 'plum'
  | 'espresso';

export interface FrostedBackgroundColorOption {
  id: FrostedBackgroundColorId;
  label: string;
  swatchHex: string;
  swatchStyle?: React.CSSProperties;
  containerClass: string;
}

// Arranged strictly from light to dark; Transparent White is the default (original color)
export const FROSTED_BG_COLORS: FrostedBackgroundColorOption[] = [
  {
    id: 'white',
    label: 'White',
    swatchHex: '#FFFFFF',
    containerClass:
      'backdrop-brightness-115 backdrop-saturate-105 bg-white/80 sm:bg-white/82 border-t border-white/85 shadow-[0_-12px_40px_rgba(255,255,255,0.32)]',
  },
  {
    id: 'transparent-white',
    label: 'Transparent White',
    swatchHex: '#ECEAE6',
    swatchStyle: {
      background:
        'linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.52) 52%, rgba(212,193,168,0.55) 100%)',
    },
    containerClass:
      'backdrop-brightness-125 backdrop-saturate-125 bg-white/46 sm:bg-white/48 border-t border-white/60 shadow-[0_-12px_40px_rgba(255,255,255,0.2)]',
  },
  {
    id: 'parchment',
    label: 'Parchment',
    swatchHex: '#F3E5C8',
    containerClass:
      'backdrop-brightness-110 backdrop-saturate-115 bg-[#F3E5C8]/74 sm:bg-[#F3E5C8]/76 border-t border-[#F7EEDB]/80 shadow-[0_-12px_40px_rgba(243,229,200,0.28)]',
  },
  {
    id: 'beige',
    label: 'Beige',
    swatchHex: '#E1DDC8',
    containerClass:
      'backdrop-brightness-105 backdrop-saturate-105 bg-[#E1DDC8]/78 sm:bg-[#E1DDC8]/80 border-t border-[#EFECE0]/80 shadow-[0_-12px_40px_rgba(225,221,200,0.3)]',
  },
  {
    id: 'light-limestone',
    label: 'Light Limestone',
    swatchHex: '#EAE5DD',
    containerClass:
      'backdrop-brightness-110 backdrop-saturate-85 bg-[#EAE5DD]/78 sm:bg-[#EAE5DD]/80 border-t border-[#F4F0EA]/85 shadow-[0_-12px_40px_rgba(234,229,221,0.3)]',
  },
  {
    id: 'limestone',
    label: 'Limestone',
    swatchHex: '#D6CFC4',
    containerClass:
      'backdrop-brightness-105 backdrop-saturate-75 bg-[#D6CFC4]/78 sm:bg-[#D6CFC4]/80 border-t border-[#E6E0D6]/80 shadow-[0_-12px_40px_rgba(214,207,196,0.28)]',
  },
  {
    id: 'plum',
    label: 'Plum',
    swatchHex: '#5D5266',
    containerClass:
      'backdrop-brightness-90 backdrop-saturate-65 bg-[#5D5266]/74 sm:bg-[#5D5266]/76 border-t border-[#A99DB3]/45 shadow-[0_-12px_40px_rgba(45,35,55,0.34)]',
  },
  {
    id: 'espresso',
    label: 'Espresso',
    swatchHex: '#382D26',
    containerClass:
      'backdrop-brightness-75 backdrop-saturate-85 bg-[#382D26]/78 sm:bg-[#382D26]/80 border-t border-amber-200/25 shadow-[0_-12px_40px_rgba(20,12,8,0.45)]',
  },
];

interface NavigationProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenNotifications: () => void;
  bgColor?: FrostedBackgroundColorId;
  onSelectBgColor?: (colorId: FrostedBackgroundColorId) => void;
  activeNovenasCount?: number;
  isMobileOpen?: boolean;
  onOpenMobile?: () => void;
  onCloseMobile?: () => void;
  onOpenAdoration?: () => void;
  onOpenAngelus?: () => void;
  isAndroidPreviewMode?: boolean;
  isFullScreen?: boolean;
  scrollIndexToTopSignal?: number;
}

export interface NavItem {
  id: ActiveTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  tag?: string;
  badge?: number;
  subtext?: string;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onSelectTab,
  onOpenNotifications,
  bgColor = 'transparent-white',
  onSelectBgColor,
  activeNovenasCount = 2,
  isMobileOpen = false,
  onOpenMobile,
  onCloseMobile,
  onOpenAdoration,
  onOpenAngelus,
  isAndroidPreviewMode = false,
  isFullScreen = false,
  scrollIndexToTopSignal = 0
}) => {
  const asideRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const sliderTrackRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isDraggingSlider, setIsDraggingSlider] = useState<boolean>(false);
  const [desktopMaxHeightPx, setDesktopMaxHeightPx] = useState<number | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [highlightedUtility, setHighlightedUtility] = useState<SettingsUtilityTarget | null>(null);
  const cathedralAlarm = useCathedralAlarm();
  const scriptureStopwatch = useScriptureStopwatch();

  const handleFocusSettingsUtility = useCallback((target: SettingsUtilityTarget) => {
    setHighlightedUtility(target);
    window.setTimeout(() => {
      setHighlightedUtility((current) => (current === target ? null : current));
    }, 1600);
  }, []);

  const activeBgColorOption =
    FROSTED_BG_COLORS.find((c) => c.id === bgColor) || FROSTED_BG_COLORS[1];

  const updateProgressFromElement = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0 || el.scrollTop <= 4) {
      setScrollProgress(0);
    } else {
      setScrollProgress(Math.min(1, Math.max(0, el.scrollTop / maxScroll)));
    }
  }, []);

  const handleSidebarScroll = (e: React.UIEvent<HTMLDivElement>) => {
    scrollPosRef.current = e.currentTarget.scrollTop;
    updateProgressFromElement(e.currentTarget);
  };

  useEffect(() => {
    const updateLayoutBounds = () => {
      const cardEl = cardRef.current;
      if (isFullScreen || typeof window === 'undefined' || window.innerWidth < 768) {
        if (cardEl) {
          cardEl.style.maxHeight = '';
          cardEl.style.visibility = '';
        }
        setDesktopMaxHeightPx(null);
        updateProgressFromElement(sidebarRef.current);
        return;
      }

      const asideEl = asideRef.current;
      if (!asideEl) {
        updateProgressFromElement(sidebarRef.current);
        return;
      }

      const rect = asideEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const screenMargin = 24;
      const defaultMax = Math.max(0, vh - screenMargin * 2);

      // Keep the Index strictly inside the top/bottom 24px screen margins at every scroll position
      const availableBelowTop = Math.max(0, Math.floor(vh - rect.top - screenMargin));
      const nextMax =
        rect.top > screenMargin
          ? Math.min(defaultMax, availableBelowTop)
          : defaultMax;

      if (cardEl) {
        cardEl.style.maxHeight = `${nextMax}px`;
        cardEl.style.visibility = nextMax < 64 ? 'hidden' : 'visible';
      }

      setDesktopMaxHeightPx((prev) => (prev === nextMax ? prev : nextMax));
      updateProgressFromElement(sidebarRef.current);
    };

    updateLayoutBounds();
    window.addEventListener('scroll', updateLayoutBounds, { passive: true });
    window.addEventListener('resize', updateLayoutBounds);
    return () => {
      window.removeEventListener('scroll', updateLayoutBounds);
      window.removeEventListener('resize', updateLayoutBounds);
    };
  }, [isFullScreen, updateProgressFromElement]);

  useLayoutEffect(() => {
    updateProgressFromElement(sidebarRef.current);
  }, [desktopMaxHeightPx, isSettingsOpen, updateProgressFromElement]);

  const dragOffsetRef = useRef<number>(22);

  const handleSliderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    const track = sliderTrackRef.current;
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    const usableHeight = Math.max(1, trackRect.height - 44);

    const target = e.target as HTMLElement;
    const thumb = target.closest('[data-slider-thumb="true"]') as HTMLElement | null;
    if (thumb) {
      const thumbRect = thumb.getBoundingClientRect();
      dragOffsetRef.current = Math.min(44, Math.max(0, e.clientY - thumbRect.top));
    } else {
      dragOffsetRef.current = 22;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDraggingSlider(true);

    const clickY = e.clientY - trackRect.top - dragOffsetRef.current;
    const ratio = Math.min(1, Math.max(0, clickY / usableHeight));
    const sidebar = sidebarRef.current;
    if (sidebar) {
      const maxScroll = sidebar.scrollHeight - sidebar.clientHeight;
      sidebar.scrollTop = ratio * maxScroll;
      scrollPosRef.current = sidebar.scrollTop;
    }
    setScrollProgress(ratio);
  };

  const handleSliderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingSlider) return;
    const track = sliderTrackRef.current;
    const sidebar = sidebarRef.current;
    if (!track || !sidebar) return;
    const trackRect = track.getBoundingClientRect();
    const usableHeight = Math.max(1, trackRect.height - 44);

    const currentY = e.clientY - trackRect.top - dragOffsetRef.current;
    const ratio = Math.min(1, Math.max(0, currentY / usableHeight));

    const maxScroll = sidebar.scrollHeight - sidebar.clientHeight;
    sidebar.scrollTop = ratio * maxScroll;
    scrollPosRef.current = sidebar.scrollTop;
    setScrollProgress(ratio);
  };

  const handleSliderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingSlider) return;
    setIsDraggingSlider(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const lastScrollTopSignalRef = useRef<number>(scrollIndexToTopSignal);
  const sidebarGlideRafRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    const sidebar = sidebarRef.current;

    const cancelSidebarGlide = () => {
      if (sidebarGlideRafRef.current !== null && typeof window !== 'undefined') {
        window.cancelAnimationFrame(sidebarGlideRafRef.current);
        sidebarGlideRafRef.current = null;
      }
    };

    if (scrollIndexToTopSignal !== lastScrollTopSignalRef.current) {
      lastScrollTopSignalRef.current = scrollIndexToTopSignal;
      cancelSidebarGlide();

      if (!sidebar || typeof window === 'undefined') {
        scrollPosRef.current = 0;
        setScrollProgress(0);
        return;
      }

      const startTop = sidebar.scrollTop;
      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (startTop <= 2 || prefersReducedMotion) {
        sidebar.scrollTop = 0;
        scrollPosRef.current = 0;
        updateProgressFromElement(sidebar);
        return;
      }

      const durationMs = Math.min(980, Math.max(520, 440 + startTop * 0.48));
      const startTime = performance.now();

      const interruptOnUserInput = () => {
        cancelSidebarGlide();
        sidebar.removeEventListener('wheel', interruptOnUserInput);
        sidebar.removeEventListener('touchstart', interruptOnUserInput);
        sidebar.removeEventListener('pointerdown', interruptOnUserInput);
      };

      sidebar.addEventListener('wheel', interruptOnUserInput, { passive: true });
      sidebar.addEventListener('touchstart', interruptOnUserInput, { passive: true });
      sidebar.addEventListener('pointerdown', interruptOnUserInput, { passive: true });

      const step = (now: number) => {
        const el = sidebarRef.current;
        if (!el) {
          sidebarGlideRafRef.current = null;
          return;
        }
        const elapsed = now - startTime;
        const t = Math.min(1, Math.max(0, elapsed / durationMs));
        const eased = t * t * t * (t * (6 * t - 15) + 10);
        const nextTop = startTop * (1 - eased);
        el.scrollTop = nextTop;
        scrollPosRef.current = nextTop;
        updateProgressFromElement(el);

        if (t < 1) {
          sidebarGlideRafRef.current = window.requestAnimationFrame(step);
        } else {
          el.scrollTop = 0;
          scrollPosRef.current = 0;
          updateProgressFromElement(el);
          sidebarGlideRafRef.current = null;
          el.removeEventListener('wheel', interruptOnUserInput);
          el.removeEventListener('touchstart', interruptOnUserInput);
          el.removeEventListener('pointerdown', interruptOnUserInput);
        }
      };

      sidebarGlideRafRef.current = window.requestAnimationFrame(step);
      return () => {
        cancelSidebarGlide();
        sidebar.removeEventListener('wheel', interruptOnUserInput);
        sidebar.removeEventListener('touchstart', interruptOnUserInput);
        sidebar.removeEventListener('pointerdown', interruptOnUserInput);
      };
    }

    if (sidebar && scrollPosRef.current > 0) {
      sidebar.scrollTop = scrollPosRef.current;
      updateProgressFromElement(sidebar);
    }
  }, [activeTab, scrollIndexToTopSignal, updateProgressFromElement]);

  // Exact user-specified order of 15 items:
  // 1. Mass Readings
  // 2. Saint of the Day
  // 3. Reflection (Daily Liturgical Meditation)
  // 4. Visio Divina
  // 5. Catechism (without CCC)
  // 6. Wisdom of the Saints
  // 7. Vatican News
  // 8. Catholic Glossary
  // 9. Treasury of Prayers
  // 10. Rosary and Chaplet
  // 11. Novena Tracker
  // 12. Church Calendar
  // Exact user-specified order of 15 items:
  // 1. Mass Readings
  // 2. Saint of the Day (Icon: Head with a halo)
  // 3. Reflection (Icon: Right-facing quotation marks)
  // 4. Visio Divina
  // 5. Catechism (Icon: Better scroll)
  // 6. Wisdom of the Saints (Icon: Bulb with a halo)
  // 7. Vatican News
  // 8. Catholic Glossary
  // 9. Treasury of Prayers (Icon: Hands in prayer 🙏)
  // 10. Rosary and Chaplet (Icon: 10-bead rosary, Chaplet left, Rosary right)
  // 11. Novena Tracker (Icon: Hands in prayer with "1 to 9")
  // 12. Church Calendar
  // 13. Bible Study (commentary) — taking the place of Sacred Art Gallery
  // 14. Sacred Art Gallery
  // 15. Prayer Requests (Icon: Three persons holding hands in prayer)
  const navItems: NavItem[] = [
    { 
      id: 'divine-office', 
      label: 'Divine Office', 
      icon: DivineOfficeBreviaryIcon, 
      tag: 'Breviary', 
      subtext: 'Liturgy of the Hours Text and Audio' 
    },
    { 
      id: 'readings', 
      label: 'Mass Readings', 
      icon: MassReadingsBookFlipIcon, 
      tag: 'Daily', 
      subtext: 'Daily Lectionary and Gospel' 
    },
    { 
      id: 'bible-study', 
      label: 'Bible Commentary', 
      icon: BibleStudyHighlightedIcon, 
      tag: 'Exegesis', 
      subtext: 'Cornelius à Lapide, Catena Aurea and Patristic Study' 
    },
    { 
      id: 'saints', 
      label: 'Saint of the Day', 
      icon: SaintWithHaloIcon, 
      tag: 'Hagiography', 
      subtext: 'Feasts, Lives and Patronages' 
    },
    { 
      id: 'catechism', 
      label: 'Catechism', 
      icon: BetterScrollIcon, 
      tag: 'Doctrine', 
      subtext: 'Pillars of Catholic Faith' 
    },
    { 
      id: 'catholic-bibles', 
      label: 'Holy Bible', 
      icon: CatholicBiblesBookIcon, 
      tag: 'Scripture', 
      subtext: '73-Book WEB-CE, Douay-Rheims, NABRE, RSV-CE & ESV-CE' 
    },
    { 
      id: 'live-mass', 
      label: 'Holy Mass Live', 
      icon: HolyMassLiveTvAltarIcon, 
      tag: 'Live', 
      subtext: 'St. Peter\'s and Global Sanctuaries' 
    },
    { 
      id: 'rosary', 
      label: 'Chaplet and Rosary', 
      icon: RosaryAndChapletIcon, 
      tag: 'Marian', 
      subtext: 'Divine Mercy, Stations of the Cross & Rosary' 
    },
    { 
      id: 'catholic-social', 
      label: 'Catholic Social', 
      icon: CatholicSocialShareIcon, 
      tag: 'Social & Media', 
      subtext: 'EWTN, Facebook, Instagram, Christendom & Favorites' 
    },
    { 
      id: 'vatican-news', 
      label: 'Vatican News', 
      icon: StPetersBasilicaIcon, 
      tag: 'Global', 
      subtext: 'Holy See and Church Updates' 
    },
    {
      id: 'faithflix',
      label: 'Faithflix',
      icon: FaithflixNavIcon,
      tag: 'Reels',
      subtext: 'Soul Sanctum Catholic Documentary & Prayer Reels'
    },
    {
      id: 'fio-audio',
      label: 'Fio.fm Audio',
      icon: FioAudioNavIcon,
      tag: 'Streaming',
      subtext: 'Catholic Music, Chant, Podcasts & Audiobooks'
    },
    {
      id: 'catholic-radio',
      label: 'Catholic Radio',
      icon: CatholicRadioNavIcon,
      tag: 'Live',
      subtext: 'Vatican Radio, EWTN, Radio Maria & Global Live'
    },
    { 
      id: 'catholic-podcasts', 
      label: 'Catholic Podcasts', 
      icon: CatholicPodcastNavIcon, 
      tag: 'Audio', 
      subtext: 'Ascension, Word on Fire and Live Audio' 
    },
    { 
      id: 'catholic-articles', 
      label: 'Catholic Articles', 
      icon: CatholicArticlesRssIcon, 
      tag: 'RSS Feeds', 
      subtext: 'St. Paul Center, Catholic Answers, Word on Fire and More' 
    },
    {
      id: 'catholic-cinema',
      label: 'Catholic Cinema',
      icon: CatholicCinemaNavIcon,
      tag: 'Films',
      subtext: 'Catholic Documentaries, Saints Biographies & Classic Movies'
    },
    {
      id: 'magisterium-ai',
      label: 'Magisterium AI',
      icon: MagisteriumKeysIcon,
      tag: 'Magisterium',
      subtext: '28,000+ Church Documents, CCC & Canon Law'
    },
    { 
      id: 'visio-divina', 
      label: 'Visio Divina', 
      icon: VisioDivinaEyeBlinkIcon, 
      tag: 'Prayer', 
      subtext: 'Contemplation of Sacred Art' 
    },
    { 
      id: 'bible-flashcards', 
      label: 'Bible Flashcards', 
      icon: BibleFlashcardsIcon, 
      tag: 'Memory', 
      subtext: 'Scripture Memorization and Recall' 
    },
    { 
      id: 'quotations', 
      label: 'Quotations', 
      icon: DoveWithHaloIcon, 
      tag: 'Quotes', 
      subtext: 'The Holy Trinity, Jesus Christ and The Blessed Virgin Mary' 
    },
    { 
      id: 'spiritual-books', 
      label: 'Spiritual Classics', 
      icon: SpiritualClassicsBooksIcon, 
      tag: 'Reader', 
      subtext: 'In-App Classics and Lectio' 
    },
    { 
      id: 'treasury-prayers', 
      label: 'Treasury of Prayers', 
      icon: ThreePrayerBooksIcon, 
      tag: 'Devotion', 
      subtext: 'Classic Catholic Prayers' 
    },
    { 
      id: 'eucharistic-miracles', 
      label: 'Eucharistic Miracles', 
      icon: EucharisticMonstranceNavIcon, 
      tag: 'Eucharist', 
      subtext: 'Lanciano, Orvieto, Buenos Aires and Scientific Studies' 
    },
    { 
      id: 'medjugorje', 
      label: 'Marian Apparitions', 
      icon: MaryPrayingOutlineIcon, 
      tag: 'Apparitions', 
      subtext: 'Church-Approved Worldwide Apparitions and Messages' 
    },
    { 
      id: 'catholic-prophecy', 
      label: 'Catholic Prophecy', 
      icon: CatholicProphecyScrollIcon, 
      tag: 'End Times', 
      subtext: 'Scripture, Marian Warnings, Saints and Mystics for Our Age' 
    },
    { 
      id: 'catholic-warfare', 
      label: 'Spiritual Warfare', 
      icon: CatholicWarfareSwordShieldIcon, 
      tag: 'Combat', 
      subtext: 'Armor of God, St. Michael, Deliverance Prayers & Exorcist Diary' 
    },
    { 
      id: 'apologetics', 
      label: 'Catholic Apologetics', 
      icon: CatholicApologeticsIcon, 
      tag: 'Defense', 
      subtext: 'Heresies, Councils & Magisterial Resolutions (33 AD–Present)' 
    },
    {
      id: 'doctors-of-the-church',
      label: 'Doctors of the Church',
      icon: CatholicDoctorsIcon,
      tag: '38 Doctors',
      subtext: 'Titles, Biographies, Proclaiming Popes & Contributions (1298–2025)'
    },
    { 
      id: 'catholic-glossary', 
      label: 'Catholic Glossary', 
      icon: CatholicGlossaryBookIcon, 
      tag: 'Terms', 
      subtext: 'Theological and Liturgical Terms' 
    },
    { 
      id: 'church-history', 
      label: 'Timeline of the Church', 
      icon: ChurchTimelineIcon, 
      tag: 'Councils', 
      subtext: '21 Ecumenical Councils, Popes, and 2,000-Year History' 
    },
    { 
      id: 'novenas', 
      label: 'Novena Tracker', 
      icon: NovenaHands9Icon, 
      subtext: '9-Day Petitions and Intentions' 
    },
    { 
      id: 'confraternities', 
      label: 'Confraternities', 
      icon: CatholicConfraternitiesIcon, 
      tag: 'Marian', 
      subtext: 'Rosary, Brown Scapular, Miraculous Medal & Three Hail Marys' 
    },
    { 
      id: 'sacred-art', 
      label: 'Sacred Art Gallery', 
      icon: SacredArtGallerySwapIcon, 
      tag: 'Masters', 
      subtext: 'Caravaggio, Millet and Altar' 
    },
    { 
      id: 'calendar', 
      label: 'Church Calendar', 
      icon: ChurchCalendarPageFlipIcon, 
      tag: 'Liturgical', 
      subtext: 'Seasons, Solemnities and Fasts' 
    },
    {
      id: 'parish-finder',
      label: 'Church Finder',
      icon: ParishFinderPinIcon,
      tag: 'Nearby',
      subtext: 'Parishes, Mass, Confession & Adoration Map'
    },
    {
      id: 'virtual-pilgrimage',
      label: 'Virtual Pilgrimages',
      icon: VirtualPilgrimageShellIcon,
      tag: 'Shrines',
      subtext: '14 Catholic Sacred Sites Worldwide'
    },
    { 
      id: 'prayer-requests', 
      label: 'Prayer Requests', 
      icon: ThreePersonsPrayingIcon, 
      tag: 'Wall', 
      subtext: 'Community Intentions Wall' 
    },
    { 
      id: 'in-memoriam', 
      label: 'In Memoriam', 
      icon: HolyWaterIcon, 
      tag: 'Requiem', 
      subtext: 'Deceased Priests, Former Seminarians and Laity' 
    },
    { 
      id: 'catholic-links', 
      label: 'Catholic Links', 
      icon: CatholicLinksTightenIcon, 
      tag: 'Websites', 
      subtext: 'Curated Catholic Websites and Reviews' 
    },
    { 
      id: 'piety-dashboard', 
      label: 'Spiritual Checklist', 
      icon: NotebookWithBallpenIcon, 
      tag: 'Checklist', 
      subtext: 'Customizable Spiritual Checklist' 
    }
  ];

  const currentItem = navItems.find(i => i.id === activeTab) || navItems[0];
  const [massReadingsMidpointPx, setMassReadingsMidpointPx] = useState<number>(77);

  const measureMassReadingsLabelRef = useCallback((labelEl: HTMLSpanElement | null) => {
    if (!labelEl) return;
    const updateMidpoint = () => {
      const w = labelEl.offsetWidth;
      if (w > 0) {
        // Icon box layout width = 36px (visual left inset ~1.26px at 0.93 scale), gap = 12px (total 48px), label scaled by 0.92 from left origin
        const midpoint = (1.26 + 48 + w * 0.92) / 2;
        setMassReadingsMidpointPx(Math.round(midpoint * 10) / 10);
      }
    };
    updateMidpoint();
    if (typeof document !== 'undefined' && 'fonts' in document) {
      (document as Document & { fonts: FontFaceSet }).fonts.ready.then(updateMidpoint).catch(() => {});
    }
  }, []);

  const renderNavList = (isMobileDrawer = false) => (
    <div className="space-y-3.5">
      {/* Top Sidebar Header with Index aligned with Mass Readings icon */}
      <div 
        className={`relative pb-3 border-b border-[#D4AF37]/35 flex items-center justify-between ${
          isMobileDrawer ? 'px-2.5' : 'pr-2'
        }`}
        style={isMobileDrawer ? undefined : { paddingLeft: `max(0.5rem, calc(50% - ${massReadingsMidpointPx + 28}px))` }}
      >
        <button
          type="button"
          onClick={() => {
            scrollPosRef.current = 0;
            onSelectTab('divine-office');
            if (sidebarRef.current) {
              sidebarRef.current.scrollTo({ top: 0, behavior: 'smooth' });
            }
            if (onCloseMobile) onCloseMobile();
          }}
          className="font-cinzel text-base sm:text-lg font-bold text-[#FFD700] hover:text-amber-200 drop-shadow-[0_0_8px_rgba(212,175,55,0.45)] tracking-[0.2em] uppercase text-left cursor-pointer transition-colors"
          title="Return to Divine Office (Default Section)"
        >
          INDEX
        </button>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsSettingsOpen((prev) => !prev)}
            className={`relative p-1.5 rounded-lg transition-colors cursor-pointer ${
              isSettingsOpen
                ? 'bg-[#FFD700]/20 text-[#FFD700] ring-1 ring-[#FFD700]/50'
                : 'text-stone-300 hover:text-[#FFD700] hover:bg-white/10'
            }`}
            title={
              cathedralAlarm.isRinging
                ? `Cathedral Alarm Ringing — ${cathedralAlarm.ringingLabel ? `${cathedralAlarm.ringingLabel} · ` : ''}${cathedralAlarm.ringingBell?.name ?? cathedralAlarm.activeBell.name} (${cathedralAlarm.formattedRingingRemaining})`
                : cathedralAlarm.hasAnyActiveAlarm
                  ? cathedralAlarm.enabled
                    ? `Settings — Cathedral Alarm set for ${cathedralAlarm.formattedNextAlarm} (every ${cathedralAlarm.intervalMinutes === 30 ? '30m' : '1h'})`
                    : `Settings — Custom Alarm set for ${cathedralAlarm.nextCustomAlarm?.formattedTime ?? ''}`
                  : scriptureStopwatch.isRunning
                    ? `Settings — Scripture Stopwatch running (${scriptureStopwatch.formattedTime})`
                    : scriptureStopwatch.hasReachedGoal
                      ? `Settings — 30+ min Scripture read today (${scriptureStopwatch.formattedTime})`
                      : 'Index Settings (Background, Cathedral Alarm, Scripture Stopwatch & Notifications)'
            }
            aria-label="Toggle Settings"
            aria-expanded={isSettingsOpen}
          >
            <Settings className={`w-4 h-4 text-[#FFD700] transition-transform duration-200 ${isSettingsOpen ? 'rotate-45' : ''}`} />
            {!isSettingsOpen && (cathedralAlarm.isRinging || cathedralAlarm.hasAnyActiveAlarm || scriptureStopwatch.isRunning || scriptureStopwatch.hasReachedGoal) && (
              <span
                className={`absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full ring-1 ring-stone-950 ${
                  cathedralAlarm.isRinging
                    ? 'bg-[#FFD700]'
                    : 'bg-white'
                }`}
                aria-hidden="true"
              />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectTab('catholic-ai');
              if (onCloseMobile) onCloseMobile();
            }}
            className={`w-7 h-7 rounded-md transition-all cursor-pointer flex items-center justify-center border ${
              activeTab === 'catholic-ai'
                ? 'bg-[#FFD700] text-stone-950 border-[#FFD700] font-black shadow-[0_0_10px_rgba(255,215,0,0.5)]'
                : 'bg-[#1C120C] text-[#FFD700] border-[#FFD700]/70 hover:bg-[#FFD700]/20'
            }`}
            title="Catholic AI Assistant"
            aria-label="Open Catholic AI Assistant"
          >
            <span className="font-cinzel text-[11px] font-black tracking-tight leading-none">AI</span>
          </button>
        </div>
      </div>

      {/* Live Ringing Quick-Stop Banner when Settings is collapsed */}
      {!isSettingsOpen && cathedralAlarm.isRinging && (
        <div className="rounded-lg bg-stone-950 border border-[#FFD700]/65 px-2.5 py-2 flex items-center justify-between gap-2 text-white">
          <div className="min-w-0">
            <div className="text-[10.5px] font-semibold text-[#FFD700] truncate">
              {cathedralAlarm.ringingLabel ? `${cathedralAlarm.ringingLabel} · ` : ''}
              {cathedralAlarm.ringingBell?.name ?? cathedralAlarm.activeBell.name}
            </div>
            <div className="text-[10px] text-white/70 tabular-nums">
              Ringing · {cathedralAlarm.formattedRingingRemaining}
            </div>
          </div>
          <button
            type="button"
            onClick={cathedralAlarm.stopRinging}
            className="px-2 py-1 rounded-md bg-[#FFD700] text-stone-950 text-[10.5px] font-semibold hover:bg-[#f5cb00] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Stop
          </button>
        </div>
      )}

      {/* Collapsible Settings Panel: Feature Search, Background Colors, Cathedral Alarm, Scripture Stopwatch & Notifications */}
      {isSettingsOpen && (
        <div className="rounded-xl bg-white/[0.06] border border-[#D4AF37]/30 p-3 space-y-3 text-stone-100">
          <div className="flex items-center justify-between">
            <span className="font-cinzel text-[11px] font-bold tracking-[0.14em] uppercase text-[#FFD700]">
              Settings
            </span>
            <button
              type="button"
              onClick={() => setIsSettingsOpen(false)}
              className="p-1 rounded-md text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close Settings"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Search Every Feature in Soul Sanctum */}
          <SettingsFeatureSearch
            navItems={navItems}
            activeTab={activeTab}
            onSelectTab={onSelectTab}
            onOpenNotifications={onOpenNotifications}
            onOpenAdoration={onOpenAdoration}
            onOpenAngelus={onOpenAngelus}
            onFocusSettingsUtility={handleFocusSettingsUtility}
            onCloseSettings={() => setIsSettingsOpen(false)}
            onCloseMobile={onCloseMobile}
          />

          {/* Background Color Selector (Light to Dark) */}
          {onSelectBgColor && (
            <div
              className={`space-y-2 pt-2 border-t border-white/10 rounded-lg transition-all duration-300 ${
                highlightedUtility === 'background' ? 'ring-1 ring-white/80 bg-white/10 p-2 -mx-1' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-stone-300">Background</span>
                <span className="text-[11px] font-serif text-amber-200/95 truncate">
                  {activeBgColorOption.label}
                </span>
              </div>
              <div
                role="radiogroup"
                aria-label="Background color"
                className="flex items-center justify-between gap-1.5 pt-0.5"
              >
                {FROSTED_BG_COLORS.map((color) => {
                  const isSelected = bgColor === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={color.label}
                      title={color.label}
                      onClick={() => onSelectBgColor(color.id)}
                      className={`w-5 h-5 lg:w-[22px] lg:h-[22px] rounded-full transition-transform duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] ${
                        isSelected
                          ? 'scale-110 ring-2 ring-[#FFD700] ring-offset-2 ring-offset-stone-950'
                          : 'hover:scale-110 ring-1 ring-white/35 hover:ring-amber-300/80'
                      }`}
                      style={color.swatchStyle ?? { backgroundColor: color.swatchHex }}
                    >
                      <span className="sr-only">{color.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Cathedral Bell Alarm Clock (30-Min & 1-Hour Intervals · 1-Min Famous Cathedral Bells) */}
          <div
            className={`pt-2 border-t border-white/10 rounded-lg transition-all duration-300 ${
              highlightedUtility === 'alarm' ? 'ring-1 ring-[#FFD700]/80 p-1 -mx-1' : ''
            }`}
          >
            <CathedralAlarmClock controller={cathedralAlarm} />
          </div>

          {/* Sacred Scripture Daily 30-Minute Reading Stopwatch */}
          <div
            className={`pt-2 border-t border-white/10 rounded-lg transition-all duration-300 ${
              highlightedUtility === 'stopwatch' ? 'ring-1 ring-white/80 p-1 -mx-1' : ''
            }`}
          >
            <ScriptureStopwatch controller={scriptureStopwatch} />
          </div>

          {/* Notifications Trigger */}
          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                onOpenNotifications();
                if (onCloseMobile) onCloseMobile();
              }}
              className="w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/10 hover:border-[#FFD700]/40 text-left transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <BellRing className="w-4 h-4 text-[#FFD700] shrink-0" />
                <div className="min-w-0">
                  <span className="block text-xs font-serif font-medium text-stone-100 group-hover:text-[#FFD700] transition-colors">
                    Notifications
                  </span>
                  <span className="block text-[10px] text-stone-400 truncate">
                    Daily reminders &amp; bells
                  </span>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#FFD700] shrink-0 transition-colors" />
            </button>
          </div>
        </div>
      )}

      {/* Unnumbered List: Mass Readings icon + text centered on desktop; full-width clean touch rows on mobile drawer */}
      <div className="space-y-1 sm:space-y-1.5 pt-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const isMassReadings = item.id === 'readings';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                if (onCloseMobile) onCloseMobile();
              }}
              style={isMobileDrawer ? undefined : { paddingLeft: `max(0.5rem, calc(50% - ${massReadingsMidpointPx + 28}px))` }}
              className={`w-full flex items-center justify-start rounded-lg cursor-pointer select-none group text-left border transition-colors duration-500 ease-out ${
                isMobileDrawer ? 'px-2.5 py-2.5 min-h-[46px]' : 'pr-2 py-3'
              } ${
                isActive
                  ? 'bg-gradient-to-r from-[#C89F72]/40 via-[#D4A373]/30 to-[#B88B5E]/40 text-[#FFF8DC] border-[#FFD700]/60 shadow-[0_0_18px_rgba(212,175,55,0.28)] backdrop-blur-md'
                  : 'text-stone-300 hover:text-[#FFD700] hover:bg-white/10 hover:border-[#FFD700]/30 border-transparent'
              }`}
            >
              {/* Unified Content Wrapper */}
              <div className="sanctum-nav-item-content flex items-center gap-3 min-w-0 w-full h-9">
                <div className={`sanctum-nav-item-icon-box p-2 rounded-lg transition-colors duration-500 ease-out shrink-0 flex items-center justify-center ${
                  isActive 
                    ? 'bg-[#FFD700]/25 text-[#FFD700] shadow-[0_0_10px_rgba(255,215,0,0.3)]' 
                    : 'bg-white/5 text-stone-400 group-hover:text-[#FFD700] group-hover:bg-[#FFD700]/20 group-hover:shadow-[0_0_10px_rgba(255,215,0,0.25)]'
                }`}>
                  <Icon className={`w-5 h-5 shrink-0 transition-colors duration-500 ease-out ${
                    isActive ? 'text-[#FFD700]' : 'text-stone-400 group-hover:text-[#FFD700]'
                  }`} />
                </div>
                <div className={`min-w-0 flex-1 h-9 flex items-center ${isMobileDrawer ? 'overflow-hidden' : 'overflow-visible'}`}>
                  <span
                    ref={!isMobileDrawer && isMassReadings ? measureMassReadingsLabelRef : undefined}
                    className={`${
                      isMobileDrawer
                        ? 'text-[16px] font-medium truncate'
                        : `sanctum-nav-item-label ${isMassReadings ? 'sanctum-nav-item-label-readings' : ''} whitespace-nowrap`
                    } font-serif text-left transition-colors duration-500 ease-out ${
                      isActive
                        ? 'text-[#FFD700]'
                        : 'text-stone-200 group-hover:text-[#FFD700]'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>


    </div>
  );

  return (
    <>
      {/* 1. Desktop and Tablet Sticky Left-Side Navigation with Music-Style Slider */}
      <aside
        ref={asideRef}
        className={`hidden w-72 lg:w-80 shrink-0 ${
          isFullScreen
            ? 'md:flex md:flex-col h-full'
            : 'md:block md:sticky md:top-6 self-start'
        }`}
      >
        <div
          ref={cardRef}
          style={!isFullScreen && desktopMaxHeightPx !== null ? { maxHeight: `${desktopMaxHeightPx}px` } : undefined}
          className={`relative bg-stone-950/90 backdrop-blur-2xl border border-amber-500/25 shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-stone-100 flex flex-col overflow-hidden ${
            isFullScreen
              ? 'h-full max-h-full rounded-none border-y-0 border-l-0'
              : 'rounded-xl max-h-[calc(100vh-3rem)]'
          }`}
        >
          <div className="flex items-stretch flex-1 min-h-0 overflow-hidden">
            <div 
              ref={sidebarRef}
              onScroll={handleSidebarScroll}
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              className="flex-1 p-4 pr-2.5 overflow-y-auto no-scrollbar"
            >
              {renderNavList()}
            </div>

            {/* Music-Style Vertical Slider (Light Brown with 3 Dark Brown Lines; Becomes Dark Brown at Index) */}
            <div className="py-6 pr-3 pl-1 flex flex-col items-center select-none">
              <div
                ref={sliderTrackRef}
                onPointerDown={handleSliderPointerDown}
                onPointerMove={handleSliderPointerMove}
                onPointerUp={handleSliderPointerUp}
                onPointerCancel={handleSliderPointerUp}
                role="slider"
                aria-label="Index scroll slider"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(scrollProgress * 100)}
                className="relative w-4 h-full flex justify-center cursor-pointer group touch-none"
                title="Drag or click to slide through the Index"
              >
                {/* Rectangular Slider: Light brown with 3 dark brown lines; completely blends with Index background at top */}
                {(() => {
                  const isAtTopIndex = scrollProgress <= 0.04;
                  return (
                    <div
                      data-slider-thumb="true"
                      className={`absolute left-1/2 -translate-x-1/2 w-4 h-11 rounded-[3px] flex flex-col items-center justify-center gap-1.5 transition-[background-color,border-color,box-shadow,opacity] duration-150 cursor-grab active:cursor-grabbing ${
                        isAtTopIndex
                          ? 'bg-transparent border border-transparent shadow-none opacity-0'
                          : 'bg-[#CBB5A0] border border-[#9C7A5B] shadow-[0_2px_10px_rgba(0,0,0,0.65)] opacity-100'
                      } ${
                        isDraggingSlider && !isAtTopIndex ? 'scale-110 shadow-xl' : 'group-hover:scale-105'
                      }`}
                      style={{ top: `calc(${scrollProgress} * (100% - 44px))` }}
                    >
                      <div 
                        className={`w-2.5 h-[1.5px] rounded-full transition-colors duration-150 ${
                          isAtTopIndex ? 'bg-transparent' : 'bg-[#3E2412]'
                        }`} 
                      />
                      <div 
                        className={`w-2.5 h-[1.5px] rounded-full transition-colors duration-150 ${
                          isAtTopIndex ? 'bg-transparent' : 'bg-[#3E2412]'
                        }`} 
                      />
                      <div 
                        className={`w-2.5 h-[1.5px] rounded-full transition-colors duration-150 ${
                          isAtTopIndex ? 'bg-transparent' : 'bg-[#3E2412]'
                        }`} 
                      />
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. Mobile Fixed Bottom Thumb-Zone Navigation Dock & 3. Mobile Centered Index Drawer (portaled to document.body so ancestor backdrop-filter cannot break position:fixed) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <>
            <nav
              aria-label="Mobile Primary Navigation"
              onClick={(e) => e.stopPropagation()}
              className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-stone-950/95 backdrop-blur-2xl border-t border-amber-500/30 shadow-[0_-8px_30px_rgba(0,0,0,0.85)] px-1.5 pt-1 pb-[calc(0.35rem+env(safe-area-inset-bottom))]"
            >
              <div className="grid grid-cols-5 items-stretch max-w-md mx-auto">
                {[
                  { id: 'saints' as ActiveTab, line1: 'Saint of', line2: 'the Day', icon: SaintWithHaloIcon },
                  { id: 'catholic-bibles' as ActiveTab, line1: 'Holy', line2: 'Bible', icon: CatholicBiblesBookIcon },
                  { id: 'readings' as ActiveTab, line1: 'Mass', line2: 'Readings', icon: MassReadingsBookFlipIcon },
                  { id: 'divine-office' as ActiveTab, line1: 'Divine', line2: 'Office', icon: DivineOfficeBreviaryIcon },
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onSelectTab(tab.id)}
                      className={`min-h-[54px] flex flex-col items-center justify-center gap-0.5 rounded-lg py-1 px-0.5 transition-colors cursor-pointer select-none ${
                        isActive ? 'text-[#FFD700]' : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      <TabIcon className={`w-5 h-5 shrink-0 ${isActive ? 'text-[#FFD700] drop-shadow-[0_0_6px_rgba(255,215,0,0.5)]' : 'text-stone-400'}`} />
                      <span className={`text-[10px] font-serif leading-[1.12] text-center flex flex-col items-center ${isActive ? 'font-bold text-[#FFD700]' : 'font-medium'}`}>
                        <span className="block whitespace-nowrap">{tab.line1}</span>
                        <span className="block whitespace-nowrap">{tab.line2}</span>
                      </span>
                    </button>
                  );
                })}

                {/* 5th Thumb Slot: Open Full Sacred Index Drawer (Center-Aligned Stacked-Layers Icon) */}
                <button
                  type="button"
                  onClick={() =>
                    isMobileOpen
                      ? onCloseMobile && onCloseMobile()
                      : onOpenMobile && onOpenMobile()
                  }
                  aria-label="Index Menu"
                  aria-expanded={isMobileOpen}
                  className={`min-h-[54px] w-full flex flex-col items-center justify-center gap-0.5 rounded-lg py-1 px-0.5 text-center transition-colors cursor-pointer select-none ${
                    isMobileOpen ? 'text-[#FFD700]' : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <Layers className={`w-5 h-5 shrink-0 mx-auto ${isMobileOpen ? 'text-[#FFD700] drop-shadow-[0_0_6px_rgba(255,215,0,0.5)]' : 'text-stone-400'}`} />
                  <span className={`w-full text-[10px] font-serif leading-[1.12] text-center flex flex-col items-center justify-center min-h-[22.4px] ${isMobileOpen ? 'font-bold text-[#FFD700]' : 'font-medium'}`}>
                    <span className="block whitespace-nowrap text-center">Index</span>
                  </span>
                </button>
              </div>
            </nav>

            {/* 3. Mobile Centered Index Drawer */}
            {isMobileOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="fixed inset-0 z-[70] flex items-center justify-center p-3"
              >
                {/* Backdrop */}
                <div 
                  onClick={onCloseMobile}
                  className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
                />

                {/* Centered Index Panel */}
                <div className="relative w-full max-w-sm max-h-[85dvh] rounded-2xl bg-gradient-to-b from-stone-950 via-[#14110f] to-stone-950 border border-amber-500/35 p-4 sm:p-5 shadow-2xl flex flex-col z-10 overflow-y-auto no-scrollbar">
                  <div className="relative flex items-center justify-center pb-3.5 border-b border-amber-500/20 mb-3">
                    <div className="flex items-center justify-center gap-2 text-center">
                      <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                      <span className="sr-only">Soul Sanctum</span>
                      <img
                        src="/images/soul-sanctum-masthead-gold.png?v=8"
                        alt="Soul Sanctum"
                        width={1415}
                        height={152}
                        draggable={false}
                        className="h-[20px] w-auto object-contain"
                      />
                    </div>
                    <button
                      onClick={onCloseMobile}
                      className="absolute right-0 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-stone-300 hover:text-white bg-white/10 cursor-pointer"
                      aria-label="Close"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto no-scrollbar">
                    {renderNavList(true)}
                  </div>
                </div>
              </div>
            )}
          </>,
          document.body
        )}
    </>
  );
};

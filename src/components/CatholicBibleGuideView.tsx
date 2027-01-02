import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  FileText,
  Search,
} from 'lucide-react';
import {
  CATHOLIC_BIBLE_GUIDE_BOOKS,
  CANON_HISTORY_SECTIONS,
  FOUR_SENSES_OF_SCRIPTURE,
  SALVATION_HISTORY_ERAS,
  GUIDE_PAGE_LAYOUT,
  getBookStartPage,
  getBookEndPage,
  getSalvationEra,
  type BibleGuideBook,
} from '../data/bibleGuide';
import {
  SANCTUM_NAVIGATE_EVENT,
  getSanctumLocation,
  navigateSanctum,
  setSanctumHash,
} from '../utils/sanctumNavigation';

type BookFilter = 'all' | 'ot' | 'deutero' | 'nt';

const PDF_DOWNLOAD_URL =
  '/downloads/Soul-Sanctum-Catholic-Bible-Guide.pdf?download=1';
const PDF_VIEW_URL = '/downloads/Soul-Sanctum-Catholic-Bible-Guide.pdf';

export function CatholicBibleGuideView() {
  const mainRef = useRef<HTMLElement | null>(null);
  const [activeCanonIdx, setActiveCanonIdx] = useState(0);
  const [filter, setFilter] = useState<BookFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState<number | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const param = Number(new URLSearchParams(getSanctumLocation().search).get('book'));
      if (Number.isInteger(param) && param >= 1 && param <= CATHOLIC_BIBLE_GUIDE_BOOKS.length) {
        return param;
      }
    }
    return 1;
  });
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATHOLIC_BIBLE_GUIDE_BOOKS.filter((book) => {
      if (filter === 'ot' && book.testament !== 'Old Testament') return false;
      if (filter === 'nt' && book.testament !== 'New Testament') return false;
      if (filter === 'deutero' && !book.isDeuterocanonical) return false;
      if (selectedPeriod !== null && book.timelinePeriod !== selectedPeriod) {
        return false;
      }
      if (!q) return true;
      return (
        book.name.toLowerCase().includes(q) ||
        book.latinName.toLowerCase().includes(q) ||
        book.section.toLowerCase().includes(q) ||
        book.mainMessage.toLowerCase().includes(q) ||
        book.catholicBeliefsAndDogmas.toLowerCase().includes(q)
      );
    });
  }, [filter, searchQuery, selectedPeriod]);

  const activeBook: BibleGuideBook = useMemo(() => {
    return (
      CATHOLIC_BIBLE_GUIDE_BOOKS.find((b) => b.order === selectedOrder) ||
      CATHOLIC_BIBLE_GUIDE_BOOKS[0]
    );
  }, [selectedOrder]);

  const activeCanon = CANON_HISTORY_SECTIONS[activeCanonIdx];

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const selectBookAndScroll = (order: number) => {
    setSelectedOrder(order);
    const el = document.getElementById('book-study-reader');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTimelinePeriodSelect = (period: number) => {
    const nextPeriod = selectedPeriod === period ? null : period;
    setSelectedPeriod(nextPeriod);
    if (nextPeriod !== null) {
      setFilter('all');
      const firstMatch = CATHOLIC_BIBLE_GUIDE_BOOKS.find(
        (b) => b.timelinePeriod === nextPeriod
      );
      if (firstMatch) setSelectedOrder(firstMatch.order);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let timers: number[] = [];
    let resizeObserver: ResizeObserver | null = null;
    let activeTargetId = '';
    let userScrolled = false;

    const clearTimersAndObserver = () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
    };

    const markUserScrolled = () => {
      userScrolled = true;
      clearTimersAndObserver();
    };

    window.addEventListener('wheel', markUserScrolled, { passive: true, once: true });
    window.addEventListener('touchstart', markUserScrolled, { passive: true, once: true });
    window.addEventListener('keydown', markUserScrolled, { passive: true, once: true });

    const scrollToTargetFromUrl = () => {
      clearTimersAndObserver();
      userScrolled = false;

      const loc = getSanctumLocation();
      const params = new URLSearchParams(loc.search);
      const bookParam = Number(params.get('book'));
      if (
        Number.isInteger(bookParam) &&
        bookParam >= 1 &&
        bookParam <= CATHOLIC_BIBLE_GUIDE_BOOKS.length
      ) {
        setSelectedOrder(bookParam);
      }

      const rawHash = loc.hash.replace(/^#/, '').trim();
      const viewParam = (params.get('view') || '').toLowerCase();
      const sectionParam = (params.get('section') || '').trim();
      const isTimelineRoute =
        /^\/(salvation-timeline|timeline)\/?$/i.test(loc.pathname) ||
        viewParam === 'salvation-timeline' ||
        viewParam === 'timeline' ||
        params.get('timeline') === '1';

      const targetId =
        rawHash ||
        sectionParam ||
        (isTimelineRoute ? 'salvation-timeline' : '');

      activeTargetId = targetId;

      if (!targetId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const alignNow = () => {
        if (userScrolled || !activeTargetId) return;
        const el = document.getElementById(activeTargetId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (Math.abs(rect.top - 96) > 8) {
            el.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        }
      };

      requestAnimationFrame(() => {
        alignNow();
        [80, 220, 500, 1000, 1800].forEach((delay) => {
          timers.push(window.setTimeout(alignNow, delay));
        });
        if (typeof ResizeObserver !== 'undefined' && mainRef.current) {
          resizeObserver = new ResizeObserver(() => alignNow());
          resizeObserver.observe(mainRef.current);
          timers.push(
            window.setTimeout(() => {
              if (resizeObserver) {
                resizeObserver.disconnect();
                resizeObserver = null;
              }
            }, 2400)
          );
        }
      });
    };

    const onWindowLoad = () => {
      if (!userScrolled) scrollToTargetFromUrl();
    };

    scrollToTargetFromUrl();
    window.addEventListener('hashchange', scrollToTargetFromUrl);
    window.addEventListener('popstate', scrollToTargetFromUrl);
    window.addEventListener(SANCTUM_NAVIGATE_EVENT, scrollToTargetFromUrl);
    if (document.readyState !== 'complete') {
      window.addEventListener('load', onWindowLoad, { once: true });
    }

    return () => {
      clearTimersAndObserver();
      window.removeEventListener('wheel', markUserScrolled);
      window.removeEventListener('touchstart', markUserScrolled);
      window.removeEventListener('keydown', markUserScrolled);
      window.removeEventListener('hashchange', scrollToTargetFromUrl);
      window.removeEventListener('popstate', scrollToTargetFromUrl);
      window.removeEventListener(SANCTUM_NAVIGATE_EVENT, scrollToTargetFromUrl);
      window.removeEventListener('load', onWindowLoad);
    };
  }, []);

  const scrollToSection = (
    sectionId: string,
    e?: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (e) {
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        e.button !== 0
      ) {
        return;
      }
      e.preventDefault();
    }
    setSanctumHash(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const p1 = getBookStartPage(activeBook.order);
  const p2 = getBookEndPage(activeBook.order);
  const activeEra = getSalvationEra(activeBook.timelinePeriod);
  const progressPct = Math.round(
    (activeBook.order / CATHOLIC_BIBLE_GUIDE_BOOKS.length) * 100
  );

  return (
    <div className="min-h-screen bg-white text-[#1C1917] selection:bg-[#7B1E24]/15 selection:text-[#7B1E24]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-6">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="/?tab=catholic-bibles&mode=study-guide"
              onClick={(e) =>
                navigateSanctum('/?tab=catholic-bibles&mode=study-guide', e)
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DDD7CB] bg-[#F7F6F3] hover:bg-[#EFECE6] text-[13px] font-medium text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#7B1E24]" />
              <span>Study Guide</span>
            </a>
            <a
              href="/"
              onClick={(e) => navigateSanctum('/', e)}
              className="hidden sm:inline-block font-serif text-xl font-semibold tracking-tight text-[#1C1917] hover:text-[#7B1E24] transition-colors whitespace-nowrap shrink-0"
            >
              Soul Sanctum
            </a>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#575047]">
            <a
              href="#canon-history"
              onClick={(e) => scrollToSection('canon-history', e)}
              className="hover:text-[#7B1E24] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Canon History
            </a>
            <a
              href="#salvation-timeline"
              onClick={(e) => scrollToSection('salvation-timeline', e)}
              className="hover:text-[#7B1E24] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Timeline
            </a>
            <a
              href="#book-directory"
              onClick={(e) => scrollToSection('book-directory', e)}
              className="font-serif text-base font-medium hover:text-[#7B1E24] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              73 Books
            </a>
            <a
              href="/"
              onClick={(e) => navigateSanctum('/', e)}
              className="hover:text-[#7B1E24] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sanctuary Home
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#salvation-timeline"
              onClick={(e) => scrollToSection('salvation-timeline', e)}
              className="md:hidden inline-flex items-center px-3 py-1.5 text-[13px] font-medium text-[#7B1E24] bg-[#F7F6F3] border border-[#DDD7CB] rounded-md whitespace-nowrap shrink-0"
            >
              Timeline
            </a>
            <a
              href={PDF_DOWNLOAD_URL}
              download="Soul-Sanctum-Catholic-Bible-Guide.pdf"
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-[13px] font-semibold tracking-wide text-[#FBF9F5] bg-[#7B1E24] hover:bg-[#5E161B] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B1E24]"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xs:inline sm:inline">Download PDF</span>
              <span className="sm:hidden">PDF</span>
            </a>
          </div>
        </div>
      </header>

      <main ref={mainRef} className="max-w-7xl mx-auto px-6 py-12 lg:py-16 space-y-20">
        {/* Hero Monograph Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch border-b border-[#E5DEC9] pb-14">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="font-serif text-sm tracking-[0.14em] uppercase text-[#7B1E24] font-semibold">
                Complete Illustrated Monograph · 73 Canonical Books · 156 Pages
              </p>
              <h1
                className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-[#1C1917]"
                style={{ textWrap: 'balance' }}
              >
                The Catholic Bible Guide: From Genesis to Revelation
              </h1>
              <p className="font-serif text-lg leading-relaxed text-[#4A433B] max-w-2xl">
                An archival two-page study of every book in the Catholic Bible—including
                the complete history of the Sacred Canon, all seven Deuterocanonical
                books, museum art and historic architecture, Catholic exegesis of
                difficult passages, doctrinal foundations, and a continuous page-to-page
                salvation timeline.
              </p>
            </div>

            <div className="space-y-5 pt-2">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={PDF_DOWNLOAD_URL}
                  download="Soul-Sanctum-Catholic-Bible-Guide.pdf"
                  className="font-serif inline-flex items-center gap-2.5 px-6 py-3 text-base font-semibold text-[#FBF9F5] bg-[#7B1E24] hover:bg-[#5E161B] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B1E24]"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  Download Illustrated PDF (156 Pages)
                </a>
                <a
                  href={PDF_VIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1C1917] bg-[#F7F6F3] hover:bg-[#EFECE6] border border-[#DDD7CB] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B1E24]"
                >
                  <FileText className="w-4 h-4 shrink-0 text-[#7B1E24]" />
                  Preview PDF
                </a>
              </div>

              <div className="font-serif flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#575047]">
                <span>46 Old Testament Books (7 Deuterocanonical)</span>
                <span aria-hidden="true">·</span>
                <span>27 New Testament Books</span>
                <span aria-hidden="true">·</span>
                <span>78 Real Museum Artworks &amp; Landmarks</span>
                <span aria-hidden="true">·</span>
                <span>PDF Print Edition (15.8 MB)</span>
              </div>
            </div>
          </div>

          <figure className="lg:col-span-5 flex flex-col justify-between bg-[#F7F6F3] border border-[#E2DDD2] p-4">
            <div className="relative flex-1 min-h-[260px] bg-[#EFECE6] overflow-hidden flex items-center justify-center">
              {!failedImages['cover'] ? (
                <img
                  src="/images/bible-guide/cover-sanctuary.jpg?v=7"
                  alt="Jesus Expounding the Scriptures at Emmaus — Luke 24:25–27"
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed('cover')}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="p-8 text-center font-serif text-[#575047]">
                  <BookOpen className="w-10 h-10 mx-auto mb-3 text-[#7B1E24]" />
                  <p className="text-base font-medium">
                    The Catholic Bible Guide — Frontispiece
                  </p>
                </div>
              )}
            </div>
            <figcaption className="mt-3 space-y-1 text-sm font-serif text-[#575047] leading-relaxed">
              <p className="font-semibold text-[#1C1917]">
                Jesus Expounding the Scriptures at Emmaus (Luke 24:25–27)
              </p>
              <p>
                The risen Christ points with his scarred hand across the scrolls of Moses
                and the Prophets as Cleopas and his companion listen with burning hearts
                along the road to Emmaus. Featured on Page 1 of the downloadable PDF edition.
              </p>
            </figcaption>
          </figure>
        </section>

        {/* Sacred Scenes Gallery — All 73 Books */}
        <section
          id="caravaggio-cycle"
          className="border-b border-[#E5DEC9] pb-14 space-y-6 scroll-mt-24"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-serif text-sm tracking-[0.14em] uppercase text-[#7B1E24] font-semibold">
                Sacred Scripture Gallery · All 73 Canonical Books + Cover
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                Sacred Scenes from Genesis to Revelation
              </h2>
            </div>
            <p className="font-serif italic text-base text-[#665D52]">
              Select any scene to open its two-page book spread below.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                order: 1,
                slug: '01-genesis',
                book: 'Genesis',
                scene: 'The Sacrifice of Isaac on Mount Moriah',
                citation: 'Genesis 22:9–13',
                caption:
                  'An angel seizes Abraham’s wrist to stay the knife over bound Isaac atop the stone altar, while the substitute ram waits caught in thorns.',
              },
              {
                order: 2,
                slug: '02-exodus',
                book: 'Exodus',
                scene: 'The Parting of the Red Sea',
                citation: 'Exodus 14:21–22',
                caption:
                  'Moses lifts his staff over the glistening seabed as towering walls of sea water part beneath a shaft of light and Israelites surge safely across.',
              },
              {
                order: 3,
                slug: '03-leviticus',
                book: 'Leviticus',
                scene: 'Fire from the Lord Consuming the Altar Offering',
                citation: 'Leviticus 9:23–24',
                caption:
                  'A blazing pillar of fire descends from heaven onto the bronze altar as Moses and Aaron raise their hands in blessing and the astonished assembly falls in awe.',
              },
              {
                order: 4,
                slug: '04-numbers',
                book: 'Numbers',
                scene: 'The Bronze Serpent in the Wilderness',
                citation: 'Numbers 21:8–9',
                caption:
                  'Beneath dark desert cliffs, Moses points upward to the hammered-bronze serpent gleaming on an acacia pole while a mother lifts her feverish son’s gaze in faith.',
              },
              {
                order: 5,
                slug: '05-deuteronomy',
                book: 'Deuteronomy',
                scene: 'Moses Viewing the Promised Land from Mount Nebo',
                citation: 'Deuteronomy 34:1–5',
                caption:
                  'Leaning on his shepherd’s staff in the twilight wind atop Mount Nebo, aged Moses gazes down toward the Jordan Valley and the sunlit palms of Jericho.',
              },
              {
                order: 6,
                slug: '06-joshua',
                book: 'Joshua',
                scene: 'The Ark of the Covenant Crossing the Jordan',
                citation: 'Joshua 3:14–17',
                caption:
                  'Barefoot Levitical priests carry the Ark with its golden cherubim across the dry riverbed while Jordan’s dark waters stand piled back under Joshua’s command.',
              },
              {
                order: 7,
                slug: '07-judges',
                book: 'Judges',
                scene: 'Samson Pulling Down the Pillars of the Temple',
                citation: 'Judges 16:28–30',
                caption:
                  'Chained and blinded, Samson braces between the massive carved columns of the Philistine temple as stones shatter downward and daylight bursts through the collapsing roof.',
              },
              {
                order: 8,
                slug: '08-ruth',
                book: 'Ruth',
                scene: 'Ruth Gleaning in the Barley Field of Boaz',
                citation: 'Ruth 2:4–16',
                caption:
                  'Kneeling beside a terracotta water jug in Bethlehem’s harvest field, Ruth gathers bearded barley as Boaz instructs his reapers to leave extra sheaves behind.',
              },
              {
                order: 9,
                slug: '09-1-samuel',
                book: '1 Samuel',
                scene: 'Samuel Anointing Young David at Bethlehem',
                citation: '1 Samuel 16:11–13',
                caption:
                  'Aged Prophet Samuel pours golden olive oil from a hollowed ram’s horn over kneeling young David while Jesse and his elder brothers look on in stunned shadow.',
              },
              {
                order: 10,
                slug: '10-2-samuel',
                book: '2 Samuel',
                scene: 'The Prophet Nathan Confronting King David',
                citation: '2 Samuel 12:1–7',
                caption:
                  'Prophet Nathan points across the raking window light toward conscience-stricken King David recoiling upon his throne beside oil lamp and parchment scroll.',
              },
              {
                order: 11,
                slug: '11-1-kings',
                book: '1 Kings',
                scene: 'Elijah on Mount Carmel',
                citation: '1 Kings 18:31–39',
                caption:
                  'As Elijah prays beside the twelve-stone altar encircled by a water-filled trench, heavenly fire crashes down and the elders fall face-down in awe.',
              },
              {
                order: 12,
                slug: '12-2-kings',
                book: '2 Kings',
                scene: 'Elijah Taken Up in a Chariot of Fire',
                citation: '2 Kings 2:11–12',
                caption:
                  'A blazing chariot drawn by horses of fire sweeps Elijah heavenward in a whirlwind as Elisha tears his tunic beside the prophet’s fallen hairy mantle.',
              },
              {
                order: 13,
                slug: '13-1-chronicles',
                book: '1 Chronicles',
                scene: 'David Bringing the Ark into Jerusalem',
                citation: '1 Chronicles 15:25–28',
                caption:
                  'Clad in a plain white linen ephod, King David plays the ten-stringed kinnor lyre before the golden Ark as Levites sound silver trumpets, shofars, and cymbals.',
              },
              {
                order: 14,
                slug: '14-2-chronicles',
                book: '2 Chronicles',
                scene: 'The Dedication of Solomon’s Temple',
                citation: '2 Chronicles 7:1–3',
                caption:
                  'Before the bronze altar and the pillars Jachin and Boaz, Solomon kneels with raised palms as the radiant glory cloud fills the sanctuary and priests bow face-down.',
              },
              {
                order: 15,
                slug: '15-ezra',
                book: 'Ezra',
                scene: 'Ezra’s Penitential Prayer before the Temple',
                citation: 'Ezra 9:3–6',
                caption:
                  'In a torn dark-blue tunic beside unrolled Torah scrolls and a clay oil lamp, Ezra lifts his hands in tearful intercession amid humbled returned exiles.',
              },
              {
                order: 16,
                slug: '16-nehemiah',
                book: 'Nehemiah',
                scene: 'Rebuilding the Walls of Jerusalem',
                citation: 'Nehemiah 4:16–18',
                caption:
                  'Under Nehemiah’s watch, Judean masons spread mortar with bronze trowels while keeping short iron swords strapped to their waists and spears within arm’s reach.',
              },
              {
                order: 17,
                slug: '17-tobit',
                book: 'Tobit',
                scene: 'Tobias and the Archangel Raphael at the Tigris',
                citation: 'Tobit 6:1–6',
                caption:
                  'By the riverside campfire, Tobias holds the freshly caught fish while the disguised wingless Archangel Raphael counsels him beside their loyal traveling dog.',
              },
              {
                order: 18,
                slug: '18-judith',
                book: 'Judith',
                scene: 'Judith Praying in Bethulia Before Her Mission',
                citation: 'Judith 9:1–14',
                caption:
                  'Kneeling on ash-dusted stone in widow’s sackcloth, Judith lifts her hands in prayer as her maidservant bows behind and her festive linen waits neatly folded nearby.',
              },
              {
                order: 19,
                slug: '19-esther',
                book: 'Esther',
                scene: 'Queen Esther Before King Ahasuerus',
                citation: 'Esther 5:1–2',
                caption:
                  'Weakened from three days of fasting, Esther steps into the palace light as King Ahasuerus extends his gleaming golden scepter across the beam in mercy.',
              },
              {
                order: 20,
                slug: '20-1-maccabees',
                book: '1 Maccabees',
                scene: 'The Rededication of the Temple Altar',
                citation: '1 Maccabees 4:47–54',
                caption:
                  'Beside the newly built altar of uncut stones, priests kindle the seven-branched golden menorah while Judas Maccabeus stands watch with sword sheathed.',
              },
              {
                order: 21,
                slug: '21-2-maccabees',
                book: '2 Maccabees',
                scene: 'The Courage of the Mother and Her Youngest Son',
                citation: '2 Maccabees 7:1–29',
                caption:
                  'Steadying her son beside the platter of forbidden meat, the mother urges faithfulness to God beneath the stern gaze of King Antiochus IV and his guards.',
              },
              {
                order: 22,
                slug: '22-job',
                book: 'Job',
                scene: 'The Lord Answering Job Out of the Whirlwind',
                citation: 'Job 38:1–7',
                caption:
                  'Kneeling on wind-lashed stone with hand pressed to his mouth, Job looks upward in awe as a towering lightning-lit whirlwind descends through swirling storm clouds.',
              },
              {
                order: 23,
                slug: '23-psalms',
                book: 'Psalms',
                scene: 'King David Singing the Penitential Psalm',
                citation: 'Psalm 51',
                caption:
                  'With his hammered-gold crown laid aside beside a parchment scroll, reed pen, and smoking oil lamp, David lifts his face in contrition over a ten-stringed kinnor lyre.',
              },
              {
                order: 24,
                slug: '24-proverbs',
                book: 'Proverbs',
                scene: 'King Solomon Writing the Proverbs',
                citation: 'Proverbs 1:1–7',
                caption:
                  'Crown laid aside beside a bronze balance scale, oil lamp, and pomegranate, Solomon pauses over his scroll while a young scribe waits quietly in shadow.',
              },
              {
                order: 25,
                slug: '25-ecclesiastes',
                book: 'Ecclesiastes',
                scene: 'Qoheleth Contemplating “Vanity of Vanities”',
                citation: 'Ecclesiastes 1:2; 12:1–7',
                caption:
                  'Beside a tilted tarnished crown, smoking extinguished lamp, cracked pitcher, and withered fig leaves, the Preacher meditates calmly on what endures.',
              },
              {
                order: 26,
                slug: '26-song-of-songs',
                book: 'Song of Songs',
                scene: 'The Bride and Bridegroom in the Enclosed Garden',
                citation: 'Song of Songs 2:10–13; 4:12',
                caption:
                  'Under blossoming fig branches, grapevines, and pomegranates beside a stone fountain pool, the bridegroom gestures toward white lilies before his modest bride.',
              },
              {
                order: 27,
                slug: '27-wisdom',
                book: 'Wisdom',
                scene: 'Solomon Choosing Wisdom Above Riches',
                citation: 'Wisdom 7:7–26; 9:4',
                caption:
                  'Pushing aside an open chest of gold coins and jeweled crown, young Solomon reaches toward veiled Lady Wisdom bearing a scroll and pure glowing crystal lamp.',
              },
              {
                order: 28,
                slug: '28-sirach',
                book: 'Sirach',
                scene: 'Ben Sira Teaching in the House of Instruction',
                citation: 'Sirach 51:23',
                caption:
                  'Seated beneath arched limestone shadows with an unrolled Hebrew scroll, aged sage Ben Sira instructs earnest students seated on woven reed mats.',
              },
              {
                order: 29,
                slug: '29-isaiah',
                book: 'Isaiah',
                scene: 'The Calling of Isaiah',
                citation: 'Isaiah 6:1–8',
                caption:
                  'Through swirling Temple incense smoke, a six-winged seraph sweeps down holding bronze tongs with a glowing live coal before kneeling Isaiah’s parted lips.',
              },
              {
                order: 30,
                slug: '30-jeremiah',
                book: 'Jeremiah',
                scene: 'Jeremiah at the Potter’s House',
                citation: 'Jeremiah 18:1–6',
                caption:
                  'In a shadowed Jerusalem workshop, a potter reshapes wet clay on the wheel as hooded Prophet Jeremiah contemplates how God reforms Israel.',
              },
              {
                order: 31,
                slug: '31-lamentations',
                book: 'Lamentations',
                scene: 'Jeremiah Mourning Over the Ruins of Jerusalem',
                citation: 'Lamentations 1:1–2; 3:22–23',
                caption:
                  'Seated beneath a shattered archway beside a scroll, weeping Jeremiah gazes past ruined walls toward a sliver of hopeful dawn light.',
              },
              {
                order: 32,
                slug: '32-baruch',
                book: 'Baruch',
                scene: 'Baruch Reading the Scroll to the Exiles in Babylon',
                citation: 'Baruch 1:1–4',
                caption:
                  'Beneath a hanging oil lamp with a Mesopotamian ziggurat visible through the night arch, Baruch reads prophecy to weeping Jewish exiles.',
              },
              {
                order: 33,
                slug: '33-ezekiel',
                book: 'Ezekiel',
                scene: 'The Valley of Dry Bones',
                citation: 'Ezekiel 37:1–10',
                caption:
                  'As Ezekiel prophesies beneath storm clouds, golden light pours over the valley and scattered bones rise into living figures clothed in mist.',
              },
              {
                order: 34,
                slug: '34-daniel',
                book: 'Daniel',
                scene: 'Daniel in the Lions’ Den',
                citation: 'Daniel 6:16–23',
                caption:
                  'Kneeling inside a shaft of morning light, Daniel prays calmly as lions rest subdued and an angel lays a steadying hand near the lion’s mane.',
              },
              {
                order: 35,
                slug: '35-hosea',
                book: 'Hosea',
                scene: 'Hosea Redeeming Gomer in Compassion',
                citation: 'Hosea 3:1–3',
                caption:
                  'Setting silver shekels beside a wooden bushel of barley before a stern merchant, Hosea gazes with forgiving mercy toward weeping Gomer.',
              },
              {
                order: 36,
                slug: '36-joel',
                book: 'Joel',
                scene: 'Joel Calling the Elders to Sacred Fast and Promise of the Spirit',
                citation: 'Joel 2:12–17, 28',
                caption:
                  'Between the Temple porch and the bronze altar, priests and elders weep in sackcloth as Joel points skyward into golden light, summoning Judah to rend their hearts.',
              },
              {
                order: 37,
                slug: '37-amos',
                book: 'Amos',
                scene: 'Amos Holding the Plumb Line Before Priest Amaziah',
                citation: 'Amos 7:7–15; 5:24',
                caption:
                  'Holding a shepherd’s crook and bronze plumb bob, Amos confronts the ornate priest Amaziah beside the sanctuary incense vessel with God’s call to true justice.',
              },
              {
                order: 38,
                slug: '38-obadiah',
                book: 'Obadiah',
                scene: 'Obadiah Prophesying Against the Pride of Edom',
                citation: 'Obadiah 1:1–4',
                caption:
                  'On a shadowed crag beneath wheeling eagles, Obadiah points across a dark chasm to Edom’s crimson sandstone cliff strongholds, foretelling pride brought low.',
              },
              {
                order: 39,
                slug: '39-jonah',
                book: 'Jonah',
                scene: 'Jonah Delivered onto the Shore by the Great Fish',
                citation: 'Jonah 2:10',
                caption:
                  'Soaked and kneeling on the rocky shore, Jonah lifts his face into golden dawn light while the great fish recedes into foaming surf behind him.',
              },
              {
                order: 40,
                slug: '40-micah',
                book: 'Micah',
                scene: 'Micah Foretelling the Ruler Born in Bethlehem',
                citation: 'Micah 5:1–4; 6:8',
                caption:
                  'Beside a stone sheepfold and resting flock, Micah points toward humble Bethlehem illuminated beneath parted night clouds as the birthplace of the coming ruler.',
              },
              {
                order: 41,
                slug: '41-nahum',
                book: 'Nahum',
                scene: 'Nahum Proclaiming the Fall of Nineveh Over the Dark Tigris',
                citation: 'Nahum 1:3–7; 2:6–8',
                caption:
                  'Holding his prophetic scroll beneath lightning storm clouds, Nahum overlooks the dark Tigris as distant Nineveh’s river gates burn in judgment.',
              },
              {
                order: 42,
                slug: '42-habakkuk',
                book: 'Habakkuk',
                scene: 'Habakkuk Keeping Watch on the Rampart Tower',
                citation: 'Habakkuk 2:1–4; 3:17–19',
                caption:
                  'Atop a limestone watchtower above dark Judean hills at twilight, Habakkuk stands by his scroll and writing tablet, looking up into golden light with steadfast faith.',
              },
              {
                order: 43,
                slug: '43-zephaniah',
                book: 'Zephaniah',
                scene: 'Zephaniah Comforting the Humble Remnant in Jerusalem',
                citation: 'Zephaniah 3:12–17',
                caption:
                  'In a shadowed Jerusalem courtyard at dusk, Zephaniah encourages the poor and faithful remnant gathered in warm evening light proclaiming the Lord’s rejoicing mercy.',
              },
              {
                order: 44,
                slug: '44-haggai',
                book: 'Haggai',
                scene: 'Haggai Urging Zerubbabel and Joshua to Rebuild the Temple',
                citation: 'Haggai 1:7–14; 2:4–9',
                caption:
                  'Amid Temple ruins in 520 BC, aged Haggai points toward fresh cedar timbers and limestone blocks before Zerubbabel, High Priest Joshua, and pausing builders.',
              },
              {
                order: 45,
                slug: '45-zechariah',
                book: 'Zechariah',
                scene: 'Zechariah’s Vision of the Golden Lampstand and Two Olive Trees',
                citation: 'Zechariah 4:1–6',
                caption:
                  'Kneeling beside a wingless messenger at night, Zechariah beholds the golden lampstand fed directly by two living olive trees glowing in warm flame-light.',
              },
              {
                order: 46,
                slug: '46-malachi',
                book: 'Malachi',
                scene: 'Malachi Foretelling the Pure Offering Among the Nations',
                citation: 'Malachi 1:11; 3:1–3',
                caption:
                  'At sunrise in the Second Temple courtyard, Malachi gestures across a stone altar as a humble priest pours pure frankincense onto glowing embers.',
              },
              {
                order: 47,
                slug: '47-matthew',
                book: 'Matthew',
                scene: 'The Calling of St. Matthew in Capernaum',
                citation: 'Matthew 9:9',
                caption:
                  'In a first-century Judean tax booth strewn with bronze and silver coins, Matthew points to himself as Jesus—standing beside Peter—summons him through a shaft of light.',
              },
              {
                order: 48,
                slug: '48-mark',
                book: 'Mark',
                scene: 'Jesus Calming the Storm on the Sea of Galilee',
                citation: 'Mark 4:37–41',
                caption:
                  'Standing calmly in the stern of a storm-tossed first-century fishing boat, Jesus raises his hand beneath parting moonlight as frightened disciples cling to the hull.',
              },
              {
                order: 49,
                slug: '49-luke',
                book: 'Luke',
                scene: 'The Annunciation to Mary at Nazareth',
                citation: 'Luke 1:26–38',
                caption:
                  'Inside a humble first-century Galilean home bathed in golden dusk light, the Archangel Gabriel kneels holding a white lily before young Mary in startled reverence.',
              },
              {
                order: 50,
                slug: '50-john',
                book: 'John',
                scene: 'The Baptism of Jesus at Dawn',
                citation: 'John 1:29–34',
                caption:
                  'In bright early-morning light along the Jordan, John the Baptist pours water over Jesus as the Spirit descends like a dove through parted dawn clouds while disciples look on.',
              },
              {
                order: 51,
                slug: '51-acts',
                book: 'Acts',
                scene: 'Pentecost in the Upper Room',
                citation: 'Acts 2:1–4',
                caption:
                  'Gathered around the Virgin Mary in Jerusalem’s upper room, the apostles lift their faces and weathered hands as tongues as of fire descend through rushing light.',
              },
              {
                order: 52,
                slug: '52-romans',
                book: 'Romans',
                scene: 'Paul Dictating the Letter to the Romans to Tertius',
                citation: 'Romans 16:1, 22; 1:16–17',
                caption:
                  'Beneath a hanging oil lamp in Corinth, Paul gestures emphatically as Tertius writes on papyrus and Phoebe waits holding a leather scroll case ready for Rome.',
              },
              {
                order: 53,
                slug: '53-1-corinthians',
                book: '1 Corinthians',
                scene: 'The Breaking of Bread in the Corinthian House Church',
                citation: '1 Corinthians 10:16; 11:23–26',
                caption:
                  'Around a simple wooden table lit by a flickering clay lamp, diverse early Christians gather in unity as an elder breaks bread beside a hammered bronze chalice.',
              },
              {
                order: 54,
                slug: '54-2-corinthians',
                book: '2 Corinthians',
                scene: 'Treasure in Earthen Vessels',
                citation: '2 Corinthians 4:7–10; 12:9',
                caption:
                  'In a shadowed tentmaker’s workshop beside parchment scrolls, the scarred Apostle Paul meditates upon a bright flame shining inside a cracked terracotta jar.',
              },
              {
                order: 55,
                slug: '55-galatians',
                book: 'Galatians',
                scene: 'Paul Confronting Peter at Antioch for the Freedom of the Gospel',
                citation: 'Galatians 2:11–14; 5:1',
                caption:
                  'In a colonnaded courtyard of Antioch beside a shared fellowship table, Paul speaks boldly to Peter under afternoon light as Jewish and Gentile believers listen.',
              },
              {
                order: 56,
                slug: '56-ephesians',
                book: 'Ephesians',
                scene: 'Paul Writing of the Armor of God in Chains',
                citation: 'Ephesians 6:10–17; 3:1',
                caption:
                  'Chained by the wrist inside a Roman prison chamber, Paul pauses beside his scroll to regard the guard’s iron armor, shield, and helmet in diagonal afternoon light.',
              },
              {
                order: 57,
                slug: '57-philippians',
                book: 'Philippians',
                scene: 'The Midnight Earthquake Freeing Paul and Silas',
                citation: 'Philippians 4:4; Acts 16:25–26',
                caption:
                  'As violent tremors crack the dungeon walls, chains snap open and heavy doors burst wide, Paul and Silas leap joyfully from shattered stocks into blazing light before the trembling jailer.',
              },
              {
                order: 58,
                slug: '58-colossians',
                book: 'Colossians',
                scene: 'Paul Entrusting the Letter to Tychicus and Onesimus',
                citation: 'Colossians 4:7–9; 1:15–18',
                caption:
                  'In shadowed lamplight, aged Paul hands a wax-sealed scroll to Tychicus as humble Onesimus stands beside him—a quiet witness to reconciliation in Christ.',
              },
              {
                order: 59,
                slug: '59-1-thessalonians',
                book: '1 Thessalonians',
                scene: 'Watching in Hope as Sons of the Light',
                citation: '1 Thessalonians 5:1–8; 4:13–17',
                caption:
                  'Beneath a vaulted stone portico as sunrise breaks across dark hills, Paul comforts grieving believers beside a glowing lamp, urging steadfast hope.',
              },
              {
                order: 60,
                slug: '60-2-thessalonians',
                book: '2 Thessalonians',
                scene: 'Laboring Night and Day as a Model of Steadfast Faith',
                citation: '2 Thessalonians 3:7–12; 2:15',
                caption:
                  'Wearing a leather apron beside rolled scrolls and flatbread in warm lamplight, Paul stitches goat-hair tent cloth while two young apprentices watch and learn.',
              },
              {
                order: 61,
                slug: '61-1-timothy',
                book: '1 Timothy',
                scene: 'The Laying On of Hands on Young Timothy',
                citation: '1 Timothy 4:12–14; 3:1–7',
                caption:
                  'Inside a quiet Ephesian house-church bathed in diagonal window light, aged Paul and three elders lay solemn hands on kneeling young Timothy’s bowed head.',
              },
              {
                order: 62,
                slug: '62-2-timothy',
                book: '2 Timothy',
                scene: 'Paul’s Final Letter from the Dungeon: “I Have Fought the Good Fight”',
                citation: '2 Timothy 4:6–8, 13',
                caption:
                  'Chained in a dark Roman dungeon beneath a single high beam of light, aged Paul writes his farewell beside his cloak and codices as Luke holds an oil lamp.',
              },
              {
                order: 63,
                slug: '63-titus',
                book: 'Titus',
                scene: 'Titus Appointing Presbyters in Crete',
                citation: 'Titus 1:5–9; 2:11–14',
                caption:
                  'Framed by olive branches and amphorae in a Cretan stone courtyard, Titus holds Paul’s letter and clasps the forearm of an elder chosen as presbyter.',
              },
              {
                order: 64,
                slug: '64-philemon',
                book: 'Philemon',
                scene: 'Philemon Welcoming Onesimus as a Beloved Brother',
                citation: 'Philemon 1:15–17',
                caption:
                  'In diagonal afternoon sunlight, dignified Philemon steps forward from Paul’s letter to embrace kneeling Onesimus as a beloved brother in Christ.',
              },
              {
                order: 65,
                slug: '65-hebrews',
                book: 'Hebrews',
                scene: 'Christ Our Great High Priest Entering the Sanctuary',
                citation: 'Hebrews 4:14–16; 9:11–12',
                caption:
                  'Bearing faint nail scars in pure unbleached priestly linen, Jesus passes through the parted crimson-gold veil beside rising incense smoke into golden light.',
              },
              {
                order: 66,
                slug: '66-james',
                book: 'James',
                scene: 'Faith Without Works Is Dead: Caring for the Widow and Orphan',
                citation: 'James 2:14–17; 1:27',
                caption:
                  'In a shadowed Jerusalem doorway pierced by morning sunlight, a husband wraps a warm cloak around an orphan while his wife gives bread and soup to a widow.',
              },
              {
                order: 67,
                slug: '67-1-peter',
                book: '1 Peter',
                scene: 'Shepherd the Flock of God: St. Peter Writing from Rome',
                citation: '1 Peter 5:1–4; 1:6–9',
                caption:
                  'Beneath a glowing clay lamp in a Roman stone room, aged Peter rests weathered hands on parchment while Silvanus writes and Mark holds a second scroll.',
              },
              {
                order: 68,
                slug: '68-2-peter',
                book: '2 Peter',
                scene: 'The Transfiguration on the Holy Mountain',
                citation: '2 Peter 1:16–19',
                caption:
                  'Radiant in dazzling white garments above the rocky summit, Jesus stands between Moses and Elijah as Peter, James, and John fall back in awe amid swirling night clouds.',
              },
              {
                order: 69,
                slug: '69-1-john',
                book: '1 John',
                scene: '“God Is Love”: Aged St. John Teaching in Ephesus',
                citation: '1 John 4:7–12; 1:1–5',
                caption:
                  'In warm Ephesian lamplight, ancient white-haired Apostle John rests his thin weathered hands tenderly over the clasped hands of young disciples kneeling before him.',
              },
              {
                order: 70,
                slug: '70-2-john',
                book: '2 John',
                scene: 'Walking in Truth and Love: The Elect Lady and Her Children',
                citation: '2 John 1:1–6',
                caption:
                  'Gathered around an oak table by bronze oil lamp, a dignified Christian matron reads the unrolled letter aloud to her attentive children.',
              },
              {
                order: 71,
                slug: '71-3-john',
                book: '3 John',
                scene: 'Beloved Gaius Showing Hospitality to Traveling Missionaries',
                citation: '3 John 1:5–8',
                caption:
                  'In golden lamplight at his stone doorway, joyful Gaius welcomes two dusty traveling messengers with warm flatbread, a linen towel, and a foot-washing basin.',
              },
              {
                order: 72,
                slug: '72-jude',
                book: 'Jude',
                scene: 'Contend for the Faith Once Delivered',
                citation: 'Jude 1:3, 20–25',
                caption:
                  'Holding his scroll beneath storm clouds parted by moonlight, Jude lifts a burning oil lamp high beside braced faithful believers standing firm.',
              },
              {
                order: 73,
                slug: '73-revelation',
                book: 'Revelation',
                scene: 'The Vision of the Heavenly Jerusalem',
                citation: 'Revelation 21:1–4, 10–23',
                caption:
                  'From a rocky mountaintop, John and an angel bearing a golden measuring rod behold the foursquare golden city descending in light, with jeweled foundations, pearly gates, and the river of life.',
              },
            ].map((item) => (
              <figure
                key={item.slug}
                className="flex flex-col bg-[#F7F6F3] border border-[#E2DDD2] hover:border-[#7B1E24]/60 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => selectBookAndScroll(item.order)}
                  className="group block text-left p-3 pb-0 cursor-pointer"
                >
                  <div className="aspect-[16/10] bg-[#161210] overflow-hidden">
                    <img
                      src={`/images/bible-guide/${item.slug}.jpg?v=17`}
                      alt={`${item.book} — ${item.scene} (${item.citation})`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                </button>
                <figcaption className="p-3.5 pt-3 flex-1 flex flex-col gap-1.5">
                  <div className="font-serif flex items-baseline justify-between gap-2 text-sm font-semibold text-[#7B1E24]">
                    <span className="tracking-wide uppercase">
                      Book {String(item.order).padStart(2, '0')} · {item.book}
                    </span>
                    <span className="font-serif normal-case tracking-normal font-normal italic text-[#665D52]">
                      {item.citation}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectBookAndScroll(item.order)}
                    className="text-left font-serif text-base font-semibold text-[#1C1917] hover:text-[#7B1E24] leading-snug cursor-pointer"
                  >
                    {item.scene}
                  </button>
                  <p className="font-serif text-sm text-[#575047] leading-relaxed">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Section 1: History of the Catholic Canon of Scriptures */}
        <section id="canon-history" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E0D5] pb-5">
            <div className="space-y-1.5">
              <p className="font-serif text-sm tracking-[0.14em] uppercase text-[#9E7B3A] font-semibold">
                Pages 4–7 of the PDF Edition
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
                History of the Catholic Canon of Scriptures
              </h2>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#F4F2ED] rounded-lg overflow-x-auto">
              {CANON_HISTORY_SECTIONS.map((sec, idx) => (
                <button
                  key={sec.number}
                  type="button"
                  onClick={() => setActiveCanonIdx(idx)}
                  className={`font-serif px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCanonIdx === idx
                      ? 'bg-white text-[#7B1E24] shadow-xs'
                      : 'text-[#575047] hover:text-[#1C1917]'
                  }`}
                >
                  Part {sec.number} · {sec.period}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-1">
                <p className="font-serif text-sm tracking-[0.12em] uppercase text-[#7B1E24] font-semibold">
                  Part {activeCanon.number} of IV · {activeCanon.period}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                  {activeCanon.title}
                </h3>
                <p className="font-serif italic text-base text-[#665D52]">
                  {activeCanon.subtitle}
                </p>
              </div>

              <div className="space-y-4 font-serif text-base leading-[1.8] text-[#332E28] max-w-prose">
                {activeCanon.body.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className={
                      pIdx === 0
                        ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#7B1E24] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85] first-letter:mt-1'
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-2 space-y-1.5 max-w-prose">
                <p className="text-[13px] tracking-[0.14em] uppercase font-semibold text-[#7B1E24]">
                  Historical Archive Note
                </p>
                <p className="font-serif italic text-[15px] leading-relaxed text-[#2C2621]">
                  {activeCanon.keyFact}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <figure className="bg-[#F7F6F3] border border-[#E2DDD2] p-4">
                <div className="aspect-[4/3] bg-[#EFECE6] overflow-hidden flex items-center justify-center">
                  {!failedImages[activeCanon.imageSlug] ? (
                    <img
                      src={`/images/bible-guide/${activeCanon.imageSlug}.jpg?v=3`}
                      alt={activeCanon.imageTitle}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(activeCanon.imageSlug)}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <p className="text-sm font-serif text-[#665D52] p-6 text-center">
                      {activeCanon.imageTitle}
                    </p>
                  )}
                </div>
                <figcaption className="mt-3 space-y-1 text-sm font-serif text-[#575047] leading-relaxed">
                  <p className="font-semibold text-[#1C1917]">
                    {activeCanon.imageTitle}
                  </p>
                  <p>{activeCanon.imageAttribution}</p>
                </figcaption>
              </figure>

              <div className="border-t border-[#E5DEC9] pt-5 space-y-3">
                <p className="font-serif text-sm tracking-[0.12em] uppercase font-semibold text-[#9E7B3A]">
                  The Four Senses of Scripture (CCC 115–119)
                </p>
                <dl className="divide-y divide-[#E8E1D3]">
                  {FOUR_SENSES_OF_SCRIPTURE.map((sense) => (
                    <div key={sense.name} className="py-2.5">
                      <dt className="font-serif text-base font-semibold text-[#1C1917]">
                        {sense.name}{' '}
                        <span className="font-normal italic text-[#665D52]">
                          ({sense.latin})
                        </span>
                      </dt>
                      <dd className="mt-1 font-serif text-sm leading-relaxed text-[#4A433B]">
                        {sense.summary}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Master Salvation History Timeline (Genesis to Revelation) */}
        <section
          id="salvation-timeline"
          className="scroll-mt-24 bg-white space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E0D5] pb-5">
            <div className="space-y-1.5">
              <p className="font-serif text-sm tracking-[0.14em] uppercase text-[#9E7B3A] font-semibold">
                Pages 8–9 &amp; Every Book Spread (Pages 10–155)
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
                Salvation History Timeline: Genesis to Revelation
              </h2>
              <p className="font-serif text-base text-[#575047] max-w-2xl">
                Twelve covenant periods tracing God’s saving plan from Creation
                to the New Jerusalem. Select any period to filter the 73-book
                index below.
              </p>
            </div>
            {selectedPeriod !== null && (
              <button
                type="button"
                onClick={() => setSelectedPeriod(null)}
                className="font-serif text-sm font-medium text-[#1C1917] border border-[#1C1917] bg-white px-4 py-2 hover:bg-[#FAF9F6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Show all 12 periods
              </button>
            )}
          </div>

          {/* 12-Period Connected White Timeline Spine */}
          <div
            className="relative bg-white py-3"
            role="group"
            aria-label="Salvation History 12-period outline timeline"
          >
            <div
              className="hidden sm:block absolute left-4 right-4 top-[32px] h-px bg-[#D6D1C7]"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-y-5 gap-x-2">
              {SALVATION_HISTORY_ERAS.map((era) => {
                const isSelected = selectedPeriod === era.period;
                const shortLabelMap: Record<number, string> = {
                  1: 'Early World',
                  2: 'Patriarchs',
                  3: 'Exodus',
                  4: 'Desert',
                  5: 'Judges',
                  6: 'Kingdom',
                  7: 'Divided',
                  8: 'Exile',
                  9: 'Return',
                  10: 'Maccabees',
                  11: 'Christ',
                  12: 'The Church',
                };
                const shortDate = era.dateRange
                  .replace(/^Creation – /, 'Creation–')
                  .replace(/^c\. /, '')
                  .replace(/ – Consummation$/, '+')
                  .replace(/ Years in Sinai$/, ' yrs');
                return (
                  <button
                    key={era.period}
                    type="button"
                    onClick={() => handleTimelinePeriodSelect(era.period)}
                    title={`Period ${era.period}: ${era.name} (${era.dateRange})`}
                    className="group flex flex-col items-center gap-1.5 bg-transparent cursor-pointer focus-visible:outline-none"
                  >
                    <span
                      style={{
                        backgroundColor: era.color,
                        color: era.onColor,
                        borderColor: era.borderColor,
                        borderWidth: isSelected ? '2.5px' : '1.5px',
                        boxShadow: isSelected
                          ? `0 0 0 2px #FFFFFF, 0 0 0 4px ${era.borderColor}`
                          : undefined,
                      }}
                      className="w-10 h-10 rounded-full border flex items-center justify-center font-serif text-base font-bold transition-transform group-hover:scale-105"
                    >
                      {String(era.period).padStart(2, '0')}
                    </span>
                    <span className="font-serif text-[13.5px] font-semibold text-[#1C1917] leading-tight text-center">
                      {shortLabelMap[era.period] ?? era.name}
                    </span>
                    <span className="hidden xl:block font-serif text-[13px] text-[#575047] leading-tight text-center">
                      {shortDate}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 12 Enhanced Period Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SALVATION_HISTORY_ERAS.map((era) => {
              const isSelected = selectedPeriod === era.period;
              return (
                <button
                  key={era.period}
                  type="button"
                  onClick={() => handleTimelinePeriodSelect(era.period)}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderColor: era.borderColor,
                    borderWidth: isSelected ? '2px' : '1.5px',
                    boxShadow: isSelected
                      ? `0 0 0 2px #FFFFFF, 0 0 0 3.5px ${era.borderColor}`
                      : undefined,
                  }}
                  className="group relative flex flex-col justify-between text-left p-5 bg-white border transition-all cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-0.5 border font-serif text-[13px] font-bold tracking-wider uppercase"
                        style={{
                          backgroundColor: era.color,
                          color: era.onColor,
                          borderColor: era.borderColor,
                        }}
                      >
                        Period {String(era.period).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-sm font-medium text-[#575047]">
                        {era.dateRange}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-[22px] font-semibold text-[#1C1917] leading-snug">
                        {era.name}
                      </h3>
                      <p className="mt-1 font-serif text-[14.5px] text-[#575047]">
                        <span className="font-semibold text-[#1C1917]">
                          Books:{' '}
                        </span>
                        {era.booksRange}
                      </p>
                      <p className="mt-0.5 font-serif text-[14.5px] text-[#575047]">
                        <span className="font-semibold text-[#1C1917]">
                          Mediator:{' '}
                        </span>
                        {era.covenantMediator}
                      </p>
                    </div>

                    <p className="font-serif text-[15px] leading-relaxed text-[#3F3A34]">
                      {era.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E8E3D9] flex items-end justify-between gap-3">
                    <p className="font-serif text-sm leading-snug text-[#2C2621]">
                      <span className="font-serif font-bold uppercase tracking-wider text-[13px] text-[#575047] mr-1">
                        Milestone:
                      </span>
                      {era.keyMilestone}
                    </p>
                    <span className="font-serif text-sm font-semibold text-[#1C1917] whitespace-nowrap shrink-0">
                      {isSelected ? 'Selected' : 'View →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 3: Complete 73-Book Directory & Two-Page Study Reader */}
        <section id="book-directory" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E5DEC9] pb-5">
            <div className="space-y-1.5">
              <p className="font-serif text-sm tracking-[0.14em] uppercase text-[#9E7B3A] font-semibold">
                Pages 10–155 · Exactly Two Pages per Book in the PDF
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
                All 73 Books of the Catholic Bible
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F2ED] rounded-lg">
                {(
                  [
                    ['all', 'All 73'],
                    ['ot', 'Old Testament (46)'],
                    ['deutero', 'Deuterocanonical (7)'],
                    ['nt', 'New Testament (27)'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setFilter(key);
                      setSelectedPeriod(null);
                    }}
                    className={`font-serif px-3 py-1.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filter === key
                        ? 'bg-white text-[#7B1E24] shadow-xs'
                        : 'text-[#575047] hover:text-[#1C1917]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-[#7A7064] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search book, dogma, theme..."
                  aria-label="Search the 73 Catholic Bible books"
                  className="w-full sm:w-60 pl-9 pr-3 py-2 text-sm bg-white border border-[#DDD7CB] rounded-md text-[#1C1917] placeholder:text-[#8B8175] focus:outline-none focus:border-[#7B1E24]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Catalog Rail: 73-Book Canonical Index */}
            <aside className="lg:col-span-4 border border-[#E2DDD2] bg-white">
              <div className="px-4 py-3 border-b border-[#E2DDD2] bg-[#FAF9F6] flex items-center justify-between font-serif text-sm text-[#665D52]">
                <span className="font-semibold text-[#1C1917]">
                  Canonical Index
                </span>
                <span>
                  {filteredBooks.length} of {CATHOLIC_BIBLE_GUIDE_BOOKS.length}{' '}
                  books
                </span>
              </div>

              <div className="max-h-[780px] overflow-y-auto divide-y divide-[#EEEBE4]">
                {filteredBooks.length === 0 ? (
                  <div className="p-6 text-center text-sm text-[#665D52]">
                    No books matched your filter. Try clearing the search query.
                  </div>
                ) : (
                  filteredBooks.map((book) => {
                    const isActive = book.order === activeBook.order;
                    const startPg = getBookStartPage(book.order);
                    const bookEra = getSalvationEra(book.timelinePeriod);
                    return (
                      <button
                        key={book.slug}
                        type="button"
                        onClick={() => selectBookAndScroll(book.order)}
                        className={`w-full text-left px-4 py-3 transition-colors cursor-pointer flex items-baseline justify-between gap-3 ${
                          isActive
                            ? 'bg-[#3B2418] text-white'
                            : 'hover:bg-[#F7F6F3] text-[#1C1917]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 shrink-0 border"
                              style={{
                                backgroundColor: isActive
                                  ? '#E8CA8C'
                                  : bookEra.color,
                                borderColor: isActive
                                  ? '#E8CA8C'
                                  : bookEra.borderColor,
                              }}
                              aria-hidden="true"
                            />
                            <span
                              className={`font-serif text-[15px] font-semibold ${
                                isActive ? 'text-[#E8CA8C]' : 'text-[#8B8175]'
                              }`}
                            >
                              {String(book.order).padStart(2, '0')}
                            </span>
                            <span className="font-serif text-base font-semibold truncate">
                              {book.name}
                            </span>
                            {book.isDeuterocanonical && (
                              <span
                                className={`text-[13px] tracking-wide uppercase font-semibold ${
                                  isActive ? 'text-[#F4E5CA]' : 'text-[#9E7B3A]'
                                }`}
                              >
                                Deutero.
                              </span>
                            )}
                          </div>
                          <p
                            className={`mt-0.5 pl-4 font-serif text-[13.5px] truncate ${
                              isActive ? 'text-[#E6D9CE]' : 'text-[#665D52]'
                            }`}
                          >
                            {book.section} · {book.timelineDate}
                          </p>
                        </div>
                        <span
                          className={`font-serif text-sm whitespace-nowrap shrink-0 ${
                            isActive ? 'text-[#E8CA8C]' : 'text-[#7A7064]'
                          }`}
                        >
                          pp. {startPg}–{startPg + 1}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            {/* Right Interactive Two-Page Monograph Spread Preview (White Paper) */}
            <article
              id="book-study-reader"
              className="lg:col-span-8 bg-white border border-[#DED8CC] p-6 sm:p-8 space-y-8 scroll-mt-24"
            >
              {/* Spread Header */}
              <div className="border-b-2 border-[#7B1E24] pb-4 space-y-2">
                <div className="font-serif flex flex-wrap items-center justify-between gap-2 text-sm text-[#665D52]">
                  <span className="font-semibold tracking-[0.1em] uppercase text-[#7B1E24]">
                    Book {String(activeBook.order).padStart(2, '0')} of 73 ·{' '}
                    {activeBook.testament} · {activeBook.section}
                    {activeBook.isDeuterocanonical
                      ? ' · Deuterocanonical'
                      : ''}
                  </span>
                  <span className="font-serif italic">
                    {activeBook.latinName} · {activeBook.chaptersCount}{' '}
                    {activeBook.chaptersCount === 1 ? 'Chapter' : 'Chapters'} ·
                    PDF pp. {p1}–{p2}
                  </span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                  {activeBook.name}
                </h3>
              </div>

              {/* Museum Artwork + Bibliographic Dossier & Dark Brown Key Quotation */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <figure className="md:col-span-7 bg-[#F7F6F3] border border-[#E2DDD2] p-3">
                  <div className="aspect-[16/10] bg-[#EFECE6] overflow-hidden flex items-center justify-center">
                    {!failedImages[activeBook.imageSlug] ? (
                      <img
                        src={`/images/bible-guide/${activeBook.imageSlug}.jpg?v=17`}
                        alt={activeBook.imageTitle}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(activeBook.imageSlug)}
                        className={`w-full h-full object-cover ${
                          activeBook.imageMedium === 'Illustration (Caravaggio Style)'
                            ? 'object-center'
                            : 'object-[50%_22%]'
                        }`}
                      />
                    ) : (
                      <p className="text-sm font-serif text-[#665D52] p-6 text-center">
                        {activeBook.imageTitle}
                      </p>
                    )}
                  </div>
                  <figcaption className="mt-2.5 space-y-1 text-sm font-serif text-[#575047] leading-snug">
                    <p className="font-semibold text-[#1C1917]">
                      {activeBook.imageTitle}
                    </p>
                    <p>{activeBook.imageAttribution}</p>
                  </figcaption>
                </figure>

                <div className="md:col-span-5 space-y-4">
                  <dl className="bg-[#F7F6F3] border border-[#E2DDD2] p-4 divide-y divide-[#E2DDD2] text-sm">
                    <div className="pb-3">
                      <dt className="text-[13px] tracking-[0.12em] uppercase font-semibold text-[#7B1E24]">
                        Who Wrote the Book
                      </dt>
                      <dd className="mt-1 font-serif text-[15px] text-[#1C1917] leading-snug">
                        {activeBook.author}
                      </dd>
                    </div>
                    <div className="pt-3">
                      <dt className="text-[13px] tracking-[0.12em] uppercase font-semibold text-[#7B1E24]">
                        When It Was Written
                      </dt>
                      <dd className="mt-1 font-serif text-[15px] text-[#1C1917] leading-snug">
                        {activeBook.dateWritten}
                      </dd>
                    </div>
                  </dl>

                  {/* Key Quotation — Dark Brown Container */}
                  <blockquote className="bg-[#3B2418] border border-[#6E4F37] p-4 space-y-2 text-white">
                    <p className="font-serif text-[13px] tracking-[0.12em] uppercase font-semibold text-[#E8CA8C]">
                      Key Quotation
                    </p>
                    <p className="font-serif italic text-[15px] leading-relaxed text-white">
                      “{activeBook.quotation.text}”
                    </p>
                    <footer className="font-serif text-sm font-semibold text-[#F4E5CA] text-right">
                      — {activeBook.quotation.reference}
                    </footer>
                  </blockquote>
                </div>
              </div>

              {/* Summary & Main Message */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h4 className="font-serif text-base tracking-[0.06em] uppercase font-bold text-[#7B1E24]">
                    Summary of the Book
                  </h4>
                  <p className="font-serif text-base leading-[1.75] text-[#332E28]">
                    {activeBook.summary}
                  </p>
                </div>

                <div className="bg-[#F7F6F3] border border-[#C5A971] p-4 space-y-1">
                  <h4 className="font-serif text-base tracking-[0.06em] uppercase font-bold text-[#8A6A2E]">
                    The Main Message
                  </h4>
                  <p className="font-serif text-base font-medium leading-relaxed text-[#1C1917]">
                    {activeBook.mainMessage}
                  </p>
                </div>
              </div>

              {/* Characters & Major Chapters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1 border-t border-[#E5E0D5]">
                <div className="space-y-2">
                  <h4 className="font-serif text-base tracking-[0.06em] uppercase font-bold text-[#7B1E24]">
                    Main Characters
                  </h4>
                  <ul className="space-y-2 font-serif text-[15px] leading-relaxed text-[#332E28]">
                    {activeBook.mainCharacters.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-[#9E7B3A]" aria-hidden="true">
                          •
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-serif text-base tracking-[0.06em] uppercase font-bold text-[#7B1E24]">
                    Major Chapters
                  </h4>
                  <ul className="space-y-2 font-serif text-[15px] leading-relaxed text-[#332E28]">
                    {activeBook.majorChapters.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-[#7B1E24]" aria-hidden="true">
                          •
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Points to Jesus & New Testament Use */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1 border-t border-[#E5E0D5]">
                <div className="bg-[#FAF9F6] border border-[#E2DDD2] p-4 space-y-2">
                  <h4 className="font-serif text-[15px] tracking-[0.05em] uppercase font-bold text-[#7B1E24]">
                    How This Book Points to Jesus
                  </h4>
                  <p className="font-serif text-[15px] leading-relaxed text-[#332E28]">
                    {activeBook.pointsToJesus}
                  </p>
                </div>

                <div className="bg-[#FAF9F6] border border-[#E2DDD2] p-4 space-y-2">
                  <h4 className="font-serif text-[15px] tracking-[0.05em] uppercase font-bold text-[#8A6A2E]">
                    {activeBook.testament === 'Old Testament'
                      ? 'How This Book Is Used in the New Testament'
                      : 'New Testament & Liturgical Witness'}
                  </h4>
                  <p className="font-serif text-[15px] leading-relaxed text-[#332E28]">
                    {activeBook.usedInNewTestament}
                  </p>
                </div>
              </div>

              {/* Difficult Passages & Dark Brown Catholic Beliefs & Dogmas */}
              <div className="space-y-4">
                <div className="bg-[#F7F6F3] border border-[#E2DDD2] p-5 space-y-2">
                  <h4 className="font-serif text-[15px] tracking-[0.05em] uppercase font-bold text-[#7B1E24]">
                    Difficult Passages &amp; How Catholic Exegesis Explains Them
                  </h4>
                  <p className="font-serif text-[15px] leading-relaxed text-[#332E28]">
                    {activeBook.difficultPassages}
                  </p>
                </div>

                <div className="bg-[#3B2418] border border-[#6E4F37] p-5 space-y-2">
                  <h4 className="font-serif text-[15px] tracking-[0.05em] uppercase font-bold text-[#E8CA8C]">
                    Catholic Beliefs, Sacraments, and Dogmas Supported
                  </h4>
                  <p className="font-serif text-[15px] leading-relaxed text-white">
                    {activeBook.catholicBeliefsAndDogmas}
                  </p>
                </div>
              </div>

              {/* Standalone Lines for Inspiration */}
              <div className="border border-[#C5A971] bg-white p-5 space-y-3">
                <h4 className="font-serif text-[15px] tracking-[0.05em] uppercase font-bold text-[#8A6A2E]">
                  Standalone Lines for Inspiration
                </h4>
                <ul className="divide-y divide-[#EEEBE4]">
                  {activeBook.inspirationalLines.map((line, i) => (
                    <li
                      key={i}
                      className="py-2.5 first:pt-0 last:pb-0 font-serif italic text-[15px] leading-relaxed text-[#1C1917]"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              {/* White-Background Outline-Coded Salvation History Timeline Footer Bar */}
              <div
                className="bg-white border p-4 space-y-3"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderColor: activeEra.borderColor,
                  borderWidth: '1.5px',
                }}
              >
                <div className="font-serif flex flex-wrap items-center justify-between gap-2 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="px-2.5 py-0.5 border font-serif text-[13px] font-bold tracking-wider uppercase"
                      style={{
                        backgroundColor: activeEra.color,
                        color: activeEra.onColor,
                        borderColor: activeEra.borderColor,
                      }}
                    >
                      Period {activeBook.timelinePeriod}/12
                    </span>
                    <span className="font-serif font-semibold tracking-wide uppercase text-[#1C1917]">
                      {activeBook.timelineEra} ({activeBook.timelineDate})
                    </span>
                  </div>
                  <span className="font-serif font-medium text-[#575047]">
                    {progressPct}% · PDF pp. {p1}–{p2} /{' '}
                    {GUIDE_PAGE_LAYOUT.totalPages}
                  </span>
                </div>

                {/* 12-Segment White Outline Salvation Timeline Track */}
                <div
                  className="grid grid-cols-12 gap-1.5 items-end pt-1.5 bg-white"
                  role="group"
                  aria-label="12-period outline salvation history timeline"
                >
                  {SALVATION_HISTORY_ERAS.map((era) => {
                    const isCurrent = era.period === activeBook.timelinePeriod;
                    return (
                      <button
                        key={era.period}
                        type="button"
                        onClick={() => {
                          const firstInEra = CATHOLIC_BIBLE_GUIDE_BOOKS.find(
                            (b) => b.timelinePeriod === era.period
                          );
                          if (firstInEra) setSelectedOrder(firstInEra.order);
                        }}
                        title={`Period ${era.period}: ${era.name} (${era.dateRange})`}
                        style={{
                          backgroundColor: era.color,
                          borderColor: era.borderColor,
                          borderWidth: isCurrent ? '2px' : '1px',
                        }}
                        className={`${
                          isCurrent ? 'h-5' : 'h-2.5'
                        } border transition-all cursor-pointer`}
                        aria-label={`Jump to Period ${era.period}: ${era.name}`}
                      />
                    );
                  })}
                </div>

                <p className="font-serif text-sm text-[#2C2621]">
                  {activeBook.timelineEvent} — Next:{' '}
                  {activeBook.timelineTransition}
                </p>

                <div
                  className="flex items-center justify-between pt-2 border-t border-[#E8E3D9]"
                >
                  <button
                    type="button"
                    disabled={activeBook.order <= 1}
                    onClick={() => selectBookAndScroll(activeBook.order - 1)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#1C1917] hover:underline underline-offset-4 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Previous Book
                  </button>

                  <a
                    href={PDF_DOWNLOAD_URL}
                    download="Soul-Sanctum-Catholic-Bible-Guide.pdf"
                    className="font-serif text-sm font-semibold text-[#1C1917] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    Download Full 156-Page PDF
                  </a>

                  <button
                    type="button"
                    disabled={
                      activeBook.order >= CATHOLIC_BIBLE_GUIDE_BOOKS.length
                    }
                    onClick={() => selectBookAndScroll(activeBook.order + 1)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#1C1917] hover:underline underline-offset-4 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    Next Book
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>

      {/* Archival Colophon Footer Featuring Official Soul Sanctum Wordmark */}
      <footer className="border-t border-[#E2DDD2] bg-white mt-20">
        <div className="max-w-4xl mx-auto px-6 py-14 text-center space-y-5">
          <p className="font-serif italic text-lg text-[#4A433B]">
            “Ignorance of Scripture is ignorance of Christ.” — St. Jerome
          </p>
          <div className="flex justify-center py-2">
            <img
              src="/images/soul-sanctum-masthead-brown-gold.png"
              alt="Soul Sanctum"
              referrerPolicy="no-referrer"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </div>
          <p className="font-serif text-sm text-[#665D52]">
            The Catholic Bible Guide · Complete 73-Book Canon · Printable
            156-Page PDF Edition
          </p>
        </div>
      </footer>
    </div>
  );
}

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  BookOpen,
  Search,
  Columns,
  Bookmark,
  BookmarkCheck,
  Volume2,
  VolumeX,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
  ScrollText,
  Globe,
  ShieldCheck,
  Settings,
  ChevronDown
} from 'lucide-react';
import {
  CATHOLIC_BIBLE_BOOKS,
  CATHOLIC_BIBLE_TRANSLATIONS,
  HAYDOCK_CHAPTER_NOTES,
  FEATURED_CATHOLIC_PASSAGES,
  MODERN_CATHOLIC_BIBLE_EDITIONS,
  getModernBibleChapterUrl,
  CatholicBibleBook,
  CatholicBibleTranslationId,
  BiblicalSection,
  BibleVerse
} from '../data/catholicBibles';
import { SacredReader } from '../utils/speech';
import holyBibleBannerImg from '../assets/images/holy_bible_banner_40.jpg';

interface SavedBibleBookmark {
  id: string;
  bookId: string;
  bookName: string;
  chapter: number;
  verse: number;
  text: string;
  translation: CatholicBibleTranslationId;
  savedAt: string;
}

const BOOKMARKS_STORAGE_KEY = 'sanctum_catholic_bible_bookmarks_v1';
const staticBookJsonCache = new Map<string, Record<string, BibleVerse[]>>();
const staticNotesJsonCache = new Map<string, Record<string, { verse: number; note: string }[]>>();

function stripInlineNotesFromVerses(
  verses: BibleVerse[],
  chapterNum: number
): { cleanedVerses: BibleVerse[]; extractedNotes: { verse: number; note: string }[] } {
  const extractedNotes: { verse: number; note: string }[] = [];
  const cleanedVerses = verses.map((v) => {
    const inlinePattern = new RegExp(`(${chapterNum}:${v.verse})\\s+([^.?!]+[.?!])\\s*`, 'g');
    let text = v.text;
    let m: RegExpExecArray | null;
    while ((m = inlinePattern.exec(v.text)) !== null) {
      const noteText = m[2].trim();
      if (noteText) {
        extractedNotes.push({ verse: v.verse, note: noteText });
      }
      text = text.replace(m[0], ' ').replace(/\s+/g, ' ').trim();
    }
    return { verse: v.verse, text };
  });
  return { cleanedVerses, extractedNotes };
}

export const CatholicBiblesView: React.FC = () => {
  const [selectedBookId, setSelectedBookId] = useState<string>('GEN');
  const [selectedChapter, setSelectedChapter] = useState<number>(1);
  const [primaryTranslation, setPrimaryTranslation] = useState<CatholicBibleTranslationId>('webbe');
  const [parallelTranslation, setParallelTranslation] = useState<CatholicBibleTranslationId>('drc');
  const [isParallelMode, setIsParallelMode] = useState<boolean>(false);
  const [showHaydockNotes, setShowHaydockNotes] = useState<boolean>(true);
  const [activeTestamentFilter, setActiveTestamentFilter] = useState<'ALL' | 'OT' | 'NT' | 'DEUTERO'>('ALL');
  const [activeSectionFilter, setActiveSectionFilter] = useState<BiblicalSection | 'ALL'>('ALL');
  const [bookSearchQuery, setBookSearchQuery] = useState<string>('');
  const [verseFilterQuery, setVerseFilterQuery] = useState<string>('');
  const [textSize, setTextSize] = useState<'normal' | 'medium' | 'large' | 'xlarge'>('medium');
  const [isTopSettingsOpen, setIsTopSettingsOpen] = useState<boolean>(false);

  const [primaryVerses, setPrimaryVerses] = useState<BibleVerse[]>([]);
  const [secondaryVerses, setSecondaryVerses] = useState<BibleVerse[]>([]);
  const [explanatoryNotes, setExplanatoryNotes] = useState<{ verse: number; note: string }[]>([]);
  const [sourceLabel, setSourceLabel] = useState<string>('World English Bible Catholic Edition (WEB-CE)');
  const [isLoadingChapter, setIsLoadingChapter] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [activeViewMode, setActiveViewMode] = useState<'reader' | 'modern-editions' | 'bookmarks'>('reader');

  const [bookmarks, setBookmarks] = useState<SavedBibleBookmark[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const selectedBook: CatholicBibleBook = useMemo(() => {
    return CATHOLIC_BIBLE_BOOKS.find((b) => b.id === selectedBookId) || CATHOLIC_BIBLE_BOOKS[0];
  }, [selectedBookId]);

  const filteredBooks = useMemo(() => {
    return CATHOLIC_BIBLE_BOOKS.filter((book) => {
      if (activeTestamentFilter === 'OT' && book.testament !== 'OT') return false;
      if (activeTestamentFilter === 'NT' && book.testament !== 'NT') return false;
      if (activeTestamentFilter === 'DEUTERO' && !book.isDeuterocanonical) return false;
      if (activeSectionFilter !== 'ALL' && book.section !== activeSectionFilter) return false;
      if (bookSearchQuery.trim()) {
        const q = bookSearchQuery.toLowerCase().trim();
        return (
          book.name.toLowerCase().includes(q) ||
          book.traditionalName.toLowerCase().includes(q) ||
          book.latinName.toLowerCase().includes(q) ||
          book.abbrev.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeTestamentFilter, activeSectionFilter, bookSearchQuery]);

  const fetchChapterExplanatoryNotes = useCallback(
    async (bookId: string, chapterNum: number): Promise<{ verse: number; note: string }[]> => {
      try {
        let bookNotes = staticNotesJsonCache.get(bookId);
        if (!bookNotes) {
          const resp = await fetch(`/bibles/notes/${bookId}.json`);
          if (resp.ok) {
            bookNotes = await resp.json();
            if (bookNotes && typeof bookNotes === 'object') {
              staticNotesJsonCache.set(bookId, bookNotes);
            }
          }
        }
        if (bookNotes && Array.isArray(bookNotes[String(chapterNum)])) {
          return bookNotes[String(chapterNum)];
        }
      } catch {
        // Ignore
      }
      return [];
    },
    []
  );

  const fetchTranslationChapter = useCallback(
    async (
      book: CatholicBibleBook,
      chapterNum: number,
      translation: CatholicBibleTranslationId
    ): Promise<{
      verses: BibleVerse[];
      sourceLabel: string;
      explanatoryNotes: { verse: number; note: string }[];
    }> => {
      const labelForTranslation = (t: CatholicBibleTranslationId) =>
        t === 'webbe'
          ? 'World English Bible Catholic Edition (WEB-CE)'
          : 'Douay-Rheims Catholic Bible (Challoner Revision)';

      const baseNotes = await fetchChapterExplanatoryNotes(book.id, chapterNum);

      // 1. Direct static 73-Book JSON archive in /bibles/{translation}/{bookId}.json for both Bibles ('drc', 'webbe')
      try {
        const cacheKey = `${translation}:${book.id}`;
        let bookChapters = staticBookJsonCache.get(cacheKey);
        if (!bookChapters) {
          const staticResp = await fetch(`/bibles/${translation}/${book.id}.json`);
          if (staticResp.ok) {
            bookChapters = await staticResp.json();
            if (bookChapters && typeof bookChapters === 'object') {
              staticBookJsonCache.set(cacheKey, bookChapters);
            }
          }
        }
        if (bookChapters) {
          const chVerses = bookChapters[String(chapterNum)];
          if (Array.isArray(chVerses) && chVerses.length > 0) {
            const { cleanedVerses, extractedNotes } = stripInlineNotesFromVerses(chVerses, chapterNum);
            return {
              verses: cleanedVerses,
              sourceLabel: labelForTranslation(translation),
              explanatoryNotes: baseNotes.length > 0 ? baseNotes : extractedNotes
            };
          }
        }
      } catch {
        // Fall through to /api/catholic-bible
      }

      // 2. Server-side Catholic Bible endpoint
      try {
        const params = new URLSearchParams({
          bookId: book.id,
          bookName: book.name,
          drboCode: book.drboCode,
          chapter: String(chapterNum),
          translation,
          _cb: String(Date.now())
        });
        const resp = await fetch(`/api/catholic-bible?${params.toString()}`);
        if (resp.ok) {
          const data = await resp.json();
          if (Array.isArray(data?.verses) && data.verses.length > 0) {
            const { cleanedVerses, extractedNotes } = stripInlineNotesFromVerses(data.verses, chapterNum);
            const serverNotes = Array.isArray(data?.explanatoryNotes) && data.explanatoryNotes.length > 0
              ? data.explanatoryNotes
              : baseNotes.length > 0
              ? baseNotes
              : extractedNotes;
            return {
              verses: cleanedVerses,
              sourceLabel: data.sourceLabel || labelForTranslation(translation),
              explanatoryNotes: serverNotes
            };
          }
        }
      } catch {
        // Fall through to direct CDN
      }

      // 3. Direct client-side CDN for WEB-CE ('webbe') or DRC ('drc')
      if (translation === 'webbe' || translation === 'drc') {
        try {
          const cdnVersion = translation === 'webbe' ? 'en-webbe' : 'en-dra';
          const cdnUrl = `https://cdn.jsdelivr.net/gh/wldeh/bible-api/bibles/${cdnVersion}/books/${book.cpdvSlug}/chapters/${chapterNum}.json`;
          const cdnResp = await fetch(cdnUrl);
          if (cdnResp.ok) {
            const cdnData = await cdnResp.json();
            if (Array.isArray(cdnData?.data) && cdnData.data.length > 0) {
              const seen = new Map<number, string>();
              for (const item of cdnData.data) {
                const vNum = parseInt(String(item.verse), 10);
                const vText = String(item.text || '').replace(/\s+/g, ' ').trim();
                if (vNum > 0 && vText && !seen.has(vNum)) {
                  seen.set(vNum, vText);
                }
              }
              const rawVerses = Array.from(seen.entries())
                .sort((a, b) => a[0] - b[0])
                .map(([verse, text]) => ({ verse, text }));
              if (rawVerses.length > 0) {
                const { cleanedVerses, extractedNotes } = stripInlineNotesFromVerses(rawVerses, chapterNum);
                return {
                  verses: cleanedVerses,
                  sourceLabel: labelForTranslation(translation),
                  explanatoryNotes: baseNotes.length > 0 ? baseNotes : extractedNotes
                };
              }
            }
          }
        } catch {
          // Ignore
        }
      }

      return {
        verses: [],
        sourceLabel: labelForTranslation(translation),
        explanatoryNotes: baseNotes
      };
    },
    [fetchChapterExplanatoryNotes]
  );

  useEffect(() => {
    let isCancelled = false;
    SacredReader.stop();
    setIsSpeaking(false);

    const loadChapter = async () => {
      setIsLoadingChapter(true);
      const primaryResult = await fetchTranslationChapter(
        selectedBook,
        selectedChapter,
        primaryTranslation
      );

      let secondaryResult: {
        verses: BibleVerse[];
        sourceLabel: string;
        explanatoryNotes: { verse: number; note: string }[];
      } | null = null;
      if (isParallelMode) {
        secondaryResult = await fetchTranslationChapter(
          selectedBook,
          selectedChapter,
          parallelTranslation
        );
      }

      if (!isCancelled) {
        setPrimaryVerses(primaryResult.verses);
        setSourceLabel(primaryResult.sourceLabel);
        setExplanatoryNotes(primaryResult.explanatoryNotes);
        setSecondaryVerses(secondaryResult ? secondaryResult.verses : []);
        setIsLoadingChapter(false);
      }
    };

    loadChapter();
    return () => {
      isCancelled = true;
    };
  }, [selectedBook, selectedChapter, primaryTranslation, parallelTranslation, isParallelMode, fetchTranslationChapter]);

  useEffect(() => {
    return () => {
      SacredReader.stop();
    };
  }, []);

  const handleSelectBook = (book: CatholicBibleBook, chapterNum = 1) => {
    setSelectedBookId(book.id);
    setSelectedChapter(Math.min(Math.max(1, chapterNum), book.chapters));
    setVerseFilterQuery('');
  };

  const handlePrevChapter = () => {
    if (selectedChapter > 1) {
      setSelectedChapter((c) => c - 1);
    } else {
      const idx = CATHOLIC_BIBLE_BOOKS.findIndex((b) => b.id === selectedBook.id);
      if (idx > 0) {
        const prevBook = CATHOLIC_BIBLE_BOOKS[idx - 1];
        setSelectedBookId(prevBook.id);
        setSelectedChapter(prevBook.chapters);
      }
    }
  };

  const handleNextChapter = () => {
    if (selectedChapter < selectedBook.chapters) {
      setSelectedChapter((c) => c + 1);
    } else {
      const idx = CATHOLIC_BIBLE_BOOKS.findIndex((b) => b.id === selectedBook.id);
      if (idx >= 0 && idx < CATHOLIC_BIBLE_BOOKS.length - 1) {
        const nextBook = CATHOLIC_BIBLE_BOOKS[idx + 1];
        setSelectedBookId(nextBook.id);
        setSelectedChapter(1);
      }
    }
  };

  const toggleBookmark = (verseObj: BibleVerse) => {
    const bookmarkId = `${selectedBook.id}:${selectedChapter}:${verseObj.verse}:${primaryTranslation}`;
    const exists = bookmarks.some((b) => b.id === bookmarkId);
    const updated = exists
      ? bookmarks.filter((b) => b.id !== bookmarkId)
      : [
          {
            id: bookmarkId,
            bookId: selectedBook.id,
            bookName: selectedBook.name,
            chapter: selectedChapter,
            verse: verseObj.verse,
            text: verseObj.text,
            translation: primaryTranslation,
            savedAt: new Date().toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })
          },
          ...bookmarks
        ];
    setBookmarks(updated);
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
  };

  const handleCopyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleCopyWholeChapter = () => {
    const transMeta = CATHOLIC_BIBLE_TRANSLATIONS.find((t) => t.id === primaryTranslation);
    const header = `${selectedBook.traditionalName} — Chapter ${selectedChapter} (${transMeta?.shortName || 'Catholic Bible'})\n\n`;
    const body = primaryVerses.map((v) => `${v.verse}. ${v.text}`).join('\n');
    handleCopyText(header + body, 'whole-chapter');
  };

  const handleToggleAudioRead = () => {
    if (isSpeaking) {
      SacredReader.stop();
      setIsSpeaking(false);
      return;
    }
    const textToRead =
      `${selectedBook.traditionalName}, Chapter ${selectedChapter}. ` +
      primaryVerses
        .map((v) =>
          v.text
            .replace(/\[[^\]]*\]/g, '')
            .replace(/([.,;:!?]["”’]?)[a-z](?=\s|$)/g, '$1')
            .replace(/\*/g, '')
            .replace(/\s+/g, ' ')
            .trim()
        )
        .filter(Boolean)
        .join(' ');
    setIsSpeaking(true);
    SacredReader.speak(textToRead, () => {
      setIsSpeaking(false);
    });
  };

  const displayedPrimaryVerses = useMemo(() => {
    if (!verseFilterQuery.trim()) return primaryVerses;
    const q = verseFilterQuery.toLowerCase().trim();
    return primaryVerses.filter(
      (v) => v.text.toLowerCase().includes(q) || String(v.verse) === q
    );
  }, [primaryVerses, verseFilterQuery]);

  const currentHaydockNotes = useMemo(() => {
    return HAYDOCK_CHAPTER_NOTES[`${selectedBook.id}:${selectedChapter}`] || [];
  }, [selectedBook.id, selectedChapter]);

  const activePrimaryTranslationMeta =
    CATHOLIC_BIBLE_TRANSLATIONS.find((t) => t.id === primaryTranslation) ||
    CATHOLIC_BIBLE_TRANSLATIONS[0];

  const activeParallelTranslationMeta =
    CATHOLIC_BIBLE_TRANSLATIONS.find((t) => t.id === parallelTranslation) ||
    CATHOLIC_BIBLE_TRANSLATIONS[1];

  const scriptureStyle = {
    fontSize:
      textSize === 'normal'
        ? '1.25rem'
        : textSize === 'medium'
        ? '1.45rem'
        : textSize === 'large'
        ? '1.68rem'
        : '1.95rem',
    lineHeight:
      textSize === 'normal'
        ? '1.8'
        : textSize === 'medium'
        ? '1.84'
        : textSize === 'large'
        ? '1.88'
        : '1.95'
  };

  const pericopeStyle = {
    fontSize:
      textSize === 'normal'
        ? '1.2rem'
        : textSize === 'medium'
        ? '1.38rem'
        : textSize === 'large'
        ? '1.58rem'
        : '1.85rem',
    lineHeight: '1.6'
  };

  const noteStyle = {
    fontSize:
      textSize === 'normal'
        ? '1.1rem'
        : textSize === 'medium'
        ? '1.25rem'
        : textSize === 'large'
        ? '1.42rem'
        : '1.65rem',
    lineHeight: '1.7'
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5 pb-12 text-stone-900">
      
      {/* TOP CONTAINER: Compact First Block + Drop-Down Settings Rectangle */}
      <div className="bg-white/55 backdrop-blur-xl backdrop-saturate-150 rounded-xl shadow-xs border border-white/70 ring-1 ring-inset ring-white/40 relative z-20">
        
        {/* RECTANGLE 1: Standardized Main Title Banner (212px height on sm+) */}
        <div
          className={`sanctum-top-banner relative overflow-hidden px-5 pt-4 pb-4 sm:px-6 min-h-[196px] sm:h-[212px] bg-[#1C120C] text-stone-100 flex flex-col justify-between ${
            isTopSettingsOpen ? 'rounded-t-xl' : 'rounded-xl'
          }`}
        >
          {/* Right-Side Consecrated Holy Bible, Statues & Candles Photography */}
          <div
            className="pointer-events-none select-none absolute inset-y-0 right-0 w-[40%] overflow-hidden z-[15] opacity-100 flex justify-end"
            aria-hidden="true"
          >
            <img
              src={holyBibleBannerImg}
              alt=""
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full sm:w-auto max-w-none object-cover sm:object-contain object-[50%_18%] sm:object-right brightness-[1.03] contrast-[1.05]"
              style={{
                maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.72) 10%, black 22%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.72) 10%, black 22%)',
              }}
            />
            {/* Subtle Bottom Edge Polish */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#1C120C]/25 to-transparent" />
          </div>

          <div className="relative z-20 flex flex-col justify-between gap-2 w-[60%] pr-3 sm:pr-5 my-auto">
            <div className="space-y-1">
              {/* Line 1: Active Book/Chapter/Translation */}
              <div className="flex items-center gap-2 flex-nowrap overflow-hidden">
                <span className="text-xs sm:text-sm text-stone-200 font-serif truncate drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                  {selectedBook.traditionalName} • Ch. {selectedChapter} • {activePrimaryTranslationMeta.shortName}
                </span>
              </div>

              {/* Line 2: Main Title */}
              <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-normal text-amber-100 leading-tight break-words drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                Holy Bible
              </h2>
            </div>

            {/* Line 3: View Switcher & Drop-Down Settings Button kept strictly on the left */}
            <div className="flex flex-wrap items-center justify-start gap-2 shrink-0 pt-1">
              <div className="inline-flex items-center h-8 rounded-md border border-[#8B5A2B]/60 bg-[#1C120C]/90 backdrop-blur-xs text-amber-100 p-0.5 shadow-xs">
                <button
                  type="button"
                  onClick={() => setActiveViewMode('reader')}
                  className={`h-full px-2.5 rounded-xs text-xs font-cinzel font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeViewMode === 'reader'
                      ? 'bg-amber-900 text-amber-50 shadow-xs font-bold'
                      : 'text-stone-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                  <span>Reader</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveViewMode('modern-editions')}
                  className={`h-full px-2.5 rounded-xs text-xs font-cinzel font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeViewMode === 'modern-editions'
                      ? 'bg-amber-900 text-amber-50 shadow-xs font-bold'
                      : 'text-stone-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5 text-amber-300" />
                  <span>Modern Bibles</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveViewMode('bookmarks')}
                  className={`h-full px-2.5 rounded-xs text-xs font-cinzel font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeViewMode === 'bookmarks'
                      ? 'bg-amber-900 text-amber-50 shadow-xs font-bold'
                      : 'text-stone-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5 text-amber-300" />
                  <span>Saved ({bookmarks.length})</span>
                </button>
              </div>

              {/* Settings Drop-Down Toggle Button */}
              <button
                type="button"
                onClick={() => setIsTopSettingsOpen((prev) => !prev)}
                aria-expanded={isTopSettingsOpen}
                className={`h-8 flex items-center gap-1.5 px-3 rounded-md transition-all cursor-pointer shrink-0 border backdrop-blur-xs ${
                  isTopSettingsOpen
                    ? 'bg-[#25170F] text-[#F7EBE1] border-[#D4A373] ring-2 ring-[#8B5A2B]/40'
                    : 'bg-[#1C120C]/90 hover:bg-[#25170F] text-[#D4A373] hover:text-[#F7EBE1] border-[#8B5A2B]/50 hover:border-[#D4A373]/70'
                }`}
                title={isTopSettingsOpen ? 'Hide Settings' : 'Show Settings'}
              >
                <Settings className="w-3.5 h-3.5 text-[#D4A373] shrink-0" />
                <span className="text-xs font-cinzel font-semibold">Settings</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#D4A373] shrink-0 transition-transform duration-200 ${
                    isTopSettingsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* RECTANGLE 2: Comprehensive Drop-Down Settings Rectangle */}
        {isTopSettingsOpen && (
          <div className="p-4 sm:p-5 bg-white/55 backdrop-blur-md border-t border-white/60 space-y-4 animate-fadeIn rounded-b-xl text-stone-900">
            
            {/* Row 1: Book Filter, 73-Book Selector & Chapter Selector */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3.5 rounded-xl bg-white border border-stone-200 shadow-2xs">
              {/* Testament / Deuterocanon Filter */}
              <div className="md:col-span-4 space-y-1">
                <label className="block text-[11px] font-cinzel font-bold uppercase tracking-wider text-amber-950">
                  1. Filter Canon
                </label>
                <div className="grid grid-cols-4 gap-1">
                  {[
                    { id: 'ALL', label: 'All (73)' },
                    { id: 'OT', label: 'OT (46)' },
                    { id: 'NT', label: 'NT (27)' },
                    { id: 'DEUTERO', label: 'Deutero' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTestamentFilter(tab.id as any)}
                      className={`py-1.5 px-1.5 rounded-md text-[10px] font-cinzel font-bold transition-all cursor-pointer border ${
                        activeTestamentFilter === tab.id
                          ? 'bg-amber-900 border-amber-950 text-amber-50'
                          : 'bg-stone-100 border-stone-200 text-stone-700 hover:bg-stone-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Section Filter */}
              <div className="md:col-span-3 space-y-1">
                <label className="block text-[11px] font-cinzel font-bold uppercase tracking-wider text-amber-950">
                  2. Biblical Section
                </label>
                <select
                  value={activeSectionFilter}
                  onChange={(e) => setActiveSectionFilter(e.target.value as any)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-900 font-serif focus:outline-none focus:border-amber-700"
                >
                  <option value="ALL">All Sections ({filteredBooks.length})</option>
                  <option value="Pentateuch">Pentateuch (5)</option>
                  <option value="Historical">Historical Books (16)</option>
                  <option value="Wisdom">Wisdom &amp; Poetry (7)</option>
                  <option value="Prophets">Prophets (18)</option>
                  <option value="Gospels & Acts">Gospels &amp; Acts (5)</option>
                  <option value="Epistles & Apocalypse">Epistles &amp; Apocalypse (22)</option>
                </select>
              </div>

              {/* Select Book */}
              <div className="md:col-span-3 space-y-1">
                <label className="block text-[11px] font-cinzel font-bold uppercase tracking-wider text-amber-950">
                  3. Select Book
                </label>
                <select
                  value={selectedBook.id}
                  onChange={(e) => {
                    const b = CATHOLIC_BIBLE_BOOKS.find((x) => x.id === e.target.value);
                    if (b) handleSelectBook(b, 1);
                  }}
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-900 font-serif font-semibold focus:outline-none focus:border-amber-700"
                >
                  {filteredBooks.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.number}. {b.name} {b.isDeuterocanonical ? '(Deuterocanon)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Chapter */}
              <div className="md:col-span-2 space-y-1">
                <label className="block text-[11px] font-cinzel font-bold uppercase tracking-wider text-amber-950">
                  4. Chapter
                </label>
                <select
                  value={selectedChapter}
                  onChange={(e) => setSelectedChapter(Number(e.target.value))}
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-900 font-serif font-semibold focus:outline-none focus:border-amber-700"
                >
                  {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map((ch) => (
                    <option key={ch} value={ch}>
                      Chapter {ch}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 2: In-App Catholic Translation, Side-by-Side Parallel Mode & Verse Search */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3.5 rounded-xl bg-white border border-stone-200 shadow-2xs items-end">
              <div className="md:col-span-4 space-y-1">
                <label className="block text-[11px] font-cinzel font-bold uppercase tracking-wider text-amber-950">
                  In-App Catholic Translation
                </label>
                <select
                  value={primaryTranslation}
                  onChange={(e) => setPrimaryTranslation(e.target.value as CatholicBibleTranslationId)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg px-3 py-1.5 text-xs text-stone-900 font-serif focus:outline-none focus:border-amber-700"
                >
                  {CATHOLIC_BIBLE_TRANSLATIONS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.year})
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-5 space-y-1">
                <label className="block text-[11px] font-cinzel font-bold uppercase tracking-wider text-amber-950">
                  Side-by-Side Parallel Comparison
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsParallelMode((prev) => !prev)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-cinzel font-bold uppercase border transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                      isParallelMode
                        ? 'bg-amber-900 border-amber-950 text-amber-50'
                        : 'bg-stone-100 border-stone-300 text-stone-700 hover:border-amber-700'
                    }`}
                  >
                    <Columns className="w-3.5 h-3.5" />
                    <span>{isParallelMode ? 'Parallel On' : 'Side-by-Side'}</span>
                  </button>

                  {isParallelMode && (
                    <select
                      value={parallelTranslation}
                      onChange={(e) => setParallelTranslation(e.target.value as CatholicBibleTranslationId)}
                      className="flex-1 min-w-0 bg-stone-50 border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-900 font-serif focus:outline-none focus:border-amber-700"
                    >
                      {CATHOLIC_BIBLE_TRANSLATIONS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.shortName}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              <div className="md:col-span-3 space-y-1">
                <label className="block text-[11px] font-cinzel font-bold uppercase tracking-wider text-amber-950">
                  Search Verses in Chapter
                </label>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={verseFilterQuery}
                    onChange={(e) => setVerseFilterQuery(e.target.value)}
                    placeholder="Keyword or verse #..."
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-stone-900 placeholder-stone-500 focus:outline-none focus:border-amber-700"
                  />
                </div>
              </div>
            </div>

            {/* Row 3: Audio Narration, Text Size, Haydock Notes & Copy Chapter */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-xl bg-white border border-stone-200 shadow-2xs text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleAudioRead}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer shadow-2xs ${
                    isSpeaking
                      ? 'bg-amber-800 text-white animate-pulse'
                      : 'bg-[#5A381C] hover:bg-[#6B4423] text-amber-100 border border-[#8B5A2B]/70'
                  }`}
                >
                  {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-amber-300" />}
                  <span>{isSpeaking ? 'Stop Audio' : 'Listen to Chapter'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowHaydockNotes((p) => !p)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
                    showHaydockNotes
                      ? 'bg-amber-900 border-amber-950 text-amber-50'
                      : 'bg-stone-100 border-stone-300 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  <ScrollText className="w-3.5 h-3.5" />
                  <span>Challoner &amp; Haydock Notes: {showHaydockNotes ? 'On' : 'Off'}</span>
                </button>
              </div>

              {/* Text Size Selector */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-medium text-stone-600">Text Size:</span>
                <div className="flex items-center bg-stone-200/90 border border-stone-300 rounded-md p-0.5 text-xs">
                  {(['normal', 'medium', 'large', 'xlarge'] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setTextSize(sz)}
                      className={`px-2 py-0.5 rounded text-xs font-medium transition-colors cursor-pointer capitalize ${
                        textSize === sz
                          ? 'bg-amber-900 text-white font-bold'
                          : 'text-stone-700 hover:text-amber-950'
                      }`}
                    >
                      {sz === 'xlarge' ? 'X-Large' : sz}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyWholeChapter}
                className="px-3 py-1.5 rounded-md bg-[#5A381C] hover:bg-[#6B4423] text-amber-100 border border-[#8B5A2B]/80 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                {copiedKey === 'whole-chapter' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-amber-300" />
                    <span>Copy Chapter</span>
                  </>
                )}
              </button>
            </div>

            {/* Row 4: Key Catholic & Deuterocanonical Quick Passages */}
            <div className="p-3 rounded-xl bg-white border border-stone-200 space-y-2">
              <div className="text-[11px] font-cinzel font-bold uppercase tracking-wider text-amber-950 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                <span>Key Catholic &amp; Deuterocanonical Chapters</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {FEATURED_CATHOLIC_PASSAGES.map((fp) => {
                  const isCurrent = selectedBook.id === fp.bookId && selectedChapter === fp.chapter;
                  return (
                    <button
                      key={`${fp.bookId}-${fp.chapter}`}
                      type="button"
                      onClick={() => {
                        const b = CATHOLIC_BIBLE_BOOKS.find((x) => x.id === fp.bookId);
                        if (b) {
                          handleSelectBook(b, fp.chapter);
                          setActiveViewMode('reader');
                        }
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-serif transition-all cursor-pointer border flex items-center gap-1.5 ${
                        isCurrent
                          ? 'bg-amber-900 border-amber-950 text-white font-bold'
                          : 'bg-stone-50 border-stone-200 text-stone-800 hover:border-amber-700/50'
                      }`}
                      title={fp.description}
                    >
                      <span>{fp.label}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded ${
                          isCurrent ? 'bg-amber-800 text-amber-100' : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {fp.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 5: Direct Chapter Links in Modern Catholic Translations (NABRE, ESV-CE, RSV-CE, JB, RSV) */}
            <div className="p-3 rounded-xl bg-white border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-1.5 text-xs text-stone-700 font-serif">
                <ExternalLink className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                <span>
                  Open <strong className="text-amber-950">{selectedBook.name} {selectedChapter}</strong> in Modern Catholic Bibles:
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {MODERN_CATHOLIC_BIBLE_EDITIONS.map((edition) => {
                  const directUrl = getModernBibleChapterUrl(edition.id, selectedBook, selectedChapter);
                  return (
                    <a
                      key={edition.id}
                      href={directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-stone-50 hover:bg-amber-50 border border-stone-300 hover:border-amber-700 text-xs font-cinzel font-bold text-amber-950 transition-all"
                      title={`Read ${selectedBook.name} ${selectedChapter} in ${edition.name}`}
                    >
                      <span>{edition.acronym}</span>
                      <ExternalLink className="w-3 h-3 text-amber-700" />
                    </a>
                  );
                })}
              </div>
            </div>

          </div>
        )}
      </div>

      <div className="p-3 sm:p-6 md:p-8 rounded-xl bg-white/45 backdrop-blur-xl backdrop-saturate-150 border border-white/60 ring-1 ring-inset ring-white/40 shadow-[0_8px_32px_0_rgba(120,90,50,0.12)] space-y-5">
      {/* MODE 1: MODERN CATHOLIC BIBLES HUB */}
      {activeViewMode === 'modern-editions' && (
        <div className="w-full rounded-xl bg-white border border-stone-200/90 p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-4">
            <div>
              <h2 className="font-cinzel text-lg sm:text-xl font-bold text-amber-950">
                Modern Approved Catholic Bibles &amp; Liturgical Editions
              </h2>
              <p className="text-xs sm:text-sm text-stone-700 font-serif mt-1">
                Select any book and chapter to jump directly to that passage in{' '}
                <strong className="text-stone-900">NABRE</strong>, <strong className="text-stone-900">ESV-CE</strong>,{' '}
                <strong className="text-stone-900">RSV-CE</strong>, <strong className="text-stone-900">The Jerusalem Bible</strong>,{' '}
                <strong className="text-stone-900">RSV</strong>, <strong className="text-stone-900">Knox Bible</strong>, or{' '}
                <strong className="text-stone-900">Nova Vulgata</strong>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
              <select
                value={selectedBookId}
                onChange={(e) => handleSelectBook(CATHOLIC_BIBLE_BOOKS.find((b) => b.id === e.target.value) || selectedBook, 1)}
                className="min-w-0 max-w-full sm:max-w-[220px] bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 text-xs sm:text-sm text-stone-900 font-serif focus:outline-none focus:border-amber-700"
              >
                {CATHOLIC_BIBLE_BOOKS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.number}. {b.name} {b.isDeuterocanonical ? '(Deuterocanon)' : ''}
                  </option>
                ))}
              </select>
              <select
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(Number(e.target.value))}
                className="min-w-0 max-w-full bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 text-xs sm:text-sm text-stone-900 font-serif focus:outline-none focus:border-amber-700"
              >
                {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map((ch) => (
                  <option key={ch} value={ch}>
                    Ch. {ch}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            {MODERN_CATHOLIC_BIBLE_EDITIONS.map((edition) => {
              const primaryChapterUrl = getModernBibleChapterUrl(
                edition.id,
                selectedBook,
                selectedChapter,
                'primary'
              );
              const secondaryChapterUrl =
                edition.id === 'nabre'
                  ? getModernBibleChapterUrl(edition.id, selectedBook, selectedChapter, 'biblegateway')
                  : null;

              return (
                <div
                  key={edition.id}
                  className="rounded-xl bg-stone-50/80 border border-stone-200 hover:border-amber-400/80 p-5 flex flex-col justify-between gap-4 transition-all shadow-2xs"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-900 border border-amber-950 font-cinzel text-xs font-bold text-amber-50">
                          {edition.acronym}
                        </span>
                        <h3 className="font-serif text-lg font-bold text-amber-950 mt-1.5">
                          {edition.name}
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-amber-900 bg-amber-50 px-2.5 py-1 rounded border border-amber-200 shrink-0">
                        {edition.year}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-stone-700 font-serif leading-relaxed">
                      {edition.description}
                    </p>

                    <div className="space-y-1 pt-2 text-xs text-stone-700 border-t border-stone-200">
                      <div>
                        <span className="text-amber-950 font-semibold">Ecclesiastical Authority:</span>{' '}
                        {edition.authority}
                      </div>
                      <div>
                        <span className="text-amber-950 font-semibold">Liturgical &amp; Study Use:</span>{' '}
                        {edition.liturgicalUse}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-200 flex flex-wrap items-center gap-2">
                    <a
                      href={primaryChapterUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-amber-900 hover:bg-amber-800 text-xs font-cinzel font-bold text-white transition-all shadow-2xs"
                    >
                      <span>
                        Read {selectedBook.name} {selectedChapter} ({edition.acronym})
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    {secondaryChapterUrl && (
                      <a
                        href={secondaryChapterUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-amber-50 border border-stone-300 text-xs font-serif text-amber-950 transition-all"
                        title="Open NABRE on BibleGateway"
                      >
                        <span>BibleGateway</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    <a
                      href={edition.homeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-amber-50 border border-stone-300 text-xs font-serif text-stone-700 hover:text-amber-950 transition-all"
                    >
                      <span>Index</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 2: SAVED BOOKMARKS (FULL WIDTH) */}
      {activeViewMode === 'bookmarks' && (
        <div className="w-full rounded-xl bg-white border border-stone-200/90 p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-stone-200 pb-4">
            <div>
              <h2 className="font-cinzel text-lg font-bold text-amber-950">
                Saved Catholic Scripture Bookmarks
              </h2>
              <p className="text-xs text-stone-600 font-serif">
                Click any verse below to open its full chapter in the 73-Book Catholic Bible Reader.
              </p>
            </div>
          </div>

          {bookmarks.length === 0 ? (
            <div className="py-12 text-center space-y-2 text-stone-600 font-serif">
              <Bookmark className="w-8 h-8 mx-auto text-amber-700/60" />
              <p>No verses bookmarked yet. Click the bookmark icon beside any verse while reading.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {bookmarks.map((bm) => (
                <div
                  key={bm.id}
                  className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-cinzel text-xs font-bold text-amber-950">
                        {bm.bookName} {bm.chapter}:{bm.verse}
                      </span>
                      <span className="text-[11px] uppercase px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 font-semibold">
                        {bm.translation.toUpperCase()}
                      </span>
                      <span className="text-[11px] text-stone-500">{bm.savedAt}</span>
                    </div>
                    <p className="text-sm text-stone-800 font-serif italic">“{bm.text}”</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        const targetBook = CATHOLIC_BIBLE_BOOKS.find((b) => b.id === bm.bookId);
                        if (targetBook) {
                          setSelectedBookId(targetBook.id);
                          setSelectedChapter(bm.chapter);
                          setPrimaryTranslation(bm.translation);
                          setActiveViewMode('reader');
                        }
                      }}
                      className="px-3 py-1.5 rounded-lg bg-amber-900 hover:bg-amber-800 text-xs font-cinzel font-bold text-white cursor-pointer"
                    >
                      Open Chapter
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = bookmarks.filter((x) => x.id !== bm.id);
                        setBookmarks(updated);
                        localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(updated));
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-300 text-xs text-red-800 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* MODE 3: FULL-WIDTH 73-BOOK CATHOLIC BIBLE READER */}
      {activeViewMode === 'reader' && (
        <div className="w-full rounded-xl bg-white border border-stone-200/90 p-5 sm:p-7 md:p-8 space-y-6 shadow-xs">
          
          {/* Book Header, Pericope Summary & Chapter Heading */}
          <div className="border-b border-stone-200 pb-4 space-y-3">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {selectedBook.isDeuterocanonical && (
                    <span className="px-2.5 py-0.5 rounded bg-amber-900 text-amber-50 text-[11px] font-cinzel uppercase font-bold">
                      Deuterocanonical Book
                    </span>
                  )}
                  <span className="text-xs text-stone-500 font-serif italic">
                    {selectedBook.latinName}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-amber-950 tracking-normal leading-tight pt-0.5 break-words">
                  {selectedBook.traditionalName}
                </h3>
              </div>

              {/* Inline Quick Translation, Book/Chapter Jump & Prev/Next Controls */}
              <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full lg:justify-end">
                <select
                  value={primaryTranslation}
                  onChange={(e) => setPrimaryTranslation(e.target.value as CatholicBibleTranslationId)}
                  aria-label="Select Catholic Bible Translation"
                  className="min-w-0 max-w-[138px] sm:max-w-[155px] bg-stone-50 border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm text-amber-950 font-serif font-bold truncate focus:outline-none focus:border-amber-700"
                >
                  {CATHOLIC_BIBLE_TRANSLATIONS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.shortName}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedBook.id}
                  onChange={(e) => {
                    const b = CATHOLIC_BIBLE_BOOKS.find((x) => x.id === e.target.value);
                    if (b) handleSelectBook(b, 1);
                  }}
                  aria-label="Select Bible Book"
                  className="min-w-0 max-w-[175px] sm:max-w-[195px] bg-stone-50 border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm text-stone-900 font-serif font-semibold truncate focus:outline-none focus:border-amber-700"
                >
                  {CATHOLIC_BIBLE_BOOKS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.number}. {b.name}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedChapter}
                  onChange={(e) => setSelectedChapter(Number(e.target.value))}
                  aria-label="Select Chapter"
                  className="min-w-0 max-w-full bg-stone-50 border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm text-stone-900 font-serif font-semibold focus:outline-none focus:border-amber-700"
                >
                  {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map((ch) => (
                    <option key={ch} value={ch}>
                      Ch. {ch} / {selectedBook.chapters}
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevChapter}
                    className="p-2 rounded-lg bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-700 hover:text-amber-950 cursor-pointer transition-colors"
                    title="Previous Chapter"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextChapter}
                    className="p-2 rounded-lg bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-700 hover:text-amber-950 cursor-pointer transition-colors"
                    title="Next Chapter"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Book Summary placed before Chapter heading */}
            <p
              className="font-serif text-amber-900/95 font-bold italic tracking-normal leading-relaxed pt-0.5"
              style={pericopeStyle}
            >
              {selectedBook.summary}
            </p>

            {/* Chapter Heading */}
            <h4 className="font-serif text-lg sm:text-xl md:text-2xl font-bold text-amber-950 tracking-normal pt-1">
              Chapter {selectedChapter}
            </h4>
          </div>

          {/* Verses Display (Full Width Single or Side-by-Side Parallel) */}
          {isLoadingChapter ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-8 h-8 rounded-full border-2 border-amber-800 border-t-transparent animate-spin mx-auto" />
              <p className="text-sm font-serif text-amber-950">
                Loading {selectedBook.traditionalName} Chapter {selectedChapter}...
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {isParallelMode && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-2 border-b border-stone-200 text-xs font-cinzel font-bold uppercase tracking-wider text-amber-950">
                  <div>{activePrimaryTranslationMeta.name}</div>
                  <div>{activeParallelTranslationMeta.name}</div>
                </div>
              )}

              {displayedPrimaryVerses.map((vObj) => {
                const bookmarkId = `${selectedBook.id}:${selectedChapter}:${vObj.verse}:${primaryTranslation}`;
                const isBookmarked = bookmarks.some((b) => b.id === bookmarkId);
                const parallelVerse = secondaryVerses.find((sv) => sv.verse === vObj.verse);
                const verseCopyKey = `v-${vObj.verse}`;

                return (
                  <div
                    key={vObj.verse}
                    className="group rounded-xl p-3 hover:bg-amber-50/60 border border-transparent hover:border-amber-200/70 transition-all"
                  >
                    <div
                      className={
                        isParallelMode
                          ? 'grid grid-cols-1 md:grid-cols-2 gap-6 items-start'
                          : 'flex items-start justify-between gap-3'
                      }
                    >
                      {/* Primary Translation Verse */}
                      <div className="font-serif-sacred text-stone-800 flex-1" style={scriptureStyle}>
                        <span className="inline-block font-cinzel font-bold text-sm text-amber-800 mr-2.5 select-none">
                          {vObj.verse}
                        </span>
                        <span>{vObj.text}</span>
                      </div>

                      {/* Parallel Second Translation Verse */}
                      {isParallelMode && (
                        <div
                          className="font-serif-sacred text-stone-800 italic md:border-l md:border-stone-200 md:pl-6"
                          style={scriptureStyle}
                        >
                          <span className="inline-block font-cinzel font-bold text-sm text-amber-800 mr-2.5 select-none">
                            {vObj.verse}
                          </span>
                          <span>
                            {parallelVerse ? parallelVerse.text : '—'}
                          </span>
                        </div>
                      )}

                      {/* Verse Action Icons */}
                      <div className="flex items-center gap-1 opacity-75 group-hover:opacity-100 transition-opacity shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleBookmark(vObj)}
                          className="p-1.5 rounded-lg hover:bg-amber-100 text-stone-500 hover:text-amber-950 cursor-pointer"
                          title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Verse'}
                        >
                          {isBookmarked ? (
                            <BookmarkCheck className="w-4 h-4 text-amber-700" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(
                              `${selectedBook.name} ${selectedChapter}:${vObj.verse} (${activePrimaryTranslationMeta.shortName}) — "${vObj.text}"`,
                              verseCopyKey
                            )
                          }
                          className="p-1.5 rounded-lg hover:bg-amber-100 text-stone-500 hover:text-amber-950 cursor-pointer"
                          title="Copy Verse"
                        >
                          {copiedKey === verseCopyKey ? (
                            <Check className="w-4 h-4 text-emerald-700" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Explanatory Notes (placed at the bottom, before the annotations, for all four Bibles) */}
          {explanatoryNotes.length > 0 && (
            <div className="mt-6 pt-5 border-t border-stone-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-cinzel font-bold uppercase tracking-wider text-amber-950">
                <BookOpen className="w-4 h-4 text-amber-700" />
                <span>Explanatory Notes</span>
              </div>
              <div className="space-y-2.5">
                {explanatoryNotes.map((en, idx) => (
                  <div
                    key={`${en.verse}-${idx}`}
                    className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 font-serif text-stone-800"
                    style={noteStyle}
                  >
                    <span className="font-cinzel font-bold text-amber-900 mr-2">
                      Ver. {en.verse}.
                    </span>
                    <span>{en.note}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Haydock & Challoner Catholic Commentary Notes */}
          {showHaydockNotes && currentHaydockNotes.length > 0 && (
            <div className="mt-6 pt-5 border-t border-stone-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-cinzel font-bold uppercase tracking-wider text-amber-950">
                <ScrollText className="w-4 h-4 text-amber-700" />
                <span>Bishop Challoner &amp; Haydock Catholic Bible Annotations</span>
              </div>
              <div className="space-y-2.5">
                {currentHaydockNotes.map((hn) => (
                  <div
                    key={hn.verse}
                    className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 font-serif text-stone-800"
                    style={noteStyle}
                  >
                    <span className="font-cinzel font-bold text-amber-900 mr-2">
                      Ver. {hn.verse}.
                    </span>
                    <span>{hn.note}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Chapter Navigation Bar */}
          <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={handlePrevChapter}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-stone-100 hover:bg-amber-50 border border-stone-300 text-xs font-cinzel font-bold text-amber-950 cursor-pointer transition-all shrink-0"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span>Previous Chapter</span>
            </button>

            <span className="text-xs font-serif font-semibold text-stone-600 text-center min-w-0 flex-1 basis-full sm:basis-auto order-first sm:order-none truncate">
              {selectedBook.traditionalName} {selectedChapter} • {sourceLabel}
            </span>

            <button
              type="button"
              onClick={handleNextChapter}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-stone-100 hover:bg-amber-50 border border-stone-300 text-xs font-cinzel font-bold text-amber-950 cursor-pointer transition-all shrink-0 ml-auto sm:ml-0"
            >
              <span>Next Chapter</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};

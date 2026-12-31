import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import {
  Volume2,
  Bookmark,
  Check,
  Search,
  BookOpen,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Loader2,
  GraduationCap,
  Languages,
  Gauge,
} from 'lucide-react';
import {
  KOINE_GREEK_WORDS,
  KOINE_CATEGORIES,
  KOINE_ALPHABET,
  KOINE_SOUND_RULES,
  PRONUNCIATION_SYSTEM_META,
  type KoineCategory,
  type KoineGreekWord,
  type PronunciationSystem,
} from '../data/koineGreekLexicon';

type StudyTab = 'lexicon' | 'alphabet' | 'drill';
type VoiceGender = 'male' | 'female';
type ListFilter = 'all' | 'saved' | 'unpracticed';

const PRACTICED_KEY = 'sanctum_koine_practiced_v1';
const SAVED_KEY = 'sanctum_koine_saved_v1';
const PREFS_KEY = 'sanctum_koine_prefs_v1';

function loadStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const KoineGreekStudyView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<StudyTab>('lexicon');
  const [category, setCategory] = useState<KoineCategory>('all');
  const [listFilter, setListFilter] = useState<ListFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string>(KOINE_GREEK_WORDS[0].id);

  const [pronSystem, setPronSystem] = useState<PronunciationSystem>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      if (saved.pronSystem === 'koine1st' || saved.pronSystem === 'ecclesiastical' || saved.pronSystem === 'erasmian') {
        return saved.pronSystem;
      }
    } catch {
      // ignore
    }
    return 'koine1st';
  });

  const [voice, setVoice] = useState<VoiceGender>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      return saved.voice === 'female' ? 'female' : 'male';
    } catch {
      return 'male';
    }
  });

  const [practicedIds, setPracticedIds] = useState<string[]>(() => loadStringArray(PRACTICED_KEY));
  const [savedIds, setSavedIds] = useState<string[]>(() => loadStringArray(SAVED_KEY));

  // Audio playback state
  const [audioKey, setAudioKey] = useState<string | null>(null);
  const [audioState, setAudioState] = useState<'idle' | 'loading' | 'playing' | 'error'>('idle');
  const [audioError, setAudioError] = useState<string>('');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Custom Greek word pronouncer state
  const [customGreek, setCustomGreek] = useState<string>('Κύριε ἐλέησον');

  // Drill state
  const [drillIndex, setDrillIndex] = useState<number>(0);
  const [drillRevealed, setDrillRevealed] = useState<boolean>(false);
  const [drillScore, setDrillScore] = useState<{ correct: number; total: number }>({
    correct: 0,
    total: 0,
  });

  useEffect(() => {
    document.title = 'Koine Greek Bible Study – Catholic Scripture Pronunciation Guide | Soul Sanctum';
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({ pronSystem, voice }));
    } catch {
      // ignore
    }
  }, [pronSystem, voice]);

  useEffect(() => {
    try {
      localStorage.setItem(PRACTICED_KEY, JSON.stringify(practicedIds));
    } catch {
      // ignore
    }
  }, [practicedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return KOINE_GREEK_WORDS.filter((w) => {
      if (category !== 'all' && w.category !== category) return false;
      if (listFilter === 'saved' && !savedIds.includes(w.id)) return false;
      if (listFilter === 'unpracticed' && practicedIds.includes(w.id)) return false;
      if (!q) return true;
      return (
        w.greek.toLowerCase().includes(q) ||
        w.monotonicGreek.toLowerCase().includes(q) ||
        w.transliteration.toLowerCase().includes(q) ||
        w.gloss.toLowerCase().includes(q) ||
        w.strongs.toLowerCase().includes(q) ||
        w.catholicSignificance.toLowerCase().includes(q) ||
        w.scriptureRef.toLowerCase().includes(q) ||
        w.catechismRefs.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [category, listFilter, searchQuery, savedIds, practicedIds]);

  const selectedWord: KoineGreekWord = useMemo(() => {
    return (
      filteredWords.find((w) => w.id === selectedId) ||
      KOINE_GREEK_WORDS.find((w) => w.id === selectedId) ||
      KOINE_GREEK_WORDS[0]
    );
  }, [filteredWords, selectedId]);

  const playGreekAudio = useCallback(
    async (text: string, key: string, speed: 'normal' | 'slow' = 'normal') => {
      const trimmed = text.trim();
      if (!trimmed) return;

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }

      setAudioKey(key);
      setAudioState('loading');
      setAudioError('');

      try {
        const params = new URLSearchParams({
          text: trimmed,
          voice,
          speed,
        });
        const url = `/api/koine-greek/audio?${params.toString()}`;
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`Audio unavailable (${res.status})`);
        }
        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);
        const audio = new Audio(objectUrl);
        audioRef.current = audio;

        audio.onplay = () => {
          setAudioState('playing');
        };
        audio.onended = () => {
          URL.revokeObjectURL(objectUrl);
          if (audioRef.current === audio) {
            audioRef.current = null;
            setAudioState('idle');
            setAudioKey(null);
          }
        };
        audio.onerror = () => {
          URL.revokeObjectURL(objectUrl);
          setAudioState('error');
          setAudioError('Playback could not start in this browser.');
        };

        await audio.play();
      } catch {
        // Fallback to Web Speech API Greek voice if network TTS is temporarily unavailable
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          try {
            window.speechSynthesis.cancel();
            const utt = new SpeechSynthesisUtterance(trimmed);
            utt.lang = 'el-GR';
            utt.rate = speed === 'slow' ? 0.68 : 0.92;
            utt.onstart = () => setAudioState('playing');
            utt.onend = () => {
              setAudioState('idle');
              setAudioKey(null);
            };
            utt.onerror = () => {
              setAudioState('error');
              setAudioError('Audio unavailable right now. Please try again.');
            };
            window.speechSynthesis.speak(utt);
            return;
          } catch {
            // fall through
          }
        }
        setAudioState('error');
        setAudioError('Could not load Greek audio. Please try again.');
      }
    },
    [voice],
  );

  const togglePracticed = useCallback((id: string) => {
    setPracticedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const toggleSaved = useCallback((id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const stepSelectedWord = useCallback(
    (delta: number) => {
      if (filteredWords.length === 0) return;
      const idx = filteredWords.findIndex((w) => w.id === selectedWord.id);
      const nextIdx =
        idx === -1
          ? 0
          : (idx + delta + filteredWords.length) % filteredWords.length;
      setSelectedId(filteredWords[nextIdx].id);
    },
    [filteredWords, selectedWord.id],
  );

  const drillWord = KOINE_GREEK_WORDS[drillIndex % KOINE_GREEK_WORDS.length];
  const isPracticed = practicedIds.includes(selectedWord.id);
  const isSaved = savedIds.includes(selectedWord.id);

  const activePronDisplay = useMemo(() => {
    if (pronSystem === 'koine1st') return selectedWord.pronunciations.koine1st;
    if (pronSystem === 'ecclesiastical') return selectedWord.pronunciations.ecclesiastical;
    return selectedWord.pronunciations.erasmian;
  }, [pronSystem, selectedWord]);

  const practicedPercent = Math.round((practicedIds.length / KOINE_GREEK_WORDS.length) * 100);

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#171614] font-sans flex flex-col selection:bg-amber-200 selection:text-amber-950">
      {/* Top Bar Contract: 3 zones, gap-8, single-line controls */}
      <header className="sticky top-0 z-30 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E4E0D8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="/koine-greek"
            className="font-serif text-2xl font-semibold tracking-tight text-[#171614] whitespace-nowrap shrink-0"
          >
            Koine Greek Bible Study
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5A554C]">
            <a
              href="/"
              className="hover:text-[#171614] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Soul Sanctum
            </a>
            <a
              href="/eucharistic-miracles-reels"
              className="hover:text-[#171614] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Reels Gallery
            </a>
            <a
              href="/title-converter"
              className="hover:text-[#171614] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Title Converter
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() =>
                playGreekAudio(
                  activeTab === 'drill'
                    ? drillWord.pronunciations.ecclesiastical.ttsText
                    : selectedWord.pronunciations.ecclesiastical.ttsText,
                  'header-play',
                  'normal',
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-semibold rounded-lg bg-[#8C2D19] text-white hover:bg-[#732312] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19]"
            >
              {audioKey === 'header-play' && audioState === 'loading' ? (
                <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>Pronounce Word</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 py-8 flex flex-col gap-7">
        {/* Compact Scholarly Intro & Workspace Mode Switcher */}
        <section className="flex flex-col gap-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#171614] [text-wrap:balance]">
                Biblical Koine Greek for the Catholic Faith
              </h1>
              <p className="text-[15px] text-[#5A554C] leading-relaxed">
                Master the accurate pronunciation, syllable stress, and Catholic theological depth of the key Greek terms behind the Gospels, Epistles, Sacraments, and Nicene Creed.
              </p>
            </div>

            <div className="text-xs text-[#666157] tabular-nums whitespace-nowrap shrink-0">
              <span>{KOINE_GREEK_WORDS.length} foundational terms</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{practicedIds.length} practiced ({practicedPercent}%)</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{savedIds.length} saved</span>
            </div>
          </div>

          {/* Workspace Mode Bar + Voice & Pronunciation Tradition Controls */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pt-4 border-t border-[#E4E0D8]">
            <div
              role="tablist"
              aria-label="Study workspace mode"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ECE8E0] rounded-lg w-fit"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'lexicon'}
                onClick={() => setActiveTab('lexicon')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'lexicon'
                    ? 'bg-white text-[#171614] shadow-xs'
                    : 'text-[#5A554C] hover:text-[#171614]'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Lexicon Studio</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'alphabet'}
                onClick={() => setActiveTab('alphabet')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'alphabet'
                    ? 'bg-white text-[#171614] shadow-xs'
                    : 'text-[#5A554C] hover:text-[#171614]'
                }`}
              >
                <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Alphabet &amp; Sound Rules</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'drill'}
                onClick={() => {
                  setActiveTab('drill');
                  setDrillRevealed(false);
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'drill'
                    ? 'bg-white text-[#171614] shadow-xs'
                    : 'text-[#5A554C] hover:text-[#171614]'
                }`}
              >
                <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pronunciation Drill</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <span className="text-[#666157] whitespace-nowrap">Pronunciation guide:</span>
                <div className="inline-flex items-center gap-1 p-1 bg-[#ECE8E0] rounded-lg">
                  {(['koine1st', 'ecclesiastical', 'erasmian'] as PronunciationSystem[]).map((sys) => (
                    <button
                      key={sys}
                      type="button"
                      onClick={() => setPronSystem(sys)}
                      className={`px-2.5 py-1.5 min-h-[34px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        pronSystem === sys
                          ? 'bg-white text-[#171614] shadow-xs'
                          : 'text-[#5A554C] hover:text-[#171614]'
                      }`}
                    >
                      {PRONUNCIATION_SYSTEM_META[sys].shortName}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[#666157] whitespace-nowrap">Voice:</span>
                <div className="inline-flex items-center gap-1 p-1 bg-[#ECE8E0] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setVoice('male')}
                    className={`px-2.5 py-1.5 min-h-[34px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      voice === 'male'
                        ? 'bg-white text-[#171614] shadow-xs'
                        : 'text-[#5A554C] hover:text-[#171614]'
                    }`}
                  >
                    Nestoras (Male)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVoice('female')}
                    className={`px-2.5 py-1.5 min-h-[34px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      voice === 'female'
                        ? 'bg-white text-[#171614] shadow-xs'
                        : 'text-[#5A554C] hover:text-[#171614]'
                    }`}
                  >
                    Athina (Female)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            TAB 1: TWO-ZONE LEXICON STUDIO
           ================================================================= */}
        {activeTab === 'lexicon' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left Column (5/12): Searchable Lexicon Directory */}
            <aside className="lg:col-span-5 bg-white border border-[#E4E0D8] rounded-xl overflow-hidden flex flex-col">
              <div className="p-4 border-b border-[#EFECE6] space-y-3">
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#857F74] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Greek, English, Strong’s (G2169), or CCC…"
                    aria-label="Search Koine Greek lexicon"
                    className="w-full pl-10 pr-3.5 py-2.5 min-h-[42px] text-sm bg-[#FAF9F6] border border-[#E4E0D8] rounded-lg text-[#171614] placeholder:text-[#969085] focus:outline-none focus:border-[#8C2D19]"
                  />
                </div>

                {/* Category Filter Select + Saved/Unpracticed Filter */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as KoineCategory)}
                    aria-label="Filter by theological category"
                    className="px-3 py-1.5 min-h-[38px] text-xs font-medium bg-[#FAF9F6] border border-[#E4E0D8] rounded-lg text-[#171614] focus:outline-none focus:border-[#8C2D19]"
                  >
                    {KOINE_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>

                  <div className="inline-flex items-center gap-1 p-0.5 bg-[#F2EFE9] rounded-lg">
                    {(['all', 'saved', 'unpracticed'] as ListFilter[]).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setListFilter(f)}
                        className={`px-2.5 py-1 min-h-[32px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          listFilter === f
                            ? 'bg-white text-[#171614] shadow-xs'
                            : 'text-[#666157] hover:text-[#171614]'
                        }`}
                      >
                        {f === 'all' ? 'All' : f === 'saved' ? 'Saved' : 'To Learn'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="divide-y divide-[#EFECE6] max-h-[680px] overflow-y-auto">
                {filteredWords.length === 0 ? (
                  <div className="p-8 text-center space-y-2">
                    <p className="text-sm font-medium text-[#171614]">No matching Greek words</p>
                    <p className="text-xs text-[#666157]">
                      Try clearing your search or switching back to All Words.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setCategory('all');
                        setListFilter('all');
                      }}
                      className="mt-2 px-3.5 py-2 text-xs font-medium text-[#8C2D19] hover:bg-[#FAF1EE] rounded-md transition-colors"
                    >
                      Reset filters
                    </button>
                  </div>
                ) : (
                  filteredWords.map((word) => {
                    const active = word.id === selectedWord.id;
                    const done = practicedIds.includes(word.id);
                    const bookmarked = savedIds.includes(word.id);
                    return (
                      <div
                        key={word.id}
                        className={`px-4 py-3.5 flex items-center justify-between gap-3 transition-colors ${
                          active ? 'bg-[#FBF6F3]' : 'hover:bg-[#FAF9F6]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedId(word.id)}
                          className="flex-1 text-left min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19] rounded"
                        >
                          <div className="flex items-baseline gap-2.5 flex-wrap">
                            <span
                              className={`font-serif text-xl font-semibold leading-tight ${
                                active ? 'text-[#8C2D19]' : 'text-[#171614]'
                              }`}
                            >
                              {word.greek}
                            </span>
                            <span className="text-xs font-medium text-[#5A554C]">
                              {word.transliteration}
                            </span>
                          </div>
                          <div className="text-xs text-[#666157] mt-0.5 line-clamp-1">
                            {word.gloss}
                          </div>
                          <div className="text-[11px] text-[#857F74] mt-1 tabular-nums flex items-center gap-1.5 flex-wrap">
                            <span>{word.strongs}</span>
                            <span aria-hidden="true">·</span>
                            <span>{word.categoryLabel}</span>
                            {done && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#276749] font-medium">Practiced</span>
                              </>
                            )}
                            {bookmarked && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#8C2D19] font-medium">Saved</span>
                              </>
                            )}
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            playGreekAudio(
                              word.pronunciations.ecclesiastical.ttsText,
                              `row-${word.id}`,
                              'normal',
                            )
                          }
                          aria-label={`Pronounce ${word.transliteration}`}
                          className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-lg text-[#5A554C] hover:text-[#8C2D19] hover:bg-[#F5ECE8] transition-colors"
                        >
                          {audioKey === `row-${word.id}` && audioState === 'loading' ? (
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <Volume2 className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </aside>

            {/* Right Column (7/12): Active Pronunciation & Catholic Theology Stage */}
            <article className="lg:col-span-7 bg-white border border-[#E4E0D8] rounded-xl p-6 sm:p-8 space-y-7 lg:sticky lg:top-24">
              {/* Header: Unboxed Metadata + Prev/Next */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EFECE6]">
                <div className="text-xs text-[#666157] tabular-nums">
                  <span>{selectedWord.categoryLabel}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{selectedWord.partOfSpeech}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span className="font-mono">{selectedWord.strongs}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepSelectedWord(-1)}
                    aria-label="Previous word"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] text-xs font-medium text-[#5A554C] hover:text-[#171614] hover:bg-[#F3F0E9] rounded-md transition-colors whitespace-nowrap"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSelectedWord(1)}
                    aria-label="Next word"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] text-xs font-medium text-[#5A554C] hover:text-[#171614] hover:bg-[#F3F0E9] rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Monumental Polytonic Greek Display */}
              <div className="space-y-2">
                <div className="font-serif text-5xl sm:text-6xl font-semibold text-[#171614] leading-tight tracking-normal">
                  {selectedWord.greek}
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-lg font-medium text-[#8C2D19]">
                    {selectedWord.transliteration}
                  </span>
                  <span aria-hidden="true" className="text-[#C8C2B8]">·</span>
                  <span className="text-base text-[#3D3A34]">{selectedWord.gloss}</span>
                </div>
              </div>

              {/* Studio Audio Deck */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    playGreekAudio(
                      selectedWord.pronunciations.ecclesiastical.ttsText,
                      `main-normal-${selectedWord.id}`,
                      'normal',
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold rounded-lg bg-[#8C2D19] text-white hover:bg-[#732312] transition-colors whitespace-nowrap shrink-0"
                >
                  {audioKey === `main-normal-${selectedWord.id}` && audioState === 'loading' ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>
                    {audioKey === `main-normal-${selectedWord.id}` && audioState === 'playing'
                      ? 'Playing…'
                      : 'Listen (Normal)'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    playGreekAudio(
                      selectedWord.pronunciations.ecclesiastical.ttsText,
                      `main-slow-${selectedWord.id}`,
                      'slow',
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium rounded-lg border border-[#D8D3C8] bg-[#FAF9F6] text-[#171614] hover:bg-[#F2EFE9] transition-colors whitespace-nowrap shrink-0"
                >
                  {audioKey === `main-slow-${selectedWord.id}` && audioState === 'loading' ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Gauge className="w-4 h-4 text-[#8C2D19]" aria-hidden="true" />
                  )}
                  <span>
                    {audioKey === `main-slow-${selectedWord.id}` && audioState === 'playing'
                      ? 'Playing Slowly…'
                      : 'Slow Study (0.7×)'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => togglePracticed(selectedWord.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    isPracticed
                      ? 'bg-[#EEF6F1] border-[#B6DAC5] text-[#1E563B]'
                      : 'bg-white border-[#E4E0D8] text-[#5A554C] hover:text-[#171614]'
                  }`}
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{isPracticed ? 'Practiced' : 'Mark Practiced'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleSaved(selectedWord.id)}
                  aria-label={isSaved ? 'Remove bookmark' : 'Bookmark word'}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    isSaved
                      ? 'bg-[#FBF3EF] border-[#DFC0B4] text-[#8C2D19]'
                      : 'bg-white border-[#E4E0D8] text-[#5A554C] hover:text-[#171614]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              {audioError && (
                <p role="alert" className="text-xs text-[#991B1B]">
                  {audioError}
                </p>
              )}

              {/* Interactive Syllable-by-Syllable Stress Breakdown */}
              <div className="pt-5 border-t border-[#EFECE6] space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-xs font-semibold tracking-wide text-[#5A554C]">
                    Syllable breakdown &amp; accent stress
                  </h2>
                  <span className="text-xs font-mono text-[#666157]">
                    {activePronDisplay.ipa}
                  </span>
                </div>

                <div className="flex flex-wrap items-stretch gap-2">
                  {selectedWord.syllables.map((syl, idx) => {
                    const phonetic =
                      pronSystem === 'ecclesiastical' ? syl.ecclesiastical : syl.koine;
                    return (
                      <div
                        key={`${selectedWord.id}-syl-${idx}`}
                        className={`px-3.5 py-2.5 rounded-lg border text-center min-w-[68px] ${
                          syl.stressed
                            ? 'bg-[#FBF4F1] border-[#D8B4A6]'
                            : 'bg-[#FAF9F6] border-[#E8E4DC]'
                        }`}
                      >
                        <div
                          className={`font-serif text-2xl leading-none ${
                            syl.stressed
                              ? 'font-bold text-[#8C2D19]'
                              : 'font-medium text-[#171614]'
                          }`}
                        >
                          {syl.greek}
                        </div>
                        <div
                          className={`mt-1.5 text-xs font-mono ${
                            syl.stressed
                              ? 'font-bold text-[#8C2D19] underline underline-offset-4'
                              : 'text-[#666157]'
                          }`}
                        >
                          {phonetic}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <p className="text-sm text-[#4A463F] leading-relaxed">
                  <strong className="font-semibold text-[#171614]">Pronunciation tip: </strong>
                  {selectedWord.pronunciationTip}
                </p>
              </div>

              {/* Three-Tradition Comparison Table */}
              <div className="pt-5 border-t border-[#EFECE6] space-y-3">
                <h2 className="text-xs font-semibold tracking-wide text-[#5A554C]">
                  Pronunciation across scholarly &amp; liturgical traditions
                </h2>
                <div className="divide-y divide-[#EFECE6] border-y border-[#E8E4DC]">
                  {(['koine1st', 'ecclesiastical', 'erasmian'] as PronunciationSystem[]).map((sys) => {
                    const row = selectedWord.pronunciations[sys];
                    const active = pronSystem === sys;
                    return (
                      <div
                        key={sys}
                        className={`py-2.5 px-2 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 items-baseline ${
                          active ? 'bg-[#FBF6F3]' : ''
                        }`}
                      >
                        <div className="sm:col-span-4 text-xs font-semibold text-[#171614]">
                          {PRONUNCIATION_SYSTEM_META[sys].shortName}
                        </div>
                        <div className="sm:col-span-4 text-sm font-medium text-[#8C2D19]">
                          {row.respelling}
                        </div>
                        <div className="sm:col-span-4 text-xs font-mono text-[#666157]">
                          {row.ipa}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Scripture in Context + Play Greek Verse Phrase */}
              <div className="pt-5 border-t border-[#EFECE6] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xs font-semibold tracking-wide text-[#5A554C]">
                    Sacred Scripture in Greek · {selectedWord.scriptureRef}
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      playGreekAudio(
                        selectedWord.scriptureGreekMonotonic,
                        `verse-${selectedWord.id}`,
                        'slow',
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-xs font-semibold text-[#8C2D19] hover:bg-[#FAF1EE] rounded-md transition-colors whitespace-nowrap"
                  >
                    {audioKey === `verse-${selectedWord.id}` && audioState === 'loading' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>Hear Greek Verse</span>
                  </button>
                </div>

                <div className="bg-[#FAF9F6] border border-[#E8E4DC] rounded-lg p-4 space-y-2">
                  <p className="font-serif text-xl text-[#171614] leading-relaxed">
                    {selectedWord.scriptureGreek}
                  </p>
                  <p className="text-sm text-[#4A463F] italic leading-relaxed">
                    “{selectedWord.scriptureEnglish}”
                  </p>
                </div>
              </div>

              {/* Catholic Doctrinal Significance & Liturgical Connection */}
              <div className="pt-5 border-t border-[#EFECE6] space-y-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-xs font-semibold tracking-wide text-[#5A554C]">
                      Why it matters for the Catholic faith
                    </h2>
                    <span className="text-xs font-mono text-[#666157]">
                      {selectedWord.catechismRefs.join(' · ')}
                    </span>
                  </div>
                  <p className="text-[15px] text-[#2A2824] leading-relaxed">
                    {selectedWord.catholicSignificance}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F2EFE9] text-sm text-[#4A463F] leading-relaxed">
                  <strong className="font-semibold text-[#171614]">In Catholic Liturgy: </strong>
                  {selectedWord.liturgicalConnection}
                </div>
              </div>
            </article>
          </section>
        )}

        {/* =================================================================
            TAB 2: ALPHABET, SOUND RULES & CUSTOM WORD PRONOUNCER
           ================================================================= */}
        {activeTab === 'alphabet' && (
          <section className="space-y-10">
            {/* Custom Greek Word Pronouncer */}
            <div className="bg-white border border-[#E4E0D8] rounded-xl p-6 space-y-4">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-semibold text-[#171614]">
                  Pronounce any Greek New Testament word or phrase
                </h2>
                <p className="text-sm text-[#5A554C]">
                  Paste polytonic or monotonic Koine Greek from any Bible passage to hear native studio Greek pronunciation (normal or slow study speed).
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={customGreek}
                  onChange={(e) => setCustomGreek(e.target.value)}
                  placeholder="e.g. Κύριε ἐλέησον, Χαῖρε κεχαριτωμένη, Ἐν ἀρχῇ ἦν ὁ Λόγος"
                  aria-label="Enter Greek word or phrase to pronounce"
                  className="flex-1 px-4 py-2.5 min-h-[44px] font-serif text-xl bg-[#FAF9F6] border border-[#E4E0D8] rounded-lg text-[#171614] focus:outline-none focus:border-[#8C2D19]"
                />
                <button
                  type="button"
                  onClick={() => playGreekAudio(customGreek, 'custom-normal', 'normal')}
                  disabled={!customGreek.trim()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold rounded-lg bg-[#8C2D19] text-white hover:bg-[#732312] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
                >
                  {audioKey === 'custom-normal' && audioState === 'loading' ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>Pronounce</span>
                </button>
                <button
                  type="button"
                  onClick={() => playGreekAudio(customGreek, 'custom-slow', 'slow')}
                  disabled={!customGreek.trim()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium rounded-lg border border-[#D8D3C8] bg-[#FAF9F6] text-[#171614] hover:bg-[#F2EFE9] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
                >
                  <Gauge className="w-4 h-4 text-[#8C2D19]" aria-hidden="true" />
                  <span>Slow (0.7×)</span>
                </button>
              </div>
            </div>

            {/* 7 Essential Koine Pronunciation Rules */}
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-semibold text-[#171614]">
                  Seven essential Koine Greek sound rules
                </h2>
                <p className="text-sm text-[#5A554C]">
                  Click any rule to hear a real biblical example pronounced aloud.
                </p>
              </div>

              <div className="divide-y divide-[#E8E4DC] border-y border-[#E4E0D8] bg-white">
                {KOINE_SOUND_RULES.map((rule) => (
                  <div
                    key={rule.id}
                    className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors"
                  >
                    <div className="flex items-start gap-5 min-w-0 flex-1">
                      <div className="font-serif text-3xl font-semibold text-[#8C2D19] w-24 shrink-0 pt-0.5">
                        {rule.symbol}
                      </div>
                      <div className="space-y-1 min-w-0">
                        <div className="text-sm font-semibold text-[#171614]">{rule.title}</div>
                        <div className="text-xs text-[#666157]">
                          <span>1st-Century Koine: <strong className="text-[#171614]">{rule.koineValue}</strong></span>
                          <span aria-hidden="true" className="mx-2">·</span>
                          <span>Ecclesiastical: <strong className="text-[#171614]">{rule.ecclesiasticalValue}</strong></span>
                        </div>
                        <p className="text-sm text-[#4A463F] leading-relaxed">{rule.explanation}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => playGreekAudio(rule.ttsSample, `rule-${rule.id}`, 'slow')}
                      className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-[#8C2D19] border border-[#DFC0B4] bg-[#FBF4F1] hover:bg-[#F6E8E2] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
                    >
                      {audioKey === `rule-${rule.id}` && audioState === 'loading' ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span className="font-serif text-base">{rule.exampleGreek}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* 24-Letter Interactive Greek Alphabet */}
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-semibold text-[#171614]">
                  Interactive Koine Greek alphabet (24 letters)
                </h2>
                <p className="text-sm text-[#5A554C]">
                  Click any letter card to hear the letter name followed by a Catholic biblical keyword.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {KOINE_ALPHABET.map((letter) => (
                  <button
                    key={letter.name}
                    type="button"
                    onClick={() => playGreekAudio(letter.ttsSample, `alpha-${letter.name}`, 'normal')}
                    className="text-left bg-white border border-[#E4E0D8] hover:border-[#8C2D19] rounded-xl p-4 flex flex-col justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-serif text-3xl font-semibold text-[#171614] leading-none">
                        {letter.upper} <span className="text-[#8C2D19]">{letter.lower}</span>
                      </div>
                      <span className="text-[#8C2D19]">
                        {audioKey === `alpha-${letter.name}` && audioState === 'loading' ? (
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Volume2 className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[#171614]">
                        {letter.name}{' '}
                        <span className="text-xs font-mono font-normal text-[#666157]">
                          {letter.ipaKoine}
                        </span>
                      </div>
                      <div className="text-xs text-[#4A463F]">
                        {pronSystem === 'ecclesiastical'
                          ? letter.ecclesiasticalSound
                          : letter.koineSound}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#F0ECE4] text-xs text-[#666157] flex items-baseline justify-between gap-2">
                      <span className="font-serif text-base font-medium text-[#171614]">
                        {letter.exampleGreek}
                      </span>
                      <span className="truncate">{letter.exampleGloss}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Comparing the 3 Pronunciation Traditions */}
            <div className="bg-white border border-[#E4E0D8] rounded-xl p-6 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#171614]">
                Understanding the three pronunciation traditions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {(['koine1st', 'ecclesiastical', 'erasmian'] as PronunciationSystem[]).map((sys) => {
                  const info = PRONUNCIATION_SYSTEM_META[sys];
                  return (
                    <div key={sys} className="space-y-1.5">
                      <div className="text-sm font-semibold text-[#171614]">{info.name}</div>
                      <div className="text-xs text-[#8C2D19]">{info.era}</div>
                      <p className="text-sm text-[#4A463F] leading-relaxed">{info.summary}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* =================================================================
            TAB 3: SELF-PACED PRONUNCIATION DRILL
           ================================================================= */}
        {activeTab === 'drill' && (
          <section className="max-w-3xl mx-auto w-full space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#666157] tabular-nums">
              <span>
                Card {(drillIndex % KOINE_GREEK_WORDS.length) + 1} of {KOINE_GREEK_WORDS.length}
                <span aria-hidden="true" className="mx-2">·</span>
                Session score: {drillScore.correct} / {drillScore.total}
              </span>
              <button
                type="button"
                onClick={() => {
                  setDrillIndex(0);
                  setDrillRevealed(false);
                  setDrillScore({ correct: 0, total: 0 });
                }}
                className="inline-flex items-center gap-1.5 font-medium text-[#5A554C] hover:text-[#171614]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restart drill</span>
              </button>
            </div>

            <div className="bg-white border border-[#E4E0D8] rounded-xl p-7 sm:p-10 space-y-6 text-center">
              <div className="text-xs text-[#666157]">
                {drillWord.categoryLabel} · {drillWord.strongs}
              </div>

              <div className="font-serif text-5xl sm:text-6xl font-semibold text-[#171614]">
                {drillWord.greek}
              </div>

              <p className="text-sm text-[#5A554C]">
                Read this Greek word aloud, notice where the written accent falls, then listen to check your pronunciation.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    playGreekAudio(
                      drillWord.pronunciations.ecclesiastical.ttsText,
                      `drill-normal-${drillWord.id}`,
                      'normal',
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold rounded-lg bg-[#8C2D19] text-white hover:bg-[#732312] transition-colors whitespace-nowrap"
                >
                  {audioKey === `drill-normal-${drillWord.id}` && audioState === 'loading' ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>Hear Pronunciation</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    playGreekAudio(
                      drillWord.pronunciations.ecclesiastical.ttsText,
                      `drill-slow-${drillWord.id}`,
                      'slow',
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium rounded-lg border border-[#D8D3C8] bg-[#FAF9F6] text-[#171614] hover:bg-[#F2EFE9] transition-colors whitespace-nowrap"
                >
                  <Gauge className="w-4 h-4 text-[#8C2D19]" aria-hidden="true" />
                  <span>Slow (0.7×)</span>
                </button>
              </div>

              {!drillRevealed ? (
                <div className="pt-4 border-t border-[#EFECE6]">
                  <button
                    type="button"
                    onClick={() => setDrillRevealed(true)}
                    className="px-6 py-2.5 min-h-[44px] text-sm font-semibold rounded-lg border border-[#8C2D19] text-[#8C2D19] hover:bg-[#FBF4F1] transition-colors"
                  >
                    Reveal Pronunciation &amp; Meaning
                  </button>
                </div>
              ) : (
                <div className="pt-6 border-t border-[#EFECE6] text-left space-y-4">
                  <div className="text-center space-y-1">
                    <div className="text-lg font-semibold text-[#8C2D19]">
                      {drillWord.transliteration} ·{' '}
                      {drillWord.pronunciations[pronSystem].respelling}
                    </div>
                    <div className="text-xs font-mono text-[#666157]">
                      {drillWord.pronunciations[pronSystem].ipa}
                    </div>
                    <div className="text-base font-medium text-[#171614] pt-1">
                      {drillWord.gloss}
                    </div>
                  </div>

                  <p className="text-sm text-[#4A463F] leading-relaxed">
                    {drillWord.catholicSignificance}
                  </p>

                  <div className="text-xs text-[#666157] font-mono">
                    {drillWord.scriptureRef} · {drillWord.catechismRefs.join(' · ')}
                  </div>

                  <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setDrillScore((s) => ({ correct: s.correct, total: s.total + 1 }));
                        setDrillIndex((i) => (i + 1) % KOINE_GREEK_WORDS.length);
                        setDrillRevealed(false);
                      }}
                      className="px-4 py-2.5 min-h-[44px] text-sm font-medium rounded-lg border border-[#D8D3C8] bg-[#FAF9F6] text-[#171614] hover:bg-[#F2EFE9] transition-colors whitespace-nowrap"
                    >
                      Needs More Practice
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!practicedIds.includes(drillWord.id)) {
                          togglePracticed(drillWord.id);
                        }
                        setDrillScore((s) => ({
                          correct: s.correct + 1,
                          total: s.total + 1,
                        }));
                        setDrillIndex((i) => (i + 1) % KOINE_GREEK_WORDS.length);
                        setDrillRevealed(false);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold rounded-lg bg-[#1E563B] text-white hover:bg-[#17442E] transition-colors whitespace-nowrap"
                    >
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Pronounced Correctly → Next</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-[#E4E0D8] py-5 mt-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#666157]">
          <span>Soul Sanctum · Biblical Koine Greek Study Companion</span>
          <span>1st-Century Koine (Kantor/Buth) · Ecclesiastical Greek · Seminary Erasmian</span>
        </div>
      </footer>
    </div>
  );
};

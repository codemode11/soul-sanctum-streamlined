import React, { useState, useRef, useEffect } from 'react';
import { 
  BookOpen, 
  Check, 
  Copy, 
  Volume2, 
  VolumeX, 
  Search, 
  Compass, 
  Headphones,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Settings,
  ChevronDown
} from 'lucide-react';
import { BibleCommentary, MassReading } from '../types';
import { getThreeMonthDailyCommentaries, getDailyGospelCommentaries } from '../data/commentary';
import { 
  SacredReader, 
  parseCommentaryBySaints, 
  CommentarySaintSection,
  CURATED_SANCTUM_VOICES,
  getVoiceShortName,
} from '../utils/speech';
import { StructuredCommentaryDisplay } from './StructuredCommentary';
import { toCurvedQuotes } from '../utils/typography';
import bibleCommentaryBannerImg from '../assets/images/bible_commentary_banner_40.jpg';

export interface CommentaryViewProps {
  currentGospelCitation?: string;
  currentReading?: MassReading;
  onSelectDate?: (dateStr: string) => void;
}

export const CommentaryView: React.FC<CommentaryViewProps> = ({
  currentGospelCitation,
  currentReading,
  onSelectDate
}) => {
  const ninetyTwoCommentaries = React.useMemo(
    () => getThreeMonthDailyCommentaries(),
    []
  );

  // Match initial commentary to today's reading date or dynamic Gospel commentary
  const initialCommentary = React.useMemo(() => {
    if (currentReading?.date) {
      const match = ninetyTwoCommentaries.find(c => c.dateKey === currentReading.date);
      if (match) return match;
      const dynamicList = getDailyGospelCommentaries(currentReading);
      if (dynamicList && dynamicList.length > 0) return dynamicList[0];
    }
    return ninetyTwoCommentaries[0];
  }, [currentReading, ninetyTwoCommentaries]);

  const [selectedMonth, setSelectedMonth] = useState<string>(() => initialCommentary?.monthName || 'December');

  const [selectedCommentary, setSelectedCommentary] = useState<BibleCommentary>(initialCommentary);
  const [copied, setCopied] = useState(false);
  const [isReadingAloud, setIsReadingAloud] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeSpeakingSection, setActiveSpeakingSection] = useState<CommentarySaintSection | null>(null);
  const [speakingSectionIndex, setSpeakingSectionIndex] = useState(0);
  const [activeCardKey, setActiveCardKey] = useState<string | null>(null);
  const [loadingCardKey, setLoadingCardKey] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVoiceKey, setActiveVoiceKey] = useState<string>(() => SacredReader.getActiveLectorVoiceKey() || 'persona-jenny');
  const [isTopSettingsOpen, setIsTopSettingsOpen] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    return SacredReader.addVoiceChangeListener((voiceKey) => {
      setActiveVoiceKey(voiceKey);
    });
  }, []);

  const stopAllCommentaryAudio = () => {
    SacredReader.stop();
    setIsReadingAloud(false);
    setActiveSpeakingSection(null);
    setActiveCardKey(null);
    setLoadingCardKey(null);
    setIsPaused(false);
  };

  const handleVoiceSelect = (voiceKey: string) => {
    setActiveVoiceKey(voiceKey);
    SacredReader.setActiveLectorVoiceKey(voiceKey);
    if (isReadingAloud || activeCardKey || loadingCardKey) {
      stopAllCommentaryAudio();
    }
  };

  React.useEffect(() => {
    if (currentReading?.date) {
      const match = ninetyTwoCommentaries.find(c => c.dateKey === currentReading.date);
      if (match) {
        setSelectedCommentary(match);
        if (match.monthName) {
          setSelectedMonth(match.monthName);
        }
      } else {
        const dynamicList = getDailyGospelCommentaries(currentReading);
        if (dynamicList && dynamicList.length > 0) {
          setSelectedCommentary(dynamicList[0]);
        }
      }
      if (isReadingAloud || activeCardKey || loadingCardKey) {
        stopAllCommentaryAudio();
      }
    }
  }, [currentReading, ninetyTwoCommentaries]);

  // Smoothly center selected pill when passage changes
  React.useEffect(() => {
    if (selectedCommentary && pillRefs.current[selectedCommentary.id]) {
      pillRefs.current[selectedCommentary.id]?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  }, [selectedCommentary.id]);

  // Clean up speech on unmount
  React.useEffect(() => {
    return () => {
      SacredReader.stop();
    };
  }, []);

  const parsedSections = React.useMemo(
    () => parseCommentaryBySaints(selectedCommentary),
    [selectedCommentary]
  );

  // Filter only actual saint sections for the commentary body display
  const saintExpositionSections = React.useMemo(
    () => parsedSections.filter(s => s.id !== 'intro' && s.id !== 'practical-application'),
    [parsedSections]
  );

  // Functional dynamic font size scaling
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('sanctum_commentary_font_size');
      if (saved === 'normal' || saved === 'large' || saved === 'xlarge') return saved;
    }
    return 'normal';
  });
  const fontSizes: Array<'normal' | 'large' | 'xlarge'> = ['normal', 'large', 'xlarge'];

  const handleSetFontSize = (size: 'normal' | 'large' | 'xlarge') => {
    setFontSize(size);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sanctum_commentary_font_size', size);
    }
  };

  const increaseFontSize = () => {
    const currentIndex = fontSizes.indexOf(fontSize);
    if (currentIndex < fontSizes.length - 1) {
      handleSetFontSize(fontSizes[currentIndex + 1]);
    }
  };

  const decreaseFontSize = () => {
    const currentIndex = fontSizes.indexOf(fontSize);
    if (currentIndex > 0) {
      handleSetFontSize(fontSizes[currentIndex - 1]);
    }
  };

  const scriptureStyle = {
    fontSize: fontSize === 'normal' ? '1.15rem' : fontSize === 'large' ? '1.4rem' : '1.7rem',
    lineHeight: '1.6'
  };

  const commentaryStyle = {
    fontSize: fontSize === 'normal' ? '1.1rem' : fontSize === 'large' ? '1.35rem' : '1.65rem',
    lineHeight: '1.7'
  };

  const applicationStyle = {
    fontSize: fontSize === 'normal' ? '1.05rem' : fontSize === 'large' ? '1.3rem' : '1.55rem',
    lineHeight: '1.65'
  };

  const handleCopy = () => {
    const text = `CATHOLIC BIBLE COMMENTARY
Passage: ${selectedCommentary.scriptureReference}
Source: ${selectedCommentary.sourceName} (${selectedCommentary.author}) — ${selectedCommentary.sourceEra}

SCRIPTURE:
${selectedCommentary.scriptureText}

COMMENTARY:
${selectedCommentary.commentaryText}

APPLICATION:
${selectedCommentary.practicalApplication}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Toggle complete commentary recitation with distinct voices per Saint
  const handleToggleSpeak = () => {
    if (isReadingAloud || activeCardKey || loadingCardKey) {
      stopAllCommentaryAudio();
    } else {
      setIsReadingAloud(true);
      setActiveCardKey(null);
      setLoadingCardKey(null);
      setIsPaused(false);
      SacredReader.speakCommentaryBySaints(
        selectedCommentary,
        (section, idx) => {
          setActiveSpeakingSection(section);
          setSpeakingSectionIndex(idx);
        },
        () => {
          setIsReadingAloud(false);
          setActiveSpeakingSection(null);
          setActiveCardKey(null);
          setLoadingCardKey(null);
          setIsPaused(false);
        }
      );
    }
  };

  // Play a single Catena Aurea saint (or Lapide / Magisterium section) in their distinct neural voice
  const handleSpeakCommentaryCard = (
    sectionKey: string,
    authorName: string,
    textToSpeak: string,
    isCurrentlyActive: boolean
  ) => {
    if (isCurrentlyActive || activeCardKey === sectionKey || loadingCardKey === sectionKey) {
      stopAllCommentaryAudio();
      return;
    }
    setIsReadingAloud(true);
    setIsPaused(false);
    setActiveSpeakingSection(null);
    setActiveCardKey(null);
    setLoadingCardKey(sectionKey);

    SacredReader.speakSingleSaintExposition(
      authorName,
      textToSpeak,
      () => {
        setIsReadingAloud(false);
        setActiveCardKey(null);
        setLoadingCardKey(null);
        setActiveSpeakingSection(null);
        setIsPaused(false);
      },
      () => {
        setLoadingCardKey((prev) => (prev === sectionKey ? null : prev));
        setActiveCardKey(sectionKey);
      }
    );
  };

  const handleTogglePause = () => {
    if (isPaused) {
      SacredReader.resume();
      setIsPaused(false);
    } else {
      SacredReader.pause();
      setIsPaused(true);
    }
  };

  const monthFilteredList = React.useMemo(() => {
    return ninetyTwoCommentaries.filter(c => c.monthName === selectedMonth);
  }, [ninetyTwoCommentaries, selectedMonth]);

  const filteredCommentaries = React.useMemo(() => {
    if (!searchQuery.trim()) return monthFilteredList;
    const q = searchQuery.toLowerCase();
    return monthFilteredList.filter(c => 
      c.scriptureReference.toLowerCase().includes(q) ||
      (c.dateLabel && c.dateLabel.toLowerCase().includes(q)) ||
      (c.monthName && c.monthName.toLowerCase().includes(q)) ||
      (c.dateKey && c.dateKey.toLowerCase().includes(q)) ||
      c.sourceName.toLowerCase().includes(q) ||
      c.author.toLowerCase().includes(q) ||
      c.commentaryText.toLowerCase().includes(q)
    );
  }, [monthFilteredList, searchQuery]);

  const activeList = filteredCommentaries.length > 0 ? filteredCommentaries : monthFilteredList;
  const currentIndex = activeList.findIndex(c => c.id === selectedCommentary.id);

  const handleSelectMonth = (month: string) => {
    setSelectedMonth(month);
    const firstInMonth = ninetyTwoCommentaries.find(c => c.monthName === month);
    if (firstInMonth) {
      setSelectedCommentary(firstInMonth);
      if (firstInMonth.dateKey && onSelectDate) onSelectDate(firstInMonth.dateKey);
      if (isReadingAloud || activeCardKey || loadingCardKey) stopAllCommentaryAudio();
    }
  };

  const handleSelectPassage = (comm: BibleCommentary) => {
    setSelectedCommentary(comm);
    if (comm.dateKey && onSelectDate) {
      onSelectDate(comm.dateKey);
    }
    if (isReadingAloud || activeCardKey || loadingCardKey) {
      stopAllCommentaryAudio();
    }
  };

  const handlePrevPassage = () => {
    if (currentIndex > 0) {
      const prev = activeList[currentIndex - 1];
      setSelectedCommentary(prev);
      if (prev.dateKey && onSelectDate) onSelectDate(prev.dateKey);
      if (isReadingAloud || activeCardKey || loadingCardKey) stopAllCommentaryAudio();
    }
  };

  const handleNextPassage = () => {
    if (currentIndex >= 0 && currentIndex < activeList.length - 1) {
      const next = activeList[currentIndex + 1];
      setSelectedCommentary(next);
      if (next.dateKey && onSelectDate) onSelectDate(next.dateKey);
      if (isReadingAloud || activeCardKey || loadingCardKey) stopAllCommentaryAudio();
    }
  };

  const scrollPills = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -280 : 280;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4 pb-10">
      
      {/* Liturgical Day & Gospel Commentary Banner (Top Two Rectangles Patterned after Mass Readings) */}
      <div className="bg-white/55 backdrop-blur-xl backdrop-saturate-150 rounded-xl shadow-xs border border-white/70 ring-1 ring-inset ring-white/40 relative z-20">
        
        {/* RECTANGLE 1: Main Title Banner with Settings Toggle */}
        <div className={`sanctum-top-banner relative overflow-hidden px-5 pt-4 pb-4 sm:px-6 min-h-[196px] sm:h-[212px] bg-[#1C120C] text-stone-100 flex flex-col justify-between ${isTopSettingsOpen ? 'rounded-t-xl' : 'rounded-xl'}`}>
          {/* Right-Side Bible Study & Commentaries Photography (exact 40% of whole banner width) */}
          <div
            className="pointer-events-none select-none absolute inset-y-0 right-0 w-[40%] overflow-hidden opacity-100"
            aria-hidden="true"
          >
            <img
              src={bibleCommentaryBannerImg}
              alt=""
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[50%_45%] brightness-[1.03] contrast-[1.04]"
              style={{
                maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.82) 5%, black 12%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.82) 5%, black 12%)',
              }}
            />
          </div>
          {/* Subtle bottom warm dark feathering for control legibility without darkening the artwork */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C120C]/25 via-transparent to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-1.5 w-[60%] pr-3 sm:pr-5">
            {/* Main Banner Title */}
            <h2 className="font-serif text-[22px] sm:text-[26px] md:text-[28px] font-bold tracking-normal text-amber-100 leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              Bible Commentary
            </h2>
            {/* Gospel Reference Subtitle (smaller than main title) */}
            <p className="font-serif text-[17px] sm:text-[19px] md:text-[20px] font-semibold tracking-normal text-amber-200/95 leading-snug drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
              Commentary on {selectedCommentary.scriptureReference}
            </p>
            <p className="leading-snug text-[10.5px] sm:text-[11.5px] text-amber-200/85 font-cinzel uppercase tracking-wider drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)] pt-0.5">
              Catena Aurea • Cornelius à Lapide, S.J. • Magisterium
            </p>
          </div>

          {/* Lower Row: Settings Toggle Button */}
          <div className="relative z-10 flex items-center justify-start mt-auto pt-2 shrink-0 w-[60%] pr-3 sm:pr-5">
            <button
              onClick={() => setIsTopSettingsOpen(prev => !prev)}
              aria-expanded={isTopSettingsOpen}
              className={`h-8 flex items-center gap-1 px-2.5 rounded-md transition-all cursor-pointer shrink-0 border backdrop-blur-xs ${
                isTopSettingsOpen
                  ? 'bg-[#25170F] text-[#F7EBE1] border-[#D4A373] ring-2 ring-[#8B5A2B]/40'
                  : 'bg-[#1C120C]/90 hover:bg-[#25170F] text-[#D4A373] hover:text-[#F7EBE1] border-[#8B5A2B]/50 hover:border-[#D4A373]/70'
              }`}
              title={isTopSettingsOpen ? 'Hide Settings' : 'Show Settings'}
              aria-label={isTopSettingsOpen ? 'Hide Settings' : 'Show Settings'}
            >
              <Settings className="w-3.5 h-3.5 text-[#D4A373] shrink-0" />
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#D4A373] shrink-0 transition-transform duration-200 ${
                  isTopSettingsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {/* RECTANGLE 2: Settings Panel (Hidden by default) */}
        {isTopSettingsOpen && (
          <div className="px-5 py-3.5 sm:px-6 bg-white/55 backdrop-blur-md border-t border-white/60 flex flex-col justify-center gap-2 animate-fadeIn">
            
            {/* Line 1: Listen to Commentary, Voice, Text Size, Copy */}
            <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2.5 sm:gap-3 p-2.5 rounded-lg bg-stone-100/90 border border-stone-200 shadow-2xs text-xs text-stone-700">
              
              {/* 1. Listen to Commentary */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={handleToggleSpeak}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer shadow-xs ${
                    isReadingAloud
                      ? 'bg-[#6B4423] text-white animate-pulse'
                      : 'bg-[#5A381C] hover:bg-[#6B4423] text-amber-100 border border-[#8B5A2B]/70'
                  }`}
                  title={`Listen to Commentary in ${getVoiceShortName(activeVoiceKey)}`}
                  aria-label="Listen to Commentary"
                >
                  {isReadingAloud ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-amber-300" />}
                  <span>{isReadingAloud ? 'Stop Audio' : 'Listen to Commentary'}</span>
                </button>

                {isReadingAloud && (
                  <button
                    onClick={handleTogglePause}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold bg-stone-200 hover:bg-stone-300 text-stone-800 transition-colors cursor-pointer"
                    title={isPaused ? 'Resume Audio' : 'Pause Audio'}
                  >
                    {isPaused ? <Play className="w-3.5 h-3.5 text-amber-800" /> : <Pause className="w-3.5 h-3.5 text-amber-800" />}
                    <span>{isPaused ? 'Resume' : 'Pause'}</span>
                  </button>
                )}
              </div>

              {/* 2. Voice Selector (All Curated Voices, Jenny Default) */}
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-xs font-medium text-stone-600">Voice:</span>
                <select
                  value={CURATED_SANCTUM_VOICES.some(v => v.id === activeVoiceKey) ? activeVoiceKey : 'persona-jenny'}
                  onChange={(e) => handleVoiceSelect(e.target.value)}
                  aria-label="Select commentary narrator voice"
                  className="px-2.5 py-1 rounded-md text-xs font-serif font-semibold bg-stone-200/90 hover:bg-stone-200 border border-stone-300 text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-700 cursor-pointer"
                >
                  {CURATED_SANCTUM_VOICES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.id === 'persona-jenny' ? 'Jenny (Default)' : v.shortName}
                    </option>
                  ))}
                </select>
              </div>

              {/* 3. Text Size */}
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-medium text-stone-600 text-xs">Text Size:</span>
                <div className="flex items-center gap-1 bg-stone-200/90 p-0.5 rounded-md border border-stone-300 shadow-2xs">
                  <button
                    onClick={decreaseFontSize}
                    disabled={fontSize === 'normal'}
                    className="w-6 h-6 flex items-center justify-center rounded-sm text-xs font-bold text-stone-700 hover:text-stone-950 hover:bg-white/80 disabled:opacity-35 disabled:hover:bg-transparent cursor-pointer transition-all"
                    title="Decrease font size"
                    aria-label="Decrease font size"
                  >
                    A-
                  </button>
                  <button
                    onClick={() => handleSetFontSize('normal')}
                    className={`px-2 py-1 text-xs rounded-sm font-semibold transition-all cursor-pointer ${
                      fontSize === 'normal' 
                        ? 'bg-[#6B4423] text-white shadow-xs font-bold ring-1 ring-[#8B5A2B]' 
                        : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
                    }`}
                    title="Default text size (100%)"
                  >
                    A
                  </button>
                  <button
                    onClick={() => handleSetFontSize('large')}
                    className={`px-2 py-1 text-xs rounded-sm font-semibold transition-all cursor-pointer ${
                      fontSize === 'large' 
                        ? 'bg-[#6B4423] text-white shadow-xs font-bold ring-1 ring-[#8B5A2B]' 
                        : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
                    }`}
                    title="Large text size (125%)"
                  >
                    A+
                  </button>
                  <button
                    onClick={() => handleSetFontSize('xlarge')}
                    className={`px-2 py-1 text-xs rounded-sm font-semibold transition-all cursor-pointer ${
                      fontSize === 'xlarge' 
                        ? 'bg-[#6B4423] text-white shadow-xs font-bold ring-1 ring-[#8B5A2B]' 
                        : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
                    }`}
                    title="Extra large text size (155%)"
                  >
                    A++
                  </button>
                  <button
                    onClick={increaseFontSize}
                    disabled={fontSize === 'xlarge'}
                    className="w-6 h-6 flex items-center justify-center rounded-sm text-xs font-bold text-amber-800 hover:text-amber-950 hover:bg-white/80 disabled:opacity-35 disabled:hover:bg-transparent cursor-pointer transition-all"
                    title="Increase font size"
                    aria-label="Increase font size"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* 4. Copy */}
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stone-200/80 hover:bg-stone-300 border border-stone-300 text-stone-800 font-medium text-xs transition-colors cursor-pointer shrink-0"
                title="Copy commentary to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-stone-600" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {isReadingAloud && activeSpeakingSection && (
              <div className="text-xs font-serif italic text-amber-950 font-medium px-1">
                Section {speakingSectionIndex + 1}/{parsedSections.length}: {activeSpeakingSection.saintName}
              </div>
            )}
          </div>
        )}

        {/* RECTANGLE 3: Daily Commentary Passages (Hidden by default like Rectangle 2) */}
        {isTopSettingsOpen && (
          <div className="px-5 py-4 sm:px-6 min-h-[164px] bg-white/45 backdrop-blur-md border-t border-white/60 flex flex-col justify-between gap-3 rounded-b-xl animate-fadeIn">
            
            {/* Line 1: Daily Commentary Passages */}
            <div className="flex items-center">
              <span className="font-cinzel text-xs font-bold uppercase tracking-wider text-stone-800">
                Daily Commentary Passages
              </span>
            </div>

            {/* Line 2: Passage Picker (Scrollable Passage Pills Row with Scroll Arrows) */}
            <div className="relative flex items-center gap-1.5">
              <button
                onClick={() => scrollPills('left')}
                className="p-1.5 rounded-xl bg-white/90 hover:bg-white text-stone-800 hover:text-amber-950 border border-stone-200 shadow-2xs shrink-0 cursor-pointer transition-colors"
                title="Scroll left"
                aria-label="Scroll passage list left"
              >
                <ChevronLeft className="w-4 h-4 text-amber-800" />
              </button>

              <div
                ref={scrollRef}
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 scroll-smooth flex-1 min-w-0"
              >
                {activeList.map(comm => {
                  const isSelected = comm.id === selectedCommentary.id;
                  return (
                    <button
                      key={comm.id}
                      ref={el => { pillRefs.current[comm.id] = el; }}
                      onClick={() => handleSelectPassage(comm)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-amber-900 text-amber-50 shadow-md font-extrabold ring-2 ring-amber-400 border border-amber-300 scale-102'
                          : 'bg-[#7A502C] text-amber-50 hover:bg-[#8C5E35] border border-[#5C3A1E] shadow-2xs font-semibold'
                      }`}
                    >
                      {comm.dateLabel && (
                        <span className={`text-[10px] font-semibold uppercase ${isSelected ? 'text-amber-200' : 'text-amber-200/90 font-cinzel'}`}>
                          {comm.dateLabel}:
                        </span>
                      )}
                      <span>{comm.scriptureReference}</span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => scrollPills('right')}
                className="p-1.5 rounded-xl bg-amber-900 hover:bg-amber-800 text-amber-100 border border-amber-700 shadow-2xs shrink-0 cursor-pointer transition-colors"
                title="Scroll right"
                aria-label="Scroll passage list right"
              >
                <ChevronRight className="w-4 h-4 text-amber-200" />
              </button>
            </div>

            {/* Line 3: Commentaries by Month (November, December, January, February, March, April, May) */}
            <div>
              <div className="flex flex-wrap items-center gap-1.5 bg-[#4A2D15] p-1.5 rounded-lg border border-[#38210E] shadow-2xs">
                {[
                  { name: 'November', count: 30 },
                  { name: 'December', count: 31 },
                  { name: 'January', count: 31 },
                  { name: 'February', count: 28 },
                  { name: 'March', count: 31 },
                  { name: 'April', count: 30 },
                  { name: 'May', count: 31 }
                ].map(({ name, count }) => (
                  <button
                    key={name}
                    onClick={() => handleSelectMonth(name)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                      selectedMonth === name
                        ? 'bg-amber-900 text-amber-50 shadow-md font-bold ring-2 ring-amber-400 border border-amber-300'
                        : 'bg-[#7D522B] text-amber-50 hover:bg-[#8F5F34] border border-[#5C381A] shadow-2xs font-semibold'
                    }`}
                  >
                    {name} ({count})
                  </button>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>

      <div className="p-3 sm:p-6 md:p-8 rounded-xl bg-white/45 backdrop-blur-xl backdrop-saturate-150 border border-white/60 ring-1 ring-inset ring-white/40 shadow-[0_8px_32px_0_rgba(120,90,50,0.12)] space-y-4">
      {/* Main Commentary Display Card */}
      <article className="bg-white rounded-xl p-5 sm:p-7 shadow-sm border border-stone-200/90 space-y-4">
        {/* The Scripture Text */}
        <div className="relative p-3.5 rounded-xl bg-[#FAF8F5] shadow-2xs overflow-hidden">
          <div className="pointer-events-none absolute inset-0 m-0" style={{ margin: 0 }}>
            <svg className="pointer-events-none absolute top-0 left-0 w-6 h-6 text-amber-800 m-0" style={{ margin: 0 }} viewBox="0 0 24 24" fill="none">
              <path d="M 20,1 H 12 A 11,11 0 0,0 1,12 V 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </svg>
            <svg className="pointer-events-none absolute top-0 right-0 w-6 h-6 text-amber-800 m-0" style={{ margin: 0 }} viewBox="0 0 24 24" fill="none">
              <path d="M 4,1 H 12 A 11,11 0 0,1 23,12 V 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </svg>
            <svg className="pointer-events-none absolute bottom-0 left-0 w-6 h-6 text-amber-800 m-0" style={{ margin: 0 }} viewBox="0 0 24 24" fill="none">
              <path d="M 20,23 H 12 A 11,11 0 0,1 1,12 V 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </svg>
            <svg className="pointer-events-none absolute bottom-0 right-0 w-6 h-6 text-amber-800 m-0" style={{ margin: 0 }} viewBox="0 0 24 24" fill="none">
              <path d="M 4,23 H 12 A 11,11 0 0,0 23,12 V 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </svg>
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 font-cinzel block">
              Holy Gospel ({selectedCommentary.scriptureReference})
            </span>
            <p 
              className="font-serif-sacred text-stone-900 italic transition-all duration-200"
              style={scriptureStyle}
            >
              {toCurvedQuotes(selectedCommentary.scriptureText)}
            </p>
          </div>
        </div>

        {/* Patristic Commentary Sections (Catena Aurea, Cornelius à Lapide, Magisterium) */}
        <div className="pt-2">
          <StructuredCommentaryDisplay 
            commentaryText={selectedCommentary.commentaryText} 
            fontSizeStyle={commentaryStyle}
            hideHomily={true}
            onSpeakSection={handleSpeakCommentaryCard}
            activeSpeakingKey={activeCardKey}
            loadingSpeakingKey={loadingCardKey}
            activeSpeakingAuthor={activeSpeakingSection?.saintName || null}
          />
        </div>

        {/* Practical Spiritual Application */}
        <div className="rounded-xl p-3.5 bg-amber-50/80 border border-amber-200/80 space-y-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-amber-950 font-cinzel font-bold text-[11px] uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5 text-amber-800" />
              <span>Spiritual Fruit and Practical Living</span>
            </div>
          </div>
          <p 
            className="font-serif-sacred text-stone-800 italic transition-all duration-200"
            style={applicationStyle}
          >
            &ldquo;{toCurvedQuotes(selectedCommentary.practicalApplication)}&rdquo;
          </p>
        </div>

        {/* Bottom Passage Navigation Arrows */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-stone-200 text-xs">
          <button
            onClick={handlePrevPassage}
            disabled={currentIndex <= 0}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-amber-100/70 border border-stone-300 text-stone-800 hover:text-amber-950 font-semibold disabled:opacity-40 disabled:hover:bg-stone-100 cursor-pointer transition-all shadow-2xs min-w-0 max-w-[48%] sm:max-w-[38%]"
            title="Go to previous passage commentary"
            aria-label="Previous passage commentary"
          >
            <ChevronLeft className="w-4 h-4 text-amber-800 shrink-0" />
            <span className="truncate">
              {currentIndex > 0
                ? `${activeList[currentIndex - 1].dateLabel ? `${activeList[currentIndex - 1].dateLabel}: ` : ''}${activeList[currentIndex - 1].scriptureReference}`
                : 'Previous Passage'}
            </span>
          </button>

          <span className="font-cinzel text-stone-600 font-bold text-[11px] uppercase tracking-wider hidden sm:inline shrink-0">
            Passage {currentIndex >= 0 ? currentIndex + 1 : 1} of {activeList.length}
          </span>

          <button
            onClick={handleNextPassage}
            disabled={currentIndex < 0 || currentIndex >= activeList.length - 1}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-amber-100/70 border border-stone-300 text-stone-800 hover:text-amber-950 font-semibold disabled:opacity-40 disabled:hover:bg-stone-100 cursor-pointer transition-all shadow-2xs min-w-0 max-w-[48%] sm:max-w-[38%] ml-auto sm:ml-0"
            title="Go to next passage commentary"
            aria-label="Next passage commentary"
          >
            <span className="truncate">
              {currentIndex >= 0 && currentIndex < activeList.length - 1
                ? `${activeList[currentIndex + 1].dateLabel ? `${activeList[currentIndex + 1].dateLabel}: ` : ''}${activeList[currentIndex + 1].scriptureReference}`
                : 'Next Passage'}
            </span>
            <ChevronRight className="w-4 h-4 text-amber-800 shrink-0" />
          </button>
        </div>

      </article>

      </div>
    </div>
  );
};

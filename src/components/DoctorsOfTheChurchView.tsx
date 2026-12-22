import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  ChevronDown,
  ChevronUp,
  Volume2,
  VolumeX,
  Copy,
  Check,
  BookOpen,
  ScrollText,
  Sparkles,
  Calendar,
  MapPin,
  Landmark,
  Award,
  ArrowUpDown,
  X,
} from 'lucide-react';
import { PapalMitreIcon } from './SanctumIcons';
import {
  DOCTORS_OF_THE_CHURCH,
  DOCTOR_CANONICAL_CRITERIA,
  DOCTOR_HISTORY_MILESTONES,
  PAPAL_SELECTION_GROUPS,
  DoctorOfTheChurch,
  DoctorEra,
} from '../data/doctorsOfTheChurch';
import { SacredReader } from '../utils/speech';

type WorkspaceMode = 'directory' | 'by-pope' | 'criteria';
type FilterOption =
  | 'all'
  | 'Patristic (2nd–8th c.)'
  | 'Medieval & Scholastic (10th–14th c.)'
  | 'Reformation & Baroque (16th–18th c.)'
  | 'Modern (19th–20th c.)'
  | 'East'
  | 'West'
  | 'women'
  | 'popes';
type SortMode = 'proclamation' | 'lifespan' | 'alphabetical';

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export const DoctorsOfTheChurchView: React.FC = () => {
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>('directory');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [sortMode, setSortMode] = useState<SortMode>('proclamation');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'gregory-the-great': true,
    'thomas-aquinas': true,
    'john-henry-newman': true,
  });
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      SacredReader.stop();
    };
  }, []);

  const doctorById = useMemo(() => {
    const map = new Map<string, DoctorOfTheChurch>();
    DOCTORS_OF_THE_CHURCH.forEach((doc) => map.set(doc.id, doc));
    return map;
  }, []);

  const counts = useMemo(() => {
    const eraCounts: Record<DoctorEra, number> = {
      'Patristic (2nd–8th c.)': 0,
      'Medieval & Scholastic (10th–14th c.)': 0,
      'Reformation & Baroque (16th–18th c.)': 0,
      'Modern (19th–20th c.)': 0,
    };
    let east = 0;
    let west = 0;
    let women = 0;
    let popes = 0;
    DOCTORS_OF_THE_CHURCH.forEach((d) => {
      eraCounts[d.era] += 1;
      if (d.tradition === 'East') east += 1;
      else west += 1;
      if (d.isWoman) women += 1;
      if (d.isPope) popes += 1;
    });
    return { eraCounts, east, west, women, popes };
  }, []);

  const filteredDoctors = useMemo(() => {
    const q = normalizeSearch(searchQuery.trim());
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    const matched = DOCTORS_OF_THE_CHURCH.filter((doc) => {
      if (activeFilter === 'East' && doc.tradition !== 'East') return false;
      if (activeFilter === 'West' && doc.tradition !== 'West') return false;
      if (activeFilter === 'women' && !doc.isWoman) return false;
      if (activeFilter === 'popes' && !doc.isPope) return false;
      if (
        activeFilter !== 'all' &&
        activeFilter !== 'East' &&
        activeFilter !== 'West' &&
        activeFilter !== 'women' &&
        activeFilter !== 'popes' &&
        doc.era !== activeFilter
      ) {
        return false;
      }

      if (tokens.length === 0) return true;
      const haystack = normalizeSearch(
        [
          doc.name,
          doc.honorificTitle,
          doc.ecclesialState,
          doc.proclaimingPope,
          String(doc.proclaimedYear),
          doc.proclaimedDate,
          doc.papalDocument,
          doc.feastDay,
          doc.origin,
          doc.era,
          doc.tradition,
          doc.whyChosen,
          ...doc.biography,
          ...doc.contributions,
          ...doc.majorWorks,
          ...doc.patronage,
          doc.notableQuote.text,
        ].join(' ')
      );
      return tokens.every((t) => haystack.includes(t));
    });

    const sorted = [...matched];
    if (sortMode === 'proclamation') {
      sorted.sort((a, b) => a.orderNumber - b.orderNumber);
    } else if (sortMode === 'lifespan') {
      sorted.sort((a, b) => a.birthYearSort - b.birthYearSort);
    } else {
      sorted.sort((a, b) =>
        a.name.replace(/^(Pope\s+)?St\.\s+/i, '').localeCompare(
          b.name.replace(/^(Pope\s+)?St\.\s+/i, '')
        )
      );
    }
    return sorted;
  }, [searchQuery, activeFilter, sortMode]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandVisible = () => {
    const next: Record<string, boolean> = { ...expandedIds };
    filteredDoctors.forEach((d) => {
      next[d.id] = true;
    });
    setExpandedIds(next);
  };

  const collapseVisible = () => {
    const next: Record<string, boolean> = { ...expandedIds };
    filteredDoctors.forEach((d) => {
      next[d.id] = false;
    });
    setExpandedIds(next);
  };

  const jumpToDoctor = (doctorId: string) => {
    setWorkspaceMode('directory');
    setActiveFilter('all');
    setSearchQuery('');
    setExpandedIds((prev) => ({ ...prev, [doctorId]: true }));
    window.setTimeout(() => {
      const el = document.getElementById(`doctor-card-${doctorId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  };

  const handleReadAloud = (doc: DoctorOfTheChurch) => {
    if (speakingId === doc.id) {
      SacredReader.stop();
      setSpeakingId(null);
      return;
    }
    SacredReader.stop();
    const narration = [
      `${doc.name}. Title: ${doc.honorificTitle}.`,
      `Proclaimed Doctor of the Church in ${doc.proclaimedYear} by ${doc.proclaimingPope}.`,
      ...doc.biography,
      `Why chosen as a Doctor of the Church: ${doc.whyChosen}`,
      'Key contributions to the Catholic Church:',
      ...doc.contributions,
      `Notable quotation: ${doc.notableQuote.text}`,
    ].join(' ');

    setSpeakingId(doc.id);
    SacredReader.speak(narration, () =>
      setSpeakingId((curr) => (curr === doc.id ? null : curr))
    );
  };

  const handleCopySummary = async (doc: DoctorOfTheChurch) => {
    const text = [
      `${doc.name} — Doctor of the Church (#${doc.orderNumber} of 38)`,
      `Title: ${doc.honorificTitle}`,
      `State in Life: ${doc.ecclesialState} | Tradition: ${doc.tradition} | Lifespan: ${doc.lifespan} | Feast Day: ${doc.feastDay}`,
      `Proclaiming Pope: ${doc.proclaimingPope} (${doc.proclaimedDate})`,
      `Papal Act: ${doc.papalDocument}`,
      '',
      'BIOGRAPHY:',
      ...doc.biography,
      '',
      'WHY CHOSEN AS DOCTOR OF THE CHURCH:',
      doc.whyChosen,
      '',
      'CONTRIBUTIONS TO THE CATHOLIC CHURCH:',
      ...doc.contributions.map((c, idx) => `${idx + 1}. ${c}`),
      '',
      `MAJOR WORKS: ${doc.majorWorks.join('; ')}`,
      `PATRONAGE: ${doc.patronage.join(', ')}`,
      '',
      `QUOTE: "${doc.notableQuote.text}" — ${doc.notableQuote.source}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(doc.id);
      window.setTimeout(() => setCopiedId((curr) => (curr === doc.id ? null : curr)), 2200);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const filterOptions: { id: FilterOption; label: string }[] = [
    { id: 'all', label: `All (${DOCTORS_OF_THE_CHURCH.length})` },
    { id: 'Patristic (2nd–8th c.)', label: `Patristic (${counts.eraCounts['Patristic (2nd–8th c.)']})` },
    {
      id: 'Medieval & Scholastic (10th–14th c.)',
      label: `Medieval (${counts.eraCounts['Medieval & Scholastic (10th–14th c.)']})`,
    },
    {
      id: 'Reformation & Baroque (16th–18th c.)',
      label: `Reformation & Baroque (${counts.eraCounts['Reformation & Baroque (16th–18th c.)']})`,
    },
    { id: 'Modern (19th–20th c.)', label: `Modern (${counts.eraCounts['Modern (19th–20th c.)']})` },
    { id: 'East', label: `Eastern (${counts.east})` },
    { id: 'West', label: `Western (${counts.west})` },
    { id: 'women', label: `Women Doctors (${counts.women})` },
    { id: 'popes', label: `Popes (${counts.popes})` },
  ];

  return (
    <div className="space-y-5 pb-12 animate-fadeIn">
      {/* =====================================================================
          1. ARCHIVAL EDITORIAL HEADER — DOCTORES ECCLESIAE UNIVERSALIS
         ===================================================================== */}
      <header className="sanctum-top-banner relative isolate overflow-hidden rounded-xl border border-[#3B3028] bg-gradient-to-r from-[#1C1511] via-[#19120E] to-[#130E0A] px-5 sm:px-6 pt-4 pb-4 min-h-[204px] sm:h-[228px] shadow-[0_14px_38px_rgba(18,12,8,0.28)] flex flex-col justify-between gap-2">
        {/* Right-Side Full Uncropped Doctors of the Church Painting (all 6 Doctors fully visible: St. Jerome through St. Hildegard, full head & halo of St. John Henry Newman) */}
        <div
          className="pointer-events-none select-none absolute inset-y-0 right-0 flex items-center justify-end z-0 opacity-100"
          aria-hidden="true"
        >
          <img
            src="/assets/aistudio/DOCTORS_OF_THE_CHURCH_626e581b.jpg"
            alt="Doctors of the Church gathered with their sacred works: St. Jerome, St. Thomas Aquinas, St. Teresa of Ávila, St. Anthony of Padua, St. John Henry Newman, and St. Hildegard of Bingen"
            decoding="async"
            className="h-full w-auto max-w-none object-contain object-right brightness-[1.04] contrast-[1.03]"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.88) 4%, black 9%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.88) 4%, black 9%)',
            }}
          />
        </div>

        {/* Left-only subtle espresso gradient so text stays crisp on narrow screens without veiling St. Jerome */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1C1511] via-[#1C1511]/95 via-48% sm:via-54% to-transparent to-64% sm:to-62% z-0"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[54%] sm:max-w-[56%] pr-2 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10.5px] sm:text-[11px] font-cinzel font-semibold tracking-[0.16em] uppercase text-amber-300/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
          <span>Doctores Ecclesiae</span>
          <span aria-hidden="true" className="text-amber-300/50">·</span>
          <span className="tabular-nums text-stone-200/90">38 Universal Teachers · 1298–2025</span>
        </div>

        <div className="relative z-10 max-w-[54%] sm:max-w-[56%] pr-2 space-y-1.5">
          <h1 className="font-cinzel text-2xl sm:text-[28px] lg:text-[31px] font-bold tracking-[0.04em] text-[#FFF8E7] leading-[1.12] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            Doctors of the Church
          </h1>
          <p className="font-serif text-xs sm:text-[13.5px] text-stone-200/95 leading-snug max-w-lg drop-shadow-[0_1px_5px_rgba(0,0,0,0.9)]">
            Titles, biographies, papal decrees, and enduring contributions of all 38 Saints declared universal teachers of the Catholic Faith—through St. John Henry Newman (2025).
          </p>
        </div>

        <div className="relative z-10 max-w-[54%] sm:max-w-[56%] flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-amber-200/90 font-serif">
          <span className="inline-flex items-center gap-1">
            <PapalMitreIcon className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>20 Proclaiming Popes</span>
          </span>
          <span className="text-amber-300/40" aria-hidden="true">·</span>
          <span>{counts.west} Western &amp; {counts.east} Eastern</span>
          <span className="text-amber-300/40" aria-hidden="true">·</span>
          <span>4 Women Doctors</span>
        </div>
      </header>

      {/* =====================================================================
          2. WORKSPACE MODE SWITCHER
         ===================================================================== */}
      <div className="bg-white/95 border border-stone-200/90 rounded-xl p-2 shadow-sm flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Doctors of the Church views">
          {[
            { id: 'directory' as WorkspaceMode, label: 'All 38 Doctors', icon: BookOpen },
            { id: 'by-pope' as WorkspaceMode, label: 'By Proclaiming Pope', icon: PapalMitreIcon },
            { id: 'criteria' as WorkspaceMode, label: 'Criteria & Master Table', icon: ScrollText },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = workspaceMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setWorkspaceMode(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-serif font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#2C1E16] text-[#FFF8E7] shadow-sm'
                    : 'text-stone-700 hover:bg-stone-100 hover:text-stone-950'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-amber-300' : 'text-amber-800'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="px-2 text-[11px] font-serif text-stone-500 hidden sm:block">
          Latest: <span className="font-semibold text-stone-800">St. John Henry Newman</span> (Pope Leo XIV, Nov 1, 2025)
        </div>
      </div>

      {/* =====================================================================
          3A. DIRECTORY VIEW — ALL 38 DOCTORS OF THE CHURCH
         ===================================================================== */}
      {workspaceMode === 'directory' && (
        <div className="space-y-4">
          {/* Search, Filter & Sort Controls */}
          <div className="bg-white/95 border border-stone-200/90 rounded-xl p-4 shadow-sm space-y-3">
            <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by Saint, honorific title, Pope, contribution, work, or patronage..."
                  aria-label="Search Doctors of the Church"
                  className="w-full pl-9 pr-8 py-2 rounded-lg border border-stone-300 bg-stone-50/70 focus:bg-white focus:border-amber-700 focus:outline-none text-sm text-stone-900 placeholder:text-stone-500 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-stone-400 hover:text-stone-800 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <label className="inline-flex items-center gap-1.5 text-xs text-stone-600 font-medium">
                  <ArrowUpDown className="w-3.5 h-3.5 text-amber-800" />
                  <span className="sr-only">Sort order</span>
                  <select
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as SortMode)}
                    className="rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs font-medium text-stone-800 focus:border-amber-700 focus:outline-none cursor-pointer"
                  >
                    <option value="proclamation">Proclamation Order (1–38)</option>
                    <option value="lifespan">Historical Era (Earliest)</option>
                    <option value="alphabetical">Alphabetical (A–Z)</option>
                  </select>
                </label>
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-1.5">
              {filterOptions.map((opt) => {
                const isSelected = activeFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setActiveFilter(opt.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#2C1E16] text-amber-100 border-[#2C1E16]'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-amber-700/50 hover:text-stone-950'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Result Counter & Expand/Collapse */}
            <div className="pt-1 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
              <span>
                Showing <strong className="text-stone-900">{filteredDoctors.length}</strong> of{' '}
                {DOCTORS_OF_THE_CHURCH.length} Doctors of the Church
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={expandVisible}
                  className="text-xs font-medium text-amber-900 hover:text-amber-700 underline underline-offset-2 cursor-pointer"
                >
                  Expand All
                </button>
                <span className="text-stone-300">|</span>
                <button
                  type="button"
                  onClick={collapseVisible}
                  className="text-xs font-medium text-stone-600 hover:text-stone-900 underline underline-offset-2 cursor-pointer"
                >
                  Collapse All
                </button>
              </div>
            </div>
          </div>

          {/* Doctor Cards */}
          {filteredDoctors.length === 0 ? (
            <div className="bg-white/95 border border-stone-200 rounded-xl p-8 text-center space-y-2">
              <p className="font-serif text-base text-stone-800">
                No Doctor of the Church matched your search filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                className="px-3.5 py-1.5 rounded-lg bg-[#2C1E16] text-amber-100 text-xs font-medium hover:bg-[#3E2A1F] transition-colors cursor-pointer"
              >
                Show All 38 Doctors
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredDoctors.map((doc) => {
                const isExpanded = Boolean(expandedIds[doc.id]);
                const isSpeaking = speakingId === doc.id;
                const isCopied = copiedId === doc.id;

                return (
                  <article
                    key={doc.id}
                    id={`doctor-card-${doc.id}`}
                    className="bg-white/95 border border-stone-200/95 rounded-xl shadow-sm overflow-hidden transition-shadow hover:shadow-md scroll-mt-6"
                  >
                    {/* Card Summary Header */}
                    <button
                      type="button"
                      onClick={() => toggleExpand(doc.id)}
                      aria-expanded={isExpanded}
                      className="w-full text-left px-4 sm:px-5 py-4 flex items-start justify-between gap-3 hover:bg-amber-50/40 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-lg bg-[#2C1E16] text-amber-200 font-cinzel text-xs font-bold flex flex-col items-center justify-center shrink-0 border border-amber-500/30 shadow-sm">
                          <span className="text-[9px] uppercase tracking-wider text-amber-300/75 leading-none">
                            No.
                          </span>
                          <span className="text-sm leading-tight tabular-nums">
                            {String(doc.orderNumber).padStart(2, '0')}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                            <h2 className="font-cinzel text-base sm:text-lg font-bold text-stone-900 leading-snug">
                              {doc.name}
                            </h2>
                            <span className="text-xs font-medium text-stone-500 tabular-nums">
                              ({doc.lifespan})
                            </span>
                          </div>

                          <p className="font-serif italic text-[15.5px] text-[#7A3E1D] leading-snug">
                            {doc.honorificTitle}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-[11.5px] text-stone-600">
                            <span className="inline-flex items-center gap-1 font-medium text-stone-800">
                              <PapalMitreIcon className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                              <span>
                                {doc.proclaimingPope} ({doc.proclaimedYear})
                              </span>
                            </span>
                            <span className="text-stone-300" aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                              <span>Feast: {doc.feastDay}</span>
                            </span>
                            <span className="text-stone-300" aria-hidden="true">·</span>
                            <span>
                              {doc.tradition} Church · {doc.ecclesialState}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="p-1.5 rounded-lg bg-stone-100 text-stone-600 shrink-0 mt-0.5">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </button>

                    {/* Expanded Scholarly Dossier */}
                    {isExpanded && (
                      <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-stone-100 space-y-4">
                        {/* Quick Metadata Strip + Actions */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-600">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                              <span>{doc.origin}</span>
                            </span>
                            <span className="text-stone-300" aria-hidden="true">·</span>
                            <span>{doc.era}</span>
                            {doc.isWoman && (
                              <>
                                <span className="text-stone-300" aria-hidden="true">·</span>
                                <span className="font-semibold text-[#7A3E1D]">Woman Doctor of the Church</span>
                              </>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleReadAloud(doc)}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                                isSpeaking
                                  ? 'bg-[#2C1E16] text-amber-200 border-[#2C1E16]'
                                  : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                              }`}
                            >
                              {isSpeaking ? (
                                <>
                                  <VolumeX className="w-3.5 h-3.5" />
                                  <span>Stop Audio</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="w-3.5 h-3.5" />
                                  <span>Listen</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleCopySummary(doc)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-stone-50 text-stone-700 border border-stone-200 hover:bg-stone-100 transition-colors cursor-pointer"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy Study Sheet</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Biography */}
                        <section className="space-y-2.5">
                          <h3 className="font-cinzel text-xs font-bold tracking-[0.14em] uppercase text-stone-500">
                            Biography
                          </h3>
                          <div className="space-y-3 font-serif text-[17px] sm:text-[18px] leading-[1.75] text-stone-800">
                            {doc.biography.map((paragraph, idx) => (
                              <p key={idx}>{paragraph}</p>
                            ))}
                          </div>
                        </section>

                        {/* Two-Column Highlight: Why Chosen + Proclaiming Pope */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <section className="rounded-xl bg-[#FAF6EE] border border-amber-900/15 p-4 sm:p-5 space-y-2">
                            <div className="flex items-center gap-1.5 text-xs font-cinzel font-bold tracking-[0.11em] uppercase text-[#7A3E1D]">
                              <Award className="w-4 h-4 shrink-0" />
                              <span>Why Chosen as Doctor of the Church</span>
                            </div>
                            <p className="font-serif text-[16px] leading-[1.7] text-stone-800">
                              {doc.whyChosen}
                            </p>
                          </section>

                          <section className="rounded-xl bg-stone-50 border border-stone-200/90 p-4 sm:p-5 space-y-2">
                            <div className="flex items-center gap-1.5 text-xs font-cinzel font-bold tracking-[0.11em] uppercase text-stone-700">
                              <Landmark className="w-4 h-4 text-amber-800 shrink-0" />
                              <span>Pope Instrumental in Selection</span>
                            </div>
                            <p className="font-cinzel text-base font-bold text-stone-900">
                              {doc.proclaimingPope}
                            </p>
                            <p className="text-[13.5px] font-medium text-amber-900">
                              Proclaimed: {doc.proclaimedDate}
                            </p>
                            <p className="font-serif text-[15.5px] leading-[1.65] text-stone-700 pt-0.5">
                              {doc.papalDocument}
                            </p>
                          </section>
                        </div>

                        {/* Landmark Contributions to the Catholic Church */}
                        <section className="space-y-2.5">
                          <h3 className="font-cinzel text-xs font-bold tracking-[0.14em] uppercase text-stone-500">
                            Contributions to the Catholic Church
                          </h3>
                          <ol className="space-y-2.5">
                            {doc.contributions.map((contribution, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 font-serif text-[16.5px] leading-[1.7] text-stone-800"
                              >
                                <span className="w-6 h-6 rounded-full bg-amber-900/10 text-[#7A3E1D] font-cinzel text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                  {idx + 1}
                                </span>
                                <span>{contribution}</span>
                              </li>
                            ))}
                          </ol>
                        </section>

                        {/* Major Works & Patronage */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                          <section className="rounded-lg bg-stone-50/80 border border-stone-200/80 p-4 space-y-2">
                            <h4 className="font-cinzel text-[11.5px] font-bold tracking-[0.12em] uppercase text-stone-600">
                              Major Masterworks
                            </h4>
                            <ul className="space-y-1.5 font-serif text-[15.5px] leading-relaxed text-stone-800">
                              {doc.majorWorks.map((work, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="text-amber-800 font-bold" aria-hidden="true">•</span>
                                  <span className="italic">{work}</span>
                                </li>
                              ))}
                            </ul>
                          </section>

                          <section className="rounded-lg bg-stone-50/80 border border-stone-200/80 p-4 space-y-2">
                            <h4 className="font-cinzel text-[11.5px] font-bold tracking-[0.12em] uppercase text-stone-600">
                              Patronage &amp; Ecclesial Legacy
                            </h4>
                            <p className="font-serif text-[15.5px] text-stone-800 leading-relaxed">
                              {doc.patronage.join(' · ')}
                            </p>
                          </section>
                        </div>

                        {/* Signature Quotation */}
                        <blockquote className="rounded-xl bg-[#241913] text-[#FAF5EB] px-5 sm:px-6 py-4 sm:py-5 border border-amber-500/25 space-y-2">
                          <p className="font-serif italic text-[18px] sm:text-[20px] leading-relaxed text-[#FFF9EE]">
                            &ldquo;{doc.notableQuote.text}&rdquo;
                          </p>
                          <footer className="text-sm text-amber-200/85 font-serif">
                            — {doc.name}, <span className="italic">{doc.notableQuote.source}</span>
                          </footer>
                        </blockquote>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          3B. BY PROCLAIMING POPE VIEW
         ===================================================================== */}
      {workspaceMode === 'by-pope' && (
        <div className="space-y-3.5">
          <div className="bg-white/95 border border-stone-200/90 rounded-xl p-4 sm:p-5 shadow-sm">
            <h2 className="font-cinzel text-lg font-bold text-stone-900">
              The 20 Supreme Pontiffs Instrumental in Proclaiming the 38 Doctors
            </h2>
            <p className="font-serif text-[16px] text-stone-700 mt-1.5 leading-[1.7]">
              Every proclamation of a Doctor of the Universal Church reflects a Pope responding to the theological, pastoral, and spiritual needs of his era. Select any Doctor below to read their full biography and contributions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {PAPAL_SELECTION_GROUPS.map((group) => (
              <section
                key={group.pope}
                className="bg-white/95 border border-stone-200/90 rounded-xl p-4 sm:p-5 shadow-sm flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-cinzel text-base font-bold text-stone-900 flex items-center gap-2">
                      <PapalMitreIcon className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>{group.pope}</span>
                    </h3>
                    <span className="text-xs font-medium text-stone-500 tabular-nums shrink-0">
                      {group.reign}
                    </span>
                  </div>
                  <p className="font-serif text-[15.5px] text-stone-700 leading-[1.68]">
                    {group.historicalContext}
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-100 space-y-1.5">
                  <span className="block text-[10.5px] font-cinzel font-bold tracking-[0.12em] uppercase text-stone-500">
                    Proclaimed ({group.doctorIds.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.doctorIds.map((id) => {
                      const doc = doctorById.get(id);
                      if (!doc) return null;
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => jumpToDoctor(doc.id)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FAF6EE] hover:bg-[#2C1E16] text-stone-900 hover:text-amber-100 border border-amber-900/20 text-[13.5px] font-serif font-medium transition-colors cursor-pointer"
                        >
                          <span>{doc.name}</span>
                          <span className="text-xs opacity-70 tabular-nums">
                            ({doc.proclaimedYear})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* =====================================================================
          3C. CRITERIA, HISTORY & MASTER REFERENCE TABLE VIEW
         ===================================================================== */}
      {workspaceMode === 'criteria' && (
        <div className="space-y-5">
          {/* Pope Benedict XIV's 3 Canonical Criteria */}
          <section className="bg-white/95 border border-stone-200/90 rounded-xl p-5 shadow-sm space-y-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-cinzel font-bold tracking-[0.14em] uppercase text-[#7A3E1D]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Canonical Norms · Pope Benedict XIV</span>
              </div>
              <h2 className="font-cinzel text-lg sm:text-xl font-bold text-stone-900">
                What Makes a Saint a Doctor of the Church?
              </h2>
              <p className="font-serif text-[16.5px] text-stone-700 leading-[1.72]">
                The Latin word <em>Doctor</em> means &ldquo;Teacher&rdquo; (from <em>docere</em>, to teach). While all canonized saints offer models of holiness, the Church reserves the rare title <em>Doctor Ecclesiae Universalis</em> for saints whose teaching illumines the entire Church across all ages. Codified by Pope Benedict XIV, three strict conditions are required:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {DOCTOR_CANONICAL_CRITERIA.map((criterion) => (
                <div
                  key={criterion.number}
                  className="rounded-xl bg-[#FAF6EE] border border-amber-900/15 p-4 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-[#2C1E16] text-amber-200 font-cinzel text-xs font-bold flex items-center justify-center shrink-0">
                      {criterion.number}
                    </span>
                    <span className="font-serif italic text-[15px] font-semibold text-[#7A3E1D]">
                      {criterion.latinTerm}
                    </span>
                  </div>
                  <h3 className="font-cinzel text-sm font-bold text-stone-900">
                    {criterion.englishTitle}
                  </h3>
                  <p className="font-serif text-[15.5px] leading-[1.68] text-stone-700">
                    {criterion.explanation}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Historical Evolution */}
          <section className="bg-white/95 border border-stone-200/90 rounded-xl p-5 shadow-sm space-y-3.5">
            <h2 className="font-cinzel text-lg font-bold text-stone-900">
              Historical Evolution of the Title (1298–2025)
            </h2>
            <div className="space-y-3.5">
              {DOCTOR_HISTORY_MILESTONES.map((m) => (
                <div
                  key={m.year}
                  className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 pb-3.5 border-b border-stone-100 last:border-b-0 last:pb-0"
                >
                  <div className="sm:w-28 shrink-0 font-cinzel text-xs font-bold text-[#7A3E1D] bg-[#FAF6EE] border border-amber-900/15 rounded-md px-2.5 py-1 text-center tabular-nums">
                    {m.year}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-cinzel text-[15px] font-bold text-stone-900">{m.title}</h3>
                    <p className="font-serif text-[16px] text-stone-700 leading-[1.7]">{m.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Complete 38-Row Quick Reference Table */}
          <section className="bg-white/95 border border-stone-200/90 rounded-xl overflow-hidden shadow-sm">
            <div className="px-5 py-4 border-b border-stone-200 bg-stone-50/70">
              <h2 className="font-cinzel text-base sm:text-lg font-bold text-stone-900">
                Complete Reference Table of All 38 Doctors of the Church
              </h2>
              <p className="font-serif text-sm text-stone-600 mt-0.5">
                Click any row to open that Saint&apos;s full biography, papal decree, and contributions.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-100/70 text-[11px] font-cinzel font-bold uppercase tracking-wider text-stone-600">
                    <th className="py-2.5 px-3">#</th>
                    <th className="py-2.5 px-3">Doctor of the Church</th>
                    <th className="py-2.5 px-3">Honorific Title</th>
                    <th className="py-2.5 px-3">Proclaiming Pope</th>
                    <th className="py-2.5 px-3">Year</th>
                    <th className="py-2.5 px-3">Feast</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-sm sm:text-[15px] font-serif">
                  {DOCTORS_OF_THE_CHURCH.map((doc) => (
                    <tr
                      key={doc.id}
                      onClick={() => jumpToDoctor(doc.id)}
                      className="hover:bg-amber-50/60 transition-colors cursor-pointer"
                    >
                      <td className="py-2.5 px-3 font-cinzel text-xs font-bold text-stone-500 tabular-nums">
                        {doc.orderNumber}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-stone-900 whitespace-nowrap">
                        {doc.name}
                      </td>
                      <td className="py-2.5 px-3 italic text-[#7A3E1D] min-w-[210px]">
                        {doc.honorificTitle}
                      </td>
                      <td className="py-2.5 px-3 text-stone-700 whitespace-nowrap">
                        {doc.proclaimingPope}
                      </td>
                      <td className="py-2.5 px-3 text-stone-700 tabular-nums whitespace-nowrap">
                        {doc.proclaimedYear}
                      </td>
                      <td className="py-2.5 px-3 text-stone-600 whitespace-nowrap">
                        {doc.feastDay}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

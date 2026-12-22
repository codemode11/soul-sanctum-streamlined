import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  X,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Volume2,
  VolumeX,
  BookOpen,
  Scale,
  Users,
  Compass,
} from 'lucide-react';
import {
  APOLOGETICS_ERAS,
  APOLOGETICS_CONTROVERSIES,
  GREAT_CATHOLIC_APOLOGISTS,
  APOLOGETICS_PILLARS,
  ApologeticsEraId,
  ApologeticsDomain,
  ApologeticsControversy,
} from '../data/catholicApologetics';
import { SacredReader } from '../utils/speech';
import { toCurvedQuotes } from '../utils/typography';

type WorkspaceMode = 'chronicle' | 'apologists' | 'principles';

const DOMAIN_FILTERS: Array<'All' | ApologeticsDomain> = [
  'All',
  'Christology & Trinity',
  'Scripture & Authority',
  'Sacraments & Grace',
  'Faith & Reason',
  'Moral & Human Dignity',
];

export const CatholicApologeticsView: React.FC = () => {
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>('chronicle');
  const [selectedEra, setSelectedEra] = useState<'all' | ApologeticsEraId>('all');
  const [selectedDomain, setSelectedDomain] = useState<'All' | ApologeticsDomain>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'judaizing-controversy': true,
    arianism: true,
    'sola-scriptura': true,
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      SacredReader.stop();
    };
  }, []);

  const filteredControversies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return APOLOGETICS_CONTROVERSIES.filter((item) => {
      if (selectedEra !== 'all' && item.eraId !== selectedEra) return false;
      if (selectedDomain !== 'All' && item.domain !== selectedDomain) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.period,
        item.domain,
        item.magisterialMilestone,
        item.keyFigures,
        item.theChallenge,
        item.churchResolution,
        item.modernEcho,
        item.apologeticReply,
        ...item.defenders,
        ...item.scriptureRefs,
        ...item.catechismRefs,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedEra, selectedDomain, searchQuery]);

  const groupedByEra = useMemo(() => {
    return APOLOGETICS_ERAS.map((era) => ({
      era,
      items: filteredControversies.filter((c) => c.eraId === era.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredControversies]);

  const eraCounts = useMemo(() => {
    const map: Record<string, number> = { all: APOLOGETICS_CONTROVERSIES.length };
    for (const era of APOLOGETICS_ERAS) {
      map[era.id] = APOLOGETICS_CONTROVERSIES.filter((c) => c.eraId === era.id).length;
    }
    return map;
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectEra = (eraId: 'all' | ApologeticsEraId) => {
    setSelectedEra(eraId);
    if (eraId !== 'all') {
      const firstInEra = APOLOGETICS_CONTROVERSIES.find((c) => c.eraId === eraId);
      if (firstInEra) {
        setExpandedIds((prev) => ({ ...prev, [firstInEra.id]: true }));
      }
    }
  };

  const expandAllVisible = () => {
    const next: Record<string, boolean> = { ...expandedIds };
    for (const item of filteredControversies) {
      next[item.id] = true;
    }
    setExpandedIds(next);
  };

  const collapseAllVisible = () => {
    const next: Record<string, boolean> = { ...expandedIds };
    for (const item of filteredControversies) {
      next[item.id] = false;
    }
    setExpandedIds(next);
  };

  const handleCopyEntry = async (item: ApologeticsControversy) => {
    const text = [
      `${item.title} (${item.period})`,
      `Domain: ${item.domain}`,
      `Magisterial Resolution: ${item.magisterialMilestone}`,
      '',
      `The Challenge: ${item.theChallenge}`,
      '',
      `How the Catholic Church Resolved It: ${item.churchResolution}`,
      '',
      `Modern Echo: ${item.modernEcho}`,
      '',
      `Catholic Apologetic Reply: ${item.apologeticReply}`,
      '',
      `Defenders: ${item.defenders.join(', ')}`,
      `Scripture: ${item.scriptureRefs.join('; ')}`,
      `Catechism: ${item.catechismRefs.join(', ')}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 2200);
    } catch {
      // Ignore clipboard failures in restricted iframes
    }
  };

  const handleReadAloud = (item: ApologeticsControversy) => {
    if (speakingId === item.id) {
      SacredReader.stop();
      setSpeakingId(null);
      return;
    }
    SacredReader.stop();
    const narration = `${item.title}, ${item.period}. The controversy: ${item.theChallenge} How the Catholic Church resolved it: ${item.churchResolution} Modern echo and Catholic response: ${item.apologeticReply}`;
    setSpeakingId(item.id);
    SacredReader.speak(narration, () =>
      setSpeakingId((curr) => (curr === item.id ? null : curr))
    );
  };

  const allVisibleExpanded =
    filteredControversies.length > 0 &&
    filteredControversies.every((item) => Boolean(expandedIds[item.id]));

  return (
    <div className="space-y-4 sm:space-y-5 pb-12">
      {/* =====================================================================
          1. ARCHIVAL EDITORIAL HEADER — RAPHAEL'S LA DISPUTA DEL SACRAMENTO
         ===================================================================== */}
      <header className="sanctum-top-banner relative isolate overflow-hidden rounded-xl border border-[#3B3028] bg-[#1C1511] px-5 sm:px-6 pt-4 pb-4 min-h-[196px] sm:h-[212px] shadow-[0_14px_38px_rgba(18,12,8,0.28)] flex flex-col justify-between gap-2">
        {/* Right-Side Raphael Fresco: La Disputa del Sacramento (44% width) */}
        <div
          className="pointer-events-none select-none absolute inset-y-0 right-0 w-[42%] sm:w-[45%] overflow-hidden z-0 opacity-100"
          aria-hidden="true"
        >
          <img
            src="/assets/aistudio/LA_DISPUTA_06228f36.png"
            alt="Raphael, Disputation of the Holy Sacrament (La Disputa, 1509–1510), Vatican Apostolic Palace"
            decoding="async"
            className="h-full w-full object-cover object-[center_44%] brightness-[1.03] contrast-[1.04]"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.82) 7%, black 16%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.82) 7%, black 16%)',
            }}
          />
        </div>

        {/* Subtle warm espresso vignette along left/bottom for effortless legibility */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1C1511] via-[#1C1511]/88 via-52% to-transparent z-0"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1511]/30 via-transparent to-transparent z-0"
          aria-hidden="true"
        />

        <div className="relative z-10 w-[60%] sm:w-[57%] pr-2 sm:pr-4">
          <p className="font-cinzel text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.18em] uppercase text-amber-300/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
            Apologia Catholica · 1 Peter 3:15
          </p>
        </div>

        <div className="relative z-10 w-[60%] sm:w-[57%] pr-2 sm:pr-4 space-y-1">
          <h1 className="font-serif text-[22px] sm:text-[28px] md:text-[31px] font-bold text-amber-50 leading-tight text-balance drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            Catholic Apologetics
          </h1>
          <p className="font-serif text-[12px] sm:text-[13.5px] text-stone-200/95 leading-snug drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
            {toCurvedQuotes(
              'Two millennia of theological controversies, heresies, and Magisterial resolutions — from the Council of Jerusalem (49 AD) to the present day.'
            )}
          </p>
        </div>

        {/* Clean Unboxed Archival Metadata Line */}
        <div className="relative z-10 w-[60%] sm:w-[57%] pr-2 sm:pr-4 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs font-serif text-amber-200/85 tabular-nums drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
          <span>6 Historical Eras</span>
          <span aria-hidden="true">·</span>
          <span>{APOLOGETICS_CONTROVERSIES.length} Controversies Resolved</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">Scripture, Councils &amp; Catechism</span>
        </div>
      </header>

      {/* =====================================================================
          2. MAIN EDITORIAL COMPENDIUM WORKSPACE
         ===================================================================== */}
      <div className="bg-[#FAF6EE]/95 backdrop-blur-xl rounded-xl border border-[#DDD2C0] shadow-[0_12px_36px_rgba(28,18,12,0.12)] overflow-hidden">
        {/* Primary 3-Section Architectural Mode Bar */}
        <nav
          aria-label="Catholic Apologetics sections"
          className="grid grid-cols-3 border-b border-[#DDD2C0] bg-[#F2EAE0]/90"
        >
          {(
            [
              { id: 'chronicle', label: 'Heresies & Resolutions', icon: Scale },
              { id: 'apologists', label: 'Great Apologists', icon: Users },
              { id: 'principles', label: 'Principles & Quick Map', icon: Compass },
            ] as const
          ).map((tab) => {
            const TabIcon = tab.icon;
            const isActive = workspaceMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setWorkspaceMode(tab.id)}
                className={`relative px-2 sm:px-4 py-3.5 text-[11px] sm:text-xs lg:text-[13px] font-cinzel font-bold tracking-wide text-center transition-colors cursor-pointer flex items-center justify-center gap-1.5 border-r last:border-r-0 border-[#DDD2C0]/80 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#FAF6EE] text-[#4A2511]'
                    : 'text-stone-700 hover:text-stone-950 hover:bg-white/55'
                }`}
              >
                <TabIcon className="w-3.5 h-3.5 shrink-0 hidden sm:inline-block" aria-hidden="true" />
                <span className="truncate">{tab.label}</span>
                {isActive && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-r from-[#5C2B14] via-[#B45309] to-[#5C2B14]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* ===================================================================
            MODE 1: CHRONICLE OF CONTROVERSIES & RESOLUTIONS
           =================================================================== */}
        {workspaceMode === 'chronicle' && (
          <div>
            {/* Era Timeline Selector Rail */}
            <div className="px-4 sm:px-6 pt-4 pb-3 bg-[#F6EFE2]/80 border-b border-[#E3D7C4] space-y-3">
              <div
                role="tablist"
                aria-label="Filter controversies by historical era"
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedEra === 'all'}
                  onClick={() => handleSelectEra('all')}
                  className={`px-3 py-1.5 rounded-md text-xs font-cinzel font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    selectedEra === 'all'
                      ? 'bg-[#4A2511] text-amber-50 shadow-xs'
                      : 'bg-white/80 text-stone-700 hover:text-stone-950 hover:bg-white border border-[#DDD2C0]'
                  }`}
                >
                  All Eras ({eraCounts.all})
                </button>
                {APOLOGETICS_ERAS.map((era) => {
                  const isActive = selectedEra === era.id;
                  return (
                    <button
                      key={era.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectEra(era.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-cinzel font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                        isActive
                          ? 'bg-[#4A2511] text-amber-50 shadow-xs'
                          : 'bg-white/80 text-stone-700 hover:text-stone-950 hover:bg-white border border-[#DDD2C0]'
                      }`}
                    >
                      {era.roman}. {era.shortLabel} ({eraCounts[era.id]})
                    </button>
                  );
                })}
              </div>

              {/* Search + Domain Filter + Expand/Collapse Controls */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 pt-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search heresy, council, Church Father, or CCC..."
                    aria-label="Search controversies and heresies"
                    className="w-full pl-9 pr-8 py-2 rounded-lg bg-white border border-[#D7C9B4] text-sm font-serif text-stone-900 placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-700/40 focus:border-amber-800"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-800 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {DOMAIN_FILTERS.map((domain) => {
                    const isActive = selectedDomain === domain;
                    return (
                      <button
                        key={domain}
                        type="button"
                        onClick={() => setSelectedDomain(domain)}
                        className={`px-2.5 py-1.5 rounded-md text-xs font-serif font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'bg-amber-900/12 text-[#4A2511] font-semibold ring-1 ring-inset ring-amber-900/30'
                            : 'text-stone-600 hover:text-stone-950 hover:bg-white/70'
                        }`}
                      >
                        {domain}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quiet Result Summary + Expand/Collapse Control */}
              <div className="flex items-center justify-between gap-3 pt-1 border-t border-[#E6DAC8] text-xs font-serif text-stone-600 tabular-nums">
                <span>
                  Showing {filteredControversies.length} of {APOLOGETICS_CONTROVERSIES.length}{' '}
                  historical controversies
                </span>
                {filteredControversies.length > 0 && (
                  <button
                    type="button"
                    onClick={allVisibleExpanded ? collapseAllVisible : expandAllVisible}
                    className="font-cinzel text-[11px] font-bold tracking-wide text-[#4A2511] hover:text-amber-800 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {allVisibleExpanded ? 'Collapse All' : 'Expand All'}
                  </button>
                )}
              </div>
            </div>

            {/* Chronicle Body */}
            <div className="px-4 sm:px-7 py-6 space-y-10">
              {groupedByEra.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <p className="font-serif text-base text-stone-700">
                    No controversies matched your current search or filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedEra('all');
                      setSelectedDomain('All');
                    }}
                    className="px-4 py-2 rounded-md bg-[#4A2511] hover:bg-[#3A1C0C] text-amber-50 text-xs font-cinzel font-bold tracking-wide cursor-pointer transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                groupedByEra.map(({ era, items }) => (
                  <section key={era.id} aria-labelledby={`era-heading-${era.id}`} className="space-y-4">
                    {/* Era Chapter Header */}
                    <div className="pb-4 border-b border-[#D9CCB8] space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-cinzel text-xs font-bold tracking-[0.16em] uppercase text-[#7C3F19] tabular-nums">
                          Era {era.roman} · {era.span}
                        </p>
                        <p className="font-serif italic text-xs sm:text-[13px] text-stone-600">
                          {era.centralTheme}
                        </p>
                      </div>
                      <h2
                        id={`era-heading-${era.id}`}
                        className="font-serif text-2xl sm:text-[26px] font-bold text-[#2D180C] leading-snug text-balance"
                      >
                        {era.title}
                      </h2>
                      <p className="font-serif text-sm sm:text-[15.5px] text-stone-700 leading-relaxed max-w-3xl">
                        {toCurvedQuotes(era.overview)}
                      </p>
                    </div>

                    {/* Controversies List (Hairline-Divided Editorial Ledger) */}
                    <div className="divide-y divide-[#E3D7C4] border-b border-[#E3D7C4]">
                      {items.map((item) => {
                        const isExpanded = Boolean(expandedIds[item.id]);
                        const isSpeaking = speakingId === item.id;
                        const isCopied = copiedId === item.id;

                        return (
                          <article key={item.id} className="py-4 sm:py-5">
                            {/* Summary Row / Toggle Header */}
                            <button
                              type="button"
                              onClick={() => toggleExpand(item.id)}
                              aria-expanded={isExpanded}
                              className="w-full text-left flex items-start justify-between gap-4 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-800/40 rounded-md py-0.5"
                            >
                              <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-serif text-stone-600 tabular-nums">
                                  <span className="font-cinzel font-bold text-[#6E3614]">
                                    {item.number}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{item.period}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{item.domain}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-stone-700 font-medium">
                                    {item.magisterialMilestone}
                                  </span>
                                </div>
                                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#26140A] group-hover:text-[#6E3614] transition-colors leading-snug">
                                  {toCurvedQuotes(item.title)}
                                </h3>
                                {!isExpanded && (
                                  <p className="font-serif text-sm text-stone-600 line-clamp-2 max-w-3xl pt-0.5">
                                    {toCurvedQuotes(item.theChallenge)}
                                  </p>
                                )}
                              </div>

                              <span
                                className="mt-1 shrink-0 p-1.5 text-stone-500 group-hover:text-[#4A2511] transition-colors"
                                aria-hidden="true"
                              >
                                {isExpanded ? (
                                  <ChevronUp className="w-5 h-5" />
                                ) : (
                                  <ChevronDown className="w-5 h-5" />
                                )}
                              </span>
                            </button>

                            {/* Expanded Scholarly Entry */}
                            {isExpanded && (
                              <div className="mt-4 pt-4 border-t border-[#EAE0CF] space-y-5">
                                {/* Two-Column Editorial Comparison: The Challenge vs. Church Resolution */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                                  <div className="space-y-2">
                                    <h4 className="font-cinzel text-xs font-bold tracking-[0.14em] uppercase text-[#7F1D1D]">
                                      The Controversy &amp; Error
                                    </h4>
                                    <p className="font-serif text-[15px] text-stone-800 leading-[1.72]">
                                      {toCurvedQuotes(item.theChallenge)}
                                    </p>
                                    <p className="font-serif italic text-xs sm:text-[13px] text-stone-600 pt-1">
                                      Historical context: {toCurvedQuotes(item.keyFigures)}
                                    </p>
                                  </div>

                                  <div className="space-y-2 lg:border-l lg:border-[#E5DAC8] lg:pl-8">
                                    <h4 className="font-cinzel text-xs font-bold tracking-[0.14em] uppercase text-[#4A2511]">
                                      How the Catholic Church Resolved It
                                    </h4>
                                    <p className="font-serif text-[15px] text-stone-900 leading-[1.72]">
                                      {toCurvedQuotes(item.churchResolution)}
                                    </p>
                                  </div>
                                </div>

                                {/* Archival Metadata Definition Grid */}
                                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-3.5 border-y border-[#E6DAC8] text-sm font-serif">
                                  <div>
                                    <dt className="font-cinzel text-[11px] font-bold tracking-[0.12em] uppercase text-stone-500 mb-1">
                                      Magisterial Act
                                    </dt>
                                    <dd className="text-stone-900 font-medium">
                                      {toCurvedQuotes(item.magisterialMilestone)}
                                    </dd>
                                  </div>
                                  <div>
                                    <dt className="font-cinzel text-[11px] font-bold tracking-[0.12em] uppercase text-stone-500 mb-1">
                                      Catholic Defenders
                                    </dt>
                                    <dd className="text-stone-800">{item.defenders.join(' · ')}</dd>
                                  </div>
                                  <div>
                                    <dt className="font-cinzel text-[11px] font-bold tracking-[0.12em] uppercase text-stone-500 mb-1">
                                      Scripture &amp; Catechism
                                    </dt>
                                    <dd className="text-stone-800 space-y-0.5">
                                      <div>{item.scriptureRefs.join(' · ')}</div>
                                      <div className="text-[#6E3614] font-medium">
                                        {item.catechismRefs.join(' · ')}
                                      </div>
                                    </dd>
                                  </div>
                                </dl>

                                {/* Modern Echo & Charitable Apologetic Reply */}
                                <div className="bg-[#F3ECE0]/85 rounded-lg px-4 sm:px-5 py-4 border border-[#E2D6C2] space-y-3">
                                  <div className="space-y-1">
                                    <h4 className="font-cinzel text-[11.5px] font-bold tracking-[0.14em] uppercase text-stone-600">
                                      How This Error Reappears Today
                                    </h4>
                                    <p className="font-serif italic text-sm sm:text-[15px] text-stone-700 leading-relaxed">
                                      {toCurvedQuotes(item.modernEcho)}
                                    </p>
                                  </div>
                                  <div className="pt-2.5 border-t border-[#E0D3BE] space-y-1">
                                    <h4 className="font-cinzel text-[11.5px] font-bold tracking-[0.14em] uppercase text-[#4A2511]">
                                      Charitable Catholic Apologetic Reply
                                    </h4>
                                    <p className="font-serif text-[15px] text-stone-900 leading-[1.7]">
                                      {toCurvedQuotes(item.apologeticReply)}
                                    </p>
                                  </div>

                                  {/* Functional Actions */}
                                  <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
                                    <button
                                      type="button"
                                      onClick={() => handleReadAloud(item)}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white hover:bg-stone-50 border border-[#D8CBB6] text-xs font-cinzel font-semibold text-stone-800 transition-colors cursor-pointer whitespace-nowrap"
                                    >
                                      {isSpeaking ? (
                                        <>
                                          <VolumeX className="w-3.5 h-3.5 text-[#7F1D1D]" />
                                          <span>Stop Audio</span>
                                        </>
                                      ) : (
                                        <>
                                          <Volume2 className="w-3.5 h-3.5 text-[#4A2511]" />
                                          <span>Read Aloud</span>
                                        </>
                                      )}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleCopyEntry(item)}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#4A2511] hover:bg-[#3A1C0C] text-amber-50 text-xs font-cinzel font-semibold transition-colors cursor-pointer whitespace-nowrap"
                                    >
                                      {isCopied ? (
                                        <>
                                          <Check className="w-3.5 h-3.5 text-amber-300" />
                                          <span>Copied</span>
                                        </>
                                      ) : (
                                        <>
                                          <Copy className="w-3.5 h-3.5 text-amber-200" />
                                          <span>Copy Summary</span>
                                        </>
                                      )}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  </section>
                ))
              )}
            </div>
          </div>
        )}

        {/* ===================================================================
            MODE 2: GREAT CATHOLIC APOLOGISTS ACROSS 2,000 YEARS
           =================================================================== */}
        {workspaceMode === 'apologists' && (
          <div className="px-4 sm:px-7 py-6 space-y-6">
            <div className="pb-4 border-b border-[#D9CCB8] space-y-1.5">
              <p className="font-cinzel text-xs font-bold tracking-[0.16em] uppercase text-[#7C3F19]">
                Witnesses of the Logos · 100 AD – Present
              </p>
              <h2 className="font-serif text-2xl sm:text-[26px] font-bold text-[#2D180C]">
                Great Defenders of the Catholic Faith
              </h2>
              <p className="font-serif text-sm sm:text-[15.5px] text-stone-700 leading-relaxed max-w-3xl">
                {toCurvedQuotes(
                  'In every century when heresy or skepticism threatened the Gospel, God raised up saints, scholars, and pastors who answered confusion with luminous intellect and unshakable charity.'
                )}
              </p>
            </div>

            <div className="divide-y divide-[#E3D7C4]">
              {GREAT_CATHOLIC_APOLOGISTS.map((apologist, idx) => (
                <article
                  key={apologist.id}
                  className="py-5 first:pt-1 grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-5 lg:gap-8 items-start"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs font-serif text-stone-600 tabular-nums">
                      <span className="font-cinzel font-bold text-[#6E3614]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{apologist.era}</span>
                      <span aria-hidden="true">·</span>
                      <span>{apologist.dates}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#26140A]">
                      {apologist.name}
                    </h3>
                    <p className="font-serif italic text-sm text-[#6E3614]">
                      {apologist.title} — Landmark work: {apologist.landmarkWork}
                    </p>
                    <p className="font-serif text-[15px] text-stone-800 leading-[1.72] pt-1">
                      {toCurvedQuotes(apologist.contribution)}
                    </p>
                  </div>

                  <blockquote className="py-3.5 px-4 border-y border-[#DDD0BC] bg-[#F5EFE3]/70">
                    <p className="font-serif italic text-base text-[#2D180C] leading-relaxed">
                      {toCurvedQuotes(`"${apologist.signatureQuote}"`)}
                    </p>
                    <footer className="mt-2 font-cinzel text-[11px] font-bold tracking-[0.12em] uppercase text-stone-600">
                      — {apologist.name}
                    </footer>
                  </blockquote>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================
            MODE 3: PRINCIPLES OF APOLOGETICS & ANCIENT-TO-MODERN QUICK MAP
           =================================================================== */}
        {workspaceMode === 'principles' && (
          <div className="px-4 sm:px-7 py-6 space-y-8">
            {/* Four Enduring Pillars */}
            <section className="space-y-4">
              <div className="pb-3 border-b border-[#D9CCB8] space-y-1.5">
                <p className="font-cinzel text-xs font-bold tracking-[0.16em] uppercase text-[#7C3F19]">
                  Method &amp; Spirit · 1 Peter 3:15–16
                </p>
                <h2 className="font-serif text-2xl sm:text-[26px] font-bold text-[#2D180C]">
                  Four Pillars of Catholic Apologetics
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {APOLOGETICS_PILLARS.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="py-4 border-b border-[#E3D7C4] space-y-2"
                  >
                    <div className="flex items-center gap-2 text-xs font-serif text-stone-600 tabular-nums">
                      <span className="font-cinzel font-bold text-[#6E3614]">{pillar.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pillar.scripture}</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#26140A]">
                      {toCurvedQuotes(pillar.title)}
                    </h3>
                    <p className="font-serif text-[15px] text-stone-800 leading-relaxed">
                      {toCurvedQuotes(pillar.principle)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Quick-Reference Table: Old Heresies in Modern Dress */}
            <section className="space-y-4">
              <div className="pb-3 border-b border-[#D9CCB8] space-y-1.5">
                <p className="font-cinzel text-xs font-bold tracking-[0.16em] uppercase text-[#7C3F19]">
                  Ecclesiastes 1:9 · Nothing New Under the Sun
                </p>
                <h2 className="font-serif text-2xl sm:text-[26px] font-bold text-[#2D180C]">
                  Quick Map: Classic Heresies &amp; Their Decisive Resolutions
                </h2>
                <p className="font-serif text-sm text-stone-700">
                  Select any row to jump directly to its full historical entry, Scripture proofs, and
                  apologetic reply.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-serif text-sm">
                  <thead>
                    <tr className="border-b border-[#D3C4AD] text-[11px] font-cinzel uppercase tracking-[0.12em] text-stone-600">
                      <th className="py-2.5 pr-3 font-bold">Date</th>
                      <th className="py-2.5 px-3 font-bold">Controversy / Heresy</th>
                      <th className="py-2.5 px-3 font-bold">Church Resolution</th>
                      <th className="py-2.5 pl-3 font-bold">Catechism</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7DCCB]">
                    {APOLOGETICS_CONTROVERSIES.map((item) => (
                      <tr
                        key={item.id}
                        onClick={() => {
                          setWorkspaceMode('chronicle');
                          setSelectedEra(item.eraId);
                          setSelectedDomain('All');
                          setSearchQuery('');
                          setExpandedIds({ [item.id]: true });
                        }}
                        className="hover:bg-[#F3EBE0] transition-colors cursor-pointer"
                      >
                        <td className="py-2.5 pr-3 text-xs text-stone-600 whitespace-nowrap tabular-nums">
                          {item.period}
                        </td>
                        <td className="py-2.5 px-3 font-bold text-[#26140A]">
                          {toCurvedQuotes(item.title)}
                        </td>
                        <td className="py-2.5 px-3 text-stone-700">
                          {toCurvedQuotes(item.magisterialMilestone)}
                        </td>
                        <td className="py-2.5 pl-3 text-xs text-[#6E3614] font-medium whitespace-nowrap">
                          {item.catechismRefs[0]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* Quiet Archival Footer */}
        <div className="px-4 sm:px-7 py-3.5 bg-[#F2EAE0]/75 border-t border-[#E3D7C4] flex flex-wrap items-center justify-between gap-2 text-xs font-serif text-stone-600">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-[#6E3614]" aria-hidden="true" />
            <span>
              Anchored in the Ecumenical Councils, Denzinger, and the Catechism of the Catholic
              Church
            </span>
          </span>
          <span className="italic">
            {toCurvedQuotes('“In essentials, unity; in doubtful things, liberty; in all things, charity.”')}
          </span>
        </div>
      </div>
    </div>
  );
};

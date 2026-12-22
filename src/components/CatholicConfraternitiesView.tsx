import React, { useState, useEffect, useMemo } from 'react';
import {
  Check,
  Copy,
  Volume2,
  VolumeX,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  BookmarkCheck,
  BookOpen,
  Sparkles,
  ScrollText,
  Scale,
  Calendar,
  HeartHandshake,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CATHOLIC_CONFRATERNITIES,
  CONFRATERNITY_PRINCIPLES,
  CatholicConfraternity,
  ConfraternityId,
} from '../data/catholicConfraternities';
import { SacredReader } from '../utils/speech';

type WorkspaceMode = 'confraternities' | 'compare' | 'principles';

interface EnrollmentRecord {
  enrolled: boolean;
  enrolledDate: string;
  registerNote: string;
}

type EnrollmentMap = Record<ConfraternityId, EnrollmentRecord>;

const STORAGE_KEY = 'sanctum_confraternities_enrollment_v1';

const DEFAULT_ENROLLMENTS: EnrollmentMap = {
  'holy-rosary': { enrolled: false, enrolledDate: '', registerNote: '' },
  'brown-scapular': { enrolled: false, enrolledDate: '', registerNote: '' },
  'miraculous-medal': { enrolled: false, enrolledDate: '', registerNote: '' },
  'three-hail-marys': { enrolled: false, enrolledDate: '', registerNote: '' },
};

function loadEnrollments(): EnrollmentMap {
  if (typeof window === 'undefined') return DEFAULT_ENROLLMENTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ENROLLMENTS;
    const parsed = JSON.parse(raw);
    return {
      'holy-rosary': { ...DEFAULT_ENROLLMENTS['holy-rosary'], ...(parsed?.['holy-rosary'] || {}) },
      'brown-scapular': {
        ...DEFAULT_ENROLLMENTS['brown-scapular'],
        ...(parsed?.['brown-scapular'] || {}),
      },
      'miraculous-medal': {
        ...DEFAULT_ENROLLMENTS['miraculous-medal'],
        ...(parsed?.['miraculous-medal'] || {}),
      },
      'three-hail-marys': {
        ...DEFAULT_ENROLLMENTS['three-hail-marys'],
        ...(parsed?.['three-hail-marys'] || {}),
      },
    };
  } catch {
    return DEFAULT_ENROLLMENTS;
  }
}

export const CatholicConfraternitiesView: React.FC = () => {
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>('confraternities');
  const [selectedId, setSelectedId] = useState<ConfraternityId | 'all'>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'holy-rosary': true,
    'brown-scapular': true,
    'miraculous-medal': false,
    'three-hail-marys': false,
  });
  const [enrollments, setEnrollments] = useState<EnrollmentMap>(loadEnrollments);
  const [editingEnrollmentId, setEditingEnrollmentId] = useState<ConfraternityId | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(enrollments));
    } catch {
      // Ignore storage quota errors
    }
  }, [enrollments]);

  useEffect(() => {
    return () => {
      SacredReader.stop();
    };
  }, []);

  const enrolledCount = useMemo(
    () => Object.values(enrollments).filter((r) => r.enrolled).length,
    [enrollments]
  );

  const visibleConfraternities = useMemo(() => {
    if (selectedId === 'all') return CATHOLIC_CONFRATERNITIES;
    return CATHOLIC_CONFRATERNITIES.filter((c) => c.id === selectedId);
  }, [selectedId]);

  const toggleExpand = (id: ConfraternityId) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    CATHOLIC_CONFRATERNITIES.forEach((c) => {
      next[c.id] = true;
    });
    setExpandedIds(next);
  };

  const collapseAll = () => {
    setExpandedIds({});
  };

  const allVisibleExpanded =
    visibleConfraternities.length > 0 &&
    visibleConfraternities.every((c) => Boolean(expandedIds[c.id]));

  const toggleEnrollmentStatus = (id: ConfraternityId) => {
    setEnrollments((prev) => {
      const current = prev[id];
      const nextEnrolled = !current.enrolled;
      const todayIso = new Date().toISOString().slice(0, 10);
      return {
        ...prev,
        [id]: {
          ...current,
          enrolled: nextEnrolled,
          enrolledDate: nextEnrolled && !current.enrolledDate ? todayIso : current.enrolledDate,
        },
      };
    });
  };

  const updateEnrollmentField = (
    id: ConfraternityId,
    field: 'enrolledDate' | 'registerNote',
    value: string
  ) => {
    setEnrollments((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        enrolled: true,
        [field]: value,
      },
    }));
  };

  const handleCopySummary = async (item: CatholicConfraternity) => {
    const text = [
      `${item.name} (${item.latinName})`,
      `Order / Spiritual Family: ${item.orderOrFamily}`,
      `Papal Approval: ${item.papalApproval}`,
      '',
      'BENEFITS OF MEMBERSHIP:',
      ...item.benefitsOfMembership.map((b, idx) => `${idx + 1}. ${b}`),
      '',
      `PLENARY INDULGENCE FEASTS: ${item.indulgences.plenaryFeasts.join('; ')}`,
      '',
      'HOW TO ENROLL:',
      ...item.howToEnrollSteps.map((s, idx) => `${idx + 1}. ${s}`),
      '',
      'DAILY / WEEKLY PRACTICE (Does not bind under pain of sin):',
      ...item.dailyOrWeeklyObligations.map((o) => `• ${o}`),
      '',
      `${item.signaturePrayerTitle}:`,
      item.signaturePrayerText,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 2200);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const handleReadAloud = (item: CatholicConfraternity) => {
    if (speakingId === item.id) {
      SacredReader.stop();
      setSpeakingId(null);
      return;
    }
    SacredReader.stop();
    const narration = [
      `${item.name}, entrusted to the ${item.orderOrFamily}.`,
      item.summary,
      'Benefits of membership:',
      ...item.benefitsOfMembership,
      `Signature prayer, ${item.signaturePrayerTitle}:`,
      item.signaturePrayerText,
    ].join(' ');

    setSpeakingId(item.id);
    SacredReader.speak(narration, () =>
      setSpeakingId((curr) => (curr === item.id ? null : curr))
    );
  };

  const jumpToConfraternity = (id: ConfraternityId) => {
    setWorkspaceMode('confraternities');
    setSelectedId(id);
    setExpandedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-5 pb-12 animate-fadeIn">
      {/* =====================================================================
          1. ARCHIVAL EDITORIAL HEADER — CONFRATERNITY OF THE HOLY ROSARY
         ===================================================================== */}
      <header className="sanctum-top-banner relative isolate overflow-hidden rounded-xl border border-[#3B3028] bg-[#1C1511] px-5 sm:px-6 pt-4 pb-4 min-h-[196px] sm:h-[212px] shadow-[0_14px_38px_rgba(18,12,8,0.28)] flex flex-col justify-between gap-2">
        {/* Right-Side Candlelit Confraternity of the Holy Rosary Artwork (46% width) */}
        <div
          className="pointer-events-none select-none absolute inset-y-0 right-0 w-[42%] sm:w-[46%] overflow-hidden z-0 opacity-100"
          aria-hidden="true"
        >
          <img
            src="/assets/aistudio/CONFRATERNITY_OF_THE_HOLY_ROSARY_d9b7f2ac.png"
            alt="Faithful women in veils praying the Holy Rosary together in a candlelit Gothic Catholic church"
            decoding="async"
            className="h-full w-full object-cover object-[72%_42%] brightness-[1.03] contrast-[1.04]"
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

        <div className="relative z-10 w-[60%] sm:w-[56%] pr-2 sm:pr-4 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10.5px] sm:text-[11px] font-cinzel font-semibold tracking-[0.16em] uppercase text-amber-300/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
          <span>Communion of Saints</span>
          <span aria-hidden="true" className="text-amber-300/50">·</span>
          <span className="tabular-nums text-stone-200/90">
            {enrolledCount} of {CATHOLIC_CONFRATERNITIES.length} Enrolled
          </span>
        </div>

        <div className="relative z-10 w-[60%] sm:w-[56%] pr-2 sm:pr-4 space-y-0.5">
          <h1 className="font-cinzel text-xl sm:text-[26px] font-bold text-[#FAF6EE] tracking-wide leading-tight text-balance drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            Catholic Confraternities
          </h1>
          <p className="font-serif text-[11.5px] sm:text-[13px] text-stone-200/95 leading-snug drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
            Unite your prayers with the great Marian spiritual families of the Church—Rosary, Brown Scapular, Miraculous Medal, and Three Hail Marys.
          </p>
        </div>

        {/* Primary Workspace Mode Switcher */}
        <div className="relative z-10 w-[62%] sm:w-[58%] pr-2 sm:pr-4 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pt-0.5">
          <button
            type="button"
            onClick={() => setWorkspaceMode('confraternities')}
            className={`h-8 px-3 rounded-lg text-[11px] sm:text-xs font-cinzel font-bold tracking-wide transition-all cursor-pointer border whitespace-nowrap shrink-0 backdrop-blur-xs ${
              workspaceMode === 'confraternities'
                ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-sm'
                : 'bg-[#1C1511]/80 text-stone-100 border-amber-400/35 hover:bg-[#2E1F16]'
            }`}
          >
            Four Confraternities
          </button>

          <button
            type="button"
            onClick={() => setWorkspaceMode('compare')}
            className={`h-8 px-3 rounded-lg text-[11px] sm:text-xs font-cinzel font-bold tracking-wide transition-all cursor-pointer border whitespace-nowrap shrink-0 backdrop-blur-xs ${
              workspaceMode === 'compare'
                ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-sm'
                : 'bg-[#1C1511]/80 text-stone-100 border-amber-400/35 hover:bg-[#2E1F16]'
            }`}
          >
            Compare Benefits
          </button>

          <button
            type="button"
            onClick={() => setWorkspaceMode('principles')}
            className={`h-8 px-3 rounded-lg text-[11px] sm:text-xs font-cinzel font-bold tracking-wide transition-all cursor-pointer border whitespace-nowrap shrink-0 backdrop-blur-xs ${
              workspaceMode === 'principles'
                ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-sm'
                : 'bg-[#1C1511]/80 text-stone-100 border-amber-400/35 hover:bg-[#2E1F16]'
            }`}
          >
            Canon Law &amp; Indulgences
          </button>
        </div>
      </header>

      {/* =====================================================================
          2. VIEW A: THE FOUR CONFRATERNITIES (EDITORIAL ARCHIVE + TRACKER)
         ===================================================================== */}
      {workspaceMode === 'confraternities' && (
        <div className="space-y-4">
          {/* Quick Filter Rail + Expand/Collapse Control */}
          <div className="rounded-xl border border-[#DDD3C3] bg-[#FBF9F5] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedId('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-cinzel font-bold transition-colors cursor-pointer border ${
                  selectedId === 'all'
                    ? 'bg-[#231914] text-amber-200 border-[#231914]'
                    : 'bg-white text-stone-700 border-[#DFD6C7] hover:border-amber-700/50 hover:text-amber-950'
                }`}
              >
                All Four (04)
              </button>

              {CATHOLIC_CONFRATERNITIES.map((item) => {
                const isSelected = selectedId === item.id;
                const isEnrolled = enrollments[item.id]?.enrolled;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(item.id);
                      setExpandedIds((prev) => ({ ...prev, [item.id]: true }));
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-cinzel font-semibold transition-colors cursor-pointer border ${
                      isSelected
                        ? 'bg-[#231914] text-amber-200 border-[#231914]'
                        : 'bg-white text-stone-700 border-[#DFD6C7] hover:border-amber-700/50 hover:text-amber-950'
                    }`}
                  >
                    <span className="tabular-nums opacity-75">{item.number}</span>
                    <span>
                      {item.id === 'holy-rosary'
                        ? 'Holy Rosary'
                        : item.id === 'brown-scapular'
                          ? 'Brown Scapular'
                          : item.id === 'miraculous-medal'
                            ? 'Miraculous Medal'
                            : 'Three Hail Marys'}
                    </span>
                    {isEnrolled && (
                      <Check
                        className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-300' : 'text-emerald-700'}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedId === 'all' && (
              <button
                type="button"
                onClick={allVisibleExpanded ? collapseAll : expandAll}
                className="text-xs font-cinzel font-bold text-amber-900 hover:text-amber-700 underline underline-offset-4 cursor-pointer"
              >
                {allVisibleExpanded ? 'Collapse All' : 'Expand All'}
              </button>
            )}
          </div>

          {/* Confraternity Archival Entries */}
          <div className="space-y-4">
            {visibleConfraternities.map((item) => {
              const isExpanded = selectedId !== 'all' || Boolean(expandedIds[item.id]);
              const record = enrollments[item.id];
              const isEditingRecord = editingEnrollmentId === item.id;
              const isSpeaking = speakingId === item.id;
              const isCopied = copiedId === item.id;

              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-[#D9CEBC] bg-[#FBF9F5] overflow-hidden shadow-xs transition-shadow hover:shadow-md"
                >
                  {/* Entry Masthead Row */}
                  <div className="px-5 py-4 sm:px-6 sm:py-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => toggleExpand(item.id)}
                        className="flex-1 min-w-[240px] text-left group cursor-pointer"
                      >
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-[11px] font-cinzel font-bold uppercase tracking-[0.14em] text-amber-800">
                          <span className="tabular-nums text-amber-900">{item.number}</span>
                          <span className="text-stone-400">·</span>
                          <span>{item.orderOrFamily}</span>
                          <span className="text-stone-400">·</span>
                          <span className="text-stone-600">{item.feastDay}</span>
                        </div>

                        <h2 className="mt-1 font-cinzel text-lg sm:text-xl font-bold text-stone-950 group-hover:text-amber-900 transition-colors leading-snug">
                          {item.name}
                        </h2>

                        <p className="text-xs font-serif italic text-stone-500 mt-0.5">
                          {item.latinName}
                        </p>
                      </button>

                      {/* Right-Side Action Controls */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleEnrollmentStatus(item.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-cinzel font-bold transition-colors cursor-pointer border ${
                            record.enrolled
                              ? 'bg-emerald-900 text-amber-100 border-emerald-800 hover:bg-emerald-800'
                              : 'bg-white text-stone-800 border-[#D5C9B6] hover:border-amber-700 hover:text-amber-950'
                          }`}
                          title={
                            record.enrolled
                              ? 'Marked as enrolled in your personal log'
                              : 'Mark yourself as enrolled in this confraternity'
                          }
                        >
                          <BookmarkCheck className="w-3.5 h-3.5" />
                          <span>{record.enrolled ? 'Enrolled' : 'Mark Enrolled'}</span>
                        </button>

                        {selectedId === 'all' && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(item.id)}
                            aria-expanded={isExpanded}
                            aria-label={isExpanded ? `Collapse ${item.name}` : `Expand ${item.name}`}
                            className="p-1.5 rounded-lg border border-[#DDD3C3] bg-white text-stone-600 hover:text-stone-950 hover:border-amber-700/50 transition-colors cursor-pointer"
                          >
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Concise Editorial Summary & Key Facts Strip */}
                    <p className="mt-3 font-serif text-sm sm:text-[15px] text-stone-700 leading-relaxed">
                      {item.summary}
                    </p>

                    <div className="mt-3.5 pt-3 border-t border-[#E8DFD1] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div>
                        <span className="block font-cinzel text-[10px] font-bold uppercase tracking-wider text-stone-500">
                          Core Practice
                        </span>
                        <span className="font-serif text-stone-800">{item.corePracticeShort}</span>
                      </div>
                      <div>
                        <span className="block font-cinzel text-[10px] font-bold uppercase tracking-wider text-stone-500">
                          Enrollment
                        </span>
                        <span className="font-serif text-stone-800">
                          {item.enrollmentMethodShort}
                        </span>
                      </div>
                      <div>
                        <span className="block font-cinzel text-[10px] font-bold uppercase tracking-wider text-stone-500">
                          Moral Obligation
                        </span>
                        <span className="font-serif text-stone-800">{item.bindsUnderSin}</span>
                      </div>
                    </div>

                    {/* Personal Enrollment Log Note (if enrolled) */}
                    {record.enrolled && (
                      <div className="mt-3 pt-3 border-t border-emerald-900/15 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="font-serif text-emerald-950">
                          <span className="font-cinzel font-bold uppercase tracking-wider text-[10px] text-emerald-800 mr-2">
                            Personal Register:
                          </span>
                          {record.enrolledDate ? (
                            <span>Enrolled on {record.enrolledDate}</span>
                          ) : (
                            <span>Enrolled</span>
                          )}
                          {record.registerNote && (
                            <span className="text-stone-600"> — {record.registerNote}</span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingEnrollmentId(isEditingRecord ? null : item.id)
                          }
                          className="font-cinzel text-[11px] font-bold text-amber-900 hover:text-amber-700 underline underline-offset-4 cursor-pointer"
                        >
                          {isEditingRecord ? 'Close Note' : 'Edit Date / Parish Note'}
                        </button>
                      </div>
                    )}

                    {isEditingRecord && (
                      <div className="mt-3 p-3.5 rounded-lg bg-[#F3ECE0] border border-[#DDD1BE] grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label className="block text-xs">
                          <span className="block font-cinzel font-bold text-[10px] uppercase tracking-wider text-stone-600 mb-1">
                            Enrollment / Investiture Date
                          </span>
                          <input
                            type="date"
                            value={record.enrolledDate}
                            onChange={(e) =>
                              updateEnrollmentField(item.id, 'enrolledDate', e.target.value)
                            }
                            className="w-full px-2.5 py-1.5 rounded-md bg-white border border-[#D4C7B3] text-stone-900 font-serif text-xs focus:outline-none focus:border-amber-700"
                          />
                        </label>
                        <label className="block text-xs">
                          <span className="block font-cinzel font-bold text-[10px] uppercase tracking-wider text-stone-600 mb-1">
                            Parish, Shrine, or Priest Note
                          </span>
                          <div className="flex items-center gap-1.5">
                            <input
                              type="text"
                              value={record.registerNote}
                              onChange={(e) =>
                                updateEnrollmentField(item.id, 'registerNote', e.target.value)
                              }
                              placeholder="e.g., Enrolled via Rosary Center / Invested at St. Joseph Parish"
                              className="w-full px-2.5 py-1.5 rounded-md bg-white border border-[#D4C7B3] text-stone-900 font-serif text-xs focus:outline-none focus:border-amber-700"
                            />
                            <button
                              type="button"
                              onClick={() => setEditingEnrollmentId(null)}
                              aria-label="Close enrollment editor"
                              className="p-1.5 rounded-md bg-white border border-[#D4C7B3] text-stone-600 hover:text-stone-900 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Expanded Full Editorial Body */}
                  {isExpanded && (
                    <div className="border-t border-[#E3D9C8] bg-white/75 px-5 py-5 sm:px-6 sm:py-6 space-y-6">
                      {/* Section 1: Benefits of Membership (Primary Focus) */}
                      <section className="space-y-3">
                        <div className="flex items-center gap-2 text-amber-900">
                          <Sparkles className="w-4 h-4 shrink-0" />
                          <h3 className="font-cinzel text-xs sm:text-sm font-bold uppercase tracking-[0.14em]">
                            Spiritual Benefits of Membership
                          </h3>
                        </div>

                        <ol className="space-y-2.5 divide-y divide-[#EFE7DA]">
                          {item.benefitsOfMembership.map((benefit, index) => (
                            <li
                              key={index}
                              className={`flex items-start gap-3 ${index > 0 ? 'pt-2.5' : ''}`}
                            >
                              <span className="font-cinzel text-xs font-bold tabular-nums text-amber-800 pt-0.5 shrink-0">
                                {String(index + 1).padStart(2, '0')}
                              </span>
                              <p className="font-serif text-sm text-stone-800 leading-relaxed">
                                {benefit}
                              </p>
                            </li>
                          ))}
                        </ol>
                      </section>

                      {/* Section 2: Plenary Indulgences & Feast Days */}
                      <section className="pt-5 border-t border-[#E8DFD1] space-y-3">
                        <div className="flex items-center gap-2 text-amber-900">
                          <Calendar className="w-4 h-4 shrink-0" />
                          <h3 className="font-cinzel text-xs sm:text-sm font-bold uppercase tracking-[0.14em]">
                            Plenary Indulgence Days & Church Conditions
                          </h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                          {item.indulgences.plenaryFeasts.map((feast) => (
                            <div
                              key={feast}
                              className="flex items-baseline gap-2 text-sm font-serif text-stone-800"
                            >
                              <span className="text-amber-700 font-bold">·</span>
                              <span>{feast}</span>
                            </div>
                          ))}
                        </div>

                        <p className="text-xs sm:text-sm font-serif text-stone-600 leading-relaxed pt-1">
                          {item.indulgences.partialAndConditions}
                        </p>
                      </section>

                      {/* Section 3: How to Enroll & Daily/Weekly Commitments */}
                      <section className="pt-5 border-t border-[#E8DFD1] grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-2 text-stone-900">
                            <HeartHandshake className="w-4 h-4 text-amber-800 shrink-0" />
                            <h3 className="font-cinzel text-xs font-bold uppercase tracking-[0.14em]">
                              How to Enroll
                            </h3>
                          </div>
                          <ol className="space-y-2">
                            {item.howToEnrollSteps.map((step, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm font-serif text-stone-700 leading-relaxed"
                              >
                                <span className="font-cinzel text-[11px] font-bold tabular-nums text-amber-800 pt-0.5 shrink-0">
                                  {idx + 1}.
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        <div className="space-y-2.5">
                          <div className="flex items-center gap-2 text-stone-900">
                            <ShieldCheck className="w-4 h-4 text-amber-800 shrink-0" />
                            <h3 className="font-cinzel text-xs font-bold uppercase tracking-[0.14em]">
                              Devotional Practice
                            </h3>
                          </div>
                          <ul className="space-y-2">
                            {item.dailyOrWeeklyObligations.map((obligation, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm font-serif text-stone-700 leading-relaxed"
                              >
                                <span className="text-amber-800 font-bold pt-0.5 shrink-0">•</span>
                                <span>{obligation}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </section>

                      {/* Section 4: Historical Origin, Papal Approval & Patron Saints */}
                      <section className="pt-5 border-t border-[#E8DFD1] space-y-2.5">
                        <div className="flex items-center gap-2 text-stone-900">
                          <BookOpen className="w-4 h-4 text-amber-800 shrink-0" />
                          <h3 className="font-cinzel text-xs font-bold uppercase tracking-[0.14em]">
                            Origin & Papal Approbation
                          </h3>
                        </div>
                        <p className="font-serif text-sm text-stone-700 leading-relaxed">
                          {item.historicalOrigin}
                        </p>
                        <div className="pt-1 text-xs font-serif text-stone-600 space-y-1">
                          <div>
                            <span className="font-cinzel font-bold text-stone-800 uppercase tracking-wider text-[10px] mr-1.5">
                              Papal Approval:
                            </span>
                            {item.papalApproval}
                          </div>
                          <div>
                            <span className="font-cinzel font-bold text-stone-800 uppercase tracking-wider text-[10px] mr-1.5">
                              Saints & Champions:
                            </span>
                            {item.patronSaints.join(' · ')}
                          </div>
                        </div>
                      </section>

                      {/* Section 5: Signature Devotional Prayer */}
                      <section className="pt-5 border-t border-[#E8DFD1]">
                        <div className="rounded-lg bg-[#F7F1E5] border border-[#E2D6C1] px-4 py-4 sm:px-5 space-y-2">
                          <div className="flex items-center gap-2 text-amber-950">
                            <ScrollText className="w-4 h-4 text-amber-800 shrink-0" />
                            <h3 className="font-cinzel text-xs font-bold uppercase tracking-[0.14em]">
                              {item.signaturePrayerTitle}
                            </h3>
                          </div>
                          <p className="font-serif italic text-sm sm:text-[15px] text-stone-800 leading-relaxed whitespace-pre-line">
                            {item.signaturePrayerText}
                          </p>
                        </div>
                      </section>

                      {/* Section 6: Official Enrollment Links + Utility Actions */}
                      <footer className="pt-4 border-t border-[#E8DFD1] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          {item.officialLinks.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#231914] hover:bg-amber-900 text-amber-100 text-xs font-cinzel font-bold transition-colors"
                              title={link.organization}
                            >
                              <span>{link.label}</span>
                              <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                            </a>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleReadAloud(item)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-cinzel font-bold border transition-colors cursor-pointer ${
                              isSpeaking
                                ? 'bg-amber-800 text-white border-amber-800'
                                : 'bg-white text-stone-700 border-[#D9CEBC] hover:border-amber-700 hover:text-amber-950'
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
                                <span>Read Aloud</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCopySummary(item)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-cinzel font-bold bg-white text-stone-700 border border-[#D9CEBC] hover:border-amber-700 hover:text-amber-950 transition-colors cursor-pointer"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-700" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Guide</span>
                              </>
                            )}
                          </button>
                        </div>
                      </footer>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* =====================================================================
          3. VIEW B: BENEFITS COMPARISON MATRIX
         ===================================================================== */}
      {workspaceMode === 'compare' && (
        <section className="rounded-xl border border-[#D9CEBC] bg-[#FBF9F5] overflow-hidden shadow-xs">
          <div className="px-5 py-4 border-b border-[#E4DACB] bg-[#F5EFE4]">
            <h2 className="font-cinzel text-base sm:text-lg font-bold text-stone-950">
              Benefits & Obligations at a Glance
            </h2>
            <p className="font-serif text-xs sm:text-sm text-stone-600 mt-0.5">
              A Catholic may belong to all four confraternities simultaneously—their prayers and spiritual treasuries complement one another harmoniously. Select any row to read its full entry.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E3D9C8] bg-[#FAF6EE] text-[10px] font-cinzel font-bold uppercase tracking-[0.14em] text-stone-600">
                  <th className="py-3 px-4">Confraternity</th>
                  <th className="py-3 px-4">Religious Family</th>
                  <th className="py-3 px-4">Core Practice</th>
                  <th className="py-3 px-4">Primary Membership Benefits</th>
                  <th className="py-3 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE1D3] text-xs sm:text-sm font-serif">
                {CATHOLIC_CONFRATERNITIES.map((item) => {
                  const isEnrolled = enrollments[item.id]?.enrolled;
                  return (
                    <tr
                      key={item.id}
                      onClick={() => jumpToConfraternity(item.id)}
                      className="hover:bg-[#F5EFE4]/80 transition-colors cursor-pointer align-top"
                    >
                      <td className="py-3.5 px-4 font-cinzel font-bold text-stone-900 whitespace-nowrap">
                        <span className="tabular-nums text-amber-800 mr-2">{item.number}</span>
                        <span>{item.name}</span>
                      </td>
                      <td className="py-3.5 px-4 text-stone-700">{item.orderOrFamily}</td>
                      <td className="py-3.5 px-4 text-stone-700">{item.corePracticeShort}</td>
                      <td className="py-3.5 px-4 text-stone-700 leading-relaxed">
                        {item.benefitsOfMembership[0]} {item.benefitsOfMembership[1]}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <span
                          className={`font-cinzel text-[11px] font-bold ${
                            isEnrolled ? 'text-emerald-800' : 'text-amber-900 underline underline-offset-4'
                          }`}
                        >
                          {isEnrolled ? 'Enrolled ✓' : 'View →'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* =====================================================================
          4. VIEW C: CANON LAW & INDULGENCE GUIDE
         ===================================================================== */}
      {workspaceMode === 'principles' && (
        <section className="rounded-xl border border-[#D9CEBC] bg-[#FBF9F5] p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex items-start gap-3 pb-4 border-b border-[#E5DCCD]">
            <Scale className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-cinzel text-base sm:text-lg font-bold text-stone-950">
                Church Teaching on Confraternities & Spiritual Benefits
              </h2>
              <p className="font-serif text-sm text-stone-600 mt-0.5">
                How the Catholic Church establishes confraternities, communicates spiritual goods through the Communion of Saints, and grants indulgences.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONFRATERNITY_PRINCIPLES.map((pillar) => (
              <div key={pillar.number} className="space-y-2 pb-4 border-b border-[#ECE4D6] last:border-b-0 md:last:border-b">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-cinzel text-xs font-bold tabular-nums text-amber-800">
                    {pillar.number}
                  </span>
                  <span className="font-serif italic text-[11px] text-stone-500">
                    {pillar.reference}
                  </span>
                </div>
                <h3 className="font-cinzel text-sm sm:text-base font-bold text-stone-900">
                  {pillar.title}
                </h3>
                <p className="font-serif text-sm text-stone-700 leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

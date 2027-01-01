import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  Square,
  Volume2,
  VolumeX,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  Loader2,
  EyeOff,
  Maximize2,
  ArrowLeft,
  ArrowRight,
  RefreshCw,
  GripVertical,
  ArrowUpDown,
} from 'lucide-react';
import {
  MassReading,
  RosaryMysteryGroup,
  HolyMassLiveStream,
  LiveStreamCategory,
} from '../../types';
import { CatholicRadioStation } from '../../data/catholicRadio';
import {
  SacredReader,
  SpeechPart,
  formatFirstReadingIntro,
  formatGospelIntro,
  formatResponsorialPsalmForSpeech,
} from '../../utils/speech';
import { getSaintForDate } from '../../data/saints';
import { ROSARY_MYSTERY_SETS } from '../../data/rosary';
import { DIVINE_MERCY_DECADE_PRAYERS, DIVINE_MERCY_OPENING_PRAYERS } from '../../data/divineMercy';
import { CURATED_CATHOLIC_RADIO_STATIONS } from '../../data/catholicRadio';
import { HOLY_MASS_LIVESTREAMS } from '../../data/holyMassLiveStreams';
import { EwtnLiveVideoPlayer } from '../EwtnLiveVideoPlayer';
import { RosaryAndChapletIcon } from '../SanctumIcons';
import { DashboardWidgetHeight, DashboardWidgetSize } from '../../data/dailyDashboardWidgets';
import {
  getDivineOfficeHour,
  getIdealDivineOfficeHour,
  OfficeHourKey,
} from '../../data/divineOffice';
import { toCurvedQuotes } from '../../utils/typography';
import divineMercyImg from '../../assets/images/divine_mercy_banner_40.jpg';
import divineOfficeBannerImg from '../../assets/images/divine_office_banner_40.jpg';
import massReadingsBannerImg from '../../assets/images/mass_readings_banner_40.jpg';
import catholicRadioBannerImg from '../../assets/images/catholic_radio_banner_40.jpg';
import lancianoMonstranceImg from '../../assets/images/lanciano_monstrance_centered_1796669562966.jpg';
import holyMassLiveBannerImg from '../../assets/images/vatican_english_bible_mass_1796473831961.jpg';

export interface DashboardBannerConfig {
  imageSrc?: string;
  imageAlt?: string;
  imageClassName?: string;
  imageWrapperClassName?: string;
  customMedia?: React.ReactNode;
  bgClassName?: string;
  borderClassName?: string;
  tone?: 'dark' | 'light-marian' | 'slate-marian' | 'crimson';
  showLiveDot?: boolean;
}

/* ============================================================================
   SHARED WIDGET CARD SHELL (Anti-Slop Sacred Editorial Frame)
   ============================================================================ */
export interface DashboardCardShellProps {
  kicker: string;
  title: React.ReactNode;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  isEditing?: boolean;
  isDragging?: boolean;
  isDropTarget?: boolean;
  isAnyDragging?: boolean;
  size?: DashboardWidgetSize;
  height?: DashboardWidgetHeight;
  canMovePrev?: boolean;
  canMoveNext?: boolean;
  onMovePrev?: () => void;
  onMoveNext?: () => void;
  onCycleSize?: () => void;
  onToggleHeight?: () => void;
  onHide?: () => void;
  onHandleDragStart?: (e: React.DragEvent<HTMLElement>) => void;
  onHandleDragEnd?: () => void;
  headerRight?: React.ReactNode;
  banner?: DashboardBannerConfig;
  children: React.ReactNode;
}

export const DashboardCardShell: React.FC<DashboardCardShellProps> = ({
  kicker,
  title,
  subtitle,
  actionLabel,
  onAction,
  isEditing = false,
  isDragging = false,
  isDropTarget = false,
  isAnyDragging = false,
  size = 'third',
  height = 'full',
  canMovePrev = false,
  canMoveNext = false,
  onMovePrev,
  onMoveNext,
  onCycleSize,
  onToggleHeight,
  onHide,
  onHandleDragStart,
  onHandleDragEnd,
  headerRight,
  banner,
  children,
}) => {
  const sizeLabel = size === 'full' ? 'Full' : size === 'half' ? '1/2' : '1/3';
  const heightLabel =
    height === 'double' ? '2× V' : height === 'half' ? '1/2 V' : '1× V';
  const isHalfVertical = height === 'half';

  const handleGripDragStart = (e: React.DragEvent<HTMLElement>) => {
    if (!onHandleDragStart) return;
    e.stopPropagation();
    const card = e.currentTarget.closest('[data-widget-card]');
    if (card && e.dataTransfer) {
      e.dataTransfer.setDragImage(card, 24, 24);
    }
    onHandleDragStart(e);
  };

  return (
    <article
      className={`h-full w-full min-w-0 overflow-hidden rounded-xl bg-white/95 border transition-all duration-150 flex flex-col shadow-[0_8px_28px_rgba(38,22,12,0.10)] ${
        isDropTarget
          ? 'border-[#8A6522] ring-2 ring-[#8A6522] ring-offset-2 ring-offset-[#F7F2EC] shadow-[0_14px_34px_rgba(138,101,34,0.22)]'
          : isDragging
          ? 'opacity-50 scale-[0.985] border-[#8A6522] ring-2 ring-[#8A6522]/40'
          : isEditing
          ? 'border-[#8A6522]/75 ring-1 ring-[#8A6522]/25'
          : 'border-[#DCCFC2]/90 hover:border-[#8D81AC]/90'
      }`}
    >
      {/* Edit Layout Bar (only shown while customizing on canvas) */}
      {isEditing && (
        <div className="shrink-0 px-3.5 py-2 border-b border-[#EAE5D8] bg-[#FAF8F3] rounded-t-xl flex items-center justify-between gap-2 text-xs">
          <span
            draggable={Boolean(onHandleDragStart)}
            onDragStart={handleGripDragStart}
            onDragEnd={() => onHandleDragEnd?.()}
            title="Drag to reorder widget"
            className="inline-flex items-center gap-1.5 font-cinzel text-[10px] font-bold uppercase tracking-[0.14em] text-[#8A6522] truncate cursor-grab active:cursor-grabbing select-none py-0.5 pr-1"
          >
            <GripVertical className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Drag or Arrange</span>
          </span>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onMovePrev}
              disabled={!canMovePrev}
              title="Move earlier"
              className="p-1.5 rounded-md text-[#2C190E] hover:bg-indigo-100/80 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onMoveNext}
              disabled={!canMoveNext}
              title="Move later"
              className="p-1.5 rounded-md text-[#2C190E] hover:bg-indigo-100/80 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onCycleSize}
              title="Cycle widget width (1/3, 1/2, Full)"
              className="px-2 py-1 rounded-md text-[11px] font-cinzel font-bold text-[#2C190E] hover:bg-indigo-100/80 flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
            >
              <Maximize2 className="w-3 h-3 text-[#8A6522]" />
              <span className="tabular-nums">{sizeLabel}</span>
            </button>
            {onToggleHeight && (
              <button
                type="button"
                onClick={onToggleHeight}
                title="Cycle vertical height (1× V, 2× V, 1/2 V)"
                className={`px-2 py-1 rounded-md text-[10.5px] font-cinzel font-bold flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap tabular-nums ${
                  height !== 'full'
                    ? 'bg-[#3A2113] text-white'
                    : 'text-[#2C190E] hover:bg-indigo-100/80'
                }`}
              >
                <ArrowUpDown className="w-3 h-3 shrink-0" />
                <span>{heightLabel}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onHide}
              title="Hide widget from dashboard"
              className="p-1.5 rounded-md text-slate-500 hover:text-rose-700 hover:bg-rose-50 cursor-pointer transition-colors"
            >
              <EyeOff className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Widget Header — Miniature counterpart of the main feature banner */}
      {(() => {
        const tone = banner?.tone || 'dark';
        const isLightMarian = tone === 'light-marian';
        const isSlateMarian = tone === 'slate-marian';
        const isCrimson = tone === 'crimson';

        const headerSurfaceClass = banner
          ? isLightMarian
            ? 'bg-gradient-to-br from-[#EAF3FC] via-[#DCEBF8] to-[#D5E6F7] border-[#BFD4EA]/90 text-stone-900'
            : isSlateMarian
            ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-slate-700/80 text-[#F9F6F0]'
            : isCrimson
            ? 'bg-gradient-to-r from-[#450A0A] via-[#240B0C] to-[#121619] border-red-900/50 text-white'
            : `${banner.bgClassName || 'bg-[#1C120C]'} ${banner.borderClassName || 'border-amber-500/30'} text-stone-100`
          : 'border-[#EFE8E0]';

        const scrimClass = isLightMarian
          ? 'bg-gradient-to-r from-[#EAF3FC] via-[#DCEBF8]/78 to-transparent'
          : isCrimson
          ? 'bg-gradient-to-r from-[#450A0A]/92 via-[#240B0C]/62 to-transparent'
          : 'bg-gradient-to-r from-[#1C120C]/92 via-[#1C120C]/58 to-transparent';

        const maskStyle = isLightMarian
          ? 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.72) 10%, black 22%)'
          : 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.82) 8%, black 18%)';

        const gripClass = !banner
          ? 'text-slate-400 hover:text-[#8A6522] hover:bg-[#FAF8F3]'
          : isLightMarian
          ? 'text-[#172B69]/65 hover:text-[#172B69] hover:bg-white/60'
          : isSlateMarian
          ? 'text-[#DFD5C3]/75 hover:text-white hover:bg-white/10'
          : 'text-amber-200/75 hover:text-amber-100 hover:bg-white/10';

        const kickerClass = !banner
          ? 'text-[#8A6522]'
          : isLightMarian
          ? 'text-[#172B69]'
          : isSlateMarian
          ? 'text-[#DFD5C3]'
          : 'text-amber-300/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]';

        const titleClass = !banner
          ? 'text-[#2C190E]'
          : isLightMarian
          ? 'text-[#172B69]'
          : isSlateMarian
          ? 'text-[#F9F6F0] drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]'
          : 'text-amber-100 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]';

        const subtitleClass = !banner
          ? 'text-slate-600'
          : isLightMarian
          ? 'text-slate-700'
          : isSlateMarian
          ? 'text-[#DFD5C3]/85'
          : 'text-amber-100/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]';

        const actionBtnClass = !banner
          ? 'text-[#3A2113] hover:text-[#8A6522] px-1 py-0.5'
          : isLightMarian
          ? 'bg-white/80 hover:bg-white border border-[#BFD4EA] text-[#172B69] px-2 py-1 rounded-md shadow-xs backdrop-blur-[2px]'
          : isSlateMarian
          ? 'bg-slate-900/75 hover:bg-slate-700 border border-slate-500/70 text-[#EAE2D3] px-2 py-1 rounded-md backdrop-blur-[2px]'
          : 'bg-black/50 hover:bg-black/75 border border-amber-300/40 text-amber-100 px-2 py-1 rounded-md backdrop-blur-[2px]';

        const hasRightMedia = Boolean(banner && (banner.imageSrc || banner.customMedia));

        return (
          <div
            className={`relative overflow-hidden shrink-0 border-b flex items-stretch justify-between ${headerSurfaceClass} ${
              isHalfVertical
                ? 'h-[64px]'
                : 'h-[88px]'
            }`}
          >
            {/* Ambient Glows for Marian Banners */}
            {isLightMarian && (
              <>
                <div className="pointer-events-none absolute -top-10 -left-10 w-44 h-44 rounded-full bg-sky-300/45 blur-2xl z-0" aria-hidden="true" />
                <div className="pointer-events-none absolute -bottom-10 -right-8 w-36 h-28 rounded-full bg-amber-200/35 blur-2xl z-0" aria-hidden="true" />
              </>
            )}
            {isSlateMarian && (
              <div className="pointer-events-none absolute -right-8 -bottom-8 w-44 h-28 bg-[#EAE2D3]/15 rounded-full blur-2xl z-0" aria-hidden="true" />
            )}

            {/* Right-Side Miniature Counterpart Banner Media — 100% uncovered */}
            {banner?.customMedia ? (
              <div
                className="pointer-events-none select-none absolute inset-y-0 right-0 w-[40%] overflow-hidden z-0 flex items-center"
                style={{ maskImage: maskStyle, WebkitMaskImage: maskStyle }}
                aria-hidden="true"
              >
                {banner.customMedia}
              </div>
            ) : (
              banner?.imageSrc && (
                <div
                  className={`pointer-events-none select-none absolute inset-y-0 right-0 w-[40%] overflow-hidden z-0 ${
                    banner.imageWrapperClassName || ''
                  }`}
                  aria-hidden="true"
                >
                  <img
                    src={banner.imageSrc}
                    alt={banner.imageAlt || ''}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover brightness-[1.03] contrast-[1.04] ${
                      banner.imageClassName || 'object-center'
                    }`}
                    style={{ maskImage: maskStyle, WebkitMaskImage: maskStyle }}
                  />
                </div>
              )
            )}

            {/* Subtle left-edge blend scrim — never darkens or covers the photo */}
            {hasRightMedia && (
              <div
                className={`pointer-events-none absolute inset-y-0 left-0 w-[62%] z-0 ${scrimClass}`}
                aria-hidden="true"
              />
            )}

            {/* Left Column: Clean title & subtitle, zero buttons covering the banner */}
            <div
              className={`relative z-10 min-w-0 flex items-center ${
                hasRightMedia
                  ? 'w-[60%] max-w-[60%] pr-2'
                  : 'w-full flex-1'
              } ${
                isHalfVertical
                  ? 'px-3.5 py-2'
                  : 'px-4 sm:px-5 py-3'
              }`}
            >
              <div className="flex items-start gap-1.5 min-w-0 w-full">
                {onHandleDragStart && (
                  <span
                    draggable
                    onDragStart={handleGripDragStart}
                    onDragEnd={() => onHandleDragEnd?.()}
                    title="Drag to reorder widget"
                    aria-label="Drag to reorder widget"
                    className={`mt-0.5 -ml-1 p-0.5 rounded cursor-grab active:cursor-grabbing shrink-0 select-none transition-colors ${gripClass}`}
                  >
                    <GripVertical className="w-3.5 h-3.5" />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <div
                    className={`font-cinzel text-[9.5px] font-bold tracking-[0.15em] uppercase leading-tight truncate flex items-center gap-1.5 ${kickerClass}`}
                  >
                    {banner?.showLiveDot && (
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse shrink-0" />
                    )}
                    <span className="truncate">{kicker}</span>
                  </div>
                  <h3
                    className={`font-serif font-bold leading-snug mt-0.5 truncate ${titleClass} ${
                      isHalfVertical ? 'text-[15.5px] sm:text-[16.5px]' : 'text-[17px] sm:text-[18px]'
                    }`}
                  >
                    {title}
                  </h3>
                  {!isHalfVertical && subtitle && (
                    <p className={`font-serif text-[11.5px] mt-0.5 truncate ${subtitleClass}`}>
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Widget Body */}
      <div
        className={`flex-1 flex flex-col min-h-0 overflow-y-auto sanctum-visible-scrollbar ${
          isHalfVertical
            ? 'px-4 py-2.5'
            : 'p-4 sm:p-5'
        } ${isAnyDragging ? 'pointer-events-none select-none' : ''}`}
      >
        {children}
      </div>

      {/* Widget Footer — All banner controls & action links live cleanly at the bottom */}
      {(headerRight || (actionLabel && onAction)) && (
        <div
          className={`shrink-0 border-t border-[#EFE8E0] bg-[#FAF8F3] flex items-center justify-between gap-2 ${
            isHalfVertical ? 'px-3.5 py-1.5' : 'px-4 sm:px-5 py-2'
          }`}
        >
          <div className="flex items-center flex-wrap gap-1.5 min-w-0">
            {headerRight}
          </div>
          {actionLabel && onAction && (
            <button
              type="button"
              onClick={onAction}
              className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#DCCFC2] bg-white hover:bg-[#3A2113] hover:border-[#3A2113] text-[#2C190E] hover:text-white text-[10.5px] font-cinzel font-bold tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6522]/50"
            >
              <span>{actionLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </article>
  );
};

/* ============================================================================
   WIDGET 1: DAILY MASS READINGS PLAYER
   ============================================================================ */
type MassPartKey = 'first' | 'psalm' | 'second' | 'gospel';

interface MassReadingsPlayerWidgetProps {
  reading: MassReading;
  activeAudioSource: string | null;
  onClaimAudio: (sourceId: string) => void;
  onReleaseAudio: (sourceId: string) => void;
  onOpenFullReadings: () => void;
  shellProps: Omit<DashboardCardShellProps, 'kicker' | 'title' | 'subtitle' | 'actionLabel' | 'onAction' | 'children'>;
}

export const MassReadingsPlayerWidget: React.FC<MassReadingsPlayerWidgetProps> = ({
  reading,
  activeAudioSource,
  onClaimAudio,
  onReleaseAudio,
  onOpenFullReadings,
  shellProps,
}) => {
  const AUDIO_ID = 'widget-mass-readings';
  const [selectedPart, setSelectedPart] = useState<MassPartKey>('first');
  const [isPaused, setIsPaused] = useState(false);
  const [activeSpokenLabel, setActiveSpokenLabel] = useState<string | null>(null);

  const isPlayingHere = activeAudioSource === AUDIO_ID;

  // Reset part when date/reading changes
  useEffect(() => {
    if (selectedPart === 'second' && !reading.secondReading) {
      setSelectedPart('first');
    }
  }, [reading, selectedPart]);

  const buildParts = (partKey: MassPartKey): SpeechPart[] => {
    const parts: SpeechPart[] = [];
    const addFirst = () => {
      parts.push({
        id: 'first-reading',
        title: `First Reading · ${reading.firstReading.citation}`,
        text: `${formatFirstReadingIntro(reading.firstReading.citation)} ${reading.firstReading.text} The word of the Lord. Thanks be to God.`,
        gender: 'female',
      });
    };
    const addPsalm = () => {
      parts.push({
        id: 'psalm',
        title: `Responsorial Psalm · ${reading.responsorialPsalm.citation}`,
        text: formatResponsorialPsalmForSpeech(reading.responsorialPsalm),
        gender: 'female',
      });
    };
    const addSecond = () => {
      if (!reading.secondReading) return;
      parts.push({
        id: 'second-reading',
        title: `Second Reading · ${reading.secondReading.citation}`,
        text: `The second reading is taken from ${reading.secondReading.citation}. ${reading.secondReading.text} The word of the Lord. Thanks be to God.`,
        gender: 'female',
      });
    };
    const addGospel = () => {
      parts.push({
        id: 'gospel',
        title: `Holy Gospel · ${reading.gospel.citation}`,
        text: `${formatGospelIntro(reading.gospel.citation)} ${reading.gospel.text} The Gospel of the Lord. Praise to you, Lord Jesus Christ.`,
        gender: 'male',
      });
    };

    if (partKey === 'first') {
      addFirst();
    } else if (partKey === 'psalm') {
      addPsalm();
    } else if (partKey === 'second') {
      addSecond();
    } else if (partKey === 'gospel') {
      addGospel();
    }

    return parts;
  };

  const handlePlay = (partOverride?: MassPartKey) => {
    const targetPart = partOverride ?? selectedPart;
    if (partOverride) setSelectedPart(partOverride);

    if (isPlayingHere && !partOverride && isPaused) {
      SacredReader.resume();
      setIsPaused(false);
      return;
    }

    const parts = buildParts(targetPart);
    if (parts.length === 0) return;

    onClaimAudio(AUDIO_ID);
    setIsPaused(false);
    setActiveSpokenLabel(parts[0].title || 'Proclaiming Mass Readings');

    SacredReader.speakLiturgicalSequence(
      parts,
      () => {
        setIsPaused(false);
        setActiveSpokenLabel(null);
        onReleaseAudio(AUDIO_ID);
      },
      (part) => {
        setActiveSpokenLabel(part.title || null);
      }
    );
  };

  const handlePauseToggle = () => {
    if (!isPlayingHere) {
      handlePlay();
      return;
    }
    if (isPaused) {
      SacredReader.resume();
      setIsPaused(false);
    } else {
      SacredReader.pause();
      setIsPaused(true);
    }
  };

  const handleStop = () => {
    SacredReader.stop();
    setIsPaused(false);
    setActiveSpokenLabel(null);
    onReleaseAudio(AUDIO_ID);
  };

  const previewInfo = useMemo(() => {
    if (selectedPart === 'first') {
      return {
        label: 'First Reading',
        citation: reading.firstReading.citation,
        text: reading.firstReading.text,
      };
    }
    if (selectedPart === 'psalm') {
      return {
        label: 'Responsorial Psalm',
        citation: reading.responsorialPsalm.citation,
        text: [
          `R. ${reading.responsorialPsalm.antiphon}`,
          ...reading.responsorialPsalm.verses,
        ]
          .filter(Boolean)
          .join('\n\n'),
      };
    }
    if (selectedPart === 'second' && reading.secondReading) {
      return {
        label: 'Second Reading',
        citation: reading.secondReading.citation,
        text: reading.secondReading.text,
      };
    }
    return {
      label: 'Holy Gospel',
      citation: reading.gospel.citation,
      text: reading.gospel.text,
    };
  }, [reading, selectedPart]);

  const partOptions: { id: MassPartKey; label: string }[] = [
    { id: 'first', label: '1st Reading' },
    { id: 'psalm', label: 'Psalm' },
    ...(reading.secondReading ? [{ id: 'second' as MassPartKey, label: '2nd Reading' }] : []),
    { id: 'gospel', label: 'Gospel' },
  ];

  return (
    <DashboardCardShell
      {...shellProps}
      kicker="Liturgy of the Word"
      title={reading.liturgicalSeason}
      subtitle={`${reading.firstReading.citation} · ${reading.gospel.citation}`}
      actionLabel="Full Readings"
      onAction={onOpenFullReadings}
      banner={{
        imageSrc: massReadingsBannerImg,
        imageAlt: 'Daily Mass Readings',
        imageClassName: 'object-[50%_38%]',
      }}
    >
      <div
        className={
          shellProps.height === 'half'
            ? 'flex flex-col gap-3'
            : 'flex flex-col gap-3 flex-1 min-h-0'
        }
      >
        {/* Part Selector Bar — Equal upper (body pt-4 sm:pt-5) and lower (pb-4 sm:pb-5) spacing */}
        <div className="shrink-0 flex flex-wrap items-center gap-1 pb-3 border-b border-[#EFE8E0]">
          {partOptions.map((opt) => {
            const active = selectedPart === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSelectedPart(opt.id);
                  if (isPlayingHere) {
                    handlePlay(opt.id);
                  }
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-cinzel font-bold tracking-[0.06em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#3A2113] text-white'
                    : 'text-[#2C190E] hover:bg-amber-50/90'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Audio Player Bar */}
        <div className="shrink-0 flex items-center justify-between gap-3 pb-3 border-b border-[#EFE8E0]">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={handlePauseToggle}
              className="w-10 h-10 rounded-full bg-[#3A2113] hover:bg-[#21120A] text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors shadow-xs"
              aria-label={isPlayingHere && !isPaused ? 'Pause Mass readings' : 'Play Mass readings'}
            >
              {isPlayingHere && !isPaused ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>
            {isPlayingHere && (
              <button
                type="button"
                onClick={handleStop}
                className="w-9 h-9 rounded-full border border-[#DCCFC2] hover:bg-slate-100 text-[#2C190E] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                aria-label="Stop Mass readings"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
              </button>
            )}
            <div className="min-w-0">
              <div className="font-cinzel text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8A6522] truncate">
                {isPlayingHere
                  ? isPaused
                    ? 'Paused'
                    : 'Now Proclaiming'
                  : 'Audio Proclamation'}
              </div>
              <div className="font-serif text-sm font-semibold text-[#2C190E] truncate">
                {activeSpokenLabel || `${previewInfo.label} · ${previewInfo.citation}`}
              </div>
            </div>
          </div>
        </div>

        {/* Complete Reading Text (Scrollable to End) */}
        <div
          className={
            shellProps.height === 'half'
              ? 'space-y-1.5'
              : 'space-y-1.5 flex-1 min-h-0 overflow-y-auto pr-2 sanctum-visible-scrollbar'
          }
        >
          <div className="flex items-baseline justify-between gap-2 text-xs">
            <span className="font-cinzel font-bold uppercase tracking-[0.12em] text-[#3A2113]">
              {previewInfo.label}
            </span>
            <span className="font-serif italic text-[#8A6522] tabular-nums">
              {previewInfo.citation}
            </span>
          </div>
          <p className="font-serif text-[15.5px] text-slate-700 leading-relaxed whitespace-pre-line">
            {previewInfo.text}
          </p>
        </div>
      </div>
    </DashboardCardShell>
  );
};

/* ============================================================================
   WIDGET 2: EWTN TV, RADIO & PERPETUAL ADORATION PLAYER
   ============================================================================ */
type EwtnMediaTab = 'tv' | 'radio' | 'adoration';

interface EwtnMediaWidgetProps {
  currentRadioStation: CatholicRadioStation | null;
  radioStatus: 'idle' | 'connecting' | 'playing' | 'paused' | 'error';
  radioMuted: boolean;
  onSelectRadioStation: (station: CatholicRadioStation) => void;
  onToggleRadioMute: () => void;
  onOpenAdoration: () => void;
  onOpenHolyMassLive: () => void;
  shellProps: Omit<DashboardCardShellProps, 'kicker' | 'title' | 'subtitle' | 'actionLabel' | 'onAction' | 'children'>;
}

const ADORATION_CHAPELS = [
  {
    id: 'ewtn-chapel',
    label: 'EWTN Irondale',
    title: 'Live Eucharistic Adoration 24/7 · EWTN Chapel',
    embedUrl: 'https://www.youtube.com/embed/GBns1m4S1Xk?autoplay=1&rel=0',
    portalUrl: 'https://www.ewtn.com/tv/watch-live',
    thumbnail: 'https://i.ytimg.com/vi/GBns1m4S1Xk/hqdefault.jpg',
  },
  {
    id: 'st-benedict',
    label: "St. Benedict's",
    title: "St. Benedict's Perpetual Adoration Shrine · 24/7",
    embedUrl: 'https://www.youtube.com/embed/qz8YE61BoXM?autoplay=1&rel=0',
    portalUrl: 'https://www.youtube.com/watch?v=qz8YE61BoXM',
    thumbnail: 'https://i.ytimg.com/vi/qz8YE61BoXM/hqdefault.jpg',
  },
  {
    id: 'niepokalanow',
    label: 'Niepokalanów',
    title: 'World Center of Prayer for Peace · EWTN Polska',
    embedUrl: 'https://www.youtube.com/embed/Orc7lHFSqNY?autoplay=1&rel=0',
    portalUrl: 'https://ewtn.pl/adoracja-na-zywo/',
    thumbnail: 'https://i.ytimg.com/vi/Orc7lHFSqNY/hqdefault.jpg',
  },
];

export const EwtnMediaWidget: React.FC<EwtnMediaWidgetProps> = ({
  currentRadioStation,
  radioStatus,
  radioMuted,
  onSelectRadioStation,
  onToggleRadioMute,
  onOpenAdoration,
  onOpenHolyMassLive,
  shellProps,
}) => {
  const [mediaTab, setMediaTab] = useState<EwtnMediaTab>('tv');
  const [isTvStreaming, setIsTvStreaming] = useState(false);
  const [startTvFullscreen, setStartTvFullscreen] = useState(false);
  const [isAdorationStreaming, setIsAdorationStreaming] = useState(false);
  const [tvChannelIndex, setTvChannelIndex] = useState(0);
  const [adorationIndex, setAdorationIndex] = useState(0);

  const tvChannels = useMemo(() => {
    const preferredIds = ['ewtn-daily-mass-live', 'ewtn-papal-mass-live', 'vatican-papal-mass-live'];
    const found = preferredIds
      .map((id) => HOLY_MASS_LIVESTREAMS.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
    return found.length > 0 ? found : HOLY_MASS_LIVESTREAMS.slice(0, 3);
  }, []);

  const ewtnRadioStations = useMemo(() => {
    const ewtn = CURATED_CATHOLIC_RADIO_STATIONS.filter(
      (s) => s.id.includes('ewtn') || s.name.toLowerCase().includes('ewtn')
    );
    return ewtn.length > 0 ? ewtn : CURATED_CATHOLIC_RADIO_STATIONS.slice(0, 2);
  }, []);

  const activeTv = tvChannels[tvChannelIndex] || tvChannels[0];
  const activeAdoration = ADORATION_CHAPELS[adorationIndex] || ADORATION_CHAPELS[0];
  const primaryEwtnRadio = ewtnRadioStations[0];
  const isEwtnRadioActive =
    currentRadioStation &&
    ewtnRadioStations.some((st) => st.id === currentRadioStation.id) &&
    (radioStatus === 'playing' || radioStatus === 'connecting');

  return (
    <DashboardCardShell
      {...shellProps}
      kicker="Live Broadcasts"
      title="EWTN TV, Radio & Perpetual Adoration"
      subtitle="Live Television · Global Catholic Radio · 24/7 Blessed Sacrament"
      actionLabel={mediaTab === 'adoration' ? 'Open Chapel' : 'All Streams'}
      onAction={mediaTab === 'adoration' ? onOpenAdoration : onOpenHolyMassLive}
      banner={{
        imageSrc: lancianoMonstranceImg,
        imageAlt: 'Eucharistic Adoration Monstrance',
        imageClassName: 'object-[50%_30%]',
        bgClassName: 'bg-gradient-to-r from-stone-900 via-[#1C120C] to-stone-900',
        showLiveDot: true,
      }}
    >
      <div className="flex flex-col gap-3 flex-1">
        {/* 3-Mode Switcher */}
        <div className="flex items-center gap-1 border-b border-[#EFE8E0] pb-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'tv' as EwtnMediaTab, label: 'EWTN TV' },
            { id: 'radio' as EwtnMediaTab, label: 'EWTN Radio' },
            { id: 'adoration' as EwtnMediaTab, label: 'Perpetual Adoration' },
          ].map((tab) => {
            const active = mediaTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMediaTab(tab.id)}
                className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-cinzel font-bold tracking-[0.06em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#3A2113] text-white'
                    : 'text-[#2C190E] hover:bg-amber-50/90'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: EWTN TV */}
        {mediaTab === 'tv' && activeTv && (
          <div className="flex flex-col gap-2.5 flex-1">
            <div className="relative w-full aspect-[16/9] max-h-[210px] rounded-lg overflow-hidden bg-[#141126] border border-[#DCCFC2]/70">
              {isTvStreaming ? (
                <EwtnLiveVideoPlayer
                  key={`${activeTv.id}-${startTvFullscreen ? 'fs' : 'inline'}`}
                  embedUrl={`${activeTv.videoEmbedUrl}?autoplay=1&rel=0`}
                  title={activeTv.name}
                  subtitle={activeTv.sanctuary}
                  portalUrl={activeTv.fallbackStreamUrl || activeTv.youtubeLiveUrl}
                  autoPlay={true}
                  fillParent={true}
                  startFullscreen={startTvFullscreen}
                />
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setStartTvFullscreen(false);
                      setIsTvStreaming(true);
                    }}
                    className="group relative w-full h-full block text-left cursor-pointer"
                  >
                    <img
                      src={activeTv.thumbnailUrl}
                      alt={activeTv.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141126]/90 via-[#141126]/35 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-white/95 text-[#2C190E] group-hover:scale-105 transition-transform flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                    <div className="absolute bottom-2.5 left-3 right-3 text-white">
                      <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300">
                        Click to Watch Live
                      </div>
                      <div className="font-serif text-sm font-bold leading-snug line-clamp-1">
                        {activeTv.name}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setStartTvFullscreen(true);
                      setIsTvStreaming(true);
                    }}
                    className="absolute top-2 right-2 z-20 p-2 rounded-md bg-black/65 hover:bg-amber-500 text-amber-200 hover:text-stone-950 border border-amber-400/50 cursor-pointer transition-colors shadow-md"
                    title="Full Screen"
                    aria-label="Watch EWTN TV in Full Screen"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {tvChannels.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setTvChannelIndex(idx);
                      setIsTvStreaming(true);
                    }}
                    className={`px-2 py-1 rounded text-[11px] font-serif cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                      tvChannelIndex === idx
                        ? 'bg-indigo-100/90 text-[#2C190E] font-semibold'
                        : 'text-slate-600 hover:text-[#2C190E] hover:bg-slate-100'
                    }`}
                  >
                    {idx === 0 ? 'EWTN Daily Mass' : idx === 1 ? 'EWTN Papal' : 'Vatican TV'}
                  </button>
                ))}
              </div>
              {isTvStreaming && (
                <button
                  type="button"
                  onClick={() => {
                    setIsTvStreaming(false);
                    setStartTvFullscreen(false);
                  }}
                  className="text-[11px] font-cinzel font-bold uppercase text-slate-500 hover:text-[#2C190E] cursor-pointer shrink-0"
                >
                  Stop
                </button>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: EWTN RADIO */}
        {mediaTab === 'radio' && primaryEwtnRadio && (
          <div className="flex flex-col justify-between gap-3 flex-1 py-1">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-cinzel text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A6522]">
                  {isEwtnRadioActive
                    ? radioStatus === 'connecting'
                      ? 'Connecting to EWTN Stream…'
                      : 'On Air · Live Audio'
                    : 'Global Catholic Radio Network'}
                </span>
                <button
                  type="button"
                  onClick={onToggleRadioMute}
                  className="p-1.5 rounded-md text-slate-600 hover:text-[#2C190E] hover:bg-slate-100 cursor-pointer"
                  aria-label={radioMuted ? 'Unmute radio' : 'Mute radio'}
                >
                  {radioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
              <p className="font-serif text-[15.5px] text-slate-700 leading-relaxed">
                Live teaching, daily Holy Mass audio, Holy Rosary, Divine Mercy Chaplet, and Catholic call-in broadcasts from EWTN Global Catholic Radio.
              </p>
            </div>

            <div className="divide-y divide-[#EFE8E0] border-t border-[#EFE8E0]">
              {ewtnRadioStations.slice(0, 3).map((station) => {
                const isThisActive =
                  currentRadioStation?.id === station.id &&
                  (radioStatus === 'playing' || radioStatus === 'connecting');
                return (
                  <div
                    key={station.id}
                    className="py-2.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="font-serif text-sm font-bold text-[#2C190E] truncate">
                        {station.name}
                      </div>
                      <div className="font-serif text-xs text-slate-500 truncate">
                        {station.city ? `${station.city}, ${station.country}` : station.country} · {station.language}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectRadioStation(station)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-cinzel font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors shrink-0 ${
                        isThisActive
                          ? 'bg-[#8A6522] text-white'
                          : 'bg-[#3A2113] hover:bg-[#21120A] text-white'
                      }`}
                    >
                      {isThisActive && radioStatus === 'connecting' ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : isThisActive ? (
                        <Pause className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current" />
                      )}
                      <span>{isThisActive ? 'Pause' : 'Listen'}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: PERPETUAL ADORATION */}
        {mediaTab === 'adoration' && activeAdoration && (
          <div className="flex flex-col gap-2.5 flex-1">
            <div className="relative w-full aspect-[16/9] max-h-[210px] rounded-lg overflow-hidden bg-[#141126] border border-[#DCCFC2]/70">
              {isAdorationStreaming ? (
                <EwtnLiveVideoPlayer
                  key={activeAdoration.id}
                  embedUrl={activeAdoration.embedUrl}
                  title={activeAdoration.title}
                  subtitle="24/7 Perpetual Eucharistic Adoration"
                  portalUrl={activeAdoration.portalUrl}
                  autoPlay={true}
                  fillParent={true}
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsAdorationStreaming(true)}
                  className="group relative w-full h-full block text-left cursor-pointer"
                >
                  <img
                    src={activeAdoration.thumbnail}
                    alt={activeAdoration.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141126]/90 via-[#141126]/30 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-white/95 text-[#8A6522] group-hover:scale-105 transition-transform flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300">
                      Enter 24/7 Silent Adoration
                    </div>
                    <div className="font-serif text-sm font-bold leading-snug line-clamp-1">
                      {activeAdoration.title}
                    </div>
                  </div>
                </button>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {ADORATION_CHAPELS.map((chapel, idx) => (
                  <button
                    key={chapel.id}
                    type="button"
                    onClick={() => {
                      setAdorationIndex(idx);
                      setIsAdorationStreaming(true);
                    }}
                    className={`px-2 py-1 rounded text-[11px] font-serif cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                      adorationIndex === idx
                        ? 'bg-indigo-100/90 text-[#2C190E] font-semibold'
                        : 'text-slate-600 hover:text-[#2C190E] hover:bg-slate-100'
                    }`}
                  >
                    {chapel.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onOpenAdoration}
                className="text-[11px] font-cinzel font-bold uppercase text-[#8A6522] hover:text-[#2C190E] cursor-pointer whitespace-nowrap shrink-0"
              >
                Full Chapel
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardCardShell>
  );
};

/* ============================================================================
   WIDGET 3: SAINT OF THE DAY BOX
   ============================================================================ */
interface SaintOfTheDayWidgetProps {
  currentDateStr: string;
  activeAudioSource: string | null;
  onClaimAudio: (sourceId: string) => void;
  onReleaseAudio: (sourceId: string) => void;
  onOpenSaintView: () => void;
  shellProps: Omit<DashboardCardShellProps, 'kicker' | 'title' | 'subtitle' | 'actionLabel' | 'onAction' | 'children'>;
}

export const SaintOfTheDayWidget: React.FC<SaintOfTheDayWidgetProps> = ({
  currentDateStr,
  activeAudioSource,
  onClaimAudio,
  onReleaseAudio,
  onOpenSaintView,
  shellProps,
}) => {
  const AUDIO_ID = 'widget-saint-of-the-day';
  const [imgError, setImgError] = useState(false);

  const saint = useMemo(() => {
    const [, monthRaw, dayRaw] = currentDateStr.split('-');
    const month = parseInt(monthRaw || '11', 10) || 11;
    const day = parseInt(dayRaw || '29', 10) || 29;
    return getSaintForDate(month, day);
  }, [currentDateStr]);

  useEffect(() => {
    setImgError(false);
  }, [saint.id]);

  const isPlayingHere = activeAudioSource === AUDIO_ID;

  const handleToggleAudio = () => {
    if (isPlayingHere) {
      SacredReader.stop();
      onReleaseAudio(AUDIO_ID);
      return;
    }
    onClaimAudio(AUDIO_ID);
    const spoken = `Saint of the Day for ${saint.feastDate}: ${saint.name}, ${saint.title}. ${saint.biography} Prayer: ${saint.prayer}`;
    SacredReader.speak(spoken, () => onReleaseAudio(AUDIO_ID));
  };

  return (
    <DashboardCardShell
      {...shellProps}
      kicker={`Saint of the Day · ${saint.feastDate}`}
      title={
        <>
          <span>{saint.name}</span>
          {saint.birthYear && saint.deathYear && (
            <span className="ml-1.5 font-serif text-[11.5px] font-normal text-amber-200/80 tabular-nums">
              {saint.birthYear}–{saint.deathYear}
            </span>
          )}
        </>
      }
      subtitle={saint.title}
      actionLabel="Biography"
      onAction={onOpenSaintView}
      banner={{
        imageSrc: '/assets/aistudio/DOCTORS_OF_THE_CHURCH_626e581b.jpg',
        imageAlt: 'Doctors of the Church gathered with their sacred works',
        imageClassName: 'object-[50%_14%] brightness-[1.05] contrast-[1.04]',
        bgClassName: 'bg-gradient-to-r from-[#1C1511] via-[#19120E] to-[#130E0A]',
      }}
    >
      <div
        className={
          shellProps.height === 'half'
            ? 'flex flex-col gap-3'
            : 'flex flex-col gap-3 flex-1 min-h-0'
        }
      >
        <div
          className={
            shellProps.height === 'half'
              ? 'space-y-3'
              : 'flex-1 min-h-0 overflow-y-auto pr-2 sanctum-visible-scrollbar space-y-3'
          }
        >
          <div className="flex items-start gap-3.5">
            {saint.imageUrl && !imgError ? (
              <img
                src={saint.imageUrl}
                alt={saint.name}
                onError={() => setImgError(true)}
                className="w-20 h-24 rounded-lg object-cover object-top border border-[#DCCFC2] shrink-0 bg-indigo-950/5"
              />
            ) : (
              <div className="w-20 h-24 rounded-lg border border-[#DCCFC2] bg-[#F7F2EC] text-[#8A6522] flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
            )}
            <div className="min-w-0 space-y-1.5">
              {saint.patronage.length > 0 && (
                <p className="font-serif text-[12px] text-slate-500 leading-snug">
                  <span className="font-cinzel text-[10px] font-bold uppercase tracking-[0.08em] text-[#8A6522] mr-1">
                    Patron of
                  </span>
                  {saint.patronage.join(', ')}
                </p>
              )}
              <p className="font-serif text-[15px] text-slate-700 leading-relaxed whitespace-pre-line">
                {saint.biography}
              </p>
            </div>
          </div>

          {saint.quote?.text && (
            <p className="font-serif italic text-[14.5px] text-[#3A2113] leading-relaxed pt-2.5 border-t border-[#EFE8E0]">
              “{saint.quote.text}”
            </p>
          )}

          {saint.prayer && (
            <div className="pt-2.5 border-t border-[#EFE8E0] space-y-1">
              <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.12em] text-[#8A6522]">
                Prayer
              </div>
              <p className="font-serif text-[14.5px] text-slate-700 leading-relaxed whitespace-pre-line">
                {saint.prayer}
              </p>
            </div>
          )}
        </div>

        <div className="shrink-0 pt-2 border-t border-[#EFE8E0] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleToggleAudio}
            className="inline-flex items-center gap-1.5 text-xs font-cinzel font-bold uppercase tracking-[0.08em] text-[#3A2113] hover:text-[#8A6522] cursor-pointer transition-colors"
          >
            {isPlayingHere ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current text-[#8A6522]" />
                <span>Stop Reading</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#8A6522]" />
                <span>Listen to Biography</span>
              </>
            )}
          </button>
        </div>
      </div>
    </DashboardCardShell>
  );
};

/* ============================================================================
   WIDGET 4: CHAPLET & HOLY ROSARY WIDGET
   ============================================================================ */
interface ChapletRosaryWidgetProps {
  currentDateStr: string;
  activeAudioSource: string | null;
  onClaimAudio: (sourceId: string) => void;
  onReleaseAudio: (sourceId: string) => void;
  onOpenRosaryView: () => void;
  shellProps: Omit<DashboardCardShellProps, 'kicker' | 'title' | 'subtitle' | 'actionLabel' | 'onAction' | 'children'>;
}

function getRosaryMysteryForDateStr(dateStr: string): RosaryMysteryGroup {
  const [y, m, d] = dateStr.split('-').map((n) => parseInt(n, 10));
  const dt = new Date(y || 2026, (m || 11) - 1, d || 29);
  const dow = dt.getDay(); // 0 Sun, 1 Mon, 2 Tue, 3 Wed, 4 Thu, 5 Fri, 6 Sat
  if (dow === 1 || dow === 6) return 'Joyful';
  if (dow === 2 || dow === 5) return 'Sorrowful';
  if (dow === 4) return 'Luminous';
  // Sundays in Advent (late Nov - Dec 24) traditionally pray Joyful
  if (dow === 0 && (m === 12 || (m === 11 && d >= 27))) return 'Joyful';
  return 'Glorious';
}

export const ChapletRosaryWidget: React.FC<ChapletRosaryWidgetProps> = ({
  currentDateStr,
  activeAudioSource,
  onClaimAudio,
  onReleaseAudio,
  onOpenRosaryView,
  shellProps,
}) => {
  const AUDIO_ID = 'widget-chaplet-rosary';
  const [devotion, setDevotion] = useState<'rosary' | 'chaplet'>('chaplet');
  const todayMysteryType = useMemo(() => getRosaryMysteryForDateStr(currentDateStr), [currentDateStr]);
  const [selectedMysteryType, setSelectedMysteryType] = useState<RosaryMysteryGroup>(todayMysteryType);
  const [mysteryIdx, setMysteryIdx] = useState(0);
  const [rosaryBead, setRosaryBead] = useState(0); // 0 = Our Father, 1..10 = Hail Mary
  const [chapletDecade, setChapletDecade] = useState(1);
  const [chapletBead, setChapletBead] = useState(0); // 0 = Eternal Father, 1..10 = Sorrowful Passion

  useEffect(() => {
    setSelectedMysteryType(todayMysteryType);
    setMysteryIdx(0);
    setRosaryBead(0);
  }, [todayMysteryType]);

  const mysterySet = ROSARY_MYSTERY_SETS[selectedMysteryType];
  const activeMystery = mysterySet.mysteries[mysteryIdx] || mysterySet.mysteries[0];
  const isPlayingHere = activeAudioSource === AUDIO_ID;

  const handleListen = () => {
    if (isPlayingHere) {
      SacredReader.stop();
      onReleaseAudio(AUDIO_ID);
      return;
    }
    onClaimAudio(AUDIO_ID);
    const text =
      devotion === 'rosary'
        ? `${mysterySet.title}. Mystery ${activeMystery.number}: ${activeMystery.name}. ${activeMystery.scriptureText} ${activeMystery.meditation} Fruit of the Mystery: ${activeMystery.fruitOfTheMystery}.`
        : chapletBead === 0
          ? `Divine Mercy Chaplet, Decade ${chapletDecade}. ${DIVINE_MERCY_DECADE_PRAYERS.eternalFather}`
          : `Decade ${chapletDecade}, Bead ${chapletBead} of 10. ${DIVINE_MERCY_DECADE_PRAYERS.sorrowfulPassion}`;
    SacredReader.speak(text, () => onReleaseAudio(AUDIO_ID));
  };

  const handleAdvanceChapletBead = () => {
    if (chapletBead < 10) {
      setChapletBead(chapletBead + 1);
    } else if (chapletDecade < 5) {
      setChapletDecade(chapletDecade + 1);
      setChapletBead(0);
    } else {
      setChapletDecade(1);
      setChapletBead(0);
    }
  };

  return (
    <DashboardCardShell
      {...shellProps}
      kicker="Daily Marian & Mercy"
      title="Chaplet & Rosary"
      subtitle={
        devotion === 'rosary'
          ? `Today: ${mysterySet.title}`
          : '3:00 PM Hour of Mercy'
      }
      banner={
        devotion === 'rosary'
          ? {
              tone: 'light-marian',
              imageSrc: '/assets/aistudio/our_lady_medjugorje_banner_wide.jpg',
              imageAlt: 'Our Lady of Medjugorje, Queen of Peace',
              imageClassName: 'object-center',
            }
          : {
              tone: 'crimson',
              imageSrc: divineMercyImg,
              imageAlt: 'The Divine Mercy',
              imageClassName: 'object-top',
            }
      }
      actionLabel="Full Guide"
      onAction={onOpenRosaryView}
      headerRight={
        <div className="flex items-center gap-1 min-w-0">
          <button
            type="button"
            onClick={() => setDevotion('chaplet')}
            className={`px-2 py-1 rounded-md text-[10px] font-cinzel font-bold uppercase tracking-[0.05em] cursor-pointer transition-all border whitespace-nowrap ${
              devotion === 'chaplet'
                ? 'bg-[#6E1414] bg-gradient-to-b from-[#7F1D1D] via-[#651313] to-[#4A0B0B] text-amber-50 border-amber-300 shadow-xs'
                : 'bg-white text-[#6E1414] border-red-200 hover:bg-red-50'
            }`}
          >
            Divine Mercy
          </button>
          <button
            type="button"
            onClick={() => setDevotion('rosary')}
            className={`px-2 py-1 rounded-md text-[10px] font-cinzel font-bold uppercase tracking-[0.05em] cursor-pointer transition-all border whitespace-nowrap ${
              devotion === 'rosary'
                ? 'bg-[#172B69] bg-gradient-to-b from-[#1E3A8A] via-[#172B69] to-[#0F1E4D] text-amber-100 border-amber-300 shadow-xs'
                : 'bg-white text-[#172B69] border-[#BFD4EA] hover:bg-[#EAF3FC]'
            }`}
          >
            Holy Rosary
          </button>
        </div>
      }
    >
      <div className="flex flex-col gap-2.5 flex-1 justify-between">
        {/* Body */}
        {devotion === 'rosary' ? (
          <div className="space-y-3">
            {/* Compact Mystery Header (no duplicate image) */}
            <div className="space-y-2 pb-2.5 border-b border-[#DCE8F5]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-cinzel text-[10px] font-bold uppercase tracking-[0.13em] text-[#172B69] tabular-nums">
                  Mystery {activeMystery.number}/5 · {activeMystery.scriptureCitation}
                </span>
                <select
                  aria-label="Select Rosary Mystery Set"
                  value={selectedMysteryType}
                  onChange={(e) => {
                    setSelectedMysteryType(e.target.value as RosaryMysteryGroup);
                    setMysteryIdx(0);
                    setRosaryBead(0);
                  }}
                  className="text-[11px] font-serif font-medium text-[#172B69] bg-[#F3F8FD] hover:bg-[#EAF3FC] border border-[#BFD4EA] rounded-md px-2 py-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
                >
                  <option value="Joyful">Joyful Mysteries</option>
                  <option value="Sorrowful">Sorrowful Mysteries</option>
                  <option value="Glorious">Glorious Mysteries</option>
                  <option value="Luminous">Luminous Mysteries</option>
                </select>
              </div>

              <div className="flex items-start justify-between gap-2">
                <h4 className="font-serif text-[18px] font-bold text-[#172B69] leading-snug">
                  {activeMystery.name}
                </h4>
                <div className="flex items-center gap-1 shrink-0 pt-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMysteryIdx((prev) => (prev + 4) % 5);
                      setRosaryBead(0);
                    }}
                    aria-label="Previous mystery"
                    className="p-1 rounded-md bg-[#F3F8FD] hover:bg-[#DCEBF8] text-[#172B69] border border-[#BFD4EA] cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMysteryIdx((prev) => (prev + 1) % 5);
                      setRosaryBead(0);
                    }}
                    aria-label="Next mystery"
                    className="p-1 rounded-md bg-[#F3F8FD] hover:bg-[#DCEBF8] text-[#172B69] border border-[#BFD4EA] cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Marian Blue Interactive Bead Chain Cue */}
            <div className="px-3 py-2 rounded-lg bg-[#EAF3FC]/85 border border-[#BFD4EA]/90 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((dec) => {
                    const isCurrentDec = mysteryIdx === dec - 1;
                    return (
                      <button
                        key={dec}
                        type="button"
                        onClick={() => {
                          setMysteryIdx(dec - 1);
                          setRosaryBead(0);
                        }}
                        className={`px-1.5 py-0.5 rounded font-cinzel text-[9.5px] font-bold cursor-pointer transition-colors ${
                          isCurrentDec
                            ? 'bg-[#172B69] text-amber-100'
                            : 'text-[#172B69] hover:bg-blue-200/70'
                        }`}
                        title={`Decade ${dec}: ${mysterySet.mysteries[dec - 1]?.name}`}
                      >
                        D{dec}
                      </button>
                    );
                  })}
                </div>
                <span className="font-cinzel text-[10px] font-bold text-[#172B69] tabular-nums">
                  {rosaryBead === 0 ? 'Our Father' : `Hail Mary ${rosaryBead}/10`}
                </span>
              </div>
              <div className="flex items-center justify-center gap-1.5 pt-0.5">
                {/* Large Bead: Our Father */}
                <button
                  type="button"
                  onClick={() => setRosaryBead(0)}
                  aria-label="Our Father large bead"
                  title={`Decade ${mysteryIdx + 1}: Our Father (Large Bead)`}
                  className={`w-3.5 h-3.5 rounded-full cursor-pointer transition-all ${
                    rosaryBead === 0
                      ? 'bg-[#1E3A8A] scale-115 ring-2 ring-sky-400'
                      : 'bg-[#172B69]'
                  }`}
                />
                <div className="flex items-center gap-1">
                  {Array.from({ length: 10 }).map((_, i) => {
                    const beadNum = i + 1;
                    const isCurrent = rosaryBead === beadNum;
                    const isDone = rosaryBead > beadNum;
                    return (
                      <button
                        key={beadNum}
                        type="button"
                        onClick={() => setRosaryBead(beadNum)}
                        aria-label={`Hail Mary bead ${beadNum}`}
                        title={`Decade ${mysteryIdx + 1}, Hail Mary ${beadNum} of 10`}
                        className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all ${
                          isCurrent
                            ? 'bg-[#1E3A8A] scale-125 ring-2 ring-sky-400'
                            : isDone
                              ? 'bg-[#172B69]'
                              : 'bg-blue-300/80 hover:bg-blue-400'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="font-serif text-[15px] text-slate-800 leading-relaxed">
              {activeMystery.meditation}
            </p>
            <div className="rounded-lg bg-[#F3F8FD] border border-[#DCE8F5] px-3 py-2 font-serif text-[12.5px] text-slate-700">
              <span className="font-cinzel text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#172B69] mr-1.5">
                Fruit of the Mystery:
              </span>
              <span className="text-[#172B69] font-semibold">
                {activeMystery.fruitOfTheMystery}
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Compact Chaplet Header (no duplicate image) */}
            <div className="space-y-1.5 pb-2.5 border-b border-red-100">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6E1414] shrink-0" />
                  <span className="font-cinzel text-[10px] font-bold uppercase tracking-[0.12em] text-[#6E1414] tabular-nums">
                    Decade {chapletDecade}/5 · {chapletBead === 0 ? 'Large Bead' : `Bead ${chapletBead}/10`}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleAdvanceChapletBead}
                  className="px-2.5 py-1 rounded-md bg-[#6E1414] hover:bg-[#520E0E] text-amber-50 border border-amber-300/45 font-cinzel text-[10px] font-bold uppercase tracking-[0.07em] cursor-pointer transition-colors"
                >
                  Next Bead
                </button>
              </div>
              <h4 className="font-serif text-[18px] font-bold text-[#4A0B0B] leading-snug">
                {chapletBead === 0 ? 'The Divine Mercy Chaplet' : 'For the Sake of His Passion'}
              </h4>
              <p className="font-serif text-[12px] text-stone-500">
                3:00 PM Hour of Great Mercy · St. Faustina
              </p>
            </div>

            {/* Divine Mercy Crimson Interactive Bead Chain Cue */}
            <div className="px-3 py-2 rounded-lg bg-[#FAF5F4] border border-red-200/75 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((dec) => {
                    const isCurrentDec = chapletDecade === dec;
                    return (
                      <button
                        key={dec}
                        type="button"
                        onClick={() => {
                          setChapletDecade(dec);
                          setChapletBead(0);
                        }}
                        className={`px-1.5 py-0.5 rounded font-cinzel text-[9.5px] font-bold cursor-pointer transition-colors ${
                          isCurrentDec
                            ? 'bg-[#6E1414] text-amber-50'
                            : 'text-stone-700 hover:bg-red-100'
                        }`}
                        title={`Divine Mercy Decade ${dec}`}
                      >
                        D{dec}
                      </button>
                    );
                  })}
                </div>
                <span className="font-cinzel text-[10px] font-bold text-[#6E1414] tabular-nums">
                  {chapletBead === 0 ? 'Eternal Father' : `Bead ${chapletBead}/10`}
                </span>
              </div>
              <div className="flex items-center justify-center gap-1.5 pt-0.5">
                {/* Large Bead */}
                <button
                  type="button"
                  onClick={() => setChapletBead(0)}
                  aria-label="Eternal Father large bead"
                  title={`Decade ${chapletDecade}: Eternal Father (Large Bead)`}
                  className={`w-3.5 h-3.5 rounded-full cursor-pointer transition-all ${
                    chapletBead === 0
                      ? 'bg-red-600 scale-115 ring-2 ring-red-400 shadow-xs'
                      : 'bg-red-900'
                  }`}
                />
                <div className="flex items-center gap-1">
                  {Array.from({ length: 10 }).map((_, i) => {
                    const beadNum = i + 1;
                    const isCurrent = chapletBead === beadNum;
                    const isDone = chapletBead > beadNum;
                    return (
                      <button
                        key={beadNum}
                        type="button"
                        onClick={() => setChapletBead(beadNum)}
                        aria-label={`Sorrowful Passion bead ${beadNum}`}
                        title={`Decade ${chapletDecade}, Bead ${beadNum} of 10: Sorrowful Passion`}
                        className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all ${
                          isCurrent
                            ? 'bg-red-500 scale-125 ring-2 ring-red-300'
                            : isDone
                              ? 'bg-red-800'
                              : 'bg-stone-300 hover:bg-stone-400'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-[#FAF6F4] border border-red-200/70 p-3.5">
              <p className="font-serif italic text-[15.5px] text-stone-800 leading-relaxed">
                “{chapletBead === 0 ? DIVINE_MERCY_DECADE_PRAYERS.eternalFather : DIVINE_MERCY_DECADE_PRAYERS.sorrowfulPassion}”
              </p>
            </div>
            <p className="font-serif text-[13px] text-stone-600 leading-relaxed">
              {DIVINE_MERCY_OPENING_PRAYERS.bloodAndWater}
            </p>
          </div>
        )}

        {/* Footer Audio Row */}
        <div className="pt-2 border-t border-[#EFE8E0] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleListen}
            className={`inline-flex items-center gap-1.5 text-xs font-cinzel font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
              devotion === 'rosary'
                ? 'text-[#172B69] hover:text-[#1E3A8A]'
                : 'text-[#6E1414] hover:text-red-800'
            }`}
          >
            {isPlayingHere ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>Stop Audio</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span>Pray Aloud</span>
              </>
            )}
          </button>
          <span className="inline-flex items-center gap-1.5 font-serif text-xs text-slate-500">
            <RosaryAndChapletIcon
              className={`w-3.5 h-3.5 shrink-0 ${
                devotion === 'rosary' ? 'text-[#172B69]' : 'text-[#7F1D1D]'
              }`}
            />
            <span>{devotion === 'rosary' ? '5 Decades' : 'Jesus, I Trust in You'}</span>
          </span>
        </div>
      </div>
    </DashboardCardShell>
  );
};

/* ============================================================================
   WIDGET 5: CATHOLIC RADIO WIDGET
   ============================================================================ */
interface CatholicRadioWidgetProps {
  currentRadioStation: CatholicRadioStation | null;
  radioStatus: 'idle' | 'connecting' | 'playing' | 'paused' | 'error';
  radioMuted: boolean;
  favoriteRadioIds: string[];
  onSelectRadioStation: (station: CatholicRadioStation) => void;
  onToggleRadioPlay: () => void;
  onToggleRadioMute: () => void;
  onToggleRadioFavorite: (station: CatholicRadioStation) => void;
  onOpenRadioView: () => void;
  shellProps: Omit<DashboardCardShellProps, 'kicker' | 'title' | 'subtitle' | 'actionLabel' | 'onAction' | 'children'>;
}

export const CatholicRadioWidget: React.FC<CatholicRadioWidgetProps> = ({
  currentRadioStation,
  radioStatus,
  radioMuted,
  favoriteRadioIds,
  onSelectRadioStation,
  onToggleRadioPlay,
  onToggleRadioMute,
  onOpenRadioView,
  shellProps,
}) => {
  const allStations = useMemo(() => {
    const favorites = CURATED_CATHOLIC_RADIO_STATIONS.filter((s) =>
      favoriteRadioIds.includes(s.id)
    );
    const rest = CURATED_CATHOLIC_RADIO_STATIONS.filter(
      (s) => !favoriteRadioIds.includes(s.id)
    );
    return [...favorites, ...rest];
  }, [favoriteRadioIds]);

  const isLivePlaying = radioStatus === 'playing' || radioStatus === 'connecting';

  return (
    <DashboardCardShell
      {...shellProps}
      kicker="Live Worldwide Tuner"
      title="Catholic Radio"
      subtitle={
        currentRadioStation && isLivePlaying
          ? `${radioStatus === 'connecting' ? 'Connecting' : 'On Air'} · ${currentRadioStation.name}`
          : 'Vatican Radio · EWTN · Relevant Radio · Chant'
      }
      actionLabel="All Stations"
      onAction={onOpenRadioView}
      banner={{
        imageSrc: catholicRadioBannerImg,
        imageAlt: 'Catholic Radio',
        imageClassName: 'object-center',
        borderClassName: 'border-[#8B5A2B]/40',
        showLiveDot: isLivePlaying,
      }}
    >
      <div
        className={
          shellProps.height === 'half'
            ? 'flex flex-col gap-2'
            : 'flex flex-col gap-2.5 flex-1 min-h-0 overflow-hidden'
        }
      >
        {/* Active Stream Banner */}
        {currentRadioStation && (
          <div className="shrink-0 pb-2.5 border-b border-[#EFE8E0] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 font-cinzel text-[10px] font-bold uppercase tracking-[0.14em] text-[#8A6522]">
                {radioStatus === 'playing' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block" />
                )}
                <span>
                  {radioStatus === 'playing'
                    ? 'Playing Live'
                    : radioStatus === 'connecting'
                      ? 'Connecting…'
                      : radioStatus === 'error'
                        ? 'Stream Unavailable'
                        : 'Paused'}
                </span>
              </div>
              <div className="font-serif text-sm font-bold text-[#2C190E] truncate">
                {currentRadioStation.name}
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={onToggleRadioPlay}
                className="w-8 h-8 rounded-full bg-[#3A2113] hover:bg-[#21120A] text-white flex items-center justify-center cursor-pointer transition-colors"
                aria-label={isLivePlaying ? 'Pause radio' : 'Resume radio'}
              >
                {radioStatus === 'connecting' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : isLivePlaying ? (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                )}
              </button>
              <button
                type="button"
                onClick={onToggleRadioMute}
                className="w-8 h-8 rounded-full border border-[#DCCFC2] hover:bg-slate-100 text-[#2C190E] flex items-center justify-center cursor-pointer transition-colors"
                aria-label={radioMuted ? 'Unmute radio' : 'Mute radio'}
              >
                {radioMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        )}

        {/* Scrollable Full List of All Verified Catholic Radio Stations */}
        <div
          aria-label="Verified Catholic Radio stations"
          className="divide-y divide-[#EFE8E0] flex-1 min-h-0 overflow-y-scroll pr-2 sanctum-visible-scrollbar"
        >
          {allStations.map((station) => {
            const isSelected = currentRadioStation?.id === station.id;
            const isStationPlaying = isSelected && isLivePlaying;

            return (
              <div
                key={station.id}
                className="py-2 flex items-center justify-between gap-2.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectRadioStation(station)}
                  className="flex items-center gap-2.5 min-w-0 text-left flex-1 group cursor-pointer"
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isStationPlaying
                        ? 'bg-[#8A6522] text-white'
                        : 'bg-indigo-50 text-[#3A2113] group-hover:bg-[#3A2113] group-hover:text-white'
                    }`}
                  >
                    {isStationPlaying && radioStatus === 'connecting' ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : isStationPlaying ? (
                      <Pause className="w-3 h-3 fill-current" />
                    ) : (
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="font-serif text-[15px] font-bold text-[#2C190E] group-hover:text-[#8A5A2B] truncate">
                      {station.name}
                    </div>
                    <div className="font-serif text-[11.5px] text-slate-500 truncate">
                      {station.city ? `${station.city}, ${station.country}` : station.country} · {station.language}
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        <div className="shrink-0 pt-1.5 border-t border-[#EFE8E0] flex items-center justify-between text-[11.5px] font-serif text-slate-500">
          <span className="inline-flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-[#8A6522]" />
            <span>{CURATED_CATHOLIC_RADIO_STATIONS.length} verified stations</span>
          </span>
          <span>Live HLS & Audio</span>
        </div>
      </div>
    </DashboardCardShell>
  );
};

/* ============================================================================
   WIDGET 6: HOLY MASS LIVE WIDGET
   ============================================================================ */
interface HolyMassLiveWidgetProps {
  onOpenHolyMassLive: () => void;
  shellProps: Omit<DashboardCardShellProps, 'kicker' | 'title' | 'subtitle' | 'actionLabel' | 'onAction' | 'children'>;
}

interface HolyMassLiveApiUpdate {
  videoId: string;
  title: string;
  videoEmbedUrl: string;
  youtubeLiveUrl: string;
  thumbnailUrl: string;
}

function buildLiveEmbedSrc(url: string): string {
  if (!url) return '';
  if (url.includes('youtube.com/embed/')) {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}autoplay=1&rel=0`;
  }
  return url;
}

export const HolyMassLiveWidget: React.FC<HolyMassLiveWidgetProps> = ({
  onOpenHolyMassLive,
  shellProps,
}) => {
  const [streams, setStreams] = useState<HolyMassLiveStream[]>(HOLY_MASS_LIVESTREAMS);
  const [category, setCategory] = useState<LiveStreamCategory>('mass');
  const [selectedStreamId, setSelectedStreamId] = useState<string>(HOLY_MASS_LIVESTREAMS[0].id);
  const [isStreaming, setIsStreaming] = useState(false);
  const [startFullscreen, setStartFullscreen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [streamKey, setStreamKey] = useState(0);

  const refreshStreams = useCallback(async (reloadFrame = false) => {
    setIsRefreshing(true);
    try {
      const res = await fetch(`/api/holy-mass-live?_cb=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        const updates: Record<string, HolyMassLiveApiUpdate> = data?.streams || {};
        if (Object.keys(updates).length > 0) {
          setStreams(
            HOLY_MASS_LIVESTREAMS.map((stream) => {
              const live = updates[stream.id];
              if (!live || !live.videoId) return stream;
              return {
                ...stream,
                name: live.title || stream.name,
                videoEmbedUrl: live.videoEmbedUrl,
                youtubeLiveUrl: live.youtubeLiveUrl,
                thumbnailUrl: live.thumbnailUrl,
              };
            })
          );
        }
      }
    } catch {
      // Keep curated fallback streams when offline
    } finally {
      if (reloadFrame) setStreamKey((k) => k + 1);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    refreshStreams(false);
  }, [refreshStreams]);

  const categoryStreams = useMemo(
    () => streams.filter((s) => s.category === category),
    [streams, category]
  );

  const activeIndex = useMemo(() => {
    const idx = categoryStreams.findIndex((s) => s.id === selectedStreamId);
    return idx >= 0 ? idx : 0;
  }, [categoryStreams, selectedStreamId]);

  const activeStream = categoryStreams[activeIndex] || streams[0];

  const handleSelectCategory = (nextCat: LiveStreamCategory) => {
    setCategory(nextCat);
    const first = streams.find((s) => s.category === nextCat);
    if (first) {
      setSelectedStreamId(first.id);
    }
    setIsStreaming(false);
    setStartFullscreen(false);
  };

  const handleStepStream = (delta: -1 | 1) => {
    if (categoryStreams.length === 0) return;
    const nextIdx = (activeIndex + delta + categoryStreams.length) % categoryStreams.length;
    setSelectedStreamId(categoryStreams[nextIdx].id);
  };

  return (
    <DashboardCardShell
      {...shellProps}
      kicker="Global Sanctuaries"
      title="Holy Mass Live"
      subtitle={`${activeStream.location} · ${activeStream.language}`}
      actionLabel="All Streams"
      onAction={onOpenHolyMassLive}
      banner={{
        imageSrc: holyMassLiveBannerImg,
        imageAlt: 'Holy Mass Live',
        imageClassName: 'object-[50%_25%]',
        bgClassName: 'bg-gradient-to-r from-stone-900 via-[#1C120C] to-stone-900',
        showLiveDot: true,
      }}
    >
      <div className="flex flex-col gap-3 flex-1">
        {/* Category Switcher + Refresh */}
        <div className="flex items-center justify-between gap-2 border-b border-[#EFE8E0] pb-2">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {([
              { id: 'mass', label: 'Holy Mass' },
              { id: 'apparition', label: 'Apparitions' },
              { id: 'adoration', label: 'Adoration' },
            ] as { id: LiveStreamCategory; label: string }[]).map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectCategory(tab.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-cinzel font-bold uppercase tracking-[0.06em] cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#3A2113] text-white'
                      : 'text-[#2C190E] hover:bg-amber-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => refreshStreams(true)}
            disabled={isRefreshing}
            title="Refresh live Mass broadcasts"
            aria-label="Refresh live Mass broadcasts"
            className="p-1.5 rounded-md text-slate-500 hover:text-[#2C190E] hover:bg-amber-50 cursor-pointer disabled:opacity-50 shrink-0 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#8A6522]' : ''}`} />
          </button>
        </div>

        {/* Video Stage (exact same initial width, height, and top-right full screen icon as EWTN TV) */}
        <div className="relative w-full aspect-[16/9] max-h-[210px] rounded-lg overflow-hidden bg-[#141126] border border-[#DCCFC2]/70">
          {isStreaming ? (
            <EwtnLiveVideoPlayer
              key={`${activeStream.id}-${streamKey}-${startFullscreen ? 'fs' : 'inline'}`}
              embedUrl={buildLiveEmbedSrc(activeStream.videoEmbedUrl)}
              title={activeStream.name}
              subtitle={activeStream.sanctuary}
              portalUrl={activeStream.fallbackStreamUrl || activeStream.youtubeLiveUrl}
              autoPlay={true}
              fillParent={true}
              startFullscreen={startFullscreen}
            />
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setStartFullscreen(false);
                  setIsStreaming(true);
                }}
                className="group relative w-full h-full block text-left cursor-pointer"
              >
                {activeStream.thumbnailUrl && (
                  <img
                    src={activeStream.thumbnailUrl}
                    alt={activeStream.sanctuary}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141126]/92 via-[#141126]/35 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white/95 text-[#3A2113] group-hover:scale-105 transition-transform flex items-center justify-center shadow-lg">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 text-white">
                  <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300 truncate">
                    {activeStream.nextMassTimeLocal || 'Watch Live Sanctuary'}
                  </div>
                  <div className="font-serif text-sm font-bold leading-snug line-clamp-1">
                    {activeStream.sanctuary}
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setStartFullscreen(true);
                  setIsStreaming(true);
                }}
                className="absolute top-2 right-2 z-20 p-2 rounded-md bg-black/65 hover:bg-amber-500 text-amber-200 hover:text-stone-950 border border-amber-400/50 cursor-pointer transition-colors shadow-md"
                title="Full Screen"
                aria-label="Watch Holy Mass Live in Full Screen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Sanctuary Switcher Footer */}
        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => handleStepStream(-1)}
              aria-label="Previous sanctuary"
              className="p-1 rounded hover:bg-amber-50 text-[#2C190E] cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <select
              aria-label="Select sanctuary stream"
              value={activeStream.id}
              onChange={(e) => {
                setSelectedStreamId(e.target.value);
              }}
              className="min-w-0 flex-1 text-xs font-serif text-[#2C190E] bg-white border border-[#DCCFC2] rounded-md px-2 py-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#593824] truncate"
            >
              {categoryStreams.map((stream) => (
                <option key={stream.id} value={stream.id}>
                  {stream.sanctuary} ({stream.country})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => handleStepStream(1)}
              aria-label="Next sanctuary"
              className="p-1 rounded hover:bg-amber-50 text-[#2C190E] cursor-pointer shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          {isStreaming ? (
            <button
              type="button"
              onClick={() => {
                setIsStreaming(false);
                setStartFullscreen(false);
              }}
              className="text-[11px] font-cinzel font-bold uppercase text-slate-500 hover:text-[#2C190E] cursor-pointer shrink-0"
            >
              Stop
            </button>
          ) : (
            <span className="text-[11px] font-serif text-slate-500 tabular-nums shrink-0">
              {activeIndex + 1}/{categoryStreams.length}
            </span>
          )}
        </div>
      </div>
    </DashboardCardShell>
  );
};

/* ============================================================================
   WIDGET: DIVINE OFFICE (LITURGY OF THE HOURS)
   ============================================================================ */
const DIVINE_OFFICE_HOURS: { key: OfficeHourKey; shortLabel: string }[] = [
  { key: 'invitatory', shortLabel: 'Invitatory' },
  { key: 'readings', shortLabel: 'Readings' },
  { key: 'lauds', shortLabel: 'Morning' },
  { key: 'midmorning', shortLabel: 'Midmorning' },
  { key: 'midday', shortLabel: 'Midday' },
  { key: 'midafternoon', shortLabel: 'Midafternoon' },
  { key: 'vespers', shortLabel: 'Evening' },
  { key: 'compline', shortLabel: 'Night' },
];

interface DivineOfficeWidgetProps {
  currentDateStr: string;
  activeAudioSource: string | null;
  onClaimAudio: (sourceId: string) => void;
  onReleaseAudio: (sourceId: string) => void;
  onOpenDivineOffice: () => void;
  shellProps: Omit<DashboardCardShellProps, 'kicker' | 'title' | 'subtitle' | 'actionLabel' | 'onAction' | 'children'>;
}

export const DivineOfficeWidget: React.FC<DivineOfficeWidgetProps> = ({
  currentDateStr,
  activeAudioSource,
  onClaimAudio,
  onReleaseAudio,
  onOpenDivineOffice,
  shellProps,
}) => {
  const AUDIO_ID = 'widget-divine-office';
  const [selectedHourKey, setSelectedHourKey] = useState<OfficeHourKey>(() =>
    getIdealDivineOfficeHour(new Date())
  );
  const [hasManualSelection, setHasManualSelection] = useState(false);

  // Automatically stay synced to the current canonical hour unless user chose another hour
  useEffect(() => {
    const syncHour = () => {
      if (!hasManualSelection) {
        setSelectedHourKey(getIdealDivineOfficeHour(new Date()));
      }
    };
    const timer = setInterval(syncHour, 60000);
    window.addEventListener('focus', syncHour);
    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', syncHour);
    };
  }, [hasManualSelection]);

  // Reset to current canonical hour whenever the calendar date advances
  useEffect(() => {
    setHasManualSelection(false);
    setSelectedHourKey(getIdealDivineOfficeHour(new Date()));
  }, [currentDateStr]);

  const hourData = useMemo(
    () => getDivineOfficeHour(currentDateStr, selectedHourKey),
    [currentDateStr, selectedHourKey]
  );

  const isPlayingHere = activeAudioSource === AUDIO_ID;

  const stopIfPlayingHere = () => {
    if (isPlayingHere) {
      SacredReader.stop();
      onReleaseAudio(AUDIO_ID);
    }
  };

  const handleSelectHour = (key: OfficeHourKey) => {
    stopIfPlayingHere();
    setSelectedHourKey(key);
    setHasManualSelection(key !== getIdealDivineOfficeHour(new Date()));
  };

  const handleToggleAudio = () => {
    if (isPlayingHere) {
      SacredReader.stop();
      onReleaseAudio(AUDIO_ID);
      return;
    }
    const signOfTheCross =
      'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.';
    const scriptParts: string[] = [
      `${hourData.englishTitle}. ${hourData.liturgicalDay}.`,
      signOfTheCross,
      `${hourData.openingVerse}. ${hourData.openingResponse}.`,
    ];
    if (hourData.hymnTitle) {
      scriptParts.push(`Hymn: ${hourData.hymnTitle}.`);
    }
    hourData.psalms.slice(0, 2).forEach((p) => {
      scriptParts.push(`Antiphon: ${p.antiphon}. ${p.citation}, ${p.title}. ${p.verses.join(' ')}`);
    });
    if (hourData.shortReadingText) {
      scriptParts.push(
        `${hourData.readingSectionLabel || 'Reading'}: ${hourData.shortReadingText}.`
      );
    }
    if (hourData.canticle) {
      scriptParts.push(
        `${hourData.canticle.title}. Antiphon: ${hourData.canticle.antiphon}. ${hourData.canticle.text}.`
      );
    }
    if (hourData.collect) {
      scriptParts.push(`Concluding Prayer: ${hourData.collect}`);
    }
    if (hourData.marianAntiphon) {
      scriptParts.push(`${hourData.marianAntiphon.title}. ${hourData.marianAntiphon.text}`);
    }
    scriptParts.push(signOfTheCross);

    onClaimAudio(AUDIO_ID);
    SacredReader.speak(scriptParts.join(' '), () => onReleaseAudio(AUDIO_ID));
  };

  const isFullWidth = (shellProps.size || 'full') === 'full';

  return (
    <DashboardCardShell
      {...shellProps}
      kicker="Liturgy of the Hours"
      title="Divine Office"
      actionLabel="Full Breviary"
      onAction={onOpenDivineOffice}
      banner={{
        imageSrc: divineOfficeBannerImg,
        imageAlt: 'Divine Office Liturgy of the Hours',
        imageClassName: 'object-center',
      }}
    >
      <div
        className={
          shellProps.height === 'half'
            ? 'flex flex-col gap-2'
            : 'flex flex-col gap-2.5 flex-1 min-h-0 overflow-hidden'
        }
      >
        {/* Canonical Hour Selector */}
        <div className="shrink-0 flex items-center gap-1 overflow-x-auto no-scrollbar border-b border-[#EFE8E0] pb-2">
          {DIVINE_OFFICE_HOURS.map((h) => {
            const isActive = h.key === selectedHourKey;
            return (
              <button
                key={h.key}
                type="button"
                onClick={() => handleSelectHour(h.key)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-cinzel font-bold uppercase tracking-[0.05em] whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-[#2C1E14] text-amber-200 border-[#8B5A2B]/80 shadow-xs'
                    : 'bg-[#FAF6F0] text-[#4A3220] border-[#E3D6C3] hover:bg-[#F1E7D8]'
                }`}
              >
                {h.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Content Grid: Banner + Scrollable Liturgical Text */}
        <div
          className={
            shellProps.height === 'half'
              ? `flex flex-col ${isFullWidth ? 'lg:flex-row' : ''} gap-2.5`
              : `flex-1 min-h-0 flex flex-col ${
                  isFullWidth ? 'lg:flex-row' : ''
                } gap-3 overflow-hidden`
          }
        >
          {/* Compact Liturgical Hour Summary (no duplicate banner image) */}
          <div
            className={`rounded-xl bg-gradient-to-br from-[#1E140E] via-[#2B1D14] to-[#1A120C] border border-[#8B5A2B]/45 text-amber-50 px-4 py-3 flex flex-col justify-between shrink-0 ${
              isFullWidth ? 'lg:w-[30%]' : ''
            }`}
          >
            <div className="space-y-1">
              <div className="font-cinzel text-[16px] sm:text-[17px] font-bold text-white leading-snug">
                {hourData.englishTitle}
              </div>
              {hourData.latinTitle && (
                <div className="font-serif text-xs text-amber-200/85">
                  {hourData.latinTitle}
                </div>
              )}
            </div>

            <div className="pt-2 space-y-0.5 border-t border-white/10 mt-2">
              <div className="font-serif text-[12px] text-stone-200 leading-snug">
                {hourData.liturgicalDay}
              </div>
              <div className="font-serif text-[11px] text-amber-200/80 tabular-nums">
                {hourData.formattedDate}
              </div>
            </div>
          </div>

          {/* Scrollable Office Preview */}
          <div
            className={
              shellProps.height === 'half'
                ? 'flex-1 min-w-0 space-y-2.5'
                : 'flex-1 min-h-0 overflow-y-scroll pr-2 sanctum-visible-scrollbar space-y-2.5'
            }
          >
            {/* Opening Sign of the Cross + Verse & Response */}
            <div className="p-2.5 rounded-lg bg-[#FAF6F0] border border-[#E6DCCB] font-serif text-[15px] text-stone-800 space-y-1 leading-relaxed">
              <div className="pb-1 border-b border-[#E6DCCB]/80 flex items-baseline gap-1.5">
                <span className="font-bold text-[#8B5A2B] shrink-0" aria-hidden="true">✠</span>
                <span>
                  <span className="font-cinzel text-[10px] font-bold uppercase tracking-[0.06em] text-[#8B5A2B] mr-1.5">
                    Sign of the Cross
                  </span>
                  In the name of the Father, and of the Son, and of the Holy Spirit. Amen.
                </span>
              </div>
              <div>
                <span className="font-cinzel font-bold text-[#8B5A2B] mr-1">V.</span>
                {hourData.openingVerse}
              </div>
              <div>
                <span className="font-cinzel font-bold text-[#8B5A2B] mr-1">R.</span>
                {hourData.openingResponse}
              </div>
            </div>

            {/* Full Psalmody */}
            {hourData.psalms.map((psalm, pIdx) => (
              <div
                key={`${psalm.citation}-${pIdx}`}
                className={`space-y-1 ${pIdx > 0 ? 'pt-2 border-t border-[#EFE8E0]' : ''}`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <span className="font-cinzel text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#8B5A2B]">
                    {psalm.citation} — {psalm.title}
                  </span>
                </div>
                <p className="font-serif text-[15px] text-[#2C190E] leading-relaxed">
                  <span className="font-cinzel text-[10px] font-bold uppercase tracking-[0.06em] text-[#8B5A2B] mr-1">
                    Ant.
                  </span>
                  {toCurvedQuotes(psalm.antiphon)}
                </p>
                <p className="font-serif text-[15px] text-slate-700 leading-relaxed whitespace-pre-line">
                  {psalm.verses.join('\n\n')}
                </p>
              </div>
            ))}

            {/* Short Reading */}
            {hourData.shortReadingText && (
              <div className="pt-2 border-t border-[#EFE8E0] space-y-0.5">
                <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.09em] text-[#8B5A2B]">
                  {hourData.readingSectionLabel || 'Reading'}
                  {hourData.shortReadingCitation ? ` · ${hourData.shortReadingCitation}` : ''}
                </div>
                <p className="font-serif text-[15px] text-slate-800 leading-relaxed whitespace-pre-line">
                  {toCurvedQuotes(hourData.shortReadingText)}
                </p>
              </div>
            )}

            {/* Gospel Canticle or Marian Antiphon */}
            {hourData.canticle && (
              <div className="pt-2 border-t border-[#EFE8E0] space-y-0.5">
                <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.09em] text-[#8B5A2B]">
                  {hourData.canticle.title} · {hourData.canticle.citation}
                </div>
                <p className="font-serif text-[15px] text-slate-700 leading-relaxed whitespace-pre-line">
                  {toCurvedQuotes(hourData.canticle.text)}
                </p>
              </div>
            )}

            {/* Concluding Collect */}
            {hourData.collect && (
              <div className="pt-2 border-t border-[#EFE8E0] space-y-0.5">
                <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.09em] text-[#8B5A2B]">
                  Concluding Prayer
                </div>
                <p className="font-serif text-[15px] text-slate-800 leading-relaxed">
                  {toCurvedQuotes(hourData.collect)}
                </p>
              </div>
            )}

            {/* Marian Antiphon (Night Prayer) */}
            {hourData.marianAntiphon && (
              <div className="pt-2 border-t border-[#EFE8E0] space-y-0.5">
                <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.09em] text-[#8B5A2B]">
                  {hourData.marianAntiphon.title}
                </div>
                <p className="font-serif text-[15px] text-slate-800 leading-relaxed">
                  {toCurvedQuotes(hourData.marianAntiphon.text)}
                </p>
              </div>
            )}

            {/* Closing Sign of the Cross */}
            <div className="p-2.5 rounded-lg bg-[#FAF6F0] border border-[#E6DCCB] font-serif text-[15px] text-stone-800 leading-relaxed flex items-baseline gap-1.5">
              <span className="font-bold text-[#8B5A2B] shrink-0" aria-hidden="true">✠</span>
              <span>
                <span className="font-cinzel text-[10px] font-bold uppercase tracking-[0.06em] text-[#8B5A2B] mr-1.5">
                  Sign of the Cross
                </span>
                In the name of the Father, and of the Son, and of the Holy Spirit. Amen.
              </span>
            </div>
          </div>
        </div>

        {/* Pinned Footer */}
        <div className="shrink-0 pt-2 border-t border-[#EFE8E0] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleToggleAudio}
            className="inline-flex items-center gap-1.5 text-xs font-cinzel font-bold uppercase tracking-[0.08em] text-[#2C1E14] hover:text-[#8B5A2B] cursor-pointer transition-colors"
          >
            {isPlayingHere ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current text-[#8B5A2B]" />
                <span>Stop Reading</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#8B5A2B]" />
                <span>Pray Aloud</span>
              </>
            )}
          </button>
          <span className="font-serif text-[11.5px] text-slate-500 tabular-nums truncate">
            {hourData.psalms.length} {hourData.psalms.length === 1 ? 'Psalm' : 'Psalms'}
            {hourData.hymnTitle ? ` · Hymn: ${hourData.hymnTitle}` : ''}
          </span>
        </div>
      </div>
    </DashboardCardShell>
  );
};



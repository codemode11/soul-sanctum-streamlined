import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { LITURGICAL_COLORS_INFO } from '../data/liturgicalCalendar';
import { LiturgicalColor } from '../types';
import { 
  SacredEmblem, 
  IconStyleConfig
} from '../data/emblems';
import { LiturgicalCalendarPicker } from './LiturgicalCalendarPicker';
import { NIEPOKALANOW_HIGH_RES_IMAGES, NiepokalanowHighResImage } from '../data/sacredArt';
import { ScheduledMastheadLayout } from '../data/mastheadSchedule';
import {
  getSavedWordmarkEffect,
  WORDMARK_EFFECT_STORAGE_KEY,
  WordmarkEffectSpec,
} from '../data/wordmarkEffects';
import { WordmarkReliefSvgDefs } from './WordmarkReliefSvgDefs';

interface HeaderProps {
  currentDateStr: string;
  liturgicalColor: LiturgicalColor;
  liturgicalTitle: string;
  onOpenAngelus?: () => void;
  onSelectDate: (dateStr: string) => void;
  activeEmblem: SacredEmblem;
  iconStyleConfig?: IconStyleConfig;
  onOpenArtViewer?: (artId: string) => void;
  onOpenAdoration?: () => void;
  onToggleMobileMenu?: () => void;
  onOpenCebuParishes?: () => void;
  activeEstablishingImageId?: string;
  onSelectEstablishingImage?: (img: NiepokalanowHighResImage) => void;
  scheduledMasthead?: ScheduledMastheadLayout;
  heroViewMode?: 'dashboard' | 'broadsheet';
  onToggleHeroViewMode?: () => void;
  forceDarkBackdrop?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentDateStr,
  liturgicalColor,
  liturgicalTitle,
  onSelectDate,
  onOpenAdoration,
  activeEstablishingImageId = 'faith-scholarship-science',
  scheduledMasthead,
  heroViewMode = 'dashboard',
  onToggleHeroViewMode,
  forceDarkBackdrop = false,
}) => {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [voiceToast] = useState<string | null>(null);
  const [wordmarkEffect, setWordmarkEffect] = useState<WordmarkEffectSpec>(() =>
    getSavedWordmarkEffect()
  );

  useEffect(() => {
    const syncWordmarkEffect = () => {
      setWordmarkEffect(getSavedWordmarkEffect());
    };
    const handleStorage = (e: StorageEvent) => {
      if (!e.key || e.key === WORDMARK_EFFECT_STORAGE_KEY) {
        syncWordmarkEffect();
      }
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', syncWordmarkEffect);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', syncWordmarkEffect);
    };
  }, []);

  const colorMeta = LITURGICAL_COLORS_INFO[liturgicalColor] || LITURGICAL_COLORS_INFO.white;

  const currentDateObj = new Date(currentDateStr + 'T12:00:00Z');

  const formattedDate = currentDateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

  const formattedCompactDate = currentDateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

  const cleanLiturgicalTitle = liturgicalTitle.replace(/\s*\(Blessed Virgin Mary on Saturday\)/gi, '').trim();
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

  const activeImg =
    NIEPOKALANOW_HIGH_RES_IMAGES.find((img) => img.id === activeEstablishingImageId) ||
    NIEPOKALANOW_HIGH_RES_IMAGES[0];
  const creditLabel = activeImg.creditShort || 'Jacob Bentzinger; Unsplash.';

  const layoutVariant = scheduledMasthead?.layoutVariant || 'classic-split';
  const mottoText = scheduledMasthead?.mottoText || 'Pray without ceasing.';
  const mottoCitation = scheduledMasthead?.mottoCitation || '1 Thessalonians 5:17';
  const calloutLine1 = scheduledMasthead?.calloutLine1 || 'Source and summit';
  const calloutLine2 = scheduledMasthead?.calloutLine2 || 'of Christian life';

  const isFrontPageMasthead =
    activeEstablishingImageId === 'first-sunday-advent-main-story';
  const isLightEditorialMasthead =
    isFrontPageMasthead && !forceDarkBackdrop;
  const isEditorialMasthead =
    isFrontPageMasthead ||
    activeEstablishingImageId === 'christ-the-king-main-story';

  const renderCalendarTrigger = (forceDark = false, flushBottom = false) => {
    const useLightStyle = isLightEditorialMasthead && !forceDark;

    return (
      <div
        className="relative inline-flex items-center gap-1.5"
        data-liturgical-calendar-trigger="true"
      >
        <button
          type="button"
          onClick={() => {
            if (onToggleHeroViewMode) {
              setIsCalendarOpen(false);
              onToggleHeroViewMode();
            } else {
              setIsCalendarOpen(!isCalendarOpen);
            }
          }}
          title={
            heroViewMode === 'dashboard'
              ? 'Toggle Daily Dashboard'
              : 'Open Daily Dashboard'
          }
          aria-label={
            heroViewMode === 'dashboard'
              ? 'Toggle Daily Dashboard'
              : 'Open Daily Dashboard'
          }
          aria-pressed={heroViewMode === 'dashboard'}
          className={`inline-flex items-center justify-center rounded-md p-1 border-0 outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6522] transition-colors duration-200 cursor-pointer ${
            useLightStyle
              ? heroViewMode === 'dashboard'
                ? 'bg-amber-100/80 text-[#7A5D47] hover:bg-amber-200/70'
                : 'bg-transparent text-[#7A5D47] hover:bg-amber-100/70 hover:text-[#452F20]'
              : heroViewMode === 'dashboard'
                ? 'bg-amber-400/25 text-amber-200 hover:bg-amber-400/35'
                : 'bg-transparent text-amber-300 hover:bg-white/15 hover:text-amber-100 [filter:drop-shadow(0_1px_3px_rgba(0,0,0,0.85))]'
          }`}
        >
          <CalendarIcon className="w-3.5 h-3.5 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => setIsCalendarOpen(!isCalendarOpen)}
          title={`Catholic Liturgical Calendar — ${formattedDate} (${colorMeta.name})`}
          aria-expanded={isCalendarOpen}
          className={`inline-flex items-center gap-1.5 border-0 outline-none focus:outline-none bg-transparent shadow-none transition-colors duration-200 cursor-pointer ${
            flushBottom ? 'py-0 leading-tight' : 'py-1'
          } ${
            useLightStyle
              ? 'text-[#7A5D47] hover:text-[#5A4333]'
              : 'text-white hover:text-amber-200 [filter:drop-shadow(0_1px_3px_rgba(0,0,0,0.85))]'
          }`}
        >
          <span className="sanctum-masthead-text oldstyle-nums text-[13px] sm:text-[15px] whitespace-nowrap leading-none">
            <span className="sm:hidden">{formattedCompactDate}</span>
            <span className="hidden sm:inline">{formattedDate}</span>
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
              isCalendarOpen ? 'rotate-180' : ''
            } ${useLightStyle ? 'text-[#7A5D47]/80' : 'text-amber-200/90'}`}
          />
        </button>

        <LiturgicalCalendarPicker
          selectedDateStr={currentDateStr}
          onSelectDate={onSelectDate}
          isOpen={isCalendarOpen}
          onClose={() => setIsCalendarOpen(false)}
          align="right"
        />
      </div>
    );
  };

  return (
    <header className={`relative z-30 flex flex-col ${
      isLightEditorialMasthead
        ? 'bg-transparent text-[#2B1F14] flex-initial'
        : isEditorialMasthead
          ? 'text-white bg-[#23140B]/82 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none border-b border-amber-300/30 lg:border-b-0 flex-initial'
          : 'text-white bg-transparent flex-1 sm:flex-initial'
    }`}>
      <WordmarkReliefSvgDefs />
      {/* Website Masthead */}
      <div className={`relative z-10 w-full mx-auto flex flex-col ${
        isLightEditorialMasthead
          ? 'max-w-[1420px] pt-5 pb-1.5 sm:pt-7 sm:pb-2 lg:pt-8 lg:pb-2 px-4 sm:px-6 lg:px-8 flex-initial'
          : isEditorialMasthead
            ? 'max-w-[1440px] pt-5 pb-2 sm:pt-7 sm:pb-2.5 lg:pt-8 lg:pb-3 xl:pt-9 px-3.5 sm:px-6 lg:px-10 xl:px-14 flex-initial'
            : 'max-w-7xl pt-7 pb-2.5 sm:pt-10 sm:pb-5 md:pt-12 md:pb-6 px-5 sm:px-10 md:px-12 lg:px-14 flex-1 sm:flex-initial'
      }`}>
        {layoutVariant === 'solemn-centered' ? (
          /* =====================================================================
             SOLEMNITY CENTERED MASTHEAD LAYOUT (FOR SPECIAL FEAST DAYS)
             ===================================================================== */
          <div className="flex-1 sm:flex-initial flex flex-col items-center text-center space-y-4">
            {/* Top Utility Row: Liturgical Calendar on Right */}
            <div className="w-full flex flex-wrap items-center justify-end gap-3">
              {renderCalendarTrigger(true)}
            </div>

            {/* Centered Regal Title Lockup */}
            <div className="flex flex-col items-center space-y-2.5 pt-1">
              <div className="relative inline-block isolate">
                <div
                  className="absolute -inset-x-5 -inset-y-2 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.45)_0%,rgba(245,158,11,0.22)_50%,transparent_78%)] blur-xl pointer-events-none z-0"
                  aria-hidden="true"
                />
                <h1 className="relative z-10 select-none flex items-center justify-center">
                  <span className="sr-only">Soul Sanctum</span>
                  <img
                    src="/images/soul-sanctum-masthead-gold-classic.png?v=5"
                    alt="Soul Sanctum"
                    width={1415}
                    height={152}
                    className="h-[24px] sm:h-[32px] md:h-[38px] w-auto max-w-[82vw] object-contain [filter:drop-shadow(0_2px_6px_rgba(0,0,0,0.95))_drop-shadow(0_4px_14px_rgba(0,0,0,0.78))]"
                    draggable={false}
                  />
                </h1>
              </div>

              <div className="flex flex-col items-center max-w-2xl">
                <span className="sanctum-masthead-text text-[13px] sm:text-[15px] text-white drop-shadow-md">
                  {mottoText}
                </span>
                <span className="sanctum-masthead-text oldstyle-nums text-[13px] sm:text-[15px] text-[#D4AF37] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] mt-0.5">
                  {mottoCitation}
                </span>
              </div>

              <div className="inline-flex flex-col items-center px-4 py-2 rounded-xl bg-black/20 backdrop-blur-[2px] border border-amber-400/25 space-y-0.5">
                <span className="sanctum-masthead-text text-white text-[13px] sm:text-[15px] drop-shadow-sm">
                  {mainTitlePart}
                </span>
                {memorialPart && (
                  <span className="sanctum-masthead-text text-[13px] sm:text-[15px] text-white drop-shadow-sm">
                    {memorialPart}
                  </span>
                )}
              </div>
            </div>
          </div>
        ) : layoutVariant === 'horizon-banner' ? (
          /* =====================================================================
             PANORAMIC SANCTUARY HORIZON LAYOUT
             ===================================================================== */
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-black/25 backdrop-blur-[2px] border border-white/15 rounded-2xl px-4 py-3.5 sm:px-6 sm:py-4 shadow-2xl">
            <div className="flex items-center">
              <div>
                <h1 className="select-none flex items-center">
                  <span className="sr-only">Soul Sanctum</span>
                  <img
                    src="/images/soul-sanctum-masthead-gold-classic.png?v=5"
                    alt="Soul Sanctum"
                    width={1415}
                    height={152}
                    className="h-[20px] sm:h-[24px] md:h-[28px] w-auto max-w-[64vw] object-contain [filter:drop-shadow(0_2px_5px_rgba(0,0,0,0.95))_drop-shadow(0_3px_10px_rgba(0,0,0,0.75))]"
                    draggable={false}
                  />
                </h1>
                <p className="sanctum-masthead-text text-[13px] sm:text-[15px] text-amber-100/95">
                  {mottoText} <span className="sanctum-masthead-text oldstyle-nums text-[#D4AF37]">• {mottoCitation}</span>
                </p>
                <p className="sanctum-masthead-text text-[13px] sm:text-[15px] text-white mt-0.5">
                  {liturgicalTitle}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0 w-full md:w-auto">
              {renderCalendarTrigger(true)}
              <span className="text-[11px] font-serif text-amber-300/90">
                Image credits: {creditLabel}
              </span>
            </div>
          </div>
        ) : (
          /* =====================================================================
             CENTERED BROADSHEET MASTHEAD LAYOUT (DEFAULT) — RESPONSIVE MOBILE & DESKTOP
             ===================================================================== */
          <div className="flex-1 sm:flex-initial flex flex-col items-center gap-2 md:grid md:grid-cols-[1fr_auto_1fr] md:items-end md:gap-x-4 md:gap-y-0">
            {/* Mobile Top Row (< md): Liturgical Day on Left, Calendar Date on Right */}
            <div className="w-full flex items-center justify-between gap-3 md:hidden">
              <div className="flex flex-col items-start text-left min-w-0">
                <span className={`sanctum-masthead-text text-[13px] sm:text-[15px] leading-tight ${
                  isLightEditorialMasthead
                    ? 'text-[#7A5D47]'
                    : 'text-white [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.98))_drop-shadow(0_2px_8px_rgba(0,0,0,0.9))]'
                }`}>
                  {mainTitlePart}
                </span>
                {memorialPart && (
                  <span className={`sanctum-masthead-text text-[13px] sm:text-[15px] leading-tight ${
                    isLightEditorialMasthead
                      ? 'text-[#7A5D47]'
                      : 'text-white [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.98))_drop-shadow(0_2px_8px_rgba(0,0,0,0.9))]'
                  }`}>
                    {memorialPart}
                  </span>
                )}
              </div>
              <div className="shrink-0">
                {renderCalendarTrigger(false, true)}
              </div>
            </div>

            {/* Left Zone (Desktop): Daily Liturgical Title (Level with the Bible Verse Row) */}
            <div className="hidden md:flex flex-col items-start gap-0.5 text-left md:row-start-1 md:col-start-1 md:justify-self-start md:self-end min-w-0">
              <span className={`sanctum-masthead-text text-[13px] sm:text-[15px] leading-tight ${
                isLightEditorialMasthead
                  ? 'text-[#7A5D47]'
                  : 'text-white [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.98))_drop-shadow(0_2px_8px_rgba(0,0,0,0.9))]'
              }`}>
                {mainTitlePart}
              </span>
              {memorialPart && (
                <span className={`sanctum-masthead-text text-[13px] sm:text-[15px] leading-tight ${
                  isLightEditorialMasthead
                    ? 'text-[#7A5D47]'
                    : 'text-white [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.98))_drop-shadow(0_2px_8px_rgba(0,0,0,0.9))]'
                }`}>
                  {memorialPart}
                </span>
              )}
            </div>

            {/* Center Zone: Soul Sanctum Wordmark + Motto & Scripture Citation */}
            <div className="flex flex-col items-center justify-center text-center min-w-0 md:row-start-1 md:col-start-2 md:justify-self-center md:self-end">
              {(() => {
                const surfaceKey = isLightEditorialMasthead ? 'light' : 'dark';
                const fxClass = `wordmark-fx-${wordmarkEffect.id}-${surfaceKey}`;
                const hasCustomAura = Boolean(
                  isLightEditorialMasthead ? wordmarkEffect.lightAuraStyle : wordmarkEffect.darkAuraStyle
                );
                const auraClass = hasCustomAura
                  ? `wordmark-aura-${wordmarkEffect.id}-${surfaceKey}`
                  : !isLightEditorialMasthead
                    ? 'bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.45)_0%,rgba(245,158,11,0.22)_50%,transparent_78%)]'
                    : '';
                const imgSrc = isLightEditorialMasthead
                  ? '/images/soul-sanctum-masthead-brown-gold.png?v=5'
                  : '/images/soul-sanctum-masthead-gold-classic.png?v=5';
                const sizeClass = isLightEditorialMasthead
                  ? 'h-[23.75px] sm:h-[28.5px] lg:h-[33.25px] xl:h-[37px] max-w-[78vw] sm:max-w-[323px] xl:max-w-[370px]'
                  : isEditorialMasthead
                    ? 'h-[23.75px] sm:h-[28.5px] lg:h-[33.25px] xl:h-[37px] max-w-[78vw] sm:max-w-[323px] xl:max-w-[366px]'
                    : 'h-[28.5px] sm:h-[33.25px] md:h-[39px] lg:h-[42.75px] max-w-[82vw] sm:max-w-[356px] md:max-w-[408px]';

                return (
                  <div className="relative inline-flex flex-col items-center justify-center isolate">
                    {wordmarkEffect.hasHairlineFrame && (
                      <div
                        className={`w-full flex items-center gap-2 mb-1.5 ${
                          isLightEditorialMasthead ? 'text-[#B58932]' : 'text-[#D4AF37]'
                        }`}
                        aria-hidden="true"
                      >
                        <span className="flex-1 h-px bg-current opacity-45" />
                        <span className="w-1.5 h-1.5 rotate-45 bg-current opacity-75" />
                        <span className="flex-1 h-px bg-current opacity-45" />
                      </div>
                    )}

                    <div className="relative inline-flex items-center justify-center">
                      {auraClass && (
                        <div
                          className={`absolute -inset-x-5 -inset-y-2.5 blur-lg pointer-events-none z-0 ${auraClass}`}
                          aria-hidden="true"
                        />
                      )}
                      <h1
                        className={`relative z-10 select-none transition-all duration-300 flex items-center justify-center text-center overflow-visible ${
                          wordmarkEffect.hasVaticanEntablatureCross ? '' : fxClass
                        }`}
                      >
                        <span className="sr-only">Soul Sanctum</span>
                        {wordmarkEffect.hasVaticanEntablatureCross ? (
                          <span className="relative inline-flex items-center justify-center overflow-visible">
                            <span className={`inline-flex items-center justify-center overflow-visible ${fxClass}`}>
                              <img
                                src={imgSrc}
                                alt="Soul Sanctum"
                                width={1415}
                                height={152}
                                draggable={false}
                                referrerPolicy="no-referrer"
                                className={`w-auto object-contain object-center wordmark-mask-letters-only ${sizeClass}`}
                              />
                            </span>
                            <span
                              aria-hidden="true"
                              className={`pointer-events-none absolute inset-0 inline-flex items-center justify-center overflow-visible wordmark-fx-vatican-cross-${surfaceKey}`}
                            >
                              <img
                                src={imgSrc}
                                alt=""
                                width={1415}
                                height={152}
                                draggable={false}
                                referrerPolicy="no-referrer"
                                className={`w-auto object-contain object-center wordmark-clip-cross-only ${sizeClass}`}
                              />
                            </span>
                          </span>
                        ) : (
                          <span className={`relative inline-flex items-center justify-center ${wordmarkEffect.hasShimmer ? 'overflow-hidden' : 'overflow-visible'}`}>
                            <img
                              src={imgSrc}
                              alt="Soul Sanctum"
                              width={1415}
                              height={152}
                              draggable={false}
                              referrerPolicy="no-referrer"
                              className={`w-auto object-contain object-center ${sizeClass}`}
                            />
                            {wordmarkEffect.hasShimmer && (
                              <span
                                className="sanctum-wordmark-shimmer-band pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-amber-200/60 to-transparent mix-blend-screen"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                        )}
                      </h1>
                    </div>

                    {wordmarkEffect.hasReflection && (
                      <img
                        src={imgSrc}
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        referrerPolicy="no-referrer"
                        className={`pointer-events-none select-none w-auto object-contain object-center -scale-y-100 opacity-20 -mt-1.5 blur-[0.4px] wordmark-reflection-mask ${sizeClass}`}
                      />
                    )}

                    {wordmarkEffect.hasHairlineFrame && (
                      <div
                        className={`w-full h-px mt-1.5 opacity-45 ${
                          isLightEditorialMasthead ? 'bg-[#B58932]' : 'bg-[#D4AF37]'
                        }`}
                        aria-hidden="true"
                      />
                    )}

                    {wordmarkEffect.hasPedestalRule && (
                      <div className="w-[92%] flex flex-col gap-[2px] mt-1.5" aria-hidden="true">
                        <span
                          className={`block w-full h-[1.5px] opacity-65 ${
                            isLightEditorialMasthead ? 'bg-[#361F12]' : 'bg-[#F5F2EB]'
                          }`}
                        />
                        <span
                          className={`block w-full h-px opacity-75 ${
                            isLightEditorialMasthead ? 'bg-[#B58932]' : 'bg-[#D4AF37]'
                          }`}
                        />
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Motto & Bible Reference Centered Directly Below Soul Sanctum */}
              <div className={`flex items-baseline justify-center flex-wrap gap-x-2 leading-tight ${
                isEditorialMasthead ? 'mt-1' : 'mt-1.5'
              }`}>
                <span className={`sanctum-masthead-text leading-tight ${
                  isLightEditorialMasthead
                    ? 'text-[13px] sm:text-[15px] text-[#7A5D47]'
                    : isEditorialMasthead
                      ? 'text-[13px] sm:text-[15px] text-white drop-shadow-md'
                      : 'text-[15px] sm:text-[19px] md:text-[21px] text-white drop-shadow-md'
                }`}>
                  {mottoText}
                </span>
                <span className={`sanctum-masthead-text oldstyle-nums leading-tight ${
                  isLightEditorialMasthead
                    ? 'text-[13px] sm:text-[15px] text-[#8A6522]'
                    : isEditorialMasthead
                      ? 'text-[13px] sm:text-[15px] text-[#D4AF37] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                      : 'text-[13px] sm:text-[17px] md:text-[18px] text-[#D4AF37] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                }`}>
                  {mottoCitation}
                </span>
              </div>
            </div>

            {/* Right Zone (Desktop): Liturgical Calendar Trigger (Level with the Bible Verse Row) */}
            <div className="hidden md:flex relative z-20 items-end justify-end shrink-0 md:row-start-1 md:col-start-3 md:justify-self-end md:self-end">
              {renderCalendarTrigger(false, true)}
            </div>

            {/* Secondary Right Zone (Optional Callouts Below Masthead Row) */}
            {(voiceToast ||
              (onOpenAdoration && activeEstablishingImageId === 'our-lady-monstrance-connors') ||
              (onOpenAdoration &&
                activeEstablishingImageId !== 'faith-scholarship-science' &&
                activeEstablishingImageId !== 'pope-leo-peru-homecoming' &&
                activeEstablishingImageId !== 'our-lady-monstrance-connors' &&
                !isEditorialMasthead)) && (
              <div className="relative z-20 flex flex-col gap-1 text-xs shrink-0 w-full md:w-auto items-end md:row-start-2 md:col-start-3 md:justify-self-end">
                {voiceToast && (
                  <div className="px-3 py-1 rounded-lg bg-amber-950/90 border border-amber-400/60 text-amber-100 text-[11px] font-serif shadow-lg animate-fadeIn">
                    Active Lector Voice: <span className="font-bold text-amber-300">{voiceToast}</span>
                  </div>
                )}

              {onOpenAdoration && activeEstablishingImageId === 'our-lady-monstrance-connors' && (
                <div className="flex flex-col items-start sm:items-end mt-3 sm:mt-32 md:mt-40 lg:mt-44 w-full sm:max-w-[220px] md:max-w-[235px]">
                  <div
                    className="flex flex-col items-stretch justify-between text-left px-3.5 py-3.5 sm:px-4 sm:py-4 rounded-xl bg-black/50 text-stone-100 backdrop-blur-md shadow-2xl w-full border border-white/15"
                    title={activeImg.title}
                  >
                    <p className="text-[11px] sm:text-[11.5px] font-serif text-stone-100/95 leading-snug text-justify">
                      {activeImg.description}
                    </p>
                    <span
                      className="text-[10.5px] sm:text-[11px] font-serif text-amber-300/95 mt-2.5 text-left leading-snug"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Photo Credit:{' '}
                      <span className="text-amber-200 font-semibold">{creditLabel}</span>
                    </span>
                  </div>
                </div>
              )}

              {onOpenAdoration && activeEstablishingImageId !== 'faith-scholarship-science' && activeEstablishingImageId !== 'pope-leo-peru-homecoming' && activeEstablishingImageId !== 'our-lady-monstrance-connors' && !isEditorialMasthead && (
                <div className="flex flex-col items-end mt-6 lg:mt-10 max-w-[195px] sm:max-w-[210px] md:max-w-[220px]">
                  <div
                    className="flex flex-col items-end text-right px-3.5 py-3 sm:px-4 sm:py-3.5 rounded-xl bg-black/65 text-amber-200 backdrop-blur-md shadow-2xl w-full border border-white/15"
                    title={activeImg.title}
                  >
                    <div className="text-amber-300 text-sm sm:text-base font-serif font-bold tracking-wide text-right leading-snug">
                      <span className="block whitespace-nowrap">{calloutLine1}</span>
                      <span className="block whitespace-nowrap">{calloutLine2}</span>
                    </div>
                    <span className="text-xs sm:text-sm font-serif text-stone-200/95 leading-relaxed mt-1.5 text-right line-clamp-3">
                      {activeImg.description}
                    </span>
                    <span
                      className="text-[11px] font-serif text-amber-300/90 mt-1.5 text-right leading-snug"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Image credits:{' '}
                      {activeImg.attributionUrl ? (
                        <a
                          href={activeImg.attributionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-amber-200 no-underline transition-colors"
                          title="View original sacred masterpiece"
                        >
                          {creditLabel}
                        </a>
                      ) : (
                        <span>{creditLabel}</span>
                      )}
                    </span>
                  </div>
                </div>
              )}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

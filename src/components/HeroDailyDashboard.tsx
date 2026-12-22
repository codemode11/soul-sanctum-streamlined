import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  SlidersHorizontal,
  RotateCcw,
  Check,
  ChevronUp,
  ChevronDown,
  X,
  Move,
  GripVertical,
  Settings,
} from 'lucide-react';
import { MassReading } from '../types';
import { ActiveTab } from './Navigation';
import { CatholicRadioStation } from '../data/catholicRadio';
import {
  CatholicArticleItem,
  HeroRightArticleConfig,
} from '../data/catholicRssArticles';
import {
  DASHBOARD_LAYOUT_PRESETS,
  DASHBOARD_WIDGET_META,
  DEFAULT_DASHBOARD_WIDGETS,
  DashboardWidgetConfig,
  DashboardWidgetHeight,
  DashboardWidgetId,
  DashboardWidgetSize,
  loadDashboardLayout,
  saveDashboardLayout,
} from '../data/dailyDashboardWidgets';
import {
  DASHBOARD_BACKGROUND_OPTIONS,
  DashboardBackgroundId,
  getDashboardBackgroundOption,
} from '../data/dashboardBackgrounds';
import { SacredReader } from '../utils/speech';
import {
  MassReadingsPlayerWidget,
  EwtnMediaWidget,
  HolyMassLiveWidget,
  SaintOfTheDayWidget,
  ChapletRosaryWidget,
  CatholicRadioWidget,
  DivineOfficeWidget,
} from './dashboard/PrayerAndMediaWidgets';
import {
  VaticanNewsWidget,
  CatholicArticlesReaderWidget,
  MagisteriumAIWidget,
  MedjugorjeMessagesWidget,
  CatholicGlossaryWidget,
  CatholicSocialWidget,
  BibleCommentaryWidget,
} from './dashboard/NewsStudyWidgets';

export interface HeroDailyDashboardProps {
  currentDateStr: string;
  currentMassReading: MassReading;
  featuredArticle: CatholicArticleItem;
  // Global radio props
  currentRadioStation: CatholicRadioStation | null;
  radioStatus: 'idle' | 'connecting' | 'playing' | 'paused' | 'error';
  radioMuted: boolean;
  favoriteRadioIds: string[];
  onSelectRadioStation: (station: CatholicRadioStation) => void;
  onToggleRadioPlay: () => void;
  onToggleRadioMute: () => void;
  onToggleRadioFavorite: (station: CatholicRadioStation) => void;
  // Navigation & modal callbacks
  onSelectTab: (tab: ActiveTab) => void;
  onOpenAdoration: () => void;
  onOpenVaticanNews: (articleId?: string) => void;
  onOpenArticleInSection: (
    sourceId: string,
    articleId: string,
    config?: HeroRightArticleConfig | null
  ) => void;
  backgroundId: DashboardBackgroundId;
  onSelectBackground: (id: DashboardBackgroundId) => void;
}

const WIDTH_CLASSES: Record<DashboardWidgetSize, string> = {
  third: 'col-span-1 md:col-span-3 xl:col-span-4 min-w-0 w-full',
  half: 'col-span-1 md:col-span-6 xl:col-span-6 min-w-0 w-full',
  full: 'col-span-1 md:col-span-6 xl:col-span-12 min-w-0 w-full',
};

const getWidgetGridClasses = (config: DashboardWidgetConfig): string => {
  const height = config.height || 'full';
  const heightClasses =
    height === 'double'
      ? 'md:row-span-4 h-[860px] md:h-full'
      : height === 'half'
      ? 'md:row-span-1 h-[220px] md:h-full'
      : `md:row-span-2 ${config.size === 'third' ? 'h-[430px]' : 'h-[440px]'} md:h-full`;
  return `${WIDTH_CLASSES[config.size]} ${heightClasses} flex flex-col`;
};

const NEXT_SIZE: Record<DashboardWidgetSize, DashboardWidgetSize> = {
  third: 'half',
  half: 'full',
  full: 'third',
};

const NEXT_HEIGHT: Record<DashboardWidgetHeight, DashboardWidgetHeight> = {
  full: 'double',
  double: 'half',
  half: 'full',
};

export const HeroDailyDashboard: React.FC<HeroDailyDashboardProps> = ({
  currentDateStr,
  currentMassReading,
  featuredArticle,
  currentRadioStation,
  radioStatus,
  radioMuted,
  favoriteRadioIds,
  onSelectRadioStation,
  onToggleRadioPlay,
  onToggleRadioMute,
  onToggleRadioFavorite,
  onSelectTab,
  onOpenAdoration,
  onOpenVaticanNews,
  onOpenArticleInSection,
  backgroundId,
  onSelectBackground,
}) => {
  const [widgets, setWidgets] = useState<DashboardWidgetConfig[]>(() =>
    loadDashboardLayout()
  );
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [isArrangeMode, setIsArrangeMode] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const settingsMenuRef = useRef<HTMLDivElement | null>(null);
  const [activeAudioSource, setActiveAudioSource] = useState<string | null>(null);
  const [draggedId, setDraggedId] = useState<DashboardWidgetId | null>(null);
  const [dragOverId, setDragOverId] = useState<DashboardWidgetId | null>(null);

  const activeBackground = getDashboardBackgroundOption(backgroundId);

  useEffect(() => {
    saveDashboardLayout(widgets);
  }, [widgets]);

  useEffect(() => {
    if (!isSettingsOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (settingsMenuRef.current && !settingsMenuRef.current.contains(e.target as Node)) {
        setIsSettingsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSettingsOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSettingsOpen]);

  useEffect(() => {
    return () => {
      SacredReader.stop();
    };
  }, []);

  const handleClaimAudio = useCallback((sourceId: string) => {
    setActiveAudioSource(sourceId);
  }, []);

  const handleReleaseAudio = useCallback((sourceId: string) => {
    setActiveAudioSource((prev) => (prev === sourceId ? null : prev));
  }, []);

  const toggleWidgetVisibility = (id: DashboardWidgetId) => {
    setWidgets((prev) =>
      prev.map((w) => (w.id === id ? { ...w, visible: !w.visible } : w))
    );
  };

  const setWidgetSize = (id: DashboardWidgetId, size: DashboardWidgetSize) => {
    setWidgets((prev) =>
      prev.map((w) => (w.id === id ? { ...w, size } : w))
    );
  };

  const cycleWidgetSize = (id: DashboardWidgetId) => {
    setWidgets((prev) =>
      prev.map((w) => (w.id === id ? { ...w, size: NEXT_SIZE[w.size] } : w))
    );
  };

  const setWidgetHeight = (
    id: DashboardWidgetId,
    height: DashboardWidgetHeight
  ) => {
    setWidgets((prev) =>
      prev.map((w) => (w.id === id ? { ...w, height } : w))
    );
  };

  const cycleWidgetHeight = (id: DashboardWidgetId) => {
    setWidgets((prev) =>
      prev.map((w) =>
        w.id === id
          ? { ...w, height: NEXT_HEIGHT[w.height || 'full'] }
          : w
      )
    );
  };

  const moveWidget = (id: DashboardWidgetId, direction: -1 | 1) => {
    setWidgets((prev) => {
      const idx = prev.findIndex((w) => w.id === id);
      if (idx === -1) return prev;
      const target = idx + direction;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(target, 0, item);
      return copy;
    });
  };

  const moveVisibleWidget = (id: DashboardWidgetId, direction: -1 | 1) => {
    setWidgets((prev) => {
      const visibleIndices = prev
        .map((w, i) => (w.visible ? i : -1))
        .filter((i) => i !== -1);
      const currentPosInVisible = visibleIndices.findIndex(
        (fullIdx) => prev[fullIdx].id === id
      );
      if (currentPosInVisible === -1) return prev;
      const targetPosInVisible = currentPosInVisible + direction;
      if (targetPosInVisible < 0 || targetPosInVisible >= visibleIndices.length) {
        return prev;
      }
      const fromFullIdx = visibleIndices[currentPosInVisible];
      const toFullIdx = visibleIndices[targetPosInVisible];
      const copy = [...prev];
      const [moved] = copy.splice(fromFullIdx, 1);
      copy.splice(toFullIdx, 0, moved);
      return copy;
    });
  };

  const reorderWidget = useCallback(
    (fromId: DashboardWidgetId, toId: DashboardWidgetId) => {
      if (fromId === toId) return;
      setWidgets((prev) => {
        const fromIdx = prev.findIndex((w) => w.id === fromId);
        const toIdx = prev.findIndex((w) => w.id === toId);
        if (fromIdx === -1 || toIdx === -1) return prev;
        const copy = [...prev];
        const [moved] = copy.splice(fromIdx, 1);
        copy.splice(toIdx, 0, moved);
        return copy;
      });
    },
    []
  );

  const handleDragStart = useCallback(
    (id: DashboardWidgetId, e: React.DragEvent<HTMLElement>) => {
      setDraggedId(id);
      setDragOverId(null);
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', id);
      }
    },
    []
  );

  const handleDragOver = useCallback(
    (targetId: DashboardWidgetId, e: React.DragEvent<HTMLElement>) => {
      e.preventDefault();
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = 'move';
      }
      if (draggedId && draggedId !== targetId && dragOverId !== targetId) {
        setDragOverId(targetId);
      }
    },
    [draggedId, dragOverId]
  );

  const handleDragLeave = useCallback(
    (targetId: DashboardWidgetId, e: React.DragEvent<HTMLElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
        setDragOverId((prev) => (prev === targetId ? null : prev));
      }
    },
    []
  );

  const handleDrop = useCallback(
    (targetId: DashboardWidgetId, e: React.DragEvent<HTMLElement>) => {
      e.preventDefault();
      const sourceId =
        draggedId ||
        (e.dataTransfer?.getData('text/plain') as DashboardWidgetId | '');
      if (sourceId && sourceId !== targetId) {
        reorderWidget(sourceId as DashboardWidgetId, targetId);
      }
      setDraggedId(null);
      setDragOverId(null);
    },
    [draggedId, reorderWidget]
  );

  const handleDragEnd = useCallback(() => {
    setDraggedId(null);
    setDragOverId(null);
  }, []);

  const applyPreset = (presetWidgets: DashboardWidgetConfig[]) => {
    setWidgets(presetWidgets.map((w) => ({ ...w })));
  };

  const resetToDefault = () => {
    setWidgets(DEFAULT_DASHBOARD_WIDGETS.map((w) => ({ ...w })));
  };

  const visibleWidgets = widgets.filter((w) => w.visible);

  const renderWidget = (config: DashboardWidgetConfig, visibleIndex: number) => {
    const shellProps = {
      isEditing: isArrangeMode,
      isDragging: draggedId === config.id,
      isDropTarget: dragOverId === config.id && draggedId !== config.id,
      isAnyDragging: draggedId !== null,
      size: config.size,
      height: (config.height || 'full') as DashboardWidgetHeight,
      canMovePrev: visibleIndex > 0,
      canMoveNext: visibleIndex < visibleWidgets.length - 1,
      onMovePrev: () => moveVisibleWidget(config.id, -1),
      onMoveNext: () => moveVisibleWidget(config.id, 1),
      onCycleSize: () => cycleWidgetSize(config.id),
      onToggleHeight: () => cycleWidgetHeight(config.id),
      onHide: () => toggleWidgetVisibility(config.id),
      onHandleDragStart: (e: React.DragEvent<HTMLElement>) =>
        handleDragStart(config.id, e),
      onHandleDragEnd: handleDragEnd,
    };

    switch (config.id) {
      case 'mass-readings':
        return (
          <MassReadingsPlayerWidget
            reading={currentMassReading}
            activeAudioSource={activeAudioSource}
            onClaimAudio={handleClaimAudio}
            onReleaseAudio={handleReleaseAudio}
            onOpenFullReadings={() => onSelectTab('readings')}
            shellProps={shellProps}
          />
        );
      case 'ewtn-media':
        return (
          <EwtnMediaWidget
            currentRadioStation={currentRadioStation}
            radioStatus={radioStatus}
            radioMuted={radioMuted}
            onSelectRadioStation={onSelectRadioStation}
            onToggleRadioMute={onToggleRadioMute}
            onOpenAdoration={onOpenAdoration}
            onOpenHolyMassLive={() => onSelectTab('live-mass')}
            shellProps={shellProps}
          />
        );
      case 'holy-mass-live':
        return (
          <HolyMassLiveWidget
            onOpenHolyMassLive={() => onSelectTab('live-mass')}
            shellProps={shellProps}
          />
        );
      case 'saint-of-the-day':
        return (
          <SaintOfTheDayWidget
            currentDateStr={currentDateStr}
            activeAudioSource={activeAudioSource}
            onClaimAudio={handleClaimAudio}
            onReleaseAudio={handleReleaseAudio}
            onOpenSaintView={() => onSelectTab('saints')}
            shellProps={shellProps}
          />
        );
      case 'chaplet-rosary':
        return (
          <ChapletRosaryWidget
            currentDateStr={currentDateStr}
            activeAudioSource={activeAudioSource}
            onClaimAudio={handleClaimAudio}
            onReleaseAudio={handleReleaseAudio}
            onOpenRosaryView={() => onSelectTab('rosary')}
            shellProps={shellProps}
          />
        );
      case 'divine-office':
        return (
          <DivineOfficeWidget
            currentDateStr={currentDateStr}
            activeAudioSource={activeAudioSource}
            onClaimAudio={handleClaimAudio}
            onReleaseAudio={handleReleaseAudio}
            onOpenDivineOffice={() => onSelectTab('divine-office')}
            shellProps={shellProps}
          />
        );
      case 'catholic-radio':
        return (
          <CatholicRadioWidget
            currentRadioStation={currentRadioStation}
            radioStatus={radioStatus}
            radioMuted={radioMuted}
            favoriteRadioIds={favoriteRadioIds}
            onSelectRadioStation={onSelectRadioStation}
            onToggleRadioPlay={onToggleRadioPlay}
            onToggleRadioMute={onToggleRadioMute}
            onToggleRadioFavorite={onToggleRadioFavorite}
            onOpenRadioView={() => onSelectTab('catholic-radio')}
            shellProps={shellProps}
          />
        );
      case 'catholic-social':
        return (
          <CatholicSocialWidget
            onOpenCatholicSocial={() => onSelectTab('catholic-social')}
            shellProps={shellProps}
          />
        );
      case 'vatican-news':
        return (
          <VaticanNewsWidget
            currentDateStr={currentDateStr}
            onOpenVaticanNews={onOpenVaticanNews}
            shellProps={shellProps}
          />
        );
      case 'catholic-articles':
        return (
          <CatholicArticlesReaderWidget
            featuredArticle={featuredArticle}
            activeAudioSource={activeAudioSource}
            onClaimAudio={handleClaimAudio}
            onReleaseAudio={handleReleaseAudio}
            onOpenArticleInSection={onOpenArticleInSection}
            shellProps={shellProps}
          />
        );
      case 'magisterium-ai':
        return (
          <MagisteriumAIWidget
            activeAudioSource={activeAudioSource}
            onClaimAudio={handleClaimAudio}
            onReleaseAudio={handleReleaseAudio}
            onOpenMagisteriumStudio={() => onSelectTab('magisterium-ai')}
            shellProps={shellProps}
          />
        );
      case 'medjugorje-messages':
        return (
          <MedjugorjeMessagesWidget
            activeAudioSource={activeAudioSource}
            onClaimAudio={handleClaimAudio}
            onReleaseAudio={handleReleaseAudio}
            onOpenMedjugorjeView={() => onSelectTab('medjugorje')}
            shellProps={shellProps}
          />
        );
      case 'catholic-glossary':
        return (
          <CatholicGlossaryWidget
            currentDateStr={currentDateStr}
            activeAudioSource={activeAudioSource}
            onClaimAudio={handleClaimAudio}
            onReleaseAudio={handleReleaseAudio}
            onOpenGlossaryView={() => onSelectTab('catholic-glossary')}
            shellProps={shellProps}
          />
        );
      case 'bible-commentary':
        return (
          <BibleCommentaryWidget
            currentReading={currentMassReading}
            activeAudioSource={activeAudioSource}
            onClaimAudio={handleClaimAudio}
            onReleaseAudio={handleReleaseAudio}
            onOpenCommentaryView={() => onSelectTab('bible-study')}
            shellProps={shellProps}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Compact Dashboard Utility Toolbar directly below the hairline divider */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
          <span
            className={`font-cinzel text-[11px] font-bold uppercase tracking-[0.18em] ${
              activeBackground.topIsDark
                ? 'text-amber-100/95 [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.75))]'
                : 'text-[#1A173B]'
            }`}
          >
            Daily Dashboard
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isArrangeMode && (
            <button
              type="button"
              onClick={() => setIsArrangeMode(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-cinzel font-bold uppercase tracking-[0.08em] bg-[#8A6522] text-white border border-[#8A6522] hover:bg-[#75551B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Move className="w-3.5 h-3.5" />
              <span>Done Arranging</span>
            </button>
          )}

          {/* Settings Dropdown Menu (Arrange, Customize & Dashboard Background) */}
          <div ref={settingsMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setIsSettingsOpen((prev) => !prev)}
              aria-expanded={isSettingsOpen}
              aria-haspopup="menu"
              aria-label="Dashboard settings"
              title="Dashboard settings"
              className={`inline-flex items-center justify-center p-1.5 rounded-lg border transition-colors cursor-pointer shrink-0 ${
                isSettingsOpen || isCustomizeOpen
                  ? 'bg-[#25203B] text-white border-[#25203B]'
                  : 'bg-white/90 text-[#1A173B] border-[#CFC8DF] hover:border-[#25203B]'
              }`}
            >
              <Settings className="w-4 h-4" />
            </button>

            {isSettingsOpen && (
              <div
                role="menu"
                aria-label="Dashboard settings"
                className="absolute right-0 mt-2 w-[300px] sm:w-[320px] max-h-[75vh] overflow-y-auto rounded-xl bg-white/98 backdrop-blur-md border border-[#CFC8DF] shadow-[0_18px_46px_rgba(20,16,38,0.24)] p-2 z-50"
              >
                {/* Layout Controls */}
                <div className="flex flex-col gap-1 pb-2 mb-1.5 border-b border-[#EAE7F1]">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsArrangeMode((prev) => !prev);
                      setIsSettingsOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                      isArrangeMode
                        ? 'bg-[#FAF5E9] ring-1 ring-[#8A6522]/60 text-[#6B4E19]'
                        : 'hover:bg-[#F8F6FB] text-[#1A173B]'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-md flex items-center justify-center border shrink-0 ${
                        isArrangeMode
                          ? 'bg-[#8A6522] border-[#8A6522] text-white'
                          : 'bg-[#FAF8F3] border-[#E5D8C3] text-[#8A6522]'
                      }`}
                    >
                      <Move className="w-3.5 h-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-serif text-[13.5px] font-bold leading-tight">
                        {isArrangeMode ? 'Done Arranging' : 'Arrange'}
                      </div>
                      <div className="font-serif text-[11.5px] text-slate-500 leading-snug mt-0.5">
                        Drag widgets to reorder on canvas
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsCustomizeOpen((prev) => !prev);
                      setIsSettingsOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                      isCustomizeOpen
                        ? 'bg-[#F4F0F9] ring-1 ring-[#25203B]/35 text-[#1A173B]'
                        : 'hover:bg-[#F8F6FB] text-[#1A173B]'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-md flex items-center justify-center border shrink-0 ${
                        isCustomizeOpen
                          ? 'bg-[#25203B] border-[#25203B] text-white'
                          : 'bg-[#F4F0F9] border-[#CFC8DF] text-[#25203B]'
                      }`}
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-serif text-[13.5px] font-bold leading-tight">
                        Customize
                      </div>
                      <div className="font-serif text-[11.5px] text-slate-500 leading-snug mt-0.5">
                        Show, hide, and resize widgets
                      </div>
                    </div>
                  </button>
                </div>

                {/* Dashboard Background Gradients */}
                <div className="px-2.5 pt-1 pb-2 border-b border-[#EAE7F1]">
                  <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A6522]">
                    Dashboard Background
                  </div>
                  <p className="font-serif text-[12px] text-slate-600 mt-0.5">
                    Select a gradient or frosted glass backdrop
                  </p>
                </div>

                <div className="mt-1.5 flex flex-col gap-1">
                  {DASHBOARD_BACKGROUND_OPTIONS.map((option) => {
                    const isSelected = option.id === activeBackground.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={isSelected}
                        onClick={() => {
                          onSelectBackground(option.id);
                          setIsSettingsOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#F4F0F9] ring-1 ring-[#8A6522]/60'
                            : 'hover:bg-[#F8F6FB]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-7 h-10 rounded-md border border-black/15 shadow-inner shrink-0 ${option.swatchClass}`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="font-serif text-[13.5px] font-bold text-[#1A173B] leading-tight">
                            {option.label}
                          </div>
                          <div className="font-serif text-[11.5px] text-slate-500 leading-snug mt-0.5 truncate">
                            {option.description}
                          </div>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-[#25203B] text-white'
                              : 'text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Collapsible Customization Panel */}
      {isCustomizeOpen && (
        <section
          aria-label="Customize daily dashboard widgets"
          className="rounded-xl bg-white/98 border border-[#CFC8DF] shadow-[0_14px_38px_rgba(25,22,45,0.14)] p-4 sm:p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EAE7F1]">
            <div>
              <div className="font-cinzel text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#8A6522]">
                Personalize Your Hero Sanctuary
              </div>
              <h3 className="font-serif text-base font-bold text-[#1A173B]">
                Choose, drag to reorder, and resize width or vertical height (1/2, 1×, 2× V)
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={resetToDefault}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CFC8DF] hover:border-[#25203B] text-xs font-cinzel font-bold uppercase tracking-[0.06em] text-[#1A173B] cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Default</span>
              </button>
              <button
                type="button"
                onClick={() => setIsCustomizeOpen(false)}
                aria-label="Close customization panel"
                className="p-1.5 rounded-lg text-slate-500 hover:text-[#1A173B] hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-cinzel text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-500 mr-1">
              Presets:
            </span>
            {DASHBOARD_LAYOUT_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.widgets)}
                title={preset.description}
                className="px-3 py-1.5 rounded-lg border border-[#CFC8DF] hover:border-[#25203B] hover:bg-indigo-50/70 text-xs font-serif font-semibold text-[#1A173B] cursor-pointer transition-colors whitespace-nowrap"
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Per-Widget Visibility, Order, and Width Table */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 divide-y divide-[#EAE7F1] lg:divide-y-0">
            {widgets.map((w, idx) => {
              const meta = DASHBOARD_WIDGET_META[w.id];
              const isRowDragging = draggedId === w.id;
              const isRowDropTarget = dragOverId === w.id && draggedId !== w.id;
              return (
                <div
                  key={w.id}
                  data-customizer-row={w.id}
                  onDragOver={(e) => handleDragOver(w.id, e)}
                  onDragLeave={(e) => handleDragLeave(w.id, e)}
                  onDrop={(e) => handleDrop(w.id, e)}
                  className={`py-2.5 px-1.5 -mx-1.5 rounded-lg flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3 border-b border-[#EAE7F1] transition-colors ${
                    isRowDropTarget
                      ? 'bg-[#FAF8F3] ring-2 ring-[#8A6522]/70'
                      : isRowDragging
                      ? 'opacity-50 bg-indigo-50/40'
                      : ''
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <span
                      draggable
                      onDragStart={(e) => {
                        e.stopPropagation();
                        const row = e.currentTarget.closest('[data-customizer-row]');
                        if (row && e.dataTransfer) {
                          e.dataTransfer.setDragImage(row, 20, 20);
                        }
                        handleDragStart(w.id, e);
                      }}
                      onDragEnd={handleDragEnd}
                      title={`Drag to reorder ${meta.title}`}
                      aria-label={`Drag to reorder ${meta.title}`}
                      className="p-1 rounded text-slate-400 hover:text-[#8A6522] hover:bg-indigo-50 cursor-grab active:cursor-grabbing shrink-0 select-none transition-colors"
                    >
                      <GripVertical className="w-4 h-4" />
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleWidgetVisibility(w.id)}
                      className="flex items-center gap-2.5 min-w-0 text-left flex-1 cursor-pointer group"
                    >
                      <span
                        className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 transition-colors ${
                          w.visible
                            ? 'bg-[#25203B] border-[#25203B] text-white'
                            : 'bg-white border-[#CFC8DF] text-transparent group-hover:border-[#25203B]'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-serif text-sm font-bold text-[#1A173B] truncate">
                          {meta.title}
                        </div>
                        <div className="font-serif text-[11.5px] text-slate-500 truncate">
                          {meta.category}
                        </div>
                      </div>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    {/* Width Selector */}
                    <div
                      role="group"
                      aria-label={`Width for ${meta.title}`}
                      className="inline-flex items-center rounded-md border border-[#CFC8DF] overflow-hidden text-[10.5px] font-cinzel font-bold"
                    >
                      <span
                        title="Widget width"
                        className="px-1.5 py-1 bg-[#FAF8F3] text-[#8A6522] border-r border-[#EAE5D8] select-none"
                      >
                        W
                      </span>
                      {(['third', 'half', 'full'] as DashboardWidgetSize[]).map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setWidgetSize(w.id, sz)}
                          aria-pressed={w.size === sz}
                          className={`px-2 py-1 cursor-pointer transition-colors tabular-nums ${
                            w.size === sz
                              ? 'bg-[#25203B] text-white'
                              : 'text-slate-600 hover:bg-indigo-50'
                          }`}
                        >
                          {sz === 'third' ? '1/3' : sz === 'half' ? '1/2' : 'Full'}
                        </button>
                      ))}
                    </div>

                    {/* Vertical Height Selector */}
                    <div
                      role="group"
                      aria-label={`Vertical height for ${meta.title}`}
                      className="inline-flex items-center rounded-md border border-[#CFC8DF] overflow-hidden text-[10.5px] font-cinzel font-bold"
                    >
                      <span
                        title="Widget vertical height"
                        className="px-1.5 py-1 bg-[#FAF8F3] text-[#8A6522] border-r border-[#EAE5D8] select-none"
                      >
                        H
                      </span>
                      {(
                        [
                          { id: 'half', label: '1/2', title: 'Half vertical height (1/2 V)' },
                          { id: 'full', label: '1×', title: 'Standard vertical height (1× V)' },
                          { id: 'double', label: '2×', title: 'Double vertical height (2× V)' },
                        ] as { id: DashboardWidgetHeight; label: string; title: string }[]
                      ).map((ht) => {
                        const isActive = (w.height || 'full') === ht.id;
                        return (
                          <button
                            key={ht.id}
                            type="button"
                            onClick={() => setWidgetHeight(w.id, ht.id)}
                            aria-pressed={isActive}
                            title={ht.title}
                            className={`px-2 py-1 cursor-pointer transition-colors tabular-nums whitespace-nowrap ${
                              isActive
                                ? 'bg-[#25203B] text-white'
                                : 'text-slate-600 hover:bg-indigo-50'
                            }`}
                          >
                            {ht.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Up / Down Order Controls */}
                    <button
                      type="button"
                      onClick={() => moveWidget(w.id, -1)}
                      disabled={idx === 0}
                      aria-label={`Move ${meta.title} up`}
                      className="p-1 rounded text-[#1A173B] hover:bg-indigo-50 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveWidget(w.id, 1)}
                      disabled={idx === widgets.length - 1}
                      aria-label={`Move ${meta.title} down`}
                      className="p-1 rounded text-[#1A173B] hover:bg-indigo-50 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Main 12-Column Responsive Widget Grid */}
      {visibleWidgets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-6 xl:grid-cols-12 md:grid-flow-row-dense md:auto-rows-[212px] xl:auto-rows-[210px] gap-4 lg:gap-5 items-stretch">
          {visibleWidgets.map((config, visibleIndex) => (
            <div
              key={config.id}
              data-widget-card={config.id}
              draggable={isArrangeMode}
              onDragStart={(e) => {
                if ((e.target as HTMLElement)?.closest('button, a, input, select, textarea')) {
                  e.preventDefault();
                  return;
                }
                handleDragStart(config.id, e);
              }}
              onDragOver={(e) => handleDragOver(config.id, e)}
              onDragLeave={(e) => handleDragLeave(config.id, e)}
              onDrop={(e) => handleDrop(config.id, e)}
              onDragEnd={handleDragEnd}
              className={`${getWidgetGridClasses(config)} ${
                isArrangeMode ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
            >
              {renderWidget(config, visibleIndex)}
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl bg-white/95 border border-[#CFC8DF] p-8 text-center space-y-3">
          <p className="font-serif text-base text-[#1A173B]">
            All daily dashboard widgets are currently hidden.
          </p>
          <button
            type="button"
            onClick={resetToDefault}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#25203B] hover:bg-[#161329] text-white font-cinzel text-xs font-bold uppercase tracking-[0.12em] cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restore All Widgets</span>
          </button>
        </div>
      )}
    </div>
  );
};

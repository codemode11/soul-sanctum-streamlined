import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  RefreshCw,
  Volume2,
  Square,
  ChevronLeft,
  ChevronRight,
  Search,
  Send,
  Loader2,
  BookOpen,
  ArrowLeft,
  Copy,
  Check,
  ExternalLink,
  Minus,
  Plus,
} from 'lucide-react';
import { CatholicNewsItem, MassReading } from '../../types';
import {
  fetchLiveVaticanNews,
  getDailyFiveVaticanStories,
} from '../../data/news';
import {
  CATHOLIC_RSS_SOURCES,
  CURATED_CATHOLIC_ARTICLES,
  HERO_RIGHT_ARTICLES,
  CatholicArticleItem,
  HeroRightArticleConfig,
  createHeroRightArticleStub,
  fetchFullCatholicArticleContent,
} from '../../data/catholicRssArticles';
import {
  searchCatholicInternet,
  synthesizeResearchResponse,
} from '../../utils/catholicInternetResearch';
import { MEDJUGORJE_MESSAGES, MedjugorjeMessage } from '../../data/medjugorjeMessages';
import { CATHOLIC_TERMS_DATABASE } from '../../data/terms';
import {
  CATHOLIC_FACEBOOK_POSTS,
  CATHOLIC_FACEBOOK_SOURCES,
  CATHOLIC_INSTAGRAM_SOURCES,
  CatholicFacebookPost,
} from '../../data/catholicSocial';
import {
  getDailyGospelCommentaries,
  getThreeMonthDailyCommentaries,
} from '../../data/commentary';
import { parseStructuredCommentary } from '../StructuredCommentary';
import { SacredReader } from '../../utils/speech';
import { toCurvedQuotes } from '../../utils/typography';
import vaticanNewsBannerImg from '../../assets/images/vatican_news_banner_40.jpg';
import catholicAnswersCoverImg from '../../assets/images/catholic_answers_cover_clean.jpg';
import magisteriumBannerImg from '../../assets/images/magisterium_banner_40.jpg';
import catholicGlossaryBannerImg from '../../assets/images/catholic_glossary_banner_40.jpg';
import catholicSocialBannerImg from '../../assets/images/catholic_social_banner_40.jpg';
import bibleCommentaryBannerImg from '../../assets/images/bible_commentary_banner_40.jpg';
import catholicProphecyBannerImg from '../../assets/images/catholic_prophecy_banner_40.jpg';
import { DashboardCardShell, DashboardCardShellProps } from './PrayerAndMediaWidgets';

type ShellPassthrough = Omit<
  DashboardCardShellProps,
  'kicker' | 'title' | 'subtitle' | 'actionLabel' | 'onAction' | 'children'
>;

/* ============================================================================
   WIDGET 6: VATICAN NEWS WIDGET
   ============================================================================ */
interface VaticanNewsWidgetProps {
  currentDateStr: string;
  onOpenVaticanNews: (articleId?: string) => void;
  shellProps: ShellPassthrough;
}

export const VaticanNewsWidget: React.FC<VaticanNewsWidgetProps> = ({
  currentDateStr,
  onOpenVaticanNews,
  shellProps,
}) => {
  const fallbackStories = useMemo(
    () => getDailyFiveVaticanStories(currentDateStr),
    [currentDateStr]
  );
  const [stories, setStories] = useState<CatholicNewsItem[]>(fallbackStories);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLiveFeed, setIsLiveFeed] = useState(false);

  useEffect(() => {
    setStories(fallbackStories);
  }, [fallbackStories]);

  const loadLive = async (force = false) => {
    setIsRefreshing(true);
    try {
      const live = await fetchLiveVaticanNews(force);
      if (live && live.length > 0) {
        setStories(live.slice(0, 5));
        setIsLiveFeed(live[0].id.startsWith('vatican-live-'));
      }
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadLive(false);
  }, []);

  return (
    <DashboardCardShell
      {...shellProps}
      kicker={isLiveFeed ? 'Official Holy See Feed · Live' : 'Holy See Dispatches'}
      title="Vatican News"
      subtitle="Papal addresses, Apostolic journeys, and Universal Church reports"
      actionLabel="All News"
      onAction={() => onOpenVaticanNews()}
      banner={{
        imageSrc: vaticanNewsBannerImg,
        imageAlt: 'Vatican News',
        imageClassName: 'object-[50%_14%]',
        borderClassName: 'border-amber-900/40',
        showLiveDot: isLiveFeed,
      }}
      headerRight={
        <button
          type="button"
          onClick={() => loadLive(true)}
          disabled={isRefreshing}
          aria-label="Refresh Vatican News"
          title="Refresh live Vatican News"
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#DCCFC2] bg-white hover:border-[#3A2113] text-[#2C190E] text-[10.5px] font-cinzel font-bold uppercase tracking-[0.06em] cursor-pointer transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-3 h-3 text-[#8A6522] ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      }
    >
      <div className="divide-y divide-[#EFE8E0] flex-1">
        {stories.slice(0, 4).map((story, idx) => (
          <button
            key={story.id}
            type="button"
            onClick={() => onOpenVaticanNews(story.id)}
            className={`w-full text-left py-2.5 first:pt-0 last:pb-0 group cursor-pointer transition-colors block`}
          >
            <div className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="font-cinzel font-bold uppercase tracking-[0.12em] text-[#8A6522]">
                {story.category}
              </span>
              <span className="font-serif text-slate-400 tabular-nums shrink-0">
                {story.date}
              </span>
            </div>
            <h4 className="font-serif text-[16px] font-bold text-[#2C190E] group-hover:text-[#8A5A2B] leading-snug mt-0.5 transition-colors">
              {toCurvedQuotes(story.title)}
            </h4>
            {story.summary && (
              <p className="font-serif text-[14.5px] text-slate-600 leading-relaxed mt-1 whitespace-pre-line">
                {toCurvedQuotes(story.summary)}
              </p>
            )}
          </button>
        ))}
      </div>
    </DashboardCardShell>
  );
};

/* ============================================================================
   WIDGET 7: CATHOLIC ARTICLES WIDGET WITH DESIGNATED READER
   ============================================================================ */
interface CatholicArticlesReaderWidgetProps {
  featuredArticle: CatholicArticleItem;
  activeAudioSource: string | null;
  onClaimAudio: (sourceId: string) => void;
  onReleaseAudio: (sourceId: string) => void;
  onOpenArticleInSection: (
    sourceId: string,
    articleId: string,
    config?: HeroRightArticleConfig | null
  ) => void;
  shellProps: ShellPassthrough;
}

export const CatholicArticlesReaderWidget: React.FC<CatholicArticlesReaderWidgetProps> = ({
  featuredArticle,
  activeAudioSource,
  onClaimAudio,
  onReleaseAudio,
  onOpenArticleInSection,
  shellProps,
}) => {
  const AUDIO_ID = 'widget-catholic-articles-reader';
  const [selectedSourceFilter, setSelectedSourceFilter] = useState<string>('all');
  const [activeReaderArticle, setActiveReaderArticle] = useState<CatholicArticleItem | null>(null);
  const [readerFullText, setReaderFullText] = useState<string | null>(null);
  const [readerReadTime, setReaderReadTime] = useState<string | null>(null);
  const [isLoadingReader, setIsLoadingReader] = useState(false);
  const [readerFontScale, setReaderFontScale] = useState<number>(0); // -1, 0, 1

  const combinedArticles = useMemo(() => {
    const heroStubs: CatholicArticleItem[] = HERO_RIGHT_ARTICLES.map((cfg) =>
      createHeroRightArticleStub(cfg)
    );
    const seen = new Set<string>();
    const list: CatholicArticleItem[] = [];

    for (const item of [featuredArticle, ...heroStubs, ...CURATED_CATHOLIC_ARTICLES]) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        list.push(item);
      }
    }
    return list;
  }, [featuredArticle]);

  const filteredArticles = useMemo(() => {
    if (selectedSourceFilter === 'all') return combinedArticles.slice(0, 6);
    return combinedArticles
      .filter((a) => a.sourceId === selectedSourceFilter)
      .slice(0, 6);
  }, [combinedArticles, selectedSourceFilter]);

  const isPlayingHere = activeAudioSource === AUDIO_ID;

  const openInDesignatedReader = async (article: CatholicArticleItem) => {
    setActiveReaderArticle(article);
    setReaderFullText(null);
    setReaderReadTime(article.readTime);

    if (article.link && /^https?:\/\//i.test(article.link)) {
      setIsLoadingReader(true);
      try {
        const fetched = await fetchFullCatholicArticleContent(article.link);
        if (fetched?.content) {
          setReaderFullText(fetched.content);
          setReaderReadTime(fetched.readTime);
        }
      } finally {
        setIsLoadingReader(false);
      }
    }
  };

  const handleCloseReader = () => {
    if (isPlayingHere) {
      SacredReader.stop();
      onReleaseAudio(AUDIO_ID);
    }
    setActiveReaderArticle(null);
    setReaderFullText(null);
  };

  const handleToggleReaderAudio = () => {
    if (!activeReaderArticle) return;
    if (isPlayingHere) {
      SacredReader.stop();
      onReleaseAudio(AUDIO_ID);
      return;
    }
    const textToSpeak = `${activeReaderArticle.title}, by ${activeReaderArticle.author}. ${
      readerFullText || activeReaderArticle.content || activeReaderArticle.summary
    }`;
    onClaimAudio(AUDIO_ID);
    SacredReader.speak(textToSpeak, () => onReleaseAudio(AUDIO_ID));
  };

  const readerParagraphs = useMemo(() => {
    if (!activeReaderArticle) return [];
    const raw = (readerFullText || activeReaderArticle.content || activeReaderArticle.summary || '').trim();
    return raw
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
  }, [activeReaderArticle, readerFullText]);

  const readerTextClass =
    readerFontScale === -1
      ? 'text-[15px]'
      : readerFontScale === 1
        ? 'text-[18.5px]'
        : 'text-[16.5px]';

  return (
    <DashboardCardShell
      {...shellProps}
      kicker={activeReaderArticle ? `Designated Reader · ${activeReaderArticle.sourceName}` : 'Catholic Journalism & Essays'}
      title={activeReaderArticle ? toCurvedQuotes(activeReaderArticle.title) : 'Catholic Articles & Reader'}
      subtitle={
        activeReaderArticle
          ? `by ${activeReaderArticle.author} · ${readerReadTime || activeReaderArticle.readTime}`
          : 'Click any article to read immediately in the integrated reader'
      }
      actionLabel="Full Section"
      onAction={() => {
        if (activeReaderArticle) {
          const heroCfg =
            HERO_RIGHT_ARTICLES.find((h) => h.id === activeReaderArticle.id) || null;
          onOpenArticleInSection(
            activeReaderArticle.sourceId,
            activeReaderArticle.id,
            heroCfg
          );
        } else {
          onOpenArticleInSection(
            featuredArticle.sourceId,
            featuredArticle.id,
            null
          );
        }
      }}
      banner={{
        borderClassName: 'border-amber-900/40',
        customMedia: (
          <div className="relative w-full h-[74px]">
            <div className="absolute left-[0%] top-1/2 -translate-y-1/2 w-[30%] aspect-[3/4] overflow-hidden border border-amber-200/25 shadow-[-4px_3px_8px_rgba(0,0,0,0.68)] z-10 brightness-[0.86]">
              <img src="/assets/aistudio/image_b7c5319b.png" alt="" decoding="async" className="h-full w-full object-cover object-top" />
            </div>
            <div className="absolute left-[14%] top-1/2 -translate-y-1/2 w-[30%] aspect-[3/4] overflow-hidden border border-amber-200/30 shadow-[-5px_3px_9px_rgba(0,0,0,0.74)] z-20 brightness-[0.90]">
              <img src="/assets/aistudio/image_a4bdeb02.png" alt="" decoding="async" className="h-full w-full object-cover object-top" />
            </div>
            <div className="absolute left-[28%] top-1/2 -translate-y-1/2 w-[30%] aspect-[3/4] overflow-hidden border border-amber-200/35 shadow-[-5px_3px_10px_rgba(0,0,0,0.78)] z-30 brightness-[0.94]">
              <img src="/assets/aistudio/image_9aad468b.png" alt="" decoding="async" className="h-full w-full object-cover object-top" />
            </div>
            <div className="absolute left-[42%] top-1/2 -translate-y-1/2 w-[30%] aspect-[3/4] overflow-hidden border border-amber-200/45 shadow-[-6px_3px_11px_rgba(0,0,0,0.82)] z-40">
              <img src="/assets/aistudio/image_6b7ae47f.png" alt="" decoding="async" className="h-full w-full object-cover object-top" />
            </div>
            <div className="absolute left-[56%] top-1/2 -translate-y-1/2 w-[30%] aspect-[3/4] overflow-hidden border border-amber-200/55 shadow-[-6px_3px_12px_rgba(0,0,0,0.86)] z-50">
              <img src="/assets/aistudio/image_332d1a4e.png" alt="" decoding="async" className="h-full w-full object-cover object-top" />
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[30%] aspect-[3/4] overflow-hidden border border-amber-300/75 shadow-[-7px_3px_14px_rgba(0,0,0,0.92)] z-[60]">
              <img src={catholicAnswersCoverImg} alt="" decoding="async" className="h-full w-full object-cover object-top" />
            </div>
          </div>
        ),
      }}
    >
      {activeReaderArticle ? (
        /* DESIGNATED READER MODE */
        <div className="flex flex-col gap-3 flex-1 min-h-0">
          {/* Reader Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#EFE8E0]">
            <button
              type="button"
              onClick={handleCloseReader}
              className="inline-flex items-center gap-1 text-xs font-cinzel font-bold uppercase tracking-[0.08em] text-[#3A2113] hover:text-[#8A6522] cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Articles List</span>
            </button>

            <div className="flex items-center gap-2">
              <div className="inline-flex items-center border border-[#DCCFC2] rounded-md overflow-hidden">
                <button
                  type="button"
                  onClick={() => setReaderFontScale((s) => Math.max(-1, s - 1))}
                  disabled={readerFontScale <= -1}
                  aria-label="Decrease reader text size"
                  className="px-2 py-1 text-[#2C190E] hover:bg-amber-50 disabled:opacity-35 cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="px-1.5 text-[11px] font-serif text-slate-600 select-none">Aa</span>
                <button
                  type="button"
                  onClick={() => setReaderFontScale((s) => Math.min(1, s + 1))}
                  disabled={readerFontScale >= 1}
                  aria-label="Increase reader text size"
                  className="px-2 py-1 text-[#2C190E] hover:bg-amber-50 disabled:opacity-35 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleToggleReaderAudio}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#3A2113] hover:bg-[#21120A] text-white text-[11px] font-cinzel font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors"
              >
                {isPlayingHere ? (
                  <>
                    <Square className="w-3 h-3 fill-current" />
                    <span>Stop</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3 h-3" />
                    <span>Listen</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Scrollable Editorial Reader Body */}
          <div className="flex-1 min-h-0 overflow-y-auto pr-1.5 space-y-3 font-serif text-slate-800 leading-relaxed">
            {isLoadingReader && (
              <div className="flex items-center gap-2 text-xs text-[#8A6522] font-serif italic">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Retrieving complete article text for the reader…</span>
              </div>
            )}
            {readerParagraphs.map((para, idx) => (
              <p key={idx} className={readerTextClass}>
                {toCurvedQuotes(para)}
              </p>
            ))}
          </div>

          {/* Reader Footer */}
          <div className="pt-2 border-t border-[#EFE8E0] flex items-center justify-between gap-2 text-xs font-serif text-slate-500">
            <span className="truncate">{activeReaderArticle.publishedDate}</span>
            {activeReaderArticle.link && /^https?:\/\//i.test(activeReaderArticle.link) && (
              <a
                href={activeReaderArticle.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#3A2113] hover:text-[#8A6522] font-medium shrink-0"
              >
                <span>Original Source</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      ) : (
        /* ARTICLE DIRECTORY MODE */
        <div className="flex flex-col gap-3 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-serif text-xs text-slate-500">
              Select a publication or open any story directly
            </span>
            <select
              aria-label="Filter Catholic articles by source"
              value={selectedSourceFilter}
              onChange={(e) => setSelectedSourceFilter(e.target.value)}
              className="text-xs font-serif text-[#2C190E] bg-white border border-[#DCCFC2] rounded-md px-2 py-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#593824]"
            >
              <option value="all">Featured & All Sources</option>
              {CATHOLIC_RSS_SOURCES.slice(0, 10).map((src) => (
                <option key={src.id} value={src.id}>
                  {src.shortName}
                </option>
              ))}
            </select>
          </div>

          <div className="divide-y divide-[#EFE8E0] flex-1">
            {filteredArticles.slice(0, 4).map((article) => (
              <div
                key={article.id}
                className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => openInDesignatedReader(article)}
                  className="text-left group flex-1 min-w-0 cursor-pointer"
                >
                  <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.14em] text-[#8A6522]">
                    {article.sourceName} · {article.readTime}
                  </div>
                  <h4 className="font-serif text-[16px] font-bold text-[#2C190E] group-hover:text-[#8A5A2B] leading-snug mt-0.5 line-clamp-2 transition-colors">
                    {toCurvedQuotes(article.title)}
                  </h4>
                  <div className="font-serif italic text-xs text-slate-500 mt-0.5 truncate">
                    by {article.author}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => openInDesignatedReader(article)}
                  className="mt-1 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DCCFC2] hover:border-[#3A2113] hover:bg-[#3A2113] hover:text-white text-[#2C190E] text-[11px] font-cinzel font-bold uppercase tracking-[0.06em] cursor-pointer transition-colors shrink-0"
                >
                  <BookOpen className="w-3 h-3" />
                  <span>Read</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardCardShell>
  );
};

/* ============================================================================
   WIDGET 8: MAGISTERIUM AI WIDGET
   ============================================================================ */
interface MagisteriumCitationItem {
  documentTitle: string;
  documentAuthor?: string;
  sourceUrl?: string;
}

interface MagisteriumAIWidgetProps {
  activeAudioSource: string | null;
  onClaimAudio: (sourceId: string) => void;
  onReleaseAudio: (sourceId: string) => void;
  onOpenMagisteriumStudio: () => void;
  shellProps: ShellPassthrough;
}

const QUICK_MAGISTERIUM_PROMPTS = [
  'What does the Catechism teach about the Real Presence?',
  'Explain the four Marian dogmas of the Catholic Church.',
  'What are the precepts of the Church in Canon Law?',
];

export const MagisteriumAIWidget: React.FC<MagisteriumAIWidgetProps> = ({
  activeAudioSource,
  onClaimAudio,
  onReleaseAudio,
  onOpenMagisteriumStudio,
  shellProps,
}) => {
  const AUDIO_ID = 'widget-magisterium-ai';
  const [question, setQuestion] = useState('');
  const [lastAsked, setLastAsked] = useState<string | null>(null);
  const [answer, setAnswer] = useState<string | null>(null);
  const [citations, setCitations] = useState<MagisteriumCitationItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const isPlayingHere = activeAudioSource === AUDIO_ID;

  const submitQuery = async (overridePrompt?: string) => {
    const promptToSend = (overridePrompt ?? question).trim();
    if (!promptToSend || isLoading) return;

    setIsLoading(true);
    setLastAsked(promptToSend);
    setQuestion('');

    try {
      let resolvedReply: string | null = null;
      let resolvedCitations: MagisteriumCitationItem[] = [];

      try {
        const res = await fetch('/api/magisterium', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          credentials: 'same-origin',
          body: JSON.stringify({
            prompt: promptToSend,
            history: [],
            returnRelatedQuestions: false,
            inquiryDate: new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            }),
          }),
        });
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('application/json')) {
          const parsed = await res.json();
          if (parsed && typeof parsed.reply === 'string' && parsed.reply.trim()) {
            resolvedReply = parsed.reply.trim();
            resolvedCitations = Array.isArray(parsed.citations) ? parsed.citations : [];
          }
        }
      } catch {
        // Fallback below
      }

      if (!resolvedReply) {
        const liveSources = await searchCatholicInternet(promptToSend).catch(() => []);
        resolvedReply = synthesizeResearchResponse(promptToSend, liveSources);
        resolvedCitations = liveSources.slice(0, 3).map((src) => ({
          documentTitle: src.title,
          documentAuthor: src.domain,
          sourceUrl: src.url,
        }));
      }

      setAnswer(resolvedReply);
      setCitations(resolvedCitations);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleAudio = () => {
    if (!answer) return;
    if (isPlayingHere) {
      SacredReader.stop();
      onReleaseAudio(AUDIO_ID);
      return;
    }
    const clean = answer
      .replace(/[*#_`>~]/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\n\n+/g, '. ');
    onClaimAudio(AUDIO_ID);
    SacredReader.speak(clean, () => onReleaseAudio(AUDIO_ID));
  };

  const handleCopy = async () => {
    if (!answer) return;
    try {
      await navigator.clipboard.writeText(answer);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <DashboardCardShell
      {...shellProps}
      kicker="Catechism · Canon Law · Councils"
      title="Magisterium AI"
      subtitle="Grounded Catholic doctrinal inquiry with citations"
      actionLabel="Full Studio"
      onAction={onOpenMagisteriumStudio}
      banner={{
        imageSrc: magisteriumBannerImg,
        imageAlt: 'Magisterium AI',
        imageClassName: 'object-center brightness-[1.06] contrast-[1.05]',
        imageWrapperClassName: 'mix-blend-lighten',
      }}
    >
      <div className="flex flex-col gap-3 flex-1 justify-between">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitQuery();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask a Catholic doctrinal question…"
            aria-label="Ask Magisterium AI a question"
            className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-[#DCCFC2] bg-white font-serif text-[13.5px] text-[#2C190E] placeholder:text-slate-400 focus:outline-none focus:border-[#3A2113]"
          />
          <button
            type="submit"
            disabled={isLoading || !question.trim()}
            aria-label="Submit Magisterium AI inquiry"
            className="h-9 px-3 rounded-lg bg-[#3A2113] hover:bg-[#21120A] disabled:opacity-45 text-white inline-flex items-center justify-center cursor-pointer transition-colors shrink-0"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
          </button>
        </form>

        {isLoading ? (
          <div className="flex items-center gap-2 py-6 text-xs font-serif italic text-[#8A6522]">
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
            <span>Consulting the Catechism, Councils, and Magisterial archives…</span>
          </div>
        ) : answer ? (
          <div className="flex flex-col gap-2.5 flex-1">
            {lastAsked && (
              <div className="font-serif text-xs font-semibold text-[#8A6522] line-clamp-1">
                Q: {lastAsked}
              </div>
            )}
            <div className="flex-1 min-h-0 overflow-y-auto pr-1 font-serif text-[15px] text-slate-800 leading-relaxed whitespace-pre-line">
              {answer.replace(/\*\*/g, '')}
            </div>
            {citations.length > 0 && (
              <div className="text-[11px] font-serif text-slate-500 truncate pt-1 border-t border-[#EFE8E0]">
                Sources: {citations.slice(0, 2).map((c) => c.documentTitle).join(' · ')}
              </div>
            )}
            <div className="pt-2 border-t border-[#EFE8E0] flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleToggleAudio}
                  className="inline-flex items-center gap-1 text-xs font-cinzel font-bold uppercase tracking-[0.06em] text-[#3A2113] hover:text-[#8A6522] cursor-pointer"
                >
                  {isPlayingHere ? (
                    <>
                      <Square className="w-3 h-3 fill-current text-[#8A6522]" />
                      <span>Stop</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-[#8A6522]" />
                      <span>Listen</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-xs font-cinzel font-bold uppercase tracking-[0.06em] text-slate-500 hover:text-[#2C190E] cursor-pointer"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAnswer(null);
                  setLastAsked(null);
                }}
                className="text-[11px] font-serif text-slate-500 hover:text-[#2C190E] cursor-pointer"
              >
                New Question
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-1.5 flex-1 flex flex-col justify-center">
            <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Suggested Inquiries
            </div>
            <div className="divide-y divide-[#EFE8E0]">
              {QUICK_MAGISTERIUM_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => submitQuery(prompt)}
                  className="w-full text-left py-2 font-serif text-[14.5px] text-[#2C190E] hover:text-[#8A6522] cursor-pointer transition-colors block"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardCardShell>
  );
};

/* ============================================================================
   WIDGET 9: MEDJUGORJE MESSAGES WIDGET
   ============================================================================ */
interface MedjugorjeMessagesWidgetProps {
  activeAudioSource: string | null;
  onClaimAudio: (sourceId: string) => void;
  onReleaseAudio: (sourceId: string) => void;
  onOpenMedjugorjeView: () => void;
  shellProps: ShellPassthrough;
}

interface WidgetMedjugorjeRecord {
  id: string;
  date: string;
  displayDate: string;
  seerName: string;
  seerTitle?: string;
  seerType?: MedjugorjeMessage['seerType'];
  title: string;
  messageText: string;
  themes: string[];
  scriptureAnchor?: MedjugorjeMessage['scriptureAnchor'];
}

function formatWidgetMedjugorjeDate(isoDate: string): string {
  const parts = isoDate.split('-').map((n) => parseInt(n, 10));
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return isoDate;
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const month = monthNames[(parts[1] || 1) - 1] || '';
  return `${month} ${parts[2]}, ${parts[0]}`;
}

export const MedjugorjeMessagesWidget: React.FC<MedjugorjeMessagesWidgetProps> = ({
  activeAudioSource,
  onClaimAudio,
  onReleaseAudio,
  onOpenMedjugorjeView,
  shellProps,
}) => {
  const AUDIO_ID = 'widget-medjugorje-messages';
  const [allMessages, setAllMessages] = useState<WidgetMedjugorjeRecord[]>(MEDJUGORJE_MESSAGES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [messageIdx, setMessageIdx] = useState(0);

  // Lazily load the full 1981–2026 historical archive and sync latest live official messages
  useEffect(() => {
    let active = true;

    const loadArchiveAndLive = async () => {
      const curatedByKey = new Map<string, MedjugorjeMessage>();
      for (const c of MEDJUGORJE_MESSAGES) {
        curatedByKey.set(`${c.date}|${c.seerType}|${c.seerName}`, c);
        curatedByKey.set(`${c.date}|${c.seerType}`, c);
      }

      let combined: WidgetMedjugorjeRecord[] = [...MEDJUGORJE_MESSAGES];

      try {
        const mod = await import('../../data/medjugorjeFullArchive.json');
        const records = (mod.default || mod) as WidgetMedjugorjeRecord[];
        if (Array.isArray(records) && records.length > 0) {
          const usedCurated = new Set<string>();
          const hydrated: WidgetMedjugorjeRecord[] = records.map((rec) => {
            const curated =
              curatedByKey.get(`${rec.date}|${rec.seerType}|${rec.seerName}`) ||
              (rec.seerType === 'monthly-world'
                ? curatedByKey.get(`${rec.date}|monthly-world`)
                : undefined);
            if (curated) {
              usedCurated.add(curated.id);
              return {
                ...rec,
                title: curated.title || rec.title,
                displayDate: curated.displayDate || rec.displayDate,
                themes: curated.themes?.length ? curated.themes : rec.themes || [],
                scriptureAnchor: curated.scriptureAnchor,
              };
            }
            return {
              ...rec,
              themes: Array.isArray(rec.themes) ? rec.themes : [],
            };
          });

          const existingDateSeer = new Set(hydrated.map((m) => `${m.date}|${m.seerName}`));
          for (const c of MEDJUGORJE_MESSAGES) {
            if (usedCurated.has(c.id)) continue;
            if (
              c.date === '1981-06-25' ||
              c.date === '1981-06-26' ||
              c.date === '1984-03-01' ||
              existingDateSeer.has(`${c.date}|${c.seerName}`)
            ) {
              continue;
            }
            hydrated.push(c);
          }

          combined = hydrated;
        }
      } catch {
        // Keep curated fallback if archive chunk fails
      }

      try {
        const res = await fetch('/api/medjugorje-messages', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.messages) && data.messages.length > 0) {
            for (const live of data.messages) {
              if (!live?.date || !live?.messageText) continue;
              const existingIdx = combined.findIndex((m) => m.date === live.date);
              if (existingIdx >= 0) {
                combined[existingIdx] = {
                  ...combined[existingIdx],
                  messageText: live.messageText,
                };
              } else {
                const dayStr = String(live.date || '').split('-')[2];
                const isMonthly =
                  live.type === 'monthly' ||
                  (dayStr === '25' && /^dear children/i.test(String(live.messageText || '').trim()));
                combined.push({
                  id: live.id || `medj-live-${live.date}`,
                  date: live.date,
                  displayDate: formatWidgetMedjugorjeDate(live.date),
                  seerName: isMonthly ? 'Marija Pavlović-Lunetti' : 'Medjugorje Visionary',
                  seerType: isMonthly ? 'monthly-world' : 'annual',
                  title: isMonthly ? 'Monthly Message to the Parish and the World' : 'Annual Apparition Message',
                  messageText: live.messageText,
                  themes: isMonthly ? ['Prayer', 'Peace'] : ['Prayer', 'Peace'],
                });
              }
            }
          }
        }
      } catch {
        // Keep local archive on network failure
      }

      combined.sort((a, b) => b.date.localeCompare(a.date));
      if (active) {
        setAllMessages(combined);
      }
    };

    let lastSyncAt = Date.now();
    loadArchiveAndLive();

    const refreshOnReturn = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastSyncAt > 15 * 60 * 1000) {
        lastSyncAt = Date.now();
        loadArchiveAndLive();
      }
    };

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        lastSyncAt = Date.now();
        loadArchiveAndLive();
      }
    }, 30 * 60 * 1000);

    window.addEventListener('focus', refreshOnReturn);
    document.addEventListener('visibilitychange', refreshOnReturn);

    return () => {
      active = false;
      window.clearInterval(intervalId);
      window.removeEventListener('focus', refreshOnReturn);
      document.removeEventListener('visibilitychange', refreshOnReturn);
    };
  }, []);

  const availableYears = useMemo(() => {
    const years = Array.from(
      new Set(allMessages.map((m) => String(m.date || '').slice(0, 4)).filter((y) => /^\d{4}$/.test(y)))
    ).sort((a, b) => b.localeCompare(a));
    return years;
  }, [allMessages]);

  const filteredMessages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    return allMessages.filter((msg) => {
      if (selectedYear !== 'all' && !msg.date.startsWith(selectedYear)) {
        return false;
      }
      if (tokens.length === 0) return true;
      const haystack = `${msg.displayDate} ${msg.date} ${msg.seerName} ${msg.title} ${msg.messageText} ${(msg.themes || []).join(' ')}`.toLowerCase();
      return tokens.every((tok) => haystack.includes(tok));
    });
  }, [allMessages, searchQuery, selectedYear]);

  const total = filteredMessages.length;
  const safeIdx = total > 0 ? messageIdx % total : 0;
  const activeMessage = total > 0 ? filteredMessages[safeIdx] : null;
  const isPlayingHere = activeAudioSource === AUDIO_ID;
  const isFiltered = searchQuery.trim().length > 0 || selectedYear !== 'all';

  const handleToggleAudio = () => {
    if (!activeMessage) return;
    if (isPlayingHere) {
      SacredReader.stop();
      onReleaseAudio(AUDIO_ID);
      return;
    }
    onClaimAudio(AUDIO_ID);
    const spoken = `Message of Our Lady of Medjugorje, ${activeMessage.displayDate}, through ${activeMessage.seerName}. ${activeMessage.messageText}`;
    SacredReader.speak(spoken, () => onReleaseAudio(AUDIO_ID));
  };

  return (
    <DashboardCardShell
      {...shellProps}
      kicker={
        activeMessage
          ? `Queen of Peace · ${activeMessage.displayDate}`
          : 'Queen of Peace · 1981–2026 Archive'
      }
      title="Medjugorje Messages"
      subtitle={
        activeMessage
          ? `${activeMessage.seerName} · ${activeMessage.title}`
          : 'Search Our Lady’s messages from 1981 to 2026'
      }
      actionLabel="All Messages"
      onAction={onOpenMedjugorjeView}
      banner={{
        imageSrc: catholicProphecyBannerImg,
        imageAlt: 'Our Lady of Medjugorje with the visionaries',
        imageClassName: 'object-center',
        bgClassName: 'bg-[#1C120C]',
        borderClassName: 'border-amber-500/30',
      }}
    >
      <div
        className={
          shellProps.height === 'half'
            ? 'flex flex-col gap-2'
            : 'flex flex-col gap-2.5 flex-1 min-h-0 overflow-hidden'
        }
      >
        {/* Search Bar + Year Selector (1981–2026) */}
        <div className="shrink-0 flex items-center gap-1.5">
          <div className="relative flex-1 min-w-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setMessageIdx(0);
              }}
              placeholder="Search 1981–2026 (word, date, seer)…"
              aria-label="Search Medjugorje messages from 1981 to 2026"
              className="w-full pl-8 pr-2.5 py-1.5 rounded-lg border border-[#DCCFC2] bg-white font-serif text-[12.5px] text-[#2C190E] placeholder:text-slate-400 focus:outline-none focus:border-[#3A2113]"
            />
          </div>
          <select
            aria-label="Filter Medjugorje messages by year"
            value={selectedYear}
            onChange={(e) => {
              setSelectedYear(e.target.value);
              setMessageIdx(0);
            }}
            className="shrink-0 rounded-lg border border-[#DCCFC2] bg-white px-2 py-1.5 font-serif text-[12px] font-semibold text-[#2C190E] focus:outline-none focus:border-[#3A2113]"
          >
            <option value="all">1981–2026</option>
            {availableYears.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
        </div>

        {/* Result Counter & Prev/Next Controls */}
        <div className="shrink-0 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-cinzel text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#8A6522] tabular-nums truncate">
              {total > 0
                ? `${safeIdx + 1} of ${total.toLocaleString()} ${total === 1 ? 'Message' : 'Messages'}`
                : '0 Matches'}
            </span>
            {isFiltered && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedYear('all');
                  setMessageIdx(0);
                }}
                className="text-[10.5px] font-cinzel font-bold uppercase tracking-[0.06em] text-slate-500 hover:text-[#2C190E] underline cursor-pointer shrink-0"
              >
                Clear
              </button>
            )}
          </div>
          {total > 1 && (
            <div className="flex items-center gap-0.5 shrink-0">
              <button
                type="button"
                onClick={() => setMessageIdx((i) => (i - 1 + total) % total)}
                aria-label="Previous Medjugorje message"
                className="p-1 rounded hover:bg-amber-50 text-[#2C190E] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setMessageIdx((i) => (i + 1) % total)}
                aria-label="Next Medjugorje message"
                className="p-1 rounded hover:bg-amber-50 text-[#2C190E] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Message Content */}
        {activeMessage ? (
          <div className="flex-1 min-h-0 overflow-y-scroll pr-2 sanctum-visible-scrollbar space-y-2">
            <p className="font-serif not-italic font-normal text-[15.5px] text-[#2C190E] leading-relaxed">
              “{toCurvedQuotes(activeMessage.messageText)}”
            </p>

            {activeMessage.scriptureAnchor && (
              <p className="font-serif text-[12px] text-slate-600 pt-1.5 border-t border-[#EFE8E0]">
                <span className="font-semibold text-[#8A6522]">
                  {activeMessage.scriptureAnchor.citation}:
                </span>{' '}
                {toCurvedQuotes(activeMessage.scriptureAnchor.text)}
              </p>
            )}
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex items-center justify-center text-center px-3">
            <p className="font-serif text-[13px] text-slate-500">
              No Medjugorje messages matched “{searchQuery.trim()}”
              {selectedYear !== 'all' ? ` in ${selectedYear}` : ''}. Try another keyword, date, or year.
            </p>
          </div>
        )}

        {/* Pinned Footer */}
        <div className="shrink-0 pt-2 border-t border-[#EFE8E0] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleToggleAudio}
            disabled={!activeMessage}
            className="inline-flex items-center gap-1.5 text-xs font-cinzel font-bold uppercase tracking-[0.08em] text-[#3A2113] hover:text-[#8A6522] cursor-pointer transition-colors disabled:opacity-40"
          >
            {isPlayingHere ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current text-[#8A6522]" />
                <span>Stop Reading</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#8A6522]" />
                <span>Listen to Message</span>
              </>
            )}
          </button>
          <span className="font-serif text-[11.5px] text-slate-500 truncate">
            {activeMessage?.themes?.length
              ? activeMessage.themes.slice(0, 2).join(' · ')
              : '1981–2026 Archive'}
          </span>
        </div>
      </div>
    </DashboardCardShell>
  );
};

/* ============================================================================
   WIDGET 10: CATHOLIC GLOSSARY WIDGET
   ============================================================================ */
interface CatholicGlossaryWidgetProps {
  currentDateStr: string;
  activeAudioSource: string | null;
  onClaimAudio: (sourceId: string) => void;
  onReleaseAudio: (sourceId: string) => void;
  onOpenGlossaryView: () => void;
  shellProps: ShellPassthrough;
}

export const CatholicGlossaryWidget: React.FC<CatholicGlossaryWidgetProps> = ({
  currentDateStr,
  activeAudioSource,
  onClaimAudio,
  onReleaseAudio,
  onOpenGlossaryView,
  shellProps,
}) => {
  const AUDIO_ID = 'widget-catholic-glossary';

  const dailyDefaultIndex = useMemo(() => {
    const [y, m, d] = currentDateStr.split('-').map((n) => parseInt(n, 10));
    const seed = (y || 2026) * 372 + (m || 11) * 31 + (d || 29);
    return Math.abs(seed) % CATHOLIC_TERMS_DATABASE.length;
  }, [currentDateStr]);

  const [searchQuery, setSearchQuery] = useState('');
  const [termIdx, setTermIdx] = useState<number>(dailyDefaultIndex);

  useEffect(() => {
    setTermIdx(dailyDefaultIndex);
  }, [dailyDefaultIndex]);

  const matchingTerms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CATHOLIC_TERMS_DATABASE;
    return CATHOLIC_TERMS_DATABASE.filter(
      (t) =>
        t.term.toLowerCase().includes(q) ||
        t.shortDefinition.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const safeIndex =
    matchingTerms.length > 0 ? termIdx % matchingTerms.length : 0;
  const activeTerm = matchingTerms[safeIndex] || null;
  const isPlayingHere = activeAudioSource === AUDIO_ID;

  const stopIfPlayingHere = () => {
    if (isPlayingHere) {
      SacredReader.stop();
      onReleaseAudio(AUDIO_ID);
    }
  };

  const handleToggleAudio = () => {
    if (!activeTerm) return;
    if (isPlayingHere) {
      SacredReader.stop();
      onReleaseAudio(AUDIO_ID);
      return;
    }
    onClaimAudio(AUDIO_ID);
    const parts: string[] = [
      `${activeTerm.term}.`,
      activeTerm.literalMeaning ? `Literal meaning: ${activeTerm.literalMeaning}.` : '',
      activeTerm.shortDefinition,
      activeTerm.detailedExplanation,
      activeTerm.catechismRef ? `Reference: ${activeTerm.catechismRef}.` : '',
    ].filter(Boolean);
    SacredReader.speak(parts.join(' '), () => onReleaseAudio(AUDIO_ID));
  };

  return (
    <DashboardCardShell
      {...shellProps}
      kicker={activeTerm ? `Glossary · ${activeTerm.category}` : 'Catholic Theological Glossary'}
      title="Catholic Glossary"
      subtitle="Daily theological term and instant sacred lexicon search"
      actionLabel="Full Lexicon"
      onAction={onOpenGlossaryView}
      banner={{
        imageSrc: catholicGlossaryBannerImg,
        imageAlt: 'Catholic Glossary',
        imageClassName: 'object-center',
        borderClassName: 'border-[#8B5A2B]/40',
      }}
    >
      <div
        className={
          shellProps.height === 'half'
            ? 'flex flex-col gap-2'
            : 'flex flex-col gap-2.5 flex-1 min-h-0 overflow-hidden'
        }
      >
        {/* Search Input */}
        <div className="relative shrink-0">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              stopIfPlayingHere();
              setSearchQuery(e.target.value);
              setTermIdx(0);
            }}
            placeholder="Search terms (e.g. Epiclesis, Theotokos)…"
            aria-label="Search Catholic glossary terms"
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#DCCFC2] bg-white font-serif text-[13px] text-[#2C190E] placeholder:text-slate-400 focus:outline-none focus:border-[#3A2113]"
          />
        </div>

        {/* Scrollable Active Term Card Body */}
        {activeTerm ? (
          <div className="flex-1 min-h-0 overflow-y-scroll pr-2 sanctum-visible-scrollbar space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="font-serif text-[17px] font-bold text-[#2C190E] leading-snug">
                  {activeTerm.term}
                </div>
                <div className="font-serif text-xs text-slate-500">
                  {activeTerm.phonetic} · {activeTerm.literalMeaning}
                </div>
              </div>
              {matchingTerms.length > 1 && (
                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      stopIfPlayingHere();
                      setTermIdx(
                        (i) => (i - 1 + matchingTerms.length) % matchingTerms.length
                      );
                    }}
                    aria-label="Previous glossary term"
                    className="p-1 rounded hover:bg-amber-50 text-[#2C190E] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stopIfPlayingHere();
                      setTermIdx((i) => (i + 1) % matchingTerms.length);
                    }}
                    aria-label="Next glossary term"
                    className="p-1 rounded hover:bg-amber-50 text-[#2C190E] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <p className="font-serif text-[15px] text-slate-700 leading-relaxed">
              {activeTerm.shortDefinition}
            </p>

            {activeTerm.detailedExplanation && (
              <p className="font-serif text-[15px] text-slate-700 leading-relaxed whitespace-pre-line pt-2 border-t border-[#EFE8E0]">
                {activeTerm.detailedExplanation}
              </p>
            )}

            {activeTerm.scripturalBasis && (
              <p className="font-serif text-[13px] text-slate-600 leading-relaxed pt-2 border-t border-[#EFE8E0]">
                <span className="font-cinzel text-[10px] font-bold uppercase tracking-[0.08em] text-[#8A6522] mr-1">
                  Scripture:
                </span>
                {activeTerm.scripturalBasis}
              </p>
            )}

            {activeTerm.liturgicalContext && (
              <p className="font-serif text-[13px] text-slate-600 leading-relaxed">
                <span className="font-cinzel text-[10px] font-bold uppercase tracking-[0.08em] text-[#8A6522] mr-1">
                  Liturgy:
                </span>
                {activeTerm.liturgicalContext}
              </p>
            )}

            <div className="font-serif text-[11.5px] text-slate-500 pt-1">
              <span className="font-cinzel font-bold text-[#8A6522] uppercase tracking-[0.06em]">
                {activeTerm.catechismRef}
              </span>{' '}
              · {activeTerm.languageOrigin}
            </div>
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex items-center justify-center py-6 text-center font-serif text-sm text-slate-500">
            No Catholic glossary terms matched “{searchQuery}”.
          </div>
        )}

        {/* Pinned Footer */}
        <div className="shrink-0 pt-2 border-t border-[#EFE8E0] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleToggleAudio}
            disabled={!activeTerm}
            className="inline-flex items-center gap-1.5 text-xs font-cinzel font-bold uppercase tracking-[0.08em] text-[#3A2113] hover:text-[#8A6522] disabled:opacity-40 cursor-pointer transition-colors"
          >
            {isPlayingHere ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current text-[#8A6522]" />
                <span>Stop Reading</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#8A6522]" />
                <span>Pronounce & Read</span>
              </>
            )}
          </button>
          <span className="font-serif text-[11.5px] text-slate-500 tabular-nums">
            {matchingTerms.length} {matchingTerms.length === 1 ? 'term' : 'terms'}
          </span>
        </div>
      </div>
    </DashboardCardShell>
  );
};

/* ============================================================================
   WIDGET 11: CATHOLIC SOCIAL WIDGET (FACEBOOK · INSTAGRAM)
   ============================================================================ */
type CatholicSocialWidgetTab = 'facebook' | 'instagram';

interface CatholicSocialWidgetProps {
  onOpenCatholicSocial: () => void;
  shellProps: ShellPassthrough;
}

const BROKEN_IG_SHORTCODES = new Set([
  'DfagCq8D3sp',
  'DfYQhEYAB8J',
  'DfWDi7HDNuW',
  'DfPX9L3D8mF',
]);

interface WidgetInstagramPost {
  id: string;
  shortcode: string;
  isVideo?: boolean;
  imageUrl: string;
  fallbackImageUrl?: string;
  caption: string;
  likesCount?: number;
  commentsCount?: number;
  postUrl: string;
}

function buildFallbackIgPosts(username: string, shortcodes: string[]): WidgetInstagramPost[] {
  return shortcodes
    .filter((code) => code && !BROKEN_IG_SHORTCODES.has(code))
    .slice(0, 6)
    .map((code) => ({
      id: code,
      shortcode: code,
      isVideo: false,
      imageUrl: `/api/social-image-proxy?shortcode=${encodeURIComponent(code)}`,
      caption: `Verified Catholic post from @${username}`,
      postUrl: `https://www.instagram.com/p/${code}/`,
    }));
}

export const CatholicSocialWidget: React.FC<CatholicSocialWidgetProps> = ({
  onOpenCatholicSocial,
  shellProps,
}) => {
  const [platform, setPlatform] = useState<CatholicSocialWidgetTab>('facebook');

  // Facebook live posts state (photos + embeds)
  const [fbPosts, setFbPosts] = useState<CatholicFacebookPost[]>(CATHOLIC_FACEBOOK_POSTS);
  const [isLoadingFb, setIsLoadingFb] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Instagram live photo posts state (served via clean short /api/social-image-proxy?shortcode=...)
  const [selectedIgSourceId, setSelectedIgSourceId] = useState<string>(
    CATHOLIC_INSTAGRAM_SOURCES[0]?.id ?? 'ig-aleteia'
  );
  const [igPosts, setIgPosts] = useState<WidgetInstagramPost[]>(() => {
    const first = CATHOLIC_INSTAGRAM_SOURCES[0];
    return first ? buildFallbackIgPosts(first.username, first.defaultShortcodes) : [];
  });
  const [igImgStage, setIgImgStage] = useState<Record<string, number>>({});
  const [isLoadingIg, setIsLoadingIg] = useState(false);
  const [embedRefreshKey, setEmbedRefreshKey] = useState(0);

  const selectedIgSource = useMemo(
    () =>
      CATHOLIC_INSTAGRAM_SOURCES.find((s) => s.id === selectedIgSourceId) ??
      CATHOLIC_INSTAGRAM_SOURCES[0],
    [selectedIgSourceId]
  );

  const fetchFacebook = useCallback(async () => {
    setIsLoadingFb(true);
    try {
      const sourceIds = CATHOLIC_FACEBOOK_SOURCES.map((s) => s.id).join(',');
      const res = await fetch(`/api/catholic-facebook?sources=${encodeURIComponent(sourceIds)}`);
      if (res.ok) {
        const data = await res.json();
        const live: CatholicFacebookPost[] = Array.isArray(data.posts) ? data.posts : [];
        if (live.length > 0) {
          const liveWithImg = live.filter((p) => Boolean(p.imageUrl));
          const liveWithoutImg = live.filter((p) => !p.imageUrl);
          const curatedWithEmbed = CATHOLIC_FACEBOOK_POSTS.filter((p) => Boolean(p.embedUrl));
          const seen = new Set<string>();
          const combined: CatholicFacebookPost[] = [];
          for (const p of [...liveWithImg, ...curatedWithEmbed, ...liveWithoutImg]) {
            if (!p?.id || seen.has(p.id)) continue;
            seen.add(p.id);
            combined.push(p);
          }
          setFbPosts(combined);
        }
      }
    } catch {
      // Keep curated Facebook embeds
    } finally {
      setIsLoadingFb(false);
    }
  }, []);

  const fetchInstagram = useCallback(async (username: string, fallbackCodes: string[]) => {
    setIsLoadingIg(true);
    setIgImgStage({});
    const fallbackPosts = buildFallbackIgPosts(username, fallbackCodes);
    setIgPosts(fallbackPosts);
    try {
      const res = await fetch(
        `/api/catholic-instagram?username=${encodeURIComponent(username)}`
      );
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.posts) && data.posts.length > 0) {
          const normalized: WidgetInstagramPost[] = data.posts
            .filter((p: any) => p && p.shortcode && !BROKEN_IG_SHORTCODES.has(p.shortcode))
            .map((p: any) => {
              const code = String(p.shortcode);
              const rawImg = typeof p.imageUrl === 'string' ? p.imageUrl.trim() : '';
              const directFallback =
                rawImg.startsWith('https://') ? rawImg : undefined;
              return {
                id: String(p.id || code),
                shortcode: code,
                isVideo: Boolean(p.isVideo),
                imageUrl: `/api/social-image-proxy?shortcode=${encodeURIComponent(code)}`,
                fallbackImageUrl: directFallback,
                caption: String(p.caption || `Latest post from @${username}`),
                likesCount: typeof p.likesCount === 'number' ? p.likesCount : undefined,
                commentsCount: typeof p.commentsCount === 'number' ? p.commentsCount : undefined,
                postUrl:
                  typeof p.postUrl === 'string' && p.postUrl
                    ? p.postUrl
                    : `https://www.instagram.com/p/${code}/`,
              };
            });
          if (normalized.length > 0) {
            setIgPosts(normalized);
          }
        } else if (Array.isArray(data.shortcodes) && data.shortcodes.length > 0) {
          const liveFallback = buildFallbackIgPosts(username, data.shortcodes);
          if (liveFallback.length > 0) {
            setIgPosts(liveFallback);
          }
        }
      }
    } catch {
      // Keep image-backed fallback posts
    } finally {
      setIsLoadingIg(false);
    }
  }, []);

  useEffect(() => {
    fetchFacebook();
  }, [fetchFacebook]);

  useEffect(() => {
    if (!selectedIgSource) return;
    fetchInstagram(selectedIgSource.username, selectedIgSource.defaultShortcodes);
  }, [selectedIgSource, fetchInstagram]);

  const handleRefresh = () => {
    setEmbedRefreshKey((k) => k + 1);
    if (platform === 'facebook') {
      fetchFacebook();
    } else if (selectedIgSource) {
      fetchInstagram(selectedIgSource.username, selectedIgSource.defaultShortcodes);
    }
  };

  const isRefreshing =
    (platform === 'facebook' && isLoadingFb) ||
    (platform === 'instagram' && isLoadingIg);

  const visibleFbPosts = useMemo(() => {
    return [...fbPosts].sort((a, b) => {
      const aVisual = (a.imageUrl && !failedImages[a.id]) || a.embedUrl ? 1 : 0;
      const bVisual = (b.imageUrl && !failedImages[b.id]) || b.embedUrl ? 1 : 0;
      return bVisual - aVisual;
    });
  }, [fbPosts, failedImages]);

  return (
    <DashboardCardShell
      {...shellProps}
      kicker="Catholic Media Hub"
      title="Catholic Social"
      subtitle="Catholic Facebook · Verified Instagram"
      actionLabel="Open Hub"
      onAction={onOpenCatholicSocial}
      banner={{
        imageSrc: catholicSocialBannerImg,
        imageAlt: 'Catholic Social',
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
        {/* Platform Switcher */}
        <div className="shrink-0 flex items-center justify-between gap-2 border-b border-[#EFE8E0] pb-2">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {([
              { id: 'facebook', label: 'Facebook' },
              { id: 'instagram', label: 'Instagram' },
            ] as { id: CatholicSocialWidgetTab; label: string }[]).map((tab) => {
              const active = platform === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPlatform(tab.id)}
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
            onClick={handleRefresh}
            disabled={isRefreshing}
            title="Refresh live feed"
            aria-label="Refresh live feed"
            className="p-1.5 rounded-lg text-slate-500 hover:text-[#2C190E] hover:bg-amber-50 transition-colors cursor-pointer disabled:opacity-50 shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* TAB 1: CATHOLIC FACEBOOK POSTS WITH LIVE PHOTOS & VISUAL EMBEDS */}
        {platform === 'facebook' && (
          <div
            aria-label="Verified Catholic Facebook posts"
            className="space-y-3 flex-1 min-h-0 overflow-y-scroll pr-2 sanctum-visible-scrollbar"
          >
            {visibleFbPosts.slice(0, 18).map((post) => {
              const showPhoto = Boolean(post.imageUrl && !failedImages[post.id]);
              return (
                <article
                  key={post.id}
                  className="rounded-lg border border-[#EFE8E0] bg-[#FAF9FC] overflow-hidden"
                >
                  <div className="px-2.5 py-2 flex items-center justify-between gap-2 border-b border-[#EFE8E0]/70 bg-white">
                    <div className="min-w-0">
                      <div className="font-serif text-[12.5px] font-bold text-[#2C190E] truncate">
                        {post.sourceName}
                      </div>
                      <div className="font-serif text-[10.5px] text-slate-500 truncate">
                        {post.handle} · {post.postDate || post.category}
                      </div>
                    </div>
                    <a
                      href={post.postUrl || post.pageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10.5px] font-cinzel font-bold uppercase tracking-[0.06em] text-[#8A6522] hover:text-[#2C190E] shrink-0"
                    >
                      <span>View</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {showPhoto && post.imageUrl ? (
                    <>
                      <a
                        href={post.postUrl || post.pageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full bg-[#ECEAEF] overflow-hidden"
                      >
                        <img
                          src={post.imageUrl}
                          alt={post.imageAlt || `${post.sourceName} — ${post.category}`}
                          loading="eager"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [post.id]: true }))
                          }
                          className="w-full h-40 object-cover object-[50%_20%] block"
                        />
                      </a>
                      {post.text && (
                        <p className="px-2.5 py-2 font-serif text-[14px] text-slate-700 leading-relaxed whitespace-pre-line">
                          {post.text}
                        </p>
                      )}
                    </>
                  ) : post.embedUrl ? (
                    <div className="bg-white flex justify-center">
                      <iframe
                        key={`${post.id}-${embedRefreshKey}`}
                        src={post.embedUrl}
                        title={`${post.sourceName} Facebook post`}
                        className="w-full h-[300px] border-0 bg-white"
                        loading="lazy"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      />
                    </div>
                  ) : (
                    <p className="px-2.5 py-2 font-serif text-[14px] text-slate-700 leading-relaxed whitespace-pre-line">
                      {post.text}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* TAB 2: CATHOLIC INSTAGRAM LIVE PHOTO FEED */}
        {platform === 'instagram' && selectedIgSource && (
          <div
            className={
              shellProps.height === 'half'
                ? 'flex flex-col gap-2'
                : 'flex flex-col gap-2 flex-1 min-h-0 overflow-hidden'
            }
          >
            {/* Compact Account Switcher */}
            <div className="shrink-0 flex items-center justify-between gap-2">
              <select
                aria-label="Select Catholic Instagram account"
                value={selectedIgSource.id}
                onChange={(e) => setSelectedIgSourceId(e.target.value)}
                className="min-w-0 flex-1 rounded-lg border border-[#E4DAD0] bg-white px-2.5 py-1.5 font-serif text-xs font-semibold text-[#2C190E] focus:outline-none focus:border-[#8A5A2B]"
              >
                {CATHOLIC_INSTAGRAM_SOURCES.map((src) => (
                  <option key={src.id} value={src.id}>
                    {src.name} (@{src.username})
                  </option>
                ))}
              </select>
              <a
                href={selectedIgSource.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-[#E4DAD0] text-[10.5px] font-cinzel font-bold uppercase tracking-[0.06em] text-[#8A6522] hover:text-[#2C190E] hover:bg-amber-50 shrink-0"
              >
                <span>Profile</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Scrollable Live Instagram Photo Cards */}
            <div
              aria-label={`Instagram posts from ${selectedIgSource.name}`}
              className={
                shellProps.height === 'half'
                  ? 'space-y-3'
                  : 'space-y-3 flex-1 min-h-0 overflow-y-scroll pr-2 sanctum-visible-scrollbar'
              }
            >
              {igPosts.map((post) => {
                const stage = igImgStage[post.id] || 0;
                const cacheBust = embedRefreshKey > 0 ? `&r=${embedRefreshKey}` : '';
                const useEmbedFallback = stage >= (post.fallbackImageUrl ? 3 : 2);
                const resolvedSrc =
                  stage === 0
                    ? `${post.imageUrl}${cacheBust}`
                    : stage === 1
                      ? `${post.imageUrl}${cacheBust}&retry=1`
                      : post.fallbackImageUrl || '';
                const advanceStage = () => {
                  setIgImgStage((prev) => {
                    const current = prev[post.id] || 0;
                    const maxStage = post.fallbackImageUrl ? 3 : 2;
                    if (current >= maxStage) return prev;
                    return { ...prev, [post.id]: current + 1 };
                  });
                };
                return (
                  <article
                    key={`${post.id}-${embedRefreshKey}`}
                    className="rounded-lg border border-[#EFE8E0] bg-[#FAF9FC] overflow-hidden"
                  >
                    <div className="px-2.5 py-2 flex items-center justify-between gap-2 border-b border-[#EFE8E0]/70 bg-white">
                      <div className="min-w-0">
                        <div className="font-serif text-[12.5px] font-bold text-[#2C190E] truncate">
                          {selectedIgSource.name}
                        </div>
                        <div className="font-serif text-[10.5px] text-slate-500 truncate">
                          @{selectedIgSource.username} · {selectedIgSource.category}
                        </div>
                      </div>
                      <a
                        href={post.postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10.5px] font-cinzel font-bold uppercase tracking-[0.06em] text-[#8A6522] hover:text-[#2C190E] shrink-0"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    {!useEmbedFallback && resolvedSrc ? (
                      <a
                        href={post.postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative block w-full h-44 bg-[#ECEAEF] overflow-hidden group"
                      >
                        <img
                          key={`${post.id}-stage-${stage}-${embedRefreshKey}`}
                          src={resolvedSrc}
                          alt={post.caption || `Instagram post from @${selectedIgSource.username}`}
                          loading="eager"
                          referrerPolicy="no-referrer"
                          onError={advanceStage}
                          className="w-full h-full object-cover object-[50%_20%] block"
                        />
                        {post.isVideo && (
                          <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/70 text-white font-cinzel text-[9.5px] font-bold uppercase tracking-[0.06em]">
                            Reel
                          </span>
                        )}
                      </a>
                    ) : (
                      <div className="w-full bg-white overflow-hidden">
                        <iframe
                          key={`${post.id}-ig-embed-${embedRefreshKey}`}
                          src={`https://www.instagram.com/p/${encodeURIComponent(post.shortcode)}/embed/`}
                          title={post.caption || `Instagram post from @${selectedIgSource.username}`}
                          className="w-full h-[360px] border-0 bg-white block"
                          loading="lazy"
                          scrolling="no"
                        />
                      </div>
                    )}

                    {post.caption && (
                      <p className="px-2.5 py-2 font-serif text-[14px] text-slate-700 leading-relaxed whitespace-pre-line">
                        {post.caption}
                      </p>
                    )}
                  </article>
                );
              })}

              {igPosts.length === 0 && (
                <div className="p-4 text-center font-serif text-xs text-slate-500">
                  {isLoadingIg
                    ? `Loading photos from @${selectedIgSource.username}...`
                    : `Open @${selectedIgSource.username} on Instagram to view the latest posts.`}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Pinned Footer */}
        <div className="shrink-0 pt-1.5 border-t border-[#EFE8E0] flex items-center justify-between text-[11.5px] font-serif text-slate-500 tabular-nums">
          <span>
            {platform === 'facebook'
              ? `${visibleFbPosts.length} Facebook dispatches`
              : `${igPosts.length} photos · ${CATHOLIC_INSTAGRAM_SOURCES.length} feeds`}
          </span>
          <span>Verified Catholic Feeds</span>
        </div>
      </div>
    </DashboardCardShell>
  );
};

/* ============================================================================
   WIDGET 14: BIBLE COMMENTARY WIDGET
   ============================================================================ */
type CommentarySectionTab = 'all' | 'homily' | 'catena' | 'lapide' | 'magisterium';

interface BibleCommentaryWidgetProps {
  currentReading: MassReading;
  activeAudioSource: string | null;
  onClaimAudio: (sourceId: string) => void;
  onReleaseAudio: (sourceId: string) => void;
  onOpenCommentaryView: () => void;
  shellProps: ShellPassthrough;
}

export const BibleCommentaryWidget: React.FC<BibleCommentaryWidgetProps> = ({
  currentReading,
  activeAudioSource,
  onClaimAudio,
  onReleaseAudio,
  onOpenCommentaryView,
  shellProps,
}) => {
  const AUDIO_ID = 'widget-bible-commentary';
  const ninetyTwoCommentaries = useMemo(
    () => getThreeMonthDailyCommentaries(),
    []
  );

  const commentary = useMemo(() => {
    if (currentReading?.date) {
      const match = ninetyTwoCommentaries.find(
        (c) => c.dateKey === currentReading.date
      );
      if (match) return match;
      const dynamicList = getDailyGospelCommentaries(currentReading);
      if (dynamicList && dynamicList.length > 0) return dynamicList[0];
    }
    return ninetyTwoCommentaries[0];
  }, [currentReading, ninetyTwoCommentaries]);

  const parsed = useMemo(
    () => parseStructuredCommentary(commentary.commentaryText),
    [commentary.commentaryText]
  );

  const [activeTab, setActiveTab] = useState<CommentarySectionTab>('all');
  const [copied, setCopied] = useState(false);
  const [speakingLabel, setSpeakingLabel] = useState<string | null>(null);

  const isPlayingHere = activeAudioSource === AUDIO_ID;

  useEffect(() => {
    setActiveTab('all');
    setSpeakingLabel(null);
  }, [commentary.id]);

  const availableTabs = useMemo(() => {
    const tabs: { id: CommentarySectionTab; label: string }[] = [
      { id: 'all', label: 'All' },
    ];
    if (parsed.homilyParagraphs.length > 0) {
      tabs.push({ id: 'homily', label: 'Homily' });
    }
    if (parsed.catenaAureaParagraphs.length > 0) {
      tabs.push({ id: 'catena', label: 'Catena Aurea' });
    }
    if (parsed.lapideParagraphs.length > 0) {
      tabs.push({ id: 'lapide', label: 'à Lapide' });
    }
    if (parsed.magisteriumParagraphs.length > 0) {
      tabs.push({ id: 'magisterium', label: 'Magisterium' });
    }
    return tabs;
  }, [parsed]);

  const handleToggleAudio = () => {
    if (isPlayingHere) {
      SacredReader.stop();
      setSpeakingLabel(null);
      onReleaseAudio(AUDIO_ID);
      return;
    }
    onClaimAudio(AUDIO_ID);
    SacredReader.speakCommentaryBySaints(
      commentary,
      (section) => {
        setSpeakingLabel(section.saintName || null);
      },
      () => {
        setSpeakingLabel(null);
        onReleaseAudio(AUDIO_ID);
      }
    );
  };

  const handleCopy = () => {
    const fullText = `CATHOLIC BIBLE COMMENTARY
Passage: ${commentary.scriptureReference}
Source: ${commentary.sourceName} (${commentary.author}) — ${commentary.sourceEra}

SCRIPTURE:
${commentary.scriptureText}

COMMENTARY:
${commentary.commentaryText}

APPLICATION:
${commentary.practicalApplication}`;
    navigator.clipboard?.writeText(fullText).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const renderLabeledParagraph = (para: string, key: string) => {
    const colonIdx = para.indexOf(':');
    const hasHeading = colonIdx !== -1 && colonIdx < 90;
    const heading = hasHeading ? para.substring(0, colonIdx).trim() : '';
    const body = hasHeading ? para.substring(colonIdx + 1).trim() : para;
    return (
      <div
        key={key}
        className="rounded-lg bg-[#FAF8F3] border border-[#EAE5D8] p-3"
      >
        <p className="font-serif text-[15px] text-slate-800 leading-relaxed whitespace-pre-line">
          {heading && (
            <strong className="font-bold text-[#2C190E] mr-1">
              {toCurvedQuotes(heading)}:
            </strong>
          )}
          {toCurvedQuotes(body)}
        </p>
      </div>
    );
  };

  const showHomily = activeTab === 'all' || activeTab === 'homily';
  const showCatena = activeTab === 'all' || activeTab === 'catena';
  const showLapide = activeTab === 'all' || activeTab === 'lapide';
  const showMagisterium = activeTab === 'all' || activeTab === 'magisterium';

  return (
    <DashboardCardShell
      {...shellProps}
      kicker={`Gospel Commentary · ${commentary.scriptureReference}`}
      title="Bible Commentary"
      subtitle={
        commentary.sourceEra ||
        'Patristic Exegesis, Catena Aurea & Magisterium'
      }
      actionLabel="Full Study"
      onAction={onOpenCommentaryView}
      banner={{
        imageSrc: bibleCommentaryBannerImg,
        imageAlt: 'Bible Commentary',
        imageClassName: 'object-[50%_45%]',
      }}
    >
      <div
        className={
          shellProps.height === 'half'
            ? 'flex flex-col gap-2.5'
            : 'flex flex-col gap-2.5 flex-1 min-h-0 overflow-hidden'
        }
      >
        {/* Pinned Section Tabs + Audio & Copy Controls */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EFE8E0]">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            {availableTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-2.5 py-1 rounded-md text-[10.5px] font-cinzel font-bold uppercase tracking-[0.06em] cursor-pointer transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#3A2113] text-white'
                    : 'bg-[#F5F2F8] text-[#2C190E] hover:bg-indigo-100/80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              title="Copy full commentary"
              aria-label="Copy full commentary"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#DCCFC2] hover:border-[#3A2113] text-[10.5px] font-cinzel font-bold uppercase tracking-[0.06em] text-[#2C190E] cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-700" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-[#8A6522]" />
                  <span>Copy</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleAudio}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10.5px] font-cinzel font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors whitespace-nowrap ${
                isPlayingHere
                  ? 'bg-[#8A6522] text-white'
                  : 'bg-[#3A2113] hover:bg-[#21120A] text-white'
              }`}
            >
              {isPlayingHere ? (
                <>
                  <Square className="w-3 h-3 fill-current" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Listen</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Full Scrollable Commentary Body */}
        <div
          className={
            shellProps.height === 'half'
              ? 'space-y-4'
              : 'flex-1 min-h-0 overflow-y-auto pr-2 sanctum-visible-scrollbar space-y-4'
          }
        >
          {isPlayingHere && speakingLabel && (
            <div className="px-3 py-1.5 rounded-lg bg-[#FAF8F3] border border-[#E2D6BE] font-cinzel text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#8A6522]">
              Now Reading: {speakingLabel}
            </div>
          )}

          {/* Gospel Scripture Text */}
          {activeTab === 'all' && commentary.scriptureText && (
            <div className="rounded-lg bg-[#F8F5FB] border border-[#E2DCEB] p-3.5 space-y-1.5">
              <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.14em] text-[#8A6522]">
                Holy Gospel · {commentary.scriptureReference}
              </div>
              <p className="font-serif not-italic text-[15px] text-[#2C190E] leading-relaxed whitespace-pre-line">
                {toCurvedQuotes(commentary.scriptureText)}
              </p>
            </div>
          )}

          {/* Patristic Homily */}
          {showHomily && parsed.homilyParagraphs.length > 0 && (
            <section className="space-y-2.5">
              <div className="pb-1 border-b border-[#EFE8E0]">
                <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.14em] text-[#8A6522]">
                  Patristic Homily
                </div>
                {parsed.homilyTitle && (
                  <h4 className="font-serif text-[16px] font-bold text-[#2C190E] leading-snug mt-0.5">
                    {toCurvedQuotes(parsed.homilyTitle)}
                  </h4>
                )}
              </div>
              <div className="space-y-3">
                {parsed.homilyParagraphs.map((para, idx) => (
                  <p
                    key={`homily-${idx}`}
                    className="font-serif text-[15.5px] text-slate-800 leading-relaxed whitespace-pre-line"
                  >
                    {toCurvedQuotes(para)}
                  </p>
                ))}
              </div>
            </section>
          )}

          {/* Catena Aurea */}
          {showCatena && parsed.catenaAureaParagraphs.length > 0 && (
            <section className="space-y-2.5">
              <div className="font-cinzel text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A6522] pb-1 border-b border-[#EFE8E0]">
                Catena Aurea
              </div>
              <div className="space-y-2.5">
                {parsed.catenaAureaParagraphs.map((para, idx) =>
                  renderLabeledParagraph(para, `catena-${idx}`)
                )}
              </div>
            </section>
          )}

          {/* Cornelius à Lapide */}
          {showLapide && parsed.lapideParagraphs.length > 0 && (
            <section className="space-y-2.5">
              <div className="font-cinzel text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A6522] pb-1 border-b border-[#EFE8E0]">
                Cornelius à Lapide, S.J.
              </div>
              <div className="space-y-2.5">
                {parsed.lapideParagraphs.map((para, idx) => {
                  const cleanPara = para
                    .replace(
                      /^(?:CORNELIUS\s+[ÀA]\s+LAPIDE|FR\.\s+LAPIDE|LAPIDE)(?:,\s*S\.?J\.?)?:\s*/i,
                      ''
                    )
                    .trim();
                  return (
                    <div
                      key={`lapide-${idx}`}
                      className="rounded-lg bg-[#FAF8F3] border border-[#E5D8C3] p-3"
                    >
                      <p className="font-serif text-[15px] text-slate-800 leading-relaxed whitespace-pre-line">
                        {toCurvedQuotes(cleanPara)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Notes from the Magisterium */}
          {showMagisterium && parsed.magisteriumParagraphs.length > 0 && (
            <section className="space-y-2.5">
              <div className="font-cinzel text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8A6522] pb-1 border-b border-[#EFE8E0]">
                Notes from the Magisterium
              </div>
              <div className="space-y-2.5">
                {parsed.magisteriumParagraphs.map((para, idx) =>
                  renderLabeledParagraph(para, `magisterium-${idx}`)
                )}
              </div>
            </section>
          )}

          {/* Practical Application */}
          {activeTab === 'all' && commentary.practicalApplication && (
            <section className="rounded-lg bg-[#F5F2F8] border border-[#DFD8EC] p-3.5 space-y-1">
              <div className="font-cinzel text-[10px] font-bold uppercase tracking-[0.14em] text-[#8A6522]">
                Spiritual Fruit & Practical Living
              </div>
              <p className="font-serif text-[15px] text-[#2C190E] leading-relaxed whitespace-pre-line">
                “{toCurvedQuotes(commentary.practicalApplication)}”
              </p>
            </section>
          )}
        </div>
      </div>
    </DashboardCardShell>
  );
};


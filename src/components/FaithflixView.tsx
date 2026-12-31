import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Play,
  Bookmark,
  BookmarkCheck,
  Search,
  Download,
  Share2,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  ExternalLink,
  VolumeX,
  Loader2,
} from 'lucide-react';
import {
  FAITHFLIX_POSTED_REELS,
  FAITHFLIX_CATEGORIES,
  type FaithflixCategory,
  type FaithflixReel,
} from '../data/faithflixReels';

interface FaithflixViewProps {
  onPlaybackStart?: () => void;
}

const WATCHLIST_KEY = 'sanctum_faithflix_watchlist_v1';
const WATCHED_KEY = 'sanctum_faithflix_watched_v1';

type SortMode = 'newest' | 'shortest' | 'longest';

function formatTotalMinutes(reels: FaithflixReel[]): string {
  const totalSec = reels.reduce((acc, r) => acc + r.durationSec, 0);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.round((totalSec % 3600) / 60);
  if (hrs > 0) return `${hrs}h ${mins}m`;
  return `${mins} min`;
}

export const FaithflixView: React.FC<FaithflixViewProps> = ({ onPlaybackStart }) => {
  const [activeCategory, setActiveCategory] = useState<FaithflixCategory>('all');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('newest');
  const [activeReel, setActiveReel] = useState<FaithflixReel | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const [playbackMode, setPlaybackMode] = useState<'direct' | 'loading-blob' | 'blob' | 'error'>('direct');
  const [playbackSrc, setPlaybackSrc] = useState<string | null>(null);
  const [blobLoadPercent, setBlobLoadPercent] = useState<number | null>(null);
  const [playbackErrorMsg, setPlaybackErrorMsg] = useState<string | null>(null);
  const [isAutoplayMuted, setIsAutoplayMuted] = useState(false);
  const [isVideoBuffering, setIsVideoBuffering] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const blobCacheRef = useRef<Map<string, string>>(new Map());
  const abortControllerRef = useRef<AbortController | null>(null);
  const stallTimerRef = useRef<number | null>(null);
  const autoplayAttemptedRef = useRef<string | null>(null);
  const hasMediaActivityRef = useRef<boolean>(false);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WATCHLIST_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string');
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [watchedIds, setWatchedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WATCHED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string');
      }
    } catch {
      // ignore
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(WATCHED_KEY, JSON.stringify(watchedIds));
    } catch {
      // ignore
    }
  }, [watchedIds]);

  const toggleSave = useCallback((id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const markWatched = useCallback((id: string) => {
    setWatchedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const clearStallTimer = useCallback(() => {
    if (stallTimerRef.current !== null) {
      window.clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
  }, []);

  const loadReelViaBlob = useCallback(
    async (reel: FaithflixReel) => {
      clearStallTimer();
      const cached = blobCacheRef.current.get(reel.id);
      if (cached) {
        setPlaybackSrc(cached);
        setPlaybackMode('blob');
        setBlobLoadPercent(null);
        setPlaybackErrorMsg(null);
        setIsVideoBuffering(false);
        return;
      }

      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setPlaybackMode('loading-blob');
      setBlobLoadPercent(0);
      setPlaybackErrorMsg(null);
      setIsVideoBuffering(false);

      const fetchRangeChunks = async (): Promise<Blob> => {
        const chunkSize = 2 * 1024 * 1024;
        const firstRes = await fetch(reel.mp4Url, {
          credentials: 'include',
          headers: { Range: `bytes=0-${chunkSize - 1}` },
          signal: controller.signal,
        });
        if (!firstRes.ok) {
          throw new Error(`Server returned HTTP ${firstRes.status}`);
        }
        const ct = (firstRes.headers.get('Content-Type') || '').toLowerCase();
        if (ct.includes('text/html')) {
          throw new Error('Video file is unavailable on this host.');
        }

        const firstBuf = await firstRes.arrayBuffer();
        const chunks: ArrayBuffer[] = [firstBuf];
        const contentRange = firstRes.headers.get('Content-Range');
        if (firstRes.status === 206 && contentRange) {
          const match = /bytes\s+(\d+)-(\d+)\/(\d+)/i.exec(contentRange);
          if (match) {
            let nextStart = parseInt(match[1], 10) + firstBuf.byteLength;
            const total = parseInt(match[3], 10);
            while (nextStart < total) {
              setBlobLoadPercent(Math.min(99, Math.round((nextStart / total) * 100)));
              const end = Math.min(nextStart + chunkSize - 1, total - 1);
              const res = await fetch(reel.mp4Url, {
                credentials: 'include',
                headers: { Range: `bytes=${nextStart}-${end}` },
                signal: controller.signal,
              });
              if (!res.ok) throw new Error(`Chunk failed with HTTP ${res.status}`);
              const buf = await res.arrayBuffer();
              if (buf.byteLength === 0) break;
              chunks.push(buf);
              nextStart += buf.byteLength;
            }
          }
        }
        return new Blob(chunks, { type: 'video/mp4' });
      };

      const fetchFullDirect = async (): Promise<Blob> => {
        const res = await fetch(reel.mp4Url, {
          credentials: 'include',
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Server returned HTTP ${res.status}`);
        }
        const ct = (res.headers.get('Content-Type') || '').toLowerCase();
        if (ct.includes('text/html')) {
          throw new Error('Video file is unavailable on this host.');
        }
        const buf = await res.arrayBuffer();
        return new Blob([buf], { type: 'video/mp4' });
      };

      try {
        let blob: Blob;
        try {
          blob = await fetchRangeChunks();
        } catch (rangeErr: any) {
          if (controller.signal.aborted || rangeErr?.name === 'AbortError') return;
          blob = await fetchFullDirect();
        }

        if (controller.signal.aborted) return;
        if (blob.size < 1024) {
          throw new Error('Video stream returned an empty file.');
        }

        const blobUrl = URL.createObjectURL(blob);

        // Cap in-memory cache to 6 reels
        if (blobCacheRef.current.size >= 6) {
          const oldestKey = blobCacheRef.current.keys().next().value;
          if (oldestKey) {
            const oldUrl = blobCacheRef.current.get(oldestKey);
            if (oldUrl) URL.revokeObjectURL(oldUrl);
            blobCacheRef.current.delete(oldestKey);
          }
        }
        blobCacheRef.current.set(reel.id, blobUrl);

        setPlaybackSrc(blobUrl);
        setPlaybackMode('blob');
        setBlobLoadPercent(null);
        setIsVideoBuffering(false);
      } catch (err: any) {
        if (controller.signal.aborted || err?.name === 'AbortError') return;
        setPlaybackMode('error');
        setBlobLoadPercent(null);
        setIsVideoBuffering(false);
        setPlaybackErrorMsg(
          err instanceof Error && err.message
            ? err.message
            : 'Unable to load this video right now.'
        );
      }
    },
    [clearStallTimer]
  );

  // Revoke any cached blob URLs when unmounting
  useEffect(() => {
    const cache = blobCacheRef.current;
    return () => {
      abortControllerRef.current?.abort();
      clearStallTimer();
      for (const url of cache.values()) {
        URL.revokeObjectURL(url);
      }
      cache.clear();
    };
  }, [clearStallTimer]);

  // Initialize playback when activeReel changes, with automatic fallback if direct streaming stalls
  useEffect(() => {
    abortControllerRef.current?.abort();
    clearStallTimer();
    autoplayAttemptedRef.current = null;
    hasMediaActivityRef.current = false;
    setIsAutoplayMuted(false);

    if (!activeReel) {
      setPlaybackSrc(null);
      setPlaybackMode('direct');
      setPlaybackErrorMsg(null);
      setIsVideoBuffering(false);
      return;
    }

    const cached = blobCacheRef.current.get(activeReel.id);
    if (cached) {
      setPlaybackSrc(cached);
      setPlaybackMode('blob');
      setPlaybackErrorMsg(null);
      setIsVideoBuffering(false);
      return;
    }

    setPlaybackSrc(activeReel.mp4Url);
    setPlaybackMode('direct');
    setPlaybackErrorMsg(null);
    setIsVideoBuffering(true);

    stallTimerRef.current = window.setTimeout(() => {
      const videoEl = videoRef.current;
      if (!videoEl) {
        loadReelViaBlob(activeReel);
        return;
      }
      if (videoEl.readyState >= 2) {
        setIsVideoBuffering(false);
        return;
      }
      if (!hasMediaActivityRef.current || videoEl.readyState === 0) {
        loadReelViaBlob(activeReel);
      } else {
        // Metadata or bytes already arrived; give direct streaming 2.5s more before blob fallback
        stallTimerRef.current = window.setTimeout(() => {
          const el = videoRef.current;
          if (!el || el.readyState < 2) {
            loadReelViaBlob(activeReel);
          }
        }, 2500);
      }
    }, 3200);

    return () => {
      clearStallTimer();
    };
  }, [activeReel, clearStallTimer, loadReelViaBlob]);

  const attemptAutoplay = useCallback((videoEl: HTMLVideoElement, srcKey: string) => {
    if (autoplayAttemptedRef.current === srcKey) return;
    autoplayAttemptedRef.current = srcKey;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser blocked unmuted autoplay; start muted and offer one-click unmute
        videoEl.muted = true;
        setIsAutoplayMuted(true);
        videoEl.play().catch(() => {
          // User can click native Play button
        });
      });
    }
  }, []);

  const openReel = useCallback(
    (reel: FaithflixReel) => {
      onPlaybackStart?.();
      setActiveReel(reel);
      markWatched(reel.id);
    },
    [onPlaybackStart, markWatched]
  );

  const filteredReels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = FAITHFLIX_POSTED_REELS.filter((r) => {
      if (showSavedOnly && !savedIds.includes(r.id)) return false;
      if (activeCategory !== 'all' && r.category !== activeCategory) return false;
      if (q) {
        return (
          r.title.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q) ||
          r.categoryLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortMode === 'shortest') {
      list = [...list].sort((a, b) => a.durationSec - b.durationSec);
    } else if (sortMode === 'longest') {
      list = [...list].sort((a, b) => b.durationSec - a.durationSec);
    }
    return list;
  }, [activeCategory, showSavedOnly, savedIds, searchQuery, sortMode]);

  const categoryCounts = useMemo(() => {
    const counts: Record<FaithflixCategory, number> = {
      all: FAITHFLIX_POSTED_REELS.length,
      theology: 0,
      marian: 0,
      saints: 0,
      scripture: 0,
      miracles: 0,
    };
    for (const r of FAITHFLIX_POSTED_REELS) {
      counts[r.category] += 1;
    }
    return counts;
  }, []);

  const featuredReel = FAITHFLIX_POSTED_REELS[0] ?? null;
  const visibleCategories = useMemo(
    () => FAITHFLIX_CATEGORIES.filter((cat) => cat.id === 'all' || categoryCounts[cat.id] > 0),
    [categoryCounts]
  );

  // Lock page scroll and handle keyboard navigation while theater modal is open
  useEffect(() => {
    if (!activeReel) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveReel(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredReels.findIndex((r) => r.id === activeReel.id);
        if (idx >= 0 && idx < filteredReels.length - 1) {
          openReel(filteredReels[idx + 1]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredReels.findIndex((r) => r.id === activeReel.id);
        if (idx > 0) {
          openReel(filteredReels[idx - 1]);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeReel, filteredReels, openReel]);

  const handleCopyShareLink = useCallback((reel: FaithflixReel) => {
    const url = `${window.location.origin}/${reel.slug}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedSlug(reel.slug);
    window.setTimeout(() => {
      setCopiedSlug((curr) => (curr === reel.slug ? null : curr));
    }, 2000);
  }, []);

  const handleDownloadReel = useCallback(async (reel: FaithflixReel) => {
    if (downloadingId === reel.id) return;
    setDownloadingId(reel.id);
    setDownloadProgress(0);
    const streamUrl = reel.mp4Url;
    const directUrl = `${reel.mp4Url}${reel.mp4Url.includes('?') ? '&' : '?'}download=1`;
    try {
      const chunkSize = 2 * 1024 * 1024;
      const firstRes = await fetch(streamUrl, {
        credentials: 'include',
        headers: { Range: `bytes=0-${chunkSize - 1}` },
      });
      if (!firstRes.ok) throw new Error(`HTTP ${firstRes.status}`);
      const contentRange = firstRes.headers.get('Content-Range');
      const firstBuf = await firstRes.arrayBuffer();
      const chunks: ArrayBuffer[] = [firstBuf];

      if (firstRes.status === 206 && contentRange) {
        const match = /bytes\s+(\d+)-(\d+)\/(\d+)/i.exec(contentRange);
        if (match) {
          let nextStart = parseInt(match[1], 10) + firstBuf.byteLength;
          const total = parseInt(match[3], 10);
          while (nextStart < total) {
            setDownloadProgress(Math.min(99, Math.round((nextStart / total) * 100)));
            const end = Math.min(nextStart + chunkSize - 1, total - 1);
            const res = await fetch(streamUrl, {
              credentials: 'include',
              headers: { Range: `bytes=${nextStart}-${end}` },
            });
            if (!res.ok) throw new Error(`Chunk HTTP ${res.status}`);
            const buf = await res.arrayBuffer();
            if (buf.byteLength === 0) break;
            chunks.push(buf);
            nextStart += buf.byteLength;
          }
        }
      }

      setDownloadProgress(100);
      const blob = new Blob(chunks, { type: 'video/mp4' });
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = reel.downloadFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
    } catch {
      const a = document.createElement('a');
      a.href = directUrl;
      a.download = reel.downloadFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } finally {
      window.setTimeout(() => {
        setDownloadingId(null);
        setDownloadProgress(null);
      }, 1400);
    }
  }, [downloadingId]);

  const activeIdx = activeReel ? filteredReels.findIndex((r) => r.id === activeReel.id) : -1;
  const prevReel = activeIdx > 0 ? filteredReels[activeIdx - 1] : null;
  const nextReel = activeIdx >= 0 && activeIdx < filteredReels.length - 1 ? filteredReels[activeIdx + 1] : null;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16 text-left">
      {/* 60/40 Sacred Editorial Hero Banner */}
      <section className="rounded-xl overflow-hidden border border-[#D4AF37]/35 bg-[#120D09] shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left 60% Editorial Copy */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-gradient-to-br from-[#1A130D] via-[#120D09] to-[#0B0806]">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-[#D4AF37]">
                <Film className="w-4 h-4 shrink-0" />
                <span className="font-cinzel text-[11px] sm:text-xs font-bold tracking-[0.24em] uppercase">
                  Faithflix · Soul Sanctum Reels Library
                </span>
              </div>

              <h1 className="font-cinzel text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#FAF2E1] leading-[1.08] tracking-wide">
                Faithflix
              </h1>

              <p className="font-serif text-base sm:text-lg text-[#D6CBB8] leading-relaxed max-w-xl">
                Watch every playable Soul Sanctum documentary, Eucharistic miracle, Marian apparition, saint biography, and seasonal reel—curated in crisp vertical HD for prayer, catechesis, and sharing.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-cinzel tracking-[0.14em] uppercase text-[#C8B89E] border-t border-[#D4AF37]/20">
                <span>{FAITHFLIX_POSTED_REELS.length} Published Reels</span>
                <span className="text-[#D4AF37]/50">•</span>
                <span>{formatTotalMinutes(FAITHFLIX_POSTED_REELS)} Total Runtime</span>
                <span className="text-[#D4AF37]/50">•</span>
                <span>1080×1920 Vertical HD</span>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap items-center gap-3">
              {featuredReel && (
                <button
                  type="button"
                  onClick={() => openReel(featuredReel)}
                  className="inline-flex items-center gap-2.5 px-5 py-3 bg-gradient-to-r from-[#E2C26E] to-[#B6882C] hover:brightness-105 text-[#140E08] font-cinzel text-xs sm:text-sm font-bold tracking-[0.12em] uppercase transition-all cursor-pointer shadow-lg"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Watch Latest Reel</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowSavedOnly((v) => !v)}
                className={`inline-flex items-center gap-2 px-4 py-3 border font-cinzel text-xs font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                  showSavedOnly
                    ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#F7E6B7]'
                    : 'bg-white/[0.04] hover:bg-white/[0.08] border-[#D4AF37]/30 text-[#E5DAC6]'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${showSavedOnly ? 'fill-current' : ''}`} />
                <span>Saved ({savedIds.length})</span>
              </button>
            </div>
          </div>

          {/* Right 40% Featured Reel Showcase Frame */}
          {featuredReel && (
            <div className="lg:col-span-5 relative min-h-[340px] sm:min-h-[380px] bg-[#090705] border-t lg:border-t-0 lg:border-l border-[#D4AF37]/25 overflow-hidden group">
              <img
                src={featuredReel.posterUrl}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-xl opacity-40 pointer-events-none"
              />
              <img
                src={featuredReel.posterUrl}
                alt={featuredReel.title}
                className="relative w-full h-full max-h-[420px] mx-auto object-contain object-center opacity-95 group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090705]/95 via-[#090705]/25 to-black/35" />
              <button
                type="button"
                onClick={() => openReel(featuredReel)}
                aria-label={`Play ${featuredReel.title}`}
                className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6 text-left cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="font-cinzel text-[10px] tracking-[0.22em] uppercase text-[#F4D986] bg-black/70 border border-[#D4AF37]/40 px-2.5 py-1">
                    Latest Release
                  </span>
                  <span className="font-mono text-xs text-[#F5EFE2] bg-black/70 border border-white/15 px-2 py-0.5">
                    {featuredReel.duration}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <div className="font-cinzel text-[10px] tracking-[0.18em] uppercase text-[#D4AF37] mb-1">
                      {featuredReel.categoryLabel}
                    </div>
                    <div className="font-serif text-xl sm:text-2xl font-bold uppercase text-[#FAF3E3] leading-snug line-clamp-2">
                      {featuredReel.title}
                    </div>
                  </div>
                  <span className="w-12 h-12 shrink-0 flex items-center justify-center bg-[#D4AF37] text-[#140E08] shadow-xl group-hover:scale-105 transition-transform">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </div>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Filter, Search & Sort Controls */}
      <section className="rounded-xl bg-[#16110C]/95 border border-[#D4AF37]/25 p-4 sm:p-5 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {visibleCategories.map((cat) => {
              const active = !showSavedOnly && activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setShowSavedOnly(false);
                    setActiveCategory(cat.id);
                  }}
                  className={`px-3 py-1.5 text-xs font-cinzel tracking-[0.08em] uppercase border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#FBE8B0] font-bold'
                      : 'bg-white/[0.03] hover:bg-white/[0.08] border-white/10 text-[#C6B9A3]'
                  }`}
                >
                  {cat.label}{' '}
                  <span className="opacity-75">({categoryCounts[cat.id]})</span>
                </button>
              );
            })}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-cinzel uppercase tracking-[0.14em] text-[#A89B86]">
              Sort:
            </span>
            <select
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              aria-label="Sort reels"
              className="bg-[#0E0A07] border border-[#D4AF37]/30 text-[#EFE6D5] text-xs font-serif px-2.5 py-1.5 focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="newest">Newest First</option>
              <option value="shortest">Shortest First</option>
              <option value="longest">Longest First</option>
            </select>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#B7A68E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search reels by saint, apparition, Scripture, miracle, or topic..."
            className="w-full pl-10 pr-9 py-2.5 bg-[#0D0907] border border-[#D4AF37]/25 focus:border-[#D4AF37] text-sm font-serif text-[#F5EFE2] placeholder:text-[#8E816F] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A89B86] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>

      {/* Vertical 9:16 Reels Grid */}
      {filteredReels.length === 0 ? (
        <div className="rounded-xl bg-[#16110C]/90 border border-[#D4AF37]/25 p-10 text-center space-y-3">
          <p className="font-serif text-lg text-[#EAE0CE]">
            {showSavedOnly
              ? 'You haven’t bookmarked any Faithflix reels yet.'
              : 'No published reels matched your filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setShowSavedOnly(false);
              setActiveCategory('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 bg-[#D4AF37] text-[#140E08] font-cinzel text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
          >
            Show All {FAITHFLIX_POSTED_REELS.length} Reels
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredReels.map((reel) => {
            const isSaved = savedIds.includes(reel.id);
            const isWatched = watchedIds.includes(reel.id);
            return (
              <article
                key={reel.id}
                onClick={() => openReel(reel)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openReel(reel);
                  }
                }}
                className="group relative bg-[#120E0A] border border-[#D4AF37]/25 hover:border-[#D4AF37]/80 overflow-hidden flex flex-col cursor-pointer transition-all duration-300 shadow-lg hover:shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
              >
                {/* 9:16 Vertical Poster */}
                <div className="relative aspect-[9/16] w-full bg-[#090705] overflow-hidden">
                  <img
                    src={reel.posterUrl}
                    alt={reel.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090705] via-transparent to-black/45" />

                  {/* Top Row: Duration & Bookmark */}
                  <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-black/75 border border-white/15 font-mono text-[11px] text-[#F5EFE2]">
                      <Clock className="w-3 h-3 text-[#D4AF37]" />
                      {reel.duration}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => toggleSave(reel.id, e)}
                      aria-label={isSaved ? 'Remove from saved reels' : 'Save reel'}
                      className={`p-1.5 border backdrop-blur-sm transition-colors cursor-pointer ${
                        isSaved
                          ? 'bg-[#D4AF37] border-[#D4AF37] text-[#140E08]'
                          : 'bg-black/65 border-white/20 text-[#EFE6D5] hover:border-[#D4AF37]'
                      }`}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-3.5 h-3.5" />
                      ) : (
                        <Bookmark className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Center Play Emblem on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="w-12 h-12 flex items-center justify-center bg-black/65 border border-[#D4AF37]/80 text-[#F7DF92] opacity-85 group-hover:opacity-100 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#140E08] transition-all duration-200 shadow-xl">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>

                  {/* Bottom Title Overlay */}
                  <div className="absolute bottom-0 inset-x-0 p-3 sm:p-3.5 space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-cinzel text-[9.5px] tracking-[0.16em] uppercase text-[#E4C56D] truncate">
                        {reel.categoryLabel}
                      </span>
                      {isWatched && (
                        <span className="text-[10px] font-cinzel uppercase tracking-[0.1em] text-emerald-300 shrink-0">
                          Watched
                        </span>
                      )}
                    </div>
                    <h2 className="font-serif text-sm sm:text-[15px] font-bold uppercase text-[#FAF4E8] leading-snug line-clamp-2 group-hover:text-[#F8E2A0] transition-colors">
                      {reel.shortTitle}
                    </h2>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Full Theater Modal for Vertical 9:16 Playback (portaled out of backdrop-blur container) */}
      {activeReel && typeof document !== 'undefined' && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-5"
          onClick={(e) => {
            e.stopPropagation();
            setActiveReel(null);
          }}
        >
          <div
            className="relative w-full max-w-5xl max-h-[94dvh] bg-[#120D09] border border-[#D4AF37]/40 shadow-2xl overflow-y-auto grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close video player"
              className="absolute top-3 right-3 z-20 p-2 bg-black/80 hover:bg-[#D4AF37] text-[#F5EFE2] hover:text-[#140E08] border border-[#D4AF37]/45 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Column: 9:16 Video Player */}
            <div className="md:col-span-6 lg:col-span-5 bg-black flex items-center justify-center p-3 sm:p-4 border-b md:border-b-0 md:border-r border-[#D4AF37]/25">
              {playbackMode === 'error' ? (
                <div className="w-full max-h-[68dvh] md:max-h-[82dvh] aspect-[9/16] bg-[#0B0806] border border-[#D4AF37]/30 flex flex-col items-center justify-center p-6 text-center gap-4">
                  <Film className="w-8 h-8 text-[#D4AF37]" />
                  <p className="font-serif text-sm text-[#E5DAC6]">
                    {playbackErrorMsg || 'This video could not load in the inline player.'}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => loadReelViaBlob(activeReel)}
                      className="px-3.5 py-2 bg-[#D4AF37] text-[#140E08] font-cinzel text-xs font-bold uppercase tracking-[0.1em] cursor-pointer"
                    >
                      Retry
                    </button>
                    <a
                      href={`/${activeReel.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/[0.08] border border-[#D4AF37]/40 text-[#F5EFE2] font-cinzel text-xs uppercase tracking-[0.1em]"
                    >
                      <span>Open Page</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ) : playbackMode === 'loading-blob' ? (
                <div className="relative w-full max-h-[68dvh] md:max-h-[82dvh] aspect-[9/16] bg-[#090705] overflow-hidden flex items-center justify-center">
                  <img
                    src={activeReel.posterUrl}
                    alt={activeReel.title}
                    className="absolute inset-0 w-full h-full object-contain opacity-35"
                  />
                  <div className="relative z-10 flex flex-col items-center gap-3 px-6 py-4 bg-black/80 border border-[#D4AF37]/40">
                    <Loader2 className="w-7 h-7 text-[#D4AF37] animate-spin" />
                    <span className="font-cinzel text-xs tracking-[0.14em] uppercase text-[#FAF2E1]">
                      {blobLoadPercent !== null && blobLoadPercent > 0
                        ? `Loading Reel… ${blobLoadPercent}%`
                        : 'Preparing Reel…'}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative w-full max-h-[68dvh] md:max-h-[82dvh] aspect-[9/16] bg-black flex items-center justify-center">
                  <video
                    ref={videoRef}
                    key={`${activeReel.id}-${playbackMode}`}
                    src={playbackSrc || activeReel.mp4Url}
                    poster={activeReel.posterUrl}
                    autoPlay
                    controls
                    playsInline
                    preload="auto"
                    onLoadedMetadata={() => {
                      hasMediaActivityRef.current = true;
                    }}
                    onProgress={() => {
                      hasMediaActivityRef.current = true;
                    }}
                    onLoadedData={(e) => {
                      hasMediaActivityRef.current = true;
                      clearStallTimer();
                      setIsVideoBuffering(false);
                      attemptAutoplay(e.currentTarget, `${activeReel.id}-${playbackMode}`);
                    }}
                    onCanPlay={(e) => {
                      hasMediaActivityRef.current = true;
                      clearStallTimer();
                      setIsVideoBuffering(false);
                      attemptAutoplay(e.currentTarget, `${activeReel.id}-${playbackMode}`);
                    }}
                    onPlaying={() => {
                      clearStallTimer();
                      setIsVideoBuffering(false);
                    }}
                    onWaiting={() => setIsVideoBuffering(true)}
                    onVolumeChange={(e) => {
                      setIsAutoplayMuted(e.currentTarget.muted || e.currentTarget.volume === 0);
                    }}
                    onError={() => {
                      if (playbackMode === 'direct') {
                        loadReelViaBlob(activeReel);
                      } else {
                        setPlaybackMode('error');
                        setPlaybackErrorMsg('Browser could not decode or play this video stream.');
                      }
                    }}
                    className="w-full h-full object-contain bg-black"
                  />

                  {isVideoBuffering && (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35">
                      <div className="flex items-center gap-2 px-3.5 py-2 bg-black/80 border border-[#D4AF37]/40">
                        <Loader2 className="w-4 h-4 text-[#D4AF37] animate-spin" />
                        <span className="font-cinzel text-[11px] tracking-[0.12em] uppercase text-[#FAF2E1]">
                          Loading…
                        </span>
                      </div>
                    </div>
                  )}

                  {isAutoplayMuted && (
                    <button
                      type="button"
                      onClick={() => {
                        const el = videoRef.current;
                        if (el) {
                          el.muted = false;
                          el.volume = 1;
                          el.play().catch(() => {});
                        }
                        setIsAutoplayMuted(false);
                      }}
                      className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D4AF37] hover:brightness-105 text-[#140E08] font-cinzel text-[11px] font-bold tracking-[0.1em] uppercase shadow-lg cursor-pointer"
                    >
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>Tap to Unmute</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Right Column: Details, Navigation & Actions */}
            <div className="md:col-span-6 lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4 pr-8">
                <div className="flex flex-wrap items-center gap-2 text-xs font-cinzel tracking-[0.18em] uppercase text-[#D4AF37]">
                  <span>{activeReel.categoryLabel}</span>
                  <span className="opacity-50">·</span>
                  <span>{activeReel.duration}</span>
                  <span className="opacity-50">·</span>
                  <span>{activeReel.sizeLabel}</span>
                </div>

                <h2 className="font-cinzel text-xl sm:text-2xl font-bold uppercase text-[#FAF2E1] leading-snug">
                  {activeReel.title}
                </h2>

                <div className="h-px bg-gradient-to-r from-[#D4AF37]/60 to-transparent" />

                <p className="font-serif text-base text-[#DDD2BE] leading-relaxed">
                  {activeReel.summary}
                </p>

                {/* Primary Actions */}
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleDownloadReel(activeReel)}
                    disabled={downloadingId === activeReel.id}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#E2C26E] to-[#B6882C] hover:brightness-105 text-[#140E08] font-cinzel text-xs font-bold tracking-[0.1em] uppercase cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>
                      {downloadingId === activeReel.id
                        ? downloadProgress !== null && downloadProgress > 0
                          ? downloadProgress >= 100
                            ? 'Saving MP4…'
                            : `Downloading… ${downloadProgress}%`
                          : 'Preparing Download…'
                        : 'Download MP4'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyShareLink(activeReel)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/[0.06] hover:bg-white/[0.12] border border-[#D4AF37]/35 text-[#F4EBD8] font-cinzel text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer"
                  >
                    {copiedSlug === activeReel.slug ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-4 h-4 text-[#D4AF37]" />
                        <span>Copy Share Link</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleSave(activeReel.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2.5 border font-cinzel text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer ${
                      savedIds.includes(activeReel.id)
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#F9E7B4]'
                        : 'bg-white/[0.04] hover:bg-white/[0.1] border-white/15 text-[#DED3BF]'
                    }`}
                  >
                    {savedIds.includes(activeReel.id) ? (
                      <>
                        <BookmarkCheck className="w-4 h-4" />
                        <span>Saved</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-4 h-4" />
                        <span>Save</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`/${activeReel.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 text-[#CBBFA8] hover:text-white font-cinzel text-xs tracking-[0.08em] uppercase"
                  >
                    <span>Standalone Page</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Previous / Next Reel Footer */}
              <div className="pt-4 border-t border-[#D4AF37]/25 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={!prevReel}
                  onClick={() => prevReel && openReel(prevReel)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#D4AF37]/30 bg-white/[0.04] hover:bg-white/[0.1] disabled:opacity-35 disabled:cursor-not-allowed text-[#EFE6D5] font-serif text-sm cursor-pointer max-w-[46%]"
                >
                  <ChevronLeft className="w-4 h-4 shrink-0 text-[#D4AF37]" />
                  <span className="truncate">
                    {prevReel ? prevReel.shortTitle : 'First Reel'}
                  </span>
                </button>

                <span className="font-mono text-xs text-[#A89A84] shrink-0">
                  {activeIdx + 1} / {filteredReels.length}
                </span>

                <button
                  type="button"
                  disabled={!nextReel}
                  onClick={() => nextReel && openReel(nextReel)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#D4AF37]/30 bg-white/[0.04] hover:bg-white/[0.1] disabled:opacity-35 disabled:cursor-not-allowed text-[#EFE6D5] font-serif text-sm cursor-pointer max-w-[46%]"
                >
                  <span className="truncate">
                    {nextReel ? nextReel.shortTitle : 'Last Reel'}
                  </span>
                  <ChevronRight className="w-4 h-4 shrink-0 text-[#D4AF37]" />
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

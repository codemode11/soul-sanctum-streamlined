import React, { useState } from 'react';
import {
  Music,
  Headphones,
  BookOpen,
  Compass,
  ListMusic,
  LogIn,
  ExternalLink,
  Home,
  Smartphone,
  Radio,
  Podcast,
  Play,
  Globe,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import fioBannerImg from '../assets/images/fio_banner_40.jpg';

interface FioAudioViewProps {
  onStopSanctumAudio?: () => void;
  onOpenRadio?: () => void;
  onOpenPodcasts?: () => void;
}

interface FioDestination {
  id: string;
  label: string;
  url: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface FioFeaturedArtist {
  name: string;
  url: string;
  style: string;
  category: 'chant' | 'worship' | 'contemporary';
}

const FIO_DESTINATIONS: FioDestination[] = [
  {
    id: 'home',
    label: 'Web Player Home',
    url: 'https://play.fio.fm',
    description: 'New Catholic music releases, featured albums, podcasts, and audiobooks',
    icon: Home,
  },
  {
    id: 'browse',
    label: 'Browse Catalog',
    url: 'https://play.fio.fm/browse',
    description: 'Explore Catholic genres, Gregorian chant, worship, podcasts, and publishers',
    icon: Compass,
  },
  {
    id: 'playlists',
    label: 'Curated Playlists',
    url: 'https://play.fio.fm/playlists',
    description: 'Playlists for prayer, Eucharistic Adoration, liturgy, and daily life',
    icon: ListMusic,
  },
  {
    id: 'login',
    label: 'Fio Account Sign In',
    url: 'https://play.fio.fm/log-in',
    description: 'Sign in to access your saved library, playlists, and full-length streaming',
    icon: LogIn,
  },
];

const FIO_FEATURED_ARTISTS: FioFeaturedArtist[] = [
  {
    name: 'Benedictines of Mary, Queen of Apostles',
    url: 'https://play.fio.fm/artist/BenedictinesofMaryQueenofApostles',
    style: 'Gregorian Chant & Monastic Polyphony',
    category: 'chant',
  },
  {
    name: 'Floriani',
    url: 'https://play.fio.fm/artist/Floriani',
    style: 'Men’s Sacred Vocal Ensemble & Chant',
    category: 'chant',
  },
  {
    name: 'Liturgy Resources',
    url: 'https://play.fio.fm/artist/LiturgyResources',
    style: 'Mass Propers & Liturgical Chant',
    category: 'chant',
  },
  {
    name: 'Fr. Maximilian M. Dean',
    url: 'https://play.fio.fm/artist/FrMaximilianMDean',
    style: 'Sacred Hymns & Priestly Ministry',
    category: 'chant',
  },
  {
    name: 'The Vigil Project',
    url: 'https://play.fio.fm/artist/TheVigilProject',
    style: 'Liturgical & Eucharistic Worship',
    category: 'worship',
  },
  {
    name: 'John Finch',
    url: 'https://play.fio.fm/artist/JohnFinch',
    style: 'Catholic Praise & Acoustic Devotional',
    category: 'worship',
  },
  {
    name: 'One Hope Project',
    url: 'https://play.fio.fm/artist/OneHopeProject',
    style: 'Contemporary Catholic Worship',
    category: 'worship',
  },
  {
    name: 'NOVUM Collective',
    url: 'https://play.fio.fm/artist/NOVUMCOLLECTIVE',
    style: 'Catholic Indie & Collective Worship',
    category: 'contemporary',
  },
  {
    name: 'Emma Fradd',
    url: 'https://play.fio.fm/artist/EmmaFradd',
    style: 'Acoustic Folk & Devotional',
    category: 'contemporary',
  },
  {
    name: 'Connor Flanagan',
    url: 'https://play.fio.fm/artist/ConnorFlanagan',
    style: 'Catholic Hip-Hop & Youth Evangelization',
    category: 'contemporary',
  },
];

const ARTIST_FILTERS: Array<{ id: 'all' | 'chant' | 'worship' | 'contemporary'; label: string }> = [
  { id: 'all', label: 'All Artists' },
  { id: 'chant', label: 'Chant & Sacred' },
  { id: 'worship', label: 'Worship & Liturgy' },
  { id: 'contemporary', label: 'Contemporary' },
];

export const FioAudioView: React.FC<FioAudioViewProps> = ({
  onStopSanctumAudio,
  onOpenRadio,
  onOpenPodcasts,
}) => {
  const [artistFilter, setArtistFilter] = useState<'all' | 'chant' | 'worship' | 'contemporary'>(
    'all'
  );

  const visibleArtists =
    artistFilter === 'all'
      ? FIO_FEATURED_ARTISTS
      : FIO_FEATURED_ARTISTS.filter((artist) => artist.category === artistFilter);

  const handleLaunchFio = () => {
    onStopSanctumAudio?.();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20 animate-fadeIn">
      {/* Master Header Banner */}
      <div className="sanctum-top-banner px-5 pt-4 pb-4 sm:px-6 min-h-[196px] sm:h-[212px] relative isolate overflow-hidden rounded-xl bg-[#1C120C] border border-amber-500/30 shadow-2xl text-stone-100 flex flex-col justify-between gap-2">
        {/* Right-Side Cozy Catholic Listening Room Artwork (40% width) */}
        <div
          className="pointer-events-none select-none absolute inset-y-0 right-0 w-[40%] overflow-hidden opacity-100"
          aria-hidden="true"
        >
          <img
            src={fioBannerImg}
            alt="Warm Catholic listening room with walnut bookshelves, glowing tripod floor lamp, wall crucifix, cognac leather armchair, flanking matte-black tower speakers, and round walnut table with studio headphones and digital audio player"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center brightness-[1.03] contrast-[1.03]"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.82) 5%, black 12%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.82) 5%, black 12%)',
            }}
          />
        </div>

        {/* Subtle bottom warm espresso feathering */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C120C]/25 via-transparent to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center gap-2 w-[62%] sm:w-[60%] pr-3 sm:pr-5">
          <span className="inline-flex items-center gap-1.5 text-amber-300 text-[11px] font-cinzel font-semibold tracking-wider uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            <Music className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Fio.fm · Official Catholic Audio Platform</span>
          </span>
        </div>

        <div className="relative z-10 w-[62%] sm:w-[60%] pr-3 sm:pr-5 space-y-0.5">
          <h2 className="font-cinzel text-lg sm:text-[22px] font-bold text-white tracking-wide leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            Fio Catholic Music, Podcasts and Audiobooks
          </h2>
          <p className="text-[11px] sm:text-xs text-stone-200 font-serif leading-snug drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
            Stream vetted Catholic music, Gregorian chant, over 1,000 Catholic podcasts, and spiritual audiobooks directly on the official Fio player.
          </p>
        </div>

        {/* Direct Section Launch Bar */}
        <div className="relative z-10 flex items-center gap-2 overflow-x-auto no-scrollbar pt-0.5 w-[62%] sm:w-[60%] pr-3 sm:pr-5">
          <a
            href="https://play.fio.fm"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLaunchFio}
            className="h-8 inline-flex items-center gap-1.5 px-3.5 rounded-lg text-xs font-cinzel font-bold transition-all cursor-pointer border whitespace-nowrap shrink-0 bg-amber-400 hover:bg-amber-300 text-stone-950 border-amber-300 shadow-md"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Open Fio Web Player</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <a
            href="https://play.fio.fm/browse"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLaunchFio}
            className="h-8 inline-flex items-center gap-1.5 px-3 rounded-lg text-xs font-cinzel font-bold transition-all cursor-pointer border whitespace-nowrap shrink-0 bg-[#1C120C]/85 hover:bg-[#2E1D12] text-amber-100 border-amber-500/40 backdrop-blur-xs"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Browse</span>
          </a>

          <a
            href="https://play.fio.fm/playlists"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLaunchFio}
            className="h-8 inline-flex items-center gap-1.5 px-3 rounded-lg text-xs font-cinzel font-bold transition-all cursor-pointer border whitespace-nowrap shrink-0 bg-[#1C120C]/85 hover:bg-[#2E1D12] text-amber-100 border-amber-500/40 backdrop-blur-xs"
          >
            <ListMusic className="w-3.5 h-3.5" />
            <span>Playlists</span>
          </a>
        </div>
      </div>

      {/* Official Fio Launch Console (replaces blocked third-party iframe) */}
      <section className="rounded-xl overflow-hidden border border-[#D8CFC0] bg-[#FBF9F5] shadow-md">
        <div className="px-5 py-4 bg-gradient-to-r from-[#1E1612] via-[#271C15] to-[#1E1612] border-b border-amber-500/25 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Headphones className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <h3 className="font-cinzel text-sm font-bold text-amber-100 leading-tight">
                Direct Fio.fm Web Player & Destinations
              </h3>
              <p className="text-[11px] font-serif text-stone-300 mt-0.5">
                Fio’s web player enforces browser frame protection for secure sign-in and streaming, so links open directly in a full browser tab.
              </p>
            </div>
          </div>

          <a
            href="https://www.fio.fm"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLaunchFio}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 hover:text-white border border-amber-400/40 text-[11px] font-cinzel font-bold transition-colors shrink-0"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Visit fio.fm</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* 4 Direct Web Player Entry Points */}
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {FIO_DESTINATIONS.map((dest) => {
            const Icon = dest.icon;
            return (
              <a
                key={dest.id}
                href={dest.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLaunchFio}
                className="group flex items-start justify-between gap-3 p-4 rounded-xl bg-white hover:bg-[#FAF4E8] border border-[#E2D8C8] hover:border-amber-600/50 transition-all shadow-xs"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#231914] text-amber-300 flex items-center justify-center shrink-0 group-hover:bg-amber-700 group-hover:text-white transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="font-cinzel text-sm font-bold text-stone-900 group-hover:text-amber-900 transition-colors">
                      {dest.label}
                    </div>
                    <p className="text-xs font-serif text-stone-600 leading-relaxed">
                      {dest.description}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-amber-700 shrink-0 mt-0.5 transition-colors" />
              </a>
            );
          })}
        </div>

        {/* Mobile Apps & Security Note Bar */}
        <div className="px-5 py-3.5 bg-[#F4EFE6] border-t border-[#E4DBCC] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-serif text-stone-700">
            <ShieldCheck className="w-4 h-4 text-amber-800 shrink-0" />
            <span>
              Prefer listening on mobile? Download the official Fio app for background playback and offline listening:
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://apps.apple.com/us/app/fio-catholic-music-podcasts/id6444684987"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E1612] hover:bg-stone-800 text-amber-100 text-[11px] font-cinzel font-bold transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5 text-amber-400" />
              <span>iOS App Store</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.streamfio.fio&hl=en_US"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E1612] hover:bg-stone-800 text-amber-100 text-[11px] font-cinzel font-bold transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5 text-amber-400" />
              <span>Google Play</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </div>
        </div>
      </section>

      {/* Featured Catholic Artists Directly on Fio */}
      <section className="rounded-xl border border-[#DFD6C7] bg-[#FBF9F5] p-5 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3 pb-3 border-b border-[#E5DDD0]">
          <div>
            <p className="text-[11px] font-cinzel font-bold uppercase tracking-widest text-amber-800">
              Verified Fio Artist Pages
            </p>
            <h3 className="font-cinzel text-base sm:text-lg font-bold text-stone-900 mt-0.5">
              Jump Directly to Featured Catholic Artists
            </h3>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {ARTIST_FILTERS.map((filter) => {
              const isSelected = artistFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setArtistFilter(filter.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-cinzel font-semibold transition-colors cursor-pointer border ${
                    isSelected
                      ? 'bg-[#231914] text-amber-200 border-[#231914]'
                      : 'bg-white text-stone-700 border-[#DFD6C7] hover:border-amber-700/50 hover:text-amber-900'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {visibleArtists.map((artist) => (
            <a
              key={artist.url}
              href={artist.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLaunchFio}
              className="group flex items-center justify-between gap-3 px-3.5 py-3 rounded-lg bg-white hover:bg-[#FAF4E8] border border-[#E6DDD0] hover:border-amber-600/50 transition-all"
            >
              <div className="min-w-0">
                <div className="font-cinzel text-xs sm:text-sm font-bold text-stone-900 group-hover:text-amber-900 truncate">
                  {artist.name}
                </div>
                <div className="text-xs font-serif text-stone-600 truncate mt-0.5">
                  {artist.style}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-cinzel font-bold text-amber-800 group-hover:text-amber-950 shrink-0">
                <span>Listen</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Instant In-App Soul Sanctum Audio Companion */}
      {(onOpenRadio || onOpenPodcasts) && (
        <section className="rounded-xl border border-[#DFD6C7] bg-[#F4EFE6] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <h3 className="font-cinzel text-sm font-bold text-stone-900">
              Want Instant Playback Right Inside Soul Sanctum?
            </h3>
            <p className="text-xs sm:text-sm font-serif text-stone-700">
              Stream live Catholic radio stations and full Catholic podcast episodes directly without leaving the page.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            {onOpenRadio && (
              <button
                type="button"
                onClick={onOpenRadio}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#FAF4E8] text-stone-900 border border-[#D8CFC0] text-xs font-cinzel font-bold transition-colors cursor-pointer"
              >
                <Radio className="w-3.5 h-3.5 text-amber-800" />
                <span>Catholic Radio</span>
              </button>
            )}
            {onOpenPodcasts && (
              <button
                type="button"
                onClick={onOpenPodcasts}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#231914] hover:bg-stone-800 text-amber-200 border border-[#231914] text-xs font-cinzel font-bold transition-colors cursor-pointer"
              >
                <Podcast className="w-3.5 h-3.5 text-amber-400" />
                <span>Catholic Podcasts</span>
              </button>
            )}
          </div>
        </section>
      )}

      {/* Platform Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-[#FBF9F5] border border-[#DFD6C7] space-y-1.5">
          <div className="flex items-center gap-2 text-amber-900 font-cinzel text-xs font-bold uppercase tracking-wider">
            <Music className="w-4 h-4 text-amber-700" />
            <span>Vetted Catholic Music</span>
          </div>
          <p className="text-xs sm:text-sm font-serif text-stone-700 leading-relaxed">
            Thousands of human-created Catholic tracks spanning Gregorian chant, sacred polyphony, liturgical worship, folk, and contemporary artists.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#FBF9F5] border border-[#DFD6C7] space-y-1.5">
          <div className="flex items-center gap-2 text-amber-900 font-cinzel text-xs font-bold uppercase tracking-wider">
            <Headphones className="w-4 h-4 text-amber-700" />
            <span>1,000+ Catholic Podcasts</span>
          </div>
          <p className="text-xs sm:text-sm font-serif text-stone-700 leading-relaxed">
            Faithful theology, apologetics, Scripture, Church history, and daily spiritual reflections from trusted Catholic hosts and apostolates.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#FBF9F5] border border-[#DFD6C7] space-y-1.5">
          <div className="flex items-center gap-2 text-amber-900 font-cinzel text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-amber-700" />
            <span>Catholic Audiobooks</span>
          </div>
          <p className="text-xs sm:text-sm font-serif text-stone-700 leading-relaxed">
            Hundreds of Catholic audiobooks and classics from Sophia Institute Press, Word on Fire, TAN Books, and Pauline Books and Media.
          </p>
        </div>
      </div>
    </div>
  );
};

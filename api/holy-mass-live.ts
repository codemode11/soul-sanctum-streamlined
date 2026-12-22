interface LiveMassStreamUpdate {
  videoId: string;
  title: string;
  publishedAt: string;
  videoEmbedUrl: string;
  youtubeLiveUrl: string;
  thumbnailUrl: string;
}

interface MassChannelConfig {
  streamId: string;
  channelId: string;
  titleInclude?: RegExp;
  titleExclude?: RegExp;
  preferNotFuture?: boolean;
}

const DAILY_MASS_CHANNEL_CONFIGS: MassChannelConfig[] = [
  {
    streamId: 'ewtn-papal-mass-live',
    channelId: 'UCaJBwb7XkojUOPbz_6uzPag',
    titleInclude: /(holy mass|papal mass|pope leo|angelus|vespers|solemnity|live\s*\|)/i,
    titleExclude: /(#short|shorts)/i,
  },
  {
    streamId: 'ewtn-daily-mass-live',
    channelId: 'UCbkqRY8d0zg7xJPuDRDnDpQ',
    titleInclude: /(daily mass|sunday mass|holy mass|daily tv mass)/i,
    titleExclude: /(#short|shorts|rosary|chaplet|adoration)/i,
  },
  {
    streamId: 'daily-tv-mass-canada-live',
    channelId: 'UCi6JtCVy4XKu4BSG-AE2chg',
    titleInclude: /(mass today|daily tv mass)/i,
    titleExclude: /(#short|shorts|homily moment|rosary)/i,
  },
  {
    streamId: 'national-shrine-dc-mass-live',
    channelId: 'UCubahKRKNc4cj3sZSAmc-Nw',
    titleInclude: /(mass|sunday|advent|solemnity|feast)/i,
    titleExclude: /(#short|shorts|vespers|concert)/i,
  },
  {
    streamId: 'catholictv-daily-mass-live',
    channelId: 'UCORAZZmab8apqy2TMHZlZVQ',
    titleInclude: /(catholic mass today|daily mass)/i,
    titleExclude: /(#short|shorts|santa misa)/i,
  },
  {
    streamId: 'st-patricks-cathedral-nyc-live',
    channelId: 'UCqKoOWZHPDB6LCyGateHgYA',
    titleInclude: /(mass|misa)/i,
    titleExclude: /(#short|shorts|concert|singing|midnight mass|christmas eve|guadalupe|mañanitas|simbang)/i,
    preferNotFuture: true,
  },
  {
    streamId: 'santo-nino-cebu-mass-live',
    channelId: 'UCXbwhNk0vqcggM5uieWpljA',
    titleInclude: /(mass|advent|sunday|novena|feast|weekday)/i,
    titleExclude: /(#short|shorts)/i,
  },
  {
    streamId: 'quiapo-church-manila-mass-live',
    channelId: 'UCk1MtZ7T5SOLrcIhKQw0rnw',
    titleInclude: /(live mass|holy mass|mass)/i,
    titleExclude: /(#short|shorts)/i,
  },
  {
    streamId: 'jasna-gora-czestochowa-mass-live',
    channelId: 'UCKAtPxfE2RAHSCwDABMMeAg',
    titleInclude: /(msza święta|msza swieta|kaplicy cudownego obrazu)/i,
    titleExclude: /(#short|shorts|homilia|różaniec|rozaniec)/i,
  },
];

function decodeXmlEntities(raw: string): string {
  return String(raw || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .trim();
}

function parseYouTubeRssEntries(xml: string): Array<{ videoId: string; title: string; publishedAt: string }> {
  const entries: Array<{ videoId: string; title: string; publishedAt: string }> = [];
  const matches = xml.matchAll(/<entry>([\s\S]*?)<\/entry>/gi);
  for (const match of matches) {
    const block = match[1];
    const videoId = (block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/i) || [])[1]?.trim();
    const rawTitle = (block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]?.trim();
    const publishedAt = (block.match(/<published>([^<]+)<\/published>/i) || [])[1]?.trim() || '';
    if (!videoId || !rawTitle) continue;
    entries.push({
      videoId,
      title: decodeXmlEntities(rawTitle),
      publishedAt,
    });
  }
  return entries;
}

function looksLikeFutureDatedTitle(title: string, now: Date): boolean {
  const monthNames = [
    'january', 'february', 'march', 'april', 'may', 'june',
    'july', 'august', 'september', 'october', 'november', 'december',
  ];
  const m = title.match(
    /\b(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s*(\d{4}))?/i
  );
  if (!m) return false;
  const monthIdx = monthNames.indexOf(m[1].toLowerCase());
  const day = parseInt(m[2], 10);
  const year = m[3] ? parseInt(m[3], 10) : now.getUTCFullYear();
  if (monthIdx < 0 || Number.isNaN(day)) return false;
  const parsed = Date.UTC(year, monthIdx, day);
  return parsed > now.getTime() + 36 * 3600 * 1000;
}

async function fetchChannelLatestMass(cfg: MassChannelConfig): Promise<LiveMassStreamUpdate | null> {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(cfg.channelId)}`,
      {
        headers: {
          'User-Agent': 'SoulSanctumCatholicCompanion/1.0 (+https://soul-sanctum.vercel.app)',
          Accept: 'application/atom+xml, application/xml, text/xml, */*',
          'Cache-Control': 'no-cache, no-store, max-age=0',
        },
        signal: AbortSignal.timeout(6500),
      }
    );
    if (!res.ok) return null;
    const xml = await res.text();
    const entries = parseYouTubeRssEntries(xml);
    if (entries.length === 0) return null;

    const now = new Date();
    const candidates = entries.filter((entry) => {
      if (cfg.titleExclude && cfg.titleExclude.test(entry.title)) return false;
      if (cfg.titleInclude && !cfg.titleInclude.test(entry.title)) return false;
      if (cfg.preferNotFuture && looksLikeFutureDatedTitle(entry.title, now)) return false;
      return true;
    });

    const chosen = candidates[0] || (!cfg.preferNotFuture ? entries[0] : null);
    if (!chosen) return null;

    return {
      videoId: chosen.videoId,
      title: chosen.title,
      publishedAt: chosen.publishedAt,
      videoEmbedUrl: `https://www.youtube.com/embed/${chosen.videoId}`,
      youtubeLiveUrl: `https://www.youtube.com/watch?v=${chosen.videoId}`,
      thumbnailUrl: `https://i.ytimg.com/vi/${chosen.videoId}/hqdefault.jpg`,
    };
  } catch {
    return null;
  }
}

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  try {
    const results = await Promise.all(
      DAILY_MASS_CHANNEL_CONFIGS.map(async (cfg) => ({
        streamId: cfg.streamId,
        update: await fetchChannelLatestMass(cfg),
      }))
    );

    const streams: Record<string, LiveMassStreamUpdate> = {};
    for (const item of results) {
      if (item.update) {
        streams[item.streamId] = item.update;
      }
    }

    return res.status(200).json({
      updatedAt: Date.now(),
      dateStr: new Date().toISOString().slice(0, 10),
      streams,
    });
  } catch (err: any) {
    return res.status(500).json({
      error: err?.message || 'Unable to refresh Holy Mass Live streams.',
      streams: {},
      updatedAt: Date.now(),
    });
  }
}

const ALLOWED_SOCIAL_IMAGE_HOSTS = new Set([
  'img.youtube.com',
  'i.ytimg.com',
  'yt3.googleusercontent.com',
  'yt3.ggpht.com',
]);

function isAllowedSocialImageUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (ALLOWED_SOCIAL_IMAGE_HOSTS.has(host)) return true;
    if (host.endsWith('.cdninstagram.com') || host === 'cdninstagram.com') return true;
    if (host.endsWith('.fbcdn.net') || host === 'fbcdn.net') return true;
    return false;
  } catch {
    return false;
  }
}

async function fetchImageBuffer(targetUrl: string): Promise<{ buf: Buffer; contentType: string } | null> {
  try {
    const upstream = await fetch(targetUrl, {
      redirect: 'follow',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1',
        Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
      },
      signal: AbortSignal.timeout(9000),
    });
    if (!upstream.ok) return null;
    const contentType = (upstream.headers.get('content-type') || '').toLowerCase();
    if (!contentType.startsWith('image/')) return null;
    const buf = Buffer.from(await upstream.arrayBuffer());
    if (buf.byteLength < 100) return null;
    return { buf, contentType: contentType.split(';')[0] };
  } catch {
    return null;
  }
}

async function fetchInstagramEmbedFallbackImage(
  shortcode: string
): Promise<{ buf: Buffer; contentType: string } | null> {
  try {
    const res = await fetch(`https://www.instagram.com/p/${shortcode}/embed/captioned/`, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const html = await res.text();
    const imgMatch =
      html.match(/<img[^>]+class="[^"]*EmbeddedMediaImage[^"]*"[^>]+src="([^"]+)"/i) ||
      html.match(/src="(https:\/\/scontent[^"]+)"/i);
    if (!imgMatch || !imgMatch[1]) return null;
    const decoded = imgMatch[1].replace(/&amp;/g, '&');
    if (!isAllowedSocialImageUrl(decoded)) return null;
    return await fetchImageBuffer(decoded);
  } catch {
    return null;
  }
}

async function handleImageProxy(req: any, res: any) {
  try {
    const rawUrl = typeof req.query?.url === 'string' ? req.query.url.trim() : '';
    const rawShortcode =
      typeof req.query?.shortcode === 'string' ? req.query.shortcode.trim() : '';

    let result: { buf: Buffer; contentType: string } | null = null;

    if (rawShortcode) {
      if (!/^[A-Za-z0-9_-]{5,25}$/.test(rawShortcode)) {
        return res.status(400).send('Invalid shortcode');
      }
      result = await fetchImageBuffer(`https://www.instagram.com/p/${rawShortcode}/media/?size=l`);
      if (!result) {
        result = await fetchInstagramEmbedFallbackImage(rawShortcode);
      }
    } else if (rawUrl) {
      if (!isAllowedSocialImageUrl(rawUrl)) {
        return res.status(400).send('Disallowed image host');
      }
      result = await fetchImageBuffer(rawUrl);
    } else {
      return res.status(400).send('Missing shortcode or url');
    }

    if (!result) {
      return res.status(502).send('Upstream image unavailable');
    }

    res.setHeader('Content-Type', result.contentType);
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.setHeader('Cache-Control', 'public, max-age=1800');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.status(200).send(result.buf);
  } catch {
    return res.status(502).send('Image proxy error');
  }
}

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.query?.mode === 'image-proxy' || req.query?.shortcode || req.query?.url) {
    return handleImageProxy(req, res);
  }

  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');

  try {
    const rawUser = String(req.query?.username || 'aleteia_en').replace(/[^a-zA-Z0-9._]/g, '');
    const embedUrl = `https://www.instagram.com/${rawUser}/embed/?_t=${Date.now()}`;

    const response = await fetch(embedUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        Pragma: 'no-cache',
      },
      signal: AbortSignal.timeout(7500),
    });

    if (!response.ok) {
      throw new Error(`Instagram Embed HTTP ${response.status}`);
    }

    const html = await response.text();
    let shortcodes: string[] = [];
    let profilePicUrl: string | undefined;
    let followersCount: number | undefined;
    let fullName: string | undefined;
    const posts: any[] = [];

    const rawMatch = html.match(/"contextJSON":"((?:\\.|[^"\\])*)"/);
    if (rawMatch) {
      try {
        const unescaped = JSON.parse('"' + rawMatch[1] + '"');
        const parsed = JSON.parse(unescaped);
        const ctx = parsed?.context || {};
        if (typeof ctx.followers_count === 'number') {
          followersCount = ctx.followers_count;
        }
        if (typeof ctx.full_name === 'string') {
          fullName = ctx.full_name;
        }

        const brokenShortcodes = new Set(['DfagCq8D3sp', 'DfYQhEYAB8J', 'DfWDi7HDNuW', 'DfPX9L3D8mF']);
        const mediaList = Array.isArray(ctx.graphql_media) ? ctx.graphql_media : [];
        for (const item of mediaList) {
          const sm = item?.shortcode_media;
          if (!sm || !sm.shortcode || brokenShortcodes.has(sm.shortcode)) continue;
          shortcodes.push(sm.shortcode);

          const caption = sm.edge_media_to_caption?.edges?.[0]?.node?.text || '';
          posts.push({
            id: sm.id || sm.shortcode,
            shortcode: sm.shortcode,
            typename: sm.__typename || 'GraphImage',
            isVideo: !!sm.is_video,
            imageUrl: sm.display_url || '',
            carouselImages: [],
            caption,
            timestamp: sm.taken_at_timestamp ? sm.taken_at_timestamp * 1000 : Date.now(),
            likesCount: sm.edge_liked_by?.count || sm.edge_media_preview_like?.count || 0,
            commentsCount: sm.commenter_count || sm.edge_media_to_comment?.count || 0,
          });
        }
      } catch {
        // Fallback to regex extraction below
      }
    }

    if (shortcodes.length === 0) {
      const matches = Array.from(html.matchAll(/shortcode\\?":\\?"([A-Za-z0-9_-]{11})\\?"/g)).map((m) => m[1]);
      shortcodes = Array.from(new Set(matches)).slice(0, 12);
    }

    return res.status(200).json({
      username: rawUser,
      fullName,
      profilePicUrl,
      followersCount,
      shortcodes,
      posts,
      fetchedAt: Date.now(),
    });
  } catch (err: any) {
    return res.status(502).json({ error: err?.message || 'Instagram fetch error', shortcodes: [], posts: [] });
  }
}

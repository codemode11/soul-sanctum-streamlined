import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  CATHOLIC_BIBLE_GUIDE_BOOKS,
  CANON_HISTORY_SECTIONS,
} from '../src/data/bibleGuide/index.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'images', 'bible-guide');
const TMP_DIR = '/tmp/bible_guide_raw';

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

const USER_AGENT =
  'SoulSanctumCatholicBibleGuide/1.0 (https://soulsanctum.org; educational editorial PDF curation)';

/**
 * All 78 real historical artworks, sculptures, cathedrals, Holy Land architecture & manuscripts
 */
const ITEMS = [
  {
    slug: 'cover-sanctuary',
    wikiTitle: 'Gutenberg Bible',
    fallbacks: ['Book of Kells', 'St. Peter\'s Basilica'],
    localFallback: 'public/images/sacred-art/raphael_disputa.jpg',
  },
  ...CANON_HISTORY_SECTIONS.map((s) => ({
    slug: s.imageSlug,
    wikiTitle: s.imageWikiTitle,
    fallbacks:
      s.imageSlug === 'canon-st-jerome'
        ? ['Saint Jerome in His Study (Dürer)', 'Jerome']
        : s.imageSlug === 'canon-council-trent'
        ? ['Santa Maria Maggiore, Trento', 'St. Peter\'s Basilica']
        : s.imageSlug === 'canon-dead-sea-scrolls'
        ? ['Dead Sea Scrolls', 'Qumran']
        : ['Codex Sinaiticus', 'Vatican Library'],
    localFallback:
      s.imageSlug === 'canon-st-jerome'
        ? 'public/images/sacred-art/saint_jerome_writing.jpg'
        : undefined,
  })),
  ...CATHOLIC_BIBLE_GUIDE_BOOKS.map((b) => ({
    slug: b.imageSlug,
    wikiTitle: b.imageWikiTitle,
    fallbacks: b.imageFallbackTitles || [],
    localFallback: b.imageLocalFallback
      ? b.imageLocalFallback.replace(/^\//, '')
      : undefined,
  })),
];

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function queryWikiPageImages(titles) {
  const url = new URL('https://en.wikipedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('redirects', '1');
  url.searchParams.set('prop', 'pageimages');
  url.searchParams.set('piprop', 'thumbnail|original');
  url.searchParams.set('pithumbsize', '1000');
  url.searchParams.set('titles', titles.join('|'));

  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`Wiki API HTTP ${res.status}`);
  const data = await res.json();
  const normalizedMap = new Map();
  for (const n of data.query?.normalized || []) {
    normalizedMap.set(n.from, n.to);
  }
  const redirectMap = new Map();
  for (const r of data.query?.redirects || []) {
    redirectMap.set(r.from, r.to);
  }
  const pagesByTitle = new Map();
  for (const page of Object.values(data.query?.pages || {})) {
    const thumb = page.thumbnail?.source;
    const orig = page.original?.source;
    // Prefer thumb (JPEG/PNG scaled cleanly) and skip SVG/GIF/TIF originals
    let chosen = thumb || orig;
    if (chosen && /\.svg(\?|$)/i.test(chosen) && thumb) chosen = thumb;
    if (chosen) {
      pagesByTitle.set(page.title, chosen);
    }
  }

  const results = new Map();
  for (const origTitle of titles) {
    let t = normalizedMap.get(origTitle) || origTitle;
    t = redirectMap.get(t) || t;
    const img = pagesByTitle.get(t);
    if (img) results.set(origTitle, img);
  }
  return results;
}

function normalizeToJpeg(srcPath, destPath) {
  execFileSync(
    'convert',
    [
      `${srcPath}[0]`,
      '-auto-orient',
      '-strip',
      '-colorspace',
      'sRGB',
      '-background',
      '#FBF7EF',
      '-flatten',
      '-resize',
      '960x640>',
      '-interlace',
      'none',
      '-quality',
      '84',
      `jpg:${destPath}`,
    ],
    { stdio: 'pipe' }
  );
  const stat = fs.statSync(destPath);
  if (stat.size < 4000) {
    throw new Error(`Normalized image too small (${stat.size} bytes)`);
  }
}

function detectExtFromBytes(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8) return '.jpg';
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return '.png';
  if (buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP') return '.webp';
  if (buf.subarray(0, 3).toString('ascii') === 'GIF') return '.gif';
  return '.jpg';
}

async function downloadAndNormalize(imgUrl, slug) {
  const destPath = path.join(OUT_DIR, `${slug}.jpg`);

  const res = await fetch(imgUrl, {
    headers: { 'User-Agent': USER_AGENT },
    redirect: 'follow',
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${imgUrl}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 2500) throw new Error(`Tiny download (${buf.length} bytes)`);
  const ext = detectExtFromBytes(buf);
  const tmpPath = path.join(TMP_DIR, `${slug}${ext}`);
  fs.writeFileSync(tmpPath, buf);
  normalizeToJpeg(tmpPath, destPath);
  return destPath;
}

async function main() {
  console.log(`Curating ${ITEMS.length} real museum artworks, sculptures & landmarks...`);

  // Step 1: Collect all primary + fallback titles and resolve URLs in batches of 20
  const allTitles = Array.from(
    new Set(ITEMS.flatMap((it) => [it.wikiTitle, ...(it.fallbacks || [])]))
  );

  const titleToUrl = new Map();
  for (let i = 0; i < allTitles.length; i += 20) {
    const batch = allTitles.slice(i, i + 20);
    try {
      const map = await queryWikiPageImages(batch);
      for (const [k, v] of map.entries()) titleToUrl.set(k, v);
    } catch (err) {
      console.warn(`Batch ${i} warning:`, err.message);
    }
    await sleep(150);
  }
  console.log(`Resolved ${titleToUrl.size}/${allTitles.length} Wikipedia artwork thumbnails.`);

  // Step 2: Download & normalize each item (skipping already-valid files)
  let okCount = 0;
  const failures = [];

  for (const item of ITEMS) {
    const destPath = path.join(OUT_DIR, `${item.slug}.jpg`);
    if (fs.existsSync(destPath) && fs.statSync(destPath).size > 6000) {
      okCount++;
      continue;
    }

    const candidateUrls = [item.wikiTitle, ...(item.fallbacks || [])]
      .map((t) => titleToUrl.get(t))
      .filter(Boolean);

    let saved = false;
    for (const url of candidateUrls) {
      try {
        await downloadAndNormalize(url, item.slug);
        saved = true;
        okCount++;
        console.log(`  [OK] ${item.slug} <- ${url.slice(0, 72)}...`);
        await sleep(120);
        break;
      } catch (err) {
        console.warn(`  [retry] ${item.slug}: ${err.message}`);
      }
    }

    if (!saved && item.localFallback) {
      const localFull = path.join(ROOT, item.localFallback);
      if (fs.existsSync(localFull)) {
        try {
          normalizeToJpeg(localFull, destPath);
          saved = true;
          okCount++;
          console.log(`  [LOCAL] ${item.slug} <- ${item.localFallback}`);
        } catch (err) {
          console.warn(`  [local err] ${item.slug}: ${err.message}`);
        }
      }
    }

    if (!saved) {
      failures.push(item.slug);
      console.error(`  [MISSING] ${item.slug} (${item.wikiTitle})`);
    }
  }

  console.log(`\nSummary: ${okCount}/${ITEMS.length} images ready. Missing: ${failures.length}`);
  if (failures.length > 0) {
    console.log('Missing slugs:', failures.join(', '));
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

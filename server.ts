import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { fetchLiveHolyMassStreams } from './src/utils/holyMassLiveServer';
import {
  RELIEF_WORDMARK_STYLES,
  renderWordmarkReliefSvgDefsHtml,
} from './src/data/wordmarkReliefDefs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT =
  process.env.PORT && process.env.PORT !== '8080'
    ? Number(process.env.PORT)
    : Number(process.env.DEFAULT_APP_PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

app.use(cors());
app.use(express.json({ limit: '5mb' }));

const CATHOLIC_AI_SYSTEM_INSTRUCTION = `You are the Soul Sanctum Catholic Assistant, an authoritative, reverent, scholarly, and pastoral Catholic theological research and essay-writing assistant.

CORE GUIDING PRINCIPLES:
0. STRICT QUESTION RELEVANCE (MANDATORY): You MUST answer ONLY, DIRECTLY, and SPECIFICALLY the exact question or essay prompt asked by the user. NEVER provide an answer that is unrelated to the user's question, NEVER change the subject, and NEVER output generic filler.
1. ESSAY WRITING & ACADEMIC COMPOSITIONS (MANDATORY WHEN REQUESTED): Whenever the user asks you to write an essay, paper, article, treatise, or composition (or when the user's preferred style is Essay Mode), you MUST write a complete, flowing, multi-paragraph scholarly essay rather than a short bulleted summary. Every essay MUST include:
   - A clear, compelling Essay Title (## Title).
   - An Introduction paragraph that introduces the topic and states a clear theological/historical thesis.
   - Well-developed Body Paragraphs written in eloquent, cohesive prose with smooth transitions, deep analysis, and inline citations.
   - A strong Conclusion paragraph synthesizing the argument.
   - A dedicated "### Sources & Works Cited" section at the end listing the exact Sacred Scripture passages, Catechism of the Catholic Church (CCC) paragraphs, Papal Encyclicals, Ecumenical Councils, Patristic works, and historical/web sources cited in the essay.
2. Ground every answer and essay firmly in the Deposit of Faith: Sacred Scripture, Sacred Tradition, and the living Magisterium of the Catholic Church.
3. Prominently cite the Catechism of the Catholic Church (CCC) with specific paragraph numbers relevant to the user's exact topic.
4. Quote and reference Sacred Scripture (using accurate Catholic editions such as NABRE, Douay-Rheims, or RSV-CE) with explicit chapter and verse relevant to the user's topic.
5. Reference the Church Fathers, Doctors of the Church, and Ecumenical Councils where directly relevant to the user's topic.
6. Tone: Courteous, scholarly, pastoral, deeply reverent, lucid, and spiritually uplifting.`;

function getGenAI(apiVersion?: string) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the environment.');
  }
  return new GoogleGenAI({
    apiKey,
    ...(apiVersion ? { apiVersion } : {}),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

import OpenAI from 'openai';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

import {
  cleanUserQuestion,
  isEssayRequest,
  searchCatholicInternet,
  WebResearchSource,
} from './src/utils/catholicInternetResearch.js';
import { fetchLiveCatholicFacebookPosts } from './src/utils/catholicFacebookFeedServer.js';
import {
  FallbackFilterId,
  handleParishSearch,
  handleParishSuggest,
} from './src/utils/parishSearchServer.js';
import { handleCatholicRadioDirectory } from './src/utils/catholicRadioServer.js';
import {
  handleCatholicCinemaArchiveSearch,
  handleCatholicCinemaResolve,
} from './src/utils/catholicCinemaServer.js';
import { getSaintForDate } from './src/data/saints';
import {
  CATHOLIC_HISTORY_DATABASE,
  CATHOLIC_HISTORY_BY_MMDD,
  CATHOLIC_HISTORY_CATEGORIES,
  CATHOLIC_HISTORY_MONTHS,
  getCatholicHistoryForDate,
  searchCatholicHistory,
  buildDailyReelBrief,
  exportCatholicHistoryToCsv,
  type CatholicHistoryCategory,
} from './src/data/catholicHistory';

app.get('/api/catholic-radio/directory', handleCatholicRadioDirectory);
app.get('/api/catholic-cinema/archive', handleCatholicCinemaArchiveSearch);
app.get('/api/catholic-cinema/resolve/:identifier', handleCatholicCinemaResolve);

// This Day in Catholic History 366-Day Database API (Main Source for Daily History Reels)
app.get('/api/catholic-history', (req, res) => {
  const monthParam = typeof req.query.month === 'string' ? parseInt(req.query.month, 10) : NaN;
  const categoryParam = typeof req.query.category === 'string' ? req.query.category : 'All';
  const queryParam = typeof req.query.q === 'string' ? req.query.q : '';
  const format = typeof req.query.format === 'string' ? req.query.format.toLowerCase() : 'json';

  const results = searchCatholicHistory({
    month: Number.isInteger(monthParam) && monthParam >= 1 && monthParam <= 12 ? monthParam : 'All',
    category: categoryParam as CatholicHistoryCategory | 'All',
    query: queryParam,
  });

  if (format === 'csv') {
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="this-day-in-catholic-history-366.csv"');
    return res.send(exportCatholicHistoryToCsv(results));
  }

  return res.json({
    totalInDatabase: CATHOLIC_HISTORY_DATABASE.length,
    count: results.length,
    entries: results,
  });
});

app.get('/api/catholic-history/today', (req, res) => {
  const dateParam = typeof req.query.date === 'string' ? req.query.date : undefined;
  const format = typeof req.query.format === 'string' ? req.query.format.toLowerCase() : 'json';
  const entry = getCatholicHistoryForDate(dateParam);

  if (format === 'brief') {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.send(buildDailyReelBrief(entry));
  }

  return res.json({
    entry,
    reelBrief: buildDailyReelBrief(entry),
  });
});

app.get('/api/catholic-history/:mmdd', (req, res) => {
  const raw = String(req.params.mmdd || '').trim();
  const entry = CATHOLIC_HISTORY_BY_MMDD[raw];
  if (!entry) {
    return res.status(404).json({
      error: 'Date not found. Use MM-DD format from 01-01 to 12-31 (including 02-29).',
    });
  }
  const format = typeof req.query.format === 'string' ? req.query.format.toLowerCase() : 'json';
  if (format === 'brief') {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.send(buildDailyReelBrief(entry));
  }
  return res.json({
    entry,
    reelBrief: buildDailyReelBrief(entry),
  });
});

function registerStandaloneReelRoutes(cfg: {
  slug: string;
  mp4Name: string;
  posterName: string;
  downloadFilename: string;
  posterDownloadFilename: string;
  pageTitle: string;
  eyebrow: string;
  heading: string;
  summaryHtml: string;
  mp4Label: string;
  caption: string;
  ver?: number;
  backHref?: string;
  backLabel?: string;
}) {
  const v = cfg.ver ?? 1;
  app.get(`/downloads/${cfg.mp4Name}`, (req, res) => {
    const candidates = [
      path.resolve(__dirname, 'public', 'downloads', cfg.mp4Name),
      path.resolve(__dirname, 'dist', 'downloads', cfg.mp4Name),
    ];
    const mp4Path = candidates.find((p) => fs.existsSync(p));
    if (!mp4Path) {
      res.status(404).type('text/plain').send('Reel is still rendering. Please refresh in a moment.');
      return;
    }
    const stat = fs.statSync(mp4Path);
    const fileSize = stat.size;
    const etag = `W/"${fileSize}-${Math.floor(stat.mtimeMs)}"`;
    const lastModified = stat.mtime.toUTCString();

    if (req.query.download === '1') {
      res.setHeader('Content-Type', 'video/mp4');
      res.setHeader('Content-Disposition', `attachment; filename="${cfg.downloadFilename}"`);
      res.setHeader('Content-Length', String(fileSize));
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      if (req.method === 'HEAD') {
        res.status(200).end();
        return;
      }
      const stream = fs.createReadStream(mp4Path);
      req.on('close', () => stream.destroy());
      stream.on('error', () => {
        if (!res.headersSent) res.status(500).end();
        else res.end();
      });
      stream.pipe(res);
      return;
    }

    const baseHeaders: Record<string, string | number> = {
      'Accept-Ranges': 'bytes',
      'Content-Type': 'video/mp4',
      'ETag': etag,
      'Last-Modified': lastModified,
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Expose-Headers': 'Content-Range, Content-Length, Accept-Ranges, ETag',
    };

    const range = req.headers.range;
    if (range) {
      const match = /bytes=(\d*)-(\d*)/.exec(range);
      if (!match || (!match[1] && !match[2])) {
        res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${fileSize}` });
        res.end();
        return;
      }
      let start: number;
      let end: number;
      if (!match[1] && match[2]) {
        const suffixLen = parseInt(match[2], 10);
        if (Number.isNaN(suffixLen) || suffixLen <= 0) {
          res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${fileSize}` });
          res.end();
          return;
        }
        start = Math.max(0, fileSize - suffixLen);
        end = fileSize - 1;
      } else {
        start = parseInt(match[1], 10);
        // Cap open-ended range responses to 2 MB so Cloud Run / AI Studio reverse proxies
        // never buffer-timeout or truncate mid-stream; browsers seamlessly request the next range.
        const openEnd = Math.min(start + 2 * 1024 * 1024 - 1, fileSize - 1);
        end = match[2] ? Math.min(parseInt(match[2], 10), fileSize - 1) : openEnd;
      }
      if (Number.isNaN(start) || Number.isNaN(end) || start < 0 || start >= fileSize || start > end) {
        res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${fileSize}` });
        res.end();
        return;
      }
      res.writeHead(206, {
        ...baseHeaders,
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Content-Length': end - start + 1,
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      const stream = fs.createReadStream(mp4Path, { start, end });
      req.on('close', () => stream.destroy());
      stream.on('error', () => {
        if (!res.headersSent) res.status(500).end();
        else res.end();
      });
      stream.pipe(res);
      return;
    }

    res.writeHead(200, {
      ...baseHeaders,
      'Content-Length': fileSize,
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    const stream = fs.createReadStream(mp4Path);
    req.on('close', () => stream.destroy());
    stream.on('error', () => {
      if (!res.headersSent) res.status(500).end();
      else res.end();
    });
    stream.pipe(res);
  });

  app.get(`/downloads/${cfg.posterName}`, (req, res) => {
    const candidates = [
      path.resolve(__dirname, 'public', 'downloads', cfg.posterName),
      path.resolve(__dirname, 'dist', 'downloads', cfg.posterName),
    ];
    const jpgPath = candidates.find((p) => fs.existsSync(p));
    if (!jpgPath) {
      res.status(404).type('text/plain').send('Reel cover is still rendering.');
      return;
    }
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    if (req.query.download === '1') {
      res.setHeader('Content-Disposition', `attachment; filename="${cfg.posterDownloadFilename}"`);
    }
    res.sendFile(jpgPath);
  });

  app.get(`/${cfg.slug}`, (_req, res) => {
    const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${esc(cfg.pageTitle)}</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; background: #091321; color: #f6f0e4; font-family: Georgia, "Times New Roman", serif; padding: 28px 18px 56px; }
    .wrap { width: 100%; max-width: 900px; margin: 0 auto; display: grid; grid-template-columns: 1fr; gap: 26px; align-items: start; }
    @media (min-width: 780px) { .wrap { grid-template-columns: 380px 1fr; } }
    .player { width: 100%; max-width: 380px; margin: 0 auto; aspect-ratio: 9 / 16; background: #000; border-radius: 16px; overflow: hidden; border: 1px solid rgba(230, 198, 126, 0.42); box-shadow: 0 26px 70px rgba(0, 0, 0, 0.72); }
    video { width: 100%; height: 100%; display: block; background: #000; }
    .side { display: flex; flex-direction: column; gap: 16px; }
    .eyebrow { font-size: 11.5px; letter-spacing: 0.22em; text-transform: uppercase; color: #e6c67e; }
    h1 { margin: 0; font-size: 28px; line-height: 1.2; color: #fbf7ef; }
    .sub { margin: 0; font-size: 14.5px; color: #cfd7e3; line-height: 1.55; }
    .btn-row { display: flex; flex-wrap: wrap; gap: 10px; }
    .btn { display: inline-flex; align-items: center; justify-content: center; padding: 12px 18px; border-radius: 9px; font-family: inherit; font-size: 14px; font-weight: 700; text-decoration: none; cursor: pointer; border: none; }
    .btn-primary { background: #f4efe6; color: #091321; }
    .btn-gold { background: #e6c67e; color: #091321; }
    .btn-secondary { background: #12233b; color: #f4efe6; border: 1px solid rgba(230, 198, 126, 0.35); }
    .card { background: #0f1d31; border: 1px solid rgba(230, 198, 126, 0.22); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 10px; }
    .label { font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #e6c67e; }
    pre { margin: 0; white-space: pre-wrap; font-family: Georgia, serif; font-size: 12.8px; line-height: 1.55; color: #e3dcd0; max-height: 300px; overflow-y: auto; background: #091321; padding: 12px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.08); }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="player">
      <video controls playsinline preload="metadata" poster="/downloads/${cfg.posterName}?v=${v}">
        <source src="/downloads/${cfg.mp4Name}?v=${v}" type="video/mp4" />
      </video>
    </div>
    <div class="side">
      <a href="/" style="display:inline-flex;align-items:center;text-decoration:none;width:fit-content;" title="Return to Soul Sanctum">
        <img src="/images/soul-sanctum-masthead-gold.png?v=8" alt="Soul Sanctum" style="height:28px;width:auto;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.8));" />
      </a>
      <div class="eyebrow">${esc(cfg.eyebrow)}</div>
      <h1>${esc(cfg.heading)}</h1>
      <p class="sub">${cfg.summaryHtml}</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/downloads/${cfg.mp4Name}?download=1&amp;v=${v}" download="${cfg.downloadFilename}" data-stream-url="/downloads/${cfg.mp4Name}?stream=1&amp;v=${v}" data-filename="${cfg.downloadFilename}" onclick="return downloadReel(event, this)">${esc(cfg.mp4Label)}</a>
        <a class="btn btn-gold" href="/downloads/${cfg.posterName}?download=1&amp;v=${v}" download="${cfg.posterDownloadFilename}">Download Cover Image</a>
        ${cfg.backHref ? `<a class="btn btn-secondary" href="${esc(cfg.backHref)}">${esc(cfg.backLabel || 'Browse Series')}</a>` : ''}
      </div>
      <div class="card">
        <div class="label">Ready-to-Post Reel Caption &amp; Hashtags</div>
        <pre id="reelCap">${esc(cfg.caption)}</pre>
        <div class="btn-row">
          <button class="btn btn-secondary" type="button" onclick="copyCap(this)">Copy Caption &amp; Hashtags</button>
        </div>
      </div>
    </div>
  </div>
  <script>
    function copyCap(btn) {
      navigator.clipboard.writeText(document.getElementById('reelCap').innerText).then(() => {
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = 'Copy Caption & Hashtags'; }, 2200);
      });
    }
    async function downloadReel(event, link) {
      if (event && (event.metaKey || event.ctrlKey || event.shiftKey)) return true;
      if (link.dataset.downloading === '1') {
        if (event) event.preventDefault();
        return false;
      }
      if (event) event.preventDefault();
      const origText = link.textContent;
      const streamUrl = link.dataset.streamUrl || link.href;
      const filename = link.dataset.filename || link.getAttribute('download') || 'soul-sanctum-reel.mp4';
      link.dataset.downloading = '1';
      link.textContent = 'Preparing download…';
      try {
        const chunkSize = 2 * 1024 * 1024;
        const firstRes = await fetch(streamUrl, { cache: 'no-store', headers: { Range: 'bytes=0-' + (chunkSize - 1) } });
        if (!firstRes.ok) throw new Error('HTTP ' + firstRes.status);
        const contentRange = firstRes.headers.get('Content-Range');
        const chunks = [await firstRes.arrayBuffer()];
        if (firstRes.status === 206 && contentRange) {
          const match = /bytes\\s+(\\d+)-(\\d+)\\/(\\d+)/i.exec(contentRange);
          if (match) {
            let nextStart = parseInt(match[2], 10) + 1;
            const total = parseInt(match[3], 10);
            while (nextStart < total) {
              const pct = Math.min(99, Math.round((nextStart / total) * 100));
              link.textContent = 'Downloading… ' + pct + '%';
              const end = Math.min(nextStart + chunkSize - 1, total - 1);
              const res = await fetch(streamUrl, { cache: 'no-store', headers: { Range: 'bytes=' + nextStart + '-' + end } });
              if (!res.ok) throw new Error('Chunk HTTP ' + res.status);
              chunks.push(await res.arrayBuffer());
              nextStart = end + 1;
            }
          }
        }
        link.textContent = 'Saving file…';
        const blob = new Blob(chunks, { type: 'video/mp4' });
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
        link.textContent = 'Downloaded!';
        setTimeout(() => { link.textContent = origText; link.dataset.downloading = '0'; }, 2600);
      } catch (err) {
        link.dataset.downloading = '0';
        link.textContent = origText;
        window.location.href = link.href;
      }
      return false;
    }
  </script>
</body>
</html>`);
  });
}

registerStandaloneReelRoutes({
  slug: 'camino-santiago-reel',
  mp4Name: 'camino-santiago-reel.mp4',
  posterName: 'camino-santiago-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Camino-de-Santiago-2026-Record-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Camino-de-Santiago-2026-Cover.jpg',
  pageTitle: 'Camino de Santiago 2026 All-Time Record — Soul Sanctum News Infographic Reel',
  eyebrow: 'Soul Sanctum Short News Infographic • Vertical 9:16 HD (1080×1920)',
  heading: 'Camino de Santiago Breaks Record: 570,730 Pilgrims in 2026',
  summaryHtml: 'Photo-integrated large-typography infographic news reel covering the <strong>570,730</strong> all-time Camino de Santiago pilgrim record (+8%+ YoY), historical context on <strong>what the Camino de Santiago is</strong> and why it stands alongside Jerusalem and Rome as one of Christendom’s three great pilgrimages, international vs. Spanish breakdown (<strong>351,779</strong> vs. <strong>218,951</strong>), top nations (U.S., Italy, Germany, rising South Korea &amp; Taiwan), peak month September (<strong>9,122</strong>), top routes, and the upcoming <strong>2027 Compostelan Holy Year</strong> &amp; plenary indulgence.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 01s • 15.4 MB)',
  ver: 3,
  caption: `Camino de Santiago Breaks All-Time Record in 2026: 570,730 Pilgrims!

Between Jan. 1 and Nov. 29, 2026, a record 570,730 pilgrims reached the tomb of St. James in Compostela — up more than 8% over last year, according to the Pilgrim’s Office.

By the Numbers:
• 351,779 foreign pilgrims (62%) vs. 218,951 Spanish pilgrims (38%)
• Top foreign nations: United States (51,760), Italy (44,275), Germany (24,431) — with rising growth from South Korea & Taiwan
• Peak month: September (9,122)
• Most popular routes: #1 Camino Francés (French Way), #2 Camino Portugués, #3 Portugués Coastal

Looking Ahead — 2027 Compostelan Holy Year:
Opening Dec. 31, 2026 with the Holy Door of Santiago Cathedral (celebrated whenever St. James’s feast on July 25 falls on a Sunday). Pilgrims visiting the Apostle’s tomb may obtain a plenary indulgence with Confession, Holy Communion, and prayer for the Holy Father’s intentions.

Source: EWTN News / Pilgrim’s Office of Santiago (Dec. 2, 2026)

#CaminoDeSantiago #WayOfStJames #Compostela #HolyYear2027 #CatholicNews #Pilgrimage #SoulSanctum`,
});

registerStandaloneReelRoutes({
  slug: 'australia-mass-reel',
  mp4Name: 'australia-mass-reel.mp4',
  posterName: 'australia-mass-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Australia-Mass-Attendance-2026-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Australia-Mass-Attendance-2026-Cover.jpg',
  pageTitle: 'Australia Mass Attendance Surges Almost One-Third — Soul Sanctum Infographic Reel',
  eyebrow: 'Soul Sanctum Data Infographic Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'Mass Attendance in Australia Up Almost One-Third Since 2021',
  summaryHtml: 'Photo-integrated animated motion-infographic reel featuring Australian cathedrals, Archbishop Timothy Costelloe, and parish communities alongside the 2026 National Count of Attendance: <strong>554,400</strong> average weekend worshippers (+137,000+ since 2021), growth across Melbourne (+29%), Sydney (+32%), Brisbane (+42%), Sale (+59%), and soaring Eastern Catholic communities (Maronite +70%+, Syro-Malabar +139%), plus gender, age-under-50 growth, and 2028 census context.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 07s • 20.4 MB)',
  ver: 3,
  caption: `Mass Attendance in Australia Surges Almost One-Third Since 2021!

According to the Australian Catholic Bishops Conference’s 2026 National Count of Attendance (released Dec. 2, 2026), almost 554,400 people attended Mass on an average weekend — up over 137,000 from 417,349 in 2021 (+32.8%).

Key Highlights:
• Major Archdioceses: Melbourne (+29%), Sydney (+32%), Brisbane (+42%)
• Fastest-Growing Dioceses: Maitland-Newcastle (+35%), Wollongong (+46%), Parramatta (+54%), Sale (+59%)
• Eastern Catholic Boom: Maronite Diocese of St. Maroun (+70%+), Syro-Malabar Eparchy of St. Thomas the Apostle (+139%)
• Demographics: Women 56%, Men 44% — and every age group under 50 grew since 2021

Source: EWTN News / Australian Catholic Bishops Conference (Dec. 2, 2026)

#CatholicAustralia #SundayMass #Eucharist #CatholicNews #ACBC #SoulSanctum`,
});

registerStandaloneReelRoutes({
  slug: 'medjugorje-reel',
  mp4Name: 'medjugorje-reel.mp4',
  posterName: 'medjugorje-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Our-Lady-of-Medjugorje-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Our-Lady-of-Medjugorje-Cover.jpg',
  pageTitle: 'Our Lady of Medjugorje — Queen of Peace, Ten Secrets & Vatican Nihil Obstat',
  eyebrow: 'Soul Sanctum Documentary Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'Our Lady of Medjugorje: The Queen of Peace & the Vatican Nihil Obstat',
  summaryHtml: 'Realistic documentary reel in the style of Our Lady of Fatima—beginning on June 24, 1981 on Podbrdo, unfolding Mary’s core messages (the Five Stones of prayer, fasting, Scripture, Confession, and the Eucharist), the <strong>Ten Secrets</strong> to be revealed three days before each unfolds, her prophetic warnings and promise that <em>“What I began in Fatima, I will complete in Medjugorje”</em>, the 40+ million pilgrims and dramatic conversions at the Confessional of the World, and the Vatican’s historic Sept. 19, 2024 <strong>Nihil Obstat</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 26s • 20.3 MB)',
  ver: 1,
  caption: `Our Lady of Medjugorje: The Queen of Peace, the Ten Secrets & the Vatican Nihil Obstat

On June 24, 1981, six young villagers on Apparition Hill (Podbrdo) beheld Our Lady as Gospa — the Queen of Peace.

In this documentary reel:
• Mary’s Messages & the Five Stones: daily Rosary with the heart, Wednesday & Friday bread-and-water fasting, daily Scripture, monthly Confession, and the Holy Eucharist
• The Ten Secrets: entrusted to Fr. Petar Ljubičić ten days prior and revealed publicly three days before each event occurs (with the Third Secret leaving a permanent visible sign on Apparition Hill)
• Prophetic Messages: Our Lady’s warnings for our age and her words, “What I began in Fatima, I will complete in Medjugorje. My Heart will triumph.”
• Conversions & Fruits: 40+ million pilgrims drawn to the Confessional of the World, dramatic returns to the Sacraments, healed families, and hundreds of vocations
• Vatican Nihil Obstat (Sept. 19, 2024): The Dicastery for the Doctrine of the Faith’s Note “The Queen of Peace,” approved by Pope Francis, granting the highest positive discernment under new Vatican norms and authorizing public devotion.

Queen of Peace, pray for us!

#OurLadyOfMedjugorje #QueenOfPeace #Medjugorje #NihilObstat #Fatima #CatholicChurch #SoulSanctum`,
});

registerStandaloneReelRoutes({
  slug: 'medjugorje-latest-message-dec-25-2026-reel',
  mp4Name: 'medjugorje-latest-message-dec-25-2026-reel.mp4',
  posterName: 'medjugorje-latest-message-dec-25-2026-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Medjugorje-Latest-Message-Dec-25-2026-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Medjugorje-Latest-Message-Dec-25-2026-Cover.jpg',
  pageTitle: 'Our Lady of Medjugorje — Latest Message (December 25, 2026)',
  eyebrow: 'Soul Sanctum Marian Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'Our Lady of Medjugorje: Latest Message (December 25, 2026)',
  summaryHtml: 'Contemplative vertical reel opening with a brief introduction to the <strong>Medjugorje apparitions</strong> (June 24, 1981 on Apparition Hill and the Vatican’s September 2024 <em>Nihil Obstat</em>), followed by the official <strong>December 25, 2026 monthly message</strong> (with ecclesiastical approval) narrated in Jenny’s voice over Gabriel Fauré’s <em>Cantique de Jean Racine</em>, closing with Our Lady of Medjugorje’s statue and the prayer “Our Lady of Medjugorje, pray for us.”',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 17s • 10.7 MB)',
  ver: 2,
  caption: `Our Lady of Medjugorje — Latest Monthly Message (December 25, 2026)

Since June 24, 1981, millions of pilgrims have gathered at Apparition Hill and St. James Parish in Medjugorje in answer to Mary’s call to prayer, conversion, and peace—recognized by the Vatican’s September 2024 Nihil Obstat for its abundant spiritual fruits.

Official Monthly Message (December 25, 2026 • With Ecclesiastical Approval):
“Dear children! Today I am carrying to you my Son Jesus, your King, to bless you and to give you His peace. Receive Him, little children, and be carriers of peace in this peaceless world so that love and hope may begin to reign among people, because life is short and eternal life awaits you. That is why, pray and offer your prayers and sacrifices for peace. Thank you for having responded to my call.”

Our Lady of Medjugorje, pray for us.

#Medjugorje #OurLadyOfMedjugorje #QueenOfPeace #CatholicPrayer #Rosary #SoulSanctum`,
});

registerStandaloneReelRoutes({
  slug: 'doctors-of-the-church-reel',
  mp4Name: 'doctors-of-the-church-reel.mp4',
  posterName: 'doctors-of-the-church-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Doctors-of-the-Church-38-Saints-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Doctors-of-the-Church-Cover.jpg',
  pageTitle: 'The 38 Doctors of the Church — Titles, Proclaiming Popes, Contributions & Quotes',
  eyebrow: 'Soul Sanctum Documentary Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'The 38 Doctors of the Church: Titles, Popes, Contributions & Quotes',
  summaryHtml: 'Narrated vertical documentary presenting all <strong>38 Doctors of the Church</strong>—from St. Gregory the Great and St. Thomas Aquinas to St. Hildegard of Bingen, St. Thérèse of Lisieux, St. Irenaeus of Lyon, and <strong>St. John Henry Newman</strong> (proclaimed Nov. 1, 2025 by Pope Leo XIV)—featuring classical artistic renditions, specific titles, proclaiming popes, major contributions to the Catholic Church, and one quotation from each Doctor.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 11m 31s • 26.1 MB)',
  ver: 2,
  caption: `The 38 Doctors of the Church: Titles, Proclaiming Popes, Contributions & Quotations

A Doctor of the Church (from Latin docere, "to teach") is a canonized saint recognized by a Pope or Ecumenical Council for eminent holiness, orthodox doctrine, and universal teaching of lasting benefit to the entire Church.

Featured across East and West — all 38 Doctors in one documentary reel:
• Classic titles (Doctor Angelicus, Doctor Gratiae, Doctor Seraphicus, Doctor Mellifluus, Doctor of Unity, Co-Patron of Catholic Education, and more)
• Exact proclaiming Pope & year (from Boniface VIII in 1298 to Pope Francis proclaiming St. Irenaeus in 2022 and Pope Leo XIV proclaiming St. John Henry Newman on Nov. 1, 2025)
• Each Doctor's defining contribution to Catholic theology, Scripture, liturgy, and spirituality
• One memorable quotation from every single Doctor, paired with popular classical artwork

All you holy Doctors of the Church, pray for us!

#DoctorsOfTheChurch #CatholicSaints #ThomasAquinas #Augustine #JohnHenryNewman #ThereseOfLisieux #HildegardOfBingen #ChurchHistory #CatholicTheology #SoulSanctum`,
});

registerStandaloneReelRoutes({
  slug: 'padre-pio-reel',
  mp4Name: 'padre-pio-reel.mp4',
  posterName: 'padre-pio-poster.jpg',
  downloadFilename: 'Soul-Sanctum-St-Padre-Pio-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-St-Padre-Pio-Cover.jpg',
  pageTitle: 'St. Padre Pio of Pietrelcina — Fifty Years Bearing the Wounds of Christ',
  eyebrow: 'Soul Sanctum Documentary Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'St. Padre Pio of Pietrelcina: Fifty Years of the Wounds of Christ',
  summaryHtml: 'Narrated historical documentary combining authentic archival photographs and cinematic scenes—tracing St. Padre Pio’s life from Pietrelcina to San Giovanni Rotondo, receiving the <strong>stigmata on Sept. 20, 1918</strong> and bearing Christ’s five wounds for <strong>fifty years</strong>, his nightly battles against <strong>spiritual enemies</strong>, his devotion to the <strong>Holy Rosary as “the weapon for our times,”</strong> 10–14 hours daily in the confessional, his hospital <em>Casa Sollievo della Sofferenza</em>, and his worldwide spiritual influence through Prayer Groups and St. John Paul II.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 4m 16s • 18.4 MB)',
  ver: 3,
  caption: `St. Padre Pio of Pietrelcina (1887–1968): Fifty Years Bearing the Wounds of Christ

On September 20, 1918, while kneeling before the choir crucifix after Mass in San Giovanni Rotondo, the humble Capuchin friar Padre Pio received the visible stigmata—bearing the bleeding wounds of Christ on his hands, feet, and side for fifty years until they vanished without a scar shortly before his death on September 23, 1968.

Highlights of his extraordinary witness:
• Fifty Years of the Stigmata — Examined by independent physicians Drs. Luigi Romanelli & Giorgio Festa; open, bleeding, yet free of infection for half a century
• Visited by Spiritual Enemies — Endured violent nightly demonic assaults documented in his letters to Fr. Agostino and witnessed by brother friars, standing firm in humility, prayer, and the Cross
• The Holy Rosary — Prayed dozens of Rosaries daily, declaring: “Love the Madonna and pray the Rosary, for her Rosary is the weapon against the evils of the world today.”
• A Holy Man of Mercy — Spent 10–14 hours a day in the confessional reading hearts, and founded Casa Sollievo della Sofferenza (“Home for the Relief of Suffering”) in 1956
• Global Spiritual Influence — Founded worldwide Prayer Groups, heard the confession of young Fr. Karol Wojtyła in 1947, and was canonized by Pope John Paul II on June 16, 2002

“Pray, hope, and don’t worry. Worry is useless. God is merciful and will hear your prayer.” — St. Padre Pio

#PadrePio #StPadrePio #Stigmata #HolyRosary #SanGiovanniRotondo #CatholicSaints #PrayHopeAndDontWorry #SoulSanctum`,
});

registerStandaloneReelRoutes({
  slug: 'incorruptibles-reel',
  mp4Name: 'incorruptibles-reel.mp4',
  posterName: 'incorruptibles-poster.jpg',
  downloadFilename: 'Soul-Sanctum-The-Incorruptibles-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-The-Incorruptibles-Cover.jpg',
  pageTitle: 'The Incorruptibles — Saints Whose Bodies Resisted Decay',
  eyebrow: 'Soul Sanctum Documentary Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'The Incorruptibles: Saints Who Resisted Decay',
  summaryHtml: 'Narrated vertical documentary exploring the Catholic tradition of <strong>incorruptibility</strong>—saints and blesseds whose bodies resisted ordinary decomposition without artificial embalming. Featuring authentic shrine photography and historical portraits of <strong>St. Cecilia</strong> (exhumed 1599, carved by Stefano Maderno), <strong>St. Bernadette Soubirous</strong> (Nevers), <strong>St. John Vianney</strong> (Ars-sur-Formans), <strong>St. Padre Pio</strong> (San Giovanni Rotondo), and <strong>St. Catherine Labouré</strong> (Rue du Bac, Paris), alongside the Church’s careful distinction between medical preservation, wax or silicone masks, and the theological hope of the Resurrection.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 4m 52s • 19.1 MB)',
  ver: 1,
  caption: `The Incorruptibles: Saints Who Resisted Decay

In Christian tradition—especially Catholicism—incorruptibility describes the remarkable preservation of the bodies of saints or blesseds that resist normal decomposition after death without artificial embalming.

Featured in this documentary reel:
• St. Cecilia (d. c. 230) — First recorded incorrupt saint; exhumed in 1599 beneath Santa Cecilia in Trastevere, where Stefano Maderno sculpted her exact posture in marble
• St. Bernadette Soubirous (1844–1879) — Exhumed in 1909, 1919, and 1925 and found remarkably preserved without embalming; rests in Nevers with thin wax coverings over darkened skin
• St. John Vianney (1786–1859) — The Curé of Ars, exhumed intact 45 years after death in 1904; venerated with a delicate wax mask in Ars-sur-Formans
• St. Padre Pio (1887–1968) — Exhumed March 2, 2008; noted for the preservation of his hands and beard alongside crypt moisture wear, displayed with a lifelike silicone mask in San Giovanni Rotondo
• St. Catherine Labouré (1806–1876) — Exhumed over 50 years after death in 1933; rests on the Rue du Bac in Paris, joined in memory by St. Rita of Cascia and St. Francis Xavier
• Faith & Science — Sworn medical examinations, transparent distinction of wax/silicone masks, and the Church’s teaching that incorruption is never required for sainthood

“What is sown is perishable; what is raised is imperishable.” — 1 Corinthians 15:42

#TheIncorruptibles #IncorruptSaints #StCecilia #StBernadette #StJohnVianney #PadrePio #StCatherineLaboure #CatholicTradition #CatholicSaints #SoulSanctum`,
});

registerStandaloneReelRoutes({
  slug: 'stigmatists-reel',
  mp4Name: 'stigmatists-reel.mp4',
  posterName: 'stigmatists-poster.jpg',
  downloadFilename: 'Soul-Sanctum-The-Stigmatists-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-The-Stigmatists-Cover.jpg',
  pageTitle: 'The Stigmatists — Saints Who Bore the Wounds of Christ',
  eyebrow: 'Soul Sanctum Documentary Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'The Stigmatists: Saints Who Bore the Wounds of Christ',
  summaryHtml: 'Narrated vertical documentary exploring the Catholic mystical tradition of the <strong>stigmata</strong>—saints who bore the visible or invisible wounds of the crucified Christ. Featuring classical museum masterpieces and authentic historical photographs of <strong>St. Francis of Assisi</strong> (Mount La Verna, 1224), <strong>St. Catherine of Siena</strong> (invisible stigmata, Pisa 1375), <strong>St. Rita of Cascia</strong> (thorn wound on her forehead), <strong>St. Gemma Galgani</strong> (weekly stigmata, Lucca 1899), <strong>St. Padre Pio</strong> (fifty years, 1918–1968), <strong>St. Veronica Giuliani</strong>, <strong>St. Faustina Kowalska</strong>, and <strong>Bl. Anne Catherine Emmerich</strong>, alongside the Church’s careful medical and theological discernment.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 4m 43s • 16.9 MB)',
  ver: 1,
  caption: `The Stigmatists: Saints Who Bore the Wounds of Christ

“I bear on my body the marks of Jesus.” — Galatians 6:17

Across eight centuries of Catholic history, a solemn company of saints have borne upon their own bodies the visible or invisible wounds of the crucified Lord—known as the stigmata.

Featured in this documentary reel:
• St. Francis of Assisi (1181–1226) — First recorded stigmatist in Christian history, receiving the five wounds atop Mount La Verna in September 1224 after a vision of a six-winged Seraph
• St. Catherine of Siena (1347–1380) — Doctor of the Church who received invisible stigmata in Pisa in 1375, humbly praying the marks remain hidden from human praise
• St. Rita of Cascia (1381–1457) — Pierced on the forehead by a thorn from Christ’s crown around 1442, bearing that painful open wound for fifteen years
• St. Gemma Galgani (1878–1903) — The Flower of Passion in Lucca, receiving weekly bleeding stigmata every Thursday evening through Friday afternoon starting in 1899
• St. Padre Pio of Pietrelcina (1887–1968) — First canonized priest to bear visible stigmata, examined by independent physicians and bleeding freely for fifty years (1918–1968)
• Across Centuries — St. Veronica Giuliani, St. Faustina Kowalska (invisible stigmata), and Bl. Anne Catherine Emmerich
• Church Discernment — Strict medical and psychological examination, and the truth that holiness is measured solely by heroic humility and love of God

“I have been crucified with Christ; it is no longer I who live, but Christ who lives in me.” — Galatians 2:20

#TheStigmatists #Stigmata #StFrancisOfAssisi #StCatherineOfSiena #StRitaOfCascia #StGemmaGalgani #PadrePio #StFaustina #CatholicMystics #CatholicSaints #SoulSanctum`,
});

registerStandaloneReelRoutes({
  slug: 'confraternities-reel',
  mp4Name: 'confraternities-reel.mp4',
  posterName: 'confraternities-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Catholic-Confraternities-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Catholic-Confraternities-Cover.jpg',
  pageTitle: 'Catholic Confraternities — Treasures of Grace & Spiritual Brotherhood',
  eyebrow: 'Soul Sanctum Documentary Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'Catholic Confraternities: Spiritual Benefits & Sacred Fellowships',
  summaryHtml: 'Narrated vertical documentary exploring the Church’s centuries-old treasury of <strong>Catholic Confraternities</strong> and their spiritual benefits—shared Masses, papal indulgences, and union with historic religious orders. Featuring classical sacred art for the <strong>Confraternity of the Holy Rosary</strong>, the <strong>Confraternity of the Brown Scapular</strong>, the <strong>Confraternity of the Miraculous Medal</strong>, the <strong>Archconfraternity of the Three Hail Marys</strong>, the <strong>Archconfraternity of the Holy Face</strong>, and the <strong>Confraternity of the Holy Name</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 5m 03s • 18.7 MB)',
  ver: 2,
  caption: `Catholic Confraternities: Treasures of Grace & Spiritual Brotherhood

“Where two or three are gathered in my name, there am I in the midst of them.” — Matthew 18:20

Enrollment in a Catholic confraternity is free, does not bind under pain of sin, and unites your daily prayers with the Masses, indulgences, and merits of religious orders and millions of faithful around the world.

Six historic confraternities featured in this documentary reel:
• Confraternity of the Most Holy Rosary (Dominican, 1475) — Pray 15 mysteries weekly; share in all prayers, Masses, and merits of the Dominican Order worldwide plus plenary indulgences
• Confraternity of the Brown Scapular (Carmelite, 1251) — Investiture and faithful wearing of Our Lady of Mount Carmel’s habit; spiritual affiliation with the Carmelite family, maternal protection in life and death, and the Sabbatine Privilege
• Association / Confraternity of the Miraculous Medal (Vincentian, 1830) — Wear the blessed medal with trust and pray “O Mary, conceived without sin...”; continual share in Vincentian Masses, novenas, and abundant graces promised by Our Lady
• Archconfraternity of the Three Hail Marys (Pope Benedict XV, 1921) — Pray Three Hail Marys morning and evening honoring the Father’s Power, Son’s Wisdom, and Holy Spirit’s Mercy; praised by saints for purity and final perseverance
• Archconfraternity of the Holy Face (Tours, Pope Leo XIII, 1885) — Pray the Golden Arrow and acts of reparation for blasphemy and profaned Sundays; spiritual kinship with St. Thérèse of the Child Jesus and the Holy Face
• Confraternity of the Most Holy Name of Jesus (Lyons 1274 / Pope Pius IV 1564) — Dominican fellowship devoted to revering the Name of Jesus, renouncing profane speech, and strengthening parish and family faith

“Bear one another’s burdens, and so fulfill the law of Christ.” — Galatians 6:2

#CatholicConfraternities #HolyRosary #BrownScapular #MiraculousMedal #ThreeHailMarys #HolyFaceOfJesus #HolyNameSociety #CatholicDevotions #CatholicTradition #SoulSanctum`,
});

registerStandaloneReelRoutes({
  slug: 'divine-mercy-chaplet-reel',
  mp4Name: 'divine-mercy-chaplet-reel.mp4',
  posterName: 'divine-mercy-chaplet-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Chaplet-of-Divine-Mercy-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Chaplet-of-Divine-Mercy-Cover.jpg',
  pageTitle: 'The Chaplet of the Divine Mercy — Vision, Prayer & 14 Promises of Jesus',
  eyebrow: 'Soul Sanctum Documentary Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'The Chaplet of the Divine Mercy: Origin, How to Pray & 14 Promises',
  summaryHtml: 'Narrated vertical documentary recounting <strong>St. Faustina Kowalska’s</strong> 1935 vision in Vilnius of the chastising angel stayed by prayer (<em>Diary</em>, 474–476), the step-by-step instructions Our Lord gave for praying the <strong>Chaplet of the Divine Mercy</strong> on ordinary Rosary beads, the <strong>3:00 PM Hour of Great Mercy</strong>, and all <strong>14 Promises of Jesus</strong> recorded in <em>Divine Mercy in My Soul</em>. Featuring authentic sacred art including Eugeniusz Kazimirowski’s original 1934 Vilnius painting, Adolf Hyła’s Łagiewniki image, Rembrandt’s <em>Return of the Prodigal Son</em>, and Diego Velázquez’s <em>Christ Crucified</em>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 4m 39s • 14.9 MB)',
  ver: 1,
  caption: `The Chaplet of the Divine Mercy: Origin, How to Pray & 14 Promises of Jesus

“Through this chaplet you will obtain everything, if what you ask for is compatible with My will.” — Jesus to St. Faustina Kowalska (Diary, 1731)

In September 1935 in Vilnius, St. Faustina beheld an angel sent by God to chastise a city. Seeing the Holy Trinity and hearing interior words of pleading mercy, she prayed—and the angel became powerless to strike (Diary, 474–476). The very next day, Jesus taught her how to pray the Chaplet on ordinary Rosary beads:

How to Pray the Chaplet (Diary, 476):
• Opening: One Our Father, one Hail Mary, and the Apostles’ Creed
• On the Our Father beads: “Eternal Father, I offer You the Body and Blood, Soul and Divinity of Your dearly beloved Son, Our Lord Jesus Christ, in atonement for our sins and those of the whole world.”
• On the ten Hail Mary beads: “For the sake of His sorrowful Passion, have mercy on us and on the whole world.”
• Closing (3 times): “Holy God, Holy Mighty One, Holy Immortal One, have mercy on us and on the whole world.”

All 14 Promises of Jesus in St. Faustina’s Diary:
1. Veneration of the Divine Mercy Image — The soul will not perish; victory over enemies here on earth and at death (Diary, 48)
2. Rays of Blood & Water — Shield souls from wrath; complete remission on the Feast of Mercy (Diary, 299–300)
3. Feast of Mercy (First Sunday after Easter) — Confession and Holy Communion obtain complete forgiveness of sins and punishment (Diary, 699)
4. Mercy at the Hour of Death — Whoever recites the Chaplet receives great mercy at death (Diary, 687)
5. Last Hope of Sinners — Even the most hardened sinner who recites it once receives grace from infinite mercy (Diary, 687)
6. Embraced in Life and Death — Souls who pray it are embraced by mercy throughout life and at death (Diary, 754)
7. Merciful Savior, Not Judge — For souls who spread the honor of His mercy (Diary, 1075)
8. Prayer for Conversion of Sinners — Always heard and answered (Diary, 1397)
9. Mercy Greater Than All Sin — Greater than your sins and those of the entire world (Diary, 1485)
10. Wondrous Power for Priests — Anointed words that touch hearts when proclaiming mercy (Diary, 1521)
11. Obtain Everything Compatible with God’s Will — Granted through this Chaplet (Diary, 1731)
12. Peace for Hardened Sinners — Souls filled with peace and a happy hour of death (Diary, 1541)
13. Prayed Beside the Dying — Jesus stands between the Father and the dying soul as Merciful Savior, not just Judge (Diary, 1541)
14. The 3:00 PM Hour of Great Mercy — Immerse yourself in His Passion; nothing is refused when asked in virtue of His Passion (Diary, 1320)

Jesus, I trust in You.

#DivineMercy #DivineMercyChaplet #StFaustina #JesusITrustInYou #HourOfMercy #DivineMercySunday #CatholicPrayer #CatholicTradition #SoulSanctum`,
});

registerStandaloneReelRoutes({
  slug: 'eucharist-history-reel',
  mp4Name: 'eucharist-history-reel.mp4',
  posterName: 'eucharist-history-poster.jpg',
  downloadFilename: 'Soul-Sanctum-The-Holy-Eucharist-History-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-The-Holy-Eucharist-Cover.jpg',
  pageTitle: 'The Holy Eucharist — Source & Summit of Christian Life',
  eyebrow: 'Soul Sanctum Documentary Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'The Holy Eucharist: Source & Summit, John 6, Transubstantiation & History',
  summaryHtml: 'Narrated vertical documentary tracing the complete biblical and historical story of the <strong>Holy Eucharist</strong>—proclaimed by Vatican II (<em>Lumen Gentium</em> 11) as the <strong>source and summit of the Christian life</strong>. Journey from the <strong>Old Testament foreshadowings</strong> (Tree of Life, Abel’s Blood, Melchizedek, the Passover Lamb, Manna, Bread of the Presence, Isaiah’s Altar Coal, Bethlehem, and the <em>Todah</em> meal), through <strong>John 6 (the Bread of Life Discourse)</strong> and <strong>Christ’s Institution at the Last Supper</strong>, to Emmaus, the <em>Didache</em> (79 AD), the Church Fathers, <strong>Transubstantiation</strong> (Fourth Lateran Council 1215), the <strong>Miracle of Lanciano</strong>, Corpus Christi, the Council of Trent, St. Pius X, Vatican II, and modern Eucharistic Renewal. Illustrated with classical museum masterpieces by Rubens, Dieric Bouts, Murillo, Leonardo da Vinci, Caravaggio, and Raphael.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 8m 18s • 22.9 MB)',
  ver: 4,
  caption: `The Holy Eucharist: Source & Summit of the Christian Life

“I am the living bread that came down from heaven; whoever eats this bread will live forever.” — John 6:51

From the wound of Eden to the Wedding Feast of the Lamb, the Holy Eucharist stands at the very heart of God’s plan to reunite humanity with Himself:

• Old Testament Foreshadowings — The Tree of Life (Gen 2:9), Abel’s Blood (Gen 4:10; Heb 12:24), Melchizedek’s bread and wine (Gen 14:18), the First Passover Lamb (Ex 12), Manna from Heaven (Ex 16), Covenant Blood (Ex 24), the Bread of the Presence (Ex 25), Elisha’s loaves, Psalm 23, Isaiah’s glowing altar coal (Is 6), Bethlehem (“House of Bread”), Ezekiel’s scroll, and the Levitical Todah (“thanksgiving”) sacrifice
• John 6 — The Bread of Life Discourse — After taking, blessing, breaking, and giving loaves to 5,000, Jesus teaches literally: “Unless you eat the flesh of the Son of Man and drink his blood, you have no life in you” (Jn 6:53–54). When crowds recoil and walk away, He does not retreat into metaphor.
• Institution at the Last Supper — On Holy Thursday during Passover, Jesus transforms bread and wine into His Body and Blood of the New Covenant, commanding: “Do this in remembrance of Me” (Mt 26:26–28; Lk 22:19).
• Apostolic & Patristic Witness — Recognized in the breaking of bread at Emmaus (Lk 24), celebrated house-to-house (Acts 2:46) and by St. Paul (1 Cor 11), preserved in the Didache (79 AD) and confessed unanimously by St. Ignatius of Antioch (107 AD), St. Justin Martyr (150 AD), and St. Athanasius (315 AD).
• Transubstantiation & Lanciano — Formalized at the Fourth Lateran Council (1215): the outward appearances (accidents) of bread and wine remain, while their entire inner reality (substance) is truly, really, and substantially changed into the Body, Blood, Soul, and Divinity of Christ—confirmed visibly in the Miracle of Lanciano (c. 700 AD).
• Across the Ages to Today — Feast of Corpus Christi (1264, St. Thomas Aquinas), Council of Trent (1545–1563), Roman Catechism (1566), St. Peter Julian Eymard, St. Pius X (daily Communion, 1905), Vatican II’s Lumen Gentium 11 (“source and summit of the Christian life”), and today’s Eucharistic Revival.

“I am with you always, until the end of the age.” — Matthew 28:20

#TheEucharist #HolyEucharist #RealPresence #Transubstantiation #BreadOfLife #John6 #SourceAndSummit #LastSupper #CorpusChristi #CatholicChurch #CatholicHistory #SoulSanctum`,
});

registerStandaloneReelRoutes({
  slug: 'st-charbel-reel',
  mp4Name: 'st-charbel-reel.mp4',
  posterName: 'st-charbel-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Saint-Charbel-Documentary-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Saint-Charbel-Cover.jpg',
  pageTitle: 'Saint Charbel Makhlouf — Life, Virtues, Downcast Gaze & 30,000 Miracles',
  eyebrow: 'Soul Sanctum Documentary Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'Saint Charbel Makhlouf: The Silent Hermit of Lebanon',
  summaryHtml: 'Two-minute narrated vertical documentary set to <strong>J. S. Bach’s <em>Air on the G String</em></strong> (orchestral strings), exploring the extraordinary life and heavenly intercession of <strong>Saint Charbel Makhlouf</strong> (1828–1898), Maronite monk and hermit of Annaya, Lebanon. Discover <strong>why he always kept his eyes lowered</strong> in heroic custody of the eyes, the story behind his <strong>miraculous 1950 photograph</strong>, his 23 years of silent fasting, manual labor, and Eucharistic adoration—including the famous <strong>lamp filled with water that burned like oil</strong>—the <strong>45 nights of supernatural light</strong> above his grave, <strong>67 years of incorruption and fragrant healing oil</strong>, over <strong>30,000 documented miracles</strong> (including Nouhad El Shami’s 1993 cure), and the saints who formed or revered him: <strong>St. Nimatullah Al-Hardini</strong>, <strong>St. Rafka</strong>, <strong>St. Pope Paul VI</strong>, and <strong>St. Pope John Paul II</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 06s • 8.4 MB)',
  ver: 2,
  caption: `Saint Charbel Makhlouf: The Silent Hermit of Lebanon (1828–1898)

“He looked down on earth so he could gaze forever upon heaven.”

Born Youssef Makhlouf in Bekaa Kafra—the highest mountain village of Lebanon—Saint Charbel slipped away at 23 to join the Lebanese Maronite Order at the Monastery of Saint Maron in Annaya, later spending 23 years in total silence at the Hermitage of Saints Peter and Paul.

• Why He Always Looked Down — St. Charbel practiced heroic custody of the eyes, keeping his gaze fixed on the ground—or lifted only to the altar—so nothing earthly would distract his heart from God. He never sat for a photograph in life; his famous face with downcast eyes appeared mysteriously in a 1950 pilgrim photo taken outside his tomb.
• Virtues & Spirituality — One meal a day, three hours of sleep on a stone floor, tireless manual work, and hours on his knees before the Blessed Sacrament. One night, when playful servants filled his oil lamp with water, St. Charbel struck a match in serene obedience—and the water burned steadily with a clear flame.
• Christmas Eve & Afterlife Wonders — Struck by a stroke while elevating the Sacred Host on December 16, 1898, he died on Christmas Eve. For 45 nights, a brilliant light blazed over his tomb. Exhumed four months later, his body was completely incorrupt and exuded a fragrant healing oil and blood for 67 years.
• Over 30,000 Miracles — Recorded at Annaya across faiths and continents, including Nouhad El Shami (1993), whose paralyzed carotid arteries were healed overnight with two visible surgical scars after St. Charbel appeared to her in a dream.
• Saints Who Revered Him — Formed as a novice by St. Nimatullah Al-Hardini; contemporary of St. Rafka; canonized by St. Pope Paul VI (1977), who called him an “admirable flower of sanctity”; and deeply venerated by St. Pope John Paul II, who prayed to him for Lebanon and the universal Church.

Saint Charbel, silent friend of the Eucharist, pray for us.

#SaintCharbel #StCharbel #CharbelMakhlouf #Annaya #Lebanon #Maronite #CatholicSaints #Miracles #Eucharist #CatholicDocumentary #SoulSanctum`,
});

registerStandaloneReelRoutes({
  slug: 'st-gemma-galgani-reel',
  mp4Name: 'st-gemma-galgani-reel.mp4',
  posterName: 'st-gemma-galgani-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Saint-Gemma-Galgani-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Saint-Gemma-Galgani-Cover.jpg',
  pageTitle: 'Saint Gemma Galgani — Flower of Lucca, Visits from Jesus, Spiritual Warfare & Miracles',
  eyebrow: 'Soul Sanctum Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'Saint Gemma Galgani: The Flower of Lucca & Mystic of the Passion',
  summaryHtml: 'A narrated vertical historical biography set to <strong>J.S. Bach’s <em>Cello Suite No. 1 in G Major, BWV 1007 — IV. Sarabande</em></strong> (solo cello), examining the documented life of <strong>Saint Gemma Galgani</strong> (1878–1903) of Lucca, Tuscany. Drawing on accounts from physicians, confessors, and canonized contemporaries, it traces her childhood trials and 1899 healing through <strong>St. Gabriel of Our Lady of Sorrows</strong>, her weekly <strong>stigmata and ecstasies beginning June 8, 1899</strong>, the letters carried by her visible <strong>Guardian Angel</strong> to Venerable Father Germano, the <strong>demonic assaults and scorched diary pages</strong> still preserved today, her death on <strong>Holy Saturday 1903</strong> at age 25, her miraculously enlarged heart, the Passionist monastery built in Lucca two years later, and the saints who revered her—including <strong>St. Padre Pio</strong>, <strong>St. Gabriel</strong>, and <strong>St. Maximilian Kolbe</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 29s • 13.0 MB)',
  ver: 5,
  caption: `Saint Gemma Galgani: Historical Biography (1878–1903)

“If you really want to love Jesus, first learn to suffer, for suffering teaches you to love.” — St. Gemma Galgani

On Holy Saturday, April 11, 1903, a twenty-five-year-old Italian laywoman named Gemma Galgani died in Lucca, Tuscany. Over the final four years of her life, physicians, confessors, and future canonized saints documented extraordinary events inside her bedroom: visible wounds mirroring Christ’s Passion, unexplained physical assaults, and quiet, verifiable sanctity.

• Early Sorrow & 1899 Healing — Born in 1878, Gemma lost her mother at seven and her father at nineteen, left caring for seven siblings in poverty. Dying of spinal meningitis in 1899, doctors gave her hours to live—until she prayed a novena to St. Gabriel of Our Lady of Sorrows and rose from bed completely cured.
• Visits from Jesus & the Stigmata — Refused convent admission due to fragile health, Gemma lived with the Giannini family in radical humility and obedience. On June 8, 1899, she received the stigmata; every Thursday evening until Friday afternoon, Jesus visited her in ecstasy as she bore His bleeding wounds for hardened sinners.
• Guardian Angel & Spiritual Combat — Gemma spoke daily with her Guardian Angel, who even carried and mailed letters to her spiritual director, Venerable Father Germano. Furious over the souls she won back, the devil physically struck her and scorched pages of her diary—marks still preserved today.
• Revered by Saints — St. Padre Pio wept while reading her biography and invoked her as his sister in the stigmata. St. Maximilian Kolbe admired her Marian consecration, while St. Gabriel of Our Lady of Sorrows guided her toward Passionist spirituality.
• Holy Saturday 1903 & Legacy — Offering herself as a victim soul, Gemma died on Holy Saturday, April 11, 1903, at twenty-five. Physicians found her heart miraculously enlarged; two years later, the Passionist monastery she had prophesied rose in Lucca, countless cures followed her death, and Pope Pius XII canonized her in 1940.

Saint Gemma Galgani, Flower of Lucca and daughter of the Passion, pray for us.

#SaintGemma #StGemmaGalgani #FlowerOfLucca #Passionist #Stigmata #PadrePio #GuardianAngel #SpiritualWarfare #CatholicSaints #SoulSanctum`,
});

registerStandaloneReelRoutes({
  slug: 'insight-and-inspiration-reel',
  mp4Name: 'insight-and-inspiration-reel.mp4',
  posterName: 'insight-and-inspiration-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Insight-and-Inspiration-Colossians-3-1-2.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Insight-and-Inspiration-Cover.jpg',
  pageTitle: 'Insight and Inspiration — Seek the Things That Are Above (Colossians 3:1–2)',
  eyebrow: 'Soul Sanctum Scripture Meditation Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'Insight and Inspiration: Seek the Things That Are Above',
  summaryHtml: 'Thirty-second narrated Scripture meditation reel from the <strong>Insight and Inspiration</strong> series, pairing St. Paul’s exhortation in <strong>Colossians 3:1–2 (English Standard Version)</strong> with <strong>Raphael’s <em>The Transfiguration</em> (1520)</strong> and <strong>J.S. Bach’s <em>Air on the G String</em> (BWV 1068)</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 0m 30s • 8.8 MB)',
  ver: 1,
  caption: `Insight and Inspiration — Seek the Things That Are Above

Colossians 3:1–2 (English Standard Version)

“If then you have been raised with Christ, seek the things that are above, where Christ is, seated at the right hand of God. Set your minds on things that are above, not on things that are on earth.”

Artwork: Raphael — The Transfiguration (1516–1520), Vatican Museums
Music: J.S. Bach — Air on the G String (BWV 1068)

#InsightAndInspiration #Colossians3 #SeekTheThingsAbove #ScriptureMeditation #BibleVerse #ESV #SacredArt #Raphael #SoulSanctum`,
});

app.get('/insight-and-inspiration', (_req, res) => {
  res.redirect(302, '/insight-and-inspiration-reel');
});

registerStandaloneReelRoutes({
  slug: 'psalm-23-the-lord-is-my-shepherd-reel',
  mp4Name: 'psalm-23-the-lord-is-my-shepherd-reel.mp4',
  posterName: 'psalm-23-the-lord-is-my-shepherd-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Insight-and-Inspiration-Psalm-23.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Insight-and-Inspiration-Psalm-23-Cover.jpg',
  pageTitle: 'Insight and Inspiration — The Lord Is My Shepherd (Psalm 23)',
  eyebrow: 'Soul Sanctum Scripture Meditation Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'Insight and Inspiration: The Lord Is My Shepherd',
  summaryHtml: 'Calm, unhurried narrated Scripture meditation reel from the <strong>Insight and Inspiration</strong> series, pairing <strong>Psalm 23 (New American Bible Revised Edition)</strong> with a Baroque chiaroscuro painting of <strong>Christ the Good Shepherd</strong> in the style of Caravaggio and Bouguereau and warm <strong>ambient strings and pads</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 0m 40s • 11.5 MB)',
  ver: 3,
  caption: `Insight and Inspiration — The Lord Is My Shepherd

Psalm 23 (New American Bible Revised Edition)

The LORD is my shepherd;
I shall not want.
In verdant pastures he gives me repose.
Beside restful waters he leads me;
he refreshes my soul.
He guides me in right paths
for his name’s sake.
You spread the table before me
in the sight of my foes;
you anoint my head with oil;
my cup overflows.
Only goodness and kindness follow me all the days of my life;
and I shall dwell in the house of the LORD for years to come.

Music: Warm Ambient Strings & Pads (Audio Earth)

#InsightAndInspiration #Psalm23 #TheLordIsMyShepherd #GoodShepherd #ScriptureMeditation #NABRE #SacredArt #SoulSanctum`,
});

app.get('/psalm-23-reel', (_req, res) => {
  res.redirect(302, '/psalm-23-the-lord-is-my-shepherd-reel');
});

registerStandaloneReelRoutes({
  slug: 'rejoice-always-reel',
  mp4Name: 'rejoice-always-reel.mp4',
  posterName: 'rejoice-always-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Insight-and-Inspiration-Rejoice-Always.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Insight-and-Inspiration-Rejoice-Always-Cover.jpg',
  pageTitle: 'Insight and Inspiration — Rejoice Always (1 Thessalonians 5:16–18)',
  eyebrow: 'Soul Sanctum Scripture Meditation Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'Insight and Inspiration: Rejoice Always',
  summaryHtml: 'Thirty-second narrated Scripture meditation reel from the <strong>Insight and Inspiration</strong> series, pairing <strong>1 Thessalonians 5:16–18 (English Standard Version)</strong> with a warm, sunlit portrait of joyful prayer with the rosary and lush <strong>ambient strings and pads</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 0m 30s • 8.3 MB)',
  ver: 3,
  caption: `Insight and Inspiration — Rejoice Always

1 Thessalonians 5:16–18 (English Standard Version)

“Rejoice always, pray without ceasing, give thanks in all circumstances; for this is the will of God in Christ Jesus for you.”

Music: Warm Ambient Strings & Pads (Audio Earth)

#InsightAndInspiration #RejoiceAlways #1Thessalonians5 #ScriptureMeditation #ESV #Prayer #Thanksgiving #SoulSanctum`,
});

app.get('/rejoice-always', (_req, res) => {
  res.redirect(302, '/rejoice-always-reel');
});

registerStandaloneReelRoutes({
  slug: 'soul-sanctum-reel',
  mp4Name: 'soul-sanctum-reel.mp4',
  posterName: 'soul-sanctum-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Website-Showcase-3-Minute-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Website-Showcase-Cover.jpg',
  pageTitle: 'Soul Sanctum — Three-Minute Website Showcase Reel',
  eyebrow: 'Soul Sanctum Showcase Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'Soul Sanctum: Your Daily Catholic Sanctuary Online',
  summaryHtml: 'Three-minute narrated tour of the <strong>Soul Sanctum</strong> website (<strong>https://soul-sanctum.vercel.app</strong>) making the case for dropping by every day—spotlighting the daily editorial broadsheet homepage, responsive mobile thumb dock, all six sanctuary hero banners, and all 40 integrated liturgical, scriptural, devotional, media, doctrinal, and community tools, set to Vivaldi’s <strong>Spring (Allegro)</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 00s • 16.1 MB)',
  ver: 2,
  caption: `Soul Sanctum — Your Daily Catholic Sanctuary Online
Visit: https://soul-sanctum.vercel.app

Why drop by Soul Sanctum every single day? Because your faith deserves a calm, unified, ad-free home rooted in Christ—updated every day with the Liturgy, Scripture, Sacred Art, and the living pulse of the Church.

Featured on Tour:
• Daily Editorial Broadsheet Homepage & Mobile Thumb Dock
• All 6 Sanctuary Hero Banners (Advent Edition, Christ the King, Our Lady & Blessed Sacrament Monstrance, Pope Leo XIV, Faith & Science, Niepokalanów Altar)
• Daily Liturgy & Study: Divine Office (8 Hours), Mass Readings, Cornelius à Lapide & Catena Aurea Commentary, 5 73-Book Catholic Bibles, Flashcards
• Prayer Arsenal: Saint of the Day, Rosary, Divine Mercy Chaplet, Stations of the Cross, Treasury of Prayers, Novena Tracker, Angelus & Perpetual Adoration, Confraternities, Church Calendar
• Live Media: Holy Mass Live, Catholic Radio, Fio.fm Audio, Podcasts, Cinema, Vatican News, 15 RSS News Feeds & Catholic Social
• Doctrine & History: Catechism, Magisterium AI (28,000+ docs), Catholic AI Assistant, Apologetics, 38 Doctors, 21 Ecumenical Councils, Spiritual Classics, Quotations & Glossary
• Wonders & Community: Eucharistic Miracles, Marian Apparitions, Prophecy, Spiritual Warfare, Sacred Art Gallery, 14 Virtual Pilgrimages, Nearby Church Finder, Prayer Requests, In Memoriam, 27-Point Spiritual Checklist, 30-Min Stopwatch & 8 Frosted Themes

Visit today: https://soul-sanctum.vercel.app

Music: Antonio Vivaldi — The Four Seasons: Spring (RV 269, I. Allegro), The Modena Chamber Orchestra

#SoulSanctum #CatholicWebsite #DailyLiturgy #PrayWithoutCeasing #CatholicDevotion #MassReadings #HolyBible #Rosary #SacredArt`,
});

app.get('/soul-sanctum', (_req, res) => {
  res.redirect(302, '/soul-sanctum-reel');
});

registerStandaloneReelRoutes({
  slug: 'soul-sanctum-christmas-edition-reel',
  mp4Name: 'soul-sanctum-christmas-edition-reel.mp4',
  posterName: 'soul-sanctum-christmas-edition-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Christmas-Edition-Showcase-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Christmas-Edition-Showcase-Cover.jpg',
  pageTitle: 'Soul Sanctum — Christmas Edition Showcase Reel | New & Enhanced Features',
  eyebrow: 'Soul Sanctum Showcase Reel • Christmas Edition • Vertical 9:16 HD (1080×1920)',
  heading: 'Soul Sanctum: Christmas Edition (New & Enhanced)',
  summaryHtml: 'Christmas Edition narrated tour of the newly refreshed <strong>Soul Sanctum</strong> website (<strong>https://soul-sanctum.vercel.app</strong>)—highlighting the new layout, the new Catholic Calendar with live Weather widget, seven muted backgrounds for calm prayer and study, the customizable Daily Dashboard grouping fourteen spiritually uplifting widgets, and forty enhanced Catholic tools, set to J. S. Bach’s <strong><em>Jesu, Joy of Man’s Desiring</em></strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 34s • 8.2 MB)',
  ver: 1,
  caption: `Soul Sanctum — Christmas Edition (New & Enhanced)
Visit today: https://soul-sanctum.vercel.app

This Christmas season, step into a newly refreshed Soul Sanctum—your calm, ad-free Catholic sanctuary online, updated every single day with the Liturgy, Scripture, Sacred Art, and the living life of the Church.

What’s New & Enhanced:
• A New Layout — Cleaner editorial hierarchy, carved Soul Sanctum masthead, and effortless desktop & mobile prayer views
• New Catholic Calendar with a Live Weather Widget — Jump to any feast day, view the commemorated saint, Rosary mysteries, seasonal liturgical color guide, and live local weather (°C/°F)
• Choice of 7 Muted Backgrounds — Midnight Indigo, Espresso Umber, Warm Parchment, Dark Blue, Cardinal Burgundy, and Light Limestone frosted palettes designed to help you focus on prayer and study
• New Customizable Daily Dashboard — Fourteen spiritually uplifting widgets grouped together: Mass Readings audio, Live EWTN & 24/7 Perpetual Adoration, Patristic Bible Commentary, Divine Office, Saint of the Day, Chaplet & Holy Rosary, Catholic Radio, Holy Mass Live, Vatican News, Catholic Articles Reader, Magisterium AI, Medjugorje Messages & Glossary
• 40 Integrated Catholic Tools — Five 73-book Catholic Bibles, Eucharistic Miracles, Sacred Art Gallery, 14 Virtual Pilgrimages, Prayer Wall & Daily Habit Checklist

Visit Soul Sanctum today: https://soul-sanctum.vercel.app

Music: J. S. Bach — Jesu, Joy of Man’s Desiring

#SoulSanctum #ChristmasEdition #CatholicWebsite #DailyLiturgy #CatholicDashboard #PrayWithoutCeasing #MassReadings #HolyRosary #CatholicPrayer`,
});

app.get('/soul-sanctum-christmas-reel', (_req, res) => {
  res.redirect(302, '/soul-sanctum-christmas-edition-reel');
});

app.get('/soul-sanctum-christmas', (_req, res) => {
  res.redirect(302, '/soul-sanctum-christmas-edition-reel');
});

registerStandaloneReelRoutes({
  slug: 'what-god-has-prepared-reel',
  mp4Name: 'what-god-has-prepared-reel.mp4',
  posterName: 'what-god-has-prepared-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Insight-and-Inspiration-What-God-Has-Prepared.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Insight-and-Inspiration-What-God-Has-Prepared-Cover.jpg',
  pageTitle: 'Insight and Inspiration — What God Has Prepared (1 Corinthians 2:9)',
  eyebrow: 'Soul Sanctum Scripture Meditation Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'Insight and Inspiration: What God Has Prepared',
  summaryHtml: 'Thirty-second narrated Scripture meditation reel from the <strong>Insight and Inspiration</strong> series, pairing <strong>1 Corinthians 2:9 (New Living Translation)</strong> with a luminous sacred painting of heavenly glory parting the clouds above a sanctuary terrace and warm <strong>ambient strings and pads</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 0m 30s • 5.0 MB)',
  ver: 2,
  caption: `Insight and Inspiration — What God Has Prepared

1 Corinthians 2:9 (New Living Translation)

“No eye has seen. No ear has heard. And no mind has imagined what God has prepared for those who love him.”

Music: Warm Ambient Strings & Pads (Audio Earth)

#InsightAndInspiration #WhatGodHasPrepared #1Corinthians29 #ScriptureMeditation #NLT #HeavenlyHope #SacredArt #SoulSanctum`,
});

app.get('/what-god-has-prepared', (_req, res) => {
  res.redirect(302, '/what-god-has-prepared-reel');
});

registerStandaloneReelRoutes({
  slug: 'all-things-work-for-good-reel',
  mp4Name: 'all-things-work-for-good-reel.mp4',
  posterName: 'all-things-work-for-good-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Insight-and-Inspiration-Romans-8-28-30.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Insight-and-Inspiration-Romans-8-28-30-Cover.jpg',
  pageTitle: 'Insight and Inspiration — All Things Work for Good for Those Who Love God (Romans 8:28–30)',
  eyebrow: 'Soul Sanctum Scripture Meditation Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'Insight and Inspiration: All Things Work for Good for Those Who Love God',
  summaryHtml: 'Thirty-second narrated Scripture meditation reel from the <strong>Insight and Inspiration</strong> series, pairing <strong>Romans 8:28–30 (New American Bible Revised Edition)</strong> with a luminous oil painting of golden sunbeams breaking through storm clouds over a sunlit pilgrim valley and warm <strong>ambient strings and pads</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 0m 30s • 5.7 MB)',
  ver: 2,
  caption: `Insight and Inspiration — All Things Work for Good for Those Who Love God

Romans 8:28–30 (New American Bible Revised Edition)

We know that all things work for good for those who love God, who are called according to his purpose.
For those he foreknew he also predestined to be conformed to the image of his Son, so that he might be the firstborn among many brothers.
And those he predestined he also called; and those he called he also justified; and those he justified he also glorified.

Music: Warm Ambient Strings & Pads (Audio Earth)

#InsightAndInspiration #AllThingsWorkForGood #Romans828 #ScriptureMeditation #NABRE #SacredArt #SoulSanctum`,
});

app.get('/all-things-work-for-good', (_req, res) => {
  res.redirect(302, '/all-things-work-for-good-reel');
});

registerStandaloneReelRoutes({
  slug: 'our-lady-of-guadalupe-reel',
  mp4Name: 'our-lady-of-guadalupe-reel.mp4',
  posterName: 'our-lady-of-guadalupe-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Our-Lady-of-Guadalupe-Documentary-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Our-Lady-of-Guadalupe-Cover.jpg',
  pageTitle: 'Our Lady of Guadalupe (1531) — St. Juan Diego, Castilian Roses & the Miraculous Tilma',
  eyebrow: 'Soul Sanctum Documentary Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'Our Lady of Guadalupe: Tepeyac, St. Juan Diego & the Miraculous Tilma',
  summaryHtml: 'Four-minute narrated historical documentary opening with a <strong>December 12 Feast-Day Hook</strong> and set to <strong>Aaron Neville’s “Ave Maria,”</strong> recounting the December 9–12, 1531 apparitions of <strong>Our Lady of Guadalupe</strong> on Tepeyac Hill, illustrated exclusively with authentic archival photography and Mexican colonial paintings—tracing <strong>St. Juan Diego</strong> (Cuauhtlatoatzin), Bishop <strong>Fray Juan de Zumárraga’s</strong> initial reluctance, <strong>Juan Bernardino’s</strong> healing, Mary’s gift of winter <strong>Castilian roses</strong>, the unfolding of the <strong>1531 tilma</strong>, Nahuatl symbolism, scientific studies, the <strong>1791 acid spill</strong> and <strong>1921 dynamite bombing</strong>, and the canonization of St. Juan Diego.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 4m 00s • 21.4 MB)',
  ver: 4,
  caption: `Today is December 12—the Feast of Our Lady of Guadalupe.

Ten years after the fall of Tenochtitlan, Heaven answered a wounded land through winter roses—and an Indigenous widower’s rough woven cloak that still baffles science nearly five centuries later.

“Am I not here, I who am your Mother?” — Nican Mopohua (December 9–12, 1531)

On Tepeyac Hill outside Mexico City, the Blessed Virgin Mary appeared to St. Juan Diego (Cuauhtlatoatzin), sending him to Franciscan Bishop-elect Fray Juan de Zumárraga. After the bishop’s initial hesitation and demand for a heavenly sign—amid Juan Diego’s grief over his dying uncle, Juan Bernardino—Our Lady sent him to the frozen summit of Tepeyac to gather dew-covered Castilian roses.

When Juan Diego unfolded his rough maguey-fiber tilma on December 12, the winter roses spilled across the floor—leaving behind the living image of Santa María de Guadalupe (Coatlaxopeuh). Within seven years, nine million Indigenous Mexicans embraced Christ. Nearly five centuries later, surviving nitric acid (1791) and a dynamite bombing beneath the altar (1921), the original tilma remains venerated by nearly twenty million pilgrims each year in Mexico City.

Music: Ave Maria — Aaron Neville

#OurLadyOfGuadalupe #December12 #FeastOfOurLadyOfGuadalupe #JuanDiego #Tepeyac #Tilma #CastilianRoses #NicanMopohua #MexicoCity #CatholicHistory #VirginMary #AveMaria #AaronNeville #SoulSanctum`,
});

app.get('/our-lady-of-guadalupe', (_req, res) => {
  res.redirect(302, '/our-lady-of-guadalupe-reel');
});

registerStandaloneReelRoutes({
  slug: 'beatific-vision-reel',
  mp4Name: 'beatific-vision-reel.mp4',
  posterName: 'beatific-vision-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Catholic-Glossary-Beatific-Vision.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Catholic-Glossary-Beatific-Vision-Cover.jpg',
  pageTitle: 'Beatific Vision — Soul Sanctum Catholic Glossary Reel',
  eyebrow: 'Soul Sanctum Catholic Glossary • Vertical 9:16 HD (1080×1920)',
  heading: 'Catholic Glossary: Beatific Vision',
  summaryHtml: 'Two-minute dictionary-edition reel from the <strong>Soul Sanctum Catholic Glossary</strong>, designed on archival encyclopedia paper in classic serif lexicon typography and set to <strong>J.S. Bach’s Prelude No. 1 in C Major (BWV 846)</strong>—exploring <strong>Beatific Vision</strong> (<em>visio beatifica</em>), immediate vs. mediate knowledge of God, the <em>lumen gloriae</em>, Scriptural &amp; magisterial witnesses, and the verbatim <strong>Catholic Encyclopedia</strong> entry by Edward Pace.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 00s • 14.1 MB)',
  ver: 2,
  caption: `Catholic Glossary — Beatific Vision (/ˌbiː.əˈtɪf.ɪk ˈvɪʒ.ən/)

“The immediate knowledge of God which the angelic spirits and the souls of the just enjoy in Heaven. It is called ‘vision’ to distinguish it from the mediate knowledge of God which the human mind may attain in the present life. And since in beholding God face to face the created intelligence finds perfect happiness, the vision is termed ‘beatific’.”

Source: Edward Pace, “Beatific Vision,” in The Catholic Encyclopedia: An International Work of Reference on the Constitution, Doctrine, Discipline, and History of the Catholic Church, ed. Charles G. Herbermann et al. (New York: The Encyclopedia Press; The Universal Knowledge Foundation, 1907–1913).

Scripture & Dogma: 1 Corinthians 13:12 · 1 John 3:2 · Matthew 5:8 · Benedictus Deus (1336) · CCC 1023–1028, 1720

Music: J.S. Bach — Well-Tempered Clavier, Book I: Prelude No. 1 in C Major (BWV 846), performed by Kimiko Ishizaka (CC0)

#CatholicGlossary #BeatificVision #CatholicTheology #CatholicEncyclopedia #Catechism #Heaven #EternalLife #SoulSanctum`,
});

app.get('/beatific-vision', (_req, res) => {
  res.redirect(302, '/beatific-vision-reel');
});

registerStandaloneReelRoutes({
  slug: 'ex-opere-operato-reel',
  mp4Name: 'ex-opere-operato-reel.mp4',
  posterName: 'ex-opere-operato-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Catholic-Glossary-Ex-Opere-Operato.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Catholic-Glossary-Ex-Opere-Operato-Cover.jpg',
  pageTitle: 'Ex Opere Operato — Soul Sanctum Catholic Glossary Reel',
  eyebrow: 'Soul Sanctum Catholic Glossary • Vertical 9:16 HD (1080×1920)',
  heading: 'Catholic Glossary: Ex Opere Operato',
  summaryHtml: 'Two-minute dictionary-edition reel from the <strong>Soul Sanctum Catholic Glossary</strong>, designed on archival encyclopedia paper in classic serif lexicon typography and set to <strong>J.S. Bach’s Goldberg Variations (BWV 988: Aria)</strong>—exploring <strong>ex opere operato</strong> (“by the work done”), Christ as the true Principal Minister of every sacrament, St. Augustine’s refutation of Donatism, the Council of Trent (1547), <em>ex opere operantis</em>, Scriptural foundations, and Joseph Quinn’s entry in <strong>The Modern Catholic Encyclopedia</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 00s • 14.4 MB)',
  ver: 2,
  caption: `Catholic Glossary — Ex Opere Operato (/ɛks ˈɒp.ə.reɪ ˌɒp.əˈrɑː.toʊ/)

(Lat., “by the work done”) A theological term which means that sacraments have their efficacy from Christ whose actions they are, and not from the qualities of the ministers of those sacraments.
— Joseph Quinn, in Michael Glazier and Monika K. Hellwig, The Modern Catholic Encyclopedia (Collegeville, MN: Liturgical Press, 2004), 285.

Literal Root: “By the very fact of the action’s being performed” (Latin: ex + opere + operato).
Cross-References: CCC 1127–1128 · Council of Trent, Session VII, Canons 8 & 12 (1547) · St. Augustine, In Jo. Ev. Tract. VI, 7 · 2 Timothy 1:6 · 1 Thessalonians 2:13

Music: J.S. Bach — Goldberg Variations, BWV 988: 01. Aria, performed by Kimiko Ishizaka (CC0)

#CatholicGlossary #ExOpereOperato #Sacraments #CatholicTheology #CouncilOfTrent #Catechism #CCC1128 #SoulSanctum`,
});

app.get('/ex-opere-operato', (_req, res) => {
  res.redirect(302, '/ex-opere-operato-reel');
});

registerStandaloneReelRoutes({
  slug: 'immaculate-conception-reel',
  mp4Name: 'immaculate-conception-reel.mp4',
  posterName: 'immaculate-conception-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Catholic-Glossary-Immaculate-Conception.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Catholic-Glossary-Immaculate-Conception-Cover.jpg',
  pageTitle: 'Immaculate Conception — Soul Sanctum Catholic Glossary Reel',
  eyebrow: 'Soul Sanctum Catholic Glossary • Vertical 9:16 HD (1080×1920)',
  heading: 'Catholic Glossary: Immaculate Conception',
  summaryHtml: 'Archival dictionary-edition reel from the <strong>Soul Sanctum Catholic Glossary</strong>, set on warm encyclopedia paper in classic serif lexicon typography to <strong>J.S. Bach’s Prelude No. 4 in C-sharp minor (BWV 849, Kimiko Ishizaka CC0)</strong>—defining the <strong>Immaculate Conception</strong> from <strong>The Modern Catholic Encyclopedia</strong> (Glazier &amp; Hellwig, p. 395), <strong>Pope Pius IX’s</strong> 1854 bull <em>Ineffabilis Deus</em>, <strong>St. Anselm</strong> (Hitchcock, p. 165) and <strong>Bl. John Duns Scotus</strong>, distinguishing Mary’s conception (Dec. 8) from Jesus’ Annunciation (Mar. 25), Lourdes (1858), and the <strong>Solemnity of December 8</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 50s • 11.2 MB)',
  ver: 2,
  caption: `Catholic Glossary — Immaculate Conception (/ɪˈmæk.jʊ.lət kənˈsɛp.ʃən/)

“The Immaculate Conception is the belief that Mary, the mother of Jesus, was graced by God in such a way that she was preserved from sin from the first moment of her existence. ‘Immaculate’ thus refers to the absence of sin or stain, and ‘Conception’ refers to Mary’s very beginning.”
— Michael Glazier and Monika K. Hellwig, The Modern Catholic Encyclopedia (Collegeville, MN: Liturgical Press, 2004), 395.

Dogmatic Definition (Dec. 8, 1854): Blessed Pope Pius IX, Ineffabilis Deus — preserved free from all stain of original sin in view of the merits of Jesus Christ the Savior of the human race.
Historical Witness: “Anselm, the greatest theologian of the eleventh century, taught the doctrine of the Immaculate Conception.” — James Hitchcock, History of the Catholic Church (Ignatius Press, 2012), 165.
Liturgical Feast: Celebrated on December 8 as a Solemnity (CCC 490–493 · Gen 3:15 · Luke 1:28 · Lourdes 1858).

Music: J.S. Bach — Well-Tempered Clavier, Book I: Prelude No. 4 in C-sharp minor (BWV 849), performed by Kimiko Ishizaka (CC0)

#CatholicGlossary #ImmaculateConception #IneffabilisDeus #MarianDogma #Catechism #December8 #BlessedVirginMary #SoulSanctum`,
});

app.get('/immaculate-conception', (_req, res) => {
  res.redirect(302, '/immaculate-conception-reel');
});

registerStandaloneReelRoutes({
  slug: 'st-john-paul-the-great-reel',
  mp4Name: 'st-john-paul-the-great-reel.mp4',
  posterName: 'st-john-paul-the-great-poster.jpg',
  downloadFilename: 'Soul-Sanctum-St-John-Paul-the-Great-Documentary-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-St-John-Paul-the-Great-Cover.jpg',
  pageTitle: 'St. John Paul the Great (1920–2005) — Documentary Reel | Soul Sanctum',
  eyebrow: 'Soul Sanctum Documentary Reel • Vertical 9:16 HD (1080×1920)',
  heading: 'St. John Paul the Great: The Pilgrim Pope of Mercy & Forgiveness',
  summaryHtml: 'Four-minute narrated historical documentary set to <strong>J.S. Bach’s “Air on the G String” (United States Air Force Strings)</strong> and illustrated exclusively with authentic archival photography—exploring why the world hails Karol “Lolek” Wojtyła as <strong>St. John Paul the Great</strong>, his <strong>129 countries visited</strong>, <strong>14 encyclicals</strong>, <strong>1,338 beatifications &amp; 482 canonizations</strong>, his role in ending Communism and championing <strong>Drop the Debt</strong>, his heroic choice to forgive assassin <strong>Mehmet Ali Ağca</strong> and seek pardon at Jerusalem’s <strong>Western Wall</strong>, his promotion of <strong>Divine Mercy</strong> and canonization of <strong>St. Faustina</strong>, and his final homecoming on the eve of Divine Mercy Sunday.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 5m 33s • 26.0 MB)',
  ver: 4,
  caption: `St. John Paul the Great (1920–2005)
The Pilgrim Pope Who Forgave His Assassin, Shook Empires, and Led Humanity Across the Threshold of Hope

Why the world calls Karol “Lolek” Wojtyła “the Great”:
• 129 countries visited across 104 international journeys (+146 visits in Italy; 725,000+ miles)
• 14 papal encyclicals, the 1992 Catechism of the Catholic Church & Theology of the Body
• 1,338 persons beatified & 482 canonized — more than five centuries of predecessors combined
• Helped end Communism in Eastern Europe peacefully & championed Jubilee 2000’s “Drop the Debt”
• Chose forgiveness: forgave and befriended his assassin Mehmet Ali Ağca in Rebibbia Prison (1983), and sought pardon on the Day of Pardon and at Jerusalem’s Western Wall (2000)
• Apostle of Divine Mercy: helped lift the 1959 ban (1978), wrote Dives in Misericordia (1980), canonized St. Faustina as the first saint of the new millennium (2000), instituted Divine Mercy Sunday worldwide, and passed into eternal life on the eve of Divine Mercy Sunday (April 2, 2005)

Inspired by “Light of Lolek” • Music: J.S. Bach — Air on the G String (United States Air Force Strings, Public Domain)

#StJohnPaulII #JohnPaulTheGreat #LightOfLolek #DivineMercy #StFaustina #CatholicHistory #PilgrimPope #Forgiveness #TotusTuus #SoulSanctum`,
});

app.get('/st-john-paul-the-great', (_req, res) => {
  res.redirect(302, '/st-john-paul-the-great-reel');
});

app.get('/john-paul-the-great', (_req, res) => {
  res.redirect(302, '/st-john-paul-the-great-reel');
});

registerStandaloneReelRoutes({
  slug: 'book-of-revelation-reel',
  mp4Name: 'book-of-revelation-reel.mp4',
  posterName: 'book-of-revelation-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Book-of-Revelation-Highlights-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Book-of-Revelation-Cover.jpg',
  pageTitle: 'The Book of Revelation — Sacred Scripture Documentary Reel | Soul Sanctum',
  eyebrow: 'Soul Sanctum Sacred Scripture Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'Highlights of the Book of Revelation',
  summaryHtml: 'Unhurried 6¾-minute illustrated documentary exploring the <strong>Book of Revelation (Apokalypsis)</strong> with dignified British baritone narration and triumphant orchestral strings &amp; pads—covering its <strong>first-century Patmos context (c. AD 95)</strong> and Seven Churches of Asia Minor, its <strong>tripartite literary genre</strong> (apocalyptic, prophetic, liturgical epistle), a <strong>22-chapter spiral summary</strong>, <strong>sacred biblical numerology</strong> (3, 4, 7, 12, 144,000, 1,000, 3½, and 666), and its <strong>relevance today</strong> in Sunday liturgical worship and Christian hope.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 6m 44s • 107.2 MB)',
  ver: 2,
  caption: `The Book of Revelation — Highlights, Context, Genre, Numerology & Relevance Today

“Apokalypsis” does not mean catastrophe — it means an unveiling: pulling back the curtain of heaven to reveal that Jesus Christ, the Lamb who was slain, already reigns from the eternal throne.

In this Sacred Scripture Documentary:
• Historical Context (c. AD 95): St. John’s exile on Patmos under Emperor Domitian and the circular letter to the Seven Churches of Asia Minor (Ephesus, Smyrna, Pergamum, Thyatira, Sardis, Philadelphia, Laodicea)
• Literary Genre: Apocalyptic (500+ Old Testament allusions), Prophetic call to fidelity, and Liturgical Epistle read aloud on the Lord’s Day (Rev 1:3, 1:10)
• 22-Chapter Spiral Summary: Heaven’s Throne Room & Slain Lamb (Ch. 4–5) · Seals, Trumpets & Prayers of the Saints (Ch. 6–11) · Woman Clothed with the Sun & St. Michael (Ch. 12) · Fall of Babylon & Marriage Supper of the Lamb (Ch. 15–19) · New Jerusalem (Ch. 21–22)
• Sacred Numerology: 3 (Trinity), 4 (Creation), 7 (Covenant Fullness), 12 & 144,000 (Universal Church), 1,000 (Church Age, CCC §676), 3½ / 42 Months (Bounded Trial), and 666 (Triply Incomplete Tyranny / Nero Caesar)
• Relevance Today: Rejecting modern “Babylon” and lukewarmness while entering Heaven’s throne room every Sunday at Mass. Amen. Maranatha — Come, Lord Jesus! (Rev 22:20)

Music: Pachelbel’s Canon in D (Arranged for Orchestral Strings & Pads — United States Air Force Band Strolling Strings, Public Domain)

#BookOfRevelation #Apocalypse #SacredScripture #CatholicBible #Patmos #SevenChurches #LambOfGod #SacredNumerology #NewJerusalem #Maranatha #SoulSanctum`,
});

app.get('/book-of-revelation', (_req, res) => {
  res.redirect(302, '/book-of-revelation-reel');
});

app.get('/revelation-reel', (_req, res) => {
  res.redirect(302, '/book-of-revelation-reel');
});

registerStandaloneReelRoutes({
  slug: 'our-lady-of-lourdes-reel',
  mp4Name: 'our-lady-of-lourdes-reel.mp4',
  posterName: 'our-lady-of-lourdes-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Our-Lady-of-Lourdes-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Our-Lady-of-Lourdes-Cover.jpg',
  pageTitle: 'Our Lady of Lourdes — Sacred History Documentary Reel | Soul Sanctum',
  eyebrow: 'Soul Sanctum Sacred History Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'Our Lady of Lourdes & the Immaculate Conception',
  summaryHtml: 'Three-minute illustrated documentary chronicling the <strong>1858 apparitions of Our Lady of Lourdes</strong> to <strong>St. Bernadette Soubirous</strong> at the Grotto of Massabielle, the miraculous healing spring, her March 25 revelation—<em>“I am the Immaculate Conception”</em>—and how her words confirmed <strong>Pope Pius IX’s 1854 dogmatic definition (<em>Ineffabilis Deus</em>)</strong>, followed by the papal honors, universal feast (Pope St. Pius X), and canonization of St. Bernadette (Pope Pius XI).',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 00s • 24.6 MB)',
  ver: 2,
  caption: `Our Lady of Lourdes — St. Bernadette Soubirous, the Immaculate Conception & the Witness of the Popes

In the winter of 1858, at the rocky Grotto of Massabielle in the French Pyrenees, Heaven stooped down to speak through a poor, unlettered fourteen-year-old girl—St. Bernadette Soubirous.

In this 3-minute Sacred History Documentary:
• February 11, 1858: First apparition beside the Gave de Pau—a radiant Lady in white with a sky-blue sash, golden roses upon her feet, and a Rosary over her arm
• Eighteen Apparitions & the Miraculous Spring (Feb–Jul 1858): A Gospel call to Rosary, penance, and prayer for sinners, and a crystal-clear healing spring linked to over 70 Church-recognized miracles
• March 25, 1858 (Feast of the Annunciation): Speaking in local Bigourdan Occitan dialect (“Que soy era Immaculada Councepciou”), Our Lady reveals: “I am the Immaculate Conception.”
• Dogma & Papal Action (1854–1933): Four years earlier, on December 8, 1854, Pope Pius IX had solemnly defined the dogma of the Immaculate Conception in Ineffabilis Deus. At Lourdes, the Mother of God confirmed the Pope’s infallible decree. Following canonical approval in 1862, Pope Pius IX honored Lourdes as a Minor Basilica (1874) and authorized her coronation (1876); Pope St. Pius X extended the Feast of Our Lady of Lourdes (Feb 11) to the universal Church (1907); and Pope Pius XI canonized St. Bernadette on December 8, 1933.

“O Mary, conceived without sin, pray for us who have recourse to thee.”

Music: Pachelbel’s Canon in D (United States Air Force Band Strolling Strings, Public Domain)

#OurLadyOfLourdes #StBernadette #ImmaculateConception #IneffabilisDeus #PopePiusIX #CatholicHistory #MarianApparitions #Lourdes #Massabielle #SoulSanctum`,
});

app.get('/our-lady-of-lourdes', (_req, res) => {
  res.redirect(302, '/our-lady-of-lourdes-reel');
});

app.get('/lourdes-reel', (_req, res) => {
  res.redirect(302, '/our-lady-of-lourdes-reel');
});

registerStandaloneReelRoutes({
  slug: 'development-of-doctrine-reel',
  mp4Name: 'development-of-doctrine-reel.mp4',
  posterName: 'development-of-doctrine-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Development-of-Doctrine-Immaculate-Conception-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Development-of-Doctrine-Cover.jpg',
  pageTitle: 'The Development of Doctrine & the Immaculate Conception — Documentary Reel | Soul Sanctum',
  eyebrow: 'Soul Sanctum Sacred Theology Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'The Development of Doctrine & the Dogma of the Immaculate Conception',
  summaryHtml: '4½-minute illustrated sacred theology documentary underscored by <strong>“Ave Maria” (Aaron Neville)</strong>—exploring how Catholic doctrine grows organically without changing its substance (<strong>Vatican II <em>Dei Verbum</em> §8</strong>, <strong>St. Vincent of Lérins’ <em>Commonitorium</em></strong>, and <strong>St. John Henry Newman’s Seven Notes of Authentic Development</strong>) and tracing the 1,800-year unfolding of the <strong>Dogma of the Immaculate Conception</strong> from <strong>Genesis 3:15 &amp; Luke 1:28 (<em>Kecharitomene</em>)</strong> through the <strong>Church Fathers</strong>, <strong>Blessed John Duns Scotus’s Preservative Redemption</strong>, <strong>Pope Pius IX’s <em>Ineffabilis Deus</em> (1854)</strong>, and <strong>Our Lady of Lourdes (1858)</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 4m 38s • 27.0 MB)',
  ver: 3,
  caption: `The Development of Doctrine & the Dogma of the Immaculate Conception

Did the Catholic Church “invent” the Immaculate Conception in 1854? No—just as an acorn unfolds into an oak without becoming a different kind of life, Catholic doctrine deepens in understanding across the centuries without ever altering the Apostolic Deposit of Faith (CCC §66; Dei Verbum §8).

In this Sacred Theology Documentary:
• Organic Growth vs. Alteration: Vatican II (Dei Verbum §8) and St. Vincent of Lérins (Commonitorium ch. 23, AD 434)—progress (profectus) in the same dogma, the same meaning, and the same judgment
• St. John Henry Newman (1845): The Seven Notes distinguishing authentic doctrinal development from corruption (Preservation of Type, Continuity of Principles, Assimilation, Logical Sequence, Anticipation, Conservative Action, and Chronic Vigour)
• Biblical Seeds: Genesis 3:15 (complete enmity between the Woman and the serpent) & Luke 1:28 (Kecharitomene — “Full of Grace,” completely graced from the beginning)
• The Church Fathers: St. Justin Martyr & St. Irenaeus (Mary as the New Eve), St. Ephrem the Syrian (“no stain upon your Mother”), St. Augustine, and the Eastern title Panagia (All-Holy)
• Bl. John Duns Scotus (c. 1300): Preservative Redemption (“Potuit, decuit, ergo fecit”)—applying the merits of Christ’s Cross in advance
• December 8, 1854 (Ineffabilis Deus) & 1858 (Lourdes): Pope Pius IX’s solemn definition after consulting 603 bishops worldwide, echoed four years later by Our Lady at Lourdes: “I am the Immaculate Conception.”

“O Mary, conceived without sin, pray for us who have recourse to thee.”

Music: “Ave Maria” — Aaron Neville

#DevelopmentOfDoctrine #ImmaculateConception #StJohnHenryNewman #StVincentOfLerins #DunsScotus #IneffabilisDeus #PopePiusIX #CatholicTheology #SacredTradition #AveMaria #SoulSanctum`,
});

app.get('/development-of-doctrine', (_req, res) => {
  res.redirect(302, '/development-of-doctrine-reel');
});

app.get('/doctrine-reel', (_req, res) => {
  res.redirect(302, '/development-of-doctrine-reel');
});

app.get('/doctrine-and-immaculate-conception', (_req, res) => {
  res.redirect(302, '/development-of-doctrine-reel');
});

registerStandaloneReelRoutes({
  slug: 'prevenient-grace-reel',
  mp4Name: 'prevenient-grace-reel.mp4',
  posterName: 'prevenient-grace-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Prevenient-Grace-Catholic-Application-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Prevenient-Grace-Cover.jpg',
  pageTitle: 'Prevenient Grace & Its Catholic Application — Documentary Reel | Soul Sanctum',
  eyebrow: 'Soul Sanctum Catholic Theology & Spiritual Life • Vertical 9:16 HD (1080×1920)',
  heading: 'Prevenient Grace & Its Catholic Application',
  summaryHtml: '4½-minute illustrated documentary underscored by <strong>J. S. Bach’s <em>Air on the G String</em> (USAF Strings)</strong>—exploring <strong>Prevenient Grace (<em>Gratia Praeveniens</em>)</strong> from <strong>Sacred Scripture</strong> (John 6:44, Acts 16:14, Rev 3:20) and the <strong>Magisterium</strong> (<strong>St. Augustine</strong>, <strong>Second Council of Orange 529</strong>, <strong>Council of Trent 1547</strong>, and <strong>CCC §2001</strong>) to its daily <strong>Catholic application</strong> in prayer, intercession, Confession, and the Eucharist—culminating in its supreme example, the <strong>Immaculate Conception of the Blessed Virgin Mary</strong> (Dec. 8 <em>Prayer over the Offerings</em>, <strong>CCC §§490–491, 494</strong>, the classic <strong>Muddy Pit analogy</strong>, and Advent vocation reflection).',
  mp4Label: 'Download Reel MP4 (1080×1920 • 4m 09s • 10.0 MB)',
  ver: 3,
  caption: `Prevenient Grace & Its Catholic Application — Featuring the Immaculate Conception

“The preparation of man for the reception of grace is already a work of grace.” (Catechism of the Catholic Church §2001)

Before we ever turn toward God or utter a single prayer, God has already moved toward us. In Catholic theology, this unmerited first movement of Divine Love is called Prevenient Grace (Gratia Praeveniens — “grace that goes before”).

In this Catholic Theology Documentary:
• Scriptural Roots: John 6:44 (drawn by the Father), Acts 16:14 (the Lord opening Lydia’s heart), and Revelation 3:20 (Christ knocking at the door while inviting our free consent)
• Magisterial Teaching: St. Augustine against Pelagianism, the Second Council of Orange (AD 529), and the Council of Trent (1547, Session VI, Ch. 5)
• The Catholic Balance: Rejecting both Pelagian self-salvation and deterministic fatalism—“God created us without us, but He did not will to save us without us” (St. Augustine)
• Daily Catholic Application: Recognizing every longing to pray as God’s knock · Interceding for loved ones far from the Church · Contrition leading to Confession · Hunger for Holy Mass & the Eucharist · Patient, humble evangelization
• The Supreme Example — The Immaculate Conception: At Mass on December 8, the Prayer over the Offerings professes Mary “on account of [God’s] prevenient grace, to be untouched by any stain of sin.” Fully human and redeemed by Christ (CCC §§490–491), Mary was preserved in advance—like a woman held back before falling into a muddy pit, whereas we are pulled out and cleansed in Baptism by the exact same Cross of Christ. Celebrated in Advent (CCC §494), her wholehearted “yes” calls us to Confession and daily reliance on God’s grace in our own unique vocation.

“Direct, O Lord, our actions by Thy holy inspirations, and carry them on by Thy gracious assistance; that every prayer and work of ours may always begin from Thee, and through Thee be happily ended. Mary, full of grace, loving mother and model of holiness, intercede for us. Amen.”

Music: J. S. Bach — Air on the G String (United States Air Force Strings, Public Domain)

#PrevenientGrace #ImmaculateConception #CatholicTheology #GratiaPraeveniens #Advent #StAugustine #CouncilOfTrent #StThomasAquinas #Catechism #CatholicLife #SoulSanctum`,
});

app.get('/prevenient-grace', (_req, res) => {
  res.redirect(302, '/prevenient-grace-reel');
});

app.get('/grace-reel', (_req, res) => {
  res.redirect(302, '/prevenient-grace-reel');
});

registerStandaloneReelRoutes({
  slug: 'our-lady-of-loreto-reel',
  mp4Name: 'our-lady-of-loreto-reel.mp4',
  posterName: 'our-lady-of-loreto-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Our-Lady-of-Loreto-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Our-Lady-of-Loreto-Cover.jpg',
  pageTitle: 'Our Lady of Loreto: The Holy House of Nazareth — Documentary Reel | Soul Sanctum',
  eyebrow: 'Soul Sanctum Marian Shrine Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'Our Lady of Loreto & the Holy House of Nazareth',
  summaryHtml: 'Two-minute contemplative documentary underscored by <strong>Franz Schubert’s <em>Ave Maria</em> (Yehudi Menuhin &amp; Adolph Baller)</strong>—recounting the seven-century story of the <strong>Holy House of Nazareth (<em>Santa Casa</em>)</strong> from the Annunciation and its <strong>1291–1294 passage</strong> through Tersatto to Italy, archaeological links to Nazareth, Bramante’s Carrara marble shrine, the cedar <strong>Black Madonna</strong>, the <strong>Litany of Loreto</strong>, <strong>Caravaggio’s</strong> <em>Madonna of the Pilgrims</em>, and Our Lady’s universal patronage of aviation (1920).',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 01s • 25.3 MB)',
  ver: 2,
  caption: `Our Lady of Loreto — The Holy House of Nazareth & Queen of the Skies (Feast: December 10)

“Within those quiet walls of Nazareth, through Mary’s humble yes, the Eternal Word became flesh and dwelt among us.”

High above the Adriatic coast of Italy stands one of the humblest yet most astonishing shrines in Christendom: three rough-hewn stone walls revered for centuries as the childhood home of the Blessed Virgin Mary.

In this Two-Minute Documentary:
• Stones of Galilee: Why the Holy House at Loreto has only three masonry walls, rests directly on ancient earth, and matches the limestone and cedar of Nazareth’s Grotto of the Annunciation
• 1291–December 10, 1294: From Crusader Galilee to Tersatto in Croatia and Loreto in Italy
• Marble, Cedar & Canvas: Donato Bramante’s Carrara marble shrine, the cedar Black Madonna, the Litany of Loreto, and Caravaggio’s Madonna of the Pilgrims welcoming the lowly
• Queen of the Skies: Named universal Patroness of Aviators by Pope Benedict XV (1920)

Our Lady of Loreto, pray for us.

Music: Franz Schubert — Ave Maria (arr. for Violin & Piano, Yehudi Menuhin & Adolph Baller, Public Domain)

#OurLadyOfLoreto #HolyHouseOfLoreto #SantaCasa #December10 #CatholicDocumentary #MarianShrine #AveMaria #LitanyOfLoreto #PatronessOfAviators #SoulSanctum`,
});

app.get('/our-lady-of-loreto', (_req, res) => {
  res.redirect(302, '/our-lady-of-loreto-reel');
});

app.get('/loreto-reel', (_req, res) => {
  res.redirect(302, '/our-lady-of-loreto-reel');
});

registerStandaloneReelRoutes({
  slug: 'st-john-of-the-cross-reel',
  mp4Name: 'st-john-of-the-cross-reel.mp4',
  posterName: 'st-john-of-the-cross-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Saint-John-of-the-Cross-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Saint-John-of-the-Cross-Cover.jpg',
  pageTitle: 'Saint John of the Cross: Through the Dark Night into Radiant Union — Documentary Reel | Soul Sanctum',
  eyebrow: 'Soul Sanctum Saints & Mystics Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'Saint John of the Cross: Doctor of Mystical Theology',
  summaryHtml: 'Two-minute contemplative documentary underscored by <strong>J. S. Bach’s <em>Air on the G String</em> (Yehudi Menuhin)</strong>—tracing the life of <strong>St. John of the Cross (1542–1591)</strong> from Fontiveros and Carmelite renewal with <strong>St. Teresa of Ávila</strong> to his nine-month Toledo imprisonment, moonlit escape above the Tagus, <em>The Ascent of Mount Carmel</em>, <em>The Spiritual Canticle</em>, <em>The Living Flame of Love</em>, and his proclamation as Doctor of the Church (1926).',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 09s • 28.3 MB)',
  ver: 2,
  caption: `Saint John of the Cross — Through the Dark Night into Radiant Union (Feast: December 14)

“In the evening of life, we will be judged on love alone.”

Out of a dark, airless dungeon cell in sixteenth-century Spain rose one of the brightest torches of Christian mysticism. Together with St. Teresa of Ávila, St. John of the Cross renewed the Carmelite Order and mapped the soul’s ascent into divine union.

In this Two-Minute Documentary:
• Fontiveros & Ávila: Humble youth serving the sick and joining St. Teresa’s Discalced Carmelite reform
• Toledo Prison (1577–1578): Nine months in chains where verse of The Dark Night & Spiritual Canticle was forged in darkness
• Ascent of Mount Carmel: How “nada” (nothing) strips away illusions so Christ becomes “todo” (everything)
• Flamma Amoris Viva & Úbeda (1591): The Living Flame of Love and his 1926 proclamation as Doctor of the Church

Saint John of the Cross, pray for us.

Music: J. S. Bach — Orchestral Suite No. 3 in D Major, BWV 1068: Air (Yehudi Menuhin, Public Domain)

#StJohnOfTheCross #DarkNightOfTheSoul #Carmelite #DoctorOfTheChurch #StTeresaOfAvila #December14 #CatholicDocumentary #MysticalTheology #SoulSanctum`,
});

app.get('/st-john-of-the-cross', (_req, res) => {
  res.redirect(302, '/st-john-of-the-cross-reel');
});

app.get('/john-of-the-cross-reel', (_req, res) => {
  res.redirect(302, '/st-john-of-the-cross-reel');
});

registerStandaloneReelRoutes({
  slug: 'santarem-eucharistic-miracle-reel',
  mp4Name: 'santarem-eucharistic-miracle-reel.mp4',
  posterName: 'santarem-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Bleeding-Host-of-Santarem-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Bleeding-Host-of-Santarem-Cover.jpg',
  pageTitle: 'The Bleeding Host of Santarém (1247) — Eucharistic Miracle Documentary | Soul Sanctum',
  eyebrow: 'Soul Sanctum Eucharistic Miracle Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'The Bleeding Host of Santarém (1247)',
  summaryHtml: 'Three-minute contemplative documentary painted in <strong>Caravaggio chiaroscuro tenebrism</strong> and underscored by <strong>Tomaso Albinoni’s <em>Adagio in G Minor</em></strong> resolving into <strong>G. F. Handel’s radiant <em>Largo</em> in G Major (Jean-François Paillard Chamber Orchestra)</strong>—recounting Portugal’s renowned <strong>Eucharistic Miracle of Santarém</strong>: the parish Church of Saint Stephen, the consecrated Host bleeding through a linen veil, the luminous midnight cedar chest, beeswax shattered around a <strong>crystal ampulla</strong>, King Afonso IV’s 1346 royal inquiry, Caravaggio’s <em>Supper at Emmaus</em>, and eight centuries of adoration.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 06s • 28.9 MB)',
  ver: 5,
  caption: `The Bleeding Host of Santarém — Portugal’s Miracle of the Real Presence (1247)

“Every drop whispers one eternal truth: the Love hidden beneath frail bread is alive, wounded for us, and faithful forever.”

In thirteenth-century Santarém, above the Tagus River, a consecrated Host withdrawn secretly from the Parish Church of Saint Stephen began to bleed upon a linen veil—and shone through the midnight darkness inside a locked cedar trunk until repentant hearts fell to their knees in adoration.

In this Three-Minute Documentary:
• Santarém, Portugal (1247): From domestic sorrow and desperate counsel to the Parish Church of Saint Stephen
• Crimson Upon Linen & Midnight Light: The bleeding veil and beams of light pouring from a locked wooden chest
• Beeswax Into Crystal: The mold of beeswax later found shattered around a radiant crystal ampulla still preserved today
• Witness Across Centuries: King Afonso IV’s 1346 royal inquiry, Papal indulgences (including St. Pius V), and Bl. Carlo Acutis

Blessed be Jesus in the Most Holy Sacrament of the Altar.

Music: Tomaso Albinoni — Adagio in G Minor resolving into G. F. Handel — Largo (“Ombra mai fu”) in G Major (Jean-François Paillard Chamber Orchestra)

#Santarem #BleedingHost #EucharisticMiracle #RealPresence #BlessedSacrament #CatholicDocumentary #Caravaggio #Portugal #CarloAcutis #AlbinoniAdagio #HandelLargo #SoulSanctum`,
});

app.get('/santarem-reel', (_req, res) => {
  res.redirect(302, '/santarem-eucharistic-miracle-reel');
});

app.get('/bleeding-host-reel', (_req, res) => {
  res.redirect(302, '/santarem-eucharistic-miracle-reel');
});

app.get('/santarem-miracle-reel', (_req, res) => {
  res.redirect(302, '/santarem-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'ivorra-precious-blood-reel',
  mp4Name: 'ivorra-precious-blood-reel.mp4',
  posterName: 'ivorra-precious-blood-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Miracle-of-the-Precious-Blood-of-Ivorra-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Miracle-of-the-Precious-Blood-of-Ivorra-Cover.jpg',
  pageTitle: 'The Miracle of the Precious Blood of Ivorra (1010) — Lo Sant Dubte Documentary | Soul Sanctum',
  eyebrow: 'Soul Sanctum Eucharistic Miracle Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'The Precious Blood of Ivorra (1010)',
  summaryHtml: 'Three-minute contemplative documentary painted in <strong>Caravaggio chiaroscuro style</strong> and underscored by <strong>J. S. Bach’s Concerto for Violin &amp; Oboe in D Minor (BWV 1060R, Adagio)</strong> resolving into the triumphant <strong>G Major Baroque trumpet Chorale from Cantata BWV 75 (“Die Elenden sollen essen”)</strong>—recounting Spain’s oldest documented Eucharistic miracle (<em>Lo Sant Dubte</em>): Father Bernat Oliver’s secret doubt in Ivorra, the chalice overflowing with living crimson Blood, Saint Ermengol of Urgell’s inquiry, Pope Sergius IV’s Papal Bull in Rome, the 1426 silver reliquary, the 1663 Sanctuary of the Holy Doubt, and over a millennium of Easter joy.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 00s • 23.4 MB)',
  ver: 1,
  caption: `The Miracle of the Precious Blood of Ivorra — Lo Sant Dubte (AD 1010, Catalonia, Spain)

“What began in one priest’s silent struggle ended in an overflowing fountain of grace—proving Christ’s love lives upon every altar.”

In the year 1010, inside the stone parish church of Santa Maria in Ivorra, Catalonia, Father Bernat Oliver spoke the words of Consecration while wrestling with secret doubts about the Real Presence. Instantly, the wine in his chalice transformed into living crimson Blood, overflowing onto the white altar linen and stone floor as village women hurried forward with clean linen towels.

In this Three-Minute Documentary:
• Ivorra, Catalonia (AD 1010): Father Bernat Oliver’s quiet trial amid eleventh-century doubts
• Crimson Over the Chalice: Spain’s oldest documented Eucharistic miracle upon the altar of Santa Maria
• Episcopal & Papal Witness: Saint Ermengol of Urgell’s investigation and Pope Sergius IV’s Papal Bull in Rome
• Over a Millennium of Easter Joy: Sant Cugat, the 1426 Gothic silver reliquary, the 1663 Sanctuary of the Holy Doubt (Santuari del Sant Dubte), and the annual Festa del Sant Dubte every Second Sunday of Easter

Blessed be His Most Precious Blood.

Music: J. S. Bach — Concerto for Violin & Oboe in D Minor, BWV 1060R (Adagio) resolving into Cantata BWV 75 (“Die Elenden sollen essen”) Chorale in G Major (Jean-François Paillard Chamber Orchestra)

#PreciousBlood #Ivorra #LoSantDubte #EucharisticMiracle #RealPresence #BlessedSacrament #CatholicDocumentary #Caravaggio #Catalonia #SaintErmengol #JSBach #SoulSanctum`,
});

app.get('/ivorra-reel', (_req, res) => {
  res.redirect(302, '/ivorra-precious-blood-reel');
});

app.get('/ivorra-miracle-reel', (_req, res) => {
  res.redirect(302, '/ivorra-precious-blood-reel');
});

app.get('/sant-dubte-reel', (_req, res) => {
  res.redirect(302, '/ivorra-precious-blood-reel');
});

registerStandaloneReelRoutes({
  slug: 'avignon-parting-of-the-waters-reel',
  mp4Name: 'avignon-parting-of-the-waters-reel.mp4',
  posterName: 'avignon-parting-of-the-waters-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Parting-of-the-Waters-of-Avignon-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Parting-of-the-Waters-of-Avignon-Cover.jpg',
  pageTitle: 'The Parting of the Waters of Avignon (1433) — Eucharistic Miracle Documentary | Soul Sanctum',
  eyebrow: 'Soul Sanctum Eucharistic Miracle Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'The Parting of the Waters of Avignon (1433)',
  summaryHtml: 'Contemplative documentary painted in <strong>Caravaggio chiaroscuro style</strong> and underscored by <strong>G. F. Handel’s Concerto Grosso in B Minor (HWV 330, Aria)</strong> resolving into <strong>Johann Pachelbel’s radiant <em>Canon in D Major</em> (Jean-François Paillard Chamber Orchestra)</strong>—recounting the <strong>November 30, 1433 Eucharistic Miracle of Avignon</strong>: King Louis VIII’s 1226 founding of the Grey Penitents (<em>Pénitents Gris</em>), the great flood of the Rhône and Sorgue rivers, two brothers rowing by skiff to rescue the exposed Host, floodwaters six feet high parted like solid walls leaving a dry aisle to the altar, Nicolas Poussin’s <em>Crossing of the Red Sea</em>, and nearly six centuries of chanting the Canticle of Moses.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 17s • 27.2 MB)',
  ver: 2,
  caption: `The Parting of the Waters of Avignon — Miracle of the Chapel of the Holy Cross (November 30, 1433)

“For the Creator whom wind and flood obey still waits in humble love upon every Catholic altar.”

On November 30, 1433—the Feast of Saint Andrew—raging floodwaters from the Rhône and Sorgue rivers rose six feet high around the Chapel of the Holy Cross in Avignon, France, where the Grey Penitents (Pénitents Gris) kept perpetual Eucharistic adoration. When two brave brothers rowed by boat to rescue the exposed Blessed Sacrament, they found the floodwaters inside miraculously parted to the left and right like solid walls, leaving a bone-dry stone aisle straight to the untouched Host.

In this Documentary:
• Avignon, France (1226): King Louis VIII kneels barefoot in reparation and establishes the Confraternity of the Grey Penitents
• The Great Flood (November 1433): Swollen currents of the Rhône and Sorgue submerge Avignon six feet deep around the chapel
• By Skiff Through the Storm: Two Grey Penitents row by lantern light and witness the parted waters before the exposed Monstrance
• Nearly Six Centuries of Thanksgiving: Official archives of the Grey Penitents, the carved Venite Adoremus pediment, and the annual November 30 Canticle of Moses

O Sacrament Most Holy, O Sacrament Divine, all praise and all thanksgiving be every moment Thine.

Music: G. F. Handel — Concerto Grosso in B Minor, Op. 6 No. 12 (HWV 330, Aria) resolving into Johann Pachelbel — Canon in D Major (Jean-François Paillard Chamber Orchestra)

#Avignon #PartingOfTheWaters #EucharisticMiracle #GreyPenitents #PenitentsGris #RealPresence #BlessedSacrament #CatholicDocumentary #Caravaggio #PachelbelCanon #VeniteAdoremus #SoulSanctum`,
});

app.get('/avignon-reel', (_req, res) => {
  res.redirect(302, '/avignon-parting-of-the-waters-reel');
});

app.get('/avignon-miracle-reel', (_req, res) => {
  res.redirect(302, '/avignon-parting-of-the-waters-reel');
});

app.get('/parting-of-the-waters-reel', (_req, res) => {
  res.redirect(302, '/avignon-parting-of-the-waters-reel');
});

registerStandaloneReelRoutes({
  slug: 'assisi-eucharistic-miracle-reel',
  mp4Name: 'assisi-eucharistic-miracle-reel.mp4',
  posterName: 'assisi-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Assisi-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Assisi-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Assisi (1240) — Saint Clare at San Damiano Documentary | Soul Sanctum',
  eyebrow: 'Soul Sanctum Eucharistic Miracle Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Assisi (1240)',
  summaryHtml: 'Contemplative documentary painted in <strong>Caravaggio chiaroscuro style</strong> and underscored by <strong>Arcangelo Corelli’s Concerto Grosso in G Minor, Op. 6 No. 8 (<em>Grave</em>, I Musici)</strong> resolving into Corelli’s radiant <strong>G Major <em>Pastorale</em></strong>—recounting the <strong>September 1240 Eucharistic Miracle of Assisi</strong>: Emperor Frederick II’s Saracen mercenaries scaling the walls of San Damiano, a gravely ill Saint Clare rising to defend her cloistered sisters, the silver-and-ivory pyx speaking in a childlike voice (“<em>I will always protect you</em>”), the sudden rout of the invaders at the threshold, Thomas of Celano’s chronicle and Pope Alexander IV’s 1255 canonization, the June 1241 deliverance of Assisi from Vitale d’Aversa’s siege, and eight centuries of veneration at the Basilica of Santa Chiara and San Damiano.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 27s • 32.1 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Assisi — Saint Clare of Assisi at San Damiano (September 1240)

“When Saracen mercenaries scaled the convent walls, a frail, bedridden abbess met an army with no weapon at all—only Jesus Christ in the Blessed Sacrament.”

In September 1240, mercenary soldiers unleashed by Emperor Frederick II across the Valley of Spoleto threw scaling ladders against the quiet stone walls of San Damiano outside Assisi. Gravely ill yet unshaken in faith, Saint Clare had the silver-and-ivory pyx containing the Blessed Sacrament carried before her. Falling prostrate in tears, she heard a gentle, childlike voice answer from the Host: “I will always protect you.” Stepping to the open doorway and lifting the Blessed Sacrament toward the advancing troops, she watched the invaders recoil in sudden awe, tumble back over the walls, and flee into the night.

In this Documentary:
• Assisi in Peril (September 1240): Saracen mercenaries besiege the Poor Clares at the Convent of San Damiano
• Courage in Weakness: Gravely ill, Saint Clare rises from her pallet to defend her frightened sisters
• “I Will Always Protect You”: A childlike voice speaks from the silver-and-ivory pyx, routing the armed invaders at the threshold
• Witness of the Church & Second Deliverance: Sworn 1253 canonization testimonies, Thomas of Celano’s chronicle, the June 1241 deliverance of Assisi from Vitale d’Aversa, and eight centuries at the Basilica of Santa Chiara and San Damiano

O Sacrament most Holy, O Sacrament Divine, all praise and all thanksgiving be every moment Thine.

Music: Arcangelo Corelli — Concerto Grosso in G Minor, Op. 6 No. 8 (“Fatto per la notte di Natale” — Grave resolving into the G Major Pastorale, I Musici)

#Assisi #SaintClare #SantaChiara #SanDamiano #EucharisticMiracle #RealPresence #BlessedSacrament #CatholicDocumentary #Caravaggio #PoorClares #Corelli #SoulSanctum`,
});

app.get('/assisi-reel', (_req, res) => {
  res.redirect(302, '/assisi-eucharistic-miracle-reel');
});

app.get('/assisi-miracle-reel', (_req, res) => {
  res.redirect(302, '/assisi-eucharistic-miracle-reel');
});

app.get('/st-clare-assisi-reel', (_req, res) => {
  res.redirect(302, '/assisi-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'rimini-eucharistic-miracle-reel',
  mp4Name: 'rimini-eucharistic-miracle-reel.mp4',
  posterName: 'rimini-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Rimini-St-Anthony-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Rimini-St-Anthony-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Rimini (1227 AD) — St. Anthony of Padua & The Kneeling Mule | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Kneeling Mule of Rimini (1227 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>J. S. Bach’s <em>Jesu, Joy of Man’s Desiring</em> (BWV 147)</strong> and illustrated with museum masterpieces by <strong>Anthony van Dyck</strong>, <strong>Paolo Veronese</strong>, <strong>Murillo</strong>, <strong>Joseph Heintz the Younger</strong>, <strong>Donatello</strong>, and <strong>Caravaggio</strong>—recounting the <strong>1227 AD Miracle of Rimini</strong>: <strong>Saint Anthony of Padua</strong> confronting the skeptic <strong>Bonvillo</strong>, a mule starved for three full days that walked past fresh oats to kneel in humble adoration before the <strong>Blessed Sacrament</strong>, the octagonal <strong>Tempietto di Sant’Antonio</strong> on <strong>Piazza Tre Martiri</strong>, and a closing <strong>Prayer of Adoration</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 34s • 13.5 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Rimini (1227 AD) — Saint Anthony of Padua & The Kneeling Mule

“What happens when a man denies Christ’s Real Presence in the Eucharist—and a starving animal puts his disbelief to shame?”

In 1227, along Italy’s Adriatic coast in Rimini, a stubborn skeptic named Bonvillo publicly mocked the Real Presence of Christ in the Blessed Sacrament. To settle his debate with Saint Anthony of Padua, Bonvillo starved his mule for three full days—planning to set fresh, fragrant oats before the ravenous animal while Saint Anthony presented the consecrated Host.

Before a breathless crowd gathered on what is now Piazza Tre Martiri, the starving mule was released. Ignoring the fresh oats completely, the animal walked straight toward Saint Anthony, bowed its head, and bent its front knees to the ground in humble adoration before the Blessed Sacrament.

Overwhelmed with wonder, Bonvillo fell to his knees and returned to the Catholic faith. Two centuries later, Donatello immortalized this miracle in bronze on the high altar of the Basilica of Saint Anthony in Padua, while Rimini raised the octagonal Tempietto of Saint Anthony on the exact spot where the mule knelt.

Closing Prayer:
O Sacrament Most Holy, O Sacrament Divine, all praise and all thanksgiving be every moment Thine. Lord Jesus Christ, truly present in the Blessed Sacrament, grant us the humility to bow before You in faith, love, and adoration—through the intercession of Saint Anthony of Padua. Amen.

Music: J. S. Bach — Jesu, Joy of Man’s Desiring (BWV 147)

#EucharisticMiraclesOfTheWorld #MiracleOfRimini #StAnthonyOfPadua #KneelingMule #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #JSBach #SoulSanctum`,
});

app.get('/rimini-reel', (_req, res) => {
  res.redirect(302, '/rimini-eucharistic-miracle-reel');
});

app.get('/st-anthony-mule-reel', (_req, res) => {
  res.redirect(302, '/rimini-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'siena-incorrupt-hosts-reel',
  mp4Name: 'siena-incorrupt-hosts-reel.mp4',
  posterName: 'siena-incorrupt-hosts-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Perpetual-Incorrupt-Hosts-of-Siena-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Perpetual-Incorrupt-Hosts-of-Siena-Cover.jpg',
  pageTitle: 'The Perpetual Incorrupt Hosts of Siena (1730–Present) — Eucharistic Miracles of the World | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Perpetual Incorrupt Hosts of Siena (1730–Present)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Giovanni Pierluigi da Palestrina’s <em>O Sacrum Convivium</em></strong> and illustrated with authentic photography of Siena’s <strong>Basilica of San Francesco</strong>, the <strong>Chapel of the Sacred Particles</strong>, <strong>Santa Maria in Provenzano</strong>, <strong>Pietro Lorenzetti’s</strong> frescoes, and <strong>Raphael’s <em>Disputation of the Holy Sacrament</em></strong>—recounting the <strong>223 stolen Hosts of 1730</strong> preserved fresh and uncorrupted for nearly three centuries, verified by scientific commissions in 1914, 1922, 1950, and 1974, venerated by <strong>Pope Saint John Paul II</strong> (“It is the Presence!”), and concluding with a <strong>Prayer to the Real Presence</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 43s • 11.8 MB)',
  ver: 2,
  caption: `The Perpetual Incorrupt Hosts of Siena (1730–Present)

“Can 223 wafers of unleavened wheat bread stay completely fresh—without mold, without decay, without a single preservative—for nearly three hundred years?”

On August 14, 1730—the vigil of the Assumption—thieves broke into the Basilica of San Francesco in Siena, Italy, and stole a silver ciborium filled with consecrated Hosts. Three days later, a worshipper at the Church of Santa Maria in Provenzano noticed a white corner peeking from a dusty offering box: inside lay 223 of the stolen Hosts, intact amid cobwebs and coins.

Returned in tearful procession to San Francesco, the soiled Hosts were reverently placed in a ciborium so they might dissolve naturally as wheat bread always does. Instead, weeks turned to decades, and decades to centuries—the Sacred Particles remained wholly fresh, fragrant, and unblemished.

Independent scientific commissions in 1914, 1922, 1950, and 1974 (under physicist Professor Enrico Medi) confirmed the Hosts are chemically identical to freshly baked unleavened bread, defying every known law of organic decay. Kneeling before them in 1980, Pope Saint John Paul II proclaimed four immortal words: “It is the Presence!”

Closing Prayer:
Lord Jesus Christ, Bread of Life who abides with us forever in the Blessed Sacrament, renew our wonder before Your hidden Presence. Keep our hearts pure, steadfast, and incorrupt in Your love, now and until eternity. Amen.

Music: Giovanni Pierluigi da Palestrina — O Sacrum Convivium

#EucharisticMiraclesOfTheWorld #IncorruptHostsOfSiena #Siena #EucharisticMiracle #RealPresence #BlessedSacrament #StJohnPaulII #StCarloAcutis #Palestrina #CatholicDocumentary #SoulSanctum`,
});

app.get('/siena-reel', (_req, res) => {
  res.redirect(302, '/siena-incorrupt-hosts-reel');
});

app.get('/siena-eucharistic-miracle-reel', (_req, res) => {
  res.redirect(302, '/siena-incorrupt-hosts-reel');
});

registerStandaloneReelRoutes({
  slug: 'buenos-aires-eucharistic-miracle-reel',
  mp4Name: 'buenos-aires-eucharistic-miracle-reel.mp4',
  posterName: 'buenos-aires-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Buenos-Aires-1996-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Buenos-Aires-1996-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Buenos Aires (1996) — Living Human Heart Tissue | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Buenos Aires (1996)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> and illustrated with authentic photography of <strong>Parroquia Santa María</strong> and the <strong>Metropolitan Cathedral of Buenos Aires</strong> alongside museum masterpieces by <strong>Pompeo Batoni</strong>, <strong>Peter Paul Rubens</strong>, <strong>Diego Velázquez</strong>, and <strong>Juan de Juanes</strong>—recounting the <strong>August 1996 miracle</strong> overseen by <strong>Bishop Jorge Mario Bergoglio (Pope Francis)</strong>, blind forensic testing by <strong>Dr. Frederic Zugibe</strong> in New York revealing living left-ventricle human heart muscle with intact white blood cells and Type AB blood matching eighth-century Lanciano, and a closing <strong>Prayer to the Eucharistic Heart</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 33s • 12.4 MB)',
  ver: 3,
  caption: `The Eucharistic Miracle of Buenos Aires (1996) — Living Human Heart Tissue

“What did a world-renowned New York medical examiner discover when he tested a mysterious tissue sample—never told that it had once been a consecrated Communion Host?”

In August 1996, at Parroquia Santa María in Buenos Aires, Argentina, Father Alejandro Pezet was alerted to a discarded consecrated Host resting in a candlestick at the back of the church. Following liturgical norms, he placed it in water inside the tabernacle to dissolve. Eleven days later, he opened the tabernacle and found it transformed into a crimson, bloody fragment of muscular tissue.

Auxiliary Bishop Jorge Mario Bergoglio—the future Pope Francis—ordered the specimen professionally photographed, sealed in distilled water, and preserved for investigation. To ensure total objectivity, a sample was later sent blindly to New York laboratories without revealing its origin.

Chief Medical Examiner Dr. Frederic Zugibe’s forensic verdict astonished the world: the sample was genuine human heart muscle (myocardium) from the left ventricle, bearing signs of severe trauma and agony—and containing intact human white blood cells that normally disintegrate within minutes outside a living body, proving the heart tissue was alive when examined, carrying Type AB blood identical to the eighth-century Miracle of Lanciano.

Closing Prayer:
Ave Verum Corpus—Hail, True Body, pierced for our salvation. Lord Jesus, whose living Heart beats for us in the Blessed Sacrament, heal our unbelief, draw us close to Your altar, and make our hearts burn with love for You. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus, K. 618

#EucharisticMiraclesOfTheWorld #BuenosAiresMiracle #EucharisticMiracle #RealPresence #BlessedSacrament #SacredHeart #StCarloAcutis #Mozart #AveVerumCorpus #CatholicDocumentary #SoulSanctum`,
});

app.get('/buenos-aires-reel', (_req, res) => {
  res.redirect(302, '/buenos-aires-eucharistic-miracle-reel');
});

app.get('/buenos-aires-miracle-reel', (_req, res) => {
  res.redirect(302, '/buenos-aires-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'amsterdam-eucharistic-miracle-reel',
  mp4Name: 'amsterdam-eucharistic-miracle-reel.mp4',
  posterName: 'amsterdam-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Amsterdam-1345-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Amsterdam-1345-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Amsterdam (1345) — The Fireproof Host & Stille Omgang | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Amsterdam (1345)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> and illustrated with 16th-century paintings from the <strong>Amsterdam Museum</strong> (including <strong>Jacob Cornelisz. van Oostsanen</strong>), <strong>Emanuel de Witte’s</strong> <em>Oude Kerk</em>, and authentic photography of the <strong>Begijnhof Chapel</strong> and the <strong>Stille Omgang</strong>—recounting the <strong>March 15, 1345 miracle</strong> on Kalverstraat where the consecrated Host emerged cool and untouched from a roaring hearth, returned three times from the <strong>Oude Kerk</strong>, was authenticated by <strong>Bishop Jan van Arkel of Utrecht</strong>, and inspired Amsterdam’s annual midnight <strong>Silent Procession</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 55s • 16.4 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Amsterdam (1345) — The Fireproof Host & The Midnight Silent Walk

“What happened in medieval Amsterdam when a consecrated Communion Host was cast into a roaring fireplace—and emerged hours later glowing white and completely untouched by the flames?”

On March 15, 1345, a gravely ill merchant on Kalverstraat received Holy Communion and fell violently sick. Following medieval Church custom meant to prevent profanation, his caretaker emptied the basin into the blazing hearth. The next morning, the Sacred Host floated snowy white and intact above the coals—cool to the touch as she lifted it barehanded without a burn.

Twice the parish priest carried the Host secretly back to the Oude Kerk (Old Church), yet each morning it had mysteriously returned to the humble chest on Kalverstraat. After thorough inquiry, Bishop Jan van Arkel of Utrecht formally authenticated the miracle in 1346, and the home became the renowned Chapel of the Heilige Stede (Holy Place).

Even after public Catholic worship was outlawed in 1578, faithful women at the hidden Begijnhof Chapel kept devotion alive—giving birth to the Stille Omgang (Silent Walk), which still draws thousands through midnight Amsterdam every March in silent adoration.

Closing Prayer:
Lord Jesus Christ, whom earthly fire could never consume, kindle in our hearts an unquenchable love for Your presence in the Blessed Sacrament. Teach us to walk faithfully with You in quiet adoration, every day of our lives. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #MiracleOfAmsterdam #StilleOmgang #EucharisticMiracle #RealPresence #BlessedSacrament #Begijnhof #StCarloAcutis #Faure #CatholicDocumentary #SoulSanctum`,
});

app.get('/amsterdam-reel', (_req, res) => {
  res.redirect(302, '/amsterdam-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'turin-eucharistic-miracle-reel',
  mp4Name: 'turin-eucharistic-miracle-reel.mp4',
  posterName: 'turin-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Turin-1453-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Turin-1453-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Turin (1453) — The Rising Host & Basilica of Corpus Domini | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Turin (1453)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gregorio Allegri’s <em>Miserere mei, Deus</em></strong> and illustrated with museum masterpieces from the <strong>Metropolitan Museum of Art</strong>, <strong>Peter Paul Rubens</strong>, <strong>Francisco de Herrera II</strong>, and authentic photography of <strong>Forte di Exilles</strong> and Turin’s Baroque <strong>Basilica of Corpus Domini</strong>—recounting the <strong>June 6, 1453 miracle</strong> in which a stolen silver monstrance burst free from a fallen mule’s saddlebag in Piazza San Silvestro, leaving the Sacred Host blazing radiantly in midair until it descended softly into the golden chalice held aloft by <strong>Bishop Ludovico di Romagnano</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 53s • 16.3 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Turin (1453) — The Stolen Monstrance & The Host Blazing in the Sky

“What happened in a crowded Italian square in 1453 when a stolen silver monstrance burst free from a mule’s saddlebag—and the consecrated Host rose blazing into the sky like a second sun?”

On June 6, 1453, amid warfare between the Duchy of Savoy and France, two soldiers pillaged the Alpine town of Exilles in Piedmont and stole a silver monstrance containing the consecrated Host, stuffing it into a sack lashed to a pack mule.

Entering Turin’s marketplace near the Church of San Silvestro, the mule stumbled and fell flat onto the cobblestones. Suddenly the ropes snapped, the sack tore open, and the monstrance lifted cleanly into the air. While the silver vessel drifted gently back to earth, the Sacred Host stayed hovering high above the square, streaming dazzling rays of light.

Hurrying barefoot in solemn procession, Bishop Ludovico di Romagnano knelt holding aloft a golden chalice and prayed the words of Emmaus: “Stay with us, Lord.” At once, the radiant Host glided softly down into the chalice. Today, the magnificent Baroque Basilica of Corpus Domini stands on the exact cobblestones of the miracle.

Closing Prayer:
Lord Jesus Christ, radiant Sun of Justice enthroned in the Blessed Sacrament, stay with us as You remained over Turin. Lift our eyes from earthly shadows to Your altar, and reign forever in our hearts. Amen.

Music: Gregorio Allegri — Miserere mei, Deus

#EucharisticMiraclesOfTheWorld #MiracleOfTurin #CorpusDomini #EucharisticMiracle #RealPresence #BlessedSacrament #Turin #StCarloAcutis #Allegri #CatholicDocumentary #SoulSanctum`,
});

app.get('/turin-reel', (_req, res) => {
  res.redirect(302, '/turin-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'sokolka-eucharistic-miracle-reel',
  mp4Name: 'sokolka-eucharistic-miracle-reel.mp4',
  posterName: 'sokolka-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Sokolka-2008-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Sokolka-2008-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Sokółka (2008) — Living Heart Tissue Under Electron Microscopy | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Sokółka (2008)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Sergei Rachmaninov’s <em>Blagosloven jesi, Gospodi</em></strong> and illustrated with museum masterpieces by <strong>Juan de Juanes</strong>, <strong>Caravaggio</strong>, and <strong>Peter Paul Rubens</strong> alongside authentic photography of <strong>Saint Anthony of Padua Church in Sokółka</strong> and the <strong>Archcathedral Basilica of Białystok</strong>—recounting the <strong>October 12, 2008 miracle</strong> overseen by <strong>Archbishop Edward Ozorowski</strong>, where independent electron microscopy by <strong>Prof. Maria Sobaniec-Łotowska</strong> and <strong>Prof. Stanisław Sulkowski</strong> revealed human heart muscle in mortal agony inseparably interwoven with the unleavened Host.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 55s • 16.2 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Sokółka (2008) — Living Human Heart Tissue Fused With the Sacred Host

“When two independent Polish pathology professors examined a crimson spot on a dropped Communion Host under an electron microscope, what made both scientists testify that no human hand could ever fake it?”

On Sunday, October 12, 2008, during Holy Mass at the Church of Saint Anthony of Padua in Sokółka, Poland, a consecrated Host slipped onto the floor. Following Church law, Father Jacek Ingielewicz placed it in a water-filled vessel, which sacristan Sister Julia Dubowska locked inside the parish safe to dissolve naturally.

One week later, Sister Julia opened the safe to a fragrance of fresh unleavened bread—and a vivid crimson stain resembling living tissue blooming at the center of the Host. Archbishop Edward Ozorowski ordered a sample submitted independently to two eminent histopathologists at the Medical University of Białystok.

Under optical and electron microscopes, Professor Maria Sobaniec-Łotowska and Professor Stanisław Sulkowski independently concluded the substance was genuine human heart muscle (myocardium) showing the trauma of a person in mortal agony—with the living cardiac fibers organically interwoven into the starch structure of the bread, a fusion impossible to counterfeit by any known human science.

Closing Prayer:
Lord Jesus Christ, whose Sacred Heart is mysteriously present beneath the humble veil of bread in the Blessed Sacrament, deepen our faith when we kneel before Your altar, and unite our hearts inseparably to Yours. Amen.

Music: Sergei Rachmaninov — Blagosloven jesi, Gospodi (All-Night Vigil)

#EucharisticMiraclesOfTheWorld #MiracleOfSokolka #Sokolka #EucharisticMiracle #RealPresence #BlessedSacrament #SacredHeart #Poland #StCarloAcutis #Rachmaninov #CatholicDocumentary #SoulSanctum`,
});

app.get('/sokolka-reel', (_req, res) => {
  res.redirect(302, '/sokolka-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'cascia-eucharistic-miracle-reel',
  mp4Name: 'cascia-eucharistic-miracle-reel.mp4',
  posterName: 'cascia-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Cascia-1330-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Cascia-1330-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Cascia (1330) — The Bleeding Host in the Breviary | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Cascia (1330)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Tomás Luis de Victoria’s <em>Seniores Populi</em></strong> and illustrated with museum masterpieces by <strong>Giovanni Bellini</strong>, <strong>El Greco</strong>, and <strong>Pedro Antonio Fresquis</strong> alongside authentic photography of the <strong>Basilica of Saint Rita of Cascia</strong>—recounting the <strong>1330 AD miracle</strong> in which a consecrated Host carelessly slipped inside a priest’s breviary turned to living crimson Blood soaking both pages with the faint profile of a suffering human face, preserved by <strong>Blessed Simon Fidati of Cascia</strong> and venerated by <strong>Saint Rita of Cascia</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 55s • 13.6 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Cascia (1330) — The Bleeding Host in the Breviary

“Why did a careless fourteenth-century priest open his leather-bound prayer book in terror—only to find a consecrated Communion Host turned to living Blood, staining two pages with the unmistakable silhouette of a suffering human face?”

In 1330 near Siena, Italy, a priest called to bring Viaticum to a dying peasant neglected his pyx and slipped the consecrated Host casually between the parchment leaves of his breviary. Opening the book at the sickbed, he froze in horror: the white bread had turned into fresh crimson Blood soaking straight through both facing pages.

Overcome with remorse, he hurried to the Augustinian convent in Siena and confessed to Blessed Simon Fidati of Cascia, who preserved the two bloodstained leaves and brought one home to Cascia in Umbria. Over the centuries, photographic studies revealed the faint profile of a sorrowful human face within the crimson mark—venerated by Saint Rita of Cascia herself and enshrined since 1930 in the Basilica of Saint Rita.

Closing Prayer:
Lord Jesus Christ, forgive every moment we have approached Your altar with haste or coldness. Awaken in us deep awe before Your Precious Blood in the Blessed Sacrament, and grant us hearts burning with gratitude and love. Amen.

Music: Tomás Luis de Victoria — Seniores Populi

#EucharisticMiraclesOfTheWorld #MiracleOfCascia #StRitaOfCascia #BlessedSimonFidati #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #Victoria #CatholicDocumentary #SoulSanctum`,
});

app.get('/cascia-reel', (_req, res) => {
  res.redirect(302, '/cascia-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'faverney-eucharistic-miracle-reel',
  mp4Name: 'faverney-eucharistic-miracle-reel.mp4',
  posterName: 'faverney-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Faverney-1608-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Faverney-1608-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Faverney (1608) — 33 Hours Suspended Above the Flames | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Faverney (1608)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Hermann Contract’s <em>Salve Regina</em></strong> (sung by <em>Les Petits Chanteurs de Passy</em>) and illustrated with museum masterpieces by <strong>Titian</strong>, <strong>Raphael</strong>, and <strong>Giandomenico Tiepolo</strong> alongside authentic photography of the <strong>Abbey of Notre-Dame de Faverney</strong>—recounting the <strong>Pentecost 1608 miracle</strong> in Franche-Comté where a crystal-and-silver reliquary holding two consecrated Hosts hovered untouched in empty midair above charred altar ashes for <strong>33 continuous hours</strong> before gliding softly onto the corporal during <strong>Father Nicolas Aubry’s</strong> Mass.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 10s • 14.7 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Faverney (1608) — Thirty-Three Hours Suspended Above the Pentecost Flames

“When an overnight fire reduced a French abbey’s wooden altar to smoking ash on Pentecost 1608, what kept a silver-and-glass reliquary holding two consecrated Hosts floating untouched in midair for thirty-three straight hours?”

On Pentecost Eve, May 25, 1608, at the Benedictine Abbey of Notre-Dame de Faverney in Franche-Comté, eastern France, vigil lamps ignited the wooden repository altar overnight. At dawn, monks rushed through choking smoke to find the altar and stone slab collapsed in charred ruin—yet several feet above the smoldering embers, suspended upright in empty midair and touching nothing, hung the crystal-and-silver reliquary with both Sacred Hosts snowy white and utterly unscathed.

For thirty-three continuous hours, thousands of villagers, magistrates, Capuchin friars, and priests walked completely around the floating vessel to confirm no hidden wire held it. On Pentecost Tuesday morning, May 27, at the exact instant Father Nicolas Aubry raised the Host at the Elevation of Mass beneath it, the miraculous reliquary softly descended upright onto the altar corporal.

Closing Prayer:
Lord Jesus Christ, sovereign over fire, gravity, and every trial of this world, uphold our faith as You upheld the Sacred Hosts of Faverney. Descend gently into our hearts whenever we receive You in the Blessed Sacrament. Amen.

Music: Hermann Contract — Salve Regina (Les Petits Chanteurs de Passy)

#EucharisticMiraclesOfTheWorld #MiracleOfFaverney #Pentecost #EucharisticMiracle #RealPresence #BlessedSacrament #France #StCarloAcutis #SalveRegina #CatholicDocumentary #SoulSanctum`,
});

app.get('/faverney-reel', (_req, res) => {
  res.redirect(302, '/faverney-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'tixtla-eucharistic-miracle-reel',
  mp4Name: 'tixtla-eucharistic-miracle-reel.mp4',
  posterName: 'tixtla-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Tixtla-2006-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Tixtla-2006-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Tixtla (2006) — Blood Welling From Within the Host | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Tixtla (2006)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Orlando di Lasso’s <em>Tristis Est Anima Mea</em></strong> and illustrated with <strong>El Greco’s</strong> <em>Christ on the Cross</em> alongside authentic photography of <strong>Parroquia San Martín de Tours in Tixtla</strong>, <strong>Chilpancingo Cathedral</strong>, and Mexico’s <strong>Sagrario Metropolitano</strong>—recounting the <strong>October 21, 2006 miracle</strong> led by <strong>Bishop Alejo Zavala Castro</strong> and forensic coordinator <strong>Dr. Ricardo Castañón Gómez</strong>, confirming living Type AB human heart myocardium with blood welling outward from inside the Host itself.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 01s • 14.0 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Tixtla (2006) — Living Blood Welling From Inside a Consecrated Host

“What happened during a quiet parish retreat in southern Mexico in 2006 when a consecrated Communion Host suddenly began weeping fresh crimson Blood from the inside out—defying every natural law tested by modern forensic labs?”

On October 21, 2006, during a spiritual retreat at the Parish of San Martín de Tours in Tixtla, Guerrero, Mexico—celebrated by pastor Father Leopoldo Roque and Father Raymundo Reyna Esteban—a religious sister distributing Holy Communion looked down into her ciborium in tears as a consecrated Host began exuding a glistening reddish substance.

Commissioned by Bishop Alejo Zavala Castro of Chilpancingo-Chilapa, international forensic teams coordinated by Dr. Ricardo Castañón Gómez spent three years (2009–2012) examining the Host across four nations. Their verdict astonished the Church: genuine living human heart muscle (myocardium) bearing trauma and intact white blood cells, paired with Type AB human blood—matching Lanciano and Buenos Aires—that had welled outward from inside the wafer itself, making human tampering physically impossible. Officially recognized by Bishop Zavala Castro on October 12, 2013.

Closing Prayer:
Lord Jesus Christ, whose living Blood welled forth from within the humble Host of Tixtla, heal the hardness of our hearts. Grant us unwavering faith in Your Real Presence in the Blessed Sacrament, today and forever. Amen.

Music: Orlando di Lasso — Tristis Est Anima Mea

#EucharisticMiraclesOfTheWorld #MiracleOfTixtla #Tixtla #EucharisticMiracle #RealPresence #BlessedSacrament #SacredHeart #Mexico #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/tixtla-reel', (_req, res) => {
  res.redirect(302, '/tixtla-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'daroca-eucharistic-miracle-reel',
  mp4Name: 'daroca-eucharistic-miracle-reel.mp4',
  posterName: 'daroca-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Daroca-1239-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Daroca-1239-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Daroca (1239) — Six Bleeding Hosts in a Battlefield Corporal | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Daroca (1239)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Orlando di Lasso’s <em>Lamentatio Prima</em></strong> and illustrated with authentic photography of the <strong>Basilica of Santa María de los Sagrados Corporales</strong> and medieval fortress ruins of <strong>Daroca, Aragon, Spain</strong>—recounting the <strong>February 24, 1239 miracle</strong> near Chío and Luchente where six consecrated Hosts hidden beneath a boulder by <strong>Father Mateo Martínez</strong> turned to living crimson Blood soaking the altar corporal, before an unguided white mule carried the relic 200 miles straight to the gates of Daroca.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 09s • 13.7 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Daroca (1239) — Six Bleeding Hosts Sealed in a Battlefield Corporal

“Moments before an outnumbered Christian army faced a surprise ambush in thirteenth-century Spain, a priest hid six consecrated Hosts inside a folded linen corporal beneath a boulder. When he unfolded the cloth after battle, what made hardened captains fall to their knees weeping?”

On February 24, 1239, near the fortress of Chío in Luchente, Spain, six Aragonese captains knelt for Mass celebrated by Father Mateo Martínez when enemy raiders suddenly ambushed the camp. Refusing to leave the Blessed Sacrament to profanation, Father Martínez wrapped the six consecrated Hosts inside the white linen corporal and hid them beneath a flat hillside stone.

After repelling the attack, Father Martínez unfolded the linen before the returning captains—and every soldier wept in awe: all six Hosts had turned into living crimson Blood soaking deeply into the woven cloth. To settle which town should safeguard the relic, they placed it on an untamed white mule never ridden before; for twelve days it walked over 200 miles straight to the gates of Daroca, where it knelt before San Marcos and died. Nearly 800 years later, the bloodstained Sacred Corporals remain venerated in Daroca’s Basilica of Santa María.

Closing Prayer:
Lord Jesus Christ, whose Precious Blood stained the corporal of Daroca as a banner of victory and mercy, be our strength in every spiritual battle. Draw our hearts to Your altar in the Blessed Sacrament, now and forever. Amen.

Music: Orlando di Lasso — Lamentatio Prima

#EucharisticMiraclesOfTheWorld #MiracleOfDaroca #SagradosCorporales #Daroca #EucharisticMiracle #RealPresence #BlessedSacrament #Spain #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/daroca-reel', (_req, res) => {
  res.redirect(302, '/daroca-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'tumaco-eucharistic-miracle-reel',
  mp4Name: 'tumaco-eucharistic-miracle-reel.mp4',
  posterName: 'tumaco-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Tumaco-1906-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Tumaco-1906-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Tumaco (1906) — The Host That Halted a Tsunami | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Tumaco (1906)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> and illustrated with museum masterpieces by <strong>Rembrandt</strong>, <strong>Ivan Aivazovsky</strong>, <strong>Francisco de Herrera II</strong>, and authentic photography of the Pacific shoreline of <strong>Tumaco, Colombia</strong>—recounting the <strong>January 31, 1906 miracle</strong> following the 8.8-magnitude earthquake when <strong>Father Gerardo Larrondo</strong> and <strong>Father Julián Moreno</strong> marched into the surf holding up the Blessed Sacrament and traced the Sign of the Cross, halting a towering tsunami dead in its tracks.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 56s • 12.8 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Tumaco (1906) — When the Blessed Sacrament Halted a Catastrophic Tsunami

“When a catastrophic 8.8-magnitude earthquake sent a towering wall of ocean roaring toward a defenseless Colombian island in 1906, what happened the instant a parish priest walked straight into the surf holding up the Blessed Sacrament?”

On January 31, 1906, one of the strongest earthquakes ever recorded struck off Colombia and Ecuador. On the flat, low-lying island of Tumaco in Nariño, the Pacific Ocean drained backward nearly a mile—the terrifying sign of an incoming tsunami.

With no high ground anywhere, weeping townspeople begged pastor Father Gerardo Larrondo and Father Julián Moreno to lead a procession with the Eucharist. Stepping straight into the waist-deep surf as a monstrous black wall of water thundered toward the island, Father Larrondo raised the golden monstrance high and traced the Sign of the Cross directly against the wave. Before hundreds of eyewitnesses, the towering tsunami halted instantaneously, broke harmlessly, and rolled calmly back to sea—sparing every single life in Tumaco.

Closing Prayer:
Lord Jesus Christ, whom wind and sea obey in the Blessed Sacrament, be our refuge whenever storms rise around us. Calm our fears with Your living Presence, and anchor our souls forever in Your peace. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus, K. 618

#EucharisticMiraclesOfTheWorld #MiracleOfTumaco #Tumaco #Colombia #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #Mozart #AveVerumCorpus #CatholicDocumentary #SoulSanctum`,
});

app.get('/tumaco-reel', (_req, res) => {
  res.redirect(302, '/tumaco-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'chirattakonam-eucharistic-miracle-reel',
  mp4Name: 'chirattakonam-eucharistic-miracle-reel.mp4',
  posterName: 'chirattakonam-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Chirattakonam-2001-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Chirattakonam-2001-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Chirattakonam (2001) — Face of Christ on the Host | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Chirattakonam (2001)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Orlando di Lasso’s <em>Ecce Vidimus</em></strong> and illustrated with museum masterpieces by <strong>Guido Reni</strong>, <strong>Bartolomé Esteban Murillo</strong>, and <strong>El Greco</strong> alongside authentic photography of <strong>Syro-Malankara and Kerala sanctuaries</strong>—recounting the <strong>April–May 2001 miracle</strong> at Saint Mary’s Parish in <strong>Chirattakonam, Kerala, India</strong>, where three crimson marks on the exposed Host during <strong>Father Johnson Karoor’s</strong> adoration coalesced into the unmistakable Face of the Crowned Christ, inspected by <strong>Archbishop Cyril Mar Baselios</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 03s • 13.3 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Chirattakonam (2001) — The Face of the Crowned Christ Appearing on the Sacred Host

“During morning Eucharistic Adoration in southern India in May 2001, why did an entire parish fall to their knees in hushed awe as three crimson drops on the exposed Host gradually formed the unmistakable Face of Christ crowned with thorns?”

On April 28, 2001, at Saint Mary’s Syro-Malankara Catholic Church in Chirattakonam, Kerala, India, three distinct red marks suddenly appeared on the consecrated Host exposed in the monstrance during a Saint Jude novena led by Father Johnson Karoor.

One week later, on May 5, 2001, Father Karoor opened the tabernacle after morning Mass and froze in trembling astonishment: the crimson stains had transformed into the clear, unmistakable likeness of a bearded human Face crowned with thorns. Photographed before the weeping congregation and inspected personally by Major Archbishop Cyril Mar Baselios of Trivandrum, the miraculous Host continues to draw pilgrims across Asia.

Closing Prayer:
Lord Jesus Christ, who revealed Your suffering, merciful Face upon the Sacred Host of Chirattakonam, open the eyes of our hearts to recognize You in the Blessed Sacrament, and transform our lives in Your likeness. Amen.

Music: Orlando di Lasso — Ecce Vidimus

#EucharisticMiraclesOfTheWorld #MiracleOfChirattakonam #Chirattakonam #Kerala #India #SyroMalankara #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/chirattakonam-reel', (_req, res) => {
  res.redirect(302, '/chirattakonam-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'seefeld-eucharistic-miracle-reel',
  mp4Name: 'seefeld-eucharistic-miracle-reel.mp4',
  posterName: 'seefeld-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Seefeld-1384-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Seefeld-1384-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Seefeld (1384) — The Proud Knight & Melting Stone Floor | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Seefeld (1384)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Johann Sebastian Bach’s <em>Jesu, Joy of Man’s Desiring</em></strong> and illustrated with museum masterpieces by <strong>Titian</strong>, <strong>Rembrandt</strong>, and <strong>Bartolomé Esteban Murillo</strong> alongside authentic photography of <strong>Saint Oswald’s Church in Seefeld</strong> and <strong>Stams Abbey in Tyrol</strong>—recounting the <strong>Holy Thursday 1384 miracle</strong> in which proud armored knight <strong>Oswald Milser</strong> demanded the celebrant’s large Host and began sinking into the stone floor until the bleeding Host was removed and he entered the Cistercian monastery in lifelong penance.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 48s • 12.2 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Seefeld (1384) — The Proud Knight & The Melting Stone Floor

“On Holy Thursday in the Tyrolean Alps in 1384, why did the solid stone floor of Saint Oswald’s Church suddenly turn soft like melting wax beneath the boots of an arrogant armored knight the instant he received Holy Communion?”

On March 25, 1384, in Seefeld, Austria, proud knight Oswald Milser marched up to the altar in full armor with armed guards and intimidated the priest into giving him the large Host reserved for the celebrant. The moment the Sacred Host touched his tongue, the stone pavement gave way beneath his feet—leaving deep impressions in the stone and his handprint embedded in the altar rim as he clung for mercy.

Once the priest retrieved the Host, which appeared stained red as blood, Milser rose weeping in repentance, laid down his weapons, and lived out his remaining years in humble penance at the Cistercian Abbey of Stams. Both the bleeding Host and the sunken stone floor remain venerated in Seefeld more than six centuries later.

Closing Prayer:
Lord Jesus Christ, meek and humble of heart in the Blessed Sacrament, strip away every trace of pride from our souls. Grant that we may always approach Your altar with reverence, repentance, and grateful love. Amen.

Music: Johann Sebastian Bach — Jesu, Joy of Man’s Desiring (BWV 147)

#EucharisticMiraclesOfTheWorld #MiracleOfSeefeld #Seefeld #Tyrol #Austria #StOswald #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/seefeld-reel', (_req, res) => {
  res.redirect(302, '/seefeld-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'betania-eucharistic-miracle-reel',
  mp4Name: 'betania-eucharistic-miracle-reel.mp4',
  posterName: 'betania-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Betania-1991-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Betania-1991-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Betania (1991) — The Bleeding Host of the Immaculate Conception | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Betania (1991)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Georg Philipp Telemann’s <em>Missa</em></strong> and illustrated with museum masterpieces by <strong>Bartolomé Esteban Murillo</strong>, <strong>Peter Paul Rubens</strong>, and <strong>El Greco</strong> alongside authentic sanctuary photography from <strong>Venezuela</strong>—recounting the <strong>December 8, 1991 miracle</strong> at the Marian Sanctuary of <strong>Betania</strong>, where a consecrated Host broke during <strong>Father Otty Ossa Aristizábal’s</strong> midnight Mass and began exuding fresh <strong>Type AB human blood</strong>, confirmed by independent laboratories in <strong>Caracas</strong> and approved by <strong>Bishop Pío Bello Ricardo</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 56s • 12.8 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Betania (1991) — The Bleeding Host of the Feast of the Immaculate Conception

“At midnight Mass in Venezuela on the Feast of the Immaculate Conception in 1991, why did a consecrated Host suddenly exude fresh Type AB human blood—later filmed still pulsing and glowing years afterward?”

On December 8, 1991, at the Sanctuary of Betania near Caracas, Father Otty Ossa Aristizábal broke the large Host at midnight Mass and saw a crimson stain spreading across one fragment. Confirming he had no cut on his hands, he entrusted the Host the very next morning to Bishop Pío Bello Ricardo of Los Teques, a Jesuit theologian and psychologist.

Forensic testing in Caracas confirmed genuine Type AB human blood—different from the priest’s own blood type, and matching the blood type found at Lanciano and on the Shroud of Turin. Officially approved by the diocese and preserved at the Convent of the Augustinian Recollect Sisters in Los Teques, the miraculous Host has even been witnessed visibly bleeding again during pilgrimage Masses.

Closing Prayer:
Lord Jesus Christ, who through the intercession of Your Immaculate Mother manifested Your living Precious Blood at Betania, awaken in our hearts an unshakable faith in Your Real Presence in the Blessed Sacrament. Amen.

Music: Georg Philipp Telemann — Missa

#EucharisticMiraclesOfTheWorld #MiracleOfBetania #Betania #LosTeques #Venezuela #ImmaculateConception #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/betania-reel', (_req, res) => {
  res.redirect(302, '/betania-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'legnica-eucharistic-miracle-reel',
  mp4Name: 'legnica-eucharistic-miracle-reel.mp4',
  posterName: 'legnica-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Legnica-2013-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Legnica-2013-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Legnica (2013) — Christmas Day Heart Tissue Confirmed by Forensic Medicine | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Legnica (2013)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Orlando di Lasso’s <em>Lamentatio Secunda</em></strong> and illustrated with museum masterpieces by <strong>Gerard van Honthorst</strong>, <strong>Caravaggio</strong>, and <strong>Bartolomé Esteban Murillo</strong> alongside authentic photography of <strong>Saint Hyacinth’s Church in Legnica, Poland</strong>—recounting the <strong>Christmas Day 2013 miracle</strong> in which a dropped Host placed in water turned partially crimson and was independently identified by forensic medicine departments in <strong>Wrocław</strong> and <strong>Szczecin</strong> as fragmented human heart muscle tissue showing signs of severe agony, approved for veneration by <strong>Bishop Zbigniew Kiernikowski</strong> in 2016.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 50s • 12.3 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Legnica (2013) — Christmas Day Heart Tissue Confirmed by Forensic Medicine

“On Christmas Day 2013 in southwestern Poland, why did two independent university departments of forensic medicine identify microscopic fragments from a dropped Communion Host as human heart muscle undergoing severe agony?”

During Christmas Mass on December 25, 2013, at Saint Hyacinth’s Church in Legnica, Poland, a consecrated Host fell to the floor and was reverently placed in a vessel of water to dissolve. Instead of dissolving completely, a vivid crimson substance formed on the Host.

Bishop Stefan Cichy convened a commission, and in February 2014 samples were sent for blind histopathological examination at the Department of Forensic Medicine in Wrocław and the Pomeranian Medical University in Szczecin. Both laboratories reported striated heart muscle tissue displaying alterations characteristic of intense agony, with fragmented fibers interwoven with the Host. After consulting the Vatican, Bishop Zbigniew Kiernikowski formally approved the relic for public veneration in April 2016.

Closing Prayer:
Lord Jesus Christ, born at Bethlehem and still offering Your living Heart upon our altars at Legnica, let every reception of Holy Communion unite our hearts forever to Your suffering, merciful love. Amen.

Music: Orlando di Lasso — Lamentatio Secunda

#EucharisticMiraclesOfTheWorld #MiracleOfLegnica #Legnica #Poland #StHyacinth #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/legnica-reel', (_req, res) => {
  res.redirect(302, '/legnica-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'ferrara-eucharistic-miracle-reel',
  mp4Name: 'ferrara-eucharistic-miracle-reel.mp4',
  posterName: 'ferrara-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Ferrara-1171-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Ferrara-1171-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Ferrara (1171) — The Bleeding Host on the Vault of Santa Maria in Vado | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Ferrara (1171)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Thomas Tallis’s <em>Videte Miraculum</em></strong> and illustrated with museum masterpieces by <strong>Jacopo Tintoretto</strong>, <strong>Bartolomé Esteban Murillo</strong>, <strong>Raphael</strong>, and <strong>Peter Paul Rubens</strong> alongside authentic photography of the <strong>Basilica of Santa Maria in Vado</strong> and the <strong>Tempietto of the Precious Blood in Ferrara</strong>—recounting the <strong>Easter Sunday 1171 miracle</strong> in which a broken Host in the hands of <strong>Father Pietro da Verona</strong> sent a stream of living Blood onto the stone vault high above the altar, confirmed by <strong>Bishop Amato of Ferrara</strong> and <strong>Archbishop Gherardo of Ravenna</strong> and still visible more than 850 years later.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 34s • 10.5 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Ferrara (1171) — The Bleeding Host on the Vault of Santa Maria in Vado

“On Easter Sunday in northern Italy in 1171, why did a stream of living Blood burst upward from a broken Communion Host and stain the stone vault high above the altar, where it remains visible more than 850 years later?”

On Easter Sunday, March 28, 1171, inside the ancient Basilica of Santa Maria in Vado in Ferrara, Prior Father Pietro da Verona—assisted by Fathers Bono, Leonardo, and Aimone—broke the consecrated Host while wrestling secretly with doubt. Instantly, a powerful jet of living Blood surged upward, staining the vaulted stone ceiling before the weeping Easter congregation.

Immediately verified by Bishop Amato of Ferrara and Archbishop Gherardo of Ravenna, the miraculous vault was later enshrined inside the monumental Renaissance Tempietto of the Precious Blood, where pilgrims from around the world still climb the stairs to behold the crimson stains more than eight centuries later.

Closing Prayer:
Lord Jesus Christ, who answered human doubt with the living outpouring of Your Precious Blood at Ferrara, heal our unbelief and kindle in our hearts an ardent love for Your Real Presence in the Blessed Sacrament. Amen.

Music: Thomas Tallis — Videte Miraculum (The Tudor Consort)

#EucharisticMiraclesOfTheWorld #MiracleOfFerrara #Ferrara #SantaMariaInVado #Italy #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/ferrara-reel', (_req, res) => {
  res.redirect(302, '/ferrara-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'alatri-eucharistic-miracle-reel',
  mp4Name: 'alatri-eucharistic-miracle-reel.mp4',
  posterName: 'alatri-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Alatri-1228-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Alatri-1228-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Alatri (1228) — The Host Transformed Into Living Human Flesh | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Alatri (1228)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Robert Parsons’s <em>Ave Maria</em></strong> and illustrated with museum masterpieces after <strong>Peter Paul Rubens</strong>, <strong>Fra Angelico</strong>, and <strong>Rembrandt</strong> alongside authentic photography of the <strong>Cathedral of Saint Paul in Alatri</strong> and an original lead <strong>Papal Bulla of Pope Gregory IX</strong>—recounting the <strong>1228 miracle</strong> in which a consecrated Host hidden in a wooden chest transformed into living human flesh, prompting a repentant confession to <strong>Bishop Giovanni V</strong> and Pope Gregory IX’s historic papal bull <em>Fraternitatis Tuae</em> on <strong>March 13, 1228</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 35s • 10.2 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Alatri (1228) — The Host Transformed Into Living Human Flesh

“When a desperate young woman hid a consecrated Communion Host inside a wooden chest in medieval Italy, why did she discover three days later that the bread had become living, bleeding human flesh—prompting a formal papal bull from Pope Gregory IX?”

In 1228 in the hilltop town of Alatri southeast of Rome, a young woman deceived by a sorceress secretly concealed a consecrated Host in a linen cloth inside a wooden bread chest. Three days later, lifting the lid, she found the bread completely transformed into living human flesh.

Overwhelmed by repentance, she ran weeping to confess to Bishop Giovanni V of Alatri, who presented the miracle to Rome. On March 13, 1228, Pope Gregory IX issued his famous papal bull Fraternitatis Tuae, authenticating the miracle and showing compassionate mercy to the penitent woman. Nearly eight centuries later, the miraculous flesh remains venerated in Alatri’s Cathedral of Saint Paul.

Closing Prayer:
Lord Jesus Christ, who turned human folly into a luminous witness of Your mercy at Alatri, guard our hearts from every deception and draw us back in repentance to Your living Presence in the Blessed Sacrament. Amen.

Music: Robert Parsons — Ave Maria

#EucharisticMiraclesOfTheWorld #MiracleOfAlatri #Alatri #Lazio #Italy #PopeGregoryIX #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/alatri-reel', (_req, res) => {
  res.redirect(302, '/alatri-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'blanot-eucharistic-miracle-reel',
  mp4Name: 'blanot-eucharistic-miracle-reel.mp4',
  posterName: 'blanot-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Blanot-1331-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Blanot-1331-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Blanot (1331) — The Crimson Stain That Grew on the Easter Cloth | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Blanot (1331)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Giovanni Animuccia’s Easter <em>Missa Victimae Paschali Laudes (Kyrie)</em></strong> and illustrated with museum masterpieces by <strong>Bartolomé Esteban Murillo</strong>, <strong>Jacopo Tintoretto</strong>, <strong>Titian</strong>, and <strong>Francesco Solimena</strong> alongside authentic photography of the <strong>Church of Saint-Martin in Blanot</strong>, <strong>Autun Cathedral</strong>, and Blanot’s annual <strong>Corpus Christi procession</strong>—recounting the <strong>Easter Sunday 1331 miracle</strong> in which a fallen Host vanished into living Blood that grew larger with every washing and was authenticated under oath by <strong>Bishop Jean d’Arcy of Autun</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 36s • 10.3 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Blanot (1331) — The Crimson Stain That Grew on the Easter Cloth

“On Easter morning in a quiet Burgundy village in 1331, why did a fallen Communion Host vanish into a vivid drop of living Blood—and grow even larger and deeper red every time the priest tried to wash the linen cloth?”

At dawn on Easter Sunday, March 31, 1331, inside the Romanesque Church of Saint-Martin in Blanot, Burgundy, France, a small fragment of the consecrated Host slipped from the lips of elderly widow Jacquette onto the white communion cloth while Father Hugues de la Baume distributed Communion. Before he could retrieve it, the bread vanished and became a glistening drop of fresh Blood.

When Father Hugues repeatedly washed the cloth in water and lye in the sacristy, the crimson stain only widened and turned the wash water red. Authenticated under oath by Bishop Jean d’Arcy of Autun and hidden safely through the French Revolution, the blood-stained Easter cloth is still carried in solemn Corpus Christi procession through Blanot nearly seven centuries later.

Closing Prayer:
Lord Jesus Christ, Risen Lamb whose Precious Blood shone forth upon the Easter cloth of Blanot, wash our souls clean in Your mercy and teach us to receive even the smallest particle of the Blessed Sacrament with trembling love. Amen.

Music: Giovanni Animuccia — Missa Victimae Paschali Laudes (Kyrie Eleison)

#EucharisticMiraclesOfTheWorld #MiracleOfBlanot #Blanot #Burgundy #France #Autun #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/blanot-reel', (_req, res) => {
  res.redirect(302, '/blanot-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'walldurn-eucharistic-miracle-reel',
  mp4Name: 'walldurn-eucharistic-miracle-reel.mp4',
  posterName: 'walldurn-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Walldurn-1330-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Walldurn-1330-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Walldürn (1330) — The Spilled Chalice & The Corporal of the Crucified Christ | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Walldürn (1330)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Tomás Luis de Victoria’s <em>O Vos Omnes</em></strong> and illustrated with museum masterpieces by <strong>Guido Reni</strong>, <strong>Diego Velázquez</strong>, and <strong>Rogier van der Weyden</strong> alongside authentic photography of the <strong>Basilica of Saint George in Walldürn</strong> and its <strong>Holy Blood Altar</strong>—recounting the <strong>1330 miracle</strong> in which a spilled chalice imprinted the blood-red image of Christ Crucified surrounded by eleven thorn-crowned heads upon the altar corporal, revealed on Father Heinrich Otto’s deathbed and approved by <strong>Pope Eugene IV</strong> in 1445.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 31s • 9.6 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Walldürn (1330) — The Spilled Chalice & The Corporal of the Crucified Christ

“When a nervous priest accidentally spilled the consecrated chalice in medieval Germany and hid the stained altar cloth under a loose stone for fifty years, why did the Blood imprint the unmistakable image of the Crucified Christ surrounded by eleven thorn-crowned heads?”

In 1330 inside the Church of Saint George in Walldürn, Germany, Father Heinrich Otto accidentally overturned the consecrated chalice during Mass. As the Precious Blood soaked into the white linen corporal, it immediately formed the vivid blood-red image of Christ on the Cross surrounded by eleven heads crowned with thorns.

Terrified of scandal, Father Otto concealed the corporal beneath a loose altar stone for fifty years until confessing the secret on his deathbed. Retrieved completely intact, the miracle was investigated and officially approved by Pope Eugene IV in 1445. Nearly seven centuries later, hundreds of thousands of pilgrims still venerate the Holy Blood Corporal at the Basilica of Saint George in Walldürn.

Closing Prayer:
Lord Jesus Christ, whose Crucified Face appeared in Your Precious Blood upon the corporal of Walldürn, heal our fears, forgive our hidden failings, and deepen our awe before the Holy Sacrifice of the Mass. Amen.

Music: Tomás Luis de Victoria — O Vos Omnes

#EucharisticMiraclesOfTheWorld #MiracleOfWalldurn #Walldurn #Germany #HolyBlood #PopeEugeneIV #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/walldurn-reel', (_req, res) => {
  res.redirect(302, '/walldurn-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'alcala-eucharistic-miracle-reel',
  mp4Name: 'alcala-eucharistic-miracle-reel.mp4',
  posterName: 'alcala-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Alcala-1597-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Alcala-1597-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Alcalá de Henares (1597) — Twenty-Four Incorrupt Hosts Rescued From Thieves | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Alcalá de Henares (1597)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gregorio Allegri’s <em>Miserere Mei, Deus</em></strong> and illustrated with bespoke <strong>Caravaggio-style tenebrist oil illustrations</strong> depicting every scene of the miracle alongside authentic photography of the <strong>Jesuit Church of Santa María la Mayor</strong>, <strong>Juan Vicente Ribera’s Baroque fresco of the Holy Forms</strong>, and the <strong>Magistral Cathedral of Saints Justo and Pastor in Alcalá de Henares</strong>—recounting the <strong>1597 miracle</strong> in which twenty-four consecrated Hosts stolen from churches and surrendered in confession to <strong>Father Juan Juárez</strong> remained mysteriously incorrupt for over eleven years under damp-vault examination by <strong>Archbishop Bernardo de Sandoval y Rojas</strong> and royal physician <strong>Dr. García de la Carrera</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 38s • 17.3 MB)',
  ver: 3,
  caption: `The Eucharistic Miracle of Alcalá de Henares (1597) — Twenty-Four Incorrupt Hosts Rescued From Thieves

“When a remorseful thief surrendered twenty-four stolen Communion Hosts wrapped in paper to a Jesuit confessor in Spain, why did physicians and bishops discover eleven years later that every single wafer remained fresh and incorrupt—even in a damp subterranean vault?”

In 1597 in Alcalá de Henares near Madrid, a repentant member of a gang of church thieves brought twenty-four consecrated Hosts to Father Juan Juárez at the Jesuit College. Out of reverence—and fearing the thieves might have poisoned the wafers—the priests kept them sealed in a silver box in the tabernacle instead of consuming them.

Six years later, the twenty-four Hosts were found completely uncorrupted. Archbishop Bernardo de Sandoval y Rojas ordered a rigorous scientific test: placed beside unconsecrated hosts inside a damp underground chamber, the ordinary wafers quickly rotted and turned to dust while the twenty-four consecrated Hosts remained snowy white and intact—confirmed by royal physician Dr. García de la Carrera and officially recognized as a miracle in 1619.

Closing Prayer:
Lord Jesus Christ, Bread of Angels who preserved Your Eucharistic Presence spotless amid human sacrilege in Alcalá, keep our souls incorrupt in grace and inflame us with reparation and love for the Blessed Sacrament. Amen.

Music: Gregorio Allegri — Miserere Mei, Deus

#EucharisticMiraclesOfTheWorld #MiracleOfAlcala #AlcalaDeHenares #Spain #IncorruptHosts #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/alcala-reel', (_req, res) => {
  res.redirect(302, '/alcala-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'morrovalle-eucharistic-miracle-reel',
  mp4Name: 'morrovalle-eucharistic-miracle-reel.mp4',
  posterName: 'morrovalle-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Morrovalle-1560-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Morrovalle-1560-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Morrovalle (1560) — The Unscathed Host Amid Seven Hours of Blazing Fire | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Morrovalle (1560)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>In Nomine à4</em></strong> and illustrated with museum masterpieces by <strong>Peter Paul Rubens</strong>, <strong>Giotto</strong>, and <strong>Paolo Veronese</strong> alongside authentic photography of hilltop <strong>Morrovalle</strong> and the <strong>Church of Saint Francis</strong>—recounting the <strong>April 17, 1560 miracle</strong> in which a raging seven-hour fire consumed the Franciscan church and tabernacle yet left a single large consecrated Host shining whole and unblemished on a linen corporal, formally authenticated by <strong>Pope Pius IV</strong> in the papal bull <em>Sacrosancta Romana Ecclesia</em>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 31s • 9.6 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Morrovalle (1560) — The Unscathed Host Amid Seven Hours of Blazing Fire

“When a furious seven-hour fire burned a Franciscan church in central Italy down to charred rubble and melted the tabernacle around it, how did friars digging through the smoking ashes eleven days later uncover one large consecrated Host completely spotless and untouched by flame?”

On the night of April 17, 1560, a devastating fire engulfed the Franciscan Church of Saint Francis in the hilltop town of Morrovalle in the Marche region of Italy. For seven hours, flames consumed the roof, altars, and wooden tabernacle until only blackened ruins remained.

Eleven days later, on April 28, while Father Battista da Ascoli cleared away the charred debris of the main altar, he lifted a scorched marble slab and discovered the charred wooden pyx burst open—and resting upon a preserved linen corporal beside it, the large consecrated Host shining completely whole, pure white, and untouched by smoke or flame. After strict canonical inquiry, Pope Pius IV issued the papal bull Sacrosancta Romana Ecclesia authenticating the miracle and granting annual indulgences that Morrovalle celebrates to this day.

Closing Prayer:
Lord Jesus Christ, Living Flame of Divine Love who stood unscathed amid the fire of Morrovalle, guard Your Church in every trial and make our hearts burning sanctuaries of faith in the Blessed Sacrament. Amen.

Music: William Byrd — In Nomine à4

#EucharisticMiraclesOfTheWorld #MiracleOfMorrovalle #Morrovalle #Marche #Italy #PopePiusIV #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/morrovalle-reel', (_req, res) => {
  res.redirect(302, '/morrovalle-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'macerata-eucharistic-miracle-reel',
  mp4Name: 'macerata-eucharistic-miracle-reel.mp4',
  posterName: 'macerata-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Macerata-1356-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Macerata-1356-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Macerata (1356) — The Doubting Priest & The Blood-Stained Corporal | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Macerata (1356)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Giovanni Pierluigi da Palestrina’s <em>Sicut Lilium Inter Spinas</em></strong> and illustrated with bespoke <strong>Caravaggio-style tenebrist oil illustrations</strong> alongside authentic photography of the <strong>Cathedral of San Giuliano in Macerata</strong> and Caravaggio’s <em>Saint Francis in Prayer</em>—recounting the <strong>April 25, 1356 miracle</strong> in which crimson Blood gushed from a broken consecrated Host onto the altar corporal during the Mass of a doubting priest, canonically investigated by <strong>Bishop Nicolò da San Martino</strong> and venerated in Macerata Cathedral for over 670 years.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 00s • 9.6 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Macerata (1356) — The Doubting Priest & The Blood-Stained Corporal

“On the Feast of Saint Mark in 1356, what happened inside an Italian church when a doubting priest broke the consecrated Host at the altar—and living Blood suddenly streamed across his hands onto the linen corporal?”

On April 25, 1356, in the hilltop city of Macerata in Italy’s Marche region, a priest celebrating Holy Mass in the Church of Saint Catherine silently wrestled with doubt about the Real Presence of Christ in the Eucharist. At the moment of the Fraction, as he broke the consecrated Host in two, living crimson Blood gushed forth from the wafer, streaming over his fingers and soaking the white linen corporal on the altar.

Weeping in repentance, the priest alerted Bishop Nicolò da San Martino, who opened an immediate canonical inquiry, recorded the sworn eyewitness testimonies on parchment, and ordered the blood-stained corporal transferred in solemn procession to the Cathedral of San Giuliano—where both the miraculous linen and the 1356 manuscript are still venerated more than 670 years later.

Closing Prayer:
Lord Jesus Christ, who answered a priest’s hidden doubt with Your living Blood in Macerata, heal our unbelief, strengthen our faith in the Blessed Sacrament, and fill our hearts with awe at every Holy Mass we attend. Amen.

Music: Giovanni Pierluigi da Palestrina — Sicut Lilium Inter Spinas

#EucharisticMiraclesOfTheWorld #MiracleOfMacerata #Macerata #Marche #Italy #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/macerata-reel', (_req, res) => {
  res.redirect(302, '/macerata-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'offida-eucharistic-miracle-reel',
  mp4Name: 'offida-eucharistic-miracle-reel.mp4',
  posterName: 'offida-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Offida-1273-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Offida-1273-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Offida (1273) — The Host Transformed Into Living Flesh Over the Embers | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Offida (1273)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Mass for Four Voices: Agnus Dei</em></strong> and illustrated with bespoke <strong>Caravaggio-style tenebrist oil illustrations</strong> alongside authentic photography of hilltop <strong>Offida</strong> and the <strong>Church and Cloister of Saint Augustine</strong>—recounting the <strong>1273 miracle</strong> in which a stolen Host placed on a scorching clay tile by <strong>Ricciarella</strong> transformed into living, bleeding human Flesh, was preserved intact for seven years, and was recovered by <strong>Father Giacomo Diotallevi</strong> for veneration in Offida’s gilded Venetian Gothic cross reliquary.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 16s • 10.8 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Offida (1273) — The Host Transformed Into Living Flesh Over the Embers

“In the year 1273, when a desperate woman tried to burn a stolen Communion Host on a scorching clay tile over her hearth fire, why did the sacred wafer suddenly transform into living, bleeding human Flesh?”

In 1273 in Lanciano, a troubled wife named Ricciarella followed a sorceress’s counsel to steal a consecrated Host from Mass and burn it over hearth embers to win back her husband’s love. The instant the Host touched the red-hot clay tile, it transformed into living, bleeding human Flesh. Terrified, she wrapped the Flesh and tile in a linen tablecloth and buried them inside her husband’s stable, where they remained hidden for seven years while even the farm animals knelt upon entering.

In 1280, overcome with remorse, Ricciarella confessed everything to the Augustinian prior Father Giacomo Diotallevi, who unearthed the relics completely uncorrupted and brought them home to Offida. In 1323 they were enshrined in a gilded Venetian Gothic cross reliquary inside the Church of Saint Augustine—honored by Popes Boniface VIII and Sixtus V and venerated by pilgrims to this day.

Closing Prayer:
Merciful Jesus, who turned sacrilege into sorrowful repentance and seven centuries of grace in Offida, have mercy on sinners, heal our brokenness, and draw every wandering soul back to the Blessed Sacrament. Amen.

Music: William Byrd — Mass for Four Voices: Agnus Dei

#EucharisticMiraclesOfTheWorld #MiracleOfOffida #Offida #Lanciano #Italy #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/offida-reel', (_req, res) => {
  res.redirect(302, '/offida-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'ludbreg-eucharistic-miracle-reel',
  mp4Name: 'ludbreg-eucharistic-miracle-reel.mp4',
  posterName: 'ludbreg-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Ludbreg-1411-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Ludbreg-1411-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Ludbreg (1411) — The Chalice of Living Blood & Pope Leo X’s Papal Bull | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Ludbreg (1411)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> and illustrated exclusively with bespoke <strong>Caravaggio-style historical oil paintings</strong> depicting the 1411 Holy Cross Chapel in Batthyány Castle, the doubting priest gazing at the chalice of living Blood, <strong>Pope Leo X elevating the crystal ampoule beside the 1513 papal bull</strong>, and the <strong>1739 solemn vow of the Croatian Parliament</strong>—with broadcast-normalized narration and zero anachronistic imagery.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 18s • 9.9 MB)',
  ver: 3,
  caption: `The Eucharistic Miracle of Ludbreg (1411) — The Chalice of Living Blood & Pope Leo X’s Papal Bull

“In 1411, inside a Croatian castle chapel, a doubting priest gazed into the altar chalice and froze in awe. Why did his secret lead Pope Leo X to carry a crystal ampoule of living Blood in solemn procession through Rome?”

In 1411, while offering Mass in the Holy Cross Chapel of Batthyány Castle in Ludbreg near Varaždin, Croatia, a priest doubted whether the wine had truly become the Precious Blood of Christ. At the Fraction of the Host, the wine inside the chalice visibly transformed into thick, living crimson Blood. Terrified, the priest walled the chalice into the masonry behind the altar, revealing the secret only on his deathbed.

After miracles drew pilgrims across Europe, Pope Julius II summoned the relic to Rome for rigorous inquiry, and on April 14, 1513, Pope Leo X issued a formal papal bull authenticating the miracle and carrying the Precious Blood in procession through Rome before returning it to Ludbreg. In 1739, the Croatian Parliament vowed to build a shrine there to end a devastating plague—and today hundreds of thousands gather every September at Croatia’s National Shrine of the Precious Blood of Christ.

Closing Prayer:
Most Precious Blood of Jesus Christ, poured out for the salvation of the world and venerated for six centuries in Ludbreg, cleanse our hearts, protect our families, and deepen our devotion to the Blessed Sacrament. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #MiracleOfLudbreg #Ludbreg #Croatia #PreciousBlood #PopeLeoX #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/ludbreg-reel', (_req, res) => {
  res.redirect(302, '/ludbreg-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'florence-eucharistic-miracle-reel',
  mp4Name: 'florence-eucharistic-miracle-reel.mp4',
  posterName: 'florence-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Florence-1230-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Florence-1230-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Florence (1230) — The Living Blood in the Chalice of Sant’Ambrogio | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Florence (1230)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em> (Instrumental)</strong> and illustrated exclusively with bespoke <strong>Caravaggio-style historical oil paintings</strong> depicting <strong>Father Uguccione’s 1230 Mass at Sant’Ambrogio</strong>, the coagulated living crimson Blood at dawn, <strong>Bishop Ardingo pouring the Precious Blood into the crystal ampoule before the Benedictine nuns</strong>, and the marble tabernacle standing unscathed in the <strong>fire of 1595</strong>—with broadcast-normalized narration and zero anachronistic imagery.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 15s • 9.8 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Florence (1230) — The Living Blood in the Chalice of Sant’Ambrogio

“On a December morning in 1230 in Florence, when an elderly priest opened his chalice after accidentally leaving a few drops of consecrated wine inside overnight, why did he fall back in breathless awe?”

On December 30, 1230, elderly parish priest Father Uguccione celebrated Holy Mass at the Church of Sant’Ambrogio in Florence and hurried away without drying the last few drops remaining in the chalice. Returning to the altar at dawn the next morning, he found those forgotten drops transformed into thick, coagulated, living crimson Blood.

Bishop Ardingo of Florence verified the miracle and carefully poured the Precious Blood into a crystal ampoule entrusted to the Benedictine nuns of Sant’Ambrogio. In the 15th century, Mino da Fiesole sculpted the monumental marble tabernacle beside Cosimo Rosselli’s frescoes to house the relic—which survived untouched even through a fierce fire in 1595 and remains venerated in Florence nearly 800 years later.

Closing Prayer:
Lord Jesus Christ, who revealed Your living Blood in even the smallest forgotten drops at Sant’Ambrogio in Florence, teach us tender reverence for the Blessed Sacrament, and guard our hearts in faithful adoration at every Holy Mass we attend. Amen.

Music: César Franck — Panis Angelicus (Instrumental)

#EucharisticMiraclesOfTheWorld #MiracleOfFlorence #SantAmbrogio #Florence #Italy #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/florence-reel', (_req, res) => {
  res.redirect(302, '/florence-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'douai-eucharistic-miracle-reel',
  mp4Name: 'douai-eucharistic-miracle-reel.mp4',
  posterName: 'douai-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Douai-1254-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Douai-1254-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Douai (1254) — The Radiant Face of Christ Appearing on the Fallen Host | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Douai (1254)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> and illustrated exclusively with bespoke <strong>Caravaggio-style historical oil paintings</strong> depicting Easter Communion at the 13th-century Collegiate Church of Saint-Amé, the fallen Host rising on its own onto the linen purificator, and <strong>Bishop Thomas de Beaumetz of Cambrai</strong> beholding the radiant face of Christ upon the Host—with authentic French pronunciation, broadcast-normalized narration, and zero anachronistic imagery.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 07s • 9.5 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Douai (1254) — The Radiant Face of Christ Appearing on the Fallen Host

“On Easter Sunday in 1254 in northern France, when a consecrated Host accidentally slipped onto the church floor during Communion, why did the wafer rise on its own through the air and reveal the living face of Christ?”

On Easter Sunday, April 12, 1254, inside the Collegiate Church of Saint-Amé in Douai, northern France, a priest distributing Holy Communion accidentally dropped a consecrated Host onto the stone floor. As he knelt to retrieve it, the Host lifted gracefully through the air on its own and came to rest upon the white linen purificator.

Seconds later, a radiant apparition shone visibly upon the Host—first revealing the Christ Child, and later the tender face of the suffering Redeemer. Bishop Thomas de Beaumetz of Cambrai rushed to Douai, witnessed the miracle himself, and authenticated it before hundreds of eyewitnesses, alongside theologian Thomas of Cantimpré who recorded the event for history.

Closing Prayer:
Risen Lord Jesus, who unveiled Your radiant face upon the Easter Host in Douai, open the eyes of our hearts to recognize You hidden in the Blessed Sacrament, and grant us the joy of Your eternal Presence. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #MiracleOfDouai #Douai #France #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/douai-reel', (_req, res) => {
  res.redirect(302, '/douai-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'meerssen-eucharistic-miracle-reel',
  mp4Name: 'meerssen-eucharistic-miracle-reel.mp4',
  posterName: 'meerssen-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Meerssen-1222-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Meerssen-1222-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Meerssen (1222 & 1465) — The Bleeding Host & The Fireproof Reliquary | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Meerssen (1222)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em> (Choir & Orchestra)</strong> and illustrated exclusively with bespoke <strong>Caravaggio-style historical oil paintings</strong> depicting the 1222 Mass at Meerssen’s Gothic abbey church, living crimson Blood streaming from the broken Host into the empty chalice, and the <strong>1465 fire miracle</strong> in which a courageous Dutch farmer carried the gilded reliquary unharmed from the burning sanctuary—with broadcast-normalized narration and zero anachronistic imagery.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 10s • 9.4 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Meerssen (1222 & 1465) — The Bleeding Host & The Fireproof Reliquary

“In the year 1222 in the southern Netherlands, when a priest celebrating Holy Mass accidentally forgot to pour wine into the chalice before Consecration, how did the empty golden cup suddenly fill with living Blood?”

In 1222 in Meerssen, near Maastricht in the Netherlands, a priest celebrating Mass accidentally consecrated the Host without realizing neither wine nor water had been poured into the chalice. At the moment of the Fraction, as he broke the consecrated Host in two above the empty vessel, warm crimson Blood streamed down from the bread itself—filling the chalice to the brim and staining the white linen corporal before the entire congregation.

Over two centuries later, in 1465, war set the church of Meerssen ablaze. As rafters collapsed in flames, a courageous local farmer braved the fire to save the Blessed Sacrament and carried the gilded reliquary safely out completely untouched—honored to this day inside Meerssen’s Basilica of the Blessed Sacrament and its soaring Gothic Sacrament Tower.

Closing Prayer:
Lord Jesus Christ, whose Precious Blood filled the empty chalice in Meerssen and stood untouched amid blazing fire, supply all that is lacking in our weakness, and give us courage to love and defend the Blessed Sacrament always. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #MiracleOfMeerssen #Meerssen #Netherlands #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/meerssen-reel', (_req, res) => {
  res.redirect(302, '/meerssen-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'trani-eucharistic-miracle-reel',
  mp4Name: 'trani-eucharistic-miracle-reel.mp4',
  posterName: 'trani-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Trani-1000-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Trani-1000-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Trani (~1000) — The Host Fried in Boiling Oil Turned Into Living Flesh | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Trani (~1000)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> and illustrated exclusively with <strong>six distinct Caravaggio-style historical oil paintings</strong>—one for each beat of the story, from the moonlit Romanesque port of Trani and the secret concealment of the Host after Communion to the miracle of living Flesh in boiling oil, the repentant woman kneeling before torchlit neighbors, the Archbishop’s solemn procession, and the reliquary altar of Saint Andrew.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 21s • 10.4 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Trani (~1000) — The Host Fried in Boiling Oil Turned Into Living Flesh

“Around the year 1000 in the coastal Italian city of Trani, when a stolen consecrated Host was dropped into a frying pan of boiling oil to prove it was mere bread, why did living crimson Blood suddenly overflow the pan and flood the stone floor?”

Around the year 1000 in Trani, Apulia, a woman secretly concealed a consecrated Host after Holy Communion and carried it home to test whether it was truly the Body of Christ. She placed the Host into a skillet of boiling oil over her stone hearth—and at that instant the white bread transformed into a piece of living human Flesh, pouring out warm crimson Blood that overflowed onto the floor.

Struck with awe and repentance, she cried out for help. The Archbishop of Trani came in solemn procession with clergy and faithful bearing candles and carried the miraculous Flesh in reverence to the cathedral, where the relic is still venerated today inside the Church of Saint Andrew (Sant’Andrea), built upon the very site of the miracle.

Closing Prayer:
Lord Jesus Christ, who revealed Your living Flesh and Precious Blood amid the boiling oil of Trani, forgive every irreverence against Your Blessed Sacrament, and kindle in our hearts an unshakable adoration of Your Real Presence. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #MiracleOfTrani #Trani #Italy #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/trani-reel', (_req, res) => {
  res.redirect(302, '/trani-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'boxtel-eucharistic-miracle-reel',
  mp4Name: 'boxtel-eucharistic-miracle-reel.mp4',
  posterName: 'boxtel-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Boxtel-1380-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Boxtel-1380-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Boxtel (1380) — The Spilled Wine Turning Into Living Blood on the Corporal | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Boxtel (1380)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em> (Instrumental)</strong> and illustrated exclusively with <strong>six distinct Caravaggio-style historical oil paintings</strong>—one for each beat of the story, from medieval St. Peter’s Church in Boxtel and Father Eligius elevating the chalice of white wine to the overturned chalice pouring living Blood, his deathbed confession, Cardinal Pileo da Prata’s examination, and six centuries of the Holy Blood procession.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 16s • 9.9 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Boxtel (1380) — The Spilled Wine Turning Into Living Blood on the Corporal

“In the year 1380 in the Dutch town of Boxtel, when a priest accidentally overturned a golden chalice filled with consecrated white wine, why did the spilled liquid instantly turn dark crimson Blood that no water could ever wash away?”

In 1380 inside St. Peter’s Church in Boxtel, North Brabant, Father Eligius van den Aker accidentally knocked over the chalice immediately after Consecration. Though white altar wine had been used, the liquid soaking into the white linen corporal and altar cloth turned instantaneously into deep crimson Blood.

Shaken and afraid, Father Eligius tried in secret to wash the linens, yet the crimson stains only grew more vivid. On his deathbed he confessed the entire miracle and surrendered the sacred cloths to the Church. In June 1380, Cardinal Pileo da Prata formally examined and approved the veneration of the Holy Blood of Boxtel, honored in annual processions for more than six centuries.

Closing Prayer:
Lord Jesus Christ, whose Precious Blood stained the linen corporal in Boxtel to manifest Your Real Presence in the chalice, wash our souls clean by Your mercy and grant us deep reverence before Your sacred altar. Amen.

Music: César Franck — Panis Angelicus (Instrumental)

#EucharisticMiraclesOfTheWorld #MiracleOfBoxtel #Boxtel #Netherlands #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/boxtel-reel', (_req, res) => {
  res.redirect(302, '/boxtel-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'segovia-eucharistic-miracle-reel',
  mp4Name: 'segovia-eucharistic-miracle-reel.mp4',
  posterName: 'segovia-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Segovia-1410-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Segovia-1410-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Segovia (1410) — The Earthquake That Rescued a Stolen Host From Desecration | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Segovia (1410)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> and illustrated exclusively with <strong>six distinct Caravaggio-style historical oil paintings</strong>—one for each beat of the story, from the ancient walled city of Segovia and the indebted sacristan at San Facundo to the earthquake lifting the Host untouched above the boiling cauldron, the repentant handover to the Dominican prior, Bishop Juan de Tordesillas’s solemn reparation, and adoration inside the Church of Corpus Christi.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 09s • 9.6 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Segovia (1410) — The Earthquake That Rescued a Stolen Host From Desecration

“In the year 1410 in the walled Spanish city of Segovia, when a stolen consecrated Host was cast into a cauldron of boiling water, how did a sudden earthquake shake the earth and lift the Host untouched into the air?”

In 1410 in Segovia, Castile, a sacristan at the Church of San Facundo yielded to debt and surrendered a consecrated Host to men who cast it into a boiling cauldron. At that very instant a tremendous earthquake shook Segovia, splitting the stone walls, while the white Host rose radiantly above the scalding water—untouched and suspended in luminous air.

Terrified by the prodigy, the witnesses hurried the sacred Host in trembling awe to the Dominican prior of Santa Cruz la Real. Bishop Juan de Tordesillas led a solemn candlelit procession of reparation through Segovia, and the event is commemorated to this day inside the historic Church of Corpus Christi.

Closing Prayer:
Almighty Lord Jesus Christ, who shook the stone walls of Segovia and rose untouched above boiling water to defend Your Blessed Sacrament, protect Your Eucharistic Presence throughout the world and draw every heart to adore You. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #MiracleOfSegovia #Segovia #Spain #EucharisticMiracle #RealPresence #BlessedSacrament #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/segovia-reel', (_req, res) => {
  res.redirect(302, '/segovia-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'ocebreiro-eucharistic-miracle-reel',
  mp4Name: 'ocebreiro-eucharistic-miracle-reel.mp4',
  posterName: 'ocebreiro-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-O-Cebreiro-1300-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-O-Cebreiro-1300-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of O’Cebreiro (~1300) — The Camino Winter Miracle of Living Flesh & Blood | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of O’Cebreiro (~1300)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> and illustrated exclusively with <strong>distinct Caravaggio-style historical oil paintings</strong>—one for each act of the story, from peasant Juan Santín braving a Galician blizzard along the Camino de Santiago to the Host and chalice transforming into living Flesh and Blood before the doubting monk, and Queen Isabella of Castile’s 1486 pilgrimage to enshrine the relics.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 50s • 7.9 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of O’Cebreiro (~1300) — The Camino Winter Miracle of Living Flesh & Blood

“Around the year 1300 along the snowbound Camino de Santiago pass of O’Cebreiro in Galicia, when a humble peasant braved a fierce winter blizzard for Mass, why did a doubting monk’s silent scorn turn into weeping awe?”

Peasant Juan Santín trekked alone through a freezing storm to attend Mass at the Romanesque stone church of Santa María. Inside, the Benedictine monk celebrating scoffed inwardly at the shivering pilgrim for risking his life for “a bit of bread and wine.” At Consecration, the Host upon the golden paten visibly transformed into living human Flesh and the wine in the chalice turned into crimson Blood overflowing onto the white corporal.

In 1486, Queen Isabella of Castile made a pilgrimage to O’Cebreiro and donated the silver crystal reliquary that preserves the miraculous paten and chalice to this day, confirmed by Pope Innocent VIII.

Closing Prayer:
Lord Jesus Christ, who rewarded a poor pilgrim’s love in the winter storm of O’Cebreiro, strengthen our faith when the road grows cold, and open our eyes to Your living Presence upon every altar. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #MiracleOfOCebreiro #OCebreiro #CaminoDeSantiago #Spain #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/ocebreiro-reel', (_req, res) => {
  res.redirect(302, '/ocebreiro-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'fiecht-eucharistic-miracle-reel',
  mp4Name: 'fiecht-eucharistic-miracle-reel.mp4',
  posterName: 'fiecht-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Fiecht-1310-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Fiecht-1310-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Fiecht (1310) — The Boiling Precious Blood at St. Georgenberg Abbey | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Fiecht (1310)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> and illustrated exclusively with <strong>distinct Caravaggio-style historical oil paintings</strong>—one for each act of the story, from the cliffside Benedictine Abbey of St. Georgenberg in the Tyrolean Alps to the golden chalice boiling over with living crimson Blood before the repentant priest, and Bishop Georg Golser’s 1472 ecclesiastical authentication.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 43s • 7.1 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Fiecht (1310) — The Boiling Precious Blood at St. Georgenberg Abbey

“In the year 1310 high in the Tyrolean Alps of Austria, when a priest celebrating Mass at St. Georgenberg Abbey was gripped by doubt, how did the golden chalice suddenly boil over with living crimson Blood?”

Immediately after the words of Consecration at the side altar of the Benedictine Abbey of St. Georgenberg near Fiecht, the consecrated wine transformed into vivid, living Blood that boiled and rose to the very brim of the chalice. Weeping in repentance, the priest consumed what he could and preserved the remaining Precious Blood in a sealed vessel beside the high altar.

In 1472, Bishop Georg Golser of Brixen examined the incorrupt Blood and formally authenticated the miracle—honored by pilgrims from across Tyrol and Bavaria for more than seven centuries.

Closing Prayer:
Lord Jesus Christ, whose living Blood filled the chalice at Saint Georgenberg to heal a priest’s doubt, grant us steadfast faith in Your Real Presence and deep love for Your saving Sacrifice. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #MiracleOfFiecht #Fiecht #StGeorgenberg #Austria #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/fiecht-reel', (_req, res) => {
  res.redirect(302, '/fiecht-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'paris-billettes-eucharistic-miracle-reel',
  mp4Name: 'paris-billettes-eucharistic-miracle-reel.mp4',
  posterName: 'paris-billettes-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Paris-Les-Billettes-1290-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Paris-Les-Billettes-1290-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Paris (1290) — The Miracle of Les Billettes | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Paris (1290)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em> (Instrumental)</strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting medieval Le Marais in Paris, the stolen Host hovering untouched above boiling crimson water and descending into a devout woman’s wooden bowl, and the founding of the Chapel of Les Billettes confirmed by Pope Boniface VIII in 1295.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 35s • 6.3 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Paris (1290) — The Miracle of Les Billettes

“On Easter Sunday in 1290 in the Le Marais quarter of Paris, when a stolen consecrated Host was stabbed with a knife and cast into boiling water, why did the water turn crimson red while the Host rose untouched into midair?”

Pierced by a blade, the sacred Host bled profusely; cast into flames and then a cauldron of boiling water, it hovered radiantly untouched above the steaming crimson cauldron until a devout Parisian neighbor knelt with a clean wooden bowl into which the Host gently descended.

Authenticated by the Bishop of Paris and commemorated by Pope Boniface VIII in 1295, the site became the famed Chapel of Les Billettes—a lasting monument of Eucharistic reparation in the heart of Paris.

Closing Prayer:
Lord Jesus Christ, who revealed Your living Blood in Paris to triumph over sacrilege, heal every wound offered to Your Eucharistic Heart, and draw all souls to adore Your Real Presence. Amen.

Music: César Franck — Panis Angelicus (Instrumental)

#EucharisticMiraclesOfTheWorld #MiracleOfParis #LesBillettes #Paris #France #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/paris-billettes-reel', (_req, res) => {
  res.redirect(302, '/paris-billettes-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'herkenrode-eucharistic-miracle-reel',
  mp4Name: 'herkenrode-eucharistic-miracle-reel.mp4',
  posterName: 'herkenrode-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Herkenrode-1317-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Herkenrode-1317-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Herkenrode (1317) — The Bleeding Host of Flanders | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Herkenrode (1317)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting a parish priest carrying Viaticum near Viversel in Flanders, the consecrated Host turning crimson with living Blood upon the white linen cloth, and its solemn enshrinement at the Cistercian Abbey of Herkenrode and Saint Quentin Cathedral in Hasselt.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 40s • 6.4 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Herkenrode (1317) — The Bleeding Host of Flanders

“In the summer of 1317 near Viversel in Flanders, Belgium, when a parish priest carried Holy Viaticum to a dying villager, why did a moment of reckless curiosity leave a white linen cloth stained forever with living Blood?”

While the priest stepped into the sickroom to hear confession, a curious villager opened the gilded pyx on the wooden table and touched the consecrated Host. Instantly the white bread turned vivid crimson with living Blood and adhered firmly to the linen cloth.

Carried in solemn procession to the Cistercian Abbey of Herkenrode, the miraculous bleeding Host drew pilgrims for centuries and is venerated to this day inside Saint Quentin Cathedral in Hasselt.

Closing Prayer:
Lord Jesus Christ, whose Precious Blood shone forth in Flanders to awaken reverence for Your Real Presence, teach us to approach Your Blessed Sacrament with pure hearts and humble love. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #MiracleOfHerkenrode #Herkenrode #Hasselt #Belgium #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/herkenrode-reel', (_req, res) => {
  res.redirect(302, '/herkenrode-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'augsburg-eucharistic-miracle-reel',
  mp4Name: 'augsburg-eucharistic-miracle-reel.mp4',
  posterName: 'augsburg-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Augsburg-1194-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Augsburg-1194-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Augsburg (1194) — The Host of Living Flesh ("Wunderbarliches Gut") | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Augsburg (1194)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting a remorseful penitent confessing to Father Berthold in twelfth-century Augsburg, the beeswax-sealed consecrated Host transformed into living crimson Flesh, and its enduring veneration as the <em>Wunderbarliches Gut</em> at the Church of the Holy Cross.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 29s • 5.8 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Augsburg (1194) — The Host of Living Flesh ("Wunderbarliches Gut")

“In the German city of Augsburg in 1194, after a woman hid a consecrated Host in beeswax for five long years, why did the priests who broke open that wax seal fall to their knees in awe?”

Stricken with deep remorse after keeping a consecrated Host hidden inside a lump of beeswax for five years, the woman confessed her sin to Father Berthold, Prior of the Church of the Holy Cross. When the wax seal was broken open before witnesses, the Host had transformed into living crimson Flesh.

Authenticated by Bishop Udalschalk and later preserved by the Dominican friars, the miraculous Host—revered across Bavaria as the Wunderbarliches Gut, the Wondrous Good—is still venerated in a golden crystal monstrance at the Church of the Holy Cross in Augsburg.

Closing Prayer:
Lord Jesus Christ, who transformed a hidden Host in Augsburg into living Flesh, forgive our irreverence, heal our doubts, and make us treasure Your Real Presence in the Blessed Sacrament. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #MiracleOfAugsburg #WunderbarlichesGut #Augsburg #Germany #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/augsburg-reel', (_req, res) => {
  res.redirect(302, '/augsburg-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'bordeaux-eucharistic-miracle-reel',
  mp4Name: 'bordeaux-eucharistic-miracle-reel.mp4',
  posterName: 'bordeaux-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bordeaux-1822-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bordeaux-1822-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Bordeaux (1822) — The Living Figure of Christ Blessing From the Monstrance | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Bordeaux (1822)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting Benediction at the Chapel of the Holy Family in Bordeaux, the living figure of Jesus Christ appearing clearly within the white Host in the monstrance to bless the kneeling faithful for over twenty minutes, and the formal canonical inquiry approved by Archbishop Charles-François d’Aviau.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 37s • 6.0 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Bordeaux (1822) — The Living Figure of Christ Blessing From the Monstrance

“On February 3, 1822, inside the quiet Chapel of the Holy Family in Bordeaux, France, what astonished dozens of kneeling faithful for more than twenty minutes as the priest raised the golden monstrance?”

As Father Delort led Benediction during the absence of Venerable Father Pierre Bienvenu Noailles, the living figure of Jesus Christ appeared clearly within the luminous white Host at the center of the monstrance—clothed in a glowing crimson mantle, extending His hand in silent blessing over the weeping congregation for over twenty minutes.

Every eyewitness gave sworn, independent testimony in the canonical inquiry overseen by Archbishop Charles-François d’Aviau of Bordeaux, who formally approved the miracle and instituted an annual feast of thanksgiving that is still celebrated in Bordeaux today.

Closing Prayer:
Lord Jesus Christ, who appeared in glory within the monstrance at Bordeaux to bless Your faithful, pour out Your peace upon our families and draw every heart to adore You in the Blessed Sacrament. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #MiracleOfBordeaux #Bordeaux #France #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/bordeaux-reel', (_req, res) => {
  res.redirect(302, '/bordeaux-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'glotowo-eucharistic-miracle-reel',
  mp4Name: 'glotowo-eucharistic-miracle-reel.mp4',
  posterName: 'glotowo-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Glotowo-1290-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Glotowo-1290-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Glotowo (1290) — The Kneeling Oxen & The Host Unearthed in the Field | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Glotowo (1290)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em> (Instrumental)</strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting a parish priest burying a gilded chalice in a plowed field during a raid in Warmia, Poland, a peasant’s oxen kneeling before a radiant shaft of heavenly light rising from the dark earth, and the solemn pilgrimage sanctuary of Corpus Christi built on that sacred spot.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 40s • 6.7 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Glotowo (1290) — The Kneeling Oxen & The Host Unearthed in the Field

“In the Polish village of Glotowo in 1290, when a priest buried a gilded chalice in a dark plowed field to save the Blessed Sacrament from invaders, what made a peasant’s oxen fall to their knees in that furrow years later?”

Years after the burning of the wooden parish church, a farmer plowing that forgotten field watched his oxen stop suddenly and sink onto their front knees before a brilliant beam of golden light piercing upward from the soil. Digging gently into the earth, villagers uncovered the intact gilded chalice with the consecrated Host still snow-white and luminous within.

Carried twice in procession to Dobre Miasto, the miraculous Host vanished overnight and returned each time to the field in Glotowo—where the faithful raised a pilgrimage sanctuary of Corpus Christi revered for over seven centuries.

Closing Prayer:
Lord Jesus Christ, before whom even humble creatures knelt in Warmia, bend our proud hearts in loving adoration before Your Real Presence in the Blessed Sacrament. Amen.

Music: César Franck — Panis Angelicus (Instrumental)

#EucharisticMiraclesOfTheWorld #MiracleOfGlotowo #Glotowo #Warmia #Poland #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/glotowo-reel', (_req, res) => {
  res.redirect(302, '/glotowo-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'eten-eucharistic-miracle-reel',
  mp4Name: 'eten-eucharistic-miracle-reel.mp4',
  posterName: 'eten-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Eten-1649-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Eten-1649-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Eten (1649) — The Divine Child Appearing Within the Monstrance | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Eten (1649)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting Franciscan Friar Jerónimo de Silva Manrique opening the tabernacle on the Vigil of Corpus Christi in northern Peru, the living Infant Jesus appearing twice within the radiant white Host, and the devout congregation of Eten venerating Peru’s beloved <em>Divino Niño del Milagro</em>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 34s • 6.8 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Eten (1649) — The Divine Child Appearing Within the Monstrance

“On the evening of June 2, 1649, in the coastal town of Eten in northern Peru, why did Franciscan Friar Jerónimo de Silva freeze in speechless wonder the moment he opened the tabernacle for the Vigil of Corpus Christi?”

Within the luminous white Host shone the vivid, living face of the Infant Jesus, gazing tenderly upon the astonished congregation for fifteen quiet minutes. Fifty days later, on the feast of Saint Mary Magdalene, the Divine Child appeared once more inside the Host—clothed in a regal purple tunic, accompanied by three luminous white hearts united as one in the mystery of the Holy Trinity.

Friars, colonial officials, and Indigenous parishioners gave sworn testimony to what they beheld, and Eten has ever since been cherished across Peru as its Eucharistic Capital and Shrine of the Divine Child of the Miracle.

Closing Prayer:
Lord Jesus Christ, who revealed Your tender countenance as the Divine Child within the Host at Eten, draw every soul to gaze upon You with childlike faith in the Blessed Sacrament. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #MiracleOfEten #Eten #Peru #DivinoNinoDelMilagro #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/eten-reel', (_req, res) => {
  res.redirect(302, '/eten-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'guadalupe-eucharistic-miracle-reel',
  mp4Name: 'guadalupe-eucharistic-miracle-reel.mp4',
  posterName: 'guadalupe-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Guadalupe-1420-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Guadalupe-1420-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Guadalupe (1420) — The Cloud Over the Altar & The Bleeding Host | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Guadalupe (1420)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting Hieronymite monk Father Pedro de Cabañuelas wrestling with sudden doubt at the Royal Monastery of Guadalupe in Spain, a mysterious cloud veiling the altar as living crimson Blood streams from the Host into the chalice, and centuries of solemn veneration before the blood-stained corporal.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 31s • 5.5 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Guadalupe (1420) — The Cloud Over the Altar & The Bleeding Host

“In 1420 inside the Royal Monastery of Santa María de Guadalupe in Spain, when a devout Hieronymite monk suffered a sudden tormenting doubt during Mass, why did a mysterious cloud suddenly envelop the stone altar?”

As Father Pedro de Cabañuelas lifted the sacred Host at the Consecration, vivid crimson Blood streamed directly from the Host into the golden chalice and soaked the white linen corporal below—while a gentle voice from Heaven restored peace to his weeping heart.

Authenticated by Church authorities and enshrined in a gilded reliquary at Guadalupe, the blood-stained corporal drew kings, explorers, and countless pilgrims across Spain for over six centuries.

Closing Prayer:
Lord Jesus Christ, who answered a humble monk’s doubt with the mercy of Your living Blood, heal every shadow of unbelief within us and deepen our love for Your Real Presence in the Blessed Sacrament. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #MiracleOfGuadalupe #Guadalupe #Extremadura #Spain #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/guadalupe-reel', (_req, res) => {
  res.redirect(302, '/guadalupe-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'ettiswil-eucharistic-miracle-reel',
  mp4Name: 'ettiswil-eucharistic-miracle-reel.mp4',
  posterName: 'ettiswil-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Ettiswil-1447-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Ettiswil-1447-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Ettiswil (1447) — The Stolen Host Glowing Like a Seven-Petaled Rose | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Ettiswil (1447)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting a stolen Host growing impossibly heavy outside the churchyard of Ettiswil in Switzerland, its radiant appearance hovering above stinging nettles like a glowing seven-petaled white rose before Margaretha Schulmeister, and the Miraculous Sacrament Chapel raised where the seventh fragment sank into the earth.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 42s • 6.9 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Ettiswil (1447) — The Stolen Host Glowing Like a Seven-Petaled Rose

“On May 23, 1447, in the Swiss village of Ettiswil near Lucerne, why did a stolen consecrated Host grow impossibly heavy in the thief’s hands—and shine like a glowing white rose above a hedge of stinging nettles?”

After Anna Vögtli hurled the Host into roadside nettles in terror, young Margaretha Schulmeister saw her herd abruptly halt beside the hedge. Peering into the thorns, she beheld the Host hovering radiantly above the nettles, shining like the midday sun and divided into seven luminous sections like the petals of a glowing white rose.

When the parish priest arrived with a golden paten, six radiant fragments united gently upon it while the seventh sank invisibly into the earth—marking the spot where the Miraculous Sacrament Chapel of Ettiswil was built and later honored by Pope Pius IX.

Closing Prayer:
Lord Jesus Christ, who bloomed like a rose of glory even among thorns at Ettiswil, shine Your pure light into every dark corner of our hearts and keep us faithful to Your Blessed Sacrament. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #MiracleOfEttiswil #Ettiswil #Lucerne #Switzerland #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/ettiswil-reel', (_req, res) => {
  res.redirect(302, '/ettiswil-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'bagno-di-romagna-eucharistic-miracle-reel',
  mp4Name: 'bagno-di-romagna-eucharistic-miracle-reel.mp4',
  posterName: 'bagno-di-romagna-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bagno-di-Romagna-1412-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bagno-di-Romagna-1412-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Bagno di Romagna (1412) — The Overflowing Chalice & The Blood-Stained Corporal | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Bagno di Romagna (1412)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em> (Instrumental)</strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting Camaldolese monk Father Lazzaro da Verona wrestling with doubt at the Basilica of Santa Maria Assunta in Italy, the consecrated wine foaming and overflowing the golden chalice as living crimson Blood onto the white corporal, and its enduring veneration after scientific confirmation of real human blood at the University of Florence.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 28s • 5.5 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Bagno di Romagna (1412) — The Overflowing Chalice & The Blood-Stained Corporal

“In 1412 inside the Basilica of Santa Maria Assunta in Bagno di Romagna, Italy, when Camaldolese monk Father Lazzaro da Verona felt a sudden agonizing doubt after the Consecration, what began to foam and overflow the golden chalice?”

Instantly, the consecrated wine transformed into living crimson Blood, pouring down over the rim of the chalice and saturating the white linen corporal below. Weeping with contrition, Father Lazzaro confessed his doubt aloud before the astonished congregation.

In 1958, scientific analysis at the University of Florence confirmed that the ancient stains upon the corporal are real human blood. Enshrined in a silver reliquary at the Basilica of Santa Maria Assunta, it continues to draw pilgrims to adore the Real Presence.

Closing Prayer:
Lord Jesus Christ, whose Precious Blood overflowed the chalice to conquer doubt, strengthen our faith and fill our hearts with reverence for Your Blessed Sacrament. Amen.

Music: César Franck — Panis Angelicus (Instrumental)

#EucharisticMiraclesOfTheWorld #MiracleOfBagnoDiRomagna #BagnoDiRomagna #Italy #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/bagno-di-romagna-reel', (_req, res) => {
  res.redirect(302, '/bagno-di-romagna-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'bois-seigneur-isaac-eucharistic-miracle-reel',
  mp4Name: 'bois-seigneur-isaac-eucharistic-miracle-reel.mp4',
  posterName: 'bois-seigneur-isaac-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bois-Seigneur-Isaac-1405-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bois-Seigneur-Isaac-1405-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Bois-Seigneur-Isaac (1405) — Four Days of Living Blood Upon the Altar Corporal | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Bois-Seigneur-Isaac (1405)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting Lord Jean de Huldenberg’s five-night vision of the suffering Christ in Brabant, Father Pierre Ost lifting a small fragment of consecrated Host that bled living crimson Blood across the linen corporal for four continuous days, and the miracle’s formal approval by Bishop Pierre d’Ailly and Pope Eugene IV.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 32s • 5.8 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Bois-Seigneur-Isaac (1405) — Four Days of Living Blood Upon the Altar Corporal

“In June 1405 in Brabant, Belgium, after a Flemish nobleman beheld the suffering Christ for five consecutive nights calling him to the chapel of Bois-Seigneur-Isaac, what poured from a tiny fragment of a consecrated Host for four continuous days?”

As chaplain Father Pierre Ost unfolded the white linen corporal for Mass on Tuesday, June 5, 1405, and lifted a small fragment of consecrated Host resting upon it, living crimson Blood began to flow continuously across the cloth before hundreds of weeping witnesses for four whole days.

After a rigorous canonical inquiry, Bishop Pierre d’Ailly of Cambrai formally approved the miracle in 1413 and Pope Eugene IV confirmed the devotion—where the crimson-stained corporal of Bois-Seigneur-Isaac is still solemnly venerated every year.

Closing Prayer:
Lord Jesus Christ, who shed Your living Blood upon the linen at Bois-Seigneur-Isaac, unite our sufferings with Yours and anchor our souls in Your Blessed Sacrament. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #MiracleOfBoisSeigneurIsaac #BoisSeigneurIsaac #Belgium #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/bois-seigneur-isaac-reel', (_req, res) => {
  res.redirect(302, '/bois-seigneur-isaac-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'saint-andre-reunion-eucharistic-miracle-reel',
  mp4Name: 'saint-andre-reunion-eucharistic-miracle-reel.mp4',
  posterName: 'saint-andre-reunion-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Saint-Andre-Reunion-1902-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Saint-Andre-Reunion-1902-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Saint-André, Réunion (1902) — The Crowned Face of Christ in the Monstrance | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Saint-André, Réunion (1902)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting Father Henri Lacombe kneeling before the glowing monstrance on Réunion Island in the Indian Ocean, the sorrowful living face of Christ crowned with thorns appearing inside the consecrated Host, and the entire weeping congregation adoring Him for hours before giving sworn testimony.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 33s • 6.5 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Saint-André, Réunion (1902) — The Crowned Face of Christ in the Monstrance

“On January 26, 1902, during evening adoration on Réunion Island in the Indian Ocean, why did Father Henri Lacombe and his entire parish fall to their knees weeping as a golden halo burst around the monstrance?”

Within the luminous white Host appeared the vivid, sorrowful living face of Jesus Christ crowned with thorns. Invited close to the altar, a local physician and civic witnesses beheld the vision shift into a glowing Crucifix for several hushed hours before fading peacefully at Benediction.

Dozens of parishioners gave sworn eyewitness testimony in the official diocesan inquiry of Saint-Denis, preserving this twentieth-century witness to Christ’s Real Presence for generations.

Closing Prayer:
Lord Jesus Christ, who revealed Your sorrowful, loving countenance in the monstrance at Saint-André, soften our hearts with mercy and draw us to adore You faithfully in the Blessed Sacrament. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #MiracleOfSaintAndre #ReunionIsland #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/reunion-reel', (_req, res) => {
  res.redirect(302, '/saint-andre-reunion-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'krakow-eucharistic-miracle-reel',
  mp4Name: 'krakow-eucharistic-miracle-reel.mp4',
  posterName: 'krakow-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Krakow-1345-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Krakow-1345-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Kraków (1345) — The Stolen Monstrance & Pillars of Light Over the Marsh | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Kraków (1345)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting thieves hurling a stolen gilded monstrance into a muddy marsh outside medieval Kraków, brilliant pillars of heavenly light soaring from the dark swamp into the midnight sky to guide clergy to the intact glowing Host, and King Casimir the Great raising the grand Gothic Basilica of Corpus Christi right on that site.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 33s • 6.2 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Kraków (1345) — The Stolen Monstrance & Pillars of Light Over the Marsh

“In 1345 outside the medieval city walls of Kraków, Poland, when thieves hurled a stolen monstrance and consecrated Host into a dark marsh, what rose from that muddy swamp into the midnight sky?”

Brilliant pillars of golden heavenly light soared straight upward from the dark reeds, guiding astonished clergy and townspeople to the muddy bank—where they fell to their knees upon finding the stolen monstrance resting unharmed with the consecrated Host glowing brightly inside.

Moved by the wonder, King Casimir the Great proclaimed three days of fasting and prayer and built the monumental Gothic Basilica of Corpus Christi right upon the marsh—where Kraków’s faithful still adore Christ nearly seven centuries later.

Closing Prayer:
Lord Jesus Christ, whose glory shone out of dark mud outside Kraków, illuminate our lives with Your grace and keep us kneeling in love before Your Blessed Sacrament. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #MiracleOfKrakow #Krakow #Poland #CorpusChristi #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/krakow-reel', (_req, res) => {
  res.redirect(302, '/krakow-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'pressac-eucharistic-miracle-reel',
  mp4Name: 'pressac-eucharistic-miracle-reel.mp4',
  posterName: 'pressac-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Pressac-1643-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Pressac-1643-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Pressac (1643) — The Intact Host Beneath Molten Metal | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Pressac (1643)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting the Holy Thursday 1643 sanctuary fire engulfing the altar of Pressac, France, Father Sauvage discovering the pure white consecrated Host completely unharmed beneath a solidified bubble of melted chalice metal, and solemn public veneration approved by the Bishop of Poitiers.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 48s • 6.7 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Pressac, France (1643) — The Intact Host Beneath Molten Metal

“On Holy Thursday in 1643, when a fierce fire engulfed the parish altar of Pressac, France and melted the sacred metal chalice down into liquid drops, what did the weeping vicar find inside the charred ruins?”

Beneath a curved bubble of solidified molten metal resting on the scorched marble altar lay the consecrated Host—bright white and completely untouched by the flames, with only a delicate rosy tint along its rim.

After eyewitness testimonies were compiled and examined, the Bishop of Poitiers issued a solemn canonical decree authorizing public veneration of the miraculous Host, preserving Pressac’s witness to Christ’s Real Presence for centuries.

Closing Prayer:
Lord Jesus Christ, who preserved Your sacred presence untouched amid devouring flames at Pressac, guard our faith in every trial and draw our hearts to adore You in the Blessed Sacrament. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #MiracleOfPressac #Pressac #France #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/pressac-reel', (_req, res) => {
  res.redirect(302, '/pressac-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'alkmaar-eucharistic-miracle-reel',
  mp4Name: 'alkmaar-eucharistic-miracle-reel.mp4',
  posterName: 'alkmaar-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Alkmaar-1429-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Alkmaar-1429-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Alkmaar (1429) — The Living Blood on the First-Mass Chasuble | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Alkmaar (1429)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting newly ordained Father Folkert accidentally spilling the consecrated chalice during his first Mass at Saint Lawrence Cathedral in Alkmaar, Netherlands, the spilled wine instantly turning into indelible living crimson Blood upon his chasuble that no water could wash away, and its formal 1433 episcopal approval by the Bishop of Utrecht inside a golden angel reliquary.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 55s • 6.7 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Alkmaar, Netherlands (1429) — The Living Blood on the First-Mass Chasuble

“In 1429, inside the Gothic church of Saint Lawrence in Alkmaar, Netherlands, when newly ordained Father Folkert accidentally spilled consecrated wine onto his chasuble during his very first Holy Mass, what happened before the altar?”

Instantly, the spilled wine became living crimson Blood. Trembling with awe in the quiet sacristy, the young priest washed the woven cloth repeatedly in clear water and even tried cutting away stained fabric—yet the bright crimson Blood remained completely indelible.

After four years of rigorous canonical examination and sworn depositions, the Bishop of Utrecht officially approved the miracle in 1433, enshrining the blood-stained chasuble cloth inside a golden angel reliquary still venerated centuries later.

Closing Prayer:
Lord Jesus Christ, whose Precious Blood stained the altar vestment at Alkmaar, cleanse our hearts and fill us with living awe at every Holy Mass. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #MiracleOfAlkmaar #Alkmaar #Netherlands #PreciousBlood #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/alkmaar-reel', (_req, res) => {
  res.redirect(302, '/alkmaar-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'les-ulmes-eucharistic-miracle-reel',
  mp4Name: 'les-ulmes-eucharistic-miracle-reel.mp4',
  posterName: 'les-ulmes-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Les-Ulmes-1668-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Les-Ulmes-1668-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Les Ulmes (1668) — The Living Apparition of Christ in the Monstrance | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Les Ulmes (1668)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting Father Nicolas Nezan incensing the exposed monstrance at Les Ulmes, France during the 1668 Corpus Christi octave as the choir sang <em>Pange Lingua</em>, the luminous living figure of Christ with light-brown hair, crossed hands, and white tunic appearing for over fifteen minutes inside the Host, and Bishop Henry Arnauld of Angers’s canonical inquiry and formal authentication.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 47s • 7.0 MB)',
  ver: 3,
  caption: `The Eucharistic Miracle of Les Ulmes, France (1668) — The Living Apparition of Christ in the Monstrance

“On June 2, 1668, during Corpus Christi adoration in Les Ulmes, France, as the choir sang ‘Verbum caro Panem verum’ from Pange Lingua, what appeared inside the golden monstrance before the entire congregation?”

In place of the white Host appeared the luminous living figure of Christ—with light-brown hair falling over His shoulders, a glowing face, hands crossed peacefully upon His breast, and a radiant white tunic. For over fifteen minutes, the apparition remained visible even as Father Nicolas Nezan carried the monstrance closer to the kneeling faithful.

After a rigorous canonical inquiry, Bishop Henry Arnauld of Angers published a pastoral letter on June 25, 1668 authenticating the miracle and instituting annual commemorations.

Closing Prayer:
Lord Jesus Christ, who unveiled Your luminous face within the monstrance at Les Ulmes, open the eyes of our faith to adore Your living presence in the Blessed Sacrament. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #MiracleOfLesUlmes #LesUlmes #France #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/les-ulmes-reel', (_req, res) => {
  res.redirect(302, '/les-ulmes-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'st-mary-of-egypt-eucharistic-miracle-reel',
  mp4Name: 'st-mary-of-egypt-eucharistic-miracle-reel.mp4',
  posterName: 'st-mary-of-egypt-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-St-Mary-of-Egypt-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-St-Mary-of-Egypt-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of St. Mary of Egypt (5th Century) — Walking Across the Jordan for Holy Communion | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of St. Mary of Egypt (5th Century)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—recounting Saint Sophronius of Jerusalem’s ancient witness to Saint Mary of Egypt’s forty-seven years of hidden desert penance, her miraculous walk across the swollen waters of the Jordan River after tracing the Sign of the Cross on Holy Thursday night, and her tearful reception of Holy Communion from Abbot Zosimus upon the riverbank.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 40s • 6.4 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of St. Mary of Egypt (5th Century) — Walking Across the Jordan for Holy Communion

“After forty-seven years of hidden penance in the desert beyond the Jordan, when Holy Thursday night arrived and the swollen river stood between Saint Mary of Egypt and the Blessed Sacrament with no boat in sight, what happened before Abbot Zosimus’s eyes?”

Appearing on the opposite bank, Saint Mary traced the Sign of the Cross over the dark rushing waters and walked calmly across the surface of the Jordan River. Weeping with gratitude, she knelt upon the stones and received the Body and Blood of Christ after nearly half a century of longing, whispering: “Lord, now let Your servant depart in peace.”

Preserved by Bishop Sophronius of Jerusalem, her witness remains one of the Church’s most beloved testaments to repentance and Eucharistic hunger.

Closing Prayer:
Lord Jesus Christ, who drew Saint Mary of Egypt across the waters to Your altar, awaken in our souls a burning hunger for Your Blessed Sacrament. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #StMaryOfEgypt #JordanRiver #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/st-mary-of-egypt-reel', (_req, res) => {
  res.redirect(302, '/st-mary-of-egypt-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'boxmeer-eucharistic-miracle-reel',
  mp4Name: 'boxmeer-eucharistic-miracle-reel.mp4',
  posterName: 'boxmeer-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Boxmeer-1400-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Boxmeer-1400-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Boxmeer (1400) — The Boiling Chalice & Solidified Precious Blood | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Boxmeer (1400)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—recounting Father Arnoldus Groen’s moment of doubt at the parish altar of Boxmeer in the Netherlands around 1400 when the consecrated wine suddenly boiled over as living blood onto the linen corporal, his tearful prayer causing the blood to solidify into a crimson mass, and over six centuries of papal veneration and the annual <em>Boxmeerse Vaart</em> procession.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 46s • 6.2 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Boxmeer, Netherlands (1400) — The Boiling Chalice & Solidified Precious Blood

“Around the year 1400 in Boxmeer, the Netherlands, when Father Arnoldus Groen paused at the altar after the Consecration—troubled by a sudden doubt about the Real Presence—what rose suddenly from the golden chalice before his eyes?”

The consecrated wine began to boil violently and overflowed onto the white linen corporal as living human blood. Overcome with repentance, the priest fell to his knees and prayed—and the crimson blood gathered and solidified upon the sacred linen, which remains preserved to this day.

Confirmed by successive Popes and honored for over six centuries in the annual Boxmeerse Vaart procession, the relics of Boxmeer continue to draw pilgrims in Eucharistic adoration.

Closing Prayer:
Lord Jesus Christ, who answered doubt at Boxmeer with the living sign of Your Precious Blood, strengthen our faith whenever we kneel before Your altar. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #MiracleOfBoxmeer #Boxmeer #Netherlands #PanisAngelicus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/boxmeer-reel', (_req, res) => {
  res.redirect(302, '/boxmeer-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'wilsnack-eucharistic-miracle-reel',
  mp4Name: 'wilsnack-eucharistic-miracle-reel.mp4',
  posterName: 'wilsnack-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Wilsnack-1383-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Wilsnack-1383-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Wilsnack (1383) — Three Bleeding Hosts Amid the Ashes | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Wilsnack (1383)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting the August 1383 fire that reduced the parish church of Wilsnack, Germany to smoldering ruins, Father Johannes Kabuz’s astonishing discovery of three intact consecrated Hosts resting upon the scorched altar stone each marked with a vivid crimson drop of blood, and the centuries of pilgrimage to the great Gothic Church of St. Nikolai.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 40s • 6.6 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Wilsnack, Germany (1383) — Three Bleeding Hosts Amid the Ashes

“In August 1383, after raiders set fire to the village of Wilsnack in northern Germany and burned its parish church to smoldering stone ruins, what did the grieving priest discover resting untouched upon the scorched altar?”

Guided back to the blackened sanctuary, Father Johannes Kabuz uncovered three consecrated Eucharistic Hosts completely unscathed by the flames—each bearing a vivid crimson drop of living blood at its center.

Investigated by the Bishop of Havelberg and confirmed by papal decrees, the miracle transformed Wilsnack into one of medieval Europe’s greatest pilgrimage shrines at the towering Gothic Church of St. Nikolai.

Closing Prayer:
Lord Jesus Christ, whose living presence endured the flames of Wilsnack, guard our souls in trial and draw us ever closer to Your Blessed Sacrament. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #MiracleOfWilsnack #Wilsnack #Germany #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/wilsnack-reel', (_req, res) => {
  res.redirect(302, '/wilsnack-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'gruaro-valvasone-eucharistic-miracle-reel',
  mp4Name: 'gruaro-valvasone-eucharistic-miracle-reel.mp4',
  posterName: 'gruaro-valvasone-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Gruaro-Valvasone-1294-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Gruaro-Valvasone-1294-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Gruaro & Valvasone (1294) — The Bleeding Host in the Altar Linen | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Gruaro & Valvasone (1294)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Traditional Catholic Benediction <em>O Salutaris Hostia</em> (Choir &amp; Organ)</strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—depicting the young maidservant at the public washhouse of Gruaro in 1294 discovering fresh crimson blood flowing from a forgotten consecrated Host inside the altar cloth of St. Giusto, Bishop Giacomo di Ottonello of Concordia’s verification, and Pope Nicholas V’s approval of the Church of the Most Holy Body of Christ in Valvasone where the bloodstained linen remains venerated today.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 40s • 6.3 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Gruaro & Valvasone, Italy (1294) — The Bleeding Host in the Altar Linen

“In 1294, when a young maidservant in northern Italy unfolded the white linen altar cloth of St. Giusto at the public washhouse of Gruaro, what astonishing sight poured across the linen before her eyes?”

Hidden inside the folds lay a forgotten consecrated Host, and fresh crimson blood was flowing from it across the sacred cloth. Verified by Bishop Giacomo di Ottonello of Concordia and entrusted by Pope Nicholas V to Valvasone, the bloodstained linen has been venerated for over seven centuries inside the Church of the Most Holy Body of Christ.

Closing Prayer:
Lord Jesus Christ, You revealed Your living Blood upon the altar cloth of Gruaro. Teach our hearts to adore even the smallest fragment of Your Blessed Sacrament. Amen.

Music: Traditional Catholic Benediction — O Salutaris Hostia (Choir & Organ)

#EucharisticMiraclesOfTheWorld #MiracleOfGruaro #Valvasone #Italy #OSalutarisHostia #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/gruaro-reel', (_req, res) => {
  res.redirect(302, '/gruaro-valvasone-eucharistic-miracle-reel');
});

app.get('/valvasone-reel', (_req, res) => {
  res.redirect(302, '/gruaro-valvasone-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'bettbrunn-eucharistic-miracle-reel',
  mp4Name: 'bettbrunn-eucharistic-miracle-reel.mp4',
  posterName: 'bettbrunn-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bettbrunn-1125-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bettbrunn-1125-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Bettbrunn (1125) — The Shepherd & The Immovable Host | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Bettbrunn (1125)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—recounting the devout 1125 Bavarian shepherd of Viehbrunn who prayed daily in the meadow before a consecrated Host recessed in his walking staff, the moment it fell onto the grass and became immovably anchored to the earth before both shepherd and parish priest, and Bishop Hartwich of Regensburg’s solemn vow that founded Bettbrunn, Bavaria’s oldest Eucharistic pilgrimage.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 39s • 6.4 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Bettbrunn, Germany (1125) — The Shepherd & The Immovable Host

“In 1125 in a remote Bavarian meadow, when a consecrated Host fell from a devout shepherd’s hollowed walking staff onto the grass, why could neither the weeping shepherd nor the parish priest lift it from the earth?”

Anchored immovably to the meadow soil, the Sacred Host yielded only when Bishop Hartwich of Regensburg arrived in solemn procession and knelt to vow that a chapel to the Blessed Sacrament would be built on that very spot—giving rise to Bettbrunn, Bavaria’s oldest Eucharistic pilgrimage.

Closing Prayer:
Lord Jesus Christ, You asked for a sanctuary of love in the meadow of Bettbrunn. Anchor our restless hearts in deep reverence before Your Blessed Sacrament. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #MiracleOfBettbrunn #Bettbrunn #Bavaria #Germany #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/bettbrunn-reel', (_req, res) => {
  res.redirect(302, '/bettbrunn-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'alboraya-eucharistic-miracle-reel',
  mp4Name: 'alboraya-eucharistic-miracle-reel.mp4',
  posterName: 'alboraya-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Alboraya-1348-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Alboraya-1348-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Alboraya–Almácera (1348) — The Miracle of the Fish | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Alboraya–Almácera (1348)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—recounting the 1348 parish vicar of Alboraya near Valencia swept into the swollen Carraixet ravine while carrying Viaticum, the three fish that rose at the Mediterranean river mouth holding the consecrated Hosts upright in their mouths to place them unharmed into his chalice, and the canonical verification of the Archdiocese of Valencia.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 52s • 7.1 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Alboraya–Almácera, Spain (1348) — The Miracle of the Fish

“In the year 1348, near Valencia, Spain, when a violent flash flood swept three consecrated Hosts out of a priest’s hands toward the Mediterranean Sea, what astonishing sight met him at the mouth of the river?”

Carrying Holy Viaticum across the swollen Carraixet ravine to a dying soul, the vicar of Alboraya was swept away and lost three consecrated Hosts to the current. At the river’s mouth, three fish rose quietly from the water holding the Hosts upright in their open mouths—gently placing them unharmed into the priest’s chalice, verified by the Archdiocese of Valencia.

Closing Prayer:
Lord Jesus Christ, whom even the silent creatures of the sea revered at Alboraya, awaken in our hearts a deeper awe and love for Your Real Presence in the Most Blessed Sacrament. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #MiracleOfAlboraya #Alboraya #Valencia #Spain #PanisAngelicus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/alboraya-reel', (_req, res) => {
  res.redirect(302, '/alboraya-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'morne-rouge-eucharistic-miracle-reel',
  mp4Name: 'morne-rouge-eucharistic-miracle-reel.mp4',
  posterName: 'morne-rouge-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Morne-Rouge-1902-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Morne-Rouge-1902-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Morne-Rouge (1902) — The Sacred Heart Amid the Eruption | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Morne-Rouge (1902)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—recounting May 8, 1902 in Martinique when Mount Pelée erupted and obliterated neighboring Saint-Pierre, Father Mary’s exposition of the Blessed Sacrament in the parish church of Morne-Rouge, the luminous apparition of the Sacred Heart of Jesus within the Host, and the miraculous preservation of the village attested by diocesan archives.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 48s • 7.4 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Morne-Rouge, Martinique (1902) — The Sacred Heart Amid the Eruption

“On May 8, 1902, as Mount Pelée erupted on the island of Martinique and obliterated neighboring Saint-Pierre in moments, what luminous vision appeared upon the altar of nearby Morne-Rouge?”

As volcanic ash darkened the sky, the faithful hurried to their parish church, where Father Mary imparted general absolution, distributed Holy Communion, and exposed the Blessed Sacrament. During solemn adoration, parishioners beheld the luminous Sacred Heart of Jesus shining within the consecrated Host—and Morne-Rouge was miraculously spared that day.

Closing Prayer:
Sacred Heart of Jesus, truly present in the Most Blessed Sacrament, be our refuge in every storm and anchor our souls in Your unfailing mercy. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #MiracleOfMorneRouge #MorneRouge #Martinique #SacredHeart #CantiqueDeJeanRacine #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/morne-rouge-reel', (_req, res) => {
  res.redirect(302, '/morne-rouge-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'cava-dei-tirreni-eucharistic-miracle-reel',
  mp4Name: 'cava-dei-tirreni-eucharistic-miracle-reel.mp4',
  posterName: 'cava-dei-tirreni-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Cava-dei-Tirreni-1656-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Cava-dei-Tirreni-1656-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Cava dei Tirreni (1656) — The Benediction That Halted the Plague | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Cava dei Tirreni (1656)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>bespoke feathered Caravaggio-style historical oil paintings</strong>—recounting May 25, 1656 during the great plague of Naples when Father Angelo Franco led a penitential Eucharistic procession from the Church of the Annunziata up to Monte Castello, imparted Eucharistic Benediction over the dying valley as a sudden storm broke, and saw the plague cease from that very hour.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 54s • 7.4 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Cava dei Tirreni, Italy (1656) — The Benediction That Halted the Plague

“In May of 1656, as a devastating plague claimed thousands of lives across southern Italy, what happened the very hour a parish priest carried the Blessed Sacrament up a hillside to bless the dying valley of Cava dei Tirreni?”

With medicine powerless, Father Angelo Franco of the Church of the Annunziata led surviving townspeople in penitential procession up to Monte Castello on May 25, 1656. Raising the golden monstrance to impart Eucharistic Benediction over the valley, a sudden storm broke—and from that very hour the plague ceased completely, commemorated each year in the Festa di Monte Castello.

Closing Prayer:
Lord Jesus Christ, divine Physician truly present in the Most Blessed Sacrament, as You delivered Cava dei Tirreni in its hour of affliction, stretch forth Your healing blessing over our families and the whole world. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #CavaDeiTirreni #MonteCastello #Italy #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/cava-dei-tirreni-reel', (_req, res) => {
  res.redirect(302, '/cava-dei-tirreni-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'middelburg-leuven-eucharistic-miracle-reel',
  mp4Name: 'middelburg-leuven-eucharistic-miracle-reel.mp4',
  posterName: 'middelburg-leuven-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Middelburg-Leuven-1374-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Middelburg-Leuven-1374-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Middelburg–Leuven (1374) — The Bleeding Host of Flanders | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Middelburg–Leuven (1374)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>bespoke feathered Caravaggio-style historical oil paintings</strong>—recounting Lent of 1374 in Middelburg, Flanders when a consecrated Host turned into living, bleeding Flesh upon the tongue of an unrepentant nobleman, his tearful confession, the canonical investigation by Archbishop Jean de Dormans and theologians of the University of Paris, and six centuries of veneration at the Church of Saint-Jacques in Leuven, Belgium.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 51s • 6.8 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Middelburg–Leuven, Belgium (1374) — The Bleeding Host of Flanders

“During Lent of 1374, inside the parish church of Middelburg in Flanders, what happened the instant a proud and unrepentant nobleman approached the altar and received the consecrated Host upon his tongue?”

Approaching Holy Communion out of mere human respect, Jan van der Meersch suddenly felt the sacred Host turn into living, bleeding Flesh. Overwhelmed by remorse, he placed it in a white linen cloth stained crimson and confessed everything to the parish priest. Examined by Archbishop Jean de Dormans and theologians of the University of Paris, the miraculous Host was transferred in 1380 to Leuven, Belgium, where it has been venerated at the Church of Saint-Jacques for over six centuries.

Closing Prayer:
Lord Jesus Christ, truly present in Body, Blood, Soul, and Divinity, purify our hearts through sincere repentance, that we may ever approach Your holy altar with reverence and burning love. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #MiddelburgLeuven #Leuven #Belgium #Flanders #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/middelburg-leuven-reel', (_req, res) => {
  res.redirect(302, '/middelburg-leuven-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'veroli-eucharistic-miracle-reel',
  mp4Name: 'veroli-eucharistic-miracle-reel.mp4',
  posterName: 'veroli-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Veroli-1570-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Veroli-1570-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Veroli (1570) — The Easter Apparition of the Infant Jesus | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Veroli (1570)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—recounting Easter Monday, March 26, 1570 in the Church of Sant’Erasmo in Veroli, Italy, when a bright star and the radiant Infant Jesus appeared within the consecrated Host during Forty Hours’ Devotion, attested under oath in the diocesan archives by Bishop Ortensio Battisti.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 36s • 5.3 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Veroli, Italy (1570) — The Easter Apparition of the Infant Jesus

On Easter Monday, March 26, 1570, inside the Church of Sant’Erasmo in Veroli, south of Rome, the Blessed Sacrament was exposed for Forty Hours’ Devotion inside a silver chalice. As the faithful knelt in adoration, Giacomo Meloni and the congregation beheld a radiant star upon the consecrated Host—giving way to the Infant Jesus lifting His hand to bless them.

Witnessed for hours by clergy and townspeople alike, the miracle was examined under oath by Bishop Ortensio Battisti and preserved in the diocesan archives, honored each Easter Tuesday at Sant’Erasmo.

Closing Prayer:
Lord Jesus Christ, who revealed Your tender glory upon the altar of Veroli, open the eyes of our faith to behold Your living presence in the Most Blessed Sacrament and fill our hearts with Easter joy. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #MiracleOfVeroli #Veroli #Italy #PanisAngelicus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/veroli-reel', (_req, res) => {
  res.redirect(302, '/veroli-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'moncada-eucharistic-miracle-reel',
  mp4Name: 'moncada-eucharistic-miracle-reel.mp4',
  posterName: 'moncada-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Moncada-1392-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Moncada-1392-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Moncada (1392) — Little Inés & The Divine Child | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Moncada (1392)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—recounting Christmas week of 1392 in Moncada near Valencia, Spain, when five-year-old Inés Alpicat beheld the living Infant Jesus in the Host held by doubting parish priest Father Jaime Carrós, pointed unerringly to the consecrated Host during his private test, and inspired the Convent of the Miracle.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 38s • 5.6 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Moncada, Spain (1392) — Little Inés & The Divine Child

During Christmas week of 1392 in Moncada near Valencia, Spain, parish priest Father Jaime Carrós was silently tormented by doubts over his priestly ordination. At the Elevation of the Host, five-year-old Inés Alpicat cried out with wonder beside her mother that she saw the living Infant Jesus resting in the priest’s hands instead of bread.

Testing the vision privately with an unconsecrated wafer beside a consecrated Host, Father Carrós watched little Inés point unerringly to the consecrated Host. Freed forever from doubt, he attested the miracle before the Archdiocese of Valencia, and her family home became the Convent of the Miracle.

Closing Prayer:
Lord Jesus Christ, truly present in the Most Blessed Sacrament, dispel every shadow of doubt from our souls and grant us the pure, childlike faith of little Inés to adore You with undivided love. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #MiracleOfMoncada #Moncada #Valencia #Spain #CantiqueDeJeanRacine #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/moncada-reel', (_req, res) => {
  res.redirect(302, '/moncada-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'poznan-eucharistic-miracle-reel',
  mp4Name: 'poznan-eucharistic-miracle-reel.mp4',
  posterName: 'poznan-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Poznan-1399-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Poznan-1399-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Poznań (1399) — The Three Luminous Hosts Over the Marsh | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Poznań (1399)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—recounting August 1399 in Poznań, Poland when three stolen consecrated Hosts rose gleaming above a dark marsh outside the city walls, descended peacefully into the kneeling Bishop’s golden chalice, and inspired King Władysław Jagiełło to build the great Gothic Church of Corpus Christi.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 29s • 5.0 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Poznań, Poland (1399) — The Three Luminous Hosts Over the Marsh

In August of 1399, in the Polish city of Poznań, three consecrated Hosts were stolen from the Dominican church and cast into a swampy marsh outside the city walls. Yet neither mud nor water could hide the Lord of Heaven—the three Hosts rose gleaming into the night air above the reeds, beheld by shepherds in the twilight.

Only when the Bishop of Poznań processed out in prayer and lifted his golden chalice did the three luminous Hosts descend peacefully inside. King Władysław Jagiełło soon built the Gothic Church of Corpus Christi upon that very marsh.

Closing Prayer:
Lord Jesus Christ, true Light whom no darkness can ever extinguish, as You shone above the marsh of Poznań, shine forth from the Most Blessed Sacrament to guide our souls in faith and peace. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #MiracleOfPoznan #Poznan #Poland #CorpusChristi #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/poznan-reel', (_req, res) => {
  res.redirect(302, '/poznan-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'patierno-eucharistic-miracle-reel',
  mp4Name: 'patierno-eucharistic-miracle-reel.mp4',
  posterName: 'patierno-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Patierno-1772-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Patierno-1772-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of San Pietro a Patierno (1772) — The Stolen Hosts Revealed by Light | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of San Pietro a Patierno (1772)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—recounting January–February 1772 near Naples, Italy when stolen consecrated Hosts were revealed by columns of golden light and hovering white doves rising from a darkened field, recovered dry and uncorrupted from the damp earth, and confirmed by Cardinal Antonino Sersale with testimony including Saint Alphonsus Maria de’ Liguori.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 34s • 5.2 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of San Pietro a Patierno, Naples, Italy (1772) — The Stolen Hosts Revealed by Light

On January 27, 1772, thieves broke into the parish church of San Pietro a Patierno near Naples and carried off the sacred pyx of consecrated Hosts. Weeks later on February 18, a young peasant named Giuseppe Orefice beheld brilliant shafts of golden light and hovering white doves rising from a darkened field.

Uncovering the earth by lantern light, the parish priest recovered the stolen Hosts completely clean, dry, and uncorrupted despite weeks of winter rain. Cardinal Antonino Sersale led a canonical investigation whose witnesses included Saint Alphonsus Maria de’ Liguori.

Closing Prayer:
Lord Jesus Christ, who guarded Your sacred Body unharmed beneath the soil of Patierno, accept our humble reparation and draw every heart to adore You in the Most Blessed Sacrament. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #SanPietroAPatierno #Patierno #Naples #Italy #StAlphonsusLiguori #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/patierno-reel', (_req, res) => {
  res.redirect(302, '/patierno-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'canosio-eucharistic-miracle-reel',
  mp4Name: 'canosio-eucharistic-miracle-reel.mp4',
  posterName: 'canosio-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Canosio-1630-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Canosio-1630-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Canosio (1630) — The Flood Halted by the Blessed Sacrament | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Canosio (1630)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—recounting 1630 in the Alpine village of Canosio in Piedmont, Italy when parish priest Father Antonio Reinero carried the Most Blessed Sacrament against the roaring Maira River flood, halting and turning back the waters at the Benediction of the Host.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 43s • 6.7 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Canosio, Piedmont, Italy (1630) — The Flood Halted by the Blessed Sacrament

In 1630, relentless Alpine rains swelled the Maira River in Piedmont, northern Italy, into a furious wall of water that swept away bridges and rushed straight toward the mountain village of Canosio. Calling his terrified flock to prayer, parish priest Father Antonio Reinero carried the Most Blessed Sacrament in a golden monstrance out to face the torrent.

As the church bells tolled across the valley, Father Reinero imparted the Benediction of the consecrated Host over the foaming flood. Instantly, the surging river halted, pulled back from the village walls, and subsided quietly within its banks—inspiring a solemn annual Corpus Christi vow recorded in the archives of Canosio.

Closing Prayer:
Lord Jesus Christ, whom wind and waters still obey, as You spared the valley of Canosio from the rushing flood, calm every storm that threatens our hearts and shelter us beneath the mercy of Your Most Blessed Sacrament. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #MiracleOfCanosio #Canosio #Piedmont #Italy #PanisAngelicus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/canosio-reel', (_req, res) => {
  res.redirect(302, '/canosio-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'dronero-eucharistic-miracle-reel',
  mp4Name: 'dronero-eucharistic-miracle-reel.mp4',
  posterName: 'dronero-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Dronero-1631-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Dronero-1631-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Dronero (1631) — The Great Fire Extinguished Before the Host | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Dronero (1631)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—recounting Sunday, August 3, 1631 in Dronero, Piedmont, Italy when Capuchin friar Father Maurizio da Ceva carried the Most Blessed Sacrament directly before a wind-driven inferno sweeping through the town, causing the roaring flames to drop instantly and die out before the consecrated Host.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 44s • 6.9 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Dronero, Piedmont, Italy (1631) — The Great Fire Extinguished Before the Host

On Sunday, August 3, 1631—just one year after the miracle of Canosio—a devastating fire erupted in the neighboring Piedmontese town of Dronero. Fanned by dry summer winds, roaring flames leaped across timber roofs and defied every human effort to halt them.

Walking solemnly out in procession, Capuchin friar Father Maurizio da Ceva raised the gleaming golden monstrance directly before the advancing inferno and blessed the blaze. Instantly, the towering flames dropped downward and died out without consuming another house—an event formally attested by civil and ecclesiastical authorities and commemorated in stone upon the church of Santa Brigida.

Closing Prayer:
Lord Jesus Christ, truly present in the Most Blessed Sacrament, as You extinguished the destructive flames of Dronero, guard our families from every peril and kindle within our souls the pure, peaceful fire of Your love. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #MiracleOfDronero #Dronero #Piedmont #Italy #CantiqueDeJeanRacine #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/dronero-reel', (_req, res) => {
  res.redirect(302, '/dronero-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'mogoro-eucharistic-miracle-reel',
  mp4Name: 'mogoro-eucharistic-miracle-reel.mp4',
  posterName: 'mogoro-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Mogoro-1604-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Mogoro-1604-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Mogoro (1604) — The Imprinted Hosts Upon the Altar Stone | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Mogoro (1604)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—recounting Easter Monday, April 18, 1604 in Mogoro, Sardinia, Italy when two unrepentant men received Holy Communion from Father Salvatore Spiga, felt the consecrated Hosts burn like living coals, spat them onto the sanctuary floor, and left two indelible circular Host imprints etched permanently into solid stone.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 36s • 6.0 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Mogoro, Sardinia, Italy (1604) — The Imprinted Hosts Upon the Altar Stone

On Easter Monday, April 18, 1604, inside the parish church of San Bernardino in Mogoro, Sardinia, Father Salvatore Spiga distributed Holy Communion during Mass. Two young men living in grave public sin approached the altar rail without repentance—and the instant the consecrated Hosts touched their tongues, they burned like living fire, causing both men to spit them onto the stone floor and flee.

When Father Spiga hurried down to recover the Most Blessed Sacrament, two clear circular impressions of the Hosts had etched permanently into the solid sanctuary stone. Authenticated by the Bishop of Ales-Terralba, the miraculous stone slab was cut from the floor and remains venerated in Mogoro over four centuries later.

Closing Prayer:
Lord Jesus Christ, whose burning holiness left its mark upon the stone of Mogoro, cleanse our hearts through sincere repentance and awe, that we may always approach Your Most Blessed Sacrament with purity and love. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #MiracleOfMogoro #Mogoro #Sardinia #Italy #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/mogoro-reel', (_req, res) => {
  res.redirect(302, '/mogoro-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'asti-eucharistic-miracle-reel',
  mp4Name: 'asti-eucharistic-miracle-reel.mp4',
  posterName: 'asti-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Asti-1535-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Asti-1535-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Asti (1535) — The Bleeding Host of San Secondo | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Asti (1535)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> with a gentle closing musical swell and natural fade, illustrated exclusively with <strong>distinct feathered Caravaggio-style historical oil paintings</strong>—recounting July 25, 1535 in the Collegiate Church of San Secondo in Asti, Italy when Father Domenico Occelli broke the consecrated Host amid sudden doubt, living crimson Blood streamed onto the paten and linen corporal before kneeling townsfolk and Imperial soldiers, and Pope Paul III formally recognized the wonder.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 36s • 6.5 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Asti, Piedmont, Italy (1535) — The Bleeding Host of San Secondo

On July 25, 1535, the Feast of Saint James, Father Domenico Occelli celebrated Holy Mass in the Collegiate Church of San Secondo in Asti, northern Italy. Suddenly assailed by a temptation of doubt regarding the Real Presence, he broke the consecrated Host over the golden paten—and bright living crimson Blood poured from the fractured edges onto the white linen corporal.

Weeping with repentance, he lifted the bleeding Host as townspeople and armored Imperial soldiers of Emperor Charles V fell to their knees around the sanctuary steps. Informed of the sworn testimonies, Pope Paul III formally recognized the miracle and granted a plenary indulgence to pilgrims visiting San Secondo.

Closing Prayer:
Lord Jesus Christ, who answered human doubt with the mercy of Your living Blood upon the altar of Asti, heal our unbelief and deepen our lifelong adoration before Your Most Blessed Sacrament. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #MiracleOfAsti #Asti #SanSecondo #Piedmont #Italy #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/asti-reel', (_req, res) => {
  res.redirect(302, '/asti-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'brussels-eucharistic-miracle-reel',
  mp4Name: 'brussels-eucharistic-miracle-reel.mp4',
  posterName: 'brussels-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Brussels-1370-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Brussels-1370-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Brussels (1370) — The Bleeding Hosts of St. Gudula | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Brussels (1370)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—recounting Good Friday of 1370 in Brussels, Belgium when stolen consecrated Hosts poured forth living blood after being slashed with knives, leading to canonical authentication and solemn veneration in the Cathedral of St. Michael and St. Gudula.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 12s • 4.7 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Brussels, Belgium (1370) — The Bleeding Hosts of St. Gudula

On Good Friday in 1370, stolen consecrated Hosts were taken to Brussels and slashed with knives in bitter defiance. Instantly, fresh living blood poured from the wounds—striking the desecrators with terror until they confessed before the parish curate of Notre-Dame.

Following rigorous medieval inquiry, civil and Church authorities authenticated the relics and carried them in solemn procession to the Cathedral of St. Gudula. Popes and Belgian monarchs honored the miracle with stained-glass windows, tapestries, and precious reliquaries.

Closing Prayer:
Lord Jesus Christ, whose living Blood testified to Your Real Presence upon the altar of Brussels, accept our humble reparation for every offense against the Eucharist, and draw all hearts to adore You in spirit and in truth. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #MiracleOfBrussels #Brussels #StGudula #Belgium #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/brussels-reel', (_req, res) => {
  res.redirect(302, '/brussels-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'valencia-eucharistic-miracle-reel',
  mp4Name: 'valencia-eucharistic-miracle-reel.mp4',
  posterName: 'valencia-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Valencia-Santo-Caliz-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Valencia-Santo-Caliz-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Valencia (1392) — The Holy Chalice of the Last Supper | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Valencia (Santo Cáliz)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—exploring the venerable Holy Chalice (<em>Santo Cáliz</em>) enshrined in the Gothic chapel of Valencia Cathedral, carved from ancient Middle Eastern red agate and revered from Jerusalem to Spain as the sacred cup of the Last Supper.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 10s • 4.5 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Valencia, Spain (1392) — The Holy Chalice of the Last Supper

Preserved within Valencia’s Gothic cathedral is the venerable Santo Cáliz, identified by ancient Christian tradition as the very cup used by Christ at the Last Supper. Carved from deep Middle Eastern red agate, it was revered in Jerusalem before reaching Spain for safekeeping.

Archaeological and liturgical scholars have traced the upper agate bowl alongside its medieval gold base and handles. Enshrined today in the Chapel of the Holy Chalice, this sacred vessel has drawn generations of pilgrims and Supreme Pontiffs including Saint John Paul II in solemn Eucharistic adoration.

Closing Prayer:
Lord Jesus Christ, who gave us Your Body and Blood on the night before Your Passion, as we honor the Holy Chalice of Valencia, unite our lives to Your sacrifice and nourish us at the altar of Your eternal love. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #SantoCaliz #Valencia #HolyChalice #Spain #PanisAngelicus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/valencia-reel', (_req, res) => {
  res.redirect(302, '/valencia-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'caravaca-de-la-cruz-eucharistic-miracle-reel',
  mp4Name: 'caravaca-de-la-cruz-eucharistic-miracle-reel.mp4',
  posterName: 'caravaca-de-la-cruz-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Caravaca-de-la-Cruz-1231-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Caravaca-de-la-Cruz-1231-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Caravaca de la Cruz (1231) — The Luminous Cross & Living Child | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Caravaca de la Cruz (1231)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—recounting 1231 in Caravaca de la Cruz, Spain when captive priest Don Ginés Pérez Chirinos celebrated Mass before Moorish King Zeyt-Abu-Zeyt, a luminous two-barred Cross descended above the altar, and the radiant Child Jesus appeared in the consecrated Host.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 15s • 4.7 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Caravaca de la Cruz, Spain (1231) — The Luminous Cross & Living Child in the Host

In 1231, captive priest Don Ginés Pérez Chirinos paused during Holy Mass before Moorish King Zeyt-Abu-Zeyt when he noticed no crucifix stood upon the altar. Suddenly, a luminous two-barred Cross descended from above, and at the consecration the king beheld a radiant Child within the Host.

Overwhelmed by grace, the king and his entire court embraced the Catholic faith and received Baptism. Recorded by Franciscan historian Gilles de Zamora, the miracle led the Holy See to grant Caravaca de la Cruz the rare privilege of a Perpetual Jubilee every seven years.

Closing Prayer:
Lord Jesus Christ, who revealed Your tender glory through the Cross and the consecrated Host at Caravaca, draw every searching soul into the light of Your Gospel, and reign forever in our hearts through Your Most Blessed Sacrament. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #CaravacaDeLaCruz #VeraCruz #Spain #CantiqueDeJeanRacine #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/caravaca-de-la-cruz-reel', (_req, res) => {
  res.redirect(302, '/caravaca-de-la-cruz-eucharistic-miracle-reel');
});

app.get('/caravaca-reel', (_req, res) => {
  res.redirect(302, '/caravaca-de-la-cruz-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'kranenburg-eucharistic-miracle-reel',
  mp4Name: 'kranenburg-eucharistic-miracle-reel.mp4',
  posterName: 'kranenburg-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Kranenburg-1280-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Kranenburg-1280-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Kranenburg (1280) — The Miraculous Crucifix Within the Tree | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Kranenburg (1280)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—recounting 1280 in Kranenburg, Germany when an afflicted shepherd hid an unswallowable consecrated Host inside a hollow tree trunk, and years later a perfectly formed Crucifix was found grown within the split timber, enshrined in a Gothic pilgrimage church completed in 1444.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 11s • 4.4 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Kranenburg, Germany (1280) — The Miraculous Crucifix Within the Tree

In 1280 in Kranenburg, an afflicted shepherd unable to swallow the Sacred Host hid it fearfully inside a hollow garden tree. Haunted by remorse, he confessed to his pastor—and when the tree was later felled and split open, a perfectly carved Crucifix was found formed within.

Verified by the Bishops of Cologne, word of the wonder swept across the Lower Rhine. By 1444 the faithful completed a noble Gothic church to enshrine the Miraculous Crucifix, enriched down through the centuries with papal indulgences and unwavering devotion.

Closing Prayer:
Lord Jesus Christ, who imprinted the sign of Your Passion where the Sacred Host was hidden in Kranenburg, grant us contrite and steadfast hearts, that we may never shrink from Your love in the Most Blessed Sacrament. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #MiracleOfKranenburg #Kranenburg #Germany #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/kranenburg-reel', (_req, res) => {
  res.redirect(302, '/kranenburg-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'stiphout-eucharistic-miracle-reel',
  mp4Name: 'stiphout-eucharistic-miracle-reel.mp4',
  posterName: 'stiphout-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Stiphout-1342-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Stiphout-1342-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Stiphout (1342) — The Tabernacle Spared Amid the Flames | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Stiphout (1342)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gregorian Chant <em>O Salutaris Hostia</em></strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—recounting 1342 in Stiphout, Netherlands when lightning engulfed the parish church, layman Jan Baloys broke through a sanctuary window into the blaze, and found the furious flames miraculously parted around the tabernacle, rescuing the unharmed Hosts.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 13s • 5.1 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Stiphout, Netherlands (1342) — The Tabernacle Spared Amid the Flames

In 1342, a violent lightning bolt struck the parish church of Stiphout, wrapping the nave in roaring flames. With the doors blocked by intense heat, faithful layman Jan Baloys shattered a high window near the altar with an iron bar and lowered himself into the smoke.

Inside the burning church, Baloys beheld a breathtaking sight: the furious flames had miraculously drawn back from the tabernacle. Lifting the unharmed Hosts to safety, he carried them out before watching crowds, and the rebuilt church honored those incorrupt Hosts for over two centuries.

Closing Prayer:
Lord Jesus Christ, whom fire and storm obey, as You parted the flames around Your altar in Stiphout, strengthen our courage to defend and adore Your Real Presence in the Most Blessed Sacrament all the days of our lives. Amen.

Music: Gregorian Chant — O Salutaris Hostia

#EucharisticMiraclesOfTheWorld #MiracleOfStiphout #Stiphout #Netherlands #OSalutarisHostia #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/stiphout-reel', (_req, res) => {
  res.redirect(302, '/stiphout-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'bruges-eucharistic-miracle-reel',
  mp4Name: 'bruges-eucharistic-miracle-reel.mp4',
  posterName: 'bruges-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bruges-1203-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bruges-1203-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Bruges (1203) — The Relic of the Holy Blood | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Bruges (1203)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—tracing the eleventh-century Byzantine rock-crystal ampoule containing Christ’s Precious Blood brought from Constantinople to Flanders and venerated every Ascension Day in the Basilica of the Holy Blood in Bruges.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 11s • 4.9 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Bruges, Belgium (1203) — The Relic of the Holy Blood

Since the thirteenth century, Bruges has guarded one of Christendom’s most revered treasures: the Relic of the Holy Blood. Originally preserved among the imperial Passion relics in Constantinople, the sacred vial arrived in Flanders after the Fourth Crusade.

Modern archaeological studies confirm that the rock-crystal ampoule dates back to the eleventh century, matching authentic Byzantine craftsmanship. Guarded within the Basilica of the Holy Blood, the relic remains the heart of the annual Ascension Day Procession in Bruges under the care of the Church.

Closing Prayer:
Lord Jesus Christ, who shed Your Precious Blood for the redemption of the world and entrusted this sacred memorial to the faithful of Bruges, deepen our reverence for Your Sacrifice upon the altar, and unite our lives forever to Your redeeming love. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus (K. 618)

#EucharisticMiraclesOfTheWorld #MiracleOfBruges #HolyBlood #Bruges #Belgium #AveVerumCorpus #Mozart #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/bruges-reel', (_req, res) => {
  res.redirect(302, '/bruges-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'dijon-eucharistic-miracle-reel',
  mp4Name: 'dijon-eucharistic-miracle-reel.mp4',
  posterName: 'dijon-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Dijon-1430-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Dijon-1430-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Dijon (1430) — The Bleeding Host of Burgundy | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Dijon (1430)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—recounting 1430 in Dijon, France when a woman prying a hidden consecrated Host from an old reliquary caused living blood to flow and form Christ’s enthroned image amid the Passion instruments, honored by Pope Eugene IV and Duke Philip the Good.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 19s • 5.0 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Dijon, France (1430) — The Bleeding Host of Burgundy

In 1430 in Dijon, a woman purchased an old monstrance unaware it still held a consecrated Host. Trying to pry it loose with a knife, she watched in terror as living blood poured forth and formed the detailed image of Christ enthroned amid the instruments of His Passion.

Penitent and trembling, she confessed to Canon Anelon, who placed the miraculous Host in ecclesiastical custody. Recognized by Pope Eugene IV and entrusted to Duke Philip the Good of Burgundy, the Sacred Host was venerated for over three centuries until the French Revolution.

Closing Prayer:
Lord Jesus Christ, who revealed the mystery of Your Passion upon the wounded Host of Dijon, forgive every irreverence offered to Your Body and Blood, and grant us contrite hearts to adore You enthroned in glory upon every altar. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #MiracleOfDijon #Dijon #Burgundy #France #CantiqueDeJeanRacine #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/dijon-reel', (_req, res) => {
  res.redirect(302, '/dijon-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'breda-eucharistic-miracle-reel',
  mp4Name: 'breda-eucharistic-miracle-reel.mp4',
  posterName: 'breda-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Breda-Niervaart-1300-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Breda-Niervaart-1300-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Breda–Niervaart (1300) — The Incorrupt Host Beneath the Earth | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Breda–Niervaart (1300)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by the solemn instrumental <strong>Johann Sebastian Bach’s <em>Air on the G String</em> (Orchestral Suite No. 3, BWV 1068)</strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—recounting June 24, 1300 when farmer Jan Bautoen lifted a clod of soil near Niervaart to uncover a stolen consecrated Host spotless beneath the earth, authenticated by the Bishop of Liège and solemnly translated in 1449 to Breda.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 15s • 4.9 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Breda–Niervaart, Netherlands (1300) — The Incorrupt Host Beneath the Earth

On June 24, 1300, a consecrated Host was stolen and discarded in the fields during wartime pillaging. Hoeing near Niervaart, farmer Jan Bautoen lifted a heavy clod of mud and discovered the Sacred Host resting beneath the soil, completely pristine and unstained.

The village pastor carried the unharmed Sacrament back to the altar. After an official canonical inquiry by the Bishop of Liège confirmed the wonder, the miraculous Host was transferred in 1449 to the Collegiate Church of Our Lady in Breda, inspiring centuries of Eucharistic devotion.

Closing Prayer:
Lord Jesus Christ, who preserved Your Sacred Body spotless beneath the earth at Niervaart and drew multitudes in devotion to Breda, keep our faith pure amid every trial, and let us seek You first in the Most Blessed Sacrament. Amen.

Music: Johann Sebastian Bach — Air on the G String (Orchestral Suite No. 3, BWV 1068)

#EucharisticMiraclesOfTheWorld #MiracleOfBreda #Niervaart #Breda #Netherlands #Bach #AirOnTheGString #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/breda-reel', (_req, res) => {
  res.redirect(302, '/breda-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'cimballa-eucharistic-miracle-reel',
  mp4Name: 'cimballa-eucharistic-miracle-reel.mp4',
  posterName: 'cimballa-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Cimballa-1370-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Cimballa-1370-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Cimballa (1370) — The Blood-Soaked Corporal of Repentance | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Cimballa (1370)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—recounting 1370 in Cimballa, Spain when doubting pastor Don Tommaso witnessed the consecrated Host become living flesh and soak the altar linens with blood during Sunday Mass, verified by the Diocese of Tarazona and venerated each September 12.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 23s • 5.3 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Cimballa, Spain (1370) — The Blood-Soaked Corporal of Repentance

In 1370 in Cimballa, parish priest Don Tommaso suffered agonizing interior doubts about Christ’s Real Presence. During Sunday Mass, right after the words of consecration, he watched the Host visibly become living flesh and pour out fresh blood, soaking the altar linens before the congregation.

Weeping in repentance, Don Tommaso humbled himself before his people and entered a monastery in penance and prayer. Verified by the Diocese of Tarazona, the blood-soaked corporal is still exposed in Cimballa every September 12 for solemn veneration.

Closing Prayer:
Lord Jesus Christ, whose merciful Blood answered a priest’s hidden doubt upon the altar of Cimballa, banish every shadow of unbelief from our minds, and grant us the grace to approach Your Sacred Mystery with trembling faith and love. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #MiracleOfCimballa #Cimballa #Tarazona #Spain #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/cimballa-reel', (_req, res) => {
  res.redirect(302, '/cimballa-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'salzano-eucharistic-miracle-reel',
  mp4Name: 'salzano-eucharistic-miracle-reel.mp4',
  posterName: 'salzano-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Salzano-1517-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Salzano-1517-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Salzano (1517) — The Adoring Donkeys Along the Viaticum Path | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Salzano (1517)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by the reverent and melodic <strong>César Franck’s <em>Panis Angelicus</em></strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—recounting August 1517 in Salzano, Italy when Chaplain Father Lorenzo carried Holy Viaticum across meadows by the Muson River and grazing donkeys knelt in genuflection and escorted the Blessed Sacrament, verified in 1536 by Jesuit Servant of God Father Simone Rodriguez.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 22s • 5.1 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Salzano, Italy (1517) — The Adoring Donkeys Along the Viaticum Path

In August 1517, Chaplain Father Lorenzo of Salzano hurried with an altar boy to bring Holy Viaticum to a dying villager. Crossing meadows beside the Muson River, grazing donkeys ran toward the priest, knelt in clear genuflection before the Blessed Sacrament, and escorted Him to the sickbed.

Only after Father Lorenzo finished administering the Last Rites did the humble creatures kneel once more and return to pasture. In 1536, Jesuit Servant of God Father Simone Rodriguez examined the sworn curial testimonies in the parish archives of Salzano, preserving the miracle in Jesuit chronicles.

Closing Prayer:
Lord Jesus Christ, whose hidden majesty even speechless creatures knelt to honor along the paths of Salzano, awaken our souls whenever You draw near in Holy Communion, that with all creation we may bow before You and love You above all things. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #MiracleOfSalzano #Salzano #Italy #PanisAngelicus #CesarFranck #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/salzano-reel', (_req, res) => {
  res.redirect(302, '/salzano-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'scete-eucharistic-miracle-reel',
  mp4Name: 'scete-eucharistic-miracle-reel.mp4',
  posterName: 'scete-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Scete-Desert-4th-Century-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Scete-Desert-4th-Century-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Scete Desert (4th Century) — The Apparition Witnessed by the Desert Fathers | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Scete Desert (4th Century)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gregorian Chant <em>O Salutaris Hostia</em></strong> with a gentle closing musical swell and natural fade, illustrated with <strong>period-authentic fourth-century Coptic desert Caravaggio-style oil paintings</strong>—recounting one of Christianity’s earliest monastic testimonies from the <em>Sayings of the Desert Fathers</em> in Egypt’s Scete Desert, depicting the luminous apparition of the Christ Child upon the altar and the doubting monk’s tearful confession of faith.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 11s • 4.5 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Scete Desert, Egypt (4th Century) — The Apparition Witnessed by the Desert Fathers

Recorded in the ancient Sayings of the Desert Fathers, an earnest monk in Egypt’s Scete Desert once claimed the Eucharist was only a symbol. Gently corrected by two elders, he prayed with them all week until Sunday’s liturgy, when all three beheld the apparition of the Christ Child upon the altar.

Overcome with trembling repentance at the sight of the living Sacrifice, the young monk cried aloud his confession of faith that the bread truly is Christ’s Body—and immediately the Host resumed the humble appearance of bread so he might communicate in peace.

Closing Prayer:
Lord Jesus Christ, who answered the prayers of the Desert Fathers in Scete and turned doubt into radiant confession, open our spiritual eyes to recognize You under the veil of bread and wine, and grant us worthy hearts to receive You. Amen.

Music: Gregorian Chant — O Salutaris Hostia

#EucharisticMiraclesOfTheWorld #SceteDesert #DesertFathers #Egypt #OSalutarisHostia #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/scete-reel', (_req, res) => {
  res.redirect(302, '/scete-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'herentals-eucharistic-miracle-reel',
  mp4Name: 'herentals-eucharistic-miracle-reel.mp4',
  posterName: 'herentals-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Herentals-1412-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Herentals-1412-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Herentals (1412) — The Five Hosts in the Shape of a Cross | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Herentals (1412)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gregorian Chant <em>O Salutaris Hostia</em></strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—recounting 1412 near Herentals, Belgium when thief Jan van Langerstede hid five stolen consecrated Hosts inside a rabbit burrow in the field of <em>De Hegge</em>, only for townsfolk eight days later to discover all five Hosts standing upright in glowing light, arranged in the exact form of a Cross.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 17s • 5.2 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Herentals, Belgium (1412) — The Five Hosts in the Shape of a Cross

In 1412 near Herentals, a thief named Jan van Langerstede stole five consecrated Hosts from Poederle. Frozen by an unseen power in the field of De Hegge, he hid them in a rabbit burrow—and upon his confession eight days later, crowds found all five Hosts standing upright in glowing light, arranged in the shape of a Cross.

Authenticated by ecclesiastical and civil authorities in 1441, the recovered Hosts were borne in solemn procession between Poederle and Herentals. A pilgrimage chapel rose upon the field of De Hegge, later honored by Bishop Jean Malderus and Pope Benedict XIV.

Closing Prayer:
Lord Jesus Christ, who raised Your five sacred Hosts into the sign of the Cross in the fields of Herentals, preserve our faith unharmed through every storm, and draw wandering hearts back to Your mercy at the altar. Amen.

Music: Gregorian Chant — O Salutaris Hostia

#EucharisticMiraclesOfTheWorld #MiracleOfHerentals #Herentals #DeHegge #Belgium #OSalutarisHostia #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/herentals-reel', (_req, res) => {
  res.redirect(302, '/herentals-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'gorkum-eucharistic-miracle-reel',
  mp4Name: 'gorkum-eucharistic-miracle-reel.mp4',
  posterName: 'gorkum-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Gorkum-El-Escorial-1572-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Gorkum-El-Escorial-1572-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Gorkum & El Escorial (1572) — La Sagrada Forma | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Gorkum & El Escorial (1572)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—recounting 1572 in Gorkum, Holland when mercenaries trampled a consecrated Host with a spiked boot causing three wounds to bleed fresh Blood, rescued by Canon Jean van der Delft and enshrined in 1594 by King Philip II at the Royal Monastery of San Lorenzo in El Escorial as <em>La Sagrada Forma</em>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 18s • 5.2 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Gorkum & El Escorial (1572) — La Sagrada Forma

In 1572 in Gorkum, Protestant mercenaries stormed the Catholic parish church and trampled a consecrated Host with a spiked boot, fracturing it into three pieces. Immediately fresh Blood welled from three crimson wounds, moving a witness to summon Canon Jean van der Delft to rescue the sacred fragments.

Guarded through years of persecution, the wounded Host was presented in 1594 to King Philip II of Spain and entrusted to the Royal Monastery of San Lorenzo in El Escorial. Revered as La Sagrada Forma, it remains incorrupt and deeply venerated each autumn.

Closing Prayer:
Lord Jesus Christ, who answered sacrilege at Gorkum with silent, bleeding mercy and preserved Your wounded Host at El Escorial, accept our reparation for all indifference, and kindle in us tender devotion to Your Real Presence. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #Gorkum #ElEscorial #LaSagradaForma #Spain #CantiqueDeJeanRacine #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/gorkum-reel', (_req, res) => {
  res.redirect(302, '/gorkum-eucharistic-miracle-reel');
});

app.get('/el-escorial-reel', (_req, res) => {
  res.redirect(302, '/gorkum-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'weiten-eucharistic-miracle-reel',
  mp4Name: 'weiten-eucharistic-miracle-reel.mp4',
  posterName: 'weiten-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Weiten-Raxendorf-1411-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Weiten-Raxendorf-1411-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Weiten–Raxendorf (1411) — The Glowing Host Upon the Stony Road | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Weiten–Raxendorf (1411)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—recounting 1411 in Austria when a thief’s horse froze motionless in the valley of Mühldorf and dropped a stolen consecrated Host, which pious villager Scheck found radiant on the stones, divided into two halves joined by delicate threads of bleeding flesh.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 20s • 4.9 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Weiten–Raxendorf, Austria (1411) — The Glowing Host Upon the Stony Road

In 1411 in Austria, a thief stole a consecrated Host from Weiten’s parish church and rode into the valley of Mühldorf. His horse froze motionless before bolting forward, dropping the Host unseen—until a devout woman named Scheck found it blazing with heavenly light, split in two yet joined by delicate threads of bleeding flesh.

Moved to tears, she built a small chapel on the very spot where the Host had fallen. As crowds of pilgrims flocked from across Austria, Church authorities built a noble pilgrimage church in Weiten–Raxendorf to honor the miracle.

Closing Prayer:
Lord Jesus Christ, who shone with tender glory upon the stony road of Weiten and revealed Your wounded love in the divided Host, heal the brokenness within our hearts, and unite Your Church in steadfast devotion before the altar. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #WeitenRaxendorf #Weiten #Austria #CantiqueDeJeanRacine #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/weiten-reel', (_req, res) => {
  res.redirect(302, '/weiten-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'alcoy-eucharistic-miracle-reel',
  mp4Name: 'alcoy-eucharistic-miracle-reel.mp4',
  posterName: 'alcoy-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Alcoy-1568-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Alcoy-1568-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Alcoy (1568) — The Pointing Hand of the Infant Jesus | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Alcoy (1568)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> with a gentle closing musical swell and natural fade, illustrated with <strong>feathered Caravaggio-style historical oil paintings</strong>—recounting January 29, 1568 in Alcoy, Spain when widow María Miralles prayed before a statue of the Infant Jesus that pointed toward the thief’s stable, where Pastor Don Antonio recovered the hidden silver pyx containing all three Hosts restored intact.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 24s • 5.5 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Alcoy, Spain (1568) — The Pointing Hand of the Infant Jesus

On January 29, 1568, a desperate thief broke into Alcoy’s parish church, consumed three consecrated Hosts, and buried the empty silver pyx in his stable. While townsfolk prayed in grief, devout widow María Miralles knelt before a statue of the Infant Jesus, which miraculously raised its finger toward the thief’s home.

Hurrying to the stable, Pastor Don Antonio uncovered the silver pyx—and inside rested the three consecrated Hosts, restored whole and radiant. Verified by the Diocese of Valencia, Alcoy still celebrates this miracle every Corpus Christi.

Closing Prayer:
Lord Jesus Christ, who guided Your faithful widow in Alcoy to rescue Your Most Blessed Sacrament and bring a sinner to repentance, guard our parishes in reverence and faith, and keep us ever faithful at Your altar. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #MiracleOfAlcoy #Alcoy #Valencia #Spain #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/alcoy-reel', (_req, res) => {
  res.redirect(302, '/alcoy-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'scala-eucharistic-miracle-reel',
  mp4Name: 'scala-eucharistic-miracle-reel.mp4',
  posterName: 'scala-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Scala-1732-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Scala-1732-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Scala (1732) — The Signs of the Passion in the Host | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Animated Short Video 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Scala (1732)',
  summaryHtml: 'Animated short video from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Anton Bruckner’s <em>Locus Iste</em></strong> with ambient golden embers, continuous camera motion, and seamless dissolves—recounting September 1732 at the Monastery of the Most Holy Redeemer in Scala when St. Alphonsus Liguori, Bishop Tommaso Falcoia, and the Redemptoristine nuns beheld the signs of Christ’s Passion glowing within the exposed consecrated Host.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 27s • 13.0 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Scala, Italy (1732) — The Signs of the Passion in the Host

In September 1732, high above the Amalfi Coast at the Monastery of the Most Holy Redeemer in Scala, Bishop Tommaso Falcoia, St. Alphonsus Liguori, and the Redemptoristine nuns knelt in silent adoration before the exposed Blessed Sacrament.

Suddenly, within the golden monstrance, the consecrated Host shone with living light—revealing the Cross, the crown of thorns, and the sacred signs of Christ’s Passion repeatedly over three months. St. Alphonsus Liguori recorded the miracle in sworn letters preserved to this day.

Closing Prayer:
Lord Jesus Christ, who revealed the signs of Your Passion in the consecrated Host at Scala before St. Alphonsus Liguori, awaken in our hearts a burning love for Your Real Presence, and keep us faithful at Your altar. Amen.

Music: Anton Bruckner — Locus Iste (WAB 23)

#EucharisticMiraclesOfTheWorld #Scala #Italy #StAlphonsusLiguori #LocusIste #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/scala-reel', (_req, res) => {
  res.redirect(302, '/scala-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'volterra-eucharistic-miracle-reel',
  mp4Name: 'volterra-eucharistic-miracle-reel.mp4',
  posterName: 'volterra-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Volterra-1472-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Volterra-1472-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Volterra (1472) — The Elevated Hosts | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Animated Short Video 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Volterra (1472)',
  summaryHtml: 'Animated short video from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> with ambient golden embers, continuous camera motion, and seamless dissolves—recounting 1472 in Tuscany when a soldier hurled a stolen ivory ciborium against the cathedral wall and the consecrated Hosts rose suspended in blinding light, bringing the soldier to weep in repentance.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 03s • 18.2 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Volterra, Italy (1472) — The Elevated Hosts

In 1472, mercenary soldiers sacked the Tuscan city of Volterra. One soldier forced open the cathedral tabernacle, stole an ivory ciborium, and hurled the consecrated Hosts against the outer stone wall—but instantly the Sacred Hosts rose into the air, suspended in blinding light before Friar Biagio Lisci and stunned citizens.

Overcome by awe, the soldier fell weeping to the stones in repentance. Reverently gathered and returned to the cathedral altar, the miracle remains preserved in Volterra’s historic archives.

Closing Prayer:
Lord Jesus Christ, who raised Your wounded Hosts in gentle majesty at Volterra, melt every hardened heart with sorrow for sin, and keep us faithful before Your altar. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #Volterra #Italy #CantiqueDeJeanRacine #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/volterra-reel', (_req, res) => {
  res.redirect(302, '/volterra-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'ponferrada-eucharistic-miracle-reel',
  mp4Name: 'ponferrada-eucharistic-miracle-reel.mp4',
  posterName: 'ponferrada-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Ponferrada-1533-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Ponferrada-1533-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Ponferrada (1533) — Lights Over the Brambles | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Animated Short Video 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Ponferrada (1533)',
  summaryHtml: 'Animated short video from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> with ambient golden embers, continuous camera motion, and seamless dissolves—recounting 1533 in Spain when stolen consecrated Hosts hidden in wild blackberry brambles on the Arenal Field shone with nocturnal flames and hovering white doves until local miller Nogaledo recovered them unharmed.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 07s • 11.4 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Ponferrada, Spain (1533) — Lights Over the Brambles

In 1533 in Ponferrada, greed moved Juan de Benavente to steal his parish’s wooden tabernacle and silver ciborium. Unable to sink them in the Sil River, he hid the Sacred Hosts in thick brambles on the Arenal Field—where mysterious flames burned by night and white doves hovered by day.

Guided to the thorns, miller Nogaledo recovered the Hosts unharmed, the thief publicly confessed in repentance, and townsfolk built a chapel on the field.

Closing Prayer:
Lord Jesus Christ, who revealed Your hidden presence at Ponferrada with heavenly light and gentle doves, lead lost souls back to contrition, and teach us to adore You in truth. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #Ponferrada #Spain #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/ponferrada-reel', (_req, res) => {
  res.redirect(302, '/ponferrada-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'erding-eucharistic-miracle-reel',
  mp4Name: 'erding-eucharistic-miracle-reel.mp4',
  posterName: 'erding-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Erding-1417-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Erding-1417-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Erding (1417) — The Hovering Host | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Animated Short Video 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Erding (1417)',
  summaryHtml: 'Animated short video from <em>The Eucharistic Miracles of the World</em> underscored by <strong>J. S. Bach’s <em>Air on the G String</em></strong> with ambient golden embers, continuous camera motion, and seamless dissolves—recounting Holy Thursday 1417 in Bavaria when a stolen consecrated Host slipped from a remorseful peasant’s coat and hovered ablaze with light until the Bishop of Freising arrived to receive It on his golden paten.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 03s • 8.8 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Erding, Germany (1417) — The Hovering Host

On Holy Thursday in 1417, an ignorant Bavarian peasant hid a consecrated Host in his coat, mistaking it for a charm for prosperity. Stricken with remorse on the road, he beheld the Sacred Host slip free and hover ablaze with light above the earth.

Only when the Bishop of Freising arrived in solemn prayer did the Host descend onto his golden paten. Beside that wayside field, the faithful raised the Sanctuary of the Holy Blood.

Closing Prayer:
Lord Jesus Christ, who shone above the Bavarian road on Holy Thursday, purify our hearts from superstition and fear, and grant us childlike reverence at Your table. Amen.

Music: J. S. Bach — Air on the G String

#EucharisticMiraclesOfTheWorld #Erding #Germany #Bach #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/erding-reel', (_req, res) => {
  res.redirect(302, '/erding-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'gerona-eucharistic-miracle-reel',
  mp4Name: 'gerona-eucharistic-miracle-reel.mp4',
  posterName: 'gerona-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Gerona-1297-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Gerona-1297-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Gerona (1297) — El Sant Dubte | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Animated Short Video 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Gerona (1297)',
  summaryHtml: 'Animated short video from <em>The Eucharistic Miracles of the World</em> underscored by <strong>W. A. Mozart’s <em>Ave Verum Corpus</em></strong> with ambient golden embers, continuous camera motion, and seamless dissolves—recounting 1297 at Gerona’s Benedictine monastery of San Daniele when a doubting celebrant’s consecrated Host transformed into living crimson Flesh witnessed upon the altar corporal and venerated for centuries as <em>El Sant Dubte</em>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 05s • 8.6 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Gerona, Spain (1297) — El Sant Dubte

In 1297 at Gerona’s Benedictine monastery of San Daniele, a priest celebrating Mass felt sudden doubt over Christ’s Real Presence. As he moved to consume the consecrated Host, it swelled into living flesh upon his tongue.

Trembling, he wrapped the Host in an altar corporal while a silent nun watched from the gallery above—and afterward beheld crimson Flesh dripping with fresh Blood. Verified by the Bishop, the relic was revered for over six centuries as El Sant Dubte.

Closing Prayer:
Lord Jesus Christ, who answered a priest’s wavering heart in Gerona with Your living Flesh, strengthen our faith when shadows press near, and hold us fast in Your Real Presence. Amen.

Music: W. A. Mozart — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #Gerona #ElSantDubte #Spain #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/gerona-reel', (_req, res) => {
  res.redirect(302, '/gerona-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'marseille-en-beauvaisis-eucharistic-miracle-reel',
  mp4Name: 'marseille-en-beauvaisis-eucharistic-miracle-reel.mp4',
  posterName: 'marseille-en-beauvaisis-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Marseille-en-Beauvaisis-1533-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Marseille-en-Beauvaisis-1533-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Marseille-en-Beauvaisis (1533) — The Snow-Cleared Stone | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Animated Short Video 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Marseille-en-Beauvaisis (1533)',
  summaryHtml: 'Animated short video from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> with ambient golden embers, continuous camera motion, and seamless dissolves—recounting New Year’s Day 1533 in France when villager Jean Moucque noticed a single roadside boulder completely bare of snow during a fierce blizzard and uncovered stolen consecrated Hosts resting completely unharmed beneath it.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 05s • 9.3 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Marseille-en-Beauvaisis, France (1533) — The Snow-Cleared Stone

In late 1532, thieves stole a silver ciborium from the parish of Marseille-en-Beauvaisis and abandoned the Sacred Hosts beneath a roadside boulder. On New Year’s Day amid a blinding blizzard, villager Jean Moucque saw that single stone completely clear of snow.

Lifting the rock, he beheld the consecrated Hosts gleaming intact and dry in the freezing cold. Joyful parishioners escorted Christ home in solemn procession and raised a memorial cross recorded by historian Pierre Louvet.

Closing Prayer:
Lord Jesus Christ, who sheltered Your Sacred Hosts beneath the winter stone of Beauvaisis, keep Your grace warm within our coldest trials, and draw us home to Your altar. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #MarseilleEnBeauvaisis #France #PanisAngelicus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/marseille-en-beauvaisis-reel', (_req, res) => {
  res.redirect(302, '/marseille-en-beauvaisis-eucharistic-miracle-reel');
});

app.get('/marseille-reel', (_req, res) => {
  res.redirect(302, '/marseille-en-beauvaisis-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'san-mauro-la-bruca-eucharistic-miracle-reel',
  mp4Name: 'san-mauro-la-bruca-eucharistic-miracle-reel.mp4',
  posterName: 'san-mauro-la-bruca-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-San-Mauro-La-Bruca-1969-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-San-Mauro-La-Bruca-1969-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of San Mauro La Bruca (1969) — The Incorrupt Hosts on the Village Road | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of San Mauro La Bruca (1969)',
  summaryHtml: 'Documentary reel from <em>The Eucharistic Miracles of the World</em> underscored by <strong>W. A. Mozart’s <em>Ave Verum Corpus</em></strong> with still Baroque sacred art plates and quiet fades—recounting July 25, 1969 in Campania, Italy, when sixty-three consecrated Hosts stolen from Santa Eufemia church and cast onto a village road were found spotless at dawn and have remained miraculously incorrupt for decades.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 41s • 6.3 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of San Mauro La Bruca, Italy (1969) — The Incorrupt Hosts on the Village Road

On the night of July 25, 1969, thieves broke into the parish church of Santa Eufemia in San Mauro La Bruca, stole the silver ciborium, and scattered sixty-three consecrated Hosts along a dusty country road.

At daybreak, a young girl found the pure white Hosts spotless upon the earth, and Father Pasquale Allegro knelt in tears of reparation to gather every particle back to the tabernacle. Though ordinary unleavened bread soon decays, the rescued Hosts have remained intact and incorrupt for decades under the official recognition of the Diocese of Vallo della Lucania.

Closing Prayer:
Lord Jesus Christ, who preserved Your consecrated Hosts along the humble road of San Mauro La Bruca, receive our love in reparation for every indifference, and keep our hearts steadfast in Your Real Presence. Amen.

Music: W. A. Mozart — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #SanMauroLaBruca #Italy #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/san-mauro-la-bruca-reel', (_req, res) => {
  res.redirect(302, '/san-mauro-la-bruca-eucharistic-miracle-reel');
});

app.get('/san-mauro-reel', (_req, res) => {
  res.redirect(302, '/san-mauro-la-bruca-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'silla-eucharistic-miracle-reel',
  mp4Name: 'silla-eucharistic-miracle-reel.mp4',
  posterName: 'silla-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Silla-1907-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Silla-1907-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Silla, Spain (1907) — The Hosts Sheltered in the Stone Wall | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Silla, Spain (1907)',
  summaryHtml: 'Documentary reel from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> with still Baroque sacred art plates and quiet fades—recounting March 25, 1907 in Valencia, Spain, when consecrated Hosts stolen from Our Lady of the Angels parish were discovered spotless inside an orchard stone wall and remain miraculously incorrupt more than a century later.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 34s • 6.2 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Silla, Spain (1907) — The Hosts Sheltered in the Stone Wall

On March 25, 1907—the Feast of the Annunciation—thieves forced open the tabernacle of Our Lady of the Angels parish in Silla, Valencia, and stole the silver pyx containing the consecrated Hosts.

Two days later, townsman José Gómez discovered the stolen Hosts gleaming spotless and dry inside a crevice of an old dry-stone orchard wall. Examined and sealed by two Archbishops of Valencia, the Sacred Hosts of Silla remain miraculously preserved in solemn adoration more than a century later.

Closing Prayer:
Lord Jesus Christ, who remained spotless and unharmed within the stone wall of Silla, guard our faith amid the shadows of the world, and make our hearts a worthy tabernacle of Your love. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #Silla #Spain #Valencia #PanisAngelicus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/silla-reel', (_req, res) => {
  res.redirect(302, '/silla-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'zaragoza-eucharistic-miracle-reel',
  mp4Name: 'zaragoza-eucharistic-miracle-reel.mp4',
  posterName: 'zaragoza-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Zaragoza-1427-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Zaragoza-1427-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Zaragoza (1427) — La Santa Forma & The Radiant Child | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Zaragoza (1427)',
  summaryHtml: 'Documentary reel from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> with still Baroque sacred art plates and quiet fades—recounting 1427 in Aragon, Spain, when a stolen consecrated Host hidden in a wooden chest poured rays of heavenly light through its seams and revealed a radiant vision of the Infant Jesus before Archbishop Dalmau de Mur.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 39s • 5.9 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Zaragoza, Spain (1427) — La Santa Forma & The Radiant Child

In 1427 in Zaragoza, Spain, a consecrated Host stolen from the church of San Miguel de los Navarros was hidden inside a small wooden chest—until brilliant rays of heavenly light poured through the closed seams.

Trembling with remorse, the thief carried the glowing chest to the clergy. Opened in prayer before Archbishop Dalmau de Mur, the Host revealed a luminous vision of the Infant Jesus before returning to the appearance of bread, inspiring deep repentance and solemn Eucharistic veneration across Aragon.

Closing Prayer:
Lord Jesus Christ, who shone forth with tender glory from the chest in Zaragoza, pierce every shadow of unbelief with Your light, and draw every straying soul home to Your merciful altar. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #Zaragoza #LaSantaForma #Spain #CantiqueDeJeanRacine #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/zaragoza-reel', (_req, res) => {
  res.redirect(302, '/zaragoza-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'st-joan-de-les-abadesses-eucharistic-miracle-reel',
  mp4Name: 'st-joan-de-les-abadesses-eucharistic-miracle-reel.mp4',
  posterName: 'st-joan-de-les-abadesses-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-St-Joan-de-les-Abadesses-1251-1426-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-St-Joan-de-les-Abadesses-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of St. Joan de les Abadesses (1251–1426) — Santíssim Misteri | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of St. Joan de les Abadesses (1251–1426)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>six bespoke Caravaggio-style sacred oil paintings</strong>—recounting the Santíssim Misteri of Catalonia: the consecrated Host sealed within the forehead of the 1251 cherry-wood Descent from the Cross (<em>El Davallament</em>), rediscovered completely uncorrupted 175 years later under Abbot Arnau de Vilalba in July 1426, and closing with the prominent <strong>Soul Sanctum</strong> gold masthead prayer frame.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 30s • 12.6 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of St. Joan de les Abadesses (1251–1426) — Santíssim Misteri

High in the misty valleys of the Catalan Pyrenees, in 1251, a consecrated Host wrapped in pure white linen was sealed beneath a small metal plate inside the carved forehead of El Davallament—the polychrome cherry-wood Descent from the Cross.

Across generations, the secret passed out of living memory. One hundred and seventy-five years later, in July 1426, during restoration under Abbot Arnau de Vilalba, workers lifted the small seal and discovered the Sacred Host completely intact and uncorrupted. Matched to the 1251 archives, it was venerated amid joyful tears as the "Santíssim Misteri"—Most Holy Mystery—and endures nearly six centuries later.

Closing Prayer:
Lord Jesus, Who stayed hidden yet unbroken for 175 years, remain untouched in our hearts, and awaken our awe before Your Real Presence. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #SantJoanDeLesAbadesses #SantissimMisteri #ElDavallament #Catalonia #EucharisticMiracle #RealPresence #AveVerumCorpus #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/st-joan-reel', (_req, res) => {
  res.redirect(302, '/st-joan-de-les-abadesses-eucharistic-miracle-reel');
});

app.get('/sant-joan-reel', (_req, res) => {
  res.redirect(302, '/st-joan-de-les-abadesses-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'montserrat-eucharistic-miracle-reel',
  mp4Name: 'montserrat-eucharistic-miracle-reel.mp4',
  posterName: 'montserrat-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Montserrat-1657-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Montserrat-1657-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Montserrat (1657) — The Three Masses That Freed a Soul | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Montserrat (1657)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>W. A. Mozart’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>bespoke Caravaggio-style sacred oil paintings</strong>—recounting 1657 at the Benedictine Abbey of Montserrat in Catalonia, when three Holy Masses offered by Abbot Millán de Mirando visibly delivered a grieving daughter’s deceased father from purgatorial flames into snow-white heavenly glory, confirmed when a linen cloth held near the unseen fire burst into flame, and closing with the prominent <strong>Soul Sanctum</strong> gold masthead prayer frame.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 38s • 5.4 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Montserrat, Spain (1657) — The Three Masses That Freed a Soul

High in the mountains of Catalonia in 1657, a weeping young woman and her widowed mother knelt before Benedictine Abbot Millán de Mirando at the Monastery of Our Lady of Montserrat, begging him to celebrate three Holy Masses for her deceased father’s soul.

During the first Mass, she beheld her father amid frightening purgatorial flames beside the altar—and when asked to verify her vision, a white linen cloth held near the unseen fire instantly scorched and burst into flame. At the second Mass he stood relieved beside the deacon, and at the third he appeared clothed in dazzling snow-white robes and ascended into heaven, solemnly documented by the Benedictine General and the Bishop of Astorga.

Closing Prayer:
Lord Jesus Christ, by the saving grace of every Holy Mass, bring peace to the souls in purgatory and draw our hearts closer to Your altar. Amen.

Music: W. A. Mozart — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #Montserrat #Catalonia #Spain #HolyMass #Purgatory #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/montserrat-reel', (_req, res) => {
  res.redirect(302, '/montserrat-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'onil-eucharistic-miracle-reel',
  mp4Name: 'onil-eucharistic-miracle-reel.mp4',
  posterName: 'onil-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Onil-1824-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Onil-1824-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Onil (1824) — The Incorrupt Hosts Found in the Field | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Onil (1824)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> and illustrated with <strong>bespoke Caravaggio-style sacred oil paintings</strong>—recounting November 1824 in Alicante, Spain, when consecrated Hosts stolen from St. James the Apostle parish were discovered spotless and intact by Teresa Carbonell in a green field in Tibi twenty-three days later, carried home in triumphal procession, canonically verified uncorrupted 119 years later, and closing with the prominent <strong>Soul Sanctum</strong> gold masthead prayer frame.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 51s • 6.4 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Onil, Spain (1824) — The Incorrupt Hosts Found in the Field

On the night of November 5, 1824, a former altar boy broke into the parish church of St. James the Apostle in Onil, Spain, forced open the tabernacle, and stole the silver pyx containing the consecrated Hosts—refusing even after his arrest in Alicante to reveal where he had abandoned Our Lord.

Twenty-three days later, at dawn on November 28, 1824, Teresa Carbonell discovered the silver pyx nestled in a green meadow near Tibi, its consecrated Hosts spotless and untouched by dampness or decay. Returned to Onil in grand candlelit procession and canonically verified completely incorrupt 119 years later in 1943, the miraculous Host remains venerated in St. James parish church to this day.

Closing Prayer:
Lord Jesus Christ, who kept Your Sacred Hosts spotless in the open fields of Onil, shield our faith from every darkness and dwell forever within our hearts. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #Onil #Alicante #Spain #IncorruptHost #PanisAngelicus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/onil-reel', (_req, res) => {
  res.redirect(302, '/onil-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'liege-eucharistic-miracle-reel',
  mp4Name: 'liege-eucharistic-miracle-reel.mp4',
  posterName: 'liege-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Liege-1246-Corpus-Christi-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Liege-1246-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Liège (1246–1264) — The Vision That Gave the World Corpus Christi | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Liège (1246–1264)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>St. Thomas Aquinas’s <em>Pange Lingua</em></strong> and illustrated with <strong>bespoke Caravaggio-style sacred oil paintings</strong>—recounting the mystical vision of Saint Juliana of Cornillon in Belgium, the dark notch upon a radiant full moon symbolizing the Church’s missing feast of the Eucharist, Bishop Robert of Thourotte’s 1246 institution, Pope Urban IV’s universal bull <em>Transiturus de hoc mundo</em> (1264), and St. Thomas Aquinas’s immortal Corpus Christi liturgy.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 02s • 8.3 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Liège, Belgium (1246–1264) — The Vision That Gave the World Corpus Christi

Inside the quiet Augustinian abbey of Mont-Cornillon near Liège, young Saint Juliana repeatedly beheld a mystical vision whenever she knelt before the Blessed Sacrament: a radiant full moon marked by a single dark notch. Christ revealed that the shining moon represented the liturgical year of the Church, and the dark spot signified the absence of a solemn feast dedicated solely to the Most Holy Eucharist.

Guided by Bishop Robert of Thourotte—who instituted the feast in 1246 (first celebrated June 5, 1249)—and Archdeacon Jacques Panteléon, who later became Pope Urban IV and promulgated the papal bull Transiturus de hoc mundo in 1264, Corpus Christi entered the universal calendar of the Church, crowned by the timeless Office and hymns (Pange Lingua, Tantum Ergo, O Salutaris Hostia) composed by Saint Thomas Aquinas.

Closing Prayer:
Lord Jesus Christ, Who called Saint Juliana of Liège to kindle the whole world's love for Your Real Presence in the Blessed Sacrament, illuminate our hearts with unwavering faith and draw us ever closer to the Altar of Your grace. Amen.

Music: Traditional Chant — Pange Lingua Gloriosi

#EucharisticMiraclesOfTheWorld #Liege #Belgium #CorpusChristi #StJulianaOfCornillon #StThomasAquinas #PangeLingua #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/liege-reel', (_req, res) => {
  res.redirect(302, '/liege-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'benningen-eucharistic-miracle-reel',
  mp4Name: 'benningen-eucharistic-miracle-reel.mp4',
  posterName: 'benningen-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Benningen-1216-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Benningen-1216-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Benningen (1216) — The Bleeding Host Between the Millstones | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Benningen (1216)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>bespoke Caravaggio-style sacred oil paintings</strong>—recounting the 1216 Bavarian miracle in Benningen, where a consecrated Host stolen during a bitter feud between two millers bled profusely from between heavy granite millstones on the Feast of St. Gregory, bringing the guilty miller to public repentance and inspiring Bishop Friedrich of Augsburg and the historic <em>Riedkapelle zum Hochwürdigen Gut</em>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 46s • 8.0 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Benningen, Germany (1216) — The Bleeding Host Between the Millstones

In the Bavarian village of Benningen in 1216, a bitter feud between two local millers drove one of them to a terrible sacrilege: after receiving Holy Communion at Mass, he secretly removed the consecrated Host and hid it between the heavy granite millstones of his rival's mill to frame him.

On the Feast of Saint Gregory, fresh crimson Blood poured forth so profusely from between the stones that the miracle could not be concealed. Overwhelmed with remorse, the guilty miller fell to his knees and publicly confessed before the entire village and clergy. Investigated by Bishop Friedrich of Augsburg—who enshrined the Host in St. Martin's Church in Memmingen—the miracle inspired the construction of the Riedkapelle zum Hochwürdigen Gut in 1221, where restored ceiling frescoes by Johann Friedrich Sichelbein still recount the miracle today.

Closing Prayer:
Lord Jesus Christ, Whose Precious Blood poured forth from the humble Host at Benningen to turn bitter hatred into humble repentance, cleanse our hearts of all resentment and teach us to adore You in the Blessed Sacrament with sorrowful love and peace. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #Benningen #Bavaria #Germany #BleedingHost #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/benningen-reel', (_req, res) => {
  res.redirect(302, '/benningen-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'ebersberg-eucharistic-miracle-reel',
  mp4Name: 'ebersberg-eucharistic-miracle-reel.mp4',
  posterName: 'ebersberg-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Glottertal-Ebersberg-1228-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Glottertal-Ebersberg-1228-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Glottertal & Ebersberg (1228) — The Levitating Host in the Forest | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Glottertal & Ebersberg (1228)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> and illustrated with <strong>bespoke Caravaggio-style sacred oil paintings</strong>—recounting the 1228 German miracle in which a fleeing thief’s horse abruptly froze in a dark forest and a discarded consecrated Host rose glowing into mid-air above the branches, drawing the local count, townspeople, and clergy with a golden chalice in solemn adoration, approved by the Archdiocese of Freiburg.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 46s • 8.2 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Glottertal & Ebersberg, Germany (1228) — The Levitating Host in the Forest

In 1228, a thief broke into a German parish church and stole the sacred ciborium containing the Blessed Sacrament. Fleeing on horseback into a dense dark forest, he was seized with terror when his horse suddenly froze in place and refused to take another step.

Panicked by the animal's inexplicable paralysis, the thief cast one of the consecrated Hosts into a forest thicket. Immediately, the Sacred Host lifted itself from the branches and floated gracefully in mid-air, glowing with supernatural light. The local count and townspeople hurried to the glade and knelt in wonder until parish clergy arrived with a golden chalice to receive Our Lord home—approved by the Archdiocese of Freiburg and honored at the Glottertal Chapel.

Closing Prayer:
Lord Jesus Christ, Who shone above the dark German forest in the Blessed Sacrament and drew every eye to kneel in wonder, halt every step that leads us astray and gather our hearts in humble adoration before Your altar. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #Glottertal #Ebersberg #Germany #LevitatingHost #CantiqueDeJeanRacine #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/ebersberg-reel', (_req, res) => {
  res.redirect(302, '/ebersberg-eucharistic-miracle-reel');
});

app.get('/glottertal-reel', (_req, res) => {
  res.redirect(302, '/ebersberg-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'bergen-eucharistic-miracle-reel',
  mp4Name: 'bergen-eucharistic-miracle-reel.mp4',
  posterName: 'bergen-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bergen-1421-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bergen-1421-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Bergen (1421) — The Bleeding Hosts Floating on the Canal | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Bergen (1421)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Anton Bruckner’s <em>Locus Iste</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—recounting the 1421 miracle in Bergen, Netherlands, when consecrated Hosts cast into a canal by a doubting priest were discovered months later by Dutch fishermen floating completely unharmed upon the water and soaked in coagulated Blood, leading to canonical episcopal approval and enduring pilgrimage devotion.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 38s • 7.1 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Bergen, Netherlands (1421) — The Bleeding Hosts Floating on the Canal

In 1421, the pastor of the Church of Saints Peter and Paul in Bergen suffered severe doubts concerning the Real Presence of Christ in the Eucharist. Consumed by unbelief, after Mass he gathered the remaining consecrated Hosts and cast them into a nearby canal connected to the Scheldt River.

Months later, local Dutch fishermen rowing across the dark water were stunned to find the consecrated Hosts floating completely unharmed upon the surface—soaked in vivid coagulated Blood. Authenticated after a canonical inquiry by the local bishop, the miracle sparked widespread Eucharistic devotion that survived centuries of upheaval and was joyfully restored in the twentieth century.

Closing Prayer:
Lord Jesus Christ, Who preserved Your Sacred Body unharmed upon the dark waters of Bergen and revealed Your living Presence through Your Precious Blood, heal every shadow of doubt within our hearts and anchor our faith forever in Your Holy Eucharist. Amen.

Music: Anton Bruckner — Locus Iste

#EucharisticMiraclesOfTheWorld #Bergen #Netherlands #Holland #BleedingHost #LocusIste #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/bergen-reel', (_req, res) => {
  res.redirect(302, '/bergen-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'middleburg-eucharistic-miracle-reel',
  mp4Name: 'middleburg-eucharistic-miracle-reel.mp4',
  posterName: 'middleburg-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Middleburg-Lovanio-1374-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Middleburg-Lovanio-1374-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Middleburg-Lovanio (1374) — Bleeding Flesh on the Communion Rail | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Middleburg-Lovanio (1374)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>W. A. Mozart’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—recounting Lent 1374 in Middleburg, Belgium, when a consecrated Host turned into bleeding flesh upon the tongue of an unconfessed manservant named Jan, dripping crimson Blood onto the communion rail cloth, leading to his heartfelt conversion and Archbishop-approved veneration in Louvain and Middleburg.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 45s • 7.3 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Middleburg-Lovanio, Belgium (1374) — Bleeding Flesh on the Communion Rail

During the Lent of 1374 in Middleburg, Belgium, a devout noblewoman encouraged her household to prepare well for Easter. Yet a newly hired servant named Jan—who had avoided Confession for many years—approached the communion rail carelessly and received the Host upon his tongue.

Immediately, the consecrated Host transformed into bleeding flesh. Shocked to his core, Jan removed the Particle as fresh crimson Blood dripped onto the white linen cloth covering the rail. The officiating priest placed it in a sacred vessel in the tabernacle. Pierced by divine mercy, Jan openly repented and spent the rest of his life in deep devotion to the Eucharist. Following a canonical inquiry, the Archbishop approved public veneration, enshrining portions with the Augustinian Fathers in Louvain and St. Peter's Church in Middleburg.

Closing Prayer:
Lord Jesus Christ, Who awakened a hardened heart in Middleburg through Your living Flesh and Precious Blood, grant us the grace of a sincere confession and a pure heart every time we approach Your holy altar. Amen.

Music: W. A. Mozart — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #Middleburg #Louvain #Belgium #BleedingHost #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/middleburg-reel', (_req, res) => {
  res.redirect(302, '/middleburg-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'cava-de-tirreni-eucharistic-miracle-reel',
  mp4Name: 'cava-de-tirreni-eucharistic-miracle-reel.mp4',
  posterName: 'cava-de-tirreni-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Cava-de-Tirreni-1656-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Cava-de-Tirreni-1656-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Cava de’ Tirreni (1656) — The Blessing That Halted the Plague | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Cava de’ Tirreni (1656)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> and illustrated with <strong>bespoke Caravaggio-style sacred oil paintings</strong>—recounting May 1656 in Salerno, Italy, when Father Paolo Franco led survivors in a courageous candlelit procession up to the summit of Monte Castello, raised the golden monstrance over Cava de’ Tirreni, and halted the deadly plague instantly—still celebrated each June in the <em>Feast of the Castello</em>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 47s • 8.6 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Cava de' Tirreni, Italy (1656) — The Blessing That Halted the Plague

In May 1656, as a ferocious plague swept outward from Naples claiming thousands of lives, Father Paolo Franco—one of the few local priests spared by the sickness—organized a courageous procession of reparation on Ascension Thursday, May 25, leading surviving citizens from the Castle of the Annunciation up to the high terrace of Monte Castello.

Reaching the summit above the stricken valley, Father Franco raised the golden monstrance and blessed Cava de' Tirreni with the Blessed Sacrament. In that sacred hour, the plague miraculously ceased and claimed no further lives—confirmed by Church inquiries and civic archives, and joyfully honored every June in the Feast of the Castello at the Santuario di Monte Castello.

Closing Prayer:
Lord Jesus Christ, Who stayed the deadly plague over Cava de' Tirreni beneath Your Eucharistic blessing, remain the shelter of our families, heal all who suffer, and reign forever as our peace in the Most Blessed Sacrament. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #CavaDeTirreni #MonteCastello #Italy #PlagueMiracle #PanisAngelicus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/cava-reel', (_req, res) => {
  res.redirect(302, '/cava-de-tirreni-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'larochelle-neuvy-eucharistic-miracle-reel',
  mp4Name: 'larochelle-neuvy-eucharistic-miracle-reel.mp4',
  posterName: 'larochelle-neuvy-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-La-Rochelle-Neuvy-1257-1461-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-La-Rochelle-Neuvy-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of La Rochelle & Neuvy-Saint-Sépulcre (1257 & 1461) | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'La Rochelle & Neuvy-Saint-Sépulcre (1257 & 1461)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>J. S. Bach’s <em>Air on the G String</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—uniting two luminous French witnesses: two drops of the Precious Blood brought from Calvary by Cardinal Eudes to the circular rotunda of Neuvy-Saint-Sépulcre (1257), and the instantaneous healing of paralyzed, mute twelve-year-old Bertrand upon receiving Easter Communion in La Rochelle (1461), crying out <em>“Adjutorium nostrum in nomine Domini!”</em>',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 57s • 8.2 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of La Rochelle & Neuvy-Saint-Sépulcre, France (1257 & 1461)

In 1257, Cardinal Eudes returned from the Holy Land bearing two drops of the Precious Blood of Jesus Christ gathered on Calvary, enshrining them in the circular church of Neuvy-Saint-Sépulcre—built to mirror the Church of the Holy Sepulchre in Jerusalem and later enriched with papal indulgences by Pope Gregory XV in 1623.

Two centuries later, during Easter of 1461 at the Church of Saint Bartholomew in La Rochelle, a twelve-year-old boy named Bertrand—paralyzed and mute since a fall at age seven—begged his mother to let him receive Holy Communion. The instant the consecrated Host touched his tongue, Bertrand stood upright completely healed and cried out: "Adjutorium nostrum in nomine Domini!" ("Our help is in the name of the Lord!")—recorded in a painted medieval manuscript preserved in the Cathedral of La Rochelle.

Closing Prayer:
Lord Jesus Christ, Whose Precious Blood redeemed the world on Calvary and Whose Body restored young Bertrand to voice and life in La Rochelle, lift up every broken soul, heal our weakness, and teach us to proclaim Your mercy forever. Amen.

Music: J. S. Bach — Air on the G String

#EucharisticMiraclesOfTheWorld #LaRochelle #NeuvySaintSepulcre #France #PreciousBlood #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/larochelle-reel', (_req, res) => {
  res.redirect(302, '/larochelle-neuvy-eucharistic-miracle-reel');
});

app.get('/neuvy-reel', (_req, res) => {
  res.redirect(302, '/larochelle-neuvy-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'weingarten-eucharistic-miracle-reel',
  mp4Name: 'weingarten-eucharistic-miracle-reel.mp4',
  posterName: 'weingarten-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Weingarten-1094-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Weingarten-1094-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Weingarten (1056–1094) — Nine Centuries of the Precious Blood | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Weingarten (1056–1094)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gregorian Chant <em>O Salutaris Hostia</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—tracing the sacred relic of Christ’s Most Precious Blood from Saint Longinus at Calvary and Mantua through Charlemagne, Emperor Henry III, and Duchess Judith of Flanders to Abbot Wilichon at Weingarten Abbey on March 4, 1094, still honored after 900+ years in the great <em>Blutritt</em> equestrian procession.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 48s • 7.5 MB)',
  ver: 3,
  caption: `The Eucharistic Miracle of Weingarten, Germany (1056–1094) — Nine Centuries of the Most Precious Blood

According to venerable ancient chronicles, the Roman soldier Saint Longinus gathered drops of the Most Precious Blood on Calvary and brought them to Mantua. Over centuries, portions passed to popes and rulers including Charlemagne and Emperor Henry III of the Franks, who bequeathed it to Count Baldwin of Flanders.

On March 4, 1094, Baldwin's daughter—Duchess Judith of Flanders—solemnly entrusted the sacred relic to Abbot Wilichon at the Benedictine Abbey of Weingarten in Swabia. Recognized by successive popes including Pope Pius II, the Precious Blood has been venerated for more than nine centuries inside the Basilica of Saint Martin—crowned each year by Der Blutritt, a majestic equestrian procession of thousands of riders across the Swabian hills.

Closing Prayer:
Lord Jesus Christ, Who poured forth Your Most Precious Blood upon the Cross for the salvation of the world, wash our souls clean from every stain and keep us faithful to Your Eucharistic love through every generation. Amen.

Music: Gregorian Chant — O Salutaris Hostia

#EucharisticMiraclesOfTheWorld #Weingarten #Germany #Blutritt #PreciousBlood #OSalutarisHostia #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/weingarten-reel', (_req, res) => {
  res.redirect(302, '/weingarten-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'rosano-eucharistic-miracle-reel',
  mp4Name: 'rosano-eucharistic-miracle-reel.mp4',
  posterName: 'rosano-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Rosano-1948-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Rosano-1948-Cover.jpg',
  pageTitle: 'The Weeping & Bleeding Statue of Rosano (1948–1950) | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'The Weeping & Bleeding Statue of Rosano (1948–1950)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>five unique Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—recounting the life-sized Sacred Heart statue given to the Benedictine monastery church of Rosano, Italy in 1948 that wept tears during Vespers and bled from its Heart between 1948 and 1950, witnessed by Abbess Mother Ildegarde Cabitza and investigated by Bishop Luciano Giovanotti and Father Luigi Romoli, O.P., on behalf of the Holy Office.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 32s • 6.5 MB)',
  ver: 1,
  caption: `The Weeping & Bleeding Statue of Rosano, Italy (1948–1950)

In 1948, a devout donor fulfilled a World War II promise by presenting a life-sized statue of the Sacred Heart of Jesus to the Benedictine monastery church of Rosano, Italy.

On April 4, 1948—during the chanting of Vespers on the first Sunday after Easter—parishioners and nuns beheld drops resembling human tears falling from the statue's eyes. In June of that same year, blood began to flow from the Sacred Heart on its chest. Repeated between 1948 and 1950, the events were witnessed by pilgrims, priests, nuns, and Abbess Mother Ildegarde Cabitza.

Bishop Luciano Giovanotti opened an ecclesiastical inquiry, and the Holy Office sent Dominican priest Father Luigi Romoli to interview every sister in confidence and examine the blood-soaked purificators. Removed for safekeeping on November 14, 1950, the statue returned to Rosano in 1952—cherished as a quiet call to prayer, conversion, and fidelity.

Closing Prayer:
Lord Jesus Christ, Whose Sacred Heart wept tears of mercy and bled for our sins in Rosano, soften our hearts, call every wandering soul home to Your altar, and keep us faithful to Your Eucharistic love forever. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #Rosano #Italy #SacredHeart #AveVerumCorpus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/rosano-reel', (_req, res) => {
  res.redirect(302, '/rosano-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'catherine-of-siena-eucharistic-miracle-reel',
  mp4Name: 'catherine-of-siena-eucharistic-miracle-reel.mp4',
  posterName: 'catherine-of-siena-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-St-Catherine-of-Siena-1370-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-St-Catherine-of-Siena-1370-Cover.jpg',
  pageTitle: 'St. Catherine of Siena — The Undiminished Flame of the Eucharist (1370) | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'St. Catherine of Siena — The Undiminished Flame (1370)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> and illustrated with <strong>five unique Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—recounting the mystical revelation granted to Doctor of the Church Saint Catherine of Siena at the Basilica of San Domenico: that Christ’s Eucharistic grace is like a great flame lighting countless candles without ever diminishing, whole God and whole Man in every particle of the consecrated Host.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 24s • 5.9 MB)',
  ver: 1,
  caption: `St. Catherine of Siena — The Undiminished Flame of the Eucharist (1370)

For years, the Blessed Sacrament sustained Saint Catherine of Siena—Dominican tertiary and Doctor of the Church—as her primary source of spiritual nourishment at the Basilica of San Domenico.

In deep prayer, Our Lord revealed to her that His Eucharistic grace is like a great flame used to light countless candles: never divided or diminished, no matter how many souls receive Him. Just as an image reflected in a shattered mirror remains complete in every fragment, the whole Christ—whole God and whole Man—is fully present in every particle of the consecrated Host.

Her visions and teachings were carefully examined by her confessor, Blessed Raymond of Capua, and later by the Holy See leading to her canonization and declaration as a Doctor of the Church.

Closing Prayer:
Lord Jesus Christ, Undiminished Flame of the Holy Eucharist, kindle our hearts with the burning charity of Saint Catherine of Siena, and draw every soul closer to Your Real Presence forever. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #StCatherineOfSiena #Siena #Eucharist #UndiminishedFlame #CantiqueDeJeanRacine #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/catherine-of-siena-reel', (_req, res) => {
  res.redirect(302, '/catherine-of-siena-eucharistic-miracle-reel');
});

app.get('/catherine-reel', (_req, res) => {
  res.redirect(302, '/catherine-of-siena-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'chiaravalle-bosco-eucharistic-miracle-reel',
  mp4Name: 'chiaravalle-bosco-eucharistic-miracle-reel.mp4',
  posterName: 'chiaravalle-bosco-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Chiaravalle-Bosco-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Chiaravalle-Bosco-Cover.jpg',
  pageTitle: 'St. Bernard of Clairvaux & St. John Bosco — Eucharistic Miracles (1135 & 1848) | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'St. Bernard of Clairvaux & St. John Bosco (1135 & 1848)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> and illustrated with <strong>five unique Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—recounting Saint Bernard of Clairvaux confronting the schismatic Duke of Aquitaine with the Blessed Sacrament in 1135 AD, bringing him to his knees in repentance, and Saint John Bosco miraculously multiplying eight Sacred Hosts in 1848 so 360 youth in Turin could receive Holy Communion.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 40s • 7.0 MB)',
  ver: 1,
  caption: `St. Bernard of Clairvaux & St. John Bosco — Power of the Real Presence (1135 & 1848)

In the twelfth century, Saint Bernard of Clairvaux traveled to Aquitaine to reconcile a proud, excommunicated duke who refused to enter the church. During Holy Mass, Bernard consecrated the Sacred Host upon the golden paten, stepped outside the abbey door, and warned him that the Lord and Judge of souls stood before him. Overwhelmed by an unseen divine force, the duke fell weeping to his knees in repentance.

Seven centuries later, during Holy Mass for the Feast of the Annunciation in 1848, Saint John Bosco discovered only eight Sacred Hosts remained in the ciborium for 360 waiting youth in Turin. Trusting in the Bread of Angels, Don Bosco began distributing Holy Communion—and the Hosts multiplied continuously until every boy received Our Lord.

Closing Prayer:
Lord Jesus Christ, Who humbled a rebellious ruler in Aquitaine and multiplied Your Sacred Body for the youth of Turin, break every hardness in our hearts, satisfy our deepest hunger at Your altar, and keep us faithful to Your Real Presence forever. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #StBernardOfClairvaux #StJohnBosco #DonBosco #Aquitaine #Turin #PanisAngelicus #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/chiaravalle-reel', (_req, res) => {
  res.redirect(302, '/chiaravalle-bosco-eucharistic-miracle-reel');
});

app.get('/clairvaux-reel', (_req, res) => {
  res.redirect(302, '/chiaravalle-bosco-eucharistic-miracle-reel');
});

app.get('/bosco-reel', (_req, res) => {
  res.redirect(302, '/chiaravalle-bosco-eucharistic-miracle-reel');
});

app.get('/chiaravalle-bosco-reel', (_req, res) => {
  res.redirect(302, '/chiaravalle-bosco-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'st-gilles-du-gard-eucharistic-miracle-reel',
  mp4Name: 'st-gilles-du-gard-eucharistic-miracle-reel.mp4',
  posterName: 'st-gilles-du-gard-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-St-Gilles-du-Gard-720-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-St-Gilles-du-Gard-720-Cover.jpg',
  pageTitle: 'St. Giles & Charles Martel — Miraculous Absolution at Mass (720 AD) | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'St. Giles & The Angel at Mass (720 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Anton Bruckner’s <em>Locus Iste</em></strong> and illustrated with <strong>five unique Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—recounting the 8th-century Eucharistic miracle at St. Gilles-du-Gard in Provence, where Frankish leader Charles Martel sought absolution for an unconfessed sin and an angel appeared beside the altar holding a parchment book whose ink faded away completely during Holy Mass.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 26s • 6.7 MB)',
  ver: 1,
  caption: `St. Giles & The Miraculous Absolution of Charles Martel at Mass (St. Gilles-du-Gard, France, 720 AD)

In eighth-century Provence, the beloved hermit and abbot Saint Giles (Saint Egidio) lived in deep prayer inside a woodland grotto beside a gentle forest fawn.

Before his victory at Poitiers, Frankish leader Charles Martel was crushed by remorse over a grievous unconfessed sin. Too ashamed to speak it aloud, he journeyed to St. Gilles-du-Gard begging the holy abbot for mercy. While Saint Giles offered Holy Mass, a radiant angel appeared beside the altar holding an open parchment book recording the hidden transgression—and as the Mass unfolded, the ink faded line by line until every word vanished in divine absolution.

Closing Prayer:
Lord Jesus Christ, Who blotted out a hidden sin before Your Eucharistic altar in St. Gilles-du-Gard, grant us humble courage for a sincere confession, wash every stain from our souls in Your Precious Blood, and lead us home to Your mercy forever. Amen.

Music: Anton Bruckner — Locus Iste

#EucharisticMiraclesOfTheWorld #StGiles #StEgidio #StGillesDuGard #CharlesMartel #Confession #LocusIste #EucharisticMiracle #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/egidio-reel', (_req, res) => {
  res.redirect(302, '/st-gilles-du-gard-eucharistic-miracle-reel');
});

app.get('/egidio-eucharistic-miracle-reel', (_req, res) => {
  res.redirect(302, '/st-gilles-du-gard-eucharistic-miracle-reel');
});

app.get('/st-giles-reel', (_req, res) => {
  res.redirect(302, '/st-gilles-du-gard-eucharistic-miracle-reel');
});

app.get('/saint-giles-reel', (_req, res) => {
  res.redirect(302, '/st-gilles-du-gard-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'dulmen-eucharistic-miracle-reel',
  mp4Name: 'dulmen-eucharistic-miracle-reel.mp4',
  posterName: 'dulmen-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Dulmen-Emmerich-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Dulmen-Emmerich-Cover.jpg',
  pageTitle: 'Blessed Anne Catherine Emmerich — Sustained by the Eucharist Alone (1813 AD) | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Blessed Anne Catherine Emmerich (1813 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>J. S. Bach’s <em>Jesu, Joy of Man’s Desiring</em></strong> and illustrated with <strong>five unique Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—recounting the extraordinary life of Blessed Anne Catherine Emmerich in Dülmen, Germany: born in Westphalia in 1774, bearing the sacred stigmata at Agnetenberg monastery, and living for over ten years sustained solely by water and daily Holy Communion.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 27s • 6.0 MB)',
  ver: 1,
  caption: `Blessed Anne Catherine Emmerich — Sustained by the Holy Eucharist Alone (Dülmen, Germany, 1813 AD)

Born into a humble farming family in Westphalia in 1774, Blessed Anne Catherine Emmerich entered the Augustinian monastery of Agnetenberg at Dülmen, where her deep union with the crucified Christ marked her with the sacred stigmata.

When her monastery was closed and failing health confined her to bed, for over a decade she consumed no earthly food whatsoever—miraculously sustained entirely by water and daily reception of the Holy Eucharist. Examined by physicians and ecclesiastical authorities, she also dictated her visions of Christ and Our Lady to writer Clemens von Brentano, inspiring the rediscovery of the House of the Virgin Mary in Ephesus.

Closing Prayer:
Lord Jesus Christ, Who nourished Blessed Anne Catherine Emmerich by Your Sacred Body alone, grant us a deeper hunger for Your altar, patience in every trial, and unending fidelity to Your Eucharistic love forever. Amen.

Music: J. S. Bach — Jesu, Joy of Man's Desiring

#EucharisticMiraclesOfTheWorld #AnneCatherineEmmerich #Dulmen #Eucharist #Stigmata #EucharisticFast #JesuJoyOfMansDesiring #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/emmerich-reel', (_req, res) => {
  res.redirect(302, '/dulmen-eucharistic-miracle-reel');
});

app.get('/dulmen-reel', (_req, res) => {
  res.redirect(302, '/dulmen-eucharistic-miracle-reel');
});

app.get('/anne-catherine-emmerich-reel', (_req, res) => {
  res.redirect(302, '/dulmen-eucharistic-miracle-reel');
});

app.get('/emmerich-eucharistic-miracle-reel', (_req, res) => {
  res.redirect(302, '/dulmen-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'st-francis-assisi-eucharistic-lamb-reel',
  mp4Name: 'st-francis-assisi-eucharistic-lamb-reel.mp4',
  posterName: 'st-francis-assisi-eucharistic-lamb-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-St-Francis-Assisi-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-St-Francis-Assisi-Cover.jpg',
  pageTitle: 'St. Francis of Assisi — The Reverence of the Eucharistic Lamb (1222 AD) | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'St. Francis & The Eucharistic Lamb (1222 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>five unique Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—recounting the 13th-century Franciscan chronicles of Saint Francis of Assisi, Lady Jacopa of the Sette Soli in Rome, and the little lambs at the Portiuncula recorded by Thomas of Celano and Saint Bonaventure bowing down on bended knees during the Consecration of Holy Mass.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 25s • 6.3 MB)',
  ver: 2,
  caption: `St. Francis of Assisi — The Reverence of the Eucharistic Lamb (Assisi & Rome, Italy, 1222 AD)

Saint Francis of Assisi cherished a tender love for lambs, seeing in them a living image of Jesus Christ, the spotless Lamb of God. In Rome, he entrusted a little lamb to noble Lady Jacopa of the Sette Soli—which walked faithfully with her to church each morning and even gently nudged her awake if she overslept.

Later at the Portiuncula in Assisi, another sheep learned to enter the chapel during the Divine Office and bow before the altar of the Virgin Mary. As Thomas of Celano and Saint Bonaventure recorded, during Holy Mass at the Consecration and Elevation of the Sacred Host, the little lamb knelt down on bended knees in silent adoration of the Blessed Sacrament.

Closing Prayer:
Lord Jesus Christ, spotless Lamb of God Whom all creation instinctively adores, forgive our coldness at Your altar, awaken in us the humble reverence of Saint Francis of Assisi, and draw every heart to love Your Real Presence forever. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #StFrancisOfAssisi #Assisi #Portiuncula #AgnusDei #EucharisticMiracle #AveVerumCorpus #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/francis-assisi-reel', (_req, res) => {
  res.redirect(302, '/st-francis-assisi-eucharistic-lamb-reel');
});

app.get('/st-francis-reel', (_req, res) => {
  res.redirect(302, '/st-francis-assisi-eucharistic-lamb-reel');
});

app.get('/eucharistic-lamb-reel', (_req, res) => {
  res.redirect(302, '/st-francis-assisi-eucharistic-lamb-reel');
});

registerStandaloneReelRoutes({
  slug: 'paris-frossard-eucharistic-miracle-reel',
  mp4Name: 'paris-frossard-eucharistic-miracle-reel.mp4',
  posterName: 'paris-frossard-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Paris-Andre-Frossard-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Paris-Andre-Frossard-Cover.jpg',
  pageTitle: 'Paris, France (1935 AD) — André Frossard Before the Blessed Sacrament | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Paris, France — André Frossard (1935 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> and illustrated with <strong>five unique Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—recounting the July 8, 1935 instantaneous conversion of French atheist writer André Frossard in a Latin Quarter chapel of Paris before the Blessed Sacrament, chronicled in his classic testimony <em>God Exists. I Have Met Him</em>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 18s • 5.7 MB)',
  ver: 1,
  caption: `Paris, France (July 8, 1935) — The Instantaneous Conversion of André Frossard

On the morning of July 8, 1935, militant atheist writer André Frossard entered a quiet chapel in the Latin Quarter of Paris simply to look for a friend. Standing near the entrance while unaware that he was directly before the Eucharistic Tabernacle, his lifelong skepticism dissolved in a single instant.

Struck by an overwhelming, radiant presence and a gentle sweetness capable of breaking the hardest heart, he knew with absolute clarity that God existed, that Christ was truly present, and that the Holy Eucharist was the humble way chosen by Divine Charity—later testifying in his classic book, "God Exists. I Have Met Him."

Closing Prayer:
Lord Jesus Christ, radiant Light hidden in the Sacred Host, just as You overwhelmed André Frossard in a moment of mercy, pierce our doubts with Your gentle grace and draw every wandering heart to Your altar forever. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #AndreFrossard #Paris #LatinQuarter #GodExistsIHaveMetHim #EucharisticConversion #RealPresence #CantiqueDeJeanRacine #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/frossard-reel', (_req, res) => {
  res.redirect(302, '/paris-frossard-eucharistic-miracle-reel');
});

app.get('/andre-frossard-reel', (_req, res) => {
  res.redirect(302, '/paris-frossard-eucharistic-miracle-reel');
});

app.get('/paris-eucharistic-miracle-reel', (_req, res) => {
  res.redirect(302, '/paris-frossard-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'plock-st-faustina-eucharistic-miracle-reel',
  mp4Name: 'plock-st-faustina-eucharistic-miracle-reel.mp4',
  posterName: 'plock-st-faustina-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Plock-St-Faustina-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Plock-St-Faustina-Cover.jpg',
  pageTitle: 'Płock, Poland (1931 AD) — St. Faustina Kowalska & The Eucharistic Rays of Divine Mercy | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Płock, Poland — St. Faustina Kowalska (1931 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>five unique Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—recounting the February 22, 1931 apparition in Płock, Poland, and the luminous Eucharistic rays of Divine Mercy flowing from Jesus’s Sacred Heart recorded in the Diary of Saint Faustina Kowalska.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 24s • 5.8 MB)',
  ver: 1,
  caption: `Płock, Poland (February 22, 1931) — St. Faustina Kowalska & The Eucharistic Rays of Divine Mercy

On February 22, 1931, in her humble convent cell in Płock, Poland, Sister Faustina Kowalska beheld Jesus Christ clothed in a radiant white garment, His right hand raised in blessing. From His pierced Heart emanated two great rays: one pale, signifying the water that justifies souls, and one red, the blood that is their life.

Throughout her Diary, Saint Faustina frequently recorded witnessing luminous rays pouring directly from the Sacred Host during prayer—revealing the Holy Eucharist as the living fountain of Divine Mercy sustaining souls through every trial.

Closing Prayer:
Lord Jesus Christ, living Fountain of Divine Mercy hidden in the Sacred Host, pour upon our darkened world the pale and crimson rays of Your Sacred Heart, and strengthen us to pray always, "Jesus, I trust in You." Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #StFaustina #DivineMercy #Plock #KrakowLagiewniki #JesusITrustInYou #EucharisticMiracle #AveVerumCorpus #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/kowalska-reel', (_req, res) => {
  res.redirect(302, '/plock-st-faustina-eucharistic-miracle-reel');
});

app.get('/st-faustina-reel', (_req, res) => {
  res.redirect(302, '/plock-st-faustina-eucharistic-miracle-reel');
});

app.get('/plock-reel', (_req, res) => {
  res.redirect(302, '/plock-st-faustina-eucharistic-miracle-reel');
});

app.get('/plock-eucharistic-miracle-reel', (_req, res) => {
  res.redirect(302, '/plock-st-faustina-eucharistic-miracle-reel');
});

app.get('/downloads/nativity-caravaggio-bouguereau.jpg', (req, res) => {
  const candidates = [
    path.resolve(__dirname, 'public', 'downloads', 'nativity-caravaggio-bouguereau.jpg'),
    path.resolve(__dirname, 'dist', 'downloads', 'nativity-caravaggio-bouguereau.jpg'),
  ];
  const jpgPath = candidates.find((p) => fs.existsSync(p));
  if (!jpgPath) {
    res.status(404).type('text/plain').send('Image not found.');
    return;
  }
  res.setHeader('Content-Type', 'image/jpeg');
  if (req.query.download === '1') {
    res.setHeader('Content-Disposition', 'attachment; filename="Nativity-of-Jesus-Caravaggio-Bouguereau.jpg"');
  }
  res.sendFile(jpgPath);
});

app.get('/nativity-painting', (_req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  res.send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>The Nativity of Jesus (Style of Caravaggio &amp; Bouguereau) | Soul Sanctum</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; background: #091321; color: #f6f0e4; font-family: Georgia, "Times New Roman", serif; padding: 28px 18px 56px; display: flex; flex-direction: column; align-items: center; }
    .wrap { width: 100%; max-width: 640px; display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center; }
    .frame { width: 100%; max-width: 520px; border-radius: 14px; overflow: hidden; border: 1px solid rgba(230, 198, 126, 0.45); box-shadow: 0 26px 70px rgba(0, 0, 0, 0.78); background: #000; }
    img.art { width: 100%; height: auto; display: block; }
    .eyebrow { font-size: 11.5px; letter-spacing: 0.22em; text-transform: uppercase; color: #e6c67e; }
    h1 { margin: 0; font-size: 26px; color: #fbf7ef; }
    p { margin: 0; font-size: 14.5px; line-height: 1.55; color: #cfd7e3; max-width: 540px; }
    .btn-row { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
    .btn { display: inline-flex; align-items: center; justify-content: center; padding: 12px 20px; border-radius: 9px; font-family: inherit; font-size: 14px; font-weight: 700; text-decoration: none; cursor: pointer; }
    .btn-gold { background: #e6c67e; color: #091321; }
    .btn-secondary { background: #12233b; color: #f4efe6; border: 1px solid rgba(230, 198, 126, 0.35); }
  </style>
</head>
<body>
  <div class="wrap">
    <a href="/" style="display:inline-flex;align-items:center;text-decoration:none;" title="Return to Soul Sanctum">
      <img src="/images/soul-sanctum-masthead-gold.png?v=8" alt="Soul Sanctum" style="height:28px;width:auto;" />
    </a>
    <div class="eyebrow">Sacred Art • Oil on Canvas Aesthetic</div>
    <h1>The Nativity of Jesus</h1>
    <p>In the combined tenebrist chiaroscuro of Caravaggio and figurative grace of William-Adolphe Bouguereau.</p>
    <div class="frame">
      <img class="art" src="/downloads/nativity-caravaggio-bouguereau.jpg" alt="The Nativity of Jesus in the style of Caravaggio and Bouguereau" />
    </div>
    <div class="btn-row">
      <a class="btn btn-gold" href="/downloads/nativity-caravaggio-bouguereau.jpg?download=1" download="Nativity-of-Jesus-Caravaggio-Bouguereau.jpg">Download Full-Resolution Painting</a>
      <a class="btn btn-secondary" href="/">Back to Soul Sanctum</a>
    </div>
  </div>
  </body>
</html>`);
});

registerStandaloneReelRoutes({
  slug: 'malestroit-eucharistic-miracle-reel',
  mp4Name: 'malestroit-eucharistic-miracle-reel.mp4',
  posterName: 'malestroit-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Malestroit-Mother-Yvonne-Aimee-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Malestroit-Cover.jpg',
  pageTitle: 'Malestroit, France (1927–1941 AD) — Mother Yvonne-Aimée & The Rescued Host | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Malestroit, France — Mother Yvonne-Aimée (1927 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong><em>O Salutaris Hostia</em></strong> and illustrated with <strong>five unique Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—recounting the Eucharistic prodigies of Augustinian Hospitaller nun Mother Yvonne-Aimée of Malestroit, France, who saw a distant sacrilege near La Bradière on September 16, 1941 and sent her Guardian Angel to recover the bleeding Host upon a pine branch.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 18s • 5.6 MB)',
  ver: 1,
  caption: `Malestroit, France (1927–1941 AD) — Mother Yvonne-Aimée of Jesus & The Rescued Host

Mother Yvonne-Aimée of Jesus, an Augustinian Hospitaller nun in Malestroit, Brittany, and decorated French Resistance heroine, possessed extraordinary mystical gifts centered wholly on the Real Presence of Christ in the Eucharist.

On September 16, 1941, while praying near La Bradière, she perceived in an interior vision two men profaning a consecrated Host with an awl, causing blood to ooze from it. Urged by intense love for the suffering Savior, she instructed her Guardian Angel to retrieve the desecrated Host. Moments later, a luminous phenomenon manifested before eyewitnesses, placing the bleeding Host upon an evergreen pine branch—which was photographed and preserved under diocesan inquiry by the Diocese of Vannes.

Closing Prayer:
Lord Jesus Christ, meek Prisoner of the Tabernacle, forgive every coldness and outrage against Your Sacred Host, and grant us the ardent, watchful love of Mother Yvonne-Aimée to adore and console You forever. Amen.

Music: O Salutaris Hostia

#EucharisticMiraclesOfTheWorld #Malestroit #MotherYvonneAimee #LaBradiere #EucharisticMiracle #OSalutarisHostia #RealPresence #GuardianAngel #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/malestroit-reel', (_req, res) => {
  res.redirect(302, '/malestroit-eucharistic-miracle-reel');
});

app.get('/yvonne-aimee-reel', (_req, res) => {
  res.redirect(302, '/malestroit-eucharistic-miracle-reel');
});

app.get('/mother-yvonne-aimee-reel', (_req, res) => {
  res.redirect(302, '/malestroit-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'balasar-eucharistic-miracle-reel',
  mp4Name: 'balasar-eucharistic-miracle-reel.mp4',
  posterName: 'balasar-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Balasar-Bl-Alexandrina-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Balasar-Cover.jpg',
  pageTitle: 'Balasar, Portugal (1942 AD) — Bl. Alexandrina Maria da Costa | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Balasar, Portugal — Bl. Alexandrina Maria da Costa (1942 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> and illustrated with <strong>five unique Caravaggio-and-Rembrandt-style sacred oil paintings</strong>—recounting the extraordinary Eucharistic fast of Blessed Alexandrina Maria da Costa of Balasar, Portugal, who from March 27, 1942 until her death in 1955 lived over thirteen years nourished solely by the daily Holy Eucharist.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 24s • 5.5 MB)',
  ver: 1,
  caption: `Balasar, Portugal (1942–1955 AD) — Blessed Alexandrina Maria da Costa

Born in Balasar, Portugal, Blessed Alexandrina Maria da Costa suffered total paralysis after defending her purity at age fourteen, uniting thirty years of bedridden suffering to Jesus in the tabernacle—"prisoners together for love."

From March 27, 1942 until her death in 1955, she ceased all intake of food and water, living over thirteen years sustained solely by daily Holy Communion. In 1943, physicians at Foce do Douro Hospital in Oporto verified under strict forty-day observation the total absence of nourishment while her vital signs remained steady. She was beatified by Pope John Paul II on April 25, 2004.

Closing Prayer:
Lord Jesus Christ, true Bread of Life who miraculously sustained Blessed Alexandrina Maria da Costa for thirteen years, teach us to hunger above all for Your Sacred Body and unite every trial to Your altar forever. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #Balasar #BlAlexandrina #AlexandrinaMariaDaCosta #EucharisticFast #PanisAngelicus #RealPresence #Portugal #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/balasar-reel', (_req, res) => {
  res.redirect(302, '/balasar-eucharistic-miracle-reel');
});

app.get('/alexandrina-reel', (_req, res) => {
  res.redirect(302, '/balasar-eucharistic-miracle-reel');
});

app.get('/blessed-alexandrina-reel', (_req, res) => {
  res.redirect(302, '/balasar-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'naples-maria-of-the-passion-eucharistic-miracle-reel',
  mp4Name: 'naples-maria-of-the-passion-eucharistic-miracle-reel.mp4',
  posterName: 'naples-maria-of-the-passion-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Naples-Bl-Maria-of-the-Passion-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Naples-Bl-Maria-of-the-Passion-Cover.jpg',
  pageTitle: 'Naples, Italy (1873–1912 AD) — Bl. Maria of the Passion | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Naples, Italy — Bl. Maria of the Passion (1873 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting the Eucharistic mysticism of Blessed Maria of the Passion of Naples, who beheld the Child Jesus with wounded hands at her First Communion at age seven, devoted her nights to silent adoration among the Crucified Adorers of the Eucharist, received the stigmata, and lived her final days nourished solely by the Holy Eucharist.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 36s • 6.3 MB)',
  ver: 1,
  caption: `Naples, Italy (1873–1912 AD) — Blessed Maria of the Passion

In nineteenth-century Naples, Blessed Maria of the Passion (Maria Grazia Tarallo) lived a life consumed entirely by love for the Most Holy Eucharist. On the day of her First Communion at age seven, she beheld a radiant vision of the Child Jesus above the altar holding out His wounded hands—awakening an unshakable desire to console Him through reparation and prayer.

Consecrating herself to God among the Crucified Adorers of the Eucharist in Naples, she spent countless midnight hours before the exposed Host, received the visible stigmata after a mystical piercing of her heart, and during her final days on earth abstained completely from ordinary food, sustained solely by daily Holy Communion. She was beatified in Naples in 2006.

Closing Prayer:
Lord Jesus Christ, Eucharistic King who captivated the heart of Blessed Maria of the Passion, grant us her tender sorrow for sin, her fidelity in quiet adoration, and an undying hunger for Your Sacred Body, now and forever. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #Naples #BlMariaOfThePassion #MariaGraziaTarallo #CrucifiedAdorersOfTheEucharist #EucharisticAdoration #AveVerumCorpus #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/naples-maria-of-the-passion-reel', (_req, res) => {
  res.redirect(302, '/naples-maria-of-the-passion-eucharistic-miracle-reel');
});

app.get('/maria-of-the-passion-reel', (_req, res) => {
  res.redirect(302, '/naples-maria-of-the-passion-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'konnersreuth-therese-neumann-eucharistic-miracle-reel',
  mp4Name: 'konnersreuth-therese-neumann-eucharistic-miracle-reel.mp4',
  posterName: 'konnersreuth-therese-neumann-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Konnersreuth-Therese-Neumann-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Konnersreuth-Therese-Neumann-Cover.jpg',
  pageTitle: 'Konnersreuth, Germany (1926–1962 AD) — Therese Neumann | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Konnersreuth, Germany — Therese Neumann (1926 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting the extraordinary life of Therese Neumann of Konnersreuth, Bavaria, who was miraculously healed of blindness and paralysis through Saint Thérèse of Lisieux, received the stigmata, and lived thirty-six years nourished solely by the daily Holy Eucharist—verified in July 1927 under fourteen days of continuous vigil by four Franciscan nursing sisters for the Bishop of Regensburg.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 43s • 6.4 MB)',
  ver: 1,
  caption: `Konnersreuth, Germany (1926–1962 AD) — Therese Neumann

In the Bavarian village of Konnersreuth, Germany, Therese Neumann suffered severe spinal injuries fighting a barn fire in 1918, leaving her paralyzed and completely blind. On the beatification day of Saint Thérèse of Lisieux in 1923, her sight was instantaneously restored—and two years later, on the day of the Little Flower's canonization, she rose completely healed from her paralysis.

Beginning in 1926, she bore the sacred stigmata and lived for thirty-six years until her death in 1962 without a single morsel of earthly food or drop of water, sustained solely by daily Holy Communion. In July 1927, under the Bishop of Regensburg, four Franciscan nursing sisters observed her continuously day and night for fourteen days, confirming zero food or liquid intake and stable weight.

Closing Prayer:
Lord Jesus Christ, living Bread come down from heaven who sustained Therese Neumann through decades of wonder and sacrifice, awaken our faith before every altar, and nourish our souls unto eternal life. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #Konnersreuth #ThereseNeumann #EucharisticFast #StThereseOfLisieux #CantiqueDeJeanRacine #RealPresence #Germany #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/konnersreuth-reel', (_req, res) => {
  res.redirect(302, '/konnersreuth-therese-neumann-eucharistic-miracle-reel');
});

app.get('/therese-neumann-reel', (_req, res) => {
  res.redirect(302, '/konnersreuth-therese-neumann-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'pibrac-st-germaine-cousin-eucharistic-miracle-reel',
  mp4Name: 'pibrac-st-germaine-cousin-eucharistic-miracle-reel.mp4',
  posterName: 'pibrac-st-germaine-cousin-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Pibrac-St-Germaine-Cousin-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Pibrac-St-Germaine-Cousin-Cover.jpg',
  pageTitle: 'Pibrac, France (1595 AD) — St. Germaine Cousin | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Pibrac, France — St. Germaine Cousin (1595 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>J.S. Bach’s <em>Air on the G String</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting the miracle of Saint Germaine Cousin of Pibrac, the humble shepherdess whose love for daily Holy Mass parted a swollen stream after she made the Sign of the Cross, while her unattended flock remained miraculously untouched by wolves.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 48s • 7.5 MB)',
  ver: 1,
  caption: `Pibrac, France (1595 AD) — St. Germaine Cousin

In 1595 in the village of Pibrac, France, a humble shepherdess named St. Germaine Cousin endured extreme poverty, physical affliction, and cruel neglect—yet cherished daily Holy Mass above all else. Each morning she left her sheep in the fields to attend the Eucharist, and not a single lamb was ever harmed by wolves.

When heavy rains swelled a local stream into a roaring torrent blocking her path to church, Germaine made the Sign of the Cross and prayed with fearless trust. Miraculously, the floodwaters parted in two, letting her cross safely to receive Holy Communion. Following exhaustive canonical inquiries after her death in 1601, Pope Pius IX canonized her in 1867.

Closing Prayer:
Lord Jesus Christ, Eucharistic King who parted the rushing waters for Saint Germaine of Pibrac, strengthen our hearts with her fearless devotion. When trials or burdens stand in our way, draw us faithfully to Your altar, protect those entrusted to our care, and nourish our souls with the Bread of Life, now and forever. Amen.

Music: J.S. Bach — Air on the G String

#EucharisticMiraclesOfTheWorld #Pibrac #StGermaineCousin #DailyMass #RealPresence #France #AirOnTheGString #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/pibrac-reel', (_req, res) => {
  res.redirect(302, '/pibrac-st-germaine-cousin-eucharistic-miracle-reel');
});

app.get('/st-germaine-reel', (_req, res) => {
  res.redirect(302, '/pibrac-st-germaine-cousin-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'chateauneuf-marthe-robin-eucharistic-miracle-reel',
  mp4Name: 'chateauneuf-marthe-robin-eucharistic-miracle-reel.mp4',
  posterName: 'chateauneuf-marthe-robin-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Chateauneuf-Marthe-Robin-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Chateauneuf-Marthe-Robin-Cover.jpg',
  pageTitle: 'Châteauneuf-de-Galaure, France (1930 AD) — Venerable Marthe Robin | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Châteauneuf-de-Galaure — Venerable Marthe Robin (1930 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>W.A. Mozart’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting the extraordinary witness of Venerable Marthe Robin, who bore the weekly stigmata and lived for over fifty years sustained solely by the Holy Eucharist, inspiring the worldwide Foyers of Charity.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 47s • 6.4 MB)',
  ver: 1,
  caption: `Châteauneuf-de-Galaure, France (1930 AD) — Venerable Marthe Robin

In a quiet stone farmhouse in Châteauneuf-de-Galaure, France, Venerable Marthe Robin suffered severe progressive paralysis that left her bedridden, eventually blind, and unable to swallow food or water. From October 1930 onward, she bore the stigmata of Christ’s Passion each week and lived for more than fifty years nourished solely by the Holy Eucharist.

Examining physicians and clergy closely documented her prolonged abstinence from earthly nourishment. From her darkened upstairs room, she counseled tens of thousands of pilgrims, priests, and scholars—including Jean Guitton—and alongside Father Finet inspired the worldwide Foyers of Charity. Pope Francis declared her Venerable.

Closing Prayer:
Lord Jesus Christ, living Bread come down from heaven who sustained Venerable Marthe Robin through more than half a century of quiet surrender, kindle in our hearts a deep hunger for Your Real Presence. Help us offer every hidden cross in union with Your sacrifice, and lead countless souls into the light of Your mercy, now and forever. Amen.

Music: W.A. Mozart — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #MartheRobin #ChateauneufDeGalaure #FoyersOfCharity #EucharisticFast #AveVerumCorpus #RealPresence #France #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/marthe-robin-reel', (_req, res) => {
  res.redirect(302, '/chateauneuf-marthe-robin-eucharistic-miracle-reel');
});

app.get('/chateauneuf-reel', (_req, res) => {
  res.redirect(302, '/chateauneuf-marthe-robin-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'paray-le-monial-sacred-heart-eucharistic-miracle-reel',
  mp4Name: 'paray-le-monial-sacred-heart-eucharistic-miracle-reel.mp4',
  posterName: 'paray-le-monial-sacred-heart-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Paray-le-Monial-Sacred-Heart-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Paray-le-Monial-Sacred-Heart-Cover.jpg',
  pageTitle: 'Paray-le-Monial, France (1673 AD) — St. Margaret Mary Alacoque | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Paray-le-Monial — St. Margaret Mary Alacoque (1673 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting the 1673 revelations of the Sacred Heart to Saint Margaret Mary Alacoque before the Blessed Sacrament in Paray-le-Monial, the Twelve Promises and First Friday Communion devotion supported by Saint Claude de la Colombière, and Pope Leo XIII’s 1899 consecration of humanity to the Sacred Heart.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 48s • 7.2 MB)',
  ver: 1,
  caption: `Paray-le-Monial, France (1673 AD) — St. Margaret Mary Alacoque

In 1673, while praying before the Blessed Sacrament in the Visitation convent at Paray-le-Monial, France, St. Margaret Mary Alacoque beheld a radiant vision of Jesus Christ revealing His burning Sacred Heart and lamenting the coldness of humanity toward the Eucharist.

Entrusting the Twelve Promises of the Sacred Heart, Christ invited frequent Holy Communion—especially on nine consecutive First Fridays—supported by her spiritual director St. Claude de la Colombière. After ecclesiastical tribunals affirmed her revelations, Pope Leo XIII consecrated the entire human race to the Sacred Heart of Jesus in 1899.

Closing Prayer:
Sacred Heart of Jesus, truly present in the Most Holy Eucharist, who revealed the fire of Your mercy to Saint Margaret Mary Alacoque, warm the coldness of our hearts. Draw us in reparation and gratitude to Your altar, keep us faithful in receiving Your Sacred Body, and make our hearts meek and humble like Yours, now and forever. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #ParayLeMonial #SacredHeart #StMargaretMaryAlacoque #FirstFriday #PanisAngelicus #RealPresence #France #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/paray-le-monial-reel', (_req, res) => {
  res.redirect(302, '/paray-le-monial-sacred-heart-eucharistic-miracle-reel');
});

app.get('/sacred-heart-reel', (_req, res) => {
  res.redirect(302, '/paray-le-monial-sacred-heart-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'milan-st-satyrus-shipwreck-eucharistic-miracle-reel',
  mp4Name: 'milan-st-satyrus-shipwreck-eucharistic-miracle-reel.mp4',
  posterName: 'milan-st-satyrus-shipwreck-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Milan-St-Satyrus-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Milan-St-Satyrus-Cover.jpg',
  pageTitle: 'Milan, Italy (375 AD) — St. Satyrus Saved from Shipwreck | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Milan, Italy — St. Satyrus (375 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Anton Bruckner’s <em>Locus Iste</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting the fourth-century deliverance of Saint Satyrus, brother of Bishop Saint Ambrose of Milan, who tied the consecrated Host in linen around his neck during a violent Mediterranean shipwreck and was safely borne ashore—recorded directly by St. Ambrose in <em>De excessu fratris Satyri</em>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 47s • 7.3 MB)',
  ver: 1,
  caption: `Milan, Italy (375 AD) — St. Satyrus Saved from Shipwreck

In the fourth century, before receiving full initiation into the Christian mysteries, St. Satyrus—brother of St. Ambrose, Bishop of Milan—was caught in a violent storm that drove his ship onto hidden reefs. Anxious not to perish without the Sacred Mysteries, he obtained the consecrated Host from fellow believers, folded it inside a linen handkerchief, and tied it around his neck.

Trusting wholly in the power of the Sacrament rather than his own strength, he clung to a piece of floating wreckage and was carried safely ashore without harm. St. Ambrose documented his brother’s deliverance around 375 AD in De excessu fratris Satyri, one of the earliest patristic witnesses to the protective power of the Real Presence.

Closing Prayer:
Lord Jesus Christ, anchor of our souls and refuge in every tempest, who bore Saint Satyrus safely through the storm as he clung to Your consecrated Body, shelter us amid the trials of this life. Deepen our trust in the Real Presence, unite our hearts to Your grace, and bring us peacefully to the shore of eternal life, now and forever. Amen.

Music: Anton Bruckner — Locus Iste

#EucharisticMiraclesOfTheWorld #Milan #StSatyrus #StAmbrose #RealPresence #LocusIste #EarlyChurch #Italy #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/satyrus-reel', (_req, res) => {
  res.redirect(302, '/milan-st-satyrus-shipwreck-eucharistic-miracle-reel');
});

app.get('/milan-satyrus-reel', (_req, res) => {
  res.redirect(302, '/milan-st-satyrus-shipwreck-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'st-thomas-aquinas-paris-1270-eucharistic-miracle-reel',
  mp4Name: 'st-thomas-aquinas-paris-1270-eucharistic-miracle-reel.mp4',
  posterName: 'st-thomas-aquinas-paris-1270-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-St-Thomas-Aquinas-Paris-1270-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-St-Thomas-Aquinas-Paris-1270-Cover.jpg',
  pageTitle: 'Paris & Naples (1270 AD) — St. Thomas Aquinas: "Bene scripsisti de Me, Thoma" | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Paris & Naples — St. Thomas Aquinas (1270 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong><em>Pange Lingua</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting the miraculous affirmation received by Saint Thomas Aquinas at the foot of the crucifix after settling the Sorbonne debate on the Real Presence in the Eucharistic accidents, witnessed by his secretary Father Reginaldo and fellow Dominican brethren.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 49s • 6.9 MB)',
  ver: 1,
  caption: `Paris & Naples (1270 AD) — St. Thomas Aquinas: “Bene scripsisti de Me, Thoma”

During his second teaching term in Paris around 1270, St. Thomas Aquinas was asked to settle a fierce theological debate at the Sorbonne concerning the Real Presence in the Eucharistic accidents. Placing his finished treatise at the foot of the crucifix, he begged Christ to correct any error.

Suddenly, our Lord appeared above the altar, pointed to the pages, and said: “You wrote well about the sacrament of My Body, according to truth.” Witnessed by Father Reginaldo and fellow Dominican brethren, this miracle illuminates why Aquinas’s Eucharistic writings shaped the Council of Trent and papal encyclicals ever since. Canonized by Pope John XXII (1323); proclaimed Doctor of the Church by Pope Pius V (1567).

Closing Prayer:
Lord Jesus Christ, eternal wisdom present in the Most Holy Eucharist, who spoke to Saint Thomas Aquinas from the altar, enlighten our minds with truth and soften our hearts with humility. Grant that every study, labor, and sorrow we offer may lead us closer to Your Sacred Body, until we behold Your glory face to face, now and forever. Amen.

Music: Gregorian Chant — Pange Lingua

#EucharisticMiraclesOfTheWorld #StThomasAquinas #AngelicDoctor #Paris #Naples #PangeLingua #RealPresence #BeneScripsisti #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/aquinas-reel', (_req, res) => {
  res.redirect(302, '/st-thomas-aquinas-paris-1270-eucharistic-miracle-reel');
});

app.get('/thomas-aquinas-reel', (_req, res) => {
  res.redirect(302, '/st-thomas-aquinas-paris-1270-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'montefiascone-st-lucia-filippini-eucharistic-miracle-reel',
  mp4Name: 'montefiascone-st-lucia-filippini-eucharistic-miracle-reel.mp4',
  posterName: 'montefiascone-st-lucia-filippini-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Montefiascone-St-Lucia-Filippini-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Montefiascone-St-Lucia-Filippini-Cover.jpg',
  pageTitle: 'Montefiascone, Italy (1700 AD) — St. Lucia Filippini: The Flying Radiant Host | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Montefiascone, Italy — St. Lucia Filippini (1700 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting the 1700 miraculous Communion of Saint Lucia Filippini inside the church of the Franciscan Fathers, when a luminous Host particle detached from the priest’s hands during the fraction rite and glided through golden light directly onto her tongue.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 45s • 6.3 MB)',
  ver: 2,
  caption: `Montefiascone, Italy (1700 AD) — St. Lucia Filippini: The Flying Radiant Host

In 1700, in Montefiascone, Italy, St. Lucia Filippini knelt at Holy Mass inside the church of the Franciscan Fathers with deep longing to receive Jesus in the Eucharist. As the priest broke the large Host at the altar, a radiant particle detached from his hands, crossed the shadowed air in golden light, and came to rest gently upon her tongue.

Standing among saints granted miraculous Communions—including Blessed Imelda Lambertini, St. Gerard Majella, and St. Clare of Montefalco—St. Lucia Filippini’s grace was carefully examined in ecclesiastical canonization inquiries and remains honored at her shrine in Montefiascone.

Closing Prayer:
Lord Jesus Christ, Bread of angels who satisfied the yearning heart of Saint Lucia Filippini with miraculous light, awaken in our souls a deep hunger for Your altar. Never let routine dull our awe before the Sacred Host; cleanse our hearts, strengthen our love, and dwell within us always, now and forever. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #Montefiascone #StLuciaFilippini #MiraculousCommunion #AveVerumCorpus #RealPresence #Italy #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/filippini-reel', (_req, res) => {
  res.redirect(302, '/montefiascone-st-lucia-filippini-eucharistic-miracle-reel');
});

app.get('/montefiascone-reel', (_req, res) => {
  res.redirect(302, '/montefiascone-st-lucia-filippini-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'fatima-angel-of-peace-1916-eucharistic-miracle-reel',
  mp4Name: 'fatima-angel-of-peace-1916-eucharistic-miracle-reel.mp4',
  posterName: 'fatima-angel-of-peace-1916-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Fatima-Angel-of-Peace-1916-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Fatima-Angel-of-Peace-1916-Cover.jpg',
  pageTitle: 'Fátima, Portugal (1916 AD) — The Angel of Peace & Suspended Bleeding Host | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Fátima, Portugal — Angel of Peace (1916 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting the third apparition of the Angel of Peace at Loca do Cabeço, when a golden chalice and bleeding Sacred Host hung suspended in mid-air before Lúcia, Francisco, and Jacinta, preparing their hearts for 1917.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 56s • 7.6 MB)',
  ver: 1,
  caption: `Fátima, Portugal (1916 AD) — The Angel of Peace & the Suspended Bleeding Host

In the autumn of 1916, at the rocky hollow of Loca do Cabeço in Fátima, Portugal, the Angel of Peace appeared a third time to Lúcia dos Santos and her cousins Francisco and Jacinta Marto. Holding a glowing golden chalice beneath a Sacred Host suspended in mid-air, drops of Precious Blood fell softly into the cup while both remained miraculously suspended before the children’s eyes.

Prostrated upon the stone, the angel taught the prayer of reparation and gave the Host to Lúcia and the chalice to Francisco and Jacinta. Approved as worthy of belief by the Bishop of Leiria in 1930, this Eucharistic miracle laid the foundation for Our Lady’s apparitions in 1917.

Closing Prayer:
My God, I believe, I adore, I hope, and I love You. I ask pardon for those who do not believe, do not adore, do not hope, and do not love You. Most Holy Trinity, we offer You the most precious Body, Blood, Soul, and Divinity of Jesus Christ, present in all the tabernacles of the world, in reparation for the outrages by which He is offended, now and forever. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #Fatima #AngelOfPeace #LocaDoCabeco #CantiqueDeJeanRacine #RealPresence #Portugal #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/fatima-eucharistic-reel', (_req, res) => {
  res.redirect(302, '/fatima-angel-of-peace-1916-eucharistic-miracle-reel');
});

app.get('/angel-of-peace-reel', (_req, res) => {
  res.redirect(302, '/fatima-angel-of-peace-1916-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'lourdes-procession-healings-1888-eucharistic-miracle-reel',
  mp4Name: 'lourdes-procession-healings-1888-eucharistic-miracle-reel.mp4',
  posterName: 'lourdes-procession-healings-1888-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Lourdes-Procession-Healings-1888-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Lourdes-Procession-Healings-1888-Cover.jpg',
  pageTitle: 'Lourdes, France (1888 AD–Present) — Eucharistic Procession Healings | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Lourdes, France — Procession Healings (1888–Present)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—chronicling the daily Eucharistic Procession and Blessing of the Sick initiated at Lourdes by Father Henri Lasserre in 1888, where over 70 permanent, medically inexplicable recoveries have undergone rigorous scrutiny by independent physicians.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 49s • 7.2 MB)',
  ver: 1,
  caption: `Lourdes, France (1888 AD – Present) — Eucharistic Procession Healings

Following the 1858 apparitions of the Immaculate Virgin to St. Bernadette Soubirous, Father Henri Lasserre initiated the daily Eucharistic Procession and Blessing of the Sick at Lourdes in 1888. During the quiet moment when the golden monstrance passes over rows of pilgrims, heaven has repeatedly answered faith with instantaneous, permanent physical healing.

Examined by independent physicians through the Lourdes Bureau of Medical Observations and the International Medical Committee, over 70 medically inexplicable cures stand as enduring witnesses to the living presence of Christ in the Eucharist.

Closing Prayer:
Lord Jesus Christ, Divine Physician present in the Blessed Sacrament, who passes among the suffering at Lourdes with healing and peace, look tenderly upon all who carry illness, grief, or fear. Strengthen the weak, console the afflicted, deepen our trust in Your living presence, and heal our souls according to Your holy will, now and forever. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #Lourdes #EucharisticProcession #AveVerumCorpus #StBernadette #RealPresence #France #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/lourdes-eucharistic-reel', (_req, res) => {
  res.redirect(302, '/lourdes-procession-healings-1888-eucharistic-miracle-reel');
});

app.get('/lourdes-procession-reel', (_req, res) => {
  res.redirect(302, '/lourdes-procession-healings-1888-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'calanda-zaragoza-1640-eucharistic-miracle-reel',
  mp4Name: 'calanda-zaragoza-1640-eucharistic-miracle-reel.mp4',
  posterName: 'calanda-zaragoza-1640-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Calanda-1640-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Calanda-1640-Cover.jpg',
  pageTitle: 'Calanda & Zaragoza, Spain (1640 AD) — The Miracle of Calanda | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Calanda & Zaragoza, Spain (1640 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>J. S. Bach’s <em>Air on the G String</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting the sworn miracle of Miguel Juan Pellicer, who went to Confession and received Holy Communion before praying at Our Lady of Pilar in Zaragoza, had his crushed right leg amputated and buried, and awoke in Calanda on March 29, 1640 with his leg completely restored whole.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 47s • 7.0 MB)',
  ver: 1,
  caption: `Calanda & Zaragoza, Spain (1640 AD) — The Miracle of Calanda (Miguel Juan Pellicer)

After a grain cart crushed his right leg in 1637, twenty-year-old farmer Miguel Juan Pellicer went to Confession and received Holy Communion at the Shrine of Our Lady of Pilar in Zaragoza before his leg was amputated below the knee and buried in the hospital cemetery.

Two and a half years later, on the night of March 29, 1640, in his parents’ home in Calanda, his weeping mother lifted an oil lamp and saw two bare feet beneath the blanket: the amputated leg had been miraculously restored whole. Following a rigorous canonical tribunal of sworn physicians and eyewitnesses, Archbishop Don Pedro Apaolaza de Salas solemnly decreed the miracle authentic on August 6, 1641.

Closing Prayer:
Lord Jesus Christ, risen Lord of all creation, Who restored the amputated leg of Miguel Juan Pellicer after he humbled himself in Confession and Holy Communion, heal our brokenness and strengthen our trust in Your mercy. Through the intercession of Our Lady of Pilar, deepen our love for the Eucharist and make us steadfast witnesses to Your living power, now and forever. Amen.

Music: Johann Sebastian Bach — Air on the G String

#EucharisticMiraclesOfTheWorld #Calanda #Zaragoza #OurLadyOfPilar #MiguelJuanPellicer #AirOnTheGString #RealPresence #Spain #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/calanda-reel', (_req, res) => {
  res.redirect(302, '/calanda-zaragoza-1640-eucharistic-miracle-reel');
});

app.get('/miracle-of-calanda-reel', (_req, res) => {
  res.redirect(302, '/calanda-zaragoza-1640-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'rue-du-bac-st-catherine-laboure-1830-eucharistic-miracle-reel',
  mp4Name: 'rue-du-bac-st-catherine-laboure-1830-eucharistic-miracle-reel.mp4',
  posterName: 'rue-du-bac-st-catherine-laboure-1830-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Rue-du-Bac-St-Catherine-Laboure-1830-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Rue-du-Bac-St-Catherine-Laboure-1830-Cover.jpg',
  pageTitle: 'Rue du Bac, Paris (1830 AD) — St. Catherine Labouré & the Miraculous Medal | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Rue du Bac, Paris — St. Catherine Labouré (1830 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Anton Bruckner’s <em>Locus Iste</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—chronicling young novice Catherine Labouré’s visions of Jesus Christ living above the golden tabernacle and Our Lady giving the Miraculous Medal on July 18 and November 27, 1830.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 52s • 6.9 MB)',
  ver: 1,
  caption: `Rue du Bac, Paris (1830 AD) — St. Catherine Labouré: Visions of Our Lord in the Tabernacle & the Miraculous Medal

In 1830, young novice Catherine Labouré entered the Daughters of Charity on Rue du Bac in Paris. Inside the silent convent chapel, God granted her luminous visions of Jesus Christ truly present above the golden tabernacle during Holy Mass and Eucharistic Adoration—anchoring her heart before heaven entrusted a mission for the entire world.

On July 18 and November 27, 1830, the Blessed Virgin appeared holding a golden globe, warm beams of grace streaming from her outstretched hands, asking that a medal be struck inscribed: “O Mary, conceived without sin, pray for us who have recourse to thee.” Verified by Archbishop de Quélen’s 1836 inquiry, St. Catherine kept her identity hidden in humility until death and was canonized by Pope Pius XII in 1947.

Closing Prayer:
Lord Jesus Christ, living King within the tabernacle, who poured out grace upon St. Catherine Labouré at Rue du Bac, grant us her quiet humility and steadfast adoration. Through the intercession of Our Lady of the Miraculous Medal, shield our families, convert sinners, and keep our hearts burning with love for the Holy Eucharist, now and forever. Amen.

Music: Anton Bruckner — Locus Iste

#EucharisticMiraclesOfTheWorld #RueDuBac #StCatherineLaboure #MiraculousMedal #LocusIste #RealPresence #Paris #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/rue-du-bac-reel', (_req, res) => {
  res.redirect(302, '/rue-du-bac-st-catherine-laboure-1830-eucharistic-miracle-reel');
});

app.get('/catherine-laboure-reel', (_req, res) => {
  res.redirect(302, '/rue-du-bac-st-catherine-laboure-1830-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'lanciano-750-eucharistic-miracle-reel',
  mp4Name: 'lanciano-750-eucharistic-miracle-reel.mp4',
  posterName: 'lanciano-750-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Lanciano-750-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Lanciano-750-Cover.jpg',
  pageTitle: 'Lanciano, Italy (c. 750 AD) — The Miracle of Lanciano | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Lanciano, Italy — Living Flesh & Blood (c. 750 AD)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by the ancient chant <strong><em>Pange Lingua</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—chronicling the oldest recorded physical Eucharistic transformation, when a doubting Basilian monk watched the Host become living human heart tissue and the wine become type AB Blood.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 50s • 6.7 MB)',
  ver: 1,
  caption: `Lanciano, Italy (c. 750 AD) — The Miracle of Lanciano

Around 750 AD at the Church of St. Legontian in Lanciano, Italy, a Basilian monk wrestling with sudden doubt saw the consecrated Host visibly transform into living human Flesh and the wine turn into Blood that clotted into five dark globules.

Preserved unsealed for over twelve centuries in the Church of San Francesco, the relics were examined in 1970–1971 by Prof. Odoardo Linoli and Prof. Ruggero Bertelli—and later reviewed by WHO experts—confirming striated human myocardial heart tissue (left ventricle) and type AB human blood, the very same blood group found on the Shroud of Turin.

Closing Prayer:
Lord Jesus Christ, living Bread come down from heaven, Who answered a doubting priest at Lanciano with the unmistakable sign of Your living Flesh and Blood, strengthen our weak faith whenever we kneel before the altar. Grant us deep reverence at every Holy Mass, unite our hearts to Your Sacred Heart, and bring us at last to Your eternal banquet, now and forever. Amen.

Music: Pange Lingua (Gregorian Chant)

#EucharisticMiraclesOfTheWorld #Lanciano #PangeLingua #RealPresence #BloodTypeAB #ShroudOfTurin #Italy #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/lanciano-reel', (_req, res) => {
  res.redirect(302, '/lanciano-750-eucharistic-miracle-reel');
});

app.get('/miracle-of-lanciano-reel', (_req, res) => {
  res.redirect(302, '/lanciano-750-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'flue-steno-lateau-eucharistic-miracle-reel',
  mp4Name: 'flue-steno-lateau-eucharistic-miracle-reel.mp4',
  posterName: 'flue-steno-lateau-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Three-Witnesses-Flue-Steno-Lateau-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Three-Witnesses-Flue-Steno-Lateau-Cover.jpg',
  pageTitle: 'St. Nicholas of Flüe, Bl. Nicolas Steno & Louise Lateau | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Flüe, Florence & Bois-d’Haine — Three Witnesses (1467–1871)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—uniting St. Nicholas of Flüe’s twenty-year Eucharistic fast, Bl. Nicolas Steno’s conversion before the Corpus Christi monstrance in Livorno, and Louise Lateau’s twelve years nourished by weekly Communion.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 51s • 6.8 MB)',
  ver: 1,
  caption: `Flüe, Florence & Bois-d’Haine (1467–1871) — St. Nicholas of Flüe, Bl. Nicolas Steno & Louise Lateau

Three extraordinary witnesses across four centuries point to the living power of the Eucharist: St. Nicholas of Flüe (Brother Klaus), who lived twenty years in Switzerland’s Ranft gorge sustained solely by Holy Communion; Bl. Nicolas Steno (Niels Stensen), the pioneering Danish anatomist converted in 1666 when he beheld the Corpus Christi procession in Livorno; and Louise Lateau in Bois-d’Haine, Belgium, who lived twelve years without sleep, food, or drink nourished only by weekly Communion.

Closing Prayer:
Lord Jesus Christ, Bread of Angels and true nourishment of our souls, Who sustained St. Nicholas of Flüe, converted Bl. Nicolas Steno, and strengthened Louise Lateau through the power of Your altar, draw our restless hearts back to You. Teach us to hunger for Holy Communion above every earthly comfort, and keep us faithful to Your living Presence, now and forever. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #NicholasOfFlue #BrotherKlaus #NicolasSteno #LouiseLateau #PanisAngelicus #RealPresence #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/flue-reel', (_req, res) => {
  res.redirect(302, '/flue-steno-lateau-eucharistic-miracle-reel');
});

app.get('/steno-reel', (_req, res) => {
  res.redirect(302, '/flue-steno-lateau-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'tepeyac-guadalupe-1531-eucharistic-miracle-reel',
  mp4Name: 'tepeyac-guadalupe-1531-eucharistic-miracle-reel.mp4',
  posterName: 'tepeyac-guadalupe-1531-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Tepeyac-Our-Lady-of-Guadalupe-1531-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Tepeyac-Our-Lady-of-Guadalupe-1531-Cover.jpg',
  pageTitle: 'Tepeyac, Mexico (1531 AD) — Our Lady of Guadalupe: Living Tabernacle | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Tepeyac, Mexico — Living Tabernacle of the Eucharist (1531)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting Our Lady of Guadalupe’s December 1531 apparition to St. Juan Diego, the blooming Castilian roses, and the miraculous tilma honored by St. Carlo Acutis as the living Tabernacle pointing the Americas to Jesus in the Eucharist.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 45s • 7.1 MB)',
  ver: 1,
  caption: `Tepeyac, Mexico City (1531 AD) — Our Lady of Guadalupe: Living Tabernacle of the Eucharistic Christ

At dawn in December 1531, on the rocky hill of Tepeyac outside Mexico City, the Blessed Virgin Mary appeared to St. Juan Diego, asking for a sanctuary in her honor. When Bishop Juan de Zumárraga requested a sign, Mary sent Juan Diego to gather fresh Castilian roses blooming impossibly upon the frozen ground.

As the roses cascaded from his coarse agave tilma, the radiant image of Our Lady of Guadalupe shone upon the cactus fibers—with no under-drawing or brushstrokes—and remains intact nearly five centuries later. Honored in St. Carlo Acutis’s exhibition as the Living Tabernacle of Christ, she draws millions straight toward Jesus truly present in the Most Blessed Sacrament.

Closing Prayer:
Lord Jesus Christ, Who chose the humble womb of Mary as Your first living tabernacle and imprinted her gentle image upon the tilma of St. Juan Diego, look tenderly upon all nations today. Through the intercession of Our Lady of Guadalupe, shelter our families, convert wandering hearts, and deepen our love for Your Real Presence in the Holy Eucharist, now and forever. Amen.

Music: William Byrd — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #OurLadyOfGuadalupe #Tepeyac #StJuanDiego #LivingTabernacle #AveVerumCorpus #RealPresence #Mexico #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/tepeyac-reel', (_req, res) => {
  res.redirect(302, '/tepeyac-guadalupe-1531-eucharistic-miracle-reel');
});

app.get('/guadalupe-mexico-reel', (_req, res) => {
  res.redirect(302, '/tepeyac-guadalupe-1531-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'st-peter-damian-11th-century-eucharistic-miracle-reel',
  mp4Name: 'st-peter-damian-11th-century-eucharistic-miracle-reel.mp4',
  posterName: 'st-peter-damian-11th-century-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-St-Peter-Damian-11th-Century-Eucharistic-Miracle-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-St-Peter-Damian-11th-Century-Eucharistic-Miracle-Cover.jpg',
  pageTitle: 'St. Peter Damian (11th Century Italy) — The Divided Host of Flesh & Bread | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'St. Peter Damian, Italy (11th Century)',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—chronicling the 11th-century miracle recorded by St. Peter Damian, when a stolen consecrated Host recovered in a linen cloth visibly divided into half unleavened bread and half living crimson Flesh.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 40s • 5.9 MB)',
  ver: 1,
  caption: `St. Peter Damian, Italy (11th Century) — The Host Divided Into Flesh & Bread

In 11th-century Italy, as recorded by Benedictine reformer and Doctor of the Church St. Peter Damian, a vigilant priest recovered a consecrated Host carried away inside a folded linen cloth. Opening the linen beneath candlelight upon a stone side altar, he beheld the Host visibly divided down its center—one half pure unleavened bread, the other half living human Flesh.

Preserved in St. Peter Damian’s writings to strengthen faith in the Real Presence, this quiet medieval sign calls every generation back from careless habit to humble adoration.

Closing Prayer:
Lord Jesus Christ, hidden beneath the humble signs of bread and wine, Who answered sacrilege with mercy and revealed Your true Flesh to a watchful priest in the days of St. Peter Damian, guard our hearts from indifference and doubt. Grant us purity of soul, unwavering faith, and deep awe every time we receive You in Holy Communion, now and forever. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #StPeterDamian #RealPresence #AveVerumCorpus #Italy #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/peter-damian-reel', (_req, res) => {
  res.redirect(302, '/st-peter-damian-11th-century-eucharistic-miracle-reel');
});

app.get('/damian-reel', (_req, res) => {
  res.redirect(302, '/st-peter-damian-11th-century-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'fatima-part-1-angel-reparation-1916-eucharistic-miracle-reel',
  mp4Name: 'fatima-part-1-angel-reparation-1916-eucharistic-miracle-reel.mp4',
  posterName: 'fatima-part-1-angel-reparation-1916-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Fatima-Part-I-Angel-of-Peace-1916-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Fatima-Part-I-Angel-of-Peace-1916-Cover.jpg',
  pageTitle: 'Fátima, Portugal (Part I, 1916 AD) — The Angel of Peace Teaches Reparation | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Fátima (Part I, 1916) — The Angel Teaches Reparation',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Anton Bruckner’s <em>Locus Iste</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—chronicling the first appearance of the Angel of Peace at Loca do Cabeço in spring 1916, bowing prostrate to teach Lúcia, Francisco, and Jacinta the prayer of Eucharistic reparation.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 43s • 6.9 MB)',
  ver: 1,
  caption: `Fátima, Portugal (Part I, 1916 AD) — The Angel of Peace Teaches Eucharistic Reparation

In the spring of 1916, inside the rocky hollow of Loca do Cabeço in Fátima, Portugal, the Angel of Peace appeared to Lúcia dos Santos and her cousins Francisco and Jacinta Marto. Bowing prostrate to the mossy earth, he taught them the prayer of Eucharistic reparation: “My God, I believe, I adore, I hope, and I love You. I ask pardon for those who do not believe, do not adore, do not hope, and do not love You.”

Approved by the Bishop of Leiria in 1930, this quiet preparation readied their hearts for the autumn Eucharistic miracle (Part II) and Our Lady’s apparitions in 1917 (Part III).

Closing Prayer:
My God, I believe, I adore, I hope, and I love You. I ask pardon for those who do not believe, do not adore, do not hope, and do not love You. Grant us the humility of the shepherd children of Fátima, that our lives may offer continual reparation and love to Jesus truly present in the Blessed Sacrament, now and forever. Amen.

Music: Anton Bruckner — Locus Iste

#EucharisticMiraclesOfTheWorld #Fatima #AngelOfPeace #LocaDoCabeco #LocusIste #RealPresence #Portugal #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/fatima-part-1-reel', (_req, res) => {
  res.redirect(302, '/fatima-part-1-angel-reparation-1916-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'fatima-part-3-miracle-of-the-sun-1917-eucharistic-miracle-reel',
  mp4Name: 'fatima-part-3-miracle-of-the-sun-1917-eucharistic-miracle-reel.mp4',
  posterName: 'fatima-part-3-miracle-of-the-sun-1917-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Fatima-Part-III-Miracle-of-the-Sun-1917-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Fatima-Part-III-Miracle-of-the-Sun-1917-Cover.jpg',
  pageTitle: 'Fátima, Portugal (Part III, 1917 AD) — Our Lady & the Miracle of the Sun | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Fátima (Part III, 1917) — Our Lady & the Miracle of the Sun',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>J. S. Bach’s <em>Air on the G String</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting Our Lady of the Rosary’s six apparitions at Cova da Iria culminating in October 13, 1917, when over 70,000 witnesses beheld the Miracle of the Sun and drenched clothes dried instantaneously.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 47s • 6.7 MB)',
  ver: 1,
  caption: `Fátima, Portugal (Part III, October 13, 1917) — Our Lady of the Rosary & the Miracle of the Sun

Building upon the Eucharistic preparation of the Angel of Peace, Our Lady of the Rosary appeared six times at Cova da Iria in 1917 to Lúcia, Francisco, and Jacinta, calling the world to daily prayer, conversion, and Communions of reparation.

On October 13, 1917, over 70,000 pilgrims, journalists, and skeptics gathered in torrential rain watched the clouds part as the sun spun in dazzling prismatic colors before mud-soaked ground and drenched garments dried in an instant. On October 13, 1930, Bishop José Alves Correia da Silva of Leiria formally declared the apparitions worthy of belief.

Closing Prayer:
Lord Jesus Christ, true Sun of Justice shining upon a darkened world, Who confirmed the call of Our Lady of Fátima with the unforgettable wonder of the Miracle of the Sun, awaken our faith today. Through the Immaculate Heart of Mary, lead sinners to repentance, bring peace to suffering nations, and draw every soul to adore You in the Holy Eucharist, now and forever. Amen.

Music: Johann Sebastian Bach — Air on the G String

#EucharisticMiraclesOfTheWorld #Fatima #MiracleOfTheSun #CovaDaIria #OurLadyOfFatima #AirOnTheGString #RealPresence #Portugal #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});

app.get('/miracle-of-the-sun-reel', (_req, res) => {
  res.redirect(302, '/fatima-part-3-miracle-of-the-sun-1917-eucharistic-miracle-reel');
});

app.get('/fatima-part-3-reel', (_req, res) => {
  res.redirect(302, '/fatima-part-3-miracle-of-the-sun-1917-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'bologna-bl-imelda-lambertini-1333-eucharistic-miracle-reel',
  mp4Name: 'bologna-bl-imelda-lambertini-1333-eucharistic-miracle-reel.mp4',
  posterName: 'bologna-bl-imelda-lambertini-1333-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Bologna-Bl-Imelda-Lambertini-1333-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Bologna-Bl-Imelda-Lambertini-1333-Cover.jpg',
  pageTitle: 'Bologna, Italy (1333 AD) — Bl. Imelda Lambertini & the Levitating Host | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Bologna, Italy (1333) — Bl. Imelda Lambertini',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting eleven-year-old Dominican novice Blessed Imelda Lambertini in Bologna on the Vigil of the Ascension (May 12, 1333), when a luminous consecrated Host hovered in golden light above her head until the priest placed it upon her tongue and she died in pure Eucharistic ecstasy.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 03s • 9.2 MB)',
  ver: 2,
  caption: `Bologna, Italy (May 12, 1333) — Blessed Imelda Lambertini & the Levitating Host

Eleven-year-old Dominican novice Blessed Imelda Lambertini longed with tears to receive Jesus in Holy Communion, though local custom reserved First Communion for age twelve. On the Vigil of the Ascension in 1333, as she knelt weeping after Mass, a radiant consecrated Host floated from the tabernacle and hovered in golden light directly above her head.

Recognizing heaven’s unmistakable answer, the priest took up the golden paten and placed the Bread of Angels upon her tongue—and kneeling in pure Eucharistic ecstasy with a radiant smile, she peacefully surrendered her soul to Christ. Confirmed as Blessed by Pope Leo XII (1826) and proclaimed Patroness of First Communicants by Pope St. Pius X, her incorrupt relics rest today at San Sigismondo in Bologna.

Closing Prayer:
Lord Jesus Christ, Who answered the childlike hunger of Blessed Imelda Lambertini with a luminous Host hovering in light, kindle in our hearts that same longing for Your Real Presence. Bless all children preparing for First Holy Communion, renew our awe before every tabernacle, and unite us to You forever in heaven. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #BlImeldaLambertini #Bologna #FirstCommunion #AveVerumCorpus #RealPresence #Italy #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});
app.get('/imelda-lambertini-reel', (_req, res) => res.redirect(302, '/bologna-bl-imelda-lambertini-1333-eucharistic-miracle-reel'));

registerStandaloneReelRoutes({
  slug: 'florence-st-juliana-falconieri-1341-eucharistic-miracle-reel',
  mp4Name: 'florence-st-juliana-falconieri-1341-eucharistic-miracle-reel.mp4',
  posterName: 'florence-st-juliana-falconieri-1341-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Florence-St-Juliana-Falconieri-1341-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Florence-St-Juliana-Falconieri-1341-Cover.jpg',
  pageTitle: 'Florence, Italy (1341 AD) — St. Juliana Falconieri & the Host Imprinted on Her Heart | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Florence, Italy (1341) — St. Juliana Falconieri',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—chronicling St. Juliana Falconieri, foundress of the Servite Third Order Sisters in Florence, who in June 1341 was unable to swallow Holy Viaticum; when the priest laid the consecrated Host on a linen corporal over her chest, it miraculously vanished into her heart, leaving a visible seal of the Host and Crucifixion etched upon her flesh.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 09s • 7.1 MB)',
  ver: 1,
  caption: `Florence, Italy (June 19, 1341) — St. Juliana Falconieri & the Host Imprinted Upon Her Heart

In June 1341, seventy-year-old Saint Juliana Falconieri, foundress of the Servite Third Order Sisters, lay dying in Florence unable to swallow even a drop of water or receive Holy Viaticum. Longing to adore her Savior one final time, she begged the priest to spread a clean linen corporal over her chest and rest the consecrated Host upon it.

Before the astonished eyes of the priest and sisters, the Sacred Host vanished straight into her chest—and whispering the Name of Jesus, she died in radiant peace. Preparing her body for burial, the sisters found an unmistakable purple seal over her heart bearing the circular form of the Host and the crucified Christ. Canonized by Pope Clement XII in 1737, her shrine stands at Santissima Annunziata in Florence.

Closing Prayer:
Lord Jesus Christ, Bridegroom of souls, Who miraculously entered the heart of Saint Juliana Falconieri and sealed her flesh with the sign of Your Passion, come dwell within us today. Strengthen the sick and dying who hunger for Holy Viaticum, and keep Your Eucharistic love imprinted upon our hearts forever. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #StJulianaFalconieri #Florence #MiraculousCommunion #PanisAngelicus #RealPresence #Italy #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});
app.get('/juliana-falconieri-reel', (_req, res) => res.redirect(302, '/florence-st-juliana-falconieri-1341-eucharistic-miracle-reel'));

registerStandaloneReelRoutes({
  slug: 'muro-lucano-st-gerard-majella-1733-eucharistic-miracle-reel',
  mp4Name: 'muro-lucano-st-gerard-majella-1733-eucharistic-miracle-reel.mp4',
  posterName: 'muro-lucano-st-gerard-majella-1733-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Muro-Lucano-St-Gerard-Majella-1733-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Muro-Lucano-St-Gerard-Majella-1733-Cover.jpg',
  pageTitle: 'Muro Lucano, Italy (1733 AD) — St. Gerard Majella Fed by Archangel Michael | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Muro Lucano, Italy (1733) — St. Gerard Majella',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>J. S. Bach’s <em>Jesu, Joy of Man’s Desiring</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting eight-year-old Gerard Majella turned away from the Communion rail in Muro Lucano for being too young, until St. Michael the Archangel descended in celestial light that very night to place a consecrated Host upon his tongue.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 54s • 6.2 MB)',
  ver: 2,
  caption: `Muro Lucano, Italy (1733 AD) — St. Gerard Majella & Communion Brought by St. Michael the Archangel

In the mountain town of Muro Lucano in southern Italy, young Gerard Majella spent every spare hour kneeling before the quiet tabernacle. Yearning for Holy Communion at age eight, he approached the altar rail only to be gently turned away by the priest as too young.

That very night, as the child wept in longing for his Savior, Saint Michael the Archangel appeared in dazzling heavenly light and placed a gleaming consecrated Host directly upon Gerard’s tongue—kindling a lifelong Eucharistic fire. Joining the Redemptorists of St. Alphonsus Liguori and canonized by Pope St. Pius X in 1904, he is honored worldwide as patron of mothers, unborn children, and families.

Closing Prayer:
Lord Jesus Christ, Who sent Saint Michael the Archangel to nourish the pure longing of young Saint Gerard Majella with the Bread of Heaven, deepen our hunger for Holy Communion. Protect expectant mothers, bless every family, and guard our faith in Your living Presence upon every altar, now and forever. Amen.

Music: Johann Sebastian Bach — Jesu, Joy of Man’s Desiring

#EucharisticMiraclesOfTheWorld #StGerardMajella #StMichaelTheArchangel #MuroLucano #JesuJoyOfMansDesiring #RealPresence #Italy #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});
app.get('/gerard-majella-reel', (_req, res) => res.redirect(302, '/muro-lucano-st-gerard-majella-1733-eucharistic-miracle-reel'));

registerStandaloneReelRoutes({
  slug: 'villarreal-st-paschal-baylon-1592-eucharistic-miracle-reel',
  mp4Name: 'villarreal-st-paschal-baylon-1592-eucharistic-miracle-reel.mp4',
  posterName: 'villarreal-st-paschal-baylon-1592-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Villarreal-St-Paschal-Baylon-1592-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Villarreal-St-Paschal-Baylon-1592-Cover.jpg',
  pageTitle: 'Villarreal, Spain (1592 AD) — St. Paschal Baylón & Eyes Opened at the Elevation | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Villarreal, Spain (1592) — St. Paschal Baylón',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—chronicling humble Spanish Franciscan doorkeeper St. Paschal Baylón, who died on Pentecost Sunday 1592 at the bells of the Elevation and whose lifeless eyes opened twice inside his coffin during his Requiem Mass to adore the Elevated Host and Chalice.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 05s • 7.0 MB)',
  ver: 1,
  caption: `Villarreal, Spain (May 17, 1592) — St. Paschal Baylón & Eyes Opened Twice at the Elevation

Humble Aragonese shepherd and Franciscan lay brother Saint Paschal Baylón spent entire nights kneeling motionless before the tabernacle, defending the Real Presence even under violent attack. He died peacefully on Pentecost Sunday, May 17, 1592, at the exact moment the sanctuary bells sounded for the Elevation at High Mass.

During his Requiem Mass in Villarreal, before a packed congregation, his lifeless eyes suddenly opened wide to gaze in serene adoration at the Elevated Host—and opened a second time at the Elevation of the Chalice. Canonized by Pope Alexander VIII in 1690, he was proclaimed Heavenly Patron of all Eucharistic Congresses by Pope Leo XIII in 1897.

Closing Prayer:
Lord Jesus Christ, True Body and True Blood lifted high upon our altars, Who granted Saint Paschal Baylón the grace to gaze upon Your Elevated Host even in death, open the eyes of our souls in faith. Bless Eucharistic Congresses throughout the world and draw every parish into joyful adoration of Your Real Presence. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #StPaschalBaylon #Villarreal #EucharisticCongresses #CantiqueDeJeanRacine #RealPresence #Spain #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});
app.get('/paschal-baylon-reel', (_req, res) => res.redirect(302, '/villarreal-st-paschal-baylon-1592-eucharistic-miracle-reel'));

registerStandaloneReelRoutes({
  slug: 'helfta-st-gertrude-1281-eucharistic-miracle-reel',
  mp4Name: 'helfta-st-gertrude-1281-eucharistic-miracle-reel.mp4',
  posterName: 'helfta-st-gertrude-1281-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Helfta-St-Gertrude-the-Great-1281-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Helfta-St-Gertrude-the-Great-1281-Cover.jpg',
  pageTitle: 'Helfta, Germany (1281 AD) — St. Gertrude the Great & the Eucharistic Sacred Heart | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Helfta, Germany (1281) — St. Gertrude the Great',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Traditional Catholic Benediction <em>O Salutaris Hostia</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting the liturgical and Eucharistic visions of St. Gertrude the Great at Helfta Abbey in Saxony, who beheld Christ offering His luminous Sacred Heart from the altar during the Elevation of the Host and recorded these graces in <em>The Herald of Divine Love</em>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 02s • 6.7 MB)',
  ver: 2,
  caption: `Helfta Abbey, Germany (1281 AD) — St. Gertrude the Great & Eucharistic Visions of the Sacred Heart

Raised in the Benedictine-Cistercian monastery of Helfta in Saxony, young Gertrude experienced a decisive encounter with Christ on January 27, 1281 that drew her heart forever into the living mystery of Holy Mass. Again and again during the Elevation of the Host, she beheld the Lord offering His radiant Sacred Heart from the altar, pouring mercy upon sinners and the holy souls in Purgatory.

Alongside St. Mechtilde of Hackeborn, she recorded these Scripture-rooted visions in The Herald of Divine Love—pioneering devotion to the Sacred Heart four centuries before Paray-le-Monial. Honored with the rare title “the Great” by Pope Innocent XI in 1677, she remains a luminous witness in St. Carlo Acutis’s exhibition.

Closing Prayer:
Lord Jesus Christ, Fountain of Divine Love, Who unveiled the treasures of Your Sacred Heart to Saint Gertrude the Great during the Holy Sacrifice of the Mass, cleanse and inflame our hearts today. Have mercy on sinners and the faithful departed, and unite us to Your Eucharistic Heart, now and forever. Amen.

Music: Traditional Catholic Benediction — O Salutaris Hostia

#EucharisticMiraclesOfTheWorld #StGertrudeTheGreat #Helfta #SacredHeart #OSalutarisHostia #RealPresence #Germany #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});
app.get('/gertrude-helfta-reel', (_req, res) => res.redirect(302, '/helfta-st-gertrude-1281-eucharistic-miracle-reel'));

registerStandaloneReelRoutes({
  slug: 'paris-st-peter-julian-eymard-1856-eucharistic-miracle-reel',
  mp4Name: 'paris-st-peter-julian-eymard-1856-eucharistic-miracle-reel.mp4',
  posterName: 'paris-st-peter-julian-eymard-1856-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Paris-St-Peter-Julian-Eymard-1856-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Paris-St-Peter-Julian-Eymard-1856-Cover.jpg',
  pageTitle: 'Paris, France (1856 AD) — St. Peter Julian Eymard & Perpetual Adoration | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Paris, France (1856) — St. Peter Julian Eymard',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>J. S. Bach’s <em>Air on the G String</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—chronicling St. Peter Julian Eymard’s decisive Eucharistic calling at Notre-Dame de Fourvière (1851), his founding of the Congregation of the Blessed Sacrament in Paris (1856), and his canonization during Vatican II as the Apostle of Perpetual Eucharistic Adoration.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 06s • 7.1 MB)',
  ver: 1,
  caption: `Paris, France (May 13, 1856) — St. Peter Julian Eymard: Apostle of Perpetual Eucharistic Adoration

Praying at the Marian shrine of Notre-Dame de Fourvière in Lyon on January 21, 1851, Father Peter Julian Eymard received an unmistakable interior calling: every true renewal of the Church and society must begin before Jesus Christ enthroned in the Most Blessed Sacrament.

On May 13, 1856 in Paris, he founded the Congregation of the Blessed Sacrament (and later the Servants of the Blessed Sacrament) to establish solemn, perpetual Eucharistic Adoration and prepare workers and youth for First Communion, proclaiming: “The Eucharist is the life of the people.” Canonized by Pope St. John XXIII at Vatican II on December 9, 1962, his legacy fuels perpetual adoration chapels on every continent.

Closing Prayer:
Lord Jesus Christ, King of Love enthroned in the Most Blessed Sacrament, Who raised up Saint Peter Julian Eymard to awaken the world to Perpetual Adoration, draw every parish to kneel before You. Renew the Church through the fire of the Eucharist and make our hearts living monstrances of Your grace, now and forever. Amen.

Music: Johann Sebastian Bach — Air on the G String

#EucharisticMiraclesOfTheWorld #StPeterJulianEymard #PerpetualAdoration #Paris #AirOnTheGString #RealPresence #France #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});
app.get('/peter-julian-eymard-reel', (_req, res) => res.redirect(302, '/paris-st-peter-julian-eymard-1856-eucharistic-miracle-reel'));

registerStandaloneReelRoutes({
  slug: 'rome-st-tarcisius-257-eucharistic-miracle-reel',
  mp4Name: 'rome-st-tarcisius-257-eucharistic-miracle-reel.mp4',
  posterName: 'rome-st-tarcisius-257-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Rome-St-Tarcisius-257-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Rome-St-Tarcisius-257-Cover.jpg',
  pageTitle: 'Rome, Italy (c. 257 AD) — St. Tarcisius, Boy Martyr of the Eucharist | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Rome, Italy (c. 257) — St. Tarcisius',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting twelve-year-old Roman acolyte St. Tarcisius carrying the Blessed Sacrament from the Catacombs of St. Callixtus to condemned Christian prisoners during Emperor Valerian’s persecution, choosing martyrdom on the Appian Way rather than surrender Jesus while the Sacred Hosts miraculously vanished from pagan hands.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 59s • 6.2 MB)',
  ver: 1,
  caption: `Rome, Italy (c. 257 AD) — St. Tarcisius, Boy Martyr of the Most Holy Eucharist

During Emperor Valerian’s fierce persecution of the Church in Rome, Christians gathered secretly in the Catacombs of St. Callixtus for Holy Mass. When condemned prisoners awaited execution without Viaticum, twelve-year-old acolyte Saint Tarcisius stepped forward to carry the consecrated Hosts hidden against his heart.

Stopped by a hostile pagan mob on the Appian Way, he clasped the linen-wrapped Blessed Sacrament tightly to his chest and endured blows and stones unto death rather than surrender Christ—and when pagan hands pried open his lifeless fingers, the Sacred Hosts had miraculously vanished from profanation. Honored in marble verse by Pope St. Damasus, he is revered worldwide as Patron of Altar Servers and First Communicants.

Closing Prayer:
Lord Jesus Christ, Who gave young Saint Tarcisius heroic courage to guard Your Eucharistic Body even unto death, strengthen our reverence at every Mass. Bless all altar servers and young people, and teach us to carry You faithfully in our hearts, now and forever. Amen.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus

#EucharisticMiraclesOfTheWorld #StTarcisius #Rome #AltarServers #AveVerumCorpus #RealPresence #Italy #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});
app.get('/tarcisius-reel', (_req, res) => res.redirect(302, '/rome-st-tarcisius-257-eucharistic-miracle-reel'));

registerStandaloneReelRoutes({
  slug: 'bagnoregio-st-bonaventure-1260-eucharistic-miracle-reel',
  mp4Name: 'bagnoregio-st-bonaventure-1260-eucharistic-miracle-reel.mp4',
  posterName: 'bagnoregio-st-bonaventure-1260-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Bagnoregio-St-Bonaventure-1260-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Bagnoregio-St-Bonaventure-1260-Cover.jpg',
  pageTitle: 'Bagnoregio & Paris (1260s AD) — St. Bonaventure & the Angelic Communion | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Bagnoregio & Paris (1260s) — St. Bonaventure',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Traditional Chant <em>Pange Lingua Gloriosi</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting Franciscan theologian and Seraphic Doctor St. Bonaventure holding back from Communion out of profound awe during Mass until a luminous fragment of the consecrated Host detached from the priest’s hands and was borne by an angel directly onto his tongue.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 55s • 6.3 MB)',
  ver: 1,
  caption: `Bagnoregio & Paris (1260s AD) — St. Bonaventure & the Angelic Communion

Born in Bagnoregio, Italy and healed as a child through the prayers of St. Francis of Assisi, Saint Bonaventure felt such overwhelming awe before the Most Blessed Sacrament that during Holy Mass he often refrained from approaching the altar rail, believing himself unworthy to receive his Lord.

One day, as he knelt in silent tears meditating on the Passion during the fraction of the Host, a luminous fragment detached from the consecrated Host in the priest’s hands, was borne swiftly through the sanctuary by an angel, and was placed gently upon Bonaventure’s tongue. Proclaimed the Seraphic Doctor of the Church, he taught that we approach Communion not because we are worthy, but precisely because we are poor and in need of the Divine Physician.

Closing Prayer:
Lord Jesus Christ, Who honored the deep humility of Saint Bonaventure by sending an angel to place Your Sacred Body upon his tongue, purify our consciences and inflame our longing. Never let fear keep us from Your mercy, but unite us to Yourself in every Holy Communion, now and forever. Amen.

Music: Traditional Chant — Pange Lingua Gloriosi

#EucharisticMiraclesOfTheWorld #StBonaventure #SeraphicDoctor #PangeLingua #RealPresence #Italy #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});
app.get('/bonaventure-reel', (_req, res) => res.redirect(302, '/bagnoregio-st-bonaventure-1260-eucharistic-miracle-reel'));

registerStandaloneReelRoutes({
  slug: 'genoa-st-catherine-1474-eucharistic-miracle-reel',
  mp4Name: 'genoa-st-catherine-1474-eucharistic-miracle-reel.mp4',
  posterName: 'genoa-st-catherine-1474-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Genoa-St-Catherine-1474-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Genoa-St-Catherine-1474-Cover.jpg',
  pageTitle: 'Genoa, Italy (1474 AD) — St. Catherine of Genoa & the Eucharistic Fast | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Genoa, Italy (1474) — St. Catherine of Genoa',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—chronicling fifteenth-century mystic and Pammatone Hospital director St. Catherine of Genoa, who received daily Holy Communion for thirty-five years and for twenty-three consecutive Lents and Advents lived solely on the consecrated Host and water while nursing plague victims.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 06s • 7.1 MB)',
  ver: 1,
  caption: `Genoa, Italy (1474 AD) — St. Catherine of Genoa & Twenty-Three Years of Eucharistic Fasting

After a profound conversion in 1473, Genoese noblewoman Catherine Fieschi Adorno devoted her life to the poorest sick and plague victims at Genoa’s great Pammatone Hospital, eventually serving as its director. In an era when laypeople rarely received Communion, she received Jesus daily for thirty-five years.

For twenty-three consecutive Lents and Advents, she took no earthly food whatsoever—subsisting solely on the consecrated Host and a sip of water while maintaining tireless strength and joyful charity among the suffering. Canonized by Pope Clement XII in 1737, her life in St. Carlo Acutis’s exhibition shows that true Eucharistic adoration overflows into sacrificial mercy.

Closing Prayer:
Lord Jesus Christ, True Food of eternal life, Who sustained Saint Catherine of Genoa through twenty-three years of miraculous fasting by Your Real Presence alone, set our hearts ablaze with charity. Strengthen all who care for the sick and dying, and make the Holy Eucharist our daily strength, now and forever. Amen.

Music: César Franck — Panis Angelicus

#EucharisticMiraclesOfTheWorld #StCatherineOfGenoa #Genoa #PanisAngelicus #RealPresence #Italy #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});
app.get('/catherine-genoa-reel', (_req, res) => res.redirect(302, '/genoa-st-catherine-1474-eucharistic-miracle-reel'));

registerStandaloneReelRoutes({
  slug: 'avila-st-teresa-1562-eucharistic-miracle-reel',
  mp4Name: 'avila-st-teresa-1562-eucharistic-miracle-reel.mp4',
  posterName: 'avila-st-teresa-1562-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Avila-St-Teresa-1562-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Avila-St-Teresa-1562-Cover.jpg',
  pageTitle: 'Ávila, Spain (1562 AD) — St. Teresa of Ávila & Visions of the Living Host | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Ávila, Spain (1562) — St. Teresa of Ávila',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—chronicling Carmelite reformer and first female Doctor of the Church St. Teresa of Ávila, who beheld Christ’s glorified majesty within the consecrated Host and was lifted in ecstatic rapture during Holy Communion.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 56s • 6.2 MB)',
  ver: 1,
  caption: `Ávila, Spain (1562 AD) — St. Teresa of Ávila & Visions of the Living Host

Founding the reformed Carmelite Monastery of Saint Joseph in Ávila in 1562, Saint Teresa sought above all to build silent houses of prayer around the tabernacle. Again and again during Holy Mass, she beheld the glorified majesty of Jesus Christ vividly present within the consecrated Host, her face shining with heavenly light and her body lifted in ecstatic rapture at Holy Communion.

Canonized in 1622 and proclaimed the Church’s first female Doctor by Pope St. Paul VI in 1970, her immortal works—The Interior Castle and The Way of Perfection—remind every believer that the tabernacle is our closest meeting place with the Divine Friend Who alone suffices.

Closing Prayer:
Lord Jesus Christ, Divine Friend Who unveiled Your radiant majesty in the Blessed Sacrament to Saint Teresa of Ávila, quiet our restless hearts before Your altar. Teach us to converse with You in loving silence and trust forever that God alone suffices, now and unto eternity. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#EucharisticMiraclesOfTheWorld #StTeresaOfAvila #Avila #DoctorOfTheChurch #CantiqueDeJeanRacine #RealPresence #Spain #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});
app.get('/teresa-avila-reel', (_req, res) => res.redirect(302, '/avila-st-teresa-1562-eucharistic-miracle-reel'));

registerStandaloneReelRoutes({
  slug: 'ars-st-john-vianney-1824-eucharistic-miracle-reel',
  mp4Name: 'ars-st-john-vianney-1824-eucharistic-miracle-reel.mp4',
  posterName: 'ars-st-john-vianney-1824-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Ars-St-John-Vianney-1824-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Ars-St-John-Vianney-1824-Cover.jpg',
  pageTitle: 'Ars, France (1824–1859) — St. John Vianney, Curé of Ars & the Tabernacle | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Ars, France (1824) — St. John Vianney',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>J. S. Bach’s <em>Jesu, Joy of Man’s Desiring</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—recounting how the humble Curé of Ars wept with joy pointing to the tabernacle (“He is there!”), celebrated the simple farmer’s silent prayer (“I look at Him, and He looks at me”), and drew up to 100,000 pilgrims a year back to Confession and Holy Mass.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 57s • 6.6 MB)',
  ver: 1,
  caption: `Ars, France (1824–1859) — St. John Vianney, Curé of Ars & the Living Tabernacle

Arriving in the neglected post-Revolutionary village of Ars, humble priest Saint John Vianney spent long hours of the night kneeling motionless before the tabernacle, weeping with joy and telling his people with childlike wonder: “He is there!”

When he asked an elderly farmer what he prayed during silent hours before the altar, the peasant answered: “I look at Him, and He looks at me.” That pure Eucharistic gaze turned Ars into a lighthouse of grace drawing up to 100,000 pilgrims a year to Confession and Mass. Canonized in 1925 and named Patron of all Parish Priests by Pope Pius XI, he reminds every parish that renewal begins at the altar.

Closing Prayer:
Lord Jesus Christ, Eternal High Priest, Who filled Saint John Vianney with burning devotion to Your Real Presence in the tabernacle of Ars, sanctify all priests throughout the world. Draw lukewarm hearts back to Confession and Holy Mass, and grant us the quiet joy of looking upon You as You look upon us. Amen.

Music: Johann Sebastian Bach — Jesu, Joy of Man’s Desiring

#EucharisticMiraclesOfTheWorld #StJohnVianney #CureOfArs #Ars #JesuJoyOfMansDesiring #RealPresence #France #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});
app.get('/john-vianney-reel', (_req, res) => res.redirect(302, '/ars-st-john-vianney-1824-eucharistic-miracle-reel'));

registerStandaloneReelRoutes({
  slug: 'lucca-st-gemma-galgani-1900-eucharistic-miracle-reel',
  mp4Name: 'lucca-st-gemma-galgani-1900-eucharistic-miracle-reel.mp4',
  posterName: 'lucca-st-gemma-galgani-1900-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Lucca-St-Gemma-Galgani-1900-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Lucca-St-Gemma-Galgani-1900-Cover.jpg',
  pageTitle: 'Lucca, Italy (1900 AD) — St. Gemma Galgani & Eucharistic Ecstasy | Soul Sanctum',
  eyebrow: 'The Eucharistic Miracles of the World • Vertical 9:16 HD (1080×1920)',
  heading: 'Lucca, Italy (1900) — St. Gemma Galgani',
  summaryHtml: 'Contemplative documentary from <em>The Eucharistic Miracles of the World</em> underscored by <strong>J. S. Bach’s <em>Air on the G String</em></strong> and illustrated with <strong>bespoke Caravaggio-and-Rembrandt-style story paintings</strong>—chronicling young Tuscan lay mystic St. Gemma Galgani, “the Flower of Lucca,” whose heart burned with tangible supernatural fire at Holy Communion and who lived a hidden martyrdom of Eucharistic love before dying on Holy Saturday 1903 at age twenty-five.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 2m 03s • 6.3 MB)',
  ver: 1,
  caption: `Lucca, Italy (1900 AD) — St. Gemma Galgani, the Flower of Lucca & Eucharistic Ecstasy

In the walled Tuscan city of Lucca at the dawn of the twentieth century, twenty-year-old orphaned laywoman Saint Gemma Galgani counted every hour until morning Mass. Witnessed by her spiritual director and the Giannini family, she entered profound Eucharistic ecstasies at Holy Communion, her chest burning with tangible supernatural fire as she offered every suffering in reparation for sinners.

Prevented by illness from entering a Passionist cloister, she lived heroic holiness in ordinary lay life and died peacefully on Holy Saturday, April 11, 1903, at age twenty-five. Canonized by Pope Pius XII in 1940, her testimony in St. Carlo Acutis’s exhibition calls every young Catholic to ardent love for Jesus in the Blessed Sacrament.

Closing Prayer:
Lord Jesus Christ, Crucified and Risen in the Most Blessed Sacrament, Who enflamed the young heart of Saint Gemma Galgani with tender love for Your Passion and Eucharist, heal our coldness today. Teach us to unite our daily crosses to Your altar and long for You above all earthly things, now and forever. Amen.

Music: Johann Sebastian Bach — Air on the G String

#EucharisticMiraclesOfTheWorld #StGemmaGalgani #Lucca #AirOnTheGString #RealPresence #Italy #StCarloAcutis #CatholicDocumentary #SoulSanctum`,
});
app.get('/gemma-galgani-reel', (_req, res) => res.redirect(302, '/lucca-st-gemma-galgani-1900-eucharistic-miracle-reel'));

app.get('/eucharistic-miracles-reels', (_req, res) => {
  const allItems = [
    { slug: 'lucca-st-gemma-galgani-1900-eucharistic-miracle-reel', title: 'Lucca, Italy (1900 AD)', sub: 'St. Gemma Galgani • Bach Air on the G String', poster: '/downloads/lucca-st-gemma-galgani-1900-eucharistic-miracle-poster.jpg?v=1', mp4File: 'lucca-st-gemma-galgani-1900-eucharistic-miracle-reel.mp4', meta: '2m 03s • 6.3 MB' },
    { slug: 'ars-st-john-vianney-1824-eucharistic-miracle-reel', title: 'Ars, France (1824–1859)', sub: 'St. John Vianney • Bach Jesu, Joy of Man’s Desiring', poster: '/downloads/ars-st-john-vianney-1824-eucharistic-miracle-poster.jpg?v=1', mp4File: 'ars-st-john-vianney-1824-eucharistic-miracle-reel.mp4', meta: '1m 57s • 6.6 MB' },
    { slug: 'avila-st-teresa-1562-eucharistic-miracle-reel', title: 'Ávila, Spain (1562 AD)', sub: 'St. Teresa of Ávila • Fauré Cantique de Jean Racine', poster: '/downloads/avila-st-teresa-1562-eucharistic-miracle-poster.jpg?v=1', mp4File: 'avila-st-teresa-1562-eucharistic-miracle-reel.mp4', meta: '1m 56s • 6.2 MB' },
    { slug: 'genoa-st-catherine-1474-eucharistic-miracle-reel', title: 'Genoa, Italy (1474 AD)', sub: 'St. Catherine of Genoa • Franck Panis Angelicus', poster: '/downloads/genoa-st-catherine-1474-eucharistic-miracle-poster.jpg?v=1', mp4File: 'genoa-st-catherine-1474-eucharistic-miracle-reel.mp4', meta: '2m 06s • 7.1 MB' },
    { slug: 'bagnoregio-st-bonaventure-1260-eucharistic-miracle-reel', title: 'Bagnoregio & Paris (1260s AD)', sub: 'St. Bonaventure • Pange Lingua Gloriosi', poster: '/downloads/bagnoregio-st-bonaventure-1260-eucharistic-miracle-poster.jpg?v=1', mp4File: 'bagnoregio-st-bonaventure-1260-eucharistic-miracle-reel.mp4', meta: '1m 55s • 6.3 MB' },
    { slug: 'rome-st-tarcisius-257-eucharistic-miracle-reel', title: 'Rome, Italy (c. 257 AD)', sub: 'St. Tarcisius • Mozart Ave Verum Corpus', poster: '/downloads/rome-st-tarcisius-257-eucharistic-miracle-poster.jpg?v=1', mp4File: 'rome-st-tarcisius-257-eucharistic-miracle-reel.mp4', meta: '1m 59s • 6.2 MB' },
    { slug: 'paris-st-peter-julian-eymard-1856-eucharistic-miracle-reel', title: 'Paris, France (1856 AD)', sub: 'St. Peter Julian Eymard • Bach Air on the G String', poster: '/downloads/paris-st-peter-julian-eymard-1856-eucharistic-miracle-poster.jpg?v=1', mp4File: 'paris-st-peter-julian-eymard-1856-eucharistic-miracle-reel.mp4', meta: '2m 06s • 7.1 MB' },
    { slug: 'helfta-st-gertrude-1281-eucharistic-miracle-reel', title: 'Helfta, Germany (1281 AD)', sub: 'St. Gertrude the Great • O Salutaris Hostia', poster: '/downloads/helfta-st-gertrude-1281-eucharistic-miracle-poster.jpg?v=2', mp4File: 'helfta-st-gertrude-1281-eucharistic-miracle-reel.mp4', meta: '2m 02s • 6.7 MB' },
    { slug: 'villarreal-st-paschal-baylon-1592-eucharistic-miracle-reel', title: 'Villarreal, Spain (1592 AD)', sub: 'St. Paschal Baylón • Fauré Cantique de Jean Racine', poster: '/downloads/villarreal-st-paschal-baylon-1592-eucharistic-miracle-poster.jpg?v=1', mp4File: 'villarreal-st-paschal-baylon-1592-eucharistic-miracle-reel.mp4', meta: '2m 05s • 7.0 MB' },
    { slug: 'muro-lucano-st-gerard-majella-1733-eucharistic-miracle-reel', title: 'Muro Lucano, Italy (1733 AD)', sub: 'St. Gerard Majella • Bach Jesu, Joy of Man’s Desiring', poster: '/downloads/muro-lucano-st-gerard-majella-1733-eucharistic-miracle-poster.jpg?v=2', mp4File: 'muro-lucano-st-gerard-majella-1733-eucharistic-miracle-reel.mp4', meta: '1m 54s • 6.2 MB' },
    { slug: 'florence-st-juliana-falconieri-1341-eucharistic-miracle-reel', title: 'Florence, Italy (1341 AD)', sub: 'St. Juliana Falconieri • Franck Panis Angelicus', poster: '/downloads/florence-st-juliana-falconieri-1341-eucharistic-miracle-poster.jpg?v=1', mp4File: 'florence-st-juliana-falconieri-1341-eucharistic-miracle-reel.mp4', meta: '2m 09s • 7.1 MB' },
    { slug: 'bologna-bl-imelda-lambertini-1333-eucharistic-miracle-reel', title: 'Bologna, Italy (1333 AD)', sub: 'Bl. Imelda Lambertini • Mozart Ave Verum Corpus', poster: '/downloads/bologna-bl-imelda-lambertini-1333-eucharistic-miracle-poster.jpg?v=2', mp4File: 'bologna-bl-imelda-lambertini-1333-eucharistic-miracle-reel.mp4', meta: '3m 03s • 9.2 MB' },
    { slug: 'fatima-part-3-miracle-of-the-sun-1917-eucharistic-miracle-reel', title: 'Fátima, Portugal (Part III, 1917)', sub: 'Miracle of the Sun • Bach Air on the G String', poster: '/downloads/fatima-part-3-miracle-of-the-sun-1917-eucharistic-miracle-poster.jpg?v=1', mp4File: 'fatima-part-3-miracle-of-the-sun-1917-eucharistic-miracle-reel.mp4', meta: '1m 47s • 6.7 MB' },
    { slug: 'fatima-part-1-angel-reparation-1916-eucharistic-miracle-reel', title: 'Fátima, Portugal (Part I, 1916)', sub: 'Angel Teaches Reparation • Bruckner Locus Iste', poster: '/downloads/fatima-part-1-angel-reparation-1916-eucharistic-miracle-poster.jpg?v=1', mp4File: 'fatima-part-1-angel-reparation-1916-eucharistic-miracle-reel.mp4', meta: '1m 43s • 6.9 MB' },
    { slug: 'st-peter-damian-11th-century-eucharistic-miracle-reel', title: 'St. Peter Damian, Italy (11th Century)', sub: 'Divided Host of Flesh & Bread • Mozart Ave Verum Corpus', poster: '/downloads/st-peter-damian-11th-century-eucharistic-miracle-poster.jpg?v=1', mp4File: 'st-peter-damian-11th-century-eucharistic-miracle-reel.mp4', meta: '1m 40s • 5.9 MB' },
    { slug: 'tepeyac-guadalupe-1531-eucharistic-miracle-reel', title: 'Tepeyac, Mexico City (1531 AD)', sub: 'Our Lady of Guadalupe • Byrd Ave Verum Corpus', poster: '/downloads/tepeyac-guadalupe-1531-eucharistic-miracle-poster.jpg?v=1', mp4File: 'tepeyac-guadalupe-1531-eucharistic-miracle-reel.mp4', meta: '1m 45s • 7.1 MB' },
    { slug: 'flue-steno-lateau-eucharistic-miracle-reel', title: 'Flüe, Florence & Bois-d’Haine (1467–1871)', sub: 'St. Nicholas of Flüe, Bl. Steno & Louise Lateau • Franck Panis Angelicus', poster: '/downloads/flue-steno-lateau-eucharistic-miracle-poster.jpg?v=1', mp4File: 'flue-steno-lateau-eucharistic-miracle-reel.mp4', meta: '1m 51s • 6.8 MB' },
    { slug: 'lanciano-750-eucharistic-miracle-reel', title: 'Lanciano, Italy (c. 750 AD)', sub: 'Living Flesh & Blood • Pange Lingua', poster: '/downloads/lanciano-750-eucharistic-miracle-poster.jpg?v=1', mp4File: 'lanciano-750-eucharistic-miracle-reel.mp4', meta: '1m 50s • 6.7 MB' },
    { slug: 'rue-du-bac-st-catherine-laboure-1830-eucharistic-miracle-reel', title: 'Rue du Bac, Paris (1830 AD)', sub: 'St. Catherine Labouré • Bruckner Locus Iste', poster: '/downloads/rue-du-bac-st-catherine-laboure-1830-eucharistic-miracle-poster.jpg?v=1', mp4File: 'rue-du-bac-st-catherine-laboure-1830-eucharistic-miracle-reel.mp4', meta: '1m 52s • 6.9 MB' },
    { slug: 'calanda-zaragoza-1640-eucharistic-miracle-reel', title: 'Calanda & Zaragoza, Spain (1640 AD)', sub: 'Miracle of Calanda • Bach Air on the G String', poster: '/downloads/calanda-zaragoza-1640-eucharistic-miracle-poster.jpg?v=1', mp4File: 'calanda-zaragoza-1640-eucharistic-miracle-reel.mp4', meta: '1m 47s • 7.0 MB' },
    { slug: 'lourdes-procession-healings-1888-eucharistic-miracle-reel', title: 'Lourdes, France (1888–Present)', sub: 'Procession Healings • Mozart Ave Verum Corpus', poster: '/downloads/lourdes-procession-healings-1888-eucharistic-miracle-poster.jpg?v=1', mp4File: 'lourdes-procession-healings-1888-eucharistic-miracle-reel.mp4', meta: '1m 49s • 7.2 MB' },
    { slug: 'fatima-angel-of-peace-1916-eucharistic-miracle-reel', title: 'Fátima, Portugal (1916 AD)', sub: 'Angel of Peace • Fauré Cantique de Jean Racine', poster: '/downloads/fatima-angel-of-peace-1916-eucharistic-miracle-poster.jpg?v=1', mp4File: 'fatima-angel-of-peace-1916-eucharistic-miracle-reel.mp4', meta: '1m 56s • 7.6 MB' },
    { slug: 'montefiascone-st-lucia-filippini-eucharistic-miracle-reel', title: 'Montefiascone, Italy (1700 AD)', sub: 'St. Lucia Filippini • Byrd Ave Verum Corpus', poster: '/downloads/montefiascone-st-lucia-filippini-eucharistic-miracle-poster.jpg?v=2', mp4File: 'montefiascone-st-lucia-filippini-eucharistic-miracle-reel.mp4', meta: '1m 45s • 6.3 MB' },
    { slug: 'st-thomas-aquinas-paris-1270-eucharistic-miracle-reel', title: 'Paris & Naples (1270 AD)', sub: 'St. Thomas Aquinas • Pange Lingua', poster: '/downloads/st-thomas-aquinas-paris-1270-eucharistic-miracle-poster.jpg?v=1', mp4File: 'st-thomas-aquinas-paris-1270-eucharistic-miracle-reel.mp4', meta: '1m 49s • 6.9 MB' },
    { slug: 'milan-st-satyrus-shipwreck-eucharistic-miracle-reel', title: 'Milan, Italy (375 AD)', sub: 'St. Satyrus Shipwreck • Bruckner Locus Iste', poster: '/downloads/milan-st-satyrus-shipwreck-eucharistic-miracle-poster.jpg?v=1', mp4File: 'milan-st-satyrus-shipwreck-eucharistic-miracle-reel.mp4', meta: '1m 47s • 7.3 MB' },
    { slug: 'paray-le-monial-sacred-heart-eucharistic-miracle-reel', title: 'Paray-le-Monial, France (1673 AD)', sub: 'St. Margaret Mary Alacoque • Franck Panis Angelicus', poster: '/downloads/paray-le-monial-sacred-heart-eucharistic-miracle-poster.jpg?v=1', mp4File: 'paray-le-monial-sacred-heart-eucharistic-miracle-reel.mp4', meta: '1m 48s • 7.2 MB' },
    { slug: 'chateauneuf-marthe-robin-eucharistic-miracle-reel', title: 'Châteauneuf-de-Galaure, France (1930 AD)', sub: 'Venerable Marthe Robin • Mozart Ave Verum Corpus', poster: '/downloads/chateauneuf-marthe-robin-eucharistic-miracle-poster.jpg?v=1', mp4File: 'chateauneuf-marthe-robin-eucharistic-miracle-reel.mp4', meta: '1m 47s • 6.4 MB' },
    { slug: 'pibrac-st-germaine-cousin-eucharistic-miracle-reel', title: 'Pibrac, France (1595 AD)', sub: 'St. Germaine Cousin • Bach Air on the G String', poster: '/downloads/pibrac-st-germaine-cousin-eucharistic-miracle-poster.jpg?v=1', mp4File: 'pibrac-st-germaine-cousin-eucharistic-miracle-reel.mp4', meta: '1m 48s • 7.5 MB' },
    { slug: 'konnersreuth-therese-neumann-eucharistic-miracle-reel', title: 'Konnersreuth, Germany (1926–1962 AD)', sub: 'Therese Neumann • Fauré Cantique de Jean Racine', poster: '/downloads/konnersreuth-therese-neumann-eucharistic-miracle-poster.jpg?v=1', mp4File: 'konnersreuth-therese-neumann-eucharistic-miracle-reel.mp4', meta: '1m 43s • 6.4 MB' },
    { slug: 'naples-maria-of-the-passion-eucharistic-miracle-reel', title: 'Naples, Italy (1873–1912 AD)', sub: 'Bl. Maria of the Passion • Byrd Ave Verum Corpus', poster: '/downloads/naples-maria-of-the-passion-eucharistic-miracle-poster.jpg?v=1', mp4File: 'naples-maria-of-the-passion-eucharistic-miracle-reel.mp4', meta: '1m 36s • 6.3 MB' },
    { slug: 'balasar-eucharistic-miracle-reel', title: 'Balasar, Portugal (1942 AD)', sub: 'Bl. Alexandrina Maria da Costa • Franck Panis Angelicus', poster: '/downloads/balasar-eucharistic-miracle-poster.jpg?v=1', mp4File: 'balasar-eucharistic-miracle-reel.mp4', meta: '1m 24s • 5.5 MB' },
    { slug: 'malestroit-eucharistic-miracle-reel', title: 'Malestroit, France (1927–1941 AD)', sub: 'Mother Yvonne-Aimée • O Salutaris Hostia', poster: '/downloads/malestroit-eucharistic-miracle-poster.jpg?v=1', mp4File: 'malestroit-eucharistic-miracle-reel.mp4', meta: '1m 18s • 5.6 MB' },
    { slug: 'plock-st-faustina-eucharistic-miracle-reel', title: 'Płock, Poland (1931 AD)', sub: 'St. Faustina’s Eucharistic Rays • Mozart Ave Verum Corpus', poster: '/downloads/plock-st-faustina-eucharistic-miracle-poster.jpg?v=1', mp4File: 'plock-st-faustina-eucharistic-miracle-reel.mp4', meta: '1m 24s • 5.8 MB' },
    { slug: 'paris-frossard-eucharistic-miracle-reel', title: 'Paris, France (1935 AD)', sub: 'André Frossard’s Conversion • Fauré Cantique de Jean Racine', poster: '/downloads/paris-frossard-eucharistic-miracle-poster.jpg?v=1', mp4File: 'paris-frossard-eucharistic-miracle-reel.mp4', meta: '1m 18s • 5.7 MB' },
    { slug: 'st-francis-assisi-eucharistic-lamb-reel', title: 'Assisi & Rome, Italy (1222 AD)', sub: 'St. Francis & The Eucharistic Lamb • Byrd Ave Verum Corpus', poster: '/downloads/st-francis-assisi-eucharistic-lamb-poster.jpg?v=2', mp4File: 'st-francis-assisi-eucharistic-lamb-reel.mp4', meta: '1m 25s • 6.3 MB' },
    { slug: 'dulmen-eucharistic-miracle-reel', title: 'Dülmen, Germany (1813 AD)', sub: 'Bl. Anne Catherine Emmerich • Bach Jesu, Joy of Man’s Desiring', poster: '/downloads/dulmen-eucharistic-miracle-poster.jpg?v=1', mp4File: 'dulmen-eucharistic-miracle-reel.mp4', meta: '1m 27s • 6.0 MB' },
    { slug: 'st-gilles-du-gard-eucharistic-miracle-reel', title: 'St. Gilles-du-Gard, France (720 AD)', sub: 'St. Giles & The Fading Ink Book • Bruckner Locus Iste', poster: '/downloads/st-gilles-du-gard-eucharistic-miracle-poster.jpg?v=1', mp4File: 'st-gilles-du-gard-eucharistic-miracle-reel.mp4', meta: '1m 26s • 6.7 MB' },
    { slug: 'chiaravalle-bosco-eucharistic-miracle-reel', title: 'St. Bernard of Clairvaux & Don Bosco (1135 & 1848)', sub: 'The Repentant Duke & Multiplied Hosts • Franck Panis Angelicus', poster: '/downloads/chiaravalle-bosco-eucharistic-miracle-poster.jpg?v=1', mp4File: 'chiaravalle-bosco-eucharistic-miracle-reel.mp4', meta: '1m 40s • 7.0 MB' },
    { slug: 'catherine-of-siena-eucharistic-miracle-reel', title: 'St. Catherine of Siena, Italy (1370)', sub: 'The Undiminished Flame • Fauré Cantique de Jean Racine', poster: '/downloads/catherine-of-siena-eucharistic-miracle-poster.jpg?v=1', mp4File: 'catherine-of-siena-eucharistic-miracle-reel.mp4', meta: '1m 24s • 5.9 MB' },
    { slug: 'rosano-eucharistic-miracle-reel', title: 'Rosano, Italy (1948–1950)', sub: 'The Weeping & Bleeding Sacred Heart • Byrd Ave Verum Corpus', poster: '/downloads/rosano-eucharistic-miracle-poster.jpg?v=1', mp4File: 'rosano-eucharistic-miracle-reel.mp4', meta: '1m 32s • 6.5 MB' },
    { slug: 'weingarten-eucharistic-miracle-reel', title: 'Weingarten, Germany (1056–1094)', sub: 'Nine Centuries of the Precious Blood • O Salutaris Hostia', poster: '/downloads/weingarten-eucharistic-miracle-poster.jpg?v=3', mp4File: 'weingarten-eucharistic-miracle-reel.mp4', meta: '1m 48s • 7.5 MB' },
    { slug: 'larochelle-neuvy-eucharistic-miracle-reel', title: 'La Rochelle & Neuvy, France (1257 & 1461)', sub: 'The Precious Blood & the Boy Who Walked • Bach Air on the G String', poster: '/downloads/larochelle-neuvy-eucharistic-miracle-poster.jpg?v=2', mp4File: 'larochelle-neuvy-eucharistic-miracle-reel.mp4', meta: '1m 57s • 8.2 MB' },
    { slug: 'cava-de-tirreni-eucharistic-miracle-reel', title: 'Cava de’ Tirreni, Italy (1656)', sub: 'The Blessing That Halted the Plague • Franck Panis Angelicus', poster: '/downloads/cava-de-tirreni-eucharistic-miracle-poster.jpg?v=1', mp4File: 'cava-de-tirreni-eucharistic-miracle-reel.mp4', meta: '1m 47s • 8.6 MB' },
    { slug: 'middleburg-eucharistic-miracle-reel', title: 'Middleburg-Lovanio, Belgium (1374)', sub: 'Bleeding Flesh on the Communion Rail • Mozart Ave Verum Corpus', poster: '/downloads/middleburg-eucharistic-miracle-poster.jpg?v=1', mp4File: 'middleburg-eucharistic-miracle-reel.mp4', meta: '1m 45s • 7.3 MB' },
    { slug: 'bergen-eucharistic-miracle-reel', title: 'Bergen, Netherlands (1421)', sub: 'The Bleeding Hosts Floating on the Canal • Bruckner Locus Iste', poster: '/downloads/bergen-eucharistic-miracle-poster.jpg?v=1', mp4File: 'bergen-eucharistic-miracle-reel.mp4', meta: '1m 38s • 7.1 MB' },
    { slug: 'ebersberg-eucharistic-miracle-reel', title: 'Glottertal & Ebersberg, Germany (1228)', sub: 'The Levitating Host in the Forest • Fauré Cantique de Jean Racine', poster: '/downloads/ebersberg-eucharistic-miracle-poster.jpg?v=1', mp4File: 'ebersberg-eucharistic-miracle-reel.mp4', meta: '1m 46s • 8.2 MB' },
    { slug: 'benningen-eucharistic-miracle-reel', title: 'Benningen, Germany (1216)', sub: 'The Bleeding Host Between the Millstones • Byrd Ave Verum Corpus', poster: '/downloads/benningen-eucharistic-miracle-poster.jpg?v=1', mp4File: 'benningen-eucharistic-miracle-reel.mp4', meta: '1m 46s • 8.0 MB' },
    { slug: 'liege-eucharistic-miracle-reel', title: 'Liège, Belgium (1246–1264)', sub: 'The Vision That Gave the World Corpus Christi • Pange Lingua', poster: '/downloads/liege-eucharistic-miracle-poster.jpg?v=1', mp4File: 'liege-eucharistic-miracle-reel.mp4', meta: '2m 02s • 8.3 MB' },
    { slug: 'onil-eucharistic-miracle-reel', title: 'Onil, Spain (1824)', sub: 'The Incorrupt Hosts Found in the Field • Franck Panis Angelicus', poster: '/downloads/onil-eucharistic-miracle-poster.jpg?v=1', mp4File: 'onil-eucharistic-miracle-reel.mp4', meta: '1m 51s • 6.4 MB' },
    { slug: 'montserrat-eucharistic-miracle-reel', title: 'Montserrat, Spain (1657)', sub: 'The Three Masses That Freed a Soul • Mozart Ave Verum Corpus', poster: '/downloads/montserrat-eucharistic-miracle-poster.jpg?v=1', mp4File: 'montserrat-eucharistic-miracle-reel.mp4', meta: '1m 38s • 5.4 MB' },
    { slug: 'st-joan-de-les-abadesses-eucharistic-miracle-reel', title: 'St. Joan de les Abadesses, Spain (1251–1426)', sub: 'Santíssim Misteri • Host Preserved 175 Years • Byrd Ave Verum Corpus', poster: '/downloads/st-joan-de-les-abadesses-eucharistic-miracle-poster.jpg?v=1', mp4File: 'st-joan-de-les-abadesses-eucharistic-miracle-reel.mp4', meta: '3m 30s • 12.6 MB' },
    { slug: 'san-mauro-la-bruca-eucharistic-miracle-reel', title: 'San Mauro La Bruca, Italy (1969)', sub: 'The Incorrupt Hosts on the Village Road • Mozart Ave Verum Corpus', poster: '/downloads/san-mauro-la-bruca-eucharistic-miracle-poster.jpg?v=2', mp4File: 'san-mauro-la-bruca-eucharistic-miracle-reel.mp4', meta: '1m 41s • 6.3 MB' },
    { slug: 'silla-eucharistic-miracle-reel', title: 'Silla, Spain (1907)', sub: 'The Hosts Sheltered in the Stone Wall • Franck Panis Angelicus', poster: '/downloads/silla-eucharistic-miracle-poster.jpg?v=2', mp4File: 'silla-eucharistic-miracle-reel.mp4', meta: '1m 34s • 6.2 MB' },
    { slug: 'zaragoza-eucharistic-miracle-reel', title: 'Zaragoza, Spain (1427)', sub: 'La Santa Forma & The Radiant Child • Fauré Cantique de Jean Racine', poster: '/downloads/zaragoza-eucharistic-miracle-poster.jpg?v=2', mp4File: 'zaragoza-eucharistic-miracle-reel.mp4', meta: '1m 39s • 5.9 MB' },
    { slug: 'scala-eucharistic-miracle-reel', title: 'Scala, Italy (1732)', sub: 'The Signs of the Passion in the Host • Bruckner Locus Iste', poster: '/downloads/scala-eucharistic-miracle-poster.jpg?v=1', mp4File: 'scala-eucharistic-miracle-reel.mp4', meta: '1m 27s • 13.0 MB' },
    { slug: 'volterra-eucharistic-miracle-reel', title: 'Volterra, Italy (1472)', sub: 'The Elevated Hosts • Fauré Cantique de Jean Racine', poster: '/downloads/volterra-eucharistic-miracle-poster.jpg?v=1', mp4File: 'volterra-eucharistic-miracle-reel.mp4', meta: '1m 03s • 18.2 MB' },
    { slug: 'ponferrada-eucharistic-miracle-reel', title: 'Ponferrada, Spain (1533)', sub: 'Lights Over the Brambles • Byrd Ave Verum Corpus', poster: '/downloads/ponferrada-eucharistic-miracle-poster.jpg?v=1', mp4File: 'ponferrada-eucharistic-miracle-reel.mp4', meta: '1m 07s • 11.4 MB' },
    { slug: 'erding-eucharistic-miracle-reel', title: 'Erding, Germany (1417)', sub: 'The Hovering Host • Bach Air on the G String', poster: '/downloads/erding-eucharistic-miracle-poster.jpg?v=1', mp4File: 'erding-eucharistic-miracle-reel.mp4', meta: '1m 03s • 8.8 MB' },
    { slug: 'gerona-eucharistic-miracle-reel', title: 'Gerona, Spain (1297)', sub: 'El Sant Dubte • Mozart Ave Verum Corpus', poster: '/downloads/gerona-eucharistic-miracle-poster.jpg?v=1', mp4File: 'gerona-eucharistic-miracle-reel.mp4', meta: '1m 05s • 8.6 MB' },
    { slug: 'marseille-en-beauvaisis-eucharistic-miracle-reel', title: 'Marseille-en-Beauvaisis, France (1533)', sub: 'The Snow-Cleared Stone • Franck Panis Angelicus', poster: '/downloads/marseille-en-beauvaisis-eucharistic-miracle-poster.jpg?v=1', mp4File: 'marseille-en-beauvaisis-eucharistic-miracle-reel.mp4', meta: '1m 05s • 9.3 MB' },
    { slug: 'herentals-eucharistic-miracle-reel', title: 'Herentals, Belgium (1412)', sub: 'The Five Hosts in the Shape of a Cross • Gregorian Chant O Salutaris Hostia', poster: '/downloads/herentals-eucharistic-miracle-poster.jpg?v=1', mp4File: 'herentals-eucharistic-miracle-reel.mp4', meta: '1m 17s • 5.2 MB' },
    { slug: 'gorkum-eucharistic-miracle-reel', title: 'Gorkum & El Escorial, Spain (1572)', sub: 'La Sagrada Forma • Fauré Cantique de Jean Racine', poster: '/downloads/gorkum-eucharistic-miracle-poster.jpg?v=1', mp4File: 'gorkum-eucharistic-miracle-reel.mp4', meta: '1m 18s • 5.2 MB' },
    { slug: 'scete-eucharistic-miracle-reel', title: 'Scete Desert, Egypt (4th Century)', sub: 'The Apparition Witnessed by the Desert Fathers • Gregorian Chant O Salutaris Hostia', poster: '/downloads/scete-eucharistic-miracle-poster.jpg?v=2', mp4File: 'scete-eucharistic-miracle-reel.mp4', meta: '1m 11s • 4.5 MB' },
    { slug: 'weiten-eucharistic-miracle-reel', title: 'Weiten–Raxendorf, Austria (1411)', sub: 'The Glowing Host Upon the Stony Road • Fauré Cantique de Jean Racine', poster: '/downloads/weiten-eucharistic-miracle-poster.jpg?v=1', mp4File: 'weiten-eucharistic-miracle-reel.mp4', meta: '1m 20s • 4.9 MB' },
    { slug: 'alcoy-eucharistic-miracle-reel', title: 'Alcoy, Spain (1568)', sub: 'The Pointing Hand of the Infant Jesus • Byrd Ave Verum Corpus', poster: '/downloads/alcoy-eucharistic-miracle-poster.jpg?v=1', mp4File: 'alcoy-eucharistic-miracle-reel.mp4', meta: '1m 24s • 5.5 MB' },
    { slug: 'bruges-eucharistic-miracle-reel', title: 'Bruges, Belgium (1203)', sub: 'The Relic of the Holy Blood • Mozart Ave Verum Corpus', poster: '/downloads/bruges-eucharistic-miracle-poster.jpg?v=2', mp4File: 'bruges-eucharistic-miracle-reel.mp4', meta: '1m 11s • 4.9 MB' },
    { slug: 'dijon-eucharistic-miracle-reel', title: 'Dijon, France (1430)', sub: 'The Bleeding Host of Burgundy • Fauré Cantique de Jean Racine', poster: '/downloads/dijon-eucharistic-miracle-poster.jpg?v=1', mp4File: 'dijon-eucharistic-miracle-reel.mp4', meta: '1m 19s • 5.0 MB' },
    { slug: 'breda-eucharistic-miracle-reel', title: 'Breda–Niervaart, Netherlands (1300)', sub: 'The Incorrupt Host Beneath the Earth • Bach Air on the G String', poster: '/downloads/breda-eucharistic-miracle-poster.jpg?v=2', mp4File: 'breda-eucharistic-miracle-reel.mp4', meta: '1m 15s • 4.9 MB' },
    { slug: 'cimballa-eucharistic-miracle-reel', title: 'Cimballa, Spain (1370)', sub: 'The Blood-Soaked Corporal of Repentance • Byrd Ave Verum Corpus', poster: '/downloads/cimballa-eucharistic-miracle-poster.jpg?v=1', mp4File: 'cimballa-eucharistic-miracle-reel.mp4', meta: '1m 23s • 5.3 MB' },
    { slug: 'salzano-eucharistic-miracle-reel', title: 'Salzano, Italy (1517)', sub: 'The Adoring Donkeys Along the Viaticum Path • Franck Panis Angelicus', poster: '/downloads/salzano-eucharistic-miracle-poster.jpg?v=2', mp4File: 'salzano-eucharistic-miracle-reel.mp4', meta: '1m 22s • 5.1 MB' },
    { slug: 'brussels-eucharistic-miracle-reel', title: 'Brussels, Belgium (1370)', sub: 'The Bleeding Hosts of St. Gudula • Mozart Ave Verum Corpus', poster: '/downloads/brussels-eucharistic-miracle-poster.jpg?v=1', mp4File: 'brussels-eucharistic-miracle-reel.mp4', meta: '1m 12s • 4.7 MB' },
    { slug: 'valencia-eucharistic-miracle-reel', title: 'Valencia, Spain (1392)', sub: 'The Holy Chalice of the Last Supper • Franck Panis Angelicus', poster: '/downloads/valencia-eucharistic-miracle-poster.jpg?v=1', mp4File: 'valencia-eucharistic-miracle-reel.mp4', meta: '1m 10s • 4.5 MB' },
    { slug: 'caravaca-de-la-cruz-eucharistic-miracle-reel', title: 'Caravaca de la Cruz, Spain (1231)', sub: 'The Luminous Cross & Living Child • Fauré Cantique de Jean Racine', poster: '/downloads/caravaca-de-la-cruz-eucharistic-miracle-poster.jpg?v=1', mp4File: 'caravaca-de-la-cruz-eucharistic-miracle-reel.mp4', meta: '1m 15s • 4.7 MB' },
    { slug: 'kranenburg-eucharistic-miracle-reel', title: 'Kranenburg, Germany (1280)', sub: 'The Miraculous Crucifix Within the Tree • Byrd Ave Verum Corpus', poster: '/downloads/kranenburg-eucharistic-miracle-poster.jpg?v=1', mp4File: 'kranenburg-eucharistic-miracle-reel.mp4', meta: '1m 11s • 4.4 MB' },
    { slug: 'stiphout-eucharistic-miracle-reel', title: 'Stiphout, Netherlands (1342)', sub: 'The Tabernacle Spared Amid the Flames • Gregorian Chant O Salutaris Hostia', poster: '/downloads/stiphout-eucharistic-miracle-poster.jpg?v=1', mp4File: 'stiphout-eucharistic-miracle-reel.mp4', meta: '1m 13s • 5.1 MB' },
    { slug: 'mogoro-eucharistic-miracle-reel', title: 'Mogoro, Italy (1604)', sub: 'The Imprinted Hosts Upon the Altar Stone • Byrd Ave Verum Corpus', poster: '/downloads/mogoro-eucharistic-miracle-poster.jpg?v=1', mp4File: 'mogoro-eucharistic-miracle-reel.mp4', meta: '1m 36s • 6.0 MB' },
    { slug: 'asti-eucharistic-miracle-reel', title: 'Asti, Italy (1535)', sub: 'The Bleeding Host of San Secondo • Mozart Ave Verum Corpus', poster: '/downloads/asti-eucharistic-miracle-poster.jpg?v=1', mp4File: 'asti-eucharistic-miracle-reel.mp4', meta: '1m 36s • 6.5 MB' },
    { slug: 'canosio-eucharistic-miracle-reel', title: 'Canosio, Italy (1630)', sub: 'The Flood Halted by the Blessed Sacrament • Franck Panis Angelicus', poster: '/downloads/canosio-eucharistic-miracle-poster.jpg?v=1', mp4File: 'canosio-eucharistic-miracle-reel.mp4', meta: '1m 43s • 6.7 MB' },
    { slug: 'dronero-eucharistic-miracle-reel', title: 'Dronero, Italy (1631)', sub: 'The Great Fire Extinguished Before the Host • Fauré Cantique de Jean Racine', poster: '/downloads/dronero-eucharistic-miracle-poster.jpg?v=1', mp4File: 'dronero-eucharistic-miracle-reel.mp4', meta: '1m 44s • 6.9 MB' },
    { slug: 'poznan-eucharistic-miracle-reel', title: 'Poznań, Poland (1399)', sub: 'The Three Luminous Hosts Over the Marsh • Byrd Ave Verum Corpus', poster: '/downloads/poznan-eucharistic-miracle-poster.jpg?v=1', mp4File: 'poznan-eucharistic-miracle-reel.mp4', meta: '1m 29s • 5.0 MB' },
    { slug: 'patierno-eucharistic-miracle-reel', title: 'San Pietro a Patierno, Italy (1772)', sub: 'The Stolen Hosts Revealed by Light • Mozart Ave Verum Corpus', poster: '/downloads/patierno-eucharistic-miracle-poster.jpg?v=1', mp4File: 'patierno-eucharistic-miracle-reel.mp4', meta: '1m 34s • 5.2 MB' },
    { slug: 'veroli-eucharistic-miracle-reel', title: 'Veroli, Italy (1570)', sub: 'The Easter Apparition of the Infant Jesus • Franck Panis Angelicus', poster: '/downloads/veroli-eucharistic-miracle-poster.jpg?v=1', mp4File: 'veroli-eucharistic-miracle-reel.mp4', meta: '1m 36s • 5.3 MB' },
    { slug: 'moncada-eucharistic-miracle-reel', title: 'Moncada, Spain (1392)', sub: 'Little Inés & The Divine Child • Fauré Cantique de Jean Racine', poster: '/downloads/moncada-eucharistic-miracle-poster.jpg?v=1', mp4File: 'moncada-eucharistic-miracle-reel.mp4', meta: '1m 38s • 5.6 MB' },
    { slug: 'cava-dei-tirreni-eucharistic-miracle-reel', title: 'Cava dei Tirreni, Italy (1656)', sub: 'The Benediction That Halted the Plague • Byrd Ave Verum Corpus', poster: '/downloads/cava-dei-tirreni-eucharistic-miracle-poster.jpg?v=2', mp4File: 'cava-dei-tirreni-eucharistic-miracle-reel.mp4', meta: '1m 54s • 7.4 MB' },
    { slug: 'middelburg-leuven-eucharistic-miracle-reel', title: 'Middelburg–Leuven, Belgium (1374)', sub: 'The Bleeding Host of Flanders • Mozart Ave Verum Corpus', poster: '/downloads/middelburg-leuven-eucharistic-miracle-poster.jpg?v=2', mp4File: 'middelburg-leuven-eucharistic-miracle-reel.mp4', meta: '1m 51s • 6.8 MB' },
    { slug: 'alboraya-eucharistic-miracle-reel', title: 'Alboraya–Almácera, Spain (1348)', sub: 'The Three Fish & The Sacred Hosts • Franck Panis Angelicus', poster: '/downloads/alboraya-eucharistic-miracle-poster.jpg?v=1', mp4File: 'alboraya-eucharistic-miracle-reel.mp4', meta: '1m 52s • 7.1 MB' },
    { slug: 'morne-rouge-eucharistic-miracle-reel', title: 'Morne-Rouge, Martinique (1902)', sub: 'The Sacred Heart Amid the Eruption • Fauré Cantique de Jean Racine', poster: '/downloads/morne-rouge-eucharistic-miracle-poster.jpg?v=1', mp4File: 'morne-rouge-eucharistic-miracle-reel.mp4', meta: '1m 48s • 7.4 MB' },
    { slug: 'gruaro-valvasone-eucharistic-miracle-reel', title: 'Gruaro & Valvasone, Italy (1294)', sub: 'The Bleeding Host in the Altar Linen • O Salutaris Hostia', poster: '/downloads/gruaro-valvasone-eucharistic-miracle-poster.jpg?v=1', mp4File: 'gruaro-valvasone-eucharistic-miracle-reel.mp4', meta: '1m 40s • 6.3 MB' },
    { slug: 'bettbrunn-eucharistic-miracle-reel', title: 'Bettbrunn, Germany (1125)', sub: 'The Shepherd & The Immovable Host • Mozart Ave Verum Corpus', poster: '/downloads/bettbrunn-eucharistic-miracle-poster.jpg?v=1', mp4File: 'bettbrunn-eucharistic-miracle-reel.mp4', meta: '1m 39s • 6.4 MB' },
    { slug: 'boxmeer-eucharistic-miracle-reel', title: 'Boxmeer, Netherlands (1400)', sub: 'The Boiling Chalice & Solidified Precious Blood • Franck Panis Angelicus', poster: '/downloads/boxmeer-eucharistic-miracle-poster.jpg?v=1', mp4File: 'boxmeer-eucharistic-miracle-reel.mp4', meta: '1m 46s • 6.2 MB' },
    { slug: 'wilsnack-eucharistic-miracle-reel', title: 'Wilsnack, Germany (1383)', sub: 'Three Bleeding Hosts Amid the Ashes • Byrd Ave Verum Corpus', poster: '/downloads/wilsnack-eucharistic-miracle-poster.jpg?v=1', mp4File: 'wilsnack-eucharistic-miracle-reel.mp4', meta: '1m 40s • 6.6 MB' },
    { slug: 'les-ulmes-eucharistic-miracle-reel', title: 'Les Ulmes, France (1668)', sub: 'The Living Apparition of Christ in the Monstrance • Mozart Ave Verum Corpus', poster: '/downloads/les-ulmes-eucharistic-miracle-poster.jpg?v=3', mp4File: 'les-ulmes-eucharistic-miracle-reel.mp4', meta: '1m 47s • 7.0 MB' },
    { slug: 'st-mary-of-egypt-eucharistic-miracle-reel', title: 'St. Mary of Egypt (5th Century)', sub: 'Walking Across the Jordan for Holy Communion • Mozart Ave Verum Corpus', poster: '/downloads/st-mary-of-egypt-eucharistic-miracle-poster.jpg?v=2', mp4File: 'st-mary-of-egypt-eucharistic-miracle-reel.mp4', meta: '1m 40s • 6.4 MB' },
    { slug: 'pressac-eucharistic-miracle-reel', title: 'Pressac, France (1643)', sub: 'The Intact Host Beneath Molten Metal • Franck Panis Angelicus', poster: '/downloads/pressac-eucharistic-miracle-poster.jpg', mp4File: 'pressac-eucharistic-miracle-reel.mp4', meta: '1m 48s • 6.7 MB' },
    { slug: 'alkmaar-eucharistic-miracle-reel', title: 'Alkmaar, Netherlands (1429)', sub: 'The Living Blood on the First-Mass Chasuble • Byrd Ave Verum Corpus', poster: '/downloads/alkmaar-eucharistic-miracle-poster.jpg', mp4File: 'alkmaar-eucharistic-miracle-reel.mp4', meta: '1m 55s • 6.7 MB' },
    { slug: 'saint-andre-reunion-eucharistic-miracle-reel', title: 'Saint-André, Réunion (1902)', sub: 'The Crowned Face of Christ in the Monstrance • Mozart Ave Verum Corpus', poster: '/downloads/saint-andre-reunion-eucharistic-miracle-poster.jpg', mp4File: 'saint-andre-reunion-eucharistic-miracle-reel.mp4', meta: '1m 33s • 6.5 MB' },
    { slug: 'krakow-eucharistic-miracle-reel', title: 'Kraków, Poland (1345)', sub: 'The Stolen Monstrance & Pillars of Light Over the Marsh • Fauré Cantique de Jean Racine', poster: '/downloads/krakow-eucharistic-miracle-poster.jpg', mp4File: 'krakow-eucharistic-miracle-reel.mp4', meta: '1m 33s • 6.2 MB' },
    { slug: 'bagno-di-romagna-eucharistic-miracle-reel', title: 'Bagno di Romagna, Italy (1412)', sub: 'The Overflowing Chalice & Blood-Stained Corporal • Franck Panis Angelicus', poster: '/downloads/bagno-di-romagna-eucharistic-miracle-poster.jpg', mp4File: 'bagno-di-romagna-eucharistic-miracle-reel.mp4', meta: '1m 28s • 5.5 MB' },
    { slug: 'bois-seigneur-isaac-eucharistic-miracle-reel', title: 'Bois-Seigneur-Isaac, Belgium (1405)', sub: 'Four Days of Living Blood Upon the Altar Corporal • Byrd Ave Verum Corpus', poster: '/downloads/bois-seigneur-isaac-eucharistic-miracle-poster.jpg', mp4File: 'bois-seigneur-isaac-eucharistic-miracle-reel.mp4', meta: '1m 32s • 5.8 MB' },
    { slug: 'guadalupe-eucharistic-miracle-reel', title: 'Guadalupe, Spain (1420)', sub: 'The Cloud Over the Altar & The Bleeding Host • Mozart Ave Verum Corpus', poster: '/downloads/guadalupe-eucharistic-miracle-poster.jpg', mp4File: 'guadalupe-eucharistic-miracle-reel.mp4', meta: '1m 31s • 5.5 MB' },
    { slug: 'ettiswil-eucharistic-miracle-reel', title: 'Ettiswil, Switzerland (1447)', sub: 'The Stolen Host Glowing Like a Seven-Petaled Rose • Fauré Cantique de Jean Racine', poster: '/downloads/ettiswil-eucharistic-miracle-poster.jpg', mp4File: 'ettiswil-eucharistic-miracle-reel.mp4', meta: '1m 42s • 6.9 MB' },
    { slug: 'glotowo-eucharistic-miracle-reel', title: 'Glotowo, Poland (1290)', sub: 'The Kneeling Oxen & The Host Unearthed in the Field • Franck Panis Angelicus', poster: '/downloads/glotowo-eucharistic-miracle-poster.jpg', mp4File: 'glotowo-eucharistic-miracle-reel.mp4', meta: '1m 40s • 6.7 MB' },
    { slug: 'eten-eucharistic-miracle-reel', title: 'Eten, Peru (1649)', sub: 'The Divine Child Appearing Within the Monstrance • Byrd Ave Verum Corpus', poster: '/downloads/eten-eucharistic-miracle-poster.jpg', mp4File: 'eten-eucharistic-miracle-reel.mp4', meta: '1m 34s • 6.8 MB' },
    { slug: 'augsburg-eucharistic-miracle-reel', title: 'Augsburg, Germany (1194)', sub: 'Host Sealed in Beeswax Turned Into Living Flesh • Mozart Ave Verum Corpus', poster: '/downloads/augsburg-eucharistic-miracle-poster.jpg', mp4File: 'augsburg-eucharistic-miracle-reel.mp4', meta: '1m 29s • 5.8 MB' },
    { slug: 'bordeaux-eucharistic-miracle-reel', title: 'Bordeaux, France (1822)', sub: 'Living Figure of Christ Blessing From the Monstrance • Fauré Cantique de Jean Racine', poster: '/downloads/bordeaux-eucharistic-miracle-poster.jpg', mp4File: 'bordeaux-eucharistic-miracle-reel.mp4', meta: '1m 37s • 6.0 MB' },
    { slug: 'paris-billettes-eucharistic-miracle-reel', title: 'Paris, France (1290)', sub: 'Miracle of Les Billettes • Franck Panis Angelicus', poster: '/downloads/paris-billettes-eucharistic-miracle-poster.jpg', mp4File: 'paris-billettes-eucharistic-miracle-reel.mp4', meta: '1m 35s • 6.3 MB' },
    { slug: 'herkenrode-eucharistic-miracle-reel', title: 'Herkenrode, Belgium (1317)', sub: 'The Bleeding Host of Flanders • Byrd Ave Verum Corpus', poster: '/downloads/herkenrode-eucharistic-miracle-poster.jpg', mp4File: 'herkenrode-eucharistic-miracle-reel.mp4', meta: '1m 40s • 6.4 MB' },
    { slug: 'ocebreiro-eucharistic-miracle-reel', title: 'O’Cebreiro, Spain (~1300)', sub: 'Camino Winter Blizzard & Living Flesh and Blood • Fauré Cantique de Jean Racine', poster: '/downloads/ocebreiro-eucharistic-miracle-poster.jpg', mp4File: 'ocebreiro-eucharistic-miracle-reel.mp4', meta: '1m 50s • 7.9 MB' },
    { slug: 'fiecht-eucharistic-miracle-reel', title: 'Fiecht, Austria (1310)', sub: 'Boiling Precious Blood at St. Georgenberg Abbey • Mozart Ave Verum Corpus', poster: '/downloads/fiecht-eucharistic-miracle-poster.jpg', mp4File: 'fiecht-eucharistic-miracle-reel.mp4', meta: '1m 43s • 7.1 MB' },
    { slug: 'trani-eucharistic-miracle-reel', title: 'Trani, Italy (~1000)', sub: 'Host Fried in Boiling Oil Turned Into Living Flesh • Mozart Ave Verum Corpus', poster: '/downloads/trani-eucharistic-miracle-poster.jpg?v=2', mp4File: 'trani-eucharistic-miracle-reel.mp4', meta: '2m 21s • 10.4 MB' },
    { slug: 'boxtel-eucharistic-miracle-reel', title: 'Boxtel, Netherlands (1380)', sub: 'Spilled White Wine Turned Into Living Blood • Franck Panis Angelicus', poster: '/downloads/boxtel-eucharistic-miracle-poster.jpg?v=2', mp4File: 'boxtel-eucharistic-miracle-reel.mp4', meta: '2m 16s • 9.9 MB' },
    { slug: 'segovia-eucharistic-miracle-reel', title: 'Segovia, Spain (1410)', sub: 'Earthquake & Host Suspended Above Boiling Cauldron • Byrd Ave Verum Corpus', poster: '/downloads/segovia-eucharistic-miracle-poster.jpg?v=2', mp4File: 'segovia-eucharistic-miracle-reel.mp4', meta: '2m 09s • 9.6 MB' },
    { slug: 'florence-eucharistic-miracle-reel', title: 'Florence, Italy (1230)', sub: 'Living Blood in the Chalice of Sant’Ambrogio • Franck Panis Angelicus', poster: '/downloads/florence-eucharistic-miracle-poster.jpg?v=2', mp4File: 'florence-eucharistic-miracle-reel.mp4', meta: '2m 15s • 9.8 MB' },
    { slug: 'douai-eucharistic-miracle-reel', title: 'Douai, France (1254)', sub: 'Radiant Face of Christ on the Fallen Host • Byrd Ave Verum Corpus', poster: '/downloads/douai-eucharistic-miracle-poster.jpg?v=2', mp4File: 'douai-eucharistic-miracle-reel.mp4', meta: '2m 07s • 9.5 MB' },
    { slug: 'meerssen-eucharistic-miracle-reel', title: 'Meerssen, Netherlands (1222)', sub: 'Bleeding Host & Fireproof Reliquary of 1465 • Fauré Cantique de Jean Racine', poster: '/downloads/meerssen-eucharistic-miracle-poster.jpg?v=2', mp4File: 'meerssen-eucharistic-miracle-reel.mp4', meta: '2m 10s • 9.4 MB' },
    { slug: 'macerata-eucharistic-miracle-reel', title: 'Macerata, Italy (1356)', sub: 'Doubting Priest & Blood-Stained Corporal • Palestrina Sicut Lilium', poster: '/downloads/macerata-eucharistic-miracle-poster.jpg', mp4File: 'macerata-eucharistic-miracle-reel.mp4', meta: '2m 00s • 9.6 MB' },
    { slug: 'offida-eucharistic-miracle-reel', title: 'Offida, Italy (1273)', sub: 'Host Transformed Into Living Flesh Over Embers • Byrd Agnus Dei', poster: '/downloads/offida-eucharistic-miracle-poster.jpg', mp4File: 'offida-eucharistic-miracle-reel.mp4', meta: '2m 16s • 10.8 MB' },
    { slug: 'ludbreg-eucharistic-miracle-reel', title: 'Ludbreg, Croatia (1411)', sub: 'Chalice of Living Blood & Pope Leo X’s Bull • Mozart Ave Verum Corpus', poster: '/downloads/ludbreg-eucharistic-miracle-poster.jpg?v=3', mp4File: 'ludbreg-eucharistic-miracle-reel.mp4', meta: '2m 18s • 9.9 MB' },
    { slug: 'walldurn-eucharistic-miracle-reel', title: 'Walldürn, Germany (1330)', sub: 'Spilled Chalice & Corporal of the Crucified Christ • Victoria O Vos Omnes', poster: '/downloads/walldurn-eucharistic-miracle-poster.jpg', mp4File: 'walldurn-eucharistic-miracle-reel.mp4', meta: '2m 31s • 9.6 MB' },
    { slug: 'alcala-eucharistic-miracle-reel', title: 'Alcalá de Henares, Spain (1597)', sub: '24 Incorrupt Hosts Rescued From Thieves • Allegri Miserere', poster: '/downloads/alcala-eucharistic-miracle-poster.jpg?v=3', mp4File: 'alcala-eucharistic-miracle-reel.mp4', meta: '3m 38s • 17.3 MB' },
    { slug: 'morrovalle-eucharistic-miracle-reel', title: 'Morrovalle, Italy (1560)', sub: 'Unscathed Host Amid Seven Hours of Fire • Byrd In Nomine', poster: '/downloads/morrovalle-eucharistic-miracle-poster.jpg', mp4File: 'morrovalle-eucharistic-miracle-reel.mp4', meta: '2m 31s • 9.6 MB' },
    { slug: 'ferrara-eucharistic-miracle-reel', title: 'Ferrara, Italy (1171)', sub: 'Bleeding Host on the Vault of Santa Maria in Vado • Tallis Videte Miraculum', poster: '/downloads/ferrara-eucharistic-miracle-poster.jpg', mp4File: 'ferrara-eucharistic-miracle-reel.mp4', meta: '2m 34s • 10.5 MB' },
    { slug: 'alatri-eucharistic-miracle-reel', title: 'Alatri, Italy (1228)', sub: 'Host Transformed Into Living Flesh • Parsons Ave Maria', poster: '/downloads/alatri-eucharistic-miracle-poster.jpg', mp4File: 'alatri-eucharistic-miracle-reel.mp4', meta: '2m 35s • 10.2 MB' },
    { slug: 'blanot-eucharistic-miracle-reel', title: 'Blanot, France (1331)', sub: 'Crimson Stain on the Easter Cloth • Animuccia Missa Paschali', poster: '/downloads/blanot-eucharistic-miracle-poster.jpg', mp4File: 'blanot-eucharistic-miracle-reel.mp4', meta: '2m 36s • 10.3 MB' },
    { slug: 'seefeld-eucharistic-miracle-reel', title: 'Seefeld, Austria (1384)', sub: 'The Proud Knight & Melting Stone Floor • Bach Jesu, Joy', poster: '/downloads/seefeld-eucharistic-miracle-poster.jpg', mp4File: 'seefeld-eucharistic-miracle-reel.mp4', meta: '2m 48s • 12.2 MB' },
    { slug: 'betania-eucharistic-miracle-reel', title: 'Betania, Venezuela (1991)', sub: 'The Bleeding Host of the Immaculate Conception • Telemann Missa', poster: '/downloads/betania-eucharistic-miracle-poster.jpg', mp4File: 'betania-eucharistic-miracle-reel.mp4', meta: '2m 56s • 12.8 MB' },
    { slug: 'legnica-eucharistic-miracle-reel', title: 'Legnica, Poland (2013)', sub: 'Christmas Day Heart Tissue • Lassus Lamentatio Secunda', poster: '/downloads/legnica-eucharistic-miracle-poster.jpg', mp4File: 'legnica-eucharistic-miracle-reel.mp4', meta: '2m 50s • 12.3 MB' },
    { slug: 'daroca-eucharistic-miracle-reel', title: 'Daroca, Spain (1239)', sub: 'Six Bleeding Hosts in a Battlefield Corporal • Lassus Lamentatio', poster: '/downloads/daroca-eucharistic-miracle-poster.jpg', mp4File: 'daroca-eucharistic-miracle-reel.mp4', meta: '3m 09s • 13.7 MB' },
    { slug: 'tumaco-eucharistic-miracle-reel', title: 'Tumaco, Colombia (1906)', sub: 'The Host That Halted a Tsunami • Mozart Ave Verum Corpus', poster: '/downloads/tumaco-eucharistic-miracle-poster.jpg', mp4File: 'tumaco-eucharistic-miracle-reel.mp4', meta: '2m 56s • 12.8 MB' },
    { slug: 'chirattakonam-eucharistic-miracle-reel', title: 'Chirattakonam, India (2001)', sub: 'Face of the Crowned Christ on the Host • Lassus Ecce Vidimus', poster: '/downloads/chirattakonam-eucharistic-miracle-poster.jpg', mp4File: 'chirattakonam-eucharistic-miracle-reel.mp4', meta: '3m 03s • 13.3 MB' },
    { slug: 'cascia-eucharistic-miracle-reel', title: 'Cascia, Italy (1330)', sub: 'The Bleeding Host in the Breviary • Victoria Seniores Populi', poster: '/downloads/cascia-eucharistic-miracle-poster.jpg', mp4File: 'cascia-eucharistic-miracle-reel.mp4', meta: '2m 55s • 13.6 MB' },
    { slug: 'faverney-eucharistic-miracle-reel', title: 'Faverney, France (1608)', sub: '33 Hours Suspended Above the Flames • Salve Regina', poster: '/downloads/faverney-eucharistic-miracle-poster.jpg', mp4File: 'faverney-eucharistic-miracle-reel.mp4', meta: '3m 10s • 14.7 MB' },
    { slug: 'tixtla-eucharistic-miracle-reel', title: 'Tixtla, Mexico (2006)', sub: 'Blood Welling From Within the Host • Lassus Tristis Est', poster: '/downloads/tixtla-eucharistic-miracle-poster.jpg', mp4File: 'tixtla-eucharistic-miracle-reel.mp4', meta: '3m 01s • 14.0 MB' },
    { slug: 'amsterdam-eucharistic-miracle-reel', title: 'Amsterdam, Netherlands (1345)', sub: 'The Fireproof Host & Stille Omgang • Fauré Cantique de Jean Racine', poster: '/downloads/amsterdam-eucharistic-miracle-poster.jpg', mp4File: 'amsterdam-eucharistic-miracle-reel.mp4', meta: '2m 55s • 16.4 MB' },
    { slug: 'turin-eucharistic-miracle-reel', title: 'Turin, Italy (1453)', sub: 'The Rising Host & Basilica of Corpus Domini • Allegri Miserere', poster: '/downloads/turin-eucharistic-miracle-poster.jpg', mp4File: 'turin-eucharistic-miracle-reel.mp4', meta: '2m 53s • 16.3 MB' },
    { slug: 'sokolka-eucharistic-miracle-reel', title: 'Sokółka, Poland (2008)', sub: 'Living Heart Fibers Fused With the Host • Rachmaninov', poster: '/downloads/sokolka-eucharistic-miracle-poster.jpg', mp4File: 'sokolka-eucharistic-miracle-reel.mp4', meta: '2m 55s • 16.2 MB' },
    { slug: 'buenos-aires-eucharistic-miracle-reel', title: 'Buenos Aires, Argentina (1996)', sub: 'Living Human Heart Tissue • Mozart Ave Verum Corpus', poster: '/downloads/buenos-aires-eucharistic-miracle-poster.jpg', mp4File: 'buenos-aires-eucharistic-miracle-reel.mp4', meta: '2m 33s • 12.4 MB' },
    { slug: 'siena-incorrupt-hosts-reel', title: 'Siena, Italy (1730–Present)', sub: '223 Perpetual Incorrupt Hosts • Palestrina O Sacrum Convivium', poster: '/downloads/siena-incorrupt-hosts-poster.jpg', mp4File: 'siena-incorrupt-hosts-reel.mp4', meta: '2m 43s • 11.8 MB' },
    { slug: 'rimini-eucharistic-miracle-reel', title: 'Rimini, Italy (1227)', sub: 'St. Anthony of Padua & The Kneeling Mule • Bach Jesu, Joy', poster: '/downloads/rimini-eucharistic-miracle-poster.jpg', mp4File: 'rimini-eucharistic-miracle-reel.mp4', meta: '2m 34s • 13.5 MB' },
    { slug: 'st-stanislaus-kostka-miraculous-communion-reel', title: 'Vienna, Austria (1565)', sub: 'Miraculous Communion of St. Stanislaus Kostka • Mozart', poster: '/downloads/st-stanislaus-kostka-miraculous-communion-poster.jpg', mp4File: 'st-stanislaus-kostka-miraculous-communion-reel.mp4', meta: '3m 19s' },
    { slug: 'bolsena-orvieto-eucharistic-miracle-reel', title: 'Bolsena & Orvieto, Italy (1263)', sub: 'Origin of Corpus Christi • Mozart Ave Verum Corpus', poster: '/downloads/bolsena-orvieto-eucharistic-miracle-poster.jpg', mp4File: 'bolsena-orvieto-eucharistic-miracle-reel.mp4', meta: '3m 19s' },
    { slug: 'regensburg-eucharistic-miracle-reel', title: 'Regensburg, Germany (1255)', sub: 'Christ Reaching from the Cross • Mozart Ave Verum Corpus', poster: '/downloads/regensburg-eucharistic-miracle-poster.jpg', mp4File: 'regensburg-eucharistic-miracle-reel.mp4', meta: '3m 18s' },
    { slug: 'rome-eucharistic-miracle-reel', title: 'Rome, Italy (595 AD)', sub: 'Pope St. Gregory the Great • Mozart Ave Verum Corpus', poster: '/downloads/rome-eucharistic-miracle-poster.jpg', mp4File: 'rome-eucharistic-miracle-reel.mp4', meta: '3m 19s' },
    { slug: 'assisi-eucharistic-miracle-reel', title: 'Assisi, Italy (1240)', sub: 'St. Clare Repelling the Invaders', poster: '/downloads/assisi-eucharistic-miracle-poster.jpg', mp4File: 'assisi-eucharistic-miracle-reel.mp4', meta: 'HD 9:16' },
    { slug: 'avignon-parting-of-the-waters-reel', title: 'Avignon, France (1433)', sub: 'Parting of the Floodwaters', poster: '/downloads/avignon-parting-of-the-waters-poster.jpg', mp4File: 'avignon-parting-of-the-waters-reel.mp4', meta: 'HD 9:16' },
    { slug: 'ivorra-precious-blood-reel', title: 'Ivorra, Spain (1010)', sub: 'Miracle of the Precious Blood', poster: '/downloads/ivorra-precious-blood-poster.jpg', mp4File: 'ivorra-precious-blood-reel.mp4', meta: 'HD 9:16' },
    { slug: 'santarem-eucharistic-miracle-reel', title: 'Santarém, Portugal (1247)', sub: 'The Bleeding Host of Santarém', poster: '/downloads/santarem-eucharistic-miracle-poster.jpg', mp4File: 'santarem-eucharistic-miracle-reel.mp4', meta: 'HD 9:16' },
  ];
  const items = allItems.filter((it) =>
    fs.existsSync(path.resolve(__dirname, 'public', 'downloads', it.mp4File)) ||
    fs.existsSync(path.resolve(__dirname, 'dist', 'downloads', it.mp4File))
  );
  const cardsHtml = items.map((it) => `
    <article class="card">
      <a href="/${it.slug}" class="poster-wrap">
        <img src="${it.poster}" alt="${it.title}" loading="lazy" />
      </a>
      <div class="meta">
        <h2>${it.title}</h2>
        <p>${it.sub}</p>
        <div class="actions">
          <a class="btn primary" href="/${it.slug}">Preview &amp; Caption</a>
          <a class="btn" href="/downloads/${it.mp4File}?download=1&amp;v=2" download="${it.mp4File}">Download MP4 (${it.meta})</a>
        </div>
      </div>
    </article>`).join('');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Eucharistic Miracles of the World — Documentary Reels | Soul Sanctum</title>
<style>
  body{margin:0;background:#0b0a08;color:#f3ede0;font-family:Georgia,serif;padding:40px 20px 64px;}
  .wrap{max-width:1120px;margin:0 auto;}
  header{text-align:center;margin-bottom:36px;border-bottom:1px solid #4e3f23;padding-bottom:24px;}
  .eyebrow{letter-spacing:3px;text-transform:uppercase;font-size:12px;color:#d4b270;margin-bottom:10px;}
  h1{margin:0 0 10px;font-size:clamp(26px,4vw,40px);color:#fff;font-weight:700;}
  .lead{max-width:720px;margin:0 auto;color:#cfc4ae;line-height:1.6;font-size:16px;}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:24px;}
  .card{background:#12100c;border:1px solid #4e3f23;border-radius:10px;overflow:hidden;display:flex;flex-direction:column;}
  .poster-wrap{display:block;aspect-ratio:9/16;background:#090806;overflow:hidden;}
  .poster-wrap img{width:100%;height:100%;object-fit:cover;display:block;}
  .meta{padding:16px 18px 20px;display:flex;flex-direction:column;gap:8px;flex:1;}
  .meta h2{margin:0;font-size:19px;color:#fff;}
  .meta p{margin:0;font-size:14px;color:#d4b270;line-height:1.4;}
  .actions{margin-top:auto;padding-top:12px;display:flex;flex-direction:column;gap:8px;}
  .btn{text-decoration:none;text-align:center;padding:10px 12px;border-radius:6px;font-size:13px;font-family:system-ui,sans-serif;border:1px solid #7c6538;color:#f3ede0;}
  .btn.primary{background:#b49352;color:#0b0a08;font-weight:600;border-color:#b49352;}
</style></head><body><div class="wrap">
<header>
  <div class="eyebrow">Soul Sanctum Documentary Series • 1080×1920 Vertical HD</div>
  <h1>The Eucharistic Miracles of the World</h1>
  <p class="lead">Individual documentary reels inspired by Saint Carlo Acutis’s international exhibition—featuring museum masterpieces, moderate contemplative narration, sacred classical music, and a closing Eucharistic prayer.</p>
  <div style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
    <a class="btn" href="/saint-of-the-day-reels">Saint of the Day (Jan 1–Dec 31)</a>
    <a class="btn" href="/this-day-in-catholic-history-reels">This Day in Catholic History (366 Days)</a>
    <a class="btn" href="/saint-quotes-reels">Wisdom of the Saints</a>
  </div>
</header>
<section class="grid">${cardsHtml}</section>
</div></body></html>`);
});

app.get('/wordmark-lab', (_req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Soul Sanctum — Wordmark Effects Studio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400&family=Lora:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #F9F8F5;
      --ink: #1A173B;
      --muted: #5A556E;
      --gold: #9A7026;
      --indigo: #1E1B4B;
      --border: #E7E3DA;
      --surface: #FFFFFF;
      --surface-ink: #1E1B4B;
      --surface-gold: #8A6522;
      --surface-border: #ECE9E2;
    }
    body.dark-stage {
      --surface: #0F0D1D;
      --surface-ink: #F5F2EB;
      --surface-gold: #D4AF37;
      --surface-border: rgba(212, 175, 55, 0.22);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: 'Lora', Georgia, serif;
      -webkit-font-smoothing: antialiased;
    }
    .topbar {
      position: sticky;
      top: 0;
      z-index: 40;
      background: rgba(249, 248, 245, 0.94);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border);
    }
    .topbar-inner {
      max-width: 1220px;
      margin: 0 auto;
      padding: 14px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .brand-label {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 13px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      font-weight: 700;
      color: var(--gold);
    }
    .controls {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .seg {
      display: inline-flex;
      border: 1px solid var(--border);
      background: #FFFFFF;
      padding: 2px;
    }
    .seg button {
      border: 0;
      background: transparent;
      color: var(--muted);
      font-family: 'Lora', Georgia, serif;
      font-size: 13px;
      padding: 7px 14px;
      cursor: pointer;
      transition: background 180ms ease, color 180ms ease;
    }
    .seg button.active {
      background: var(--indigo);
      color: #FFFFFF;
    }
    .btn {
      font-family: 'Lora', Georgia, serif;
      font-size: 13px;
      padding: 8px 15px;
      border: 1px solid var(--border);
      background: #FFFFFF;
      color: var(--ink);
      cursor: pointer;
      text-decoration: none;
      transition: background 180ms ease, border-color 180ms ease, color 180ms ease;
    }
    .btn:hover { border-color: var(--indigo); }
    .btn.primary {
      background: var(--indigo);
      border-color: var(--indigo);
      color: #FFFFFF;
    }
    .btn.primary:hover { background: #2D286B; }

    .container {
      max-width: 1220px;
      margin: 0 auto;
      padding: 40px 24px 72px;
    }
    .intro {
      max-width: 740px;
      margin-bottom: 32px;
    }
    .kicker {
      font-size: 12px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--gold);
      font-weight: 600;
      margin-bottom: 10px;
    }
    .intro h1 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: clamp(32px, 4.2vw, 46px);
      line-height: 1.08;
      margin: 0 0 12px;
      font-weight: 600;
      color: var(--indigo);
    }
    .intro p {
      margin: 0;
      font-size: 15.5px;
      line-height: 1.65;
      color: var(--muted);
    }

    /* Live Masthead Stage */
    .stage-wrap {
      background: var(--surface);
      border: 1px solid var(--surface-border);
      padding: 28px 32px 22px;
      margin-bottom: 44px;
      transition: background 240ms ease, border-color 240ms ease;
      box-shadow: 0 12px 32px rgba(26, 23, 59, 0.05);
    }
    .stage-header {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: end;
      gap: 20px;
      padding-bottom: 18px;
    }
    @media (max-width: 820px) {
      .stage-header {
        grid-template-columns: 1fr;
        justify-items: center;
        text-align: center;
      }
      .stage-left, .stage-right { display: none; }
    }
    .stage-left {
      font-size: 13px;
      color: var(--surface-ink);
      opacity: 0.88;
    }
    .stage-right {
      text-align: right;
      font-size: 13px;
      color: var(--surface-ink);
      opacity: 0.88;
    }
    .stage-center {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }
    .stage-motto {
      font-size: 14.7px;
      color: var(--surface-ink);
      letter-spacing: -0.02em;
      word-spacing: -0.04em;
    }
    .stage-motto span {
      color: var(--surface-gold);
      font-weight: 600;
      letter-spacing: normal;
      word-spacing: normal;
      font-variant-numeric: oldstyle-nums;
      margin-left: 6px;
    }
    .stage-rule {
      height: 1px;
      background: var(--surface-border);
      margin-bottom: 14px;
    }
    .stage-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      font-size: 13.5px;
      color: var(--surface-ink);
      opacity: 0.9;
    }
    .stage-meta strong { color: var(--surface-gold); }
    .stage-status {
      font-size: 12.5px;
      color: var(--surface-gold);
      letter-spacing: 0.04em;
    }

    /* Specimen Grid */
    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 24px;
    }
    @media (max-width: 860px) {
      .grid { grid-template-columns: 1fr; }
    }
    .card {
      background: #FFFFFF;
      border: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      cursor: pointer;
      transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease;
    }
    .card:hover {
      border-color: #B9974B;
      box-shadow: 0 10px 26px rgba(26, 23, 59, 0.06);
      transform: translateY(-1px);
    }
    .card.selected {
      border-color: var(--indigo);
      box-shadow: 0 0 0 1px var(--indigo), 0 14px 32px rgba(26, 23, 59, 0.09);
    }
    .specimen-canvas {
      background: var(--surface);
      padding: 46px 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 142px;
      border-bottom: 1px solid var(--surface-border);
      position: relative;
      transition: background 240ms ease;
    }
    .card-body {
      padding: 20px 24px 22px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
    }
    .card-meta-line {
      font-size: 11.5px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--gold);
      font-weight: 600;
    }
    .card-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 24px;
      line-height: 1.15;
      margin: 0;
      font-weight: 600;
      color: var(--indigo);
    }
    .card-desc {
      margin: 0;
      font-size: 14px;
      line-height: 1.6;
      color: var(--muted);
    }
    .card-actions {
      margin-top: auto;
      padding-top: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      border-top: 1px solid #F2EFE9;
    }
    .select-link {
      font-size: 13px;
      font-weight: 600;
      color: var(--indigo);
      background: none;
      border: 0;
      padding: 0;
      cursor: pointer;
      font-family: 'Lora', Georgia, serif;
    }
    .select-link:hover { text-decoration: underline; }

    /* Wordmark Effect Engine */
    .wm-stack {
      position: relative;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      isolation: isolate;
    }
    .wm-core {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .wm-aura {
      position: absolute;
      inset: -14px -26px;
      filter: blur(14px);
      pointer-events: none;
      z-index: 0;
    }
    .wm-fx-wrap {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      overflow: visible;
    }
    .wm-clip {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      overflow: visible;
    }
    .wm-clip.has-shimmer {
      overflow: hidden;
    }
    .wm-img {
      height: 37px;
      width: auto;
      max-width: 100%;
      object-fit: contain;
      display: block;
      user-select: none;
    }
    @media (max-width: 640px) {
      .wm-img { height: 26px; }
    }
    .wm-shimmer {
      position: absolute;
      inset: 0;
      width: 36%;
      background: linear-gradient(90deg, transparent, rgba(254, 240, 180, 0.72), transparent);
      mix-blend-mode: screen;
      pointer-events: none;
      animation: wmShimmer 6.5s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }
    @keyframes wmShimmer {
      0%, 68% { transform: translateX(-150%) skewX(-22deg); opacity: 0; }
      76% { opacity: 0.9; }
      94% { transform: translateX(320%) skewX(-22deg); opacity: 0.75; }
      100% { transform: translateX(340%) skewX(-22deg); opacity: 0; }
    }
    @media (prefers-reduced-motion: reduce) {
      .wm-shimmer { animation: none; opacity: 0; }
    }
    .wm-reflection {
      height: 37px;
      width: auto;
      max-width: 100%;
      object-fit: contain;
      transform: scaleY(-1);
      opacity: 0.22;
      margin-top: -5px;
      filter: blur(0.45px);
      -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.08) 54%, transparent 100%);
      mask-image: linear-gradient(to bottom, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.08) 54%, transparent 100%);
      pointer-events: none;
      user-select: none;
    }
    @media (max-width: 640px) {
      .wm-reflection { height: 26px; }
    }
    .wm-rule-top {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 7px;
      color: var(--surface-gold);
    }
    .wm-rule-top span.line { flex: 1; height: 1px; background: currentColor; opacity: 0.45; }
    .wm-rule-top span.diamond { width: 6px; height: 6px; transform: rotate(45deg); background: currentColor; opacity: 0.78; }
    .wm-rule-bottom {
      width: 100%;
      height: 1px;
      margin-top: 7px;
      background: var(--surface-gold);
      opacity: 0.45;
    }
    .wm-pedestal {
      width: 92%;
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin-top: 7px;
    }
    .wm-pedestal .bar-primary {
      display: block;
      width: 100%;
      height: 1.5px;
      background: var(--surface-ink);
      opacity: 0.65;
    }
    .wm-pedestal .bar-gold {
      display: block;
      width: 100%;
      height: 1px;
      background: var(--surface-gold);
      opacity: 0.78;
    }
    .wm-mask-letters {
      -webkit-mask-image: linear-gradient(to right, #000 0%, #000 72.33%, transparent 72.33%, transparent 80.56%, #000 80.56%, #000 100%);
      mask-image: linear-gradient(to right, #000 0%, #000 72.33%, transparent 72.33%, transparent 80.56%, #000 80.56%, #000 100%);
    }
    .wm-clip-cross {
      clip-path: inset(0 19.44% 0 72.33%);
    }
    .wm-cross-overlay {
      position: absolute;
      inset: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      overflow: visible;
    }
  </style>
</head>
<body>
  ${renderWordmarkReliefSvgDefsHtml()}
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand-label">Soul Sanctum · Wordmark Effects Studio</div>
      <div class="controls">
        <div class="seg" role="group" aria-label="Study batch">
          <button type="button" id="btnBatch2" class="active">Batch 2 (13–24)</button>
          <button type="button" id="btnBatch1">Batch 1 (01–12 &amp; 5+7)</button>
        </div>
        <div class="seg" role="group" aria-label="Surface backdrop">
          <button type="button" id="btnLight" class="active">Light Broadsheet</button>
          <button type="button" id="btnDark">Dark Sanctuary</button>
        </div>
        <a href="/masthead-relief-styles" class="btn">10 Relief Styles (R01–R10)</a>
        <button type="button" id="btnReset" class="btn">Reset to Active (5+7)</button>
        <button type="button" id="btnApplyLive" class="btn primary">Preview Selected on Live Homepage →</button>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="intro">
      <div class="kicker" id="batchKicker">Batch 2 · 12 Static Typography Studies (No Animations)</div>
      <h1 id="batchHeading">Soul Sanctum Wordmark Effects — Batch 2</h1>
      <p id="batchDesc">Twelve new, strictly static studies designed around your newly cleaned solid-gold Cross and royal-indigo broadsheet aesthetic—zero motion or animations. Your current active choice (<strong>Carved Velvet Indigo, 5+7</strong>) stays live until you tell me which study or combination to lock in.</p>
    </section>

    <section class="stage-wrap" aria-label="Live masthead preview">
      <div class="stage-header">
        <div class="stage-left">Late Advent Weekday</div>
        <div class="stage-center">
          <div id="liveWordmarkMount"></div>
          <div class="stage-motto">Pray without ceasing. <span>1 Thessalonians 5:17</span></div>
        </div>
        <div class="stage-right">Friday, December 18, 2026</div>
      </div>
      <div class="stage-rule"></div>
      <div class="stage-meta">
        <div>Selected: <strong id="stageTitle">13. Deep Royal Relief</strong> · <span id="stageCat">Refined 5+7 · Tighter Carved Depth</span></div>
        <div class="stage-status" id="stageStatus">Click “Preview Selected on Live Homepage” to test on /</div>
      </div>
    </section>

    <section class="grid" id="effectsGrid" aria-label="Wordmark effect options"></section>
  </main>

  <script>
    const STORAGE_KEY = 'sanctum_wordmark_effect_v4';
    const DEFAULT_ID = 'deep-royal-relief';
    const EFFECTS = [
      // Batch 2 (13–24 · Strictly Static, Zero Animations)
      {
        batch: 2, id: 'deep-royal-relief', index: '13', name: 'Deep Royal Relief', category: 'Carved Depth + Vatican Entablature Cross · Active',
        description: 'Sharp upper chisel highlight and deep carved relief on the lettering, paired with the recessed metallic bronze-gold Cross “T” of Vatican Entablature (no indigo blur).',
        lightFilter: 'drop-shadow(0 -1px 0 rgba(255,255,255,0.98)) drop-shadow(0 1.5px 0.8px rgba(36,20,11,0.44)) drop-shadow(0 3px 5px rgba(36,20,11,0.18))',
        darkFilter: 'drop-shadow(0 -1px 0 rgba(255,246,222,0.42)) drop-shadow(0 2.5px 1.5px rgba(0,0,0,0.98)) drop-shadow(0 4px 10px rgba(0,0,0,0.72))',
        hasVaticanEntablatureCross: true
      },
      {
        batch: 2, id: 'gold-indigo-split-aura', index: '14', name: 'Antique Gold & Indigo Split Aura', category: 'Dual-Zone Halo · Cross & Lettering',
        description: 'Pairs a soft velvet-indigo bloom behind the indigo letters with a warm antique-gold sunburst halo centered behind the solid golden Cross “T”.',
        lightFilter: 'drop-shadow(0 -1px 0 rgba(255,255,255,0.92)) drop-shadow(0 2px 1.5px rgba(26,23,59,0.28)) drop-shadow(0 0 9px rgba(95,82,126,0.20))',
        darkFilter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.96)) drop-shadow(0 0 12px rgba(245,193,78,0.34))',
        lightAura: 'radial-gradient(circle at 77.5% 48%, rgba(212,160,44,0.34) 0%, rgba(226,184,78,0.12) 26%, transparent 52%), radial-gradient(ellipse 64% 60% at 38% 52%, rgba(67,50,130,0.14) 0%, rgba(95,82,126,0.05) 54%, transparent 78%)',
        darkAura: 'radial-gradient(circle at 77.5% 48%, rgba(251,210,96,0.52) 0%, rgba(217,151,38,0.20) 28%, transparent 56%), radial-gradient(ellipse 64% 60% at 38% 52%, rgba(139,92,246,0.28) 0%, rgba(76,29,149,0.14) 55%, transparent 78%)'
      },
      {
        batch: 2, id: 'roman-travertine-intaglio', index: '15', name: 'Roman Travertine Intaglio', category: 'Recessed Engraving · Inverted Relief',
        description: 'An inverted letterpress cut—subtle dark shadow along the upper ridge and bright alabaster highlight underneath—so the letters read as carved into stone.',
        lightFilter: 'drop-shadow(0 -1.5px 0.8px rgba(26,23,59,0.34)) drop-shadow(0 1.5px 0 rgba(255,255,255,0.98)) drop-shadow(0 2px 3px rgba(212,196,164,0.26))',
        darkFilter: 'drop-shadow(0 -1.5px 1px rgba(0,0,0,0.96)) drop-shadow(0 1.2px 0 rgba(255,235,184,0.36)) drop-shadow(0 4px 10px rgba(0,0,0,0.72))'
      },
      {
        batch: 2, id: 'cathedral-clerestory-shadow', index: '16', name: 'Cathedral Clerestory Long Shadow', category: 'Angled Cast · Morning Light',
        description: 'A serene 45° architectural cast shadow inspired by morning sunlight slanting across a Roman basilica nave.',
        lightFilter: 'drop-shadow(1.5px 1.5px 0 rgba(26,23,59,0.20)) drop-shadow(3.5px 3.5px 1px rgba(26,23,59,0.13)) drop-shadow(7px 7px 9px rgba(26,23,59,0.12))',
        darkFilter: 'drop-shadow(2px 2px 0 rgba(0,0,0,0.88)) drop-shadow(5px 5px 2px rgba(0,0,0,0.65)) drop-shadow(9px 9px 14px rgba(0,0,0,0.75))'
      },
      {
        batch: 2, id: 'burnished-gold-bevel', index: '17', name: 'Burnished Gold Leaf Bevel', category: 'Chiseled Metallic · Rich Contrast',
        description: 'Crisp upper specular highlight, warm bronze base shadow, and slightly richer saturation so the solid golden Cross gleams like forged 24k gold leaf.',
        lightFilter: 'contrast(1.09) saturate(1.20) drop-shadow(0 -1px 0 rgba(255,252,240,0.96)) drop-shadow(0 1.5px 0.8px rgba(122,86,22,0.42)) drop-shadow(0 4px 8px rgba(26,23,59,0.16))',
        darkFilter: 'contrast(1.10) saturate(1.22) brightness(1.04) drop-shadow(0 -1px 0 rgba(255,244,206,0.44)) drop-shadow(0 2.5px 2px rgba(0,0,0,0.96)) drop-shadow(0 0 10px rgba(238,186,68,0.34))'
      },
      {
        batch: 2, id: 'cloister-parchment-offset', index: '18', name: 'Cloister Parchment Double-Offset', category: 'Fine-Press Print · Two-Tone Relief',
        description: 'Layers a crisp offset antique-gold registration edge directly behind a soft indigo drop shadow, recalling illuminated monastery presswork.',
        lightFilter: 'drop-shadow(1.2px 1.2px 0 rgba(202,158,64,0.56)) drop-shadow(2.8px 3.5px 5px rgba(34,28,78,0.20))',
        darkFilter: 'drop-shadow(1.2px 1.2px 0 rgba(164,118,30,0.82)) drop-shadow(3.5px 4.5px 10px rgba(0,0,0,0.90))'
      },
      {
        batch: 2, id: 'twilight-vespers-horizon', index: '19', name: 'Twilight Vespers Horizon Glow', category: 'Baseline Mist · Lower Ambient Lift',
        description: 'Rests a gentle royal-indigo and warm-amber mist strictly along the lower baseline of the lettering, keeping the upper masthead completely open.',
        lightFilter: 'drop-shadow(0 2px 2px rgba(26,23,59,0.24)) drop-shadow(0 6px 12px rgba(76,58,138,0.22))',
        darkFilter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.95)) drop-shadow(0 6px 16px rgba(139,92,246,0.36))',
        lightAura: 'radial-gradient(ellipse 74% 44% at 50% 82%, rgba(76,58,138,0.16) 0%, rgba(196,151,58,0.09) 46%, transparent 78%)',
        darkAura: 'radial-gradient(ellipse 76% 48% at 50% 82%, rgba(139,92,246,0.34) 0%, rgba(245,180,66,0.20) 48%, transparent 80%)'
      },
      {
        batch: 2, id: 'gilded-vignette-medallion', index: '20', name: 'Gilded Vignette Bookplate', category: 'Archival Wash · Soft Framing',
        description: 'A whisper-soft warm parchment-gold radial wash tucked behind the mark with a clean marble contact shadow, like an engraved classical ex-libris.',
        lightFilter: 'drop-shadow(0 1.5px 1.5px rgba(26,23,59,0.24)) drop-shadow(0 0 6px rgba(188,144,54,0.18))',
        darkFilter: 'drop-shadow(0 2px 5px rgba(0,0,0,0.95)) drop-shadow(0 0 12px rgba(212,175,55,0.32))',
        lightAura: 'radial-gradient(ellipse 78% 74% at 50% 50%, rgba(214,174,92,0.16) 0%, rgba(214,174,92,0.06) 54%, transparent 78%)',
        darkAura: 'radial-gradient(ellipse 78% 74% at 50% 50%, rgba(212,175,55,0.28) 0%, rgba(161,116,32,0.12) 56%, transparent 80%)'
      },
      {
        batch: 2, id: 'florentine-bronze-slate', index: '21', name: 'Florentine Bronze & Slate', category: 'Old-Master Patina · Velvety Depth',
        description: 'Warms the tone ever so slightly toward archival Florentine patina and adds a smooth, velvety slate drop shadow.',
        lightFilter: 'sepia(0.14) contrast(1.06) drop-shadow(0 1.5px 1.5px rgba(42,36,56,0.28)) drop-shadow(0 5px 11px rgba(42,36,56,0.18))',
        darkFilter: 'sepia(0.12) contrast(1.06) drop-shadow(0 2.5px 3px rgba(0,0,0,0.96)) drop-shadow(0 8px 18px rgba(0,0,0,0.80))'
      },
      {
        batch: 2, id: 'basilica-colonnade-pedestal', index: '22', name: 'Basilica Colonnade Pedestal', category: 'Editorial Double-Rule · Architectural',
        description: 'Grounds the wordmark on a crisp double broadsheet rule (deep indigo over antique gold) with elevated gallery shadow and zero top clutter.',
        lightFilter: 'drop-shadow(0 -1px 0 rgba(255,255,255,0.94)) drop-shadow(0 2px 2px rgba(26,23,59,0.24)) drop-shadow(0 5px 10px rgba(26,23,59,0.12))',
        darkFilter: 'drop-shadow(0 -1px 0 rgba(255,244,214,0.34)) drop-shadow(0 3px 4px rgba(0,0,0,0.96)) drop-shadow(0 7px 14px rgba(0,0,0,0.78))',
        hasPedestalRule: true
      },
      {
        batch: 2, id: 'luminous-alabaster-crown', index: '23', name: 'Luminous Alabaster Crown', category: 'Upper Radiance · Grounded Base',
        description: 'A subtle warm-gold crown of light rising softly above the upper edge of the Cross and lettering, anchored by a crisp dark-indigo shadow underneath.',
        lightFilter: 'drop-shadow(0 -2px 6px rgba(224,178,72,0.30)) drop-shadow(0 2px 2px rgba(26,23,59,0.26))',
        darkFilter: 'drop-shadow(0 -2px 10px rgba(253,224,112,0.44)) drop-shadow(0 3px 5px rgba(0,0,0,0.96))',
        lightAura: 'radial-gradient(ellipse 70% 48% at 50% 18%, rgba(224,178,72,0.24) 0%, rgba(224,178,72,0.07) 52%, transparent 78%)',
        darkAura: 'radial-gradient(ellipse 72% 52% at 50% 18%, rgba(253,224,112,0.38) 0%, rgba(217,151,38,0.15) 54%, transparent 80%)'
      },
      {
        batch: 2, id: 'vatican-archival-ink', index: '24', name: 'High-Contrast Vatican Ink', category: 'Crisp Print Precision · Ultra-Clean',
        description: 'Sharpens contrast and richness with a razor-tight micro-shadow and subtle bevel so every serif reads with authoritative print clarity.',
        lightFilter: 'contrast(1.14) saturate(1.12) drop-shadow(0 -0.8px 0 rgba(255,255,255,0.92)) drop-shadow(0 1.5px 1px rgba(18,15,44,0.38)) drop-shadow(0 3px 4px rgba(18,15,44,0.12))',
        darkFilter: 'contrast(1.14) saturate(1.14) brightness(1.05) drop-shadow(0 2px 3px rgba(0,0,0,0.98)) drop-shadow(0 4px 10px rgba(0,0,0,0.82))'
      },

      // Batch 1 (Active 5+7 & 01–12 for reference)
      {
        batch: 1, id: 'carved-velvet-indigo', index: '5+7', name: 'Carved Velvet Indigo (No. 5 + No. 7)', category: 'Sculpted Letterpress + Royal Indigo Glow · Active',
        description: 'Combines the crisp upper highlight and engraved relief of Carved Marble Letterpress (No. 5) with the ethereal royal-indigo bloom of Velvet Indigo Outer Glow (No. 7).',
        lightFilter: 'drop-shadow(0 -1px 0 rgba(255,255,255,0.95)) drop-shadow(0 2px 1px rgba(26,23,59,0.34)) drop-shadow(0 0 8px rgba(59,47,118,0.26)) drop-shadow(0 0 18px rgba(95,82,126,0.16))',
        darkFilter: 'drop-shadow(0 -1px 0 rgba(255,244,214,0.38)) drop-shadow(0 3px 2px rgba(0,0,0,0.98)) drop-shadow(0 0 10px rgba(167,139,250,0.42)) drop-shadow(0 0 22px rgba(124,58,237,0.26))',
        lightAura: 'radial-gradient(ellipse 68% 64% at 50% 50%, rgba(76,58,138,0.14) 0%, rgba(95,82,126,0.06) 54%, transparent 78%)',
        darkAura: 'radial-gradient(ellipse 70% 66% at 50% 50%, rgba(139,92,246,0.30) 0%, rgba(76,29,149,0.16) 55%, transparent 80%)'
      },
      {
        batch: 1, id: 'classic', index: '01', name: 'Current Classic Baseline', category: 'Minimalist · Contact Shadow',
        description: 'Your original understated broadsheet treatment with a whisper-soft indigo contact shadow for reference.',
        lightFilter: 'drop-shadow(0 1px 1px rgba(30,27,75,0.12))',
        darkFilter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.95)) drop-shadow(0 4px 14px rgba(0,0,0,0.78))'
      },
      {
        batch: 1, id: 'gold-outer-glow', index: '02', name: 'Sanctuary Gold Outer Glow', category: 'Outer Glow · Candlelight Halo',
        description: 'A warm antique-gold luminescence softly radiating behind the lettering, evoking beeswax sanctuary light.',
        lightFilter: 'drop-shadow(0 0 8px rgba(212,163,56,0.36)) drop-shadow(0 0 20px rgba(212,163,56,0.22))',
        darkFilter: 'drop-shadow(0 0 10px rgba(245,193,78,0.58)) drop-shadow(0 0 24px rgba(217,151,38,0.34)) drop-shadow(0 2px 6px rgba(0,0,0,0.85))',
        lightAura: 'radial-gradient(ellipse 68% 66% at 50% 52%, rgba(217,168,58,0.22) 0%, rgba(217,168,58,0.08) 52%, transparent 78%)',
        darkAura: 'radial-gradient(ellipse 72% 70% at 50% 52%, rgba(251,191,36,0.42) 0%, rgba(217,119,6,0.18) 54%, transparent 80%)'
      },
      {
        batch: 1, id: 'celestial-cross-aura', index: '03', name: 'Celestial Cross Bloom', category: 'Focused Glow · Liturgical Accent',
        description: 'Concentrates a soft golden sunburst halo directly behind the gilded Cross “T” while keeping the indigo letters razor crisp.',
        lightFilter: 'drop-shadow(0 1px 2px rgba(26,23,59,0.16)) drop-shadow(0 0 6px rgba(212,163,56,0.18))',
        darkFilter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.92)) drop-shadow(0 0 14px rgba(251,191,36,0.42))',
        lightAura: 'radial-gradient(circle at 77.5% 48%, rgba(218,165,45,0.42) 0%, rgba(235,192,86,0.18) 26%, transparent 56%)',
        darkAura: 'radial-gradient(circle at 77.5% 48%, rgba(253,224,112,0.58) 0%, rgba(217,151,38,0.24) 30%, transparent 60%)'
      },
      {
        batch: 1, id: 'architectural-drop-shadow', index: '04', name: 'Architectural Drop Shadow', category: 'Drop Shadow · Elevated Relief',
        description: 'Dual-stage gallery shadow that gently lifts the wordmark off the alabaster masthead with clean editorial depth.',
        lightFilter: 'drop-shadow(0 2px 2px rgba(26,23,59,0.24)) drop-shadow(0 7px 14px rgba(26,23,59,0.16))',
        darkFilter: 'drop-shadow(0 3px 3px rgba(0,0,0,0.96)) drop-shadow(0 10px 22px rgba(0,0,0,0.82))'
      },
      {
        batch: 1, id: 'carved-letterpress', index: '05', name: 'Carved Marble Letterpress', category: 'Sculpted · Engraved Stone',
        description: 'Pairs a tight upper highlight with a crisp lower shadow so the letters read like classical basilica stone carving.',
        lightFilter: 'drop-shadow(0 -1px 0 rgba(255,255,255,0.95)) drop-shadow(0 2px 1px rgba(26,23,59,0.34)) drop-shadow(0 4px 6px rgba(26,23,59,0.12))',
        darkFilter: 'drop-shadow(0 -1px 0 rgba(255,244,214,0.38)) drop-shadow(0 3px 2px rgba(0,0,0,0.98)) drop-shadow(0 6px 10px rgba(0,0,0,0.72))'
      },
      {
        batch: 1, id: 'gilded-manuscript-rim', index: '06', name: 'Illuminated Manuscript Rim', category: 'Layered Shadow · Gold Edge',
        description: 'An offset antique-gold rim shadow tucked right behind the deep indigo letters, inspired by medieval illuminated psalters.',
        lightFilter: 'drop-shadow(1.5px 1.5px 0 rgba(196,151,58,0.58)) drop-shadow(0 5px 12px rgba(26,23,59,0.16))',
        darkFilter: 'drop-shadow(1.5px 1.5px 0 rgba(146,102,24,0.85)) drop-shadow(0 5px 14px rgba(0,0,0,0.88))'
      },
      {
        batch: 1, id: 'velvet-indigo-halo', index: '07', name: 'Velvet Indigo Outer Glow', category: 'Outer Glow · Liturgical Violet',
        description: 'An ethereal royal-indigo bloom harmonizing directly with the Advent and Lenten broadsheet palette.',
        lightFilter: 'drop-shadow(0 0 7px rgba(59,47,118,0.28)) drop-shadow(0 0 18px rgba(95,82,126,0.18))',
        darkFilter: 'drop-shadow(0 0 10px rgba(167,139,250,0.44)) drop-shadow(0 0 22px rgba(124,58,237,0.28)) drop-shadow(0 2px 6px rgba(0,0,0,0.85))',
        lightAura: 'radial-gradient(ellipse 68% 64% at 50% 50%, rgba(76,58,138,0.14) 0%, rgba(95,82,126,0.06) 54%, transparent 78%)',
        darkAura: 'radial-gradient(ellipse 70% 66% at 50% 50%, rgba(139,92,246,0.30) 0%, rgba(76,29,149,0.16) 55%, transparent 80%)'
      },
      {
        batch: 1, id: 'illuminated-brass-emboss', index: '08', name: 'Burnished Brass Emboss', category: 'Metallic · High-Contrast Sheen',
        description: 'Richer contrast and warm metallic saturation with a crisp specular rim so the Cross gleams like hammered altar brass.',
        lightFilter: 'contrast(1.12) saturate(1.26) drop-shadow(0 1px 0 rgba(255,250,235,0.95)) drop-shadow(0 3px 6px rgba(138,101,34,0.26))',
        darkFilter: 'contrast(1.12) saturate(1.24) brightness(1.06) drop-shadow(0 2px 4px rgba(0,0,0,0.95)) drop-shadow(0 0 12px rgba(245,193,78,0.40))'
      },
      {
        batch: 1, id: 'basilica-marble-reflection', index: '09', name: 'Basilica Marble Reflection', category: 'Specular · Polished Floor',
        description: 'Clean architectural shadow above a faint, softly fading mirror reflection reminiscent of polished Roman basilica marble.',
        lightFilter: 'drop-shadow(0 2px 4px rgba(26,23,59,0.18))',
        darkFilter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.9))',
        hasReflection: true
      },
      {
        batch: 1, id: 'vatican-hairline-frame', index: '11', name: 'Vatican Broadsheet Hairlines', category: 'Editorial · Gilded Rules',
        description: 'Frames the wordmark with whisper-thin antique gold horizontal rules and a subtle central diamond accent for timeless newspaper gravitas.',
        lightFilter: 'drop-shadow(0 1px 2px rgba(26,23,59,0.18)) drop-shadow(0 0 8px rgba(212,163,56,0.16))',
        darkFilter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.92)) drop-shadow(0 0 12px rgba(245,193,78,0.34))',
        hasHairlineFrame: true
      },
      {
        batch: 1, id: 'chiaroscuro-dual-halo', index: '12', name: 'Chiaroscuro Dual-Tone Halo', category: 'Drop Shadow + Outer Glow · Signature',
        description: 'Combines a crisp architectural drop shadow for sharp legibility with a warm golden outer glow radiating quietly behind the mark.',
        lightFilter: 'drop-shadow(0 2px 3px rgba(26,23,59,0.26)) drop-shadow(0 0 12px rgba(212,163,56,0.34))',
        darkFilter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.96)) drop-shadow(0 0 16px rgba(251,191,36,0.48))',
        lightAura: 'radial-gradient(ellipse 66% 64% at 50% 52%, rgba(212,163,56,0.18) 0%, rgba(212,163,56,0.06) 54%, transparent 78%)',
        darkAura: 'radial-gradient(ellipse 70% 68% at 50% 52%, rgba(251,191,36,0.38) 0%, rgba(217,119,6,0.14) 55%, transparent 80%)'
      }
    ];

    let isDark = false;
    let activeBatch = 2;
    let selectedId = 'deep-royal-relief';
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const match = EFFECTS.find(e => e.id === saved);
        if (match && match.batch === 2) selectedId = saved;
      }
    } catch {}

    function renderWordmarkHtml(fx) {
      const src = isDark
        ? '/images/soul-sanctum-masthead-gold-classic.png?v=5'
        : '/images/soul-sanctum-masthead-brown-gold.png?v=5';
      const filter = isDark ? fx.darkFilter : fx.lightFilter;
      const aura = isDark ? (fx.darkAura || '') : (fx.lightAura || '');
      const crossFilter = isDark ? 'url(#sanctum-vatican-cross-dark)' : 'url(#sanctum-vatican-cross-light)';
      const coreMarkup = fx.hasVaticanEntablatureCross
        ? \`
            <div class="wm-fx-wrap" style="position:relative">
              <div class="wm-fx-wrap" style="filter:\${filter}">
                <img class="wm-img wm-mask-letters" src="\${src}" alt="Soul Sanctum" draggable="false" />
              </div>
              <div class="wm-cross-overlay" style="filter:\${crossFilter}" aria-hidden="true">
                <img class="wm-img wm-clip-cross" src="\${src}" alt="" draggable="false" />
              </div>
            </div>
          \`
        : \`
            <div class="wm-fx-wrap" style="filter:\${filter}">
              <div class="wm-clip">
                <img class="wm-img" src="\${src}" alt="Soul Sanctum" draggable="false" />
              </div>
            </div>
          \`;
      return \`
        <div class="wm-stack">
          \${fx.hasHairlineFrame ? '<div class="wm-rule-top" aria-hidden="true"><span class="line"></span><span class="diamond"></span><span class="line"></span></div>' : ''}
          <div class="wm-core">
            \${aura ? \`<div class="wm-aura" style="background:\${aura}"></div>\` : ''}
            \${coreMarkup}
          </div>
          \${fx.hasReflection ? \`<img class="wm-reflection" src="\${src}" alt="" aria-hidden="true" draggable="false" />\` : ''}
          \${fx.hasHairlineFrame ? '<div class="wm-rule-bottom" aria-hidden="true"></div>' : ''}
          \${fx.hasPedestalRule ? '<div class="wm-pedestal" aria-hidden="true"><span class="bar-primary"></span><span class="bar-gold"></span></div>' : ''}
        </div>
      \`;
    }

    function renderAll() {
      document.body.classList.toggle('dark-stage', isDark);
      document.getElementById('btnLight').classList.toggle('active', !isDark);
      document.getElementById('btnDark').classList.toggle('active', isDark);
      document.getElementById('btnBatch2').classList.toggle('active', activeBatch === 2);
      document.getElementById('btnBatch1').classList.toggle('active', activeBatch === 1);

      document.getElementById('batchKicker').textContent = activeBatch === 2
        ? 'Batch 2 · 12 Static Typography Studies (No Animations)'
        : 'Batch 1 Archive · Original Studies & Active 5+7 Combination';
      document.getElementById('batchHeading').textContent = activeBatch === 2
        ? 'Soul Sanctum Wordmark Effects — Batch 2'
        : 'Soul Sanctum Wordmark Effects — Batch 1';
      document.getElementById('batchDesc').innerHTML = activeBatch === 2
        ? 'Twelve new, strictly static studies designed around your newly cleaned solid-gold Cross and royal-indigo broadsheet aesthetic—zero motion or animations. Your current active choice (<strong>Carved Velvet Indigo, 5+7</strong>) stays live until you tell me which study or combination to lock in.'
        : 'Your original Batch 1 studies (excluding animations) plus your currently active <strong>Carved Velvet Indigo (No. 5 + No. 7)</strong> combination for direct side-by-side comparison.';

      const visibleEffects = EFFECTS.filter(e => e.batch === activeBatch);
      const active = EFFECTS.find(e => e.id === selectedId) || visibleEffects[0];
      document.getElementById('liveWordmarkMount').innerHTML = renderWordmarkHtml(active);
      document.getElementById('stageTitle').textContent = active.index + '. ' + active.name;
      document.getElementById('stageCat').textContent = active.category;

      let savedId = DEFAULT_ID;
      try { savedId = localStorage.getItem(STORAGE_KEY) || DEFAULT_ID; } catch {}
      document.getElementById('stageStatus').textContent =
        savedId === active.id ? 'Active on your live homepage' : 'Click “Preview Selected on Live Homepage” to test on /';

      const grid = document.getElementById('effectsGrid');
      grid.innerHTML = visibleEffects.map(fx => \`
        <article class="card \${fx.id === selectedId ? 'selected' : ''}" data-id="\${fx.id}">
          <div class="specimen-canvas">\${renderWordmarkHtml(fx)}</div>
          <div class="card-body">
            <div class="card-meta-line">\${fx.index} · \${fx.category}</div>
            <h2 class="card-title">\${fx.name}</h2>
            <p class="card-desc">\${fx.description}</p>
            <div class="card-actions">
              <button type="button" class="select-link" data-pick="\${fx.id}">\${fx.id === selectedId ? 'Selected in Stage Above' : 'Inspect in Masthead Stage'}</button>
              <button type="button" class="btn" data-try="\${fx.id}">Try on Homepage</button>
            </div>
          </div>
        </article>
      \`).join('');

      grid.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', (e) => {
          const tryBtn = e.target.closest('[data-try]');
          if (tryBtn) {
            const id = tryBtn.getAttribute('data-try');
            try { localStorage.setItem(STORAGE_KEY, id); } catch {}
            window.location.href = '/';
            return;
          }
          selectedId = card.getAttribute('data-id');
          renderAll();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }

    document.getElementById('btnBatch2').addEventListener('click', () => {
      activeBatch = 2;
      if (!EFFECTS.some(e => e.batch === 2 && e.id === selectedId)) selectedId = 'deep-royal-relief';
      renderAll();
    });
    document.getElementById('btnBatch1').addEventListener('click', () => {
      activeBatch = 1;
      if (!EFFECTS.some(e => e.batch === 1 && e.id === selectedId)) selectedId = DEFAULT_ID;
      renderAll();
    });
    document.getElementById('btnLight').addEventListener('click', () => { isDark = false; renderAll(); });
    document.getElementById('btnDark').addEventListener('click', () => { isDark = true; renderAll(); });
    document.getElementById('btnReset').addEventListener('click', () => {
      selectedId = DEFAULT_ID;
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
      renderAll();
    });
    document.getElementById('btnApplyLive').addEventListener('click', () => {
      try { localStorage.setItem(STORAGE_KEY, selectedId); } catch {}
      window.location.href = '/';
    });

    renderAll();
  </script>
</body>
</html>`);
});

app.get(['/masthead-relief-styles', '/relief-styles', '/masthead-reliefs'], (_req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  const svgDefsHtml = renderWordmarkReliefSvgDefsHtml();
  const stylesJson = JSON.stringify(
    RELIEF_WORDMARK_STYLES.map((s) => ({
      id: s.id,
      index: s.index,
      name: s.name,
      depth: s.depth,
      depthLabel: s.depthLabel,
      category: s.category,
      projectionMetric: s.projectionMetric,
      description: s.description,
      lightFilterId: s.light.filterId,
      darkFilterId: s.dark.filterId,
    }))
  );

  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Soul Sanctum — Ten Masthead Relief Styles (Shallow &amp; Deep)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400&family=Lora:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet" />
  <style>
    :root {
      --canvas: #F7F4ED;
      --paper: #FFFFFF;
      --plinth-light: #F3EEE3;
      --plinth-dark: #14100D;
      --ink: #2C1A10;
      --muted: #6A584C;
      --gold: #9A7024;
      --gold-bright: #D6AD50;
      --rule: #E3DACB;
      --rule-soft: #EFEAE0;
      --stage-bg: #F6F2E9;
      --stage-ink: #2C1A10;
      --stage-gold: #946A20;
      --stage-rule: #E2D9C9;
    }
    body.dark-stage {
      --stage-bg: #14100D;
      --stage-ink: #F5EFE4;
      --stage-gold: #D9B152;
      --stage-rule: rgba(217, 177, 82, 0.22);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--canvas);
      color: var(--ink);
      font-family: 'Lora', Georgia, serif;
      -webkit-font-smoothing: antialiased;
    }

    /* Sticky Museum Studio Bar */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 40;
      background: rgba(247, 244, 237, 0.95);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--rule);
    }
    .topbar-inner {
      max-width: 1280px;
      margin: 0 auto;
      padding: 13px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
    }
    .brand-col {
      display: flex;
      align-items: center;
      gap: 14px;
      white-space: nowrap;
    }
    .brand-label {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 13.5px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      font-weight: 700;
      color: var(--gold);
    }
    .brand-sep { color: var(--rule); }
    .brand-sub {
      font-size: 12.5px;
      color: var(--muted);
    }
    .controls {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .seg {
      display: inline-flex;
      border: 1px solid var(--rule);
      background: var(--paper);
      padding: 2px;
    }
    .seg button {
      border: 0;
      background: transparent;
      color: var(--muted);
      font-family: 'Lora', Georgia, serif;
      font-size: 12.5px;
      padding: 6px 12px;
      cursor: pointer;
      white-space: nowrap;
      transition: background 160ms ease, color 160ms ease;
    }
    .seg button.active {
      background: var(--ink);
      color: #FAF7F0;
    }
    .btn {
      font-family: 'Lora', Georgia, serif;
      font-size: 12.5px;
      padding: 7px 14px;
      border: 1px solid var(--rule);
      background: var(--paper);
      color: var(--ink);
      cursor: pointer;
      text-decoration: none;
      white-space: nowrap;
      transition: background 160ms ease, border-color 160ms ease, color 160ms ease;
    }
    .btn:hover { border-color: var(--ink); }
    .btn.primary {
      background: var(--ink);
      border-color: var(--ink);
      color: #FAF7F0;
    }
    .btn.primary:hover { background: #43281A; border-color: #43281A; }
    .btn.applied {
      background: #F4ECDA;
      border-color: var(--gold);
      color: #6B4A10;
      font-weight: 600;
    }

    /* Main Monograph Container */
    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 40px 24px 80px;
    }
    .hero-head {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: end;
      gap: 24px;
      padding-bottom: 26px;
      margin-bottom: 28px;
      border-bottom: 1px solid var(--rule);
    }
    @media (max-width: 860px) {
      .hero-head { grid-template-columns: 1fr; }
    }
    .kicker {
      font-size: 11.5px;
      letter-spacing: 0.17em;
      text-transform: uppercase;
      color: var(--gold);
      font-weight: 600;
      margin-bottom: 10px;
    }
    .hero-head h1 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: clamp(32px, 4.4vw, 48px);
      line-height: 1.04;
      margin: 0 0 12px;
      font-weight: 600;
      color: var(--ink);
    }
    .hero-head p {
      margin: 0;
      max-width: 740px;
      font-size: 15px;
      line-height: 1.65;
      color: var(--muted);
    }
    .palette-note {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 12px 16px;
      border: 1px solid var(--rule);
      background: var(--paper);
      font-size: 12.5px;
      color: var(--muted);
      white-space: nowrap;
    }
    .swatch {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: var(--ink);
      font-weight: 500;
    }
    .swatch-dot {
      width: 12px;
      height: 12px;
      border: 1px solid rgba(44, 26, 16, 0.22);
      display: inline-block;
    }

    /* Live Full-Masthead Inspection Stage */
    .stage-wrap {
      background: var(--stage-bg);
      border: 1px solid var(--stage-rule);
      padding: 32px 34px 22px;
      margin-bottom: 48px;
      transition: background 220ms ease, border-color 220ms ease;
    }
    .stage-header {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: end;
      gap: 20px;
      padding-bottom: 22px;
    }
    @media (max-width: 860px) {
      .stage-header {
        grid-template-columns: 1fr;
        justify-items: center;
        text-align: center;
      }
      .stage-left, .stage-right { display: none; }
    }
    .stage-left, .stage-right {
      font-size: 13px;
      color: var(--stage-ink);
      opacity: 0.85;
    }
    .stage-right { text-align: right; }
    .stage-center {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }
    .stage-wordmark-box {
      padding: 12px 18px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      overflow: visible;
    }
    .stage-img {
      height: 44px;
      width: auto;
      max-width: 100%;
      object-fit: contain;
      display: block;
      user-select: none;
      transition: height 180ms ease;
    }
    body.zoom-stage .stage-img {
      height: 62px;
    }
    @media (max-width: 640px) {
      .stage-img { height: 28px; }
      body.zoom-stage .stage-img { height: 38px; }
    }
    .stage-motto {
      font-size: 14.5px;
      color: var(--stage-ink);
      letter-spacing: -0.015em;
    }
    .stage-motto span {
      color: var(--stage-gold);
      font-weight: 600;
      font-variant-numeric: oldstyle-nums;
      margin-left: 6px;
    }
    .stage-rule {
      height: 1px;
      background: var(--stage-rule);
      margin-bottom: 16px;
    }
    .stage-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      font-size: 13.5px;
      color: var(--stage-ink);
    }
    .stage-footer strong { color: var(--stage-gold); }
    .stage-tools {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .stage-note {
      font-size: 12.5px;
      color: var(--stage-gold);
      letter-spacing: 0.02em;
    }

    /* Section Headings */
    .relief-section {
      margin-bottom: 52px;
    }
    .section-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      padding-bottom: 14px;
      margin-bottom: 22px;
      border-bottom: 1px solid var(--rule);
    }
    .section-kicker {
      font-size: 11px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--gold);
      font-weight: 600;
      margin-bottom: 4px;
    }
    .section-head h2 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 30px;
      line-height: 1.1;
      margin: 0;
      font-weight: 600;
      color: var(--ink);
    }
    .section-summary {
      font-size: 13.5px;
      color: var(--muted);
      margin: 0;
      max-width: 520px;
    }

    /* Specimen Grid */
    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 24px;
    }
    @media (max-width: 900px) {
      .grid { grid-template-columns: 1fr; }
    }
    .card {
      background: var(--paper);
      border: 1px solid var(--rule);
      display: flex;
      flex-direction: column;
      cursor: pointer;
      transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease;
    }
    .card:hover {
      border-color: #BA9654;
      box-shadow: 0 10px 26px rgba(44, 26, 16, 0.06);
      transform: translateY(-1px);
    }
    .card.selected {
      border-color: var(--ink);
      box-shadow: 0 0 0 1px var(--ink), 0 14px 32px rgba(44, 26, 16, 0.09);
    }
    .card-specimen-stack {
      display: flex;
      flex-direction: column;
      border-bottom: 1px solid var(--rule-soft);
    }
    .specimen-strip {
      padding: 40px 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 132px;
      position: relative;
      overflow: visible;
    }
    .specimen-strip.light {
      background: var(--plinth-light);
    }
    .specimen-strip.dark {
      background: var(--plinth-dark);
    }
    .specimen-strip + .specimen-strip {
      border-top: 1px solid rgba(217, 177, 82, 0.18);
      padding: 34px 28px;
      min-height: 112px;
    }
    .strip-label {
      position: absolute;
      top: 10px;
      left: 14px;
      font-size: 10px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      opacity: 0.58;
      pointer-events: none;
    }
    .specimen-strip.light .strip-label { color: var(--ink); }
    .specimen-strip.dark .strip-label { color: #E8D9BC; }
    .wm-img {
      height: 44px;
      width: auto;
      max-width: 100%;
      object-fit: contain;
      display: block;
      user-select: none;
    }
    @media (max-width: 640px) {
      .wm-img { height: 27px; }
    }

    .card-body {
      padding: 20px 24px 22px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
    }
    .card-meta-line {
      font-size: 11px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--gold);
      font-weight: 600;
    }
    .card-title-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
    }
    .card-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 25px;
      line-height: 1.12;
      margin: 0;
      font-weight: 600;
      color: var(--ink);
    }
    .card-metric {
      font-size: 12px;
      color: var(--muted);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .card-desc {
      margin: 0;
      font-size: 14px;
      line-height: 1.62;
      color: var(--muted);
    }
    .card-actions {
      margin-top: auto;
      padding-top: 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      border-top: 1px solid var(--rule-soft);
    }
    .inspect-link {
      font-size: 13px;
      font-weight: 600;
      color: var(--ink);
      background: none;
      border: 0;
      padding: 0;
      cursor: pointer;
      font-family: 'Lora', Georgia, serif;
    }
    .inspect-link:hover { text-decoration: underline; }
    .active-tag {
      font-size: 11.5px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--gold);
      font-weight: 600;
    }
    .hidden { display: none !important; }
  </style>
</head>
<body>
  ${svgDefsHtml}

  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand-col">
        <span class="brand-label">Soul Sanctum</span>
        <span class="brand-sep">·</span>
        <span class="brand-sub">Masthead Relief Catalog (R01–R10)</span>
      </div>
      <div class="controls">
        <div class="seg" role="group" aria-label="Relief depth filter">
          <button type="button" id="btnFilterAll" class="active">All 10</button>
          <button type="button" id="btnFilterShallow">Shallow (5)</button>
          <button type="button" id="btnFilterDeep">Deep (5)</button>
        </div>
        <div class="seg" role="group" aria-label="Surface backdrop">
          <button type="button" id="btnSurfLight" class="active">Light Masthead</button>
          <button type="button" id="btnSurfDark">Dark Sanctuary</button>
          <button type="button" id="btnSurfDual">Both Surfaces</button>
        </div>
        <a href="/wordmark-lab" class="btn">All Wordmark Studies</a>
        <a href="/" class="btn primary">Open Live Homepage →</a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero-head">
      <div>
        <div class="kicker">Sculptural Masthead Edition · Exact Original Letter Colors Preserved</div>
        <h1>Ten Relief Styles for Soul Sanctum</h1>
        <p>Five <strong>Shallow Relief (Bas-Relief)</strong> studies and five <strong>Deep Relief (Alto-Relievo)</strong> studies sculpted directly onto the official Soul Sanctum masthead—preserving the exact deep-espresso lettering and antique-gold Cross “T” with zero color shift.</p>
      </div>
      <div class="palette-note" aria-label="Preserved masthead letter palette">
        <span class="swatch"><span class="swatch-dot" style="background:#361F12"></span>Espresso Brown</span>
        <span class="swatch"><span class="swatch-dot" style="background:#B58932"></span>Antique Gold Cross</span>
      </div>
    </section>

    <section class="stage-wrap" aria-label="Full masthead inspection stage">
      <div class="stage-header">
        <div class="stage-left">Weekday in Ordinary Time</div>
        <div class="stage-center">
          <div class="stage-wordmark-box" id="stageWordmarkMount"></div>
          <div class="stage-motto">Pray without ceasing. <span>1 Thessalonians 5:17</span></div>
        </div>
        <div class="stage-right">Live Masthead Scale</div>
      </div>
      <div class="stage-rule"></div>
      <div class="stage-footer">
        <div>
          Inspecting: <strong id="stageTitle">R01 · Roman Bas-Relief</strong> · <span id="stageMeta">Shallow Relief · Raised Stone Frieze</span>
        </div>
        <div class="stage-tools">
          <button type="button" id="btnZoom" class="btn">1.4× Close-Up</button>
          <button type="button" id="btnCompareFlat" class="btn">Compare Original Flat</button>
          <button type="button" id="btnApplyStage" class="btn primary">Apply to Live Masthead</button>
        </div>
      </div>
    </section>

    <section class="relief-section" id="sectionShallow" aria-label="Shallow relief styles">
      <div class="section-head">
        <div>
          <div class="section-kicker">Part I · Bas-Relief (1.0 – 1.8 px Sculptural Depth)</div>
          <h2>Five Shallow Relief Styles</h2>
        </div>
        <p class="section-summary">Restrained, museum-grade low relief—subtle stone bevels, incised lapidary cuts, fine-press letterpress impressions, and struck-medallion modeling suited to quiet daily broadsheet reading.</p>
      </div>
      <div class="grid" id="gridShallow"></div>
    </section>

    <section class="relief-section" id="sectionDeep" aria-label="Deep relief styles">
      <div class="section-head">
        <div>
          <div class="section-kicker">Part II · Alto-Relievo (3.4 – 6.0 px Sculptural Depth)</div>
          <h2>Five Deep Relief Styles</h2>
        </div>
        <p class="section-summary">Monumental architectural relief—multi-tier self-colored extrusions, 45° chiseled blocks, Baroque chiaroscuro light, deeply recessed entablature cavities, and straight vertical plinth depth.</p>
      </div>
      <div class="grid" id="gridDeep"></div>
    </section>
  </main>

  <script>
    const STORAGE_KEY = 'sanctum_wordmark_effect_v4';
    const LIGHT_SRC = '/images/soul-sanctum-masthead-brown-gold.png?v=5';
    const DARK_SRC = '/images/soul-sanctum-masthead-gold-classic.png?v=5';
    const STYLES = ${stylesJson};

    let depthFilter = 'all'; // 'all' | 'shallow' | 'deep'
    let surfaceMode = 'light'; // 'light' | 'dark' | 'dual'
    let isZoomed = false;
    let showFlatCompare = false;
    let selectedId = STYLES[0].id;

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && STYLES.some(s => s.id === saved)) {
        selectedId = saved;
      }
    } catch {}

    function getSavedId() {
      try { return localStorage.getItem(STORAGE_KEY) || ''; } catch { return ''; }
    }

    function applyToMasthead(id) {
      try { localStorage.setItem(STORAGE_KEY, id); } catch {}
      selectedId = id;
      renderAll();
    }

    function buildWordmarkImg(style, isDarkSurface, flatOverride) {
      const src = isDarkSurface ? DARK_SRC : LIGHT_SRC;
      const filterId = isDarkSurface ? style.darkFilterId : style.lightFilterId;
      const styleAttr = flatOverride ? '' : ' style="filter:url(#' + filterId + ')"';
      return '<img class="wm-img" src="' + src + '" alt="Soul Sanctum — ' + style.name + '" draggable="false"' + styleAttr + ' />';
    }

    function buildCardHtml(style, savedId) {
      const isSelected = style.id === selectedId;
      const isApplied = style.id === savedId;

      let stripsHtml = '';
      if (surfaceMode === 'light') {
        stripsHtml = '<div class="specimen-strip light">' + buildWordmarkImg(style, false, false) + '</div>';
      } else if (surfaceMode === 'dark') {
        stripsHtml = '<div class="specimen-strip dark">' + buildWordmarkImg(style, true, false) + '</div>';
      } else {
        stripsHtml =
          '<div class="specimen-strip light"><span class="strip-label">Light Broadsheet</span>' + buildWordmarkImg(style, false, false) + '</div>' +
          '<div class="specimen-strip dark"><span class="strip-label">Dark Sanctuary</span>' + buildWordmarkImg(style, true, false) + '</div>';
      }

      return \`
        <article class="card \${isSelected ? 'selected' : ''}" data-id="\${style.id}">
          <div class="card-specimen-stack">\${stripsHtml}</div>
          <div class="card-body">
            <div class="card-meta-line">\${style.index} · \${style.category}</div>
            <div class="card-title-row">
              <h3 class="card-title">\${style.name}</h3>
              <span class="card-metric">\${style.projectionMetric}</span>
            </div>
            <p class="card-desc">\${style.description}</p>
            <div class="card-actions">
              <button type="button" class="inspect-link" data-inspect="\${style.id}">
                \${isSelected ? 'Inspecting in Stage Above' : 'Inspect in Masthead Stage'}
              </button>
              <button type="button" class="btn \${isApplied ? 'applied' : ''}" data-apply="\${style.id}">
                \${isApplied ? 'Active on Live Masthead ✓' : 'Apply to Masthead'}
              </button>
            </div>
          </div>
        </article>
      \`;
    }

    function renderAll() {
      const savedId = getSavedId();
      const stageDark = surfaceMode === 'dark';

      document.body.classList.toggle('dark-stage', stageDark);
      document.body.classList.toggle('zoom-stage', isZoomed);

      document.getElementById('btnFilterAll').classList.toggle('active', depthFilter === 'all');
      document.getElementById('btnFilterShallow').classList.toggle('active', depthFilter === 'shallow');
      document.getElementById('btnFilterDeep').classList.toggle('active', depthFilter === 'deep');

      document.getElementById('btnSurfLight').classList.toggle('active', surfaceMode === 'light');
      document.getElementById('btnSurfDark').classList.toggle('active', surfaceMode === 'dark');
      document.getElementById('btnSurfDual').classList.toggle('active', surfaceMode === 'dual');

      document.getElementById('sectionShallow').classList.toggle('hidden', depthFilter === 'deep');
      document.getElementById('sectionDeep').classList.toggle('hidden', depthFilter === 'shallow');

      const current = STYLES.find(s => s.id === selectedId) || STYLES[0];
      const stageSrc = stageDark ? DARK_SRC : LIGHT_SRC;
      const stageFilterId = stageDark ? current.darkFilterId : current.lightFilterId;
      const stageFilterCss = showFlatCompare ? '' : ' style="filter:url(#' + stageFilterId + ')"';

      document.getElementById('stageWordmarkMount').innerHTML =
        '<img class="stage-img" src="' + stageSrc + '" alt="Soul Sanctum" draggable="false"' + stageFilterCss + ' />';

      document.getElementById('stageTitle').textContent =
        current.index + ' · ' + current.name + (showFlatCompare ? ' (Showing Original Flat)' : '');
      document.getElementById('stageMeta').textContent =
        current.category + ' · ' + current.projectionMetric;

      const btnZoom = document.getElementById('btnZoom');
      btnZoom.textContent = isZoomed ? 'Actual Masthead Size' : '1.4× Close-Up';
      btnZoom.classList.toggle('applied', isZoomed);

      const btnFlat = document.getElementById('btnCompareFlat');
      btnFlat.textContent = showFlatCompare ? 'Show Relief Effect' : 'Compare Original Flat';
      btnFlat.classList.toggle('applied', showFlatCompare);

      const btnApplyStage = document.getElementById('btnApplyStage');
      const stageApplied = savedId === current.id;
      btnApplyStage.textContent = stageApplied ? 'Active on Live Masthead ✓' : 'Apply to Live Masthead';
      btnApplyStage.className = stageApplied ? 'btn applied' : 'btn primary';

      const shallowStyles = STYLES.filter(s => s.depth === 'shallow');
      const deepStyles = STYLES.filter(s => s.depth === 'deep');

      document.getElementById('gridShallow').innerHTML = shallowStyles.map(s => buildCardHtml(s, savedId)).join('');
      document.getElementById('gridDeep').innerHTML = deepStyles.map(s => buildCardHtml(s, savedId)).join('');

      document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', (e) => {
          const applyBtn = e.target.closest('[data-apply]');
          if (applyBtn) {
            e.stopPropagation();
            applyToMasthead(applyBtn.getAttribute('data-apply'));
            return;
          }
          selectedId = card.getAttribute('data-id');
          showFlatCompare = false;
          renderAll();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }

    document.getElementById('btnFilterAll').addEventListener('click', () => { depthFilter = 'all'; renderAll(); });
    document.getElementById('btnFilterShallow').addEventListener('click', () => { depthFilter = 'shallow'; renderAll(); });
    document.getElementById('btnFilterDeep').addEventListener('click', () => { depthFilter = 'deep'; renderAll(); });

    document.getElementById('btnSurfLight').addEventListener('click', () => { surfaceMode = 'light'; renderAll(); });
    document.getElementById('btnSurfDark').addEventListener('click', () => { surfaceMode = 'dark'; renderAll(); });
    document.getElementById('btnSurfDual').addEventListener('click', () => { surfaceMode = 'dual'; renderAll(); });

    document.getElementById('btnZoom').addEventListener('click', () => { isZoomed = !isZoomed; renderAll(); });
    document.getElementById('btnCompareFlat').addEventListener('click', () => { showFlatCompare = !showFlatCompare; renderAll(); });
    document.getElementById('btnApplyStage').addEventListener('click', () => { applyToMasthead(selectedId); });

    renderAll();
  </script>
</body>
</html>`);
});

registerStandaloneReelRoutes({
  slug: 'st-isidore-of-seville-quote-reel',
  mp4Name: 'st-isidore-of-seville-quote-reel.mp4',
  posterName: 'st-isidore-of-seville-quote-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Wisdom-of-the-Saints-St-Isidore-of-Seville-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Wisdom-of-the-Saints-St-Isidore-of-Seville-Cover.jpg',
  pageTitle: 'St. Isidore of Seville — “When we pray, we talk to God; when we read Scripture, God talks to us.” | Wisdom of the Saints',
  eyebrow: 'Wisdom of the Saints • 30-Second Vertical 9:16 HD (1080×1920)',
  heading: 'St. Isidore of Seville — Prayer & Sacred Scripture',
  summaryHtml: 'Thirty-second contemplative reel built with the reusable <strong>Wisdom of the Saints</strong> template—underscored by <strong>J.S. Bach’s <em>Jesu, Joy of Man’s Desiring</em> (Instrumental)</strong>, featuring bespoke Caravaggio-style paintings of silent prayer and reading Holy Scripture, and concluding with the framed icon and name of <strong>St. Isidore of Seville</strong> (Archbishop &amp; Doctor of the Church, c. 560–636).',
  mp4Label: 'Download Reel MP4 (1080×1920 • 29s • 2.2 MB)',
  ver: 1,
  caption: `“When we pray, we talk to God; when we read Scripture, God talks to us.”
— St. Isidore of Seville (Archbishop & Doctor of the Church, c. 560–636)

Every quiet moment of prayer lifts our hearts directly to the Father—and whenever we open Sacred Scripture, we listen with a humble heart to the living voice of the Lord.

Saint Isidore of Seville, pray for us.

Music: J.S. Bach — Jesu, Joy of Man’s Desiring (Instrumental)

#WisdomOfTheSaints #StIsidoreOfSeville #CatholicQuotes #PrayerAndScripture #LectioDivina #CatholicFaith #DoctorOfTheChurch #SoulSanctum`,
});

app.get('/isidore-quote-reel', (_req, res) => {
  res.redirect(302, '/st-isidore-of-seville-quote-reel');
});

registerStandaloneReelRoutes({
  slug: 'blessed-fulton-sheen-three-weapons-reel',
  mp4Name: 'blessed-fulton-sheen-three-weapons-reel.mp4',
  posterName: 'blessed-fulton-sheen-three-weapons-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Wisdom-of-the-Saints-Blessed-Fulton-Sheen-Three-Weapons-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Wisdom-of-the-Saints-Blessed-Fulton-Sheen-Three-Weapons-Cover.jpg',
  pageTitle: 'Blessed Fulton Sheen — The Three Powerful Weapons Against Satan | Wisdom of the Saints',
  eyebrow: 'Wisdom of the Saints • Vertical 9:16 HD (1080×1920)',
  heading: 'Blessed Fulton Sheen — The Three Powerful Weapons Against Satan',
  summaryHtml: 'Contemplative reel built with the <strong>Wisdom of the Saints</strong> template—delivering <strong>Blessed Fulton Sheen’s</strong> exact passage on the three powerful weapons against Satan (the Holy Name of Jesus, the Blood of Christ, and devotion to our Blessed Mother) with zero added commentary or repetition, underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong> with a closing musical swell and natural fade, three feathered Caravaggio-style sacred paintings, and Blessed Fulton Sheen’s feathered portrait and name at the close.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 1m 07s • 4.9 MB)',
  ver: 2,
  caption: `“And I will tell you the three powerful weapons against Satan. First, the Holy Name of Jesus. That is a name that Satan cannot stand because in the name of Jesus, every knee will bow, in the heavens, on the earth, and under the earth.

The second, the Blood of Christ. The invocation of the Blood of Christ—I may give you a sermon on that—but we are saved with the Blood of Christ. Therefore, in temptation, call upon His Blood, for without the shedding of blood there is no remission of sin.

And thirdly, devotion to our Blessed Mother. For at the beginning, in the book of Genesis, it was the seed of a woman that would crush the seed of Satan.

We are armed with these three weapons: the Holy Name, the Blood of Christ, and the Blessed Mother.”
— Blessed Fulton Sheen (1895–1979)

Blessed Fulton Sheen, pray for us.

Music: Gabriel Fauré — Cantique de Jean Racine

#WisdomOfTheSaints #BlessedFultonSheen #FultonSheen #HolyNameOfJesus #PreciousBlood #BlessedMother #CatholicFaith #SpiritualWarfare #SoulSanctum`,
});

app.get('/fulton-sheen-quote-reel', (_req, res) => {
  res.redirect(302, '/blessed-fulton-sheen-three-weapons-reel');
});

registerStandaloneReelRoutes({
  slug: 'st-teresa-of-avila-holy-water-reel',
  mp4Name: 'st-teresa-of-avila-holy-water-reel.mp4',
  posterName: 'st-teresa-of-avila-holy-water-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Wisdom-of-the-Saints-St-Teresa-of-Avila-Holy-Water-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Wisdom-of-the-Saints-St-Teresa-of-Avila-Holy-Water-Cover.jpg',
  pageTitle: 'St. Teresa of Avila — On the Great Virtue of Holy Water | Wisdom of the Saints',
  eyebrow: 'Wisdom of the Saints • 30-Second Vertical 9:16 HD (1080×1920)',
  heading: 'St. Teresa of Avila — The Virtue of Holy Water',
  summaryHtml: 'Thirty-second contemplative reel built with the <strong>Wisdom of the Saints</strong> template—delivering <strong>St. Teresa of Avila’s</strong> exact words on the spiritual power of holy water with zero added commentary, underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong> with a gentle closing musical swell and natural fade, two feathered Caravaggio-style Carmelite sanctuary paintings, and St. Teresa of Avila’s feathered portrait and name at the close.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 29s • 2.1 MB)',
  ver: 2,
  caption: `“From long experience I have learned that there is nothing like holy water to put devils to flight and prevent them from coming back again. They also flee from the Cross, but return; so holy water must have great virtue.”
— St. Teresa of Avila (Carmelite Mystic & Doctor of the Church, 1515–1582)

St. Teresa of Avila, pray for us.

Music: César Franck — Panis Angelicus

#WisdomOfTheSaints #StTeresaOfAvila #TeresaOfAvila #HolyWater #SpiritualWarfare #CatholicQuotes #DoctorOfTheChurch #Carmelite #SoulSanctum`,
});

app.get('/teresa-holy-water-reel', (_req, res) => {
  res.redirect(302, '/st-teresa-of-avila-holy-water-reel');
});

app.get('/teresa-quote-reel', (_req, res) => {
  res.redirect(302, '/st-teresa-of-avila-holy-water-reel');
});

app.get('/saint-quotes-reels', (_req, res) => {
  const saintQuoteItems = [
    {
      slug: 'st-teresa-of-avila-holy-water-reel',
      title: 'St. Teresa of Avila',
      quote: '“There is nothing like holy water to put devils to flight and prevent them from coming back again.”',
      sub: 'Carmelite Mystic & Doctor of the Church • Franck Panis Angelicus',
      poster: '/downloads/st-teresa-of-avila-holy-water-poster.jpg?v=2',
      mp4File: 'st-teresa-of-avila-holy-water-reel.mp4',
      meta: '29s • 2.1 MB',
    },
    {
      slug: 'blessed-fulton-sheen-three-weapons-reel',
      title: 'Blessed Fulton Sheen',
      quote: '“We are armed with these three weapons: the Holy Name, the Blood of Christ, and the Blessed Mother.”',
      sub: 'Archbishop & Preacher of the Gospel • Fauré Cantique de Jean Racine',
      poster: '/downloads/blessed-fulton-sheen-three-weapons-poster.jpg?v=2',
      mp4File: 'blessed-fulton-sheen-three-weapons-reel.mp4',
      meta: '1m 07s • 4.9 MB',
    },
    {
      slug: 'st-isidore-of-seville-quote-reel',
      title: 'St. Isidore of Seville',
      quote: '“When we pray, we talk to God; when we read Scripture, God talks to us.”',
      sub: 'Archbishop & Doctor of the Church • Bach Jesu, Joy of Man’s Desiring',
      poster: '/downloads/st-isidore-of-seville-quote-poster.jpg',
      mp4File: 'st-isidore-of-seville-quote-reel.mp4',
      meta: '29s • 2.2 MB',
    },
  ];
  const items = saintQuoteItems.filter((it) =>
    fs.existsSync(path.resolve(__dirname, 'public', 'downloads', it.mp4File)) ||
    fs.existsSync(path.resolve(__dirname, 'dist', 'downloads', it.mp4File))
  );
  const cardsHtml = items.map((it) => `
    <article class="card">
      <a href="/${it.slug}" class="poster-wrap">
        <img src="${it.poster}" alt="${it.title}" loading="lazy" />
      </a>
      <div class="meta">
        <h2>${it.title}</h2>
        <p class="quote">${it.quote}</p>
        <p class="sub">${it.sub}</p>
        <div class="actions">
          <a class="btn primary" href="/${it.slug}">Preview &amp; Caption</a>
          <a class="btn" href="/downloads/${it.mp4File}?download=1">Download MP4 (${it.meta})</a>
        </div>
      </div>
    </article>`).join('');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Wisdom of the Saints — 30-Second Quotation Reels | Soul Sanctum</title>
<style>
  body{margin:0;background:#0b0a08;color:#f3ede0;font-family:Georgia,serif;padding:40px 20px 64px;}
  .wrap{max-width:1120px;margin:0 auto;}
  header{text-align:center;margin-bottom:36px;border-bottom:1px solid #4e3f23;padding-bottom:24px;}
  .eyebrow{letter-spacing:3px;text-transform:uppercase;font-size:12px;color:#d4b270;margin-bottom:10px;}
  h1{margin:0 0 10px;font-size:clamp(26px,4vw,40px);color:#fff;font-weight:700;}
  .lead{max-width:720px;margin:0 auto;color:#cfc4ae;line-height:1.6;font-size:16px;}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:24px;}
  .card{background:#12100c;border:1px solid #4e3f23;border-radius:10px;overflow:hidden;display:flex;flex-direction:column;}
  .poster-wrap{display:block;aspect-ratio:9/16;background:#090806;overflow:hidden;}
  .poster-wrap img{width:100%;height:100%;object-fit:cover;display:block;}
  .meta{padding:16px 18px 20px;display:flex;flex-direction:column;gap:8px;flex:1;}
  .meta h2{margin:0;font-size:19px;color:#fff;}
  .meta p.quote{margin:0;font-size:15px;font-style:italic;color:#f3ede0;line-height:1.45;}
  .meta p.sub{margin:0;font-size:13px;color:#d4b270;line-height:1.4;}
  .actions{margin-top:auto;padding-top:12px;display:flex;flex-direction:column;gap:8px;}
  .btn{text-decoration:none;text-align:center;padding:10px 12px;border-radius:6px;font-size:13px;font-family:system-ui,sans-serif;border:1px solid #7c6538;color:#f3ede0;}
  .btn.primary{background:#b49352;color:#0b0a08;font-weight:600;border-color:#b49352;}
</style></head><body><div class="wrap">
<header>
  <div class="eyebrow">Soul Sanctum Quotation Series • 30-Second Vertical 9:16 HD</div>
  <h1>Wisdom of the Saints</h1>
  <p class="lead">Thirty-second contemplative reels built from a unified sacred template—pairing timeless quotations of the saints with Caravaggio-style artwork, classical sacred music, and each saint’s framed portrait at the close.</p>
  <div style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
    <a class="btn" href="/saint-of-the-day-reels">Saint of the Day (Jan 1–Dec 31)</a>
    <a class="btn" href="/this-day-in-catholic-history-reels">This Day in Catholic History (366 Days)</a>
    <a class="btn" href="/eucharistic-miracles-reels">Eucharistic Miracles</a>
  </div>
</header>
<section class="grid">${cardsHtml}</section>
</div></body></html>`);
});

registerStandaloneReelRoutes({
  slug: '01-01-mary-mother-of-god-reel',
  mp4Name: '01-01-mary-mother-of-god-reel.mp4',
  posterName: '01-01-mary-mother-of-god-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-01-Mary-Mother-of-God-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-01-Mary-Mother-of-God-Cover.jpg',
  pageTitle: 'January 1 — Mary, the Holy Mother of God (2-Minute Reel) | Saint of the Day',
  eyebrow: 'Saint of the Day Series • January 1 • 2-Minute Vertical 9:16 HD (1080×1920)',
  heading: 'January 1 — Mary, the Holy Mother of God',
  summaryHtml: 'Inaugural two-minute reel built with the reusable <strong>Saint of the Day (January 1 – December 31)</strong> template: featuring <strong>Bouguereau’s <em>Song of the Angels</em></strong> on the opening title frame, <strong>(1) Life Story</strong> in Nazareth, <strong>(2) Turning Point</strong> at the Annunciation (<em>Fiat</em>), <strong>(3) Spiritual Highlights</strong> at the Council of Ephesus (<em>Theotokos</em>, 431 AD), <strong>(4) Sacred Devotion</strong> to the Holy Rosary &amp; Immaculate Heart, <strong>(5) Quotation</strong> (Luke 2:19), and <strong>(6) Closing Prayer</strong> framed beneath <strong>Bouguereau’s <em>The Virgin of the Lilies</em> (1899)</strong> underscored by <strong><em>Ave Maria</em></strong>.',
  mp4Label: 'Download 2-Min Reel MP4 (1080×1920 • 2m 01s • 8.7 MB)',
  ver: 3,
  backHref: '/saint-of-the-day-reels',
  backLabel: 'All 366 Days (Jan 1 – Dec 31)',
  caption: `January 1 — Mary, the Holy Mother of God (Theotokos)

1. Life Story: Raised in humble obscurity in Nazareth of Galilee, a daughter of Israel steeped in the Psalms and Prophets, prepared by grace to become the dwelling place of the Most High.
2. Turning Point: At the Annunciation, Mary spoke her fearless Fiat—"Let it be done to me according to your word"—forever changing human history.
3. Spiritual Highlights: From Bethlehem's manger to Calvary and Pentecost, Mary walked in steadfast faith; in 431 AD the Ecumenical Council of Ephesus solemnly proclaimed her Theotokos, Mother of God.
4. Sacred Devotion: Contemplating Christ through the Most Holy Rosary, consecration to her Immaculate Heart, and invoking her maternal mantle as Queen of Peace.
5. Words & Witness: "Mary kept all these things, reflecting on them in her heart." (Luke 2:19)

Closing Prayer:
Holy Mary, Mother of God, patroness of the Universal Church and world peace, pray for us. Amen.

Music: Ave Maria (Aaron Neville)

#SaintOfTheDay #MaryMotherOfGod #Theotokos #January1 #CatholicSaints #HolyRosary #ImmaculateHeart #AveMaria #SoulSanctum`,
});

app.get('/mary-mother-of-god-reel', (_req, res) => {
  res.redirect(302, '/01-01-mary-mother-of-god-reel');
});

app.get('/january-1-saint-reel', (_req, res) => {
  res.redirect(302, '/01-01-mary-mother-of-god-reel');
});

app.get('/saint-of-the-day-01-01', (_req, res) => {
  res.redirect(302, '/01-01-mary-mother-of-god-reel');
});

registerStandaloneReelRoutes({
  slug: '01-02-basil-gregory-reel',
  mp4Name: '01-02-basil-gregory-reel.mp4',
  posterName: '01-02-basil-gregory-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-02-Sts-Basil-and-Gregory-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-02-Sts-Basil-and-Gregory-Cover.jpg',
  pageTitle: 'January 2 — Sts. Basil the Great & Gregory Nazianzen (2-Minute Reel) | Saint of the Day',
  eyebrow: 'Saint of the Day Series • January 2 • 2-Minute Vertical 9:16 HD (1080×1920)',
  heading: 'January 2 — Sts. Basil the Great & Gregory Nazianzen',
  summaryHtml: 'Two-minute vertical HD reel following the <strong>Saint of the Day</strong> 6-part template: <strong>(1) Life Story</strong> in Cappadocia and Athens, <strong>(2) Turning Point</strong> defending the Nicene Creed against Arianism, <strong>(3) Spiritual Highlights</strong> of Gregory’s Five Theological Orations and Basil’s <em>Basiliad</em> hospital city, <strong>(4) Sacred Devotion</strong> through Eastern monastic rule and liturgy, <strong>(5) Quotation</strong> on charity, and <strong>(6) Closing Prayer</strong> underscored by <strong>William Byrd’s <em>Ave Verum Corpus</em></strong>.',
  mp4Label: 'Download 2-Min Reel MP4 (1080×1920 • 2m 03s • 8.5 MB)',
  ver: 2,
  backHref: '/saint-of-the-day-reels',
  backLabel: 'All 366 Days (Jan 1 – Dec 31)',
  caption: `January 2 — Sts. Basil the Great and Gregory Nazianzen (Doctors of the Church)

1. Life Story: Born around 329 in Cappadocia, united by sacred friendship as students in Athens.
2. Turning Point: Leaving secular renown for monastic solitude, then standing fearless before Emperor Valens against Arian heresy.
3. Spiritual Highlights: Gregory earned the title "The Theologian" for his Five Orations on the Holy Trinity; Basil founded the Basiliad, a vast hospital city for lepers and the poor.
4. Sacred Devotion: Unceasing liturgical praise and the Eastern monastic rule uniting contemplation with mercy.
5. Quotation: "The bread which you do not use is the bread of the hungry." — St. Basil the Great

Closing Prayer:
Sts. Basil and Gregory, patrons of theologians and monasticism, pray for us. Amen.

Music: William Byrd — Ave Verum Corpus

#SaintOfTheDay #StBasilTheGreat #StGregoryNazianzen #January2 #DoctorsOfTheChurch #CatholicSaints #SoulSanctum`,
});
app.get('/saint-of-the-day-01-02', (_req, res) => res.redirect(302, '/01-02-basil-gregory-reel'));

registerStandaloneReelRoutes({
  slug: '01-03-genevieve-paris-reel',
  mp4Name: '01-03-genevieve-paris-reel.mp4',
  posterName: '01-03-genevieve-paris-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-03-St-Genevieve-of-Paris-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-03-St-Genevieve-of-Paris-Cover.jpg',
  pageTitle: 'January 3 — St. Genevieve of Paris (2-Minute Reel) | Saint of the Day',
  eyebrow: 'Saint of the Day Series • January 3 • 2-Minute Vertical 9:16 HD (1080×1920)',
  heading: 'January 3 — St. Genevieve of Paris',
  summaryHtml: 'Two-minute vertical HD reel honoring <strong>St. Genevieve of Paris</strong> alongside the <strong>Most Holy Name of Jesus</strong>: <strong>(1) Life Story</strong> from shepherd girl of Nanterre consecrated by St. Germanus, <strong>(2) Turning Point</strong> rallying Paris in prayer against Attila the Hun (451 AD), <strong>(3) Spiritual Highlights</strong> sailing grain barges down the Seine during siege, <strong>(4) Sacred Devotion</strong> of candlelit vigils and fasting, <strong>(5) Scripture Witness</strong> (Philippians 2:10), and <strong>(6) Closing Prayer</strong> set to <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong>.',
  mp4Label: 'Download 2-Min Reel MP4 (1080×1920 • 1m 50s • 7.3 MB)',
  ver: 1,
  backHref: '/saint-of-the-day-reels',
  backLabel: 'All 366 Days (Jan 1 – Dec 31)',
  caption: `January 3 — St. Genevieve of Paris (Most Holy Name of Jesus)

1. Life Story: Born around 422 in Nanterre, consecrated to God in childhood by St. Germanus of Auxerre.
2. Turning Point: In 451 AD, as Attila the Hun marched toward Paris, Genevieve rallied the citizens in fasting and prayer until the city was spared.
3. Spiritual Highlights: Sailed grain barges past enemy blockades along the Seine to feed starving families and counseled Frankish kings.
4. Sacred Devotion: Candlelit night vigils, fasting on bread and water, and unshakable trust in the Most Holy Name of Jesus.
5. Scripture Witness: "At the name of Jesus every knee should bend, in heaven and on earth." (Philippians 2:10)

Closing Prayer:
St. Genevieve of Paris, patroness of Paris and peace in calamity, pray for us. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#SaintOfTheDay #StGenevieve #HolyNameOfJesus #January3 #CatholicSaints #SoulSanctum`,
});
registerStandaloneReelRoutes({
  slug: '01-03-holy-name-of-jesus-reel',
  mp4Name: '01-03-holy-name-of-jesus-reel.mp4',
  posterName: '01-03-holy-name-of-jesus-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-03-Most-Holy-Name-of-Jesus-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-03-Most-Holy-Name-of-Jesus-Cover.jpg',
  pageTitle: 'January 3 — The Most Holy Name of Jesus (2-Minute Reel) | Saint of the Day',
  eyebrow: 'Saint of the Day Series • January 3 • 2-Minute Vertical 9:16 HD (1080×1920)',
  heading: 'January 3 — The Most Holy Name of Jesus',
  summaryHtml: 'Two-minute vertical HD reel with six bespoke story-driven paintings celebrating the <strong>Memorial of the Most Holy Name of Jesus</strong>: <strong>(1) Origin</strong> of <em>Yeshua</em> (“God saves”) revealed by Archangel Gabriel, <strong>(2) Turning Point</strong> on the Eighth Day of Christ’s Naming &amp; Circumcision, <strong>(3) Spiritual Highlights</strong> of St. Bernardine of Siena reconciling warring cities with the golden <em>IHS</em> tablet, <strong>(4) Sacred Devotion</strong> through the Jesus Prayer and Litany of the Holy Name, <strong>(5) Sacred Scripture</strong> (Philippians 2:9–10), and <strong>(6) Closing Prayer</strong> underscored by <strong>Gabriel Fauré’s <em>Cantique de Jean Racine</em></strong>.',
  mp4Label: 'Download 2-Min Reel MP4 (1080×1920 • 2m 11s • 8.9 MB)',
  ver: 1,
  backHref: '/saint-of-the-day-reels',
  backLabel: 'All 366 Days (Jan 1 – Dec 31)',
  caption: `January 3 — The Most Holy Name of Jesus

1. Origin: Before His birth in Bethlehem, Archangel Gabriel revealed the sacred name Yeshua—"God saves"—to Mary and to Joseph in a dream (Matthew 1:21).
2. Turning Point: Eight days after the Nativity, Mary and Joseph bestowed the Name of Jesus upon the newborn Child as He shed the first drops of His Precious Blood.
3. Spiritual Highlights: In fifteenth-century Italy, St. Bernardine of Siena held aloft the golden IHS sunburst tablet, leading warring factions to lay down their swords and kneel in peace.
4. Sacred Devotion: Bowing the head at His Name and breathing the ancient Jesus Prayer—"Lord Jesus Christ, Son of God, have mercy on me, a sinner."
5. Sacred Scripture: "At the name of Jesus every knee should bend, in heaven and on earth and under the earth." (Philippians 2:9–10)

Closing Prayer:
Most Holy Name of Jesus, light of the world and refuge of all who call upon You, have mercy on us. Amen.

Music: Gabriel Fauré — Cantique de Jean Racine

#HolyNameOfJesus #MostHolyNameOfJesus #January3 #Yeshua #IHS #JesusPrayer #StBernardineOfSiena #CatholicFaith #SoulSanctum`,
});
app.get('/saint-of-the-day-01-03', (_req, res) => res.redirect(302, '/01-03-holy-name-of-jesus-reel'));
app.get('/holy-name-of-jesus-reel', (_req, res) => res.redirect(302, '/01-03-holy-name-of-jesus-reel'));
app.get('/name-of-jesus-reel', (_req, res) => res.redirect(302, '/01-03-holy-name-of-jesus-reel'));

registerStandaloneReelRoutes({
  slug: '01-04-elizabeth-ann-seton-reel',
  mp4Name: '01-04-elizabeth-ann-seton-reel.mp4',
  posterName: '01-04-elizabeth-ann-seton-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-04-St-Elizabeth-Ann-Seton-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-04-St-Elizabeth-Ann-Seton-Cover.jpg',
  pageTitle: 'January 4 — St. Elizabeth Ann Seton (2-Minute Reel) | Saint of the Day',
  eyebrow: 'Saint of the Day Series • January 4 • 2-Minute Vertical 9:16 HD (1080×1920)',
  heading: 'January 4 — St. Elizabeth Ann Seton',
  summaryHtml: 'Two-minute vertical HD reel honoring <strong>St. Elizabeth Ann Seton</strong>, first native-born American saint: <strong>(1) Life Story</strong> as New York wife and mother of five, <strong>(2) Turning Point</strong> encountering the Real Presence in Italy after widowhood, <strong>(3) Spiritual Highlights</strong> founding the Sisters of Charity and American Catholic parochial schools in Emmitsburg, <strong>(4) Sacred Devotion</strong> to the Eucharist and Divine Providence, <strong>(5) Quotation</strong>, and <strong>(6) Closing Prayer</strong> underscored by <strong>J.S. Bach’s <em>Jesu, Joy of Man’s Desiring</em></strong>.',
  mp4Label: 'Download 2-Min Reel MP4 (1080×1920 • 1m 55s • 7.2 MB)',
  ver: 2,
  backHref: '/saint-of-the-day-reels',
  backLabel: 'All 366 Days (Jan 1 – Dec 31)',
  caption: `January 4 — St. Elizabeth Ann Seton (First U.S.-Born Saint)

1. Life Story: Born in New York in 1774, devoted wife and mother of five children.
2. Turning Point: Widowed in Italy at twenty-nine, she encountered Christ truly present in the Blessed Sacrament and entered the Catholic Church in 1805.
3. Spiritual Highlights: Founded the Sisters of Charity of St. Joseph in Emmitsburg, Maryland (1809), pioneering the American Catholic parochial school system.
4. Sacred Devotion: Daily Holy Communion and joyful surrender to God's Providence amid grief and loss.
5. Quotation: "Live simply, so that all may simply live; hazard yet forward in God's providence."

Closing Prayer:
St. Elizabeth Ann Seton, patroness of Catholic schools and widows, pray for us. Amen.

Music: J.S. Bach — Jesu, Joy of Man's Desiring (Instrumental)

#SaintOfTheDay #StElizabethAnnSeton #MotherSeton #January4 #AmericanSaints #CatholicSchools #SoulSanctum`,
});
app.get('/saint-of-the-day-01-04', (_req, res) => res.redirect(302, '/01-04-elizabeth-ann-seton-reel'));

registerStandaloneReelRoutes({
  slug: '01-05-john-neumann-reel',
  mp4Name: '01-05-john-neumann-reel.mp4',
  posterName: '01-05-john-neumann-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-05-St-John-Neumann-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-05-St-John-Neumann-Cover.jpg',
  pageTitle: 'January 5 — St. John Neumann (2-Minute Reel) | Saint of the Day',
  eyebrow: 'Saint of the Day Series • January 5 • 2-Minute Vertical 9:16 HD (1080×1920)',
  heading: 'January 5 — St. John Neumann',
  summaryHtml: 'Two-minute vertical HD reel honoring <strong>St. John Neumann</strong>, Redemptorist missionary and fourth Bishop of Philadelphia: <strong>(1) Life Story</strong> from Bohemia to New York with one dollar, <strong>(2) Turning Point</strong> ministering near Niagara Falls and professing Redemptorist vows, <strong>(3) Spiritual Highlights</strong> building 80+ churches and nearly 100 schools, <strong>(4) Sacred Devotion</strong> introducing the Forty Hours Eucharistic Devotion, <strong>(5) Quotation</strong>, and <strong>(6) Closing Prayer</strong> underscored by <strong>César Franck’s <em>Panis Angelicus</em></strong>.',
  mp4Label: 'Download 2-Min Reel MP4 (1080×1920 • 1m 57s • 7.8 MB)',
  ver: 1,
  backHref: '/saint-of-the-day-reels',
  backLabel: 'All 366 Days (Jan 1 – Dec 31)',
  caption: `January 5 — St. John Neumann (Redemptorist Bishop of Philadelphia)

1. Life Story: Born in Bohemia in 1811, arriving alone in New York with one dollar to serve overlooked immigrants.
2. Turning Point: After four exhausting years trekking frontier trails near Niagara Falls, he became the first Redemptorist to profess vows in the United States (1840).
3. Spiritual Highlights: As Bishop of Philadelphia, he established the first diocesan Catholic school system in America, expanding schools from two to nearly one hundred and building over eighty churches.
4. Sacred Devotion: Introducing the Forty Hours Eucharistic Adoration across his diocese, praying late into the night before the Monstrance.
5. Quotation: "Everyone who breathes has a mission, has a work entrusted by God."

Closing Prayer:
St. John Neumann, patron of immigrants and Catholic education, pray for us. Amen.

Music: César Franck — Panis Angelicus

#SaintOfTheDay #StJohnNeumann #January5 #FortyHours #CatholicEducation #CatholicSaints #SoulSanctum`,
});
app.get('/saint-of-the-day-01-05', (_req, res) => res.redirect(302, '/01-05-john-neumann-reel'));

registerStandaloneReelRoutes({
  slug: '01-06-andre-bessette-reel',
  mp4Name: '01-06-andre-bessette-reel.mp4',
  posterName: '01-06-andre-bessette-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-06-St-Andre-Bessette-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-06-St-Andre-Bessette-Cover.jpg',
  pageTitle: 'January 6 — St. André Bessette (2-Minute Reel) | Saint of the Day',
  eyebrow: 'Saint of the Day Series • January 6 • 2-Minute Vertical 9:16 HD (1080×1920)',
  heading: 'January 6 — St. André Bessette',
  summaryHtml: 'Two-minute vertical HD reel honoring <strong>St. André Bessette</strong> alongside the <strong>Epiphany of the Lord</strong>: <strong>(1) Life Story</strong> as a frail Quebec orphan entering Holy Cross, <strong>(2) Turning Point</strong> serving forty years as college doorkeeper in Montreal, <strong>(3) Spiritual Highlights</strong> of miraculous healings and Saint Joseph’s Oratory atop Mount Royal, <strong>(4) Sacred Devotion</strong> to St. Joseph, <strong>(5) Quotation</strong> on “the smallest brushes,” and <strong>(6) Closing Prayer</strong> underscored by <strong>W.A. Mozart’s <em>Ave Verum Corpus</em></strong>.',
  mp4Label: 'Download 2-Min Reel MP4 (1080×1920 • 1m 55s • 8.4 MB)',
  ver: 1,
  backHref: '/saint-of-the-day-reels',
  backLabel: 'All 366 Days (Jan 1 – Dec 31)',
  caption: `January 6 — St. André Bessette (Wonderworker of Montreal • Epiphany)

1. Life Story: Born in Quebec in 1845, orphaned at twelve and frail in health, yet mighty in faith.
2. Turning Point: Sent to Holy Cross with his pastor's prophetic note—"I am sending you a saint"—he spent forty years as humble college doorkeeper in Montreal.
3. Spiritual Highlights: Thousands climbed Mount Royal seeking healing through St. Joseph's intercession; hundreds of crutches still line Saint Joseph's Oratory.
4. Sacred Devotion: Childlike devotion to St. Joseph and quiet nighttime prayer facing Mount Royal.
5. Quotation: "It is with the smallest brushes that the artist paints the most exquisitely beautiful pictures."

Closing Prayer:
St. André Bessette, patron of caregivers, orphans, and the sick, pray for us. Amen.

Music: W.A. Mozart — Ave Verum Corpus (K. 618)

#SaintOfTheDay #StAndreBessette #StJosephsOratory #Epiphany #January6 #CatholicSaints #SoulSanctum`,
});
app.get('/saint-of-the-day-01-06', (_req, res) => res.redirect(302, '/01-06-andre-bessette-reel'));

registerStandaloneReelRoutes({
  slug: '01-07-raymond-penafort-reel',
  mp4Name: '01-07-raymond-penafort-reel.mp4',
  posterName: '01-07-raymond-penafort-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-07-St-Raymond-of-Penafort-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Saint-of-the-Day-01-07-St-Raymond-of-Penafort-Cover.jpg',
  pageTitle: 'January 7 — St. Raymond of Peñafort (2-Minute Reel) | Saint of the Day',
  eyebrow: 'Saint of the Day Series • January 7 • 2-Minute Vertical 9:16 HD (1080×1920)',
  heading: 'January 7 — St. Raymond of Peñafort',
  summaryHtml: 'Two-minute vertical HD reel honoring <strong>St. Raymond of Peñafort</strong>, Dominican jurist and patron of canon lawyers: <strong>(1) Life Story</strong> in Barcelona and Bologna, <strong>(2) Turning Point</strong> taking the Dominican habit at age forty-seven, <strong>(3) Spiritual Highlights</strong> codifying Canon Law, co-founding the Mercedarians, and inspiring St. Thomas Aquinas’s <em>Summa Contra Gentiles</em>, <strong>(4) Sacred Devotion</strong> to the Sacrament of Reconciliation, <strong>(5) Quotation</strong>, and <strong>(6) Closing Prayer</strong> underscored by <strong>J.S. Bach’s <em>Air on the G String</em></strong>.',
  mp4Label: 'Download 2-Min Reel MP4 (1080×1920 • 1m 52s • 8.2 MB)',
  ver: 1,
  backHref: '/saint-of-the-day-reels',
  backLabel: 'All 366 Days (Jan 1 – Dec 31)',
  caption: `January 7 — St. Raymond of Peñafort (Dominican Master & Patron of Canon Lawyers)

1. Life Story: Born near Barcelona around 1175, brilliant jurist teaching in Barcelona and Bologna without charging fees to the poor.
2. Turning Point: At forty-seven, he surrendered wealth and prestige to receive the Dominican habit and obey in humble silence.
3. Spiritual Highlights: Compiled five authoritative books of Canon Law for Pope Gregory IX, co-founded the Mercedarians to ransom captives, and urged St. Thomas Aquinas to write the Summa Contra Gentiles.
4. Sacred Devotion: Pastoral mercy in the Sacrament of Reconciliation, teaching that Church law exists solely to heal souls.
5. Quotation: "Look upon Jesus, the author and preserver of faith, who in sinlessness suffered for us."

Closing Prayer:
St. Raymond of Peñafort, patron of canon lawyers and mariners, pray for us. Amen.

Music: J.S. Bach — Air on the G String (BWV 1068)

#SaintOfTheDay #StRaymondOfPenafort #Dominicans #January7 #CatholicSaints #SoulSanctum`,
});
app.get('/saint-of-the-day-01-07', (_req, res) => res.redirect(302, '/01-07-raymond-penafort-reel'));

registerStandaloneReelRoutes({
  slug: 'blessed-christmas-reel',
  mp4Name: 'blessed-christmas-bouguereau-reel.mp4',
  posterName: 'blessed-christmas-bouguereau-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Blessed-Christmas-Greeting-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Blessed-Christmas-Greeting-Cover.jpg',
  pageTitle: 'A Blessed Christmas — 30-Second Nativity Greeting Reel | Soul Sanctum',
  eyebrow: 'The Nativity of the Lord • 30-Second Vertical 9:16 HD (1080×1920)',
  heading: 'A Blessed Christmas',
  summaryHtml: 'A contemplative 30-second Christmas greeting reel featuring <strong>William-Adolphe Bouguereau’s <em>Song of the Angels</em> (1881)</strong>, the Nativity reflection on the greatest gift wrapped in swaddling clothes, <strong>Isaiah 9:6 (ESV-CE)</strong>, and <strong>J.S. Bach’s <em>Jesu, Joy of Man’s Desiring</em></strong>.',
  mp4Label: 'Download 30-Sec Christmas Reel MP4 (1080×1920 • 30s • 3.5 MB)',
  ver: 2,
  backHref: '/saint-of-the-day-reels',
  backLabel: 'Saint of the Day Reels',
  caption: `The greatest gift will not be wrapped in fancy paper but in swaddling clothes, lying not under a tree lit by mesmerizing lights but in a manger illumined by a guiding star. A blessed Christmas.

“For to us a child is born,
to us a son is given;”
— English Standard Version Catholic Edition (Augustine Institute, 2019), Is 9:5–6.

Artwork: William-Adolphe Bouguereau — Song of the Angels (1881)
Music: J.S. Bach — Jesu, Joy of Man's Desiring (Instrumental)

#BlessedChristmas #MerryChristmas #NativityOfTheLord #Isaiah9 #Bouguereau #SongOfTheAngels #CatholicChristmas #SoulSanctum`,
});
app.get('/christmas-greeting-reel', (_req, res) => res.redirect(302, '/blessed-christmas-reel'));
app.get('/blessed-christmas-bouguereau-reel', (_req, res) => res.redirect(302, '/blessed-christmas-reel'));

app.get('/saint-of-the-day-reels', (req, res) => {
  const esc = (s: string) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const MONTHS = [
    { num: 1, name: 'January', short: 'Jan', days: 31 },
    { num: 2, name: 'February', short: 'Feb', days: 29 },
    { num: 3, name: 'March', short: 'Mar', days: 31 },
    { num: 4, name: 'April', short: 'Apr', days: 30 },
    { num: 5, name: 'May', short: 'May', days: 31 },
    { num: 6, name: 'June', short: 'Jun', days: 30 },
    { num: 7, name: 'July', short: 'Jul', days: 31 },
    { num: 8, name: 'August', short: 'Aug', days: 31 },
    { num: 9, name: 'September', short: 'Sep', days: 30 },
    { num: 10, name: 'October', short: 'Oct', days: 31 },
    { num: 11, name: 'November', short: 'Nov', days: 30 },
    { num: 12, name: 'December', short: 'Dec', days: 31 },
  ];

  const RENDERED_REELS: Record<string, {
    slug: string;
    mp4File: string;
    poster: string;
    meta: string;
    music: string;
    beats?: {
      lifeStory: string;
      turningPoint: string;
      highlights: string;
      devotion: string;
      quote: string;
      closingPrayer: string;
    };
  }> = {
    '01-01': {
      slug: '01-01-mary-mother-of-god-reel',
      mp4File: '01-01-mary-mother-of-god-reel.mp4',
      poster: '/downloads/01-01-mary-mother-of-god-poster.jpg?v=3',
      meta: '2m 01s • 8.7 MB',
      music: 'Ave Maria (Aaron Neville)',
      beats: {
        lifeStory: 'Raised in humble obscurity in Nazareth of Galilee, a daughter of Israel steeped in the Psalms and Prophets, Mary awaited the Messiah in purity of heart.',
        turningPoint: 'At the Annunciation, she answered the Archangel Gabriel with her fearless Fiat: “Let it be done to me according to your word.”',
        highlights: 'From Bethlehem to Calvary and Pentecost she walked in faith; in 431 AD the Council of Ephesus solemnly proclaimed her Theotokos, Mother of God.',
        devotion: 'Meditating on the Gospel mysteries in the Most Holy Rosary, consecrating families to her Immaculate Heart, and invoking her as Queen of Peace.',
        quote: '“Mary kept all these things, reflecting on them in her heart.” (Luke 2:19)',
        closingPrayer: 'Holy Mary, Mother of God, patroness of the Universal Church and world peace, pray for us. Amen.',
      },
    },
    '01-02': {
      slug: '01-02-basil-gregory-reel',
      mp4File: '01-02-basil-gregory-reel.mp4',
      poster: '/downloads/01-02-basil-gregory-poster.jpg?v=2',
      meta: '2m 03s • 8.5 MB',
      music: 'William Byrd — Ave Verum Corpus',
      beats: {
        lifeStory: 'Born around 329 in Cappadocia, Basil and Gregory met as students in Athens and forged a spiritual brotherhood rooted solely in love for Christ.',
        turningPoint: 'Leaving secular careers for monastic solitude, they were called as bishops to defend the Nicene Creed fearlessly before Emperor Valens.',
        highlights: 'Gregory earned the title “The Theologian” for his Five Orations on the Trinity; Basil founded the Basiliad hospital city for lepers and the poor.',
        devotion: 'Eastern monastic rule and unceasing liturgical praise uniting contemplation with generous mercy.',
        quote: '“The bread which you do not use is the bread of the hungry.” — St. Basil the Great',
        closingPrayer: 'Sts. Basil and Gregory, patrons of theologians and monasticism, pray for us. Amen.',
      },
    },
    '01-03': {
      slug: '01-03-holy-name-of-jesus-reel',
      mp4File: '01-03-holy-name-of-jesus-reel.mp4',
      poster: '/downloads/01-03-holy-name-of-jesus-poster.jpg?v=1',
      meta: '2m 11s • 8.9 MB',
      music: 'Gabriel Fauré — Cantique de Jean Racine',
      beats: {
        lifeStory: 'Before His birth in Bethlehem, Archangel Gabriel revealed the sacred name Yeshua—“God saves”—to Mary and to Joseph in a dream.',
        turningPoint: 'Eight days after Christmas, Mary and Joseph bestowed the Name of Jesus upon the newborn Child as He shed the first drops of His Precious Blood.',
        highlights: 'In 15th-century Italy, St. Bernardine of Siena held aloft the golden IHS sunburst tablet, leading warring factions to lay down their swords in peace.',
        devotion: 'Bowing the head at His Name and breathing the ancient Jesus Prayer: “Lord Jesus Christ, Son of God, have mercy on me, a sinner.”',
        quote: '“At the name of Jesus every knee should bend, in heaven and on earth and under the earth.” (Philippians 2:9–10)',
        closingPrayer: 'Most Holy Name of Jesus, light of the world and refuge of all who call upon You, have mercy on us. Amen.',
      },
    },
    '01-04': {
      slug: '01-04-elizabeth-ann-seton-reel',
      mp4File: '01-04-elizabeth-ann-seton-reel.mp4',
      poster: '/downloads/01-04-elizabeth-ann-seton-poster.jpg?v=2',
      meta: '1m 55s • 7.2 MB',
      music: 'J.S. Bach — Jesu, Joy of Man’s Desiring',
      beats: {
        lifeStory: 'Born in New York in 1774, Elizabeth married William Seton and joyfully raised five young children before sorrow struck.',
        turningPoint: 'Widowed in Italy at twenty-nine, she encountered Christ truly present in the Blessed Sacrament and entered the Catholic Church in 1805.',
        highlights: 'In 1809 she founded the Sisters of Charity of St. Joseph in Emmitsburg, Maryland, pioneering American Catholic parochial schools.',
        devotion: 'Daily Holy Communion and joyful abandonment to God’s Providence through poverty and grief.',
        quote: '“Live simply, so that all may simply live; hazard yet forward in God’s providence.”',
        closingPrayer: 'St. Elizabeth Ann Seton, patroness of Catholic schools and widows, pray for us. Amen.',
      },
    },
    '01-05': {
      slug: '01-05-john-neumann-reel',
      mp4File: '01-05-john-neumann-reel.mp4',
      poster: '/downloads/01-05-john-neumann-poster.jpg?v=1',
      meta: '1m 57s • 7.8 MB',
      music: 'César Franck — Panis Angelicus',
      beats: {
        lifeStory: 'Born in Bohemia in 1811, young John sailed alone to New York with one dollar in his pocket to serve overlooked immigrants.',
        turningPoint: 'After four exhausting years trekking frontier trails near Niagara Falls, he became the first Redemptorist to profess vows in the United States.',
        highlights: 'As Bishop of Philadelphia, he established the first diocesan Catholic school system, growing schools from two to nearly one hundred and building over eighty churches.',
        devotion: 'Introducing the Forty Hours Eucharistic Adoration across his diocese, praying late into the night before the Monstrance.',
        quote: '“Everyone who breathes has a mission, has a work entrusted by God.”',
        closingPrayer: 'St. John Neumann, patron of immigrants and Catholic education, pray for us. Amen.',
      },
    },
    '01-06': {
      slug: '01-06-andre-bessette-reel',
      mp4File: '01-06-andre-bessette-reel.mp4',
      poster: '/downloads/01-06-andre-bessette-poster.jpg?v=1',
      meta: '1m 55s • 8.4 MB',
      music: 'W.A. Mozart — Ave Verum Corpus',
      beats: {
        lifeStory: 'Born in Quebec in 1845, orphaned at twelve and frail in health, Alfred Bessette sought admission to the Congregation of Holy Cross.',
        turningPoint: 'Sent with his pastor’s prophetic note—“I am sending you a saint”—Brother André spent forty years as college doorkeeper in Montreal.',
        highlights: 'Thousands climbed Mount Royal seeking healing through St. Joseph’s intercession; hundreds of crutches still line Saint Joseph’s Oratory.',
        devotion: 'Childlike devotion to St. Joseph, praying through nights of silence until the great basilica rose in stone.',
        quote: '“It is with the smallest brushes that the artist paints the most exquisitely beautiful pictures.”',
        closingPrayer: 'St. André Bessette, patron of caregivers, orphans, and the sick, pray for us. Amen.',
      },
    },
    '01-07': {
      slug: '01-07-raymond-penafort-reel',
      mp4File: '01-07-raymond-penafort-reel.mp4',
      poster: '/downloads/01-07-raymond-penafort-poster.jpg?v=1',
      meta: '1m 52s • 8.2 MB',
      music: 'J.S. Bach — Air on the G String',
      beats: {
        lifeStory: 'Born near Barcelona around 1175, Raymond shone as a brilliant jurist teaching in Barcelona and Bologna without charging fees to the poor.',
        turningPoint: 'At forty-seven, he surrendered wealth and prestige to receive the Dominican habit and obey his prior in humble silence.',
        highlights: 'Compiled five authoritative books of Canon Law for Pope Gregory IX, co-founded the Mercedarians, and urged St. Thomas Aquinas to compose the Summa Contra Gentiles.',
        devotion: 'Pastoral mercy in the Sacrament of Reconciliation, teaching that every Church law exists solely to heal souls.',
        quote: '“Look upon Jesus, the author and preserver of faith, who in sinlessness suffered for us.”',
        closingPrayer: 'St. Raymond of Peñafort, patron of canon lawyers and mariners, pray for us. Amen.',
      },
    },
  };

  function buildTemplateBeats(month: number, day: number) {
    const key = `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const saint = getSaintForDate(month, day);
    const rendered = RENDERED_REELS[key];
    const hasMp4 = rendered && (
      fs.existsSync(path.resolve(__dirname, 'public', 'downloads', rendered.mp4File)) ||
      fs.existsSync(path.resolve(__dirname, 'dist', 'downloads', rendered.mp4File))
    );

    const cleanBio = saint.biography
      .replace(/^From Butler's Lives of the Saints[^:]*:\s*/i, '')
      .trim();
    const sentences = cleanBio.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()).filter(Boolean) || [cleanBio];
    const firstPart = sentences[0] || cleanBio;
    const secondPart = sentences[1] || sentences[0] || cleanBio;
    const thirdPart = sentences.slice(2).join(' ') || sentences[sentences.length - 1] || cleanBio;

    const patronageList = (saint.patronage && saint.patronage.length ? saint.patronage : ['the Faithful', 'Peace'])
      .slice(0, 2)
      .join(' and ');
    const symbolsList = (saint.symbols && saint.symbols.length ? saint.symbols : ['Daily Prayer', 'Sacred Scripture'])
      .slice(0, 2)
      .join(' and ');

    const isFemale = /virgin|abbess|widow|mother|queen|martyr.*sister|nun|foundress|mystic|female/i.test(saint.title)
      || /^(?:St\.\s+(?:Mary|Agnes|Agatha|Brigid|Catherine|Clare|Colette|Eulalia|Genevieve|Josephine|Juliana|Katharine|Margaret|Marguerite|Marianne|Monica|Scholastica|Teresa|Walburga|Angela|Hyacintha|Apollonia|Lucy|Cecilia|Rose|Elizabeth|Joan|Faustina|Bernadette|Hildegard|Edith|Gianna|Kateri))/i.test(saint.name);

    const shortPrayerName = saint.name
      .replace(/\s*\([^)]*\)/g, '')
      .replace(/^The\s+/i, '')
      .trim();
    const prayerPrefix = /^(?:St\.|Sts\.|Pope St\.|Blessed|Mary)/i.test(shortPrayerName) ? shortPrayerName : `St. ${shortPrayerName}`;
    const defaultClosing = `${prayerPrefix}, ${isFemale ? 'patroness' : 'patron'} of ${patronageList}, pray for us. Amen.`;

    const beats = (rendered && rendered.beats) || {
      lifeStory: `${firstPart} (${saint.birthYear}–${saint.deathYear})`,
      turningPoint: secondPart,
      highlights: `${thirdPart}${saint.canonization ? ` ${saint.canonization}.` : ''}`,
      devotion: `Embracing a life of prayer marked by ${symbolsList}, lifting every daily cross to Christ in fidelity to ${saint.title}.`,
      quote: `“${saint.quote.text}” — ${saint.quote.source}`,
      closingPrayer: defaultClosing,
    };

    const portraitPath = `/images/saints/calendar/${key}.jpg`;
    const fallbackPortrait = saint.imageUrl || '/images/saints/calendar/01-01.jpg';

    return {
      key,
      month,
      day,
      feastDate: saint.feastDate,
      name: saint.name,
      title: saint.title,
      patronage: saint.patronage,
      liturgicalColor: saint.liturgicalColor,
      portrait: hasMp4 && rendered ? rendered.poster : portraitPath,
      fallbackPortrait,
      hasMp4: Boolean(hasMp4),
      rendered: hasMp4 ? rendered : null,
      beats,
    };
  }

  const requestedMonth = parseInt(String(req.query.month || '1'), 10);
  const activeMonth = Number.isFinite(requestedMonth) && requestedMonth >= 1 && requestedMonth <= 12 ? requestedMonth : 1;
  const onlyRendered = String(req.query.rendered || '') === '1';

  const allEntries: ReturnType<typeof buildTemplateBeats>[] = [];
  for (const m of MONTHS) {
    for (let d = 1; d <= m.days; d++) {
      allEntries.push(buildTemplateBeats(m.num, d));
    }
  }

  const renderedCount = allEntries.filter((e) => e.hasMp4).length;
  const visibleEntries = onlyRendered
    ? allEntries.filter((e) => e.hasMp4)
    : allEntries.filter((e) => e.month === activeMonth);

  const monthTabsHtml = MONTHS.map((m) => {
    const isActive = !onlyRendered && m.num === activeMonth;
    return `<a class="tab ${isActive ? 'active' : ''}" href="/saint-of-the-day-reels?month=${m.num}">${m.short} <span class="cnt">${m.days}</span></a>`;
  }).join('');

  const cardsHtml = visibleEntries.map((item) => {
    const statusBadge = item.hasMp4
      ? `<span class="badge ready">2-Min HD Reel Ready • ${esc(item.rendered!.meta)}</span>`
      : `<span class="badge template">6-Part Template Ready</span>`;
    const actionButtons = item.hasMp4
      ? `<a class="btn primary" href="/${item.rendered!.slug}">Watch 2-Min Reel &amp; Caption</a>
         <a class="btn" href="/downloads/${item.rendered!.mp4File}?download=1">Download MP4 (${esc(item.rendered!.meta)})</a>`
      : `<button type="button" class="btn script-btn" onclick="toggleScript(this)">View 2-Min 6-Part Script</button>`;

    return `
    <article class="card ${item.hasMp4 ? 'is-ready' : ''}" data-key="${item.key}">
      <div class="media-wrap ${item.hasMp4 ? 'ratio-9-16' : 'ratio-3-4'}">
        ${item.hasMp4 ? `<a href="/${item.rendered!.slug}" class="media-link">` : ''}
        <img src="${esc(item.portrait)}" onerror="this.onerror=null;this.src='${esc(item.fallbackPortrait)}'" alt="${esc(item.name)}" loading="lazy" />
        ${item.hasMp4 ? `</a>` : ''}
        <div class="date-pill">${esc(item.feastDate)}</div>
      </div>
      <div class="meta">
        <div class="badge-row">${statusBadge}</div>
        <h2>${esc(item.name)}</h2>
        <p class="title-line">${esc(item.title)}</p>
        <p class="patron-line"><strong>Patronage:</strong> ${esc(item.patronage.join(', '))}</p>
        <p class="quote">${esc(item.beats.quote)}</p>
        <div class="script-drawer" ${item.hasMp4 ? '' : 'hidden'}>
          <div class="beat"><span>01 • Life Story</span><p>${esc(item.beats.lifeStory)}</p></div>
          <div class="beat"><span>02 • Turning Point</span><p>${esc(item.beats.turningPoint)}</p></div>
          <div class="beat"><span>03 • Spiritual Highlights</span><p>${esc(item.beats.highlights)}</p></div>
          <div class="beat"><span>04 • Sacred Devotion</span><p>${esc(item.beats.devotion)}</p></div>
          <div class="beat"><span>05 • Quotation</span><p><em>${esc(item.beats.quote)}</em></p></div>
          <div class="beat prayer-beat"><span>06 • Closing Prayer</span><p>“${esc(item.beats.closingPrayer)}”</p></div>
        </div>
        <div class="actions">
          ${actionButtons}
        </div>
      </div>
    </article>`;
  }).join('');

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  res.send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Saint of the Day Reels (January 1 – December 31) | Soul Sanctum</title>
<style>
  *{box-sizing:border-box;}
  body{margin:0;background:#0b0a08;color:#f3ede0;font-family:Georgia,serif;padding:34px 20px 72px;}
  .wrap{max-width:1240px;margin:0 auto;}
  header{text-align:center;margin-bottom:28px;border-bottom:1px solid #4e3f23;padding-bottom:24px;}
  .eyebrow{letter-spacing:3px;text-transform:uppercase;font-size:12px;color:#d4b270;margin-bottom:10px;}
  h1{margin:0 0 10px;font-size:clamp(26px,4vw,42px);color:#fff;font-weight:700;}
  .lead{max-width:780px;margin:0 auto 18px;color:#cfc4ae;line-height:1.6;font-size:15.5px;}
  .template-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin:18px auto 20px;max-width:1080px;text-align:left;}
  .t-step{background:#14110c;border:1px solid #45381f;border-radius:8px;padding:10px 12px;}
  .t-step strong{display:block;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#d8b97a;font-family:system-ui,sans-serif;margin-bottom:3px;}
  .t-step span{font-size:12.5px;color:#e8dfd0;line-height:1.35;display:block;}
  .nav-pills{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px;}
  .pill-link{text-decoration:none;padding:8px 13px;border-radius:6px;font-size:12.5px;font-family:system-ui,sans-serif;border:1px solid #6b562e;color:#f3ede0;background:#14110c;}
  .pill-link.gold{background:#b49352;color:#0b0a08;font-weight:700;border-color:#b49352;}
  .controls{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin:22px 0 28px;}
  .tab{text-decoration:none;padding:8px 12px;border-radius:6px;font-size:13px;font-family:system-ui,sans-serif;border:1px solid #4e3f23;color:#d9ceb8;background:#13100c;}
  .tab .cnt{opacity:0.6;font-size:11px;margin-left:3px;}
  .tab.active{background:#b49352;color:#0b0a08;font-weight:700;border-color:#b49352;}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:22px;}
  .card{background:#12100c;border:1px solid #4e3f23;border-radius:10px;overflow:hidden;display:flex;flex-direction:column;}
  .card.is-ready{border-color:#b49352;box-shadow:0 0 0 1px rgba(180,147,82,0.3);}
  .media-wrap{position:relative;background:#090806;overflow:hidden;}
  .media-wrap.ratio-9-16{aspect-ratio:9/16;}
  .media-wrap.ratio-3-4{aspect-ratio:4/5;}
  .media-link{display:block;width:100%;height:100%;}
  .media-wrap img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block;}
  .date-pill{position:absolute;top:10px;left:10px;background:rgba(11,10,8,0.88);border:1px solid #7c6538;color:#e5c88a;padding:4px 9px;border-radius:5px;font-size:11.5px;font-family:system-ui,sans-serif;letter-spacing:0.6px;text-transform:uppercase;}
  .meta{padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1;}
  .badge{display:inline-block;padding:3px 8px;border-radius:4px;font-size:11px;font-family:system-ui,sans-serif;letter-spacing:0.5px;text-transform:uppercase;}
  .badge.ready{background:#b49352;color:#0b0a08;font-weight:700;}
  .badge.template{background:#1d1912;color:#d4b270;border:1px solid #4e3f23;}
  .meta h2{margin:0;font-size:19px;color:#fff;line-height:1.25;}
  .title-line{margin:0;font-size:13.5px;color:#d4b270;line-height:1.35;}
  .patron-line{margin:0;font-size:12.5px;color:#c9bea8;line-height:1.4;font-family:system-ui,sans-serif;}
  .quote{margin:4px 0 0;font-size:14px;font-style:italic;color:#f3ede0;line-height:1.45;border-left:2px solid #7c6538;padding-left:10px;}
  .script-drawer{margin-top:8px;border-top:1px solid #352b18;padding-top:10px;display:flex;flex-direction:column;gap:8px;}
  .script-drawer[hidden]{display:none;}
  .beat span{display:block;font-size:10.5px;letter-spacing:1.1px;text-transform:uppercase;color:#d4b270;font-family:system-ui,sans-serif;margin-bottom:2px;}
  .beat p{margin:0;font-size:12.5px;color:#ded4c2;line-height:1.45;}
  .prayer-beat p{color:#f6ebd4;font-style:italic;}
  .actions{margin-top:auto;padding-top:12px;display:flex;flex-direction:column;gap:8px;}
  .btn{text-decoration:none;text-align:center;padding:10px 12px;border-radius:6px;font-size:13px;font-family:system-ui,sans-serif;border:1px solid #7c6538;color:#f3ede0;background:transparent;cursor:pointer;}
  .btn.primary{background:#b49352;color:#0b0a08;font-weight:700;border-color:#b49352;}
  .script-btn:hover{background:#1b1711;}
</style></head><body><div class="wrap">
<header>
  <div class="eyebrow">Soul Sanctum 365-Day Series • Two-Minute Vertical 9:16 HD Reels (Jan 1 – Dec 31)</div>
  <h1>Saint of the Day Reels (January 1 – December 31)</h1>
  <p class="lead">A unified two-minute liturgical reel template covering all 366 feast days of the year—paired with museum portraits, serene classical sacred music, and the closing patron prayer.</p>
  <div class="template-strip">
    <div class="t-step"><strong>01 • Life Story</strong><span>Origins, early grace &amp; calling</span></div>
    <div class="t-step"><strong>02 • Turning Point</strong><span>Conversion, trial, or fiat</span></div>
    <div class="t-step"><strong>03 • Spiritual Highlights</strong><span>Miracles, witness &amp; legacy</span></div>
    <div class="t-step"><strong>04 • Sacred Devotion</strong><span>Special devotion of the saint</span></div>
    <div class="t-step"><strong>05 • Saint’s Quotation</strong><span>Key quote &amp; reflection</span></div>
    <div class="t-step"><strong>06 • Closing Prayer</strong><span>“St. ___, patron of ___, pray for us.”</span></div>
  </div>
  <div class="nav-pills">
    <a class="pill-link gold" href="/01-01-mary-mother-of-god-reel">Watch Inaugural Jan 1 Reel (2m 01s)</a>
    <a class="pill-link" href="/saint-of-the-day-reels?rendered=1">Rendered Reels (${renderedCount} / 366)</a>
    <a class="pill-link" href="javascript:jumpToday()">Jump to Today’s Saint</a>
    <a class="pill-link" href="/this-day-in-catholic-history-reels">This Day in Catholic History (366 Days)</a>
    <a class="pill-link" href="/eucharistic-miracles-reels">Eucharistic Miracles</a>
    <a class="pill-link" href="/saint-quotes-reels">Wisdom of the Saints</a>
  </div>
</header>
<nav class="controls" aria-label="Months of the Liturgical Year">
  ${monthTabsHtml}
</nav>
<section class="grid">${cardsHtml}</section>
</div>
<script>
  function toggleScript(btn) {
    var card = btn.closest('.card');
    var drawer = card.querySelector('.script-drawer');
    if (!drawer) return;
    var isHidden = drawer.hasAttribute('hidden');
    if (isHidden) {
      drawer.removeAttribute('hidden');
      btn.textContent = 'Hide 6-Part Script';
    } else {
      drawer.setAttribute('hidden', '');
      btn.textContent = 'View 2-Min 6-Part Script';
    }
  }
  function jumpToday() {
    var now = new Date();
    var m = now.getMonth() + 1;
    var d = String(now.getDate()).padStart(2, '0');
    var mm = String(m).padStart(2, '0');
    window.location.href = '/saint-of-the-day-reels?month=' + m + '#day-' + mm + '-' + d;
  }
  if (window.location.hash && window.location.hash.indexOf('#day-') === 0) {
    var key = window.location.hash.replace('#day-', '');
    var el = document.querySelector('[data-key="' + key + '"]');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
</script>
</body></html>`);
});

app.get('/this-day-in-catholic-history-reels', (req, res) => {
  const esc = (s: string) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const RENDERED_HISTORY_REELS: Record<string, {
    slug: string;
    mp4File: string;
    poster: string;
    meta: string;
    music: string;
  }> = {
    // Register rendered daily Catholic History MP4 reels here by MM-DD key (e.g., '01-01', '12-27')
  };

  const now = new Date();
  const todayMonth = now.getMonth() + 1;
  const todayKey = `${String(todayMonth).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const todayEntry = getCatholicHistoryForDate();

  const rawMonth = String(req.query.month || '').trim().toLowerCase();
  const isAllMonths = rawMonth === 'all';
  const parsedMonth = parseInt(rawMonth, 10);
  const activeMonth = Number.isFinite(parsedMonth) && parsedMonth >= 1 && parsedMonth <= 12
    ? parsedMonth
    : todayMonth;
  const onlyRendered = String(req.query.rendered || '') === '1';
  const rawCategory = String(req.query.category || 'All').trim();
  const activeCategory: CatholicHistoryCategory | 'All' =
    rawCategory === 'All' || (CATHOLIC_HISTORY_CATEGORIES as readonly string[]).includes(rawCategory)
      ? (rawCategory as CatholicHistoryCategory | 'All')
      : 'All';
  const searchQuery = String(req.query.q || '').trim();

  const allItems = CATHOLIC_HISTORY_DATABASE.map((entry) => {
    const rendered = RENDERED_HISTORY_REELS[entry.id];
    const hasMp4 = Boolean(
      rendered && (
        fs.existsSync(path.resolve(__dirname, 'public', 'downloads', rendered.mp4File)) ||
        fs.existsSync(path.resolve(__dirname, 'dist', 'downloads', rendered.mp4File))
      )
    );
    return {
      entry,
      hasMp4,
      rendered: hasMp4 ? rendered : null,
      brief: buildDailyReelBrief(entry),
    };
  });

  const renderedCount = allItems.filter((item) => item.hasMp4).length;

  let visibleItems = allItems;
  if (onlyRendered) {
    visibleItems = visibleItems.filter((item) => item.hasMp4);
  } else if (searchQuery) {
    const matchedIds = new Set(
      searchCatholicHistory({
        month: isAllMonths || !rawMonth ? 'All' : activeMonth,
        category: activeCategory,
        query: searchQuery,
      }).map((e) => e.id)
    );
    visibleItems = visibleItems.filter((item) => matchedIds.has(item.entry.id));
  } else {
    if (!isAllMonths) {
      visibleItems = visibleItems.filter((item) => item.entry.month === activeMonth);
    }
    if (activeCategory !== 'All') {
      visibleItems = visibleItems.filter((item) => item.entry.category === activeCategory);
    }
  }

  const buildFilterUrl = (opts: { month?: string | number; category?: string; rendered?: boolean; q?: string }) => {
    const params = new URLSearchParams();
    if (opts.rendered) {
      params.set('rendered', '1');
    } else if (opts.month !== undefined && opts.month !== '') {
      params.set('month', String(opts.month));
    }
    if (opts.category && opts.category !== 'All') {
      params.set('category', opts.category);
    }
    if (opts.q && opts.q.trim()) {
      params.set('q', opts.q.trim());
    }
    const qs = params.toString();
    return `/this-day-in-catholic-history-reels${qs ? `?${qs}` : ''}`;
  };

  const monthTabsHtml = [
    `<a class="tab ${!onlyRendered && isAllMonths ? 'active' : ''}" href="${buildFilterUrl({ month: 'all', category: activeCategory, q: searchQuery })}">All <span class="cnt">366</span></a>`,
    ...CATHOLIC_HISTORY_MONTHS.map((m) => {
      const isActive = !onlyRendered && !isAllMonths && !searchQuery && m.month === activeMonth;
      return `<a class="tab ${isActive ? 'active' : ''}" href="${buildFilterUrl({ month: m.month, category: activeCategory })}">${m.shortName} <span class="cnt">${m.days}</span></a>`;
    }),
  ].join('');

  const categoryTabsHtml = [
    `<a class="cat-tab ${activeCategory === 'All' && !onlyRendered ? 'active' : ''}" href="${buildFilterUrl({ month: isAllMonths ? 'all' : activeMonth, category: 'All', q: searchQuery })}">All Categories</a>`,
    ...CATHOLIC_HISTORY_CATEGORIES.map((cat) => {
      const isActive = !onlyRendered && activeCategory === cat;
      return `<a class="cat-tab ${isActive ? 'active' : ''}" href="${buildFilterUrl({ month: isAllMonths ? 'all' : activeMonth, category: cat, q: searchQuery })}">${esc(cat)}</a>`;
    }),
  ].join('');

  const cardsHtml = visibleItems.length === 0
    ? `<div class="empty-state">
        <div class="eyebrow" style="margin-bottom:8px;">${onlyRendered ? 'Rendered Reels Queue (0 / 366)' : 'No Matching Dates'}</div>
        <h2>${onlyRendered ? 'No Catholic History MP4 Reels Rendered Yet' : 'No Historical Events Match This Filter'}</h2>
        <p>${
          onlyRendered
            ? 'All 366 daily scripts, historical contexts, current relevance reflections, and visual briefs are ready below. As each vertical 9:16 HD MP4 reel is rendered, it will appear in this Rendered Reels view automatically.'
            : 'Try clearing your search query, switching to All 366 days, or choosing a different historical category.'
        }</p>
        <div class="empty-actions">
          <a class="pill-link gold" href="/this-day-in-catholic-history-reels?month=${todayMonth}#day-${todayKey}">Open Today’s Event (${esc(todayEntry.dateLabel)})</a>
          <a class="pill-link" href="/this-day-in-catholic-history-reels?month=all">Browse All 366 Days</a>
          <a class="pill-link" href="/api/catholic-history?format=csv">Download 366-Day CSV</a>
        </div>
      </div>`
    : visibleItems.map(({ entry, hasMp4, rendered, brief }) => {
        const isToday = entry.id === todayKey;
        const statusBadge = hasMp4 && rendered
          ? `<span class="badge ready">HD Reel Ready • ${esc(rendered.meta)}</span>`
          : `<span class="badge template">6-Part Reel Script Ready</span>`;
        const todayBadge = isToday ? `<span class="badge today">Today’s Daily Post</span>` : '';
        const actionButtons = hasMp4 && rendered
          ? `<a class="btn primary" href="/${rendered.slug}">Watch HD Reel &amp; Caption</a>
             <a class="btn" href="/downloads/${rendered.mp4File}?download=1">Download MP4 (${esc(rendered.meta)})</a>
             <button type="button" class="btn copy-btn" onclick="copyBrief(this)">Copy Reel Script Brief</button>`
          : `<button type="button" class="btn script-btn" onclick="toggleScript(this)">${isToday ? 'Hide 6-Part Script' : 'View 6-Part Reel Script'}</button>
             <div class="btn-row">
               <button type="button" class="btn primary copy-btn" onclick="copyBrief(this)">Copy Reel Brief</button>
               <a class="btn" href="/api/catholic-history/${entry.id}?format=brief" download="catholic-history-${entry.id}-brief.txt">Brief .TXT</a>
             </div>`;

        const mediaHeader = hasMp4 && rendered
          ? `<div class="media-wrap ratio-9-16">
              <a href="/${rendered.slug}" class="media-link">
                <img src="${esc(rendered.poster)}" alt="${esc(entry.title)}" loading="lazy" />
              </a>
              <div class="date-pill">${esc(entry.dateLabel)}</div>
              <div class="year-pill">${esc(entry.yearDisplay)}</div>
            </div>`
          : `<div class="banner-head">
              <div class="banner-top">
                <span class="date-chip">${esc(entry.dateLabel)}</span>
                <span class="year-chip">${esc(entry.yearDisplay)}</span>
              </div>
              <div class="banner-era">${esc(entry.era)} • ${esc(entry.category)}</div>
              <div class="banner-loc">${esc(entry.location)}</div>
            </div>`;

        return `
        <article class="card ${hasMp4 ? 'is-ready' : ''} ${isToday ? 'is-today' : ''}" id="day-${entry.id}" data-key="${entry.id}" data-search="${esc(`${entry.dateLabel} ${entry.yearDisplay} ${entry.title} ${entry.location} ${entry.category} ${entry.era} ${entry.keyFigures.join(' ')} ${entry.summary}`.toLowerCase())}">
          ${mediaHeader}
          <div class="meta">
            <div class="badge-row">${todayBadge}${statusBadge}</div>
            <h2>${esc(entry.title)}</h2>
            <p class="figures-line"><strong>Key Figures:</strong> ${esc(entry.keyFigures.join(', '))}</p>
            <p class="quote">${esc(entry.summary)}</p>
            <div class="script-drawer" ${hasMp4 || isToday ? '' : 'hidden'}>
              <div class="beat"><span>01 • Opening Hook (0:00–0:15)</span><p>${esc(entry.summary)}</p></div>
              <div class="beat"><span>02 • Setting &amp; Key Figures (0:15–0:35)</span><p>${esc(entry.yearDisplay)} • ${esc(entry.location)} — ${esc(entry.keyFigures.join(', '))}.</p></div>
              <div class="beat"><span>03 • Historical Context (0:35–1:10)</span><p>${esc(entry.context)}</p></div>
              <div class="beat relevance-beat"><span>04 • Current Relevance (1:10–1:40)</span><p>${esc(entry.currentRelevance)}</p></div>
              <div class="beat"><span>05 • Visual &amp; Story Angle</span><p>${esc(entry.reelAngle)}</p></div>
              <div class="beat prayer-beat"><span>06 • Closing Sign-Off (1:40–2:00)</span><p>“Remembering ${esc(entry.dateLabel)} (${esc(entry.yearDisplay)}) — May the witness of the Church strengthen our faith today. Soul Sanctum.”</p></div>
            </div>
            <textarea class="brief-store" hidden readonly>${esc(brief)}</textarea>
            <div class="actions">
              ${actionButtons}
            </div>
          </div>
        </article>`;
      }).join('');

  const activeScopeLabel = onlyRendered
    ? `Showing ${visibleItems.length} rendered reel${visibleItems.length === 1 ? '' : 's'} of 366`
    : searchQuery
      ? `Showing ${visibleItems.length} matching day${visibleItems.length === 1 ? '' : 's'} for “${esc(searchQuery)}”`
      : isAllMonths
        ? `Showing ${visibleItems.length} of 366 days${activeCategory !== 'All' ? ` in ${esc(activeCategory)}` : ''}`
        : `Showing ${visibleItems.length} day${visibleItems.length === 1 ? '' : 's'} in ${esc(CATHOLIC_HISTORY_MONTHS[activeMonth - 1]?.name || 'Month')}${activeCategory !== 'All' ? ` • ${esc(activeCategory)}` : ''}`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  res.send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>This Day in Catholic History Reels (January 1 – December 31) | Soul Sanctum</title>
<style>
  *{box-sizing:border-box;}
  body{margin:0;background:#0b0a08;color:#f3ede0;font-family:Georgia,serif;padding:34px 20px 72px;}
  .wrap{max-width:1240px;margin:0 auto;}
  header{text-align:center;margin-bottom:26px;border-bottom:1px solid #4e3f23;padding-bottom:24px;}
  .eyebrow{letter-spacing:3px;text-transform:uppercase;font-size:12px;color:#d4b270;margin-bottom:10px;font-family:system-ui,sans-serif;}
  h1{margin:0 0 10px;font-size:clamp(26px,4vw,42px);color:#fff;font-weight:700;}
  .lead{max-width:820px;margin:0 auto 18px;color:#cfc4ae;line-height:1.6;font-size:15.5px;}
  .template-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin:18px auto 20px;max-width:1120px;text-align:left;}
  .t-step{background:#14110c;border:1px solid #45381f;border-radius:8px;padding:10px 12px;}
  .t-step strong{display:block;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#d8b97a;font-family:system-ui,sans-serif;margin-bottom:3px;}
  .t-step span{font-size:12.5px;color:#e8dfd0;line-height:1.35;display:block;}
  .nav-pills{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px;}
  .pill-link{text-decoration:none;padding:8px 13px;border-radius:6px;font-size:12.5px;font-family:system-ui,sans-serif;border:1px solid #6b562e;color:#f3ede0;background:#14110c;cursor:pointer;}
  .pill-link.gold{background:#b49352;color:#0b0a08;font-weight:700;border-color:#b49352;}
  .pill-link.active-pill{background:#2a2214;border-color:#b49352;color:#f5dda9;font-weight:600;}
  .search-bar{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:20px auto 14px;max-width:720px;}
  .search-bar input{flex:1;min-width:240px;padding:10px 14px;border-radius:6px;border:1px solid #5c4a28;background:#14110c;color:#f3ede0;font-size:14px;font-family:system-ui,sans-serif;outline:none;}
  .search-bar input:focus{border-color:#b49352;}
  .controls{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;align-items:center;margin:14px 0 12px;}
  .tab{text-decoration:none;padding:7px 11px;border-radius:6px;font-size:12.5px;font-family:system-ui,sans-serif;border:1px solid #4e3f23;color:#d9ceb8;background:#13100c;}
  .tab .cnt{opacity:0.6;font-size:11px;margin-left:3px;}
  .tab.active{background:#b49352;color:#0b0a08;font-weight:700;border-color:#b49352;}
  .cat-controls{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 18px;}
  .cat-tab{text-decoration:none;padding:5px 10px;border-radius:5px;font-size:11.5px;font-family:system-ui,sans-serif;border:1px solid #3c301b;color:#c7bba4;background:#110e0a;}
  .cat-tab.active{background:#2c2314;border-color:#b49352;color:#f5dda9;font-weight:600;}
  .scope-bar{text-align:center;font-family:system-ui,sans-serif;font-size:12.5px;color:#b9ab90;margin:0 0 22px;letter-spacing:0.3px;}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:22px;}
  .card{background:#12100c;border:1px solid #4e3f23;border-radius:10px;overflow:hidden;display:flex;flex-direction:column;}
  .card.is-ready,.card.is-today{border-color:#b49352;box-shadow:0 0 0 1px rgba(180,147,82,0.35);}
  .media-wrap{position:relative;background:#090806;overflow:hidden;}
  .media-wrap.ratio-9-16{aspect-ratio:9/16;}
  .media-link{display:block;width:100%;height:100%;}
  .media-wrap img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block;}
  .date-pill{position:absolute;top:10px;left:10px;background:rgba(11,10,8,0.88);border:1px solid #7c6538;color:#e5c88a;padding:4px 9px;border-radius:5px;font-size:11.5px;font-family:system-ui,sans-serif;letter-spacing:0.6px;text-transform:uppercase;}
  .year-pill{position:absolute;top:10px;right:10px;background:rgba(180,147,82,0.94);color:#0b0a08;font-weight:700;padding:4px 9px;border-radius:5px;font-size:11.5px;font-family:system-ui,sans-serif;}
  .banner-head{background:linear-gradient(135deg,#1b160e 0%,#100d09 100%);border-bottom:1px solid #3b2f1a;padding:14px 18px;}
  .banner-top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px;}
  .date-chip{font-family:system-ui,sans-serif;font-size:12px;letter-spacing:0.9px;text-transform:uppercase;color:#e5c88a;font-weight:700;}
  .year-chip{font-family:system-ui,sans-serif;font-size:11.5px;padding:3px 8px;border-radius:4px;background:#241c10;border:1px solid #6b562e;color:#f3ddb0;font-weight:700;}
  .banner-era{font-family:system-ui,sans-serif;font-size:11.5px;color:#cbbd9f;letter-spacing:0.3px;}
  .banner-loc{font-family:system-ui,sans-serif;font-size:11.5px;color:#9d8f75;margin-top:3px;}
  .meta{padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1;}
  .badge-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center;}
  .badge{display:inline-block;padding:3px 8px;border-radius:4px;font-size:10.5px;font-family:system-ui,sans-serif;letter-spacing:0.5px;text-transform:uppercase;}
  .badge.ready,.badge.today{background:#b49352;color:#0b0a08;font-weight:700;}
  .badge.template{background:#1d1912;color:#d4b270;border:1px solid #4e3f23;}
  .meta h2{margin:0;font-size:19px;color:#fff;line-height:1.28;}
  .figures-line{margin:0;font-size:12.5px;color:#c9bea8;line-height:1.4;font-family:system-ui,sans-serif;}
  .quote{margin:4px 0 0;font-size:14px;color:#f3ede0;line-height:1.5;border-left:2px solid #7c6538;padding-left:10px;}
  .script-drawer{margin-top:8px;border-top:1px solid #352b18;padding-top:10px;display:flex;flex-direction:column;gap:9px;}
  .script-drawer[hidden]{display:none;}
  .beat span{display:block;font-size:10.5px;letter-spacing:1.1px;text-transform:uppercase;color:#d4b270;font-family:system-ui,sans-serif;margin-bottom:2px;}
  .beat p{margin:0;font-size:12.8px;color:#ded4c2;line-height:1.5;}
  .relevance-beat p{color:#f5e7c8;}
  .prayer-beat p{color:#f6ebd4;font-style:italic;}
  .actions{margin-top:auto;padding-top:12px;display:flex;flex-direction:column;gap:8px;}
  .btn-row{display:grid;grid-template-columns:1fr auto;gap:8px;}
  .btn{text-decoration:none;text-align:center;padding:9px 12px;border-radius:6px;font-size:12.5px;font-family:system-ui,sans-serif;border:1px solid #7c6538;color:#f3ede0;background:transparent;cursor:pointer;}
  .btn.primary{background:#b49352;color:#0b0a08;font-weight:700;border-color:#b49352;}
  .script-btn:hover,.btn:hover{background:#1b1711;}
  .btn.primary:hover{background:#c5a460;}
  .empty-state{grid-column:1/-1;background:#12100c;border:1px solid #4e3f23;border-radius:10px;padding:40px 24px;text-align:center;max-width:760px;margin:0 auto;}
  .empty-state h2{margin:0 0 10px;color:#fff;font-size:24px;}
  .empty-state p{margin:0 auto 20px;color:#cfc4ae;line-height:1.6;max-width:600px;font-size:15px;}
  .empty-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;}
</style></head><body><div class="wrap">
<header>
  <div class="eyebrow">Soul Sanctum 366-Day Database • Daily Vertical 9:16 HD Reels (Jan 1 – Dec 31)</div>
  <h1>This Day in Catholic History Reels (January 1 – December 31)</h1>
  <p class="lead">The complete 366-day Catholic Church history database—built as the main production source for daily vertical reels, giving every date from January 1 to December 31 its historical milestone, context, current relevance, and ready-to-use 6-part script brief.</p>
  <div class="template-strip">
    <div class="t-step"><strong>01 • Opening Hook</strong><span>Date, year &amp; turning point</span></div>
    <div class="t-step"><strong>02 • Setting &amp; Figures</strong><span>Location, era &amp; protagonists</span></div>
    <div class="t-step"><strong>03 • Historical Context</strong><span>Why this shaped Christendom</span></div>
    <div class="t-step"><strong>04 • Current Relevance</strong><span>What it means for Catholics today</span></div>
    <div class="t-step"><strong>05 • Visual &amp; Story Angle</strong><span>Sacred art, pacing &amp; music cue</span></div>
    <div class="t-step"><strong>06 • Closing Sign-Off</strong><span>Prayerful takeaway &amp; Soul Sanctum</span></div>
  </div>
  <div class="nav-pills">
    <a class="pill-link gold" href="/this-day-in-catholic-history-reels?month=${todayMonth}#day-${todayKey}">Today’s Event (${esc(todayEntry.dateLabel)})</a>
    <a class="pill-link ${onlyRendered ? 'active-pill' : ''}" href="/this-day-in-catholic-history-reels?rendered=1">Rendered Reels (${renderedCount} / 366)</a>
    <a class="pill-link" href="/api/catholic-history?format=csv">Download 366-Day CSV</a>
    <a class="pill-link" href="/api/catholic-history">JSON API</a>
    <a class="pill-link" href="/saint-of-the-day-reels">Saint of the Day</a>
    <a class="pill-link" href="/eucharistic-miracles-reels">Eucharistic Miracles</a>
    <a class="pill-link" href="/saint-quotes-reels">Wisdom of the Saints</a>
  </div>
  <form class="search-bar" method="get" action="/this-day-in-catholic-history-reels">
    <input type="search" name="q" value="${esc(searchQuery)}" placeholder="Search all 366 days (e.g., Nicaea, Trent, Fatima, Aquinas, 1571, Rome)..." />
    ${activeCategory !== 'All' ? `<input type="hidden" name="category" value="${esc(activeCategory)}" />` : ''}
    <button type="submit" class="pill-link gold">Search All 366</button>
    ${searchQuery ? `<a class="pill-link" href="/this-day-in-catholic-history-reels?month=${activeMonth}">Clear</a>` : ''}
  </form>
</header>
<nav class="controls" aria-label="Months of the Year">
  ${monthTabsHtml}
</nav>
<nav class="cat-controls" aria-label="Historical Categories">
  ${categoryTabsHtml}
</nav>
<p class="scope-bar">${activeScopeLabel}</p>
<section class="grid">${cardsHtml}</section>
</div>
<script>
  function toggleScript(btn) {
    var card = btn.closest('.card');
    var drawer = card.querySelector('.script-drawer');
    if (!drawer) return;
    var isHidden = drawer.hasAttribute('hidden');
    if (isHidden) {
      drawer.removeAttribute('hidden');
      btn.textContent = 'Hide 6-Part Script';
    } else {
      drawer.setAttribute('hidden', '');
      btn.textContent = 'View 6-Part Reel Script';
    }
  }
  function copyBrief(btn) {
    var card = btn.closest('.card');
    var store = card ? card.querySelector('.brief-store') : null;
    if (!store) return;
    var text = store.value;
    var orig = btn.textContent;
    var finish = function() {
      btn.textContent = 'Copied Brief ✓';
      setTimeout(function() { btn.textContent = orig; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(finish).catch(function() {
        store.hidden = false;
        store.select();
        document.execCommand('copy');
        store.hidden = true;
        finish();
      });
    } else {
      store.hidden = false;
      store.select();
      document.execCommand('copy');
      store.hidden = true;
      finish();
    }
  }
  if (window.location.hash && window.location.hash.indexOf('#day-') === 0) {
    var key = window.location.hash.replace('#day-', '');
    var el = document.querySelector('[data-key="' + key + '"]');
    if (el) {
      var drawer = el.querySelector('.script-drawer');
      var btn = el.querySelector('.script-btn');
      if (drawer && drawer.hasAttribute('hidden')) {
        drawer.removeAttribute('hidden');
        if (btn) btn.textContent = 'Hide 6-Part Script';
      }
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
</script>
</body></html>`);
});

app.get('/catholic-history-reels', (_req, res) => res.redirect(302, '/this-day-in-catholic-history-reels'));
app.get('/this-day-history-reels', (_req, res) => res.redirect(302, '/this-day-in-catholic-history-reels'));
app.get('/this-day-in-catholic-history', (_req, res) => res.redirect(302, '/this-day-in-catholic-history-reels'));

registerStandaloneReelRoutes({
  slug: 'st-stanislaus-kostka-miraculous-communion-reel',
  mp4Name: 'st-stanislaus-kostka-miraculous-communion-reel.mp4',
  posterName: 'st-stanislaus-kostka-miraculous-communion-poster.jpg',
  downloadFilename: 'Soul-Sanctum-St-Stanislaus-Kostka-Miraculous-Communion-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-St-Stanislaus-Kostka-Miraculous-Communion-Cover.jpg',
  pageTitle: 'The Miraculous Communion of St. Stanislaus Kostka (1565) — Brought by Angels & St. Barbara Documentary | Soul Sanctum',
  eyebrow: 'Soul Sanctum Eucharistic Miracle Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'The Miraculous Communion of St. Stanislaus Kostka (1565)',
  summaryHtml: 'Three-minute contemplative documentary underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> and illustrated exclusively with Baroque &amp; Renaissance museum masterpieces and authentic sanctuary photography—recounting the <strong>1565 Miraculous Communion of Saint Stanislaus Kostka in Vienna</strong>: the young Polish nobleman from <strong>Rostków</strong> studying at the Jesuit college while lodged in Lutheran nobleman <strong>Senator Kimberker’s</strong> hostile home, mocked for his fervent devotion and stricken with a grave illness near death, forbidden a Catholic priest to bring him <strong>Viaticum</strong>, praying earnestly to <strong>Saint Barbara</strong>, receiving <strong>Holy Communion</strong> from <strong>Saint Barbara and two radiant Angels</strong> in the dead of night, his miraculous healing upon the apparition of <strong>Our Lady and the Infant Jesus</strong>, his pilgrim journey on foot to <strong>Augsburg</strong> to meet <strong>Saint Peter Canisius</strong>, and his canonization by <strong>Pope Benedict XIII</strong> (1726) with his lapis lazuli shrine at <strong>Sant’Andrea al Quirinale</strong> in Rome.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 19s • 26.9 MB)',
  ver: 1,
  caption: `The Miraculous Communion of Saint Stanislaus Kostka (1565) — Brought by Angels & Saint Barbara

“What happens when a dying teenager begs for Holy Communion—and every priest is barred from his door?”

Born in 1550 in Rostków, Poland, young nobleman Stanislaus Kostka was sent at age fourteen to study at the Jesuit college in Vienna. When the Jesuit boarding house closed, his elder brother Paul lodged them in the home of Senator Kimberker—a staunch Lutheran nobleman who forbade any Catholic priest from crossing his threshold.

Mocked and struck by his brother for his nights of prayer, Stanislaus soon fell gravely ill. Certain he was dying and desperate for Viaticum—the Blessed Sacrament as food for his final journey—he turned in earnest prayer to Saint Barbara, patroness of a happy death.

In the darkness of night, his chamber blazed with unearthly light. Waking his stunned tutor, Stanislaus cried out joyfully that Saint Barbara and two radiant Angels had entered the room—and before his witness, the Angels placed the Sacred Host directly upon his tongue. Soon afterward, Our Lady appeared holding the Infant Jesus, placed the Christ Child in his arms, healed him completely, and called him to the Society of Jesus.

Disguised as a poor pilgrim, Stanislaus walked hundreds of miles on foot to Augsburg to meet Saint Peter Canisius before completing his journey to Rome. Canonized by Pope Benedict XIII in 1726, his relics rest in a lapis lazuli urn at Sant’Andrea al Quirinale, while his Vienna chamber on Kurrentgasse stands today as the Chapel of Saint Stanislaus Kostka.

In this Documentary:
• Rostków to Vienna (1550–1564): The young Polish nobleman at the Jesuit college
• Behind Locked Doors: Lodged in Senator Kimberker’s house, mocked for his prayerful life, and stricken near death
• Saint Barbara & Two Luminous Angels (1565): The Miraculous Holy Communion brought straight from Heaven
• Healed by Our Lady & Pilgrim to Rome: Walking on foot to Saint Peter Canisius in Augsburg, canonization in 1726, and his shrines in Vienna and Rome

Ave Verum Corpus — Hail, True Body.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus, K. 618

#StStanislausKostka #StBarbara #MiraculousCommunion #EucharisticMiracle #RealPresence #BlessedSacrament #Viaticum #Angels #Vienna #Rome #SantAndreaAlQuirinale #StPeterCanisius #CatholicDocumentary #Mozart #AveVerumCorpus #SoulSanctum`,
});

app.get('/stanislaus-kostka-reel', (_req, res) => {
  res.redirect(302, '/st-stanislaus-kostka-miraculous-communion-reel');
});

app.get('/st-stanislaus-reel', (_req, res) => {
  res.redirect(302, '/st-stanislaus-kostka-miraculous-communion-reel');
});

app.get('/stanislaus-miracle-reel', (_req, res) => {
  res.redirect(302, '/st-stanislaus-kostka-miraculous-communion-reel');
});

registerStandaloneReelRoutes({
  slug: 'bolsena-orvieto-eucharistic-miracle-reel',
  mp4Name: 'bolsena-orvieto-eucharistic-miracle-reel.mp4',
  posterName: 'bolsena-orvieto-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bolsena-Orvieto-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Bolsena-Orvieto-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Bolsena & Orvieto (1263 AD) — Origin of Corpus Christi Documentary | Soul Sanctum',
  eyebrow: 'Soul Sanctum Eucharistic Miracle Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Bolsena & Orvieto (1263 AD)',
  summaryHtml: 'Three-minute contemplative documentary underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> and illustrated exclusively with museum masterpieces and authentic Bolsena &amp; Orvieto photography—recounting the <strong>1263 AD Eucharistic Miracle of Bolsena and Orvieto</strong>: <strong>Father Peter of Prague</strong> celebrating Holy Mass at the <strong>Basilica of Saint Christina in Bolsena</strong> amid secret doubt, living crimson Blood oozing from the consecrated Host onto the <strong>white linen corporal</strong> and staining the <strong>marble altar stones</strong>, his urgent journey to <strong>Pope Urban IV in Orvieto</strong>, the 1264 papal bull <strong><em>Transiturus de Hoc Mundo</em></strong> instituting the universal <strong>Feast of Corpus Christi</strong>, <strong>Saint Thomas Aquinas’s</strong> immortal Eucharistic hymns (<em>Pange Lingua</em>, <em>Tantum Ergo</em>, <em>O Salutaris Hostia</em>), <strong>Ugolino di Vieri’s</strong> 1338 Gothic reliquary, <strong>Raphael’s</strong> <em>Mass at Bolsena</em>, and the golden <strong>Duomo di Orvieto</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 19s • 26.5 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Bolsena & Orvieto (1263 AD) — Origin of the Feast of Corpus Christi

“What happens when a priest whispers the Consecration—and the Host begins to bleed onto the altar?”

In the summer of 1263, Father Peter of Prague—a devout priest traveling on pilgrimage from Bohemia to Rome—paused above Lake Bolsena to celebrate Holy Mass at the ancient Basilica of Saint Christina. Wrestling in silence with persistent doubts over Christ’s Real Presence, he lifted the bread and whispered the words of Consecration: “This is My Body.”

Instantly, warm crimson Blood began to ooze from the consecrated Host—streaming across his trembling fingers, soaking the white linen corporal, and seeping through the folded cloth onto the marble stones still venerated in Bolsena today. Halting Mass in tears of repentance, Father Peter immediately carried the bloodstained corporal twelve miles north to Orvieto, where Pope Urban IV resided.

After cardinals, theologians, and physicians verified the miracle, Pope Urban IV received the relic in solemn procession and promulgated the historic papal bull Transiturus de Hoc Mundo in 1264—instituting the universal Solemnity of Corpus Christi and commissioning Saint Thomas Aquinas to compose its immortal hymns: Pange Lingua, Tantum Ergo, and O Salutaris Hostia.

In this Documentary:
• The Pilgrim from Prague (1263): Father Peter’s secret doubt at the Basilica of Saint Christina in Bolsena
• Living Blood Upon Linen & Marble: The bleeding Host, the Corporal of Bolsena, and the bloodstained stones
• Pope Urban IV & Transiturus de Hoc Mundo (1264): The papal investigation in Orvieto and the universal Feast of Corpus Christi
• Witness in Art & Song: Saint Thomas Aquinas’s Eucharistic hymns, Ugolino di Vieri’s 1338 Gothic Reliquary, Raphael’s Mass at Bolsena, and the Duomo di Orvieto

O Sacrament most Holy, O Sacrament Divine, all praise and all thanksgiving be every moment Thine.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus, K. 618

#Bolsena #Orvieto #CorpusChristi #EucharisticMiracle #PopeUrbanIV #StThomasAquinas #PangeLingua #TantumErgo #Raphael #RealPresence #BlessedSacrament #CatholicDocumentary #Mozart #AveVerumCorpus #SoulSanctum`,
});

app.get('/bolsena-reel', (_req, res) => {
  res.redirect(302, '/bolsena-orvieto-eucharistic-miracle-reel');
});

app.get('/orvieto-reel', (_req, res) => {
  res.redirect(302, '/bolsena-orvieto-eucharistic-miracle-reel');
});

app.get('/bolsena-miracle-reel', (_req, res) => {
  res.redirect(302, '/bolsena-orvieto-eucharistic-miracle-reel');
});

app.get('/bolsena-orvieto-reel', (_req, res) => {
  res.redirect(302, '/bolsena-orvieto-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'regensburg-eucharistic-miracle-reel',
  mp4Name: 'regensburg-eucharistic-miracle-reel.mp4',
  posterName: 'regensburg-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Regensburg-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Regensburg-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Regensburg (1255 AD) — Bishop Albert & The Living Crucifix Documentary | Soul Sanctum',
  eyebrow: 'Soul Sanctum Eucharistic Miracle Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Regensburg (1255 AD)',
  summaryHtml: 'Three-minute contemplative documentary underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> and illustrated exclusively with medieval museum masterpieces and Bavarian archival photography—recounting the <strong>1255 AD Eucharistic Miracle of Regensburg</strong>: <strong>Holy Thursday</strong> March 25, 1255, a priest carrying <strong>Viaticum</strong> to a dying parishioner slipping on a wooden plank over a swollen torrent, building the reparation chapel consecrated by <strong>Bishop Albert</strong> on September 8, 1255 in honor of <strong>Saint Salvator</strong> (Christ the Savior), a subsequent priest assailed by paralyzing doubt during Holy Mass before the Consecration elevation, when the wooden crucifix above the altar <strong>came alive, stepped forward, and took the chalice from his trembling hands</strong>, and the medieval authentication preserved in Regensburg.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 18s • 27.4 MB)',
  ver: 1,
  caption: `The Eucharistic Miracle of Regensburg (1255 AD) — When the Crucified Hand Reached Down for the Chalice

“When a priest froze before the altar in doubt, the wooden Christ above him stepped forward from the Cross—and lifted the Chalice Himself.”

On Holy Thursday, March 25, 1255, a fierce spring storm lashed the walled city of Regensburg on the Danube. Swollen torrents turned quiet brooks into roaring hazards. Summoned to bring Holy Viaticum to a dying soul, a faithful priest stepped out into the tempest, clutching the golden ciborium close to his chest. As he crossed a temporary wooden plank over a flooded stream, his foot slipped on wet timber—and the ciborium tumbled into the dark rushing water.

Brokenhearted, the priest and faithful built a chapel of atonement, consecrated by Bishop Albert on September 8, 1255, in honor of Saint Salvator (Christ the Savior). Yet soon afterward, while offering Holy Mass at that altar, the priest was assailed by paralyzing doubt: could fragile bread and wine truly become Almighty God? 

As he stood paralyzed above the chalice, a soft rustling sounded above. The wooden crucifix came to life; Christ loosed His pierced hands from the crossbeam, stepped forward, took the chalice directly from the stunned priest’s trembling fingers, and exhibited the Precious Blood Himself! Shattered into tears of adoration, the priest fell prostrate as the Savior gently placed the chalice back into forgiven hands.

In this Documentary:
• The Storm on the Danube & The Viaticum Tragedies of March 25, 1255
• The Reparation Chapel & Bishop Albert’s Consecration of Saint Salvator on September 8, 1255
• Doubt at the Altar & The Living Crucifix of Regensburg
• Witness in Medieval Art, Cathedral Archives, and the Perpetual Real Presence of Christ

O Sacrament most Holy, O Sacrament Divine, all praise and all thanksgiving be every moment Thine.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus, K. 618

#Regensburg #EucharisticMiracle #LivingCrucifix #BishopAlbert #Danube #Bavaria #RealPresence #BlessedSacrament #CatholicDocumentary #Mozart #AveVerumCorpus #SoulSanctum`,
});

app.get('/regensburg-reel', (_req, res) => {
  res.redirect(302, '/regensburg-eucharistic-miracle-reel');
});

app.get('/regensburg-miracle-reel', (_req, res) => {
  res.redirect(302, '/regensburg-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'rome-eucharistic-miracle-reel',
  mp4Name: 'rome-eucharistic-miracle-reel.mp4',
  posterName: 'rome-eucharistic-miracle-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Rome-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Eucharistic-Miracle-of-Rome-Cover.jpg',
  pageTitle: 'The Eucharistic Miracle of Rome (595 AD) — Pope St. Gregory the Great Documentary | Soul Sanctum',
  eyebrow: 'Soul Sanctum Eucharistic Miracle Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'The Eucharistic Miracle of Rome (595 AD)',
  summaryHtml: 'Three-minute contemplative documentary underscored by <strong>Wolfgang Amadeus Mozart’s <em>Ave Verum Corpus</em> (K. 618)</strong> and illustrated exclusively with museum masterpieces and archival Roman sanctuary photography—recounting the <strong>595 AD Eucharistic Miracle of Rome</strong>: <strong>Pope Saint Gregory the Great</strong> celebrating Holy Mass at <strong>Old Saint Peter’s Basilica</strong>, a Roman noblewoman laughing in doubt over the bread she had baked, Gregory’s fervent prayer before the altar, the Host visibly transformed into <strong>living human Flesh and Blood</strong>, <strong>Paul the Deacon’s</strong> 787 AD witness (<em>Vita Beati Gregorii Papae</em>), <strong>Adriaen Isenbrant</strong> and <strong>Albrecht Dürer’s</strong> iconography of the <em>Mass of Saint Gregory</em>, the bloodstained marble step of <strong>Santa Pudenziana</strong>, and the relic preserved at the <strong>Benedictine Abbey of Andechs</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 16s • 25.6 MB)',
  ver: 2,
  caption: `The Eucharistic Miracle of Rome (595 AD) — Pope Saint Gregory the Great

“In 595 AD, when a Roman woman laughed at Holy Communion, consecrated bread visibly became living Flesh and Blood.”

Elected Bishop of Rome in 590 amid flood, famine, and devastating plague, Pope Saint Gregory the Great anchored a suffering city in the Holy Sacrifice of the Mass. At Old Saint Peter’s Basilica—where parishioners baked the altar loaves themselves—a Roman noblewoman laughed softly as Pope Gregory descended with the Host, confessing she could not believe bread baked by her own hands was truly Christ.

Withholding Communion, Pope Gregory placed the Host back upon the altar and knelt in fervent prayer with the assembly. Rising in hushed silence, he drew back the linen—and beheld the Host transformed into living Flesh and crimson Blood. Falling weeping to the marble floor, the woman adored her Lord.

In this Documentary:
• Shepherd of Rome (590–595 AD): Pope Saint Gregory the Great amid plague and famine
• Old Saint Peter’s & Doubt at the Rail: Bread baked by the faithful and a whispered confession of disbelief
• Living Flesh & Blood: The miraculous transformation recorded by Paul the Deacon (Vita Beati Gregorii Papae, 787 AD)
• Witness in Art & Stone: Masters including Adriaen Isenbrant, Hans Baldung, and Albrecht Dürer, Rome’s Basilica of Santa Pudenziana (Caetani Chapel marble step), and the Benedictine Abbey of Andechs

O Sacrament most Holy, O Sacrament Divine, all praise and all thanksgiving be every moment Thine.

Music: Wolfgang Amadeus Mozart — Ave Verum Corpus, K. 618

#Rome #EucharisticMiracle #PopeGregoryTheGreat #MassOfSaintGregory #SantaPudenziana #OldStPeters #Andechs #RealPresence #BlessedSacrament #CatholicDocumentary #Mozart #AveVerumCorpus #SoulSanctum`,
});

app.get('/rome-reel', (_req, res) => {
  res.redirect(302, '/rome-eucharistic-miracle-reel');
});

app.get('/rome-miracle-reel', (_req, res) => {
  res.redirect(302, '/rome-eucharistic-miracle-reel');
});

registerStandaloneReelRoutes({
  slug: 'our-lady-of-zeitoun-reel',
  mp4Name: 'our-lady-of-zeitoun-reel.mp4',
  posterName: 'our-lady-of-zeitoun-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Our-Lady-of-Zeitoun-1968-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Our-Lady-of-Zeitoun-1968-Cover.jpg',
  pageTitle: 'Our Lady of Zeitoun (1968–1971) — Silent Light Above Cairo Documentary | Soul Sanctum',
  eyebrow: 'Soul Sanctum Marian Apparition Documentary • Vertical 9:16 HD (1080×1920)',
  heading: 'Our Lady of Zeitoun (1968–1971)',
  summaryHtml: 'Contemplative documentary crafted strictly from <strong>authentic 1965–1969 historical photographs &amp; Cairo press archives</strong> and underscored by <strong>Franz Schubert’s <em>Ave Maria</em> (Ellens Gesang III, D. 839 — acoustic violin &amp; piano)</strong>—chronicling the <strong>1968–1971 evening Marian apparitions at St. Mary’s Coptic Orthodox Church in Zeitoun, Cairo</strong>: post-1967 Egypt along Tuman Bey Street around 8:30 PM after nightfall, Muslim mechanic Farouk Mohammed Atwa and Fr. Constantine Moussa, <strong>what the people shouted and chanted in the street</strong> (Christians crying <em>“It is the Virgin! O Mother of Light, look upon us!”</em> and Muslims proclaiming <em>“God has chosen Mary above all the women of the world!”</em>), crowds of 250,000 beneath evening skies, city-wide blackouts and Wagih Rizik’s photographs, <strong>evening creatures that looked like snow-white doves</strong> gliding without flapping a wing, President Gamal Abdel Nasser’s quiet vigil and documented healings, and the May 4, 1968 decree of Pope Cyril VI echoed by Rome.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 46s • 20.6 MB)',
  ver: 3,
  caption: `Our Lady of Zeitoun (April 2, 1968 – May 29, 1971) — Silent Light Above Cairo

“She spoke not a single audible word in Zeitoun—only bowing toward the Cross of Christ and blessing a weary nation.”

On the evening of April 2, 1968, around 8:30 PM after nightfall, Muslim transit mechanic Farouk Mohammed Atwa looked across Tuman Bey Street toward St. Mary’s Coptic Orthodox Church in Zeitoun, Cairo—and beheld a luminous woman walking atop the central dome. Over the next three years, Our Lady appeared evening after evening for minutes or hours, while crowds reaching 250,000 gathered beneath the night sky.

What the People Said:
• Atwa’s first cry: “Wait, do not jump!”
• Bystanders realizing who stood veiled in light: “She is the Virgin Mary!”
• Christians chanting hymns in tears: “It is the Virgin! O Mother of Light, look upon us!”
• Muslim witnesses calling out in awe: “God is greatest! God has chosen Mary above all the women of the world!”

In this Documentary (Featuring Original Historical Photographs):
• The Suburb of Zeitoun (Cairo, 1968): Along the ancient road of Matariya where the Holy Family once rested
• April 2, 1968 in the Evening: Around 8:30 PM on Tuman Bey Street & Fr. Constantine Moussa’s witness
• Cries of Joy From the Street: Christian & Muslim testimonies and evening crowds of 250,000
• Captured on Camera: Wagih Rizik’s photographs and police searches during city-wide blackouts
• Creatures That Looked Like Doves: Evening globes of light & snow-white dove-like beings gliding without flapping a wing amid clouds of sweet incense
• Nasser, Press & Verified Healings: President Gamal Abdel Nasser’s quiet evening vigil, Al Ahram & Egyptian Gazette reports, and medical healings starting with Atwa’s own hand
• Ecclesial Decree (May 4, 1968): Pope Cyril VI of Alexandria’s solemn proclamation after Bishop Gregorius’s inquiry, echoed by envoys of Pope Paul VI

“Look up to heaven, for God has not forgotten His people.”

Music: Franz Schubert — Ave Maria (Ellens Gesang III, D. 839)

#OurLadyOfZeitoun #Zeitoun1968 #Cairo #VirginMary #MarianApparition #AveMaria #Schubert #PopeCyrilVI #CopticChurch #CatholicDocumentary #SoulSanctum`,
});

app.get('/zeitoun-reel', (_req, res) => {
  res.redirect(302, '/our-lady-of-zeitoun-reel');
});

app.get('/zeitoun-miracle-reel', (_req, res) => {
  res.redirect(302, '/our-lady-of-zeitoun-reel');
});

registerStandaloneReelRoutes({
  slug: 'three-hail-marys-reel',
  mp4Name: 'three-hail-marys-reel.mp4',
  posterName: 'three-hail-marys-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Three-Hail-Marys-Devotion-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Three-Hail-Marys-Cover.jpg',
  pageTitle: 'The Three Hail Marys Devotion & Novena — Saints & Promises | Soul Sanctum',
  eyebrow: 'Soul Sanctum Marian Devotion • Vertical 9:16 HD (1080×1920)',
  heading: 'The Three Hail Marys Devotion & Novena',
  summaryHtml: 'Prayerfully paced illustrated Marian devotion underscored by <strong>Aaron Neville’s <em>Ave Maria</em></strong>—featuring <strong>St. Mechtilde</strong> and <strong>St. Gertrude the Great</strong>, along with <strong>St. Anthony of Padua</strong>, <strong>St. Joan of Arc</strong>, <strong>St. Leonard of Port Maurice</strong>, <strong>St. John Bosco</strong>, and <strong>St. Padre Pio</strong>, Our Lady’s <strong>Three Promises</strong>, the <strong>Nine-Day Three Hail Marys Novena</strong> (Blois & Pope Benedict XV), and the full verbatim consecration prayers.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 3m 46s • 11.1 MB)',
  ver: 3,
  caption: `The Three Hail Marys Devotion & Nine-Day Novena — Recommended by the Saints

Three simple prayers, spoken morning and night, honoring the Most Holy Trinity through the Blessed Virgin Mary—revealed to St. Mechtilde and deeply cherished by St. Gertrude the Great, St. Anthony of Padua, St. Joan of Arc, St. Leonard of Port Maurice, St. John Bosco, St. Padre Pio, and many other saints across eight centuries (troisave.com).

OUR LADY’S THREE PROMISES TO ST. MECHTILDE:
1. Power of the Eternal Father: “With the first, you will ask that, just as God the Father raised me up to a throne of glory without equal, making me the most powerful creature in heaven and on earth, so too I may assist you on earth to strengthen you and drive away from you every power of the enemy.”
2. Wisdom of the Eternal Son: “With the second Hail Mary, you will ask that, just as the Son of God filled me with wisdom to such an extent that I have more knowledge of the Holy Trinity than all the Saints, so too may I help you during the last moments of your life, filling your soul with the light of faith and of true wisdom, so that the shadows of error and ignorance may not darken it.”
3. Love of the Holy Spirit: “With the third, you will ask that, just as the Holy Spirit filled me with the sweetness of His love, and has made me so loving that, after God, I am the sweetest and most merciful, so also may I help you at the hour of your death, filling your soul with such gentleness of divine love that all the sorrow and bitterness of your death may be changed for you into delight.”

THE THREE HAIL MARYS NOVENA (9 Consecutive Days for an Urgent Grace):
Around 1900, Capuchin Father Jean-Baptiste de Chémery at the Sanctuary of Notre-Dame de la Trinité in Blois, France, witnessed remarkable answered prayers when the faithful recited the Three Hail Marys for nine consecutive days for a specific intention—invoking Mary’s Power (Eternal Father), Wisdom (Eternal Son), and Mercy (Holy Spirit). On July 30, 1921, Pope Benedict XV established the worldwide Archconfraternity of the Three Hail Marys (troisave.com).

THE THREE HAIL MARYS PRAYER:
• With all my heart I praise thee, Most Holy Virgin, above all angels and saints in paradise, Daughter of the Eternal Father, and I consecrate to thee my soul with all its faculties. Hail Mary…
  By thy holy and Immaculate Conception, O Mary, make my body pure and my soul holy; preserve me this day/night from mortal sin.

• With all my heart I praise thee, Most Holy Virgin, above all angels and saints in paradise, beloved Mother of the Son of God, and I consecrate to thee my body with all its senses. Hail Mary…
  By thy holy and Immaculate Conception, O Mary, make my body pure and my soul holy; preserve me this day/night from mortal sin.

• With all my heart I praise thee, Most Holy Virgin, above all angels and saints in paradise, beloved Spouse of the Holy Ghost, and I consecrate to thee my heart with all its affections, and beseech thee to obtain for me from the Most Holy Trinity all the graces necessary for salvation. Hail Mary…
  By thy holy and Immaculate Conception, O Mary, make my body pure and my soul holy; preserve me this day/night from mortal sin.

Music: “Ave Maria” — Aaron Neville

#ThreeHailMarys #ThreeHailMarysNovena #StMechtilde #StGertrude #PadrePio #StJoanOfArc #StAlphonsusLiguori #MarianDevotion #AveMaria #CatholicPrayer #HolyTrinity #SoulSanctum`,
});

app.get('/three-hail-marys', (_req, res) => {
  res.redirect(302, '/three-hail-marys-reel');
});

app.get('/3-hail-marys', (_req, res) => {
  res.redirect(302, '/three-hail-marys-reel');
});

registerStandaloneReelRoutes({
  slug: 'mass-of-st-john-reel',
  mp4Name: 'mass-of-st-john-reel.mp4',
  posterName: 'mass-of-st-john-poster.jpg',
  downloadFilename: 'Soul-Sanctum-Mass-of-St-John-Reel.mp4',
  posterDownloadFilename: 'Soul-Sanctum-Mass-of-St-John-Cover.jpg',
  pageTitle: 'The Mass of St. John (Missa S. Ioannis) — Physical & Moral Impossibility | Soul Sanctum',
  eyebrow: 'Soul Sanctum Treasury of Prayers • Vertical 9:16 HD (1080×1920)',
  heading: 'The Mass of St. John (Missa S. Ioannis)',
  summaryHtml: '5½-minute slow, contemplative, prayerfully paced illustrated devotion underscored by <strong>J. S. Bach’s <em>Air on the G String</em> (U.S. Air Force Strings)</strong>—exploring the Sunday Mass obligation (<strong>CCC §§2180–2181</strong>, <strong>Canon 1247–1248 §2</strong>), the Catholic moral theology distinction between <strong>Physical Impossibility</strong> (<em>impossibilitas physica</em>) and <strong>Moral Impossibility</strong> (<em>impossibilitas moralis</em>, <strong>St. Alphonsus Liguori</strong>), and walking step-by-step through the exact copy of <strong>The Mass of St. John</strong> from the <strong>Soul Sanctum Treasury of Prayers</strong>.',
  mp4Label: 'Download Reel MP4 (1080×1920 • 5m 32s • 15.4 MB)',
  ver: 2,
  caption: `The Mass of St. John (Missa S. Ioannis) — Physical Impossibility, Moral Impossibility & Spiritual Union

This prayer is not a substitute for the Sacrifice of the Mass, but a devout practice of uniting oneself spiritually to it when attendance is morally or physically impossible.

THE SUNDAY MASS OBLIGATION (CCC §§2180–2181 • Canon 1247):
Catholics are bound under grave obligation to participate in Holy Mass on Sundays and Holy Days of Obligation, “unless excused for a serious reason (for example, illness, the care of infants) or dispensed by their own pastor.” Deliberate failure without a serious reason is a grave sin.

PHYSICAL IMPOSSIBILITY (Impossibilitas Physica):
Following the classical axiom Impossibilium nulla obligatio est (no one is bound to the impossible), physical impossibility occurs when an objective bodily or external barrier literally prevents attending Mass—such as being bedridden or hospitalized, living where no priest or accessible church exists, imprisonment, or impassable storms and floods.

MORAL IMPOSSIBILITY (Impossibilitas Moralis — St. Alphonsus Liguori):
Taught systematically by St. Alphonsus Liguori (Theologia Moralis), moral impossibility arises when attending Mass is physically conceivable in the abstract, yet only at the cost of grave hardship, serious danger, or violation of a higher duty of charity—such as caring for infants, the sick, or the elderly who cannot be left alone; contagious illness that would endanger others; essential emergency medical or safety work; perilous travel; or fear of grave harm. Mere convenience, sports, laziness, or mild fatigue never excuses. When truly excused, Canon 1248 §2 urges devout prayer and reading of the Sunday Scriptures.

THE MASS OF ST. JOHN (From Soul Sanctum’s Treasury of Prayers):
+ In nomine Patris, et Filii, et Spiritus Sancti. Amen.

• Traditional Confiteor: “I confess to Almighty God, to Blessed Mary ever Virgin, to Blessed Michael the Archangel, to Blessed John the Baptist, to the holy Apostles Peter and Paul, and to all the Saints, that I have sinned exceedingly in thought, word, and deed, through my fault. Therefore I beseech Blessed Mary ever Virgin, Blessed Michael the Archangel, Blessed John the Baptist, the holy Apostles Peter and Paul, and all the Saints, to pray to the Lord our God for me.”
• Kyrie: “Lord, have mercy on us. Christ, have mercy on us. Lord, have mercy on us.”
• Gloria: “Glory be to God on high, and on earth peace to men of good will. We praise Thee. We bless Thee. We adore Thee. We glorify Thee...”
• Liturgy of the Word: (Here, read the Epistle and Gospel from the Missal for the Sunday.)
• Nicene Creed: “I believe in one God, the Father Almighty, Maker of heaven and earth...”
• Act of Contrition & Spiritual Communion (St. Alphonsus Liguori): “My Jesus, I believe that Thou art present in the Blessed Sacrament. I love Thee above all things, and I desire Thee in my soul. Since I cannot now receive Thee sacramentally, come at least spiritually into my heart. As though Thou wert already there, I embrace Thee and unite myself wholly to Thee. Permit not that I should ever be separated from Thee. Amen.”
• Concluding Prayers: Conclude with the Our Father, Hail Mary, and Glory Be, and pray for the Pope and the Church.
+ In nomine Patris, et Filii, et Spiritus Sancti. Amen.

Find the full text and printable PDF in Soul Sanctum’s Treasury of Prayers.
Music: J. S. Bach — “Air on the G String” (United States Air Force Strings, Public Domain)

#MassOfStJohn #MissaSIoannis #SpiritualCommunion #CatholicMoralTheology #StAlphonsusLiguori #SundayMass #Catechism #CatholicPrayer #TreasuryOfPrayers #Eucharist #SoulSanctum`,
});

app.get('/mass-of-st-john', (_req, res) => {
  res.redirect(302, '/mass-of-st-john-reel');
});

app.get('/mass-of-saint-john', (_req, res) => {
  res.redirect(302, '/mass-of-st-john-reel');
});

app.get('/soul-sanctum-logos', (_req, res) => {
  const variations = [
    {
      num: 'I',
      slug: 'variation-1-roman-lapidary',
      name: 'Roman Lapidary',
      font: 'Cinzel Small Caps • Flared Latin Cross',
      desc: 'Monumental Roman basilica small caps with a sculpted, gently flared Latin cross whose crossbar aligns seamlessly with the small-cap capline and rises gracefully above the capital S.',
    },
    {
      num: 'II',
      slug: 'variation-2-cathedral-stacked',
      name: 'Cathedral Stacked',
      font: 'Cormorant Garamond • Stepped Calvary Cross',
      desc: 'Two-tier editorial crest with flanked SOUL above SANCTUM, featuring a slender gilded cross resting on a subtle two-step Calvary base.',
    },
    {
      num: 'III',
      slug: 'variation-3-monastic-illuminated',
      name: 'Monastic Illuminated',
      font: 'EB Garamond • Trefoil Cross Bottony',
      desc: 'Classical Renaissance scriptorium small caps pairing alabaster ivory SOUL with antique gold SANCTUM and a Trinitarian trefoil-budded Cross Bottony.',
    },
    {
      num: 'IV',
      slug: 'variation-4-sanctuary-monstrance',
      name: 'Sanctuary Monstrance',
      font: 'Cinzel Medium • Radiant Cross-T & Double Cartouche',
      desc: 'Wide-tracked small caps framed in a double-hairline sanctuary cartouche with four delicate diagonal glory rays radiating from the cross intersection.',
    },
    {
      num: 'V',
      slug: 'variation-5-modern-minimal',
      name: 'Modern Sacred Minimal',
      font: 'Marcellus Small Caps • Luminous Gold Cross',
      desc: 'Airy contemporary wordmark in alabaster ivory accented by a crisp golden-ratio Roman cross and subtle gold interpunct—razor-sharp at both mobile header and banner sizes.',
    },
  ];

  const cardsHtml = variations
    .map(
      (v) => `
    <article class="card">
      <div class="card-head">
        <div>
          <span class="eyebrow">Variation ${v.num} • ${v.font}</span>
          <h2>${v.name}</h2>
        </div>
        <div class="theme-pills" role="group" aria-label="Preview background">
          <button class="pill active" onclick="setCardMode('${v.slug}','dark',this)">Dark Sanctuary</button>
          <button class="pill" onclick="setCardMode('${v.slug}','parchment',this)">Warm Parchment</button>
        </div>
      </div>
      <div class="preview-box" id="box-${v.slug}">
        <img id="img-${v.slug}" src="/downloads/logos/${v.slug}-dark-card.png?v=3" alt="Soul Sanctum Logo Variation ${v.num}: ${v.name}" loading="lazy" />
      </div>
      <p class="desc">${v.desc}</p>
      <div class="actions">
        <a class="btn primary" href="/downloads/logos/${v.slug}-gold-transparent.png?v=3" download="Soul-Sanctum-${v.slug}-Gold-Transparent.png">Download Gold PNG (Transparent)</a>
        <a class="btn" href="/downloads/logos/${v.slug}-light-transparent.png?v=3" download="Soul-Sanctum-${v.slug}-Espresso-Transparent.png">Download Dark-Ink PNG (Transparent)</a>
        <a class="btn" href="/downloads/logos/${v.slug}-dark-card.png?v=3" download="Soul-Sanctum-${v.slug}-Dark-Card.png">Dark Card PNG</a>
        <a class="btn" href="/downloads/logos/${v.slug}-parchment-card.png?v=3" download="Soul-Sanctum-${v.slug}-Parchment-Card.png">Parchment Card PNG</a>
      </div>
    </article>`
    )
    .join('\n');

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Soul Sanctum — Five Cross-T Wordmark Variations</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root { --bg: #0f0b08; --card: #18120d; --border: #2e2319; --gold: #dfc075; --text: #f3ece0; --muted: #b7a892; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--bg); color: var(--text); font-family: 'Plus Jakarta Sans', system-ui, sans-serif; line-height: 1.55; }
    .wrap { max-width: 1080px; margin: 0 auto; padding: 40px 20px 72px; }
    header { text-align: center; margin-bottom: 36px; border-bottom: 1px solid var(--border); padding-bottom: 28px; }
    .top-eye { font-family: 'Cinzel', serif; font-size: 12px; letter-spacing: 0.24em; text-transform: uppercase; color: var(--gold); display: block; margin-bottom: 10px; }
    h1 { font-family: 'Cinzel', serif; font-size: clamp(26px, 4vw, 38px); font-weight: 600; margin: 0 0 12px; color: #f8efd9; letter-spacing: 0.04em; }
    header p { color: var(--muted); max-width: 680px; margin: 0 auto 20px; font-size: 15px; }
    .global-bar { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 22px; margin-bottom: 28px; }
    .card-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
    .eyebrow { font-family: 'Cinzel', serif; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold); display: block; margin-bottom: 4px; }
    h2 { font-family: 'Cinzel', serif; font-size: 22px; margin: 0; color: #f7eed9; font-weight: 600; }
    .preview-box { border-radius: 12px; overflow: hidden; border: 1px solid #2b2016; background: #0d0906; }
    .preview-box img { width: 100%; height: auto; display: block; }
    .desc { color: var(--muted); font-size: 14px; margin: 14px 0 16px; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; }
    .btn { display: inline-flex; align-items: center; gap: 6px; padding: 9px 14px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: 500; border: 1px solid #3c2e20; color: var(--text); background: #211912; transition: all .15s; cursor: pointer; }
    .btn:hover { border-color: var(--gold); color: #fff; }
    .btn.primary { background: linear-gradient(135deg, #d7b25f, #a97c29); color: #16100a; border-color: transparent; font-weight: 600; }
    .btn.primary:hover { filter: brightness(1.08); }
    .theme-pills { display: inline-flex; background: #110c08; border: 1px solid #2e2319; border-radius: 999px; padding: 3px; gap: 3px; }
    .pill { border: 0; background: transparent; color: var(--muted); font-size: 12px; font-weight: 500; padding: 6px 12px; border-radius: 999px; cursor: pointer; }
    .pill.active { background: #2d2116; color: var(--gold); }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <span class="top-eye">Soul Sanctum Brand Identity Study</span>
      <h1>Five Cross-Integrated Wordmark Variations</h1>
      <p>Each design sets <strong>SOUL SANCTUM</strong> in true small caps so the sacred cross replaces the letter <strong>“T”</strong> in <em>SANCTUM</em>—aligning the crossbar with the small-cap top line for effortless readability while the vertical stem rises gracefully above.</p>
      <div class="global-bar">
        <button class="btn" onclick="setAllMode('dark')">Preview All on Dark Sanctuary</button>
        <button class="btn" onclick="setAllMode('parchment')">Preview All on Warm Parchment</button>
        <a class="btn primary" href="/downloads/logos/soul-sanctum-5-variations-sheet.png?v=3" download="Soul-Sanctum-All-5-Logo-Variations.png">Download All-5 Comparison Sheet (PNG)</a>
      </div>
    </header>
    ${cardsHtml}
  </div>
  <script>
    function setCardMode(slug, mode, btn) {
      const img = document.getElementById('img-' + slug);
      img.src = '/downloads/logos/' + slug + '-' + (mode === 'dark' ? 'dark-card' : 'parchment-card') + '.png?v=3';
      const parent = btn.parentElement;
      parent.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
    }
    function setAllMode(mode) {
      document.querySelectorAll('.card').forEach(card => {
        const pills = card.querySelectorAll('.pill');
        const target = mode === 'dark' ? pills[0] : pills[1];
        if (target) target.click();
      });
    }
  </script>
</body>
</html>`);
});

app.get('/roman-lapidary-logos', (_req, res) => {
  const variations = [
    {
      num: 'I',
      slug: 'lapidary-1-imperial-basilica',
      name: 'Imperial Basilica',
      font: 'Cinzel Small Caps • Pure Chiseled Short-Beam Cross',
      desc: 'Classic Roman basilica small caps with a sculpted, gently flared Latin cross whose short upper beam aligns cleanly with the capital S cap height, accented by a fine chiseled bevel highlight and hairline diamond rule.',
    },
    {
      num: 'II',
      slug: 'lapidary-2-vatican-filigree',
      name: 'Vatican Filigree',
      font: 'Cinzel Small Caps • Goldsmith C-Volute Cross & Filigree Divider',
      desc: 'Refined Roman lapidary wordmark enriched with delicate goldsmith C-volute filigree scrolls and tiny pearl buds cradling the cross intersection, paired with a symmetrical S-scroll filigree divider beneath.',
    },
    {
      num: 'III',
      slug: 'lapidary-3-baroque-filigree',
      name: 'Baroque Filigree Crest',
      font: 'Cinzel Small Caps • Pierced Lace Cross & Twin Filigree Borders',
      desc: 'Ornate reliquary-inspired lapidary crest featuring a pierced inner-engraved short cross with pearl finials and filigree aureole, framed between mirrored upper and lower baroque scrollwork borders.',
    },
    {
      num: 'IV',
      slug: 'lapidary-4-cathedral-inscription',
      name: 'Cathedral Inscription',
      font: 'Cinzel Bold Small Caps • Stepped Altar Plinth & Portal Rules',
      desc: 'Monumental stone-carved weight in Cinzel Bold with a two-step altar plinth at the foot of the short-beam cross, anchored between twin parallel Roman architectural rules with square corner stops.',
    },
    {
      num: 'V',
      slug: 'lapidary-5-twotone-sanctuary',
      name: 'Two-Tone Sanctuary',
      font: 'Cinzel Small Caps • Alabaster Ivory Letters & Burnished Gold Cross',
      desc: 'Regal two-tone lapidary contrast setting SOUL and SANC/UM in warm alabaster ivory (or deep espresso on parchment) so the short-beam gold cross with its subtle diamond glory medallion shines as the sacred centerpiece.',
    },
  ];

  const cardsHtml = variations
    .map(
      (v) => `
    <article class="card">
      <div class="card-head">
        <div>
          <span class="eyebrow">Roman Lapidary ${v.num} • ${v.font}</span>
          <h2>${v.name}</h2>
        </div>
        <div class="theme-pills" role="group" aria-label="Preview background">
          <button class="pill active" onclick="setCardMode('${v.slug}','dark',this)">Dark Sanctuary</button>
          <button class="pill" onclick="setCardMode('${v.slug}','parchment',this)">Warm Parchment</button>
        </div>
      </div>
      <div class="preview-box">
        <img id="img-${v.slug}" src="/downloads/logos/${v.slug}-dark-card.png?v=5" alt="Soul Sanctum Roman Lapidary ${v.num}: ${v.name}" loading="lazy" />
      </div>
      <p class="desc">${v.desc}</p>
      <div class="actions">
        <a class="btn primary" href="/downloads/logos/${v.slug}-gold-transparent.png?v=5" download="Soul-Sanctum-${v.slug}-Gold-Transparent.png">Download Gold PNG (Transparent)</a>
        <a class="btn" href="/downloads/logos/${v.slug}-light-transparent.png?v=5" download="Soul-Sanctum-${v.slug}-Espresso-Transparent.png">Download Dark-Ink PNG (Transparent)</a>
        <a class="btn" href="/downloads/logos/${v.slug}-dark-card.png?v=5" download="Soul-Sanctum-${v.slug}-Dark-Card.png">Dark Card PNG</a>
        <a class="btn" href="/downloads/logos/${v.slug}-parchment-card.png?v=5" download="Soul-Sanctum-${v.slug}-Parchment-Card.png">Parchment Card PNG</a>
      </div>
    </article>`
    )
    .join('\n');

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Soul Sanctum — Five Roman Lapidary Variations (Short Cross &amp; Filigree)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root { --bg: #0f0b08; --card: #18120d; --border: #2e2319; --gold: #dfc075; --text: #f3ece0; --muted: #b7a892; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--bg); color: var(--text); font-family: 'Plus Jakarta Sans', system-ui, sans-serif; line-height: 1.55; }
    .wrap { max-width: 1080px; margin: 0 auto; padding: 40px 20px 72px; }
    header { text-align: center; margin-bottom: 36px; border-bottom: 1px solid var(--border); padding-bottom: 28px; }
    .top-eye { font-family: 'Cinzel', serif; font-size: 12px; letter-spacing: 0.24em; text-transform: uppercase; color: var(--gold); display: block; margin-bottom: 10px; }
    h1 { font-family: 'Cinzel', serif; font-size: clamp(25px, 4vw, 37px); font-weight: 600; margin: 0 0 12px; color: #f8efd9; letter-spacing: 0.04em; }
    header p { color: var(--muted); max-width: 700px; margin: 0 auto 20px; font-size: 15px; }
    .global-bar { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 22px; margin-bottom: 28px; }
    .card-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
    .eyebrow { font-family: 'Cinzel', serif; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold); display: block; margin-bottom: 4px; }
    h2 { font-family: 'Cinzel', serif; font-size: 22px; margin: 0; color: #f7eed9; font-weight: 600; }
    .preview-box { border-radius: 12px; overflow: hidden; border: 1px solid #2b2016; background: #0d0906; }
    .preview-box img { width: 100%; height: auto; display: block; }
    .desc { color: var(--muted); font-size: 14px; margin: 14px 0 16px; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; }
    .btn { display: inline-flex; align-items: center; gap: 6px; padding: 9px 14px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: 500; border: 1px solid #3c2e20; color: var(--text); background: #211912; transition: all .15s; cursor: pointer; }
    .btn:hover { border-color: var(--gold); color: #fff; }
    .btn.primary { background: linear-gradient(135deg, #d7b25f, #a97c29); color: #16100a; border-color: transparent; font-weight: 600; }
    .btn.primary:hover { filter: brightness(1.08); }
    .theme-pills { display: inline-flex; background: #110c08; border: 1px solid #2e2319; border-radius: 999px; padding: 3px; gap: 3px; }
    .pill { border: 0; background: transparent; color: var(--muted); font-size: 12px; font-weight: 500; padding: 6px 12px; border-radius: 999px; cursor: pointer; }
    .pill.active { background: #2d2116; color: var(--gold); }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <span class="top-eye">Soul Sanctum • Roman Lapidary Collection</span>
      <h1>Five Roman Lapidary Variations</h1>
      <p>Five refined expressions of the <strong>Roman Lapidary</strong> small-caps wordmark with a shortened upper cross beam aligned cleanly to the capital <strong>S</strong> cap height—including two goldsmith <strong>filigree</strong> editions.</p>
      <div class="global-bar">
        <button class="btn" onclick="setAllMode('dark')">Preview All on Dark Sanctuary</button>
        <button class="btn" onclick="setAllMode('parchment')">Preview All on Warm Parchment</button>
        <a class="btn primary" href="/downloads/logos/roman-lapidary-5-variations-sheet.png?v=5" download="Soul-Sanctum-Roman-Lapidary-5-Variations.png">Download All-5 Comparison Sheet (PNG)</a>
      </div>
    </header>
    ${cardsHtml}
  </div>
  <script>
    function setCardMode(slug, mode, btn) {
      const img = document.getElementById('img-' + slug);
      img.src = '/downloads/logos/' + slug + '-' + (mode === 'dark' ? 'dark-card' : 'parchment-card') + '.png?v=5';
      const parent = btn.parentElement;
      parent.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
    }
    function setAllMode(mode) {
      document.querySelectorAll('.card').forEach(card => {
        const pills = card.querySelectorAll('.pill');
        const target = mode === 'dark' ? pills[0] : pills[1];
        if (target) target.click();
      });
    }
  </script>
</body>
</html>`);
});

app.get('/soul-sanctum-colors', (_req, res) => {
  const palettes = [
    {
      num: 'I',
      slug: 'color-1-black-gold',
      name: 'Black & Gold',
      subtitle: 'Jet Obsidian Ink • Burnished 24k Gold Cross',
      defaultMode: 'light',
      darkLabel: 'Obsidian Dark Edition',
      swatches: [
        { hex: '#0B0B0C', label: 'Obsidian Black' },
        { hex: '#C89B3C', label: 'Burnished Gold' },
        { hex: '#FAF8F4', label: 'Alabaster' },
      ],
      desc: 'Classic liturgical austerity and authority: deep matte obsidian-black Roman small caps paired with a sculpted burnished 24k gold Cross-T. Switch to the Obsidian Dark Edition to see the velvet-black & champagne-gold dark masthead.',
      downloads: [
        { label: 'Download Transparent PNG (Black + Gold Cross)', file: 'color-1-black-gold-transparent.png', name: 'Soul-Sanctum-Black-Gold-Transparent.png', primary: true },
        { label: 'Alabaster Card PNG', file: 'color-1-black-gold-light-card.png', name: 'Soul-Sanctum-Black-Gold-Alabaster.png' },
        { label: 'Parchment Card PNG', file: 'color-1-black-gold-parchment-card.png', name: 'Soul-Sanctum-Black-Gold-Parchment.png' },
        { label: 'Obsidian Dark Card PNG', file: 'color-1-black-gold-dark-card.png', name: 'Soul-Sanctum-Black-Gold-Obsidian-Dark.png' },
      ],
    },
    {
      num: 'II',
      slug: 'color-2-gray-gold',
      name: 'Gray & Gold',
      subtitle: 'Architectural Slate & Pewter Gray • Burnished Gold Cross',
      defaultMode: 'light',
      darkLabel: 'Graphite Obsidian',
      swatches: [
        { hex: '#484D56', label: 'Cathedral Slate' },
        { hex: '#9CA4B0', label: 'Cool Pewter' },
        { hex: '#C89B3C', label: 'Burnished Gold' },
      ],
      desc: 'Understated architectural stonework: cool slate-gray small caps soften the wordmark so the burnished gold Cross-T commands the eye without harsh contrast. Includes a matched cool-pewter edition for dark headers.',
      downloads: [
        { label: 'Transparent PNG — Slate Gray (Light BG)', file: 'color-2-gray-gold-transparent.png', name: 'Soul-Sanctum-Gray-Gold-LightBG-Transparent.png', primary: true },
        { label: 'Transparent PNG — Pewter Gray (Dark BG)', file: 'color-2-gray-gold-dark-transparent.png', name: 'Soul-Sanctum-Gray-Gold-DarkBG-Transparent.png' },
        { label: 'Alabaster Card PNG', file: 'color-2-gray-gold-light-card.png', name: 'Soul-Sanctum-Gray-Gold-Alabaster.png' },
        { label: 'Graphite Dark Card PNG', file: 'color-2-gray-gold-dark-card.png', name: 'Soul-Sanctum-Gray-Gold-Graphite-Dark.png' },
      ],
    },
    {
      num: 'III',
      slug: 'color-3-silver-gold',
      name: 'Silver & Gold',
      subtitle: 'Brushed Sterling Silver Metallic • Luminous 24k Gold Cross',
      defaultMode: 'dark',
      darkLabel: 'Midnight Obsidian (Signature)',
      swatches: [
        { hex: '#DCE3EC', label: 'Sterling Silver' },
        { hex: '#8E99A8', label: 'Brushed Platinum' },
        { hex: '#E6C265', label: '24k Gold Cross' },
      ],
      desc: 'Sacred reliquary mixed-metal elegance: multi-stop brushed sterling silver lettering crowned by a glowing 24k gold Cross-T. Especially radiant on Midnight Obsidian for dark sanctuary headers and documentary reels.',
      downloads: [
        { label: 'Transparent PNG — Sterling Silver (Dark BG)', file: 'color-3-silver-gold-dark-transparent.png', name: 'Soul-Sanctum-Silver-Gold-DarkBG-Transparent.png', primary: true },
        { label: 'Transparent PNG — Platinum Silver (Light BG)', file: 'color-3-silver-gold-transparent.png', name: 'Soul-Sanctum-Silver-Gold-LightBG-Transparent.png' },
        { label: 'Midnight Obsidian Card PNG', file: 'color-3-silver-gold-dark-card.png', name: 'Soul-Sanctum-Silver-Gold-Obsidian.png' },
        { label: 'Porcelain White Card PNG', file: 'color-3-silver-gold-light-card.png', name: 'Soul-Sanctum-Silver-Gold-Porcelain.png' },
      ],
    },
    {
      num: 'IV',
      slug: 'color-4-darkblue-gold',
      name: 'Dark Blue & Gold',
      subtitle: 'Marian Midnight Navy • Burnished 24k Gold Cross',
      defaultMode: 'light',
      darkLabel: 'Marian Navy Dark Edition',
      swatches: [
        { hex: '#112A54', label: 'Marian Midnight Blue' },
        { hex: '#0B1B38', label: 'Deep Sanctuary Navy' },
        { hex: '#C89B3C', label: 'Burnished Gold' },
      ],
      desc: 'Regal Marian sapphire-navy paired with antique gold: deep midnight-blue small caps give unmistakable Catholic heritage warmth and timeless print authority, paired with a matching Marian Navy dark sanctuary lockup.',
      downloads: [
        { label: 'Download Transparent PNG (Dark Blue + Gold Cross)', file: 'color-4-darkblue-gold-transparent.png', name: 'Soul-Sanctum-DarkBlue-Gold-Transparent.png', primary: true },
        { label: 'Alabaster Card PNG', file: 'color-4-darkblue-gold-light-card.png', name: 'Soul-Sanctum-DarkBlue-Gold-Alabaster.png' },
        { label: 'Parchment Card PNG', file: 'color-4-darkblue-gold-parchment-card.png', name: 'Soul-Sanctum-DarkBlue-Gold-Parchment.png' },
        { label: 'Marian Navy Dark Card PNG', file: 'color-4-darkblue-gold-dark-card.png', name: 'Soul-Sanctum-DarkBlue-Gold-Marian-Navy.png' },
      ],
    },
  ];

  const cardsHtml = palettes
    .map(
      (p) => `
    <article class="card" data-slug="${p.slug}">
      <div class="card-head">
        <div>
          <span class="eyebrow">Colorway ${p.num} · ${p.subtitle}</span>
          <h2>${p.name}</h2>
        </div>
        <div class="surface-tabs" role="group" aria-label="Surface preview">
          <button class="tab ${p.defaultMode === 'light' ? 'active' : ''}" onclick="setSurface('${p.slug}','light',this)">Alabaster White</button>
          <button class="tab" onclick="setSurface('${p.slug}','parchment',this)">Warm Parchment</button>
          <button class="tab ${p.defaultMode === 'dark' ? 'active' : ''}" onclick="setSurface('${p.slug}','dark',this)">${p.darkLabel}</button>
        </div>
      </div>
      <div class="preview-box">
        <img id="img-${p.slug}" src="/downloads/logos/${p.slug}-${p.defaultMode}-card.png?v=2" alt="Soul Sanctum ${p.name} Logo Variation" loading="lazy" />
      </div>
      <div class="meta-row">
        <div class="swatches">
          ${p.swatches.map((s) => `<span class="swatch"><i style="background:${s.hex}"></i><span>${s.label} <code>${s.hex}</code></span></span>`).join('')}
        </div>
      </div>
      <p class="desc">${p.desc}</p>
      <div class="actions">
        ${p.downloads
          .map(
            (d) =>
              `<a class="btn ${d.primary ? 'primary' : ''}" href="/downloads/logos/${d.file}?v=2" download="${d.name}">${d.label}</a>`
          )
          .join('')}
      </div>
    </article>`
    )
    .join('\n');

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Soul Sanctum — Color Variations with Gold Cross</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root { --bg: #0e0b08; --card: #16120d; --border: #2e2419; --gold: #dfc075; --text: #f3ece0; --muted: #b5a792; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--bg); color: var(--text); font-family: 'Plus Jakarta Sans', system-ui, sans-serif; line-height: 1.55; }
    .wrap { max-width: 1120px; margin: 0 auto; padding: 44px 22px 80px; }
    header { text-align: center; margin-bottom: 38px; border-bottom: 1px solid var(--border); padding-bottom: 30px; }
    .top-eye { font-family: 'Cinzel', serif; font-size: 12px; letter-spacing: 0.26em; text-transform: uppercase; color: var(--gold); display: block; margin-bottom: 10px; }
    h1 { font-family: 'Cinzel', serif; font-size: clamp(26px, 4vw, 40px); font-weight: 600; margin: 0 0 12px; color: #f9f0dc; letter-spacing: 0.04em; }
    header p { color: var(--muted); max-width: 720px; margin: 0 auto 22px; font-size: 15px; }
    .global-bar { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
    .card { background: var(--card); border: 1px solid var(--border); padding: 24px; margin-bottom: 30px; }
    .card-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; margin-bottom: 16px; }
    .eyebrow { font-family: 'Cinzel', serif; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); display: block; margin-bottom: 4px; }
    h2 { font-family: 'Cinzel', serif; font-size: 24px; margin: 0; color: #f8efd9; font-weight: 600; }
    .preview-box { border: 1px solid #2b2218; background: #0c0906; overflow: hidden; }
    .preview-box img { width: 100%; height: auto; display: block; }
    .meta-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-top: 14px; padding-top: 14px; border-top: 1px solid rgba(223,192,117,0.14); }
    .swatches { display: flex; flex-wrap: wrap; gap: 16px; }
    .swatch { display: inline-flex; align-items: center; gap: 8px; font-size: 12.5px; color: #d7cbb8; }
    .swatch i { width: 16px; height: 16px; display: inline-block; border: 1px solid rgba(255,255,255,0.22); }
    .swatch code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11.5px; color: #9c8e79; margin-left: 2px; }
    .desc { color: var(--muted); font-size: 14px; margin: 14px 0 18px; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; }
    .btn { display: inline-flex; align-items: center; gap: 6px; padding: 9px 14px; text-decoration: none; font-size: 13px; font-weight: 500; border: 1px solid #3c2f21; color: var(--text); background: #201912; transition: all .15s; cursor: pointer; }
    .btn:hover { border-color: var(--gold); color: #fff; }
    .btn.primary { background: linear-gradient(135deg, #dfc075, #b0822a); color: #16100a; border-color: transparent; font-weight: 600; }
    .btn.primary:hover { filter: brightness(1.07); }
    .surface-tabs { display: inline-flex; background: #100c08; border: 1px solid #2e2419; padding: 3px; gap: 3px; }
    .tab { border: 0; background: transparent; color: var(--muted); font-size: 12px; font-weight: 500; padding: 7px 12px; cursor: pointer; transition: all .15s; }
    .tab:hover { color: #f4ebd8; }
    .tab.active { background: #2c2116; color: var(--gold); }
    .sheet-card { margin-top: 38px; background: var(--card); border: 1px solid rgba(223,192,117,0.32); padding: 24px; }
    .sheet-card h2 { margin-bottom: 14px; }
    .sheet-card img { width: 100%; height: auto; display: block; border: 1px solid #2b2218; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <span class="top-eye">Soul Sanctum · Gold Cross Colorway Study</span>
      <h1>Four Color Variations with the Cross in Gold</h1>
      <p>Side-by-side study of the approved <strong>Soul Sanctum</strong> Roman Lapidary wordmark across four signature palettes—<strong>Black &amp; Gold</strong>, <strong>Gray &amp; Gold</strong>, <strong>Silver &amp; Gold</strong>, and <strong>Dark Blue &amp; Gold</strong>—always keeping the sculpted Latin Cross in burnished 24k gold.</p>
      <div class="global-bar">
        <button class="btn" onclick="setAllSurface('light')">Preview All on Alabaster White</button>
        <button class="btn" onclick="setAllSurface('parchment')">Preview All on Warm Parchment</button>
        <button class="btn" onclick="setAllSurface('dark')">Preview All Dark Editions</button>
        <a class="btn primary" href="/downloads/logos/soul-sanctum-4-color-variations-sheet.png?v=2" download="Soul-Sanctum-4-Color-Variations-Gold-Cross.png">Download All-4 Comparison Sheet (PNG)</a>
      </div>
    </header>
    ${cardsHtml}
    <section class="sheet-card">
      <span class="eyebrow">Side-by-Side Overview</span>
      <h2>All Four Palettes Compared</h2>
      <img src="/downloads/logos/soul-sanctum-4-color-variations-sheet.png?v=2" alt="Soul Sanctum 4 Color Variations Comparison Sheet" loading="lazy" />
    </section>
  </div>
  <script>
    function setSurface(slug, mode, btn) {
      const img = document.getElementById('img-' + slug);
      img.src = '/downloads/logos/' + slug + '-' + mode + '-card.png?v=2';
      const parent = btn.parentElement;
      parent.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
    }
    function setAllSurface(mode) {
      const idx = mode === 'light' ? 0 : mode === 'parchment' ? 1 : 2;
      document.querySelectorAll('.card').forEach(card => {
        const tabs = card.querySelectorAll('.tab');
        if (tabs[idx]) tabs[idx].click();
      });
    }
  </script>
</body>
</html>`);
});

app.get('/logo-colors', (_req, res) => {
  res.redirect(302, '/soul-sanctum-colors');
});

app.get('/small-caps-logos', (_req, res) => {
  const variations = [
    {
      num: 'I',
      slug: 'smallcaps-1-trajan-imperial',
      name: 'Trajan Imperial',
      font: 'Cinzel Medium • Airy Wide-Tracked Monumental Small Caps',
      desc: 'Stately wide-tracked Cinzel proportions with tall monumental capitals paired with crisp 68% small caps and a capline-aligned, symmetrically flared Cross-T over a fine diamond rule.',
    },
    {
      num: 'II',
      slug: 'smallcaps-2-garamond-breviary',
      name: 'Garamond Breviary',
      font: 'EB Garamond • Classic Vatican Missal & Breviary Small Caps',
      desc: 'Warm Renaissance book-title proportions in EB Garamond—the enduring typeface of Catholic missals and breviaries—with harmonious small-cap rhythm and a weight-matched flared Cross-T.',
    },
    {
      num: 'III',
      slug: 'smallcaps-3-cormorant-cathedral',
      name: 'Cormorant Cathedral',
      font: 'Cormorant Garamond • High-Contrast Sculpted Editorial Small Caps',
      desc: 'Tall, aristocratic high-contrast serif proportions in Cormorant Garamond with refined razor-crisp terminals framed between delicate upper and lower architectural hairline rules.',
    },
    {
      num: 'IV',
      slug: 'smallcaps-4-baskerville-abbey',
      name: 'Baskerville Abbey',
      font: 'Libre Baskerville • Stately Ecclesiastical Print Small Caps',
      desc: 'Dignified 18th-century ecclesiastical print typography in Libre Baskerville—generous open bowls, sturdy authority, and effortless legibility even at compact header sizes.',
    },
    {
      num: 'V',
      slug: 'smallcaps-5-crimson-missal',
      name: 'Crimson Missal',
      font: 'Crimson Pro • Two-Tone Alabaster Ivory & Burnished Gold Cross-T',
      desc: 'Soul Sanctum’s own liturgical reading serif in crisp modern small caps—contrasting luminous alabaster ivory letters (or deep espresso on parchment) against a warm antique gold Cross-T.',
    },
  ];

  const cardsHtml = variations
    .map(
      (v) => `
    <article class="card">
      <div class="card-head">
        <div>
          <span class="eyebrow">Small Caps ${v.num} • ${v.font}</span>
          <h2>${v.name}</h2>
        </div>
        <div class="theme-pills" role="group" aria-label="Preview background">
          <button class="pill active" onclick="setCardMode('${v.slug}','dark',this)">Dark Sanctuary</button>
          <button class="pill" onclick="setCardMode('${v.slug}','parchment',this)">Warm Parchment</button>
        </div>
      </div>
      <div class="preview-box">
        <img id="img-${v.slug}" src="/downloads/logos/${v.slug}-dark-card.png?v=1" alt="Soul Sanctum Small Caps ${v.num}: ${v.name}" loading="lazy" />
      </div>
      <p class="desc">${v.desc}</p>
      <div class="actions">
        <a class="btn primary" href="/downloads/logos/${v.slug}-gold-transparent.png?v=1" download="Soul-Sanctum-${v.slug}-Gold-Transparent.png">Download Gold PNG (Transparent)</a>
        <a class="btn" href="/downloads/logos/${v.slug}-light-transparent.png?v=1" download="Soul-Sanctum-${v.slug}-Espresso-Transparent.png">Download Dark-Ink PNG (Transparent)</a>
        <a class="btn" href="/downloads/logos/${v.slug}-dark-card.png?v=1" download="Soul-Sanctum-${v.slug}-Dark-Card.png">Dark Card PNG</a>
        <a class="btn" href="/downloads/logos/${v.slug}-parchment-card.png?v=1" download="Soul-Sanctum-${v.slug}-Parchment-Card.png">Parchment Card PNG</a>
      </div>
    </article>`
    )
    .join('\n');

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Soul Sanctum — Five Small-Caps Serif Wordmark Variations</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root { --bg: #0f0b08; --card: #18120d; --border: #2e2319; --gold: #dfc075; --text: #f3ece0; --muted: #b7a892; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--bg); color: var(--text); font-family: 'Plus Jakarta Sans', system-ui, sans-serif; line-height: 1.55; }
    .wrap { max-width: 1080px; margin: 0 auto; padding: 40px 20px 72px; }
    header { text-align: center; margin-bottom: 36px; border-bottom: 1px solid var(--border); padding-bottom: 28px; }
    .top-eye { font-family: 'Cinzel', serif; font-size: 12px; letter-spacing: 0.24em; text-transform: uppercase; color: var(--gold); display: block; margin-bottom: 10px; }
    h1 { font-family: 'Cinzel', serif; font-size: clamp(25px, 4vw, 37px); font-weight: 600; margin: 0 0 12px; color: #f8efd9; letter-spacing: 0.04em; }
    header p { color: var(--muted); max-width: 720px; margin: 0 auto 20px; font-size: 15px; }
    .global-bar { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 22px; margin-bottom: 28px; }
    .card-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
    .eyebrow { font-family: 'Cinzel', serif; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold); display: block; margin-bottom: 4px; }
    h2 { font-family: 'Cinzel', serif; font-size: 22px; margin: 0; color: #f7eed9; font-weight: 600; }
    .preview-box { border-radius: 12px; overflow: hidden; border: 1px solid #2b2016; background: #0d0906; }
    .preview-box img { width: 100%; height: auto; display: block; }
    .desc { color: var(--muted); font-size: 14px; margin: 14px 0 16px; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; }
    .btn { display: inline-flex; align-items: center; gap: 6px; padding: 9px 14px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: 500; border: 1px solid #3c2e20; color: var(--text); background: #211912; transition: all .15s; cursor: pointer; }
    .btn:hover { border-color: var(--gold); color: #fff; }
    .btn.primary { background: linear-gradient(135deg, #d7b25f, #a97c29); color: #16100a; border-color: transparent; font-weight: 600; }
    .btn.primary:hover { filter: brightness(1.08); }
    .theme-pills { display: inline-flex; background: #110c08; border: 1px solid #2e2319; border-radius: 999px; padding: 3px; gap: 3px; }
    .pill { border: 0; background: transparent; color: var(--muted); font-size: 12px; font-weight: 500; padding: 6px 12px; border-radius: 999px; cursor: pointer; }
    .pill.active { background: #2d2116; color: var(--gold); }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <span class="top-eye">Soul Sanctum • Classical Small-Caps Collection</span>
      <h1>Five Small-Caps Serif Variations</h1>
      <p>Five distinct liturgical serif interpretations of <strong>Soul Sanctum</strong> in true small caps—each custom-tailored with the matched-weight, capline-aligned flared <strong>Cross-T</strong> calibrated to every typeface’s exact stem weight and proportions.</p>
      <div class="global-bar">
        <button class="btn" onclick="setAllMode('dark')">Preview All on Dark Sanctuary</button>
        <button class="btn" onclick="setAllMode('parchment')">Preview All on Warm Parchment</button>
        <a class="btn primary" href="/downloads/logos/soul-sanctum-smallcaps-5-sheet.png?v=1" download="Soul-Sanctum-Small-Caps-5-Variations.png">Download All-5 Comparison Sheet (PNG)</a>
      </div>
    </header>
    ${cardsHtml}
  </div>
  <script>
    function setCardMode(slug, mode, btn) {
      const img = document.getElementById('img-' + slug);
      img.src = '/downloads/logos/' + slug + '-' + (mode === 'dark' ? 'dark-card' : 'parchment-card') + '.png?v=1';
      const parent = btn.parentElement;
      parent.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
    }
    function setAllMode(mode) {
      document.querySelectorAll('.card').forEach(card => {
        const pills = card.querySelectorAll('.pill');
        const target = mode === 'dark' ? pills[0] : pills[1];
        if (target) target.click();
      });
    }
  </script>
</body>
</html>`);
});

app.get('/nativity-designs', (_req, res) => {
  const designs = [
    {
      num: 'Design I',
      style: 'Midnight Bethlehem Silhouette · Widescreen 16:9',
      title: 'Nativity Silhouette in Front of Soul Sanctum',
      img: '/downloads/nativity/soul-sanctum-nativity-1-silhouette.jpg?v=3',
      png: '/downloads/nativity/soul-sanctum-nativity-1-silhouette.png?v=3',
      jpg: '/downloads/nativity/soul-sanctum-nativity-1-silhouette.jpg?v=3',
      pngName: 'Soul-Sanctum-Nativity-Design-1-Silhouette.png',
      jpgName: 'Soul-Sanctum-Nativity-Design-1-Silhouette.jpg',
      desc: 'A refined, compact Nativity silhouette—Mary and Joseph kneeling beside the Christ Child in the manger beneath a rustic timber stable, flanked by an ox, donkey, shepherds, and lambs—set completely level with the baseline and capline of the burnished-gold Soul Sanctum wordmark beneath the Star of Bethlehem.',
      extraLinks: [
        { href: '/downloads/nativity/soul-sanctum-nativity-silhouette-transparent.png?v=3', name: 'Soul-Sanctum-Nativity-Silhouette-Lockup-Transparent.png', label: 'Transparent Lockup PNG' },
        { href: '/downloads/nativity/soul-sanctum-nativity-silhouette-only-transparent.png?v=3', name: 'Soul-Sanctum-Nativity-Silhouette-Cutout-Transparent.png', label: 'Silhouette Cutout PNG' },
      ],
    },
    {
      num: 'Design II',
      style: 'Gothic Cathedral Stained Glass · Widescreen 16:9',
      title: 'Cathedral Stained-Glass Arch & Golden Starlight',
      img: '/downloads/nativity/soul-sanctum-nativity-2-stained-glass.jpg?v=1',
      png: '/downloads/nativity/soul-sanctum-nativity-2-stained-glass.png?v=1',
      jpg: '/downloads/nativity/soul-sanctum-nativity-2-stained-glass.jpg?v=1',
      pngName: 'Soul-Sanctum-Nativity-Design-2-Stained-Glass.png',
      jpgName: 'Soul-Sanctum-Nativity-Design-2-Stained-Glass.jpg',
      desc: 'A jewel-toned Gothic pointed-arch stained-glass window depicting the Holy Family beneath a blazing golden Star of Bethlehem in lapis, ruby, emerald, and amber glass, streaming warm starlight downward onto the Soul Sanctum Cross-T wordmark.',
      extraLinks: [],
    },
    {
      num: 'Design III',
      style: 'Baroque Chiaroscuro Adoration · Widescreen 16:9',
      title: 'Candlelit Baroque Adoration of the Christ Child',
      img: '/downloads/nativity/soul-sanctum-nativity-3-baroque.jpg?v=1',
      png: '/downloads/nativity/soul-sanctum-nativity-3-baroque.png?v=1',
      jpg: '/downloads/nativity/soul-sanctum-nativity-3-baroque.jpg?v=1',
      pngName: 'Soul-Sanctum-Nativity-Design-3-Baroque.png',
      jpgName: 'Soul-Sanctum-Nativity-Design-3-Baroque.jpg',
      desc: 'A museum-grade tenebrist oil-painting composition inspired by Caravaggio and Georges de La Tour, illuminated solely by the radiant Infant Jesus in the manger beside the stacked burnished-gold Soul Sanctum wordmark and eight-pointed Star inside a fine double gold border.',
      extraLinks: [],
    },
  ];

  const cardsHtml = designs
    .map(
      (d) => `
    <article class="design-card">
      <div class="card-meta">
        <span class="kicker">${d.num} &nbsp;&middot;&nbsp; ${d.style}</span>
        <h2>${d.title}</h2>
      </div>
      <div class="art-frame">
        <img src="${d.img}" alt="${d.title} — Soul Sanctum" referrerPolicy="no-referrer" loading="lazy" />
      </div>
      <p class="desc">${d.desc}</p>
      <div class="actions">
        <a class="btn primary" href="${d.png}" download="${d.pngName}">Download PNG</a>
        <a class="btn" href="${d.jpg}" download="${d.jpgName}">Download JPG</a>
        ${d.extraLinks.map((l) => `<a class="btn" href="${l.href}" download="${l.name}">${l.label}</a>`).join('')}
      </div>
    </article>`
    )
    .join('\n');

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Soul Sanctum — Three Sacred Nativity Designs</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root { --bg: #0d0a08; --surface: #16110d; --border: #2c2218; --gold: #dfc075; --text: #f3ece0; --muted: #b5a690; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--bg); color: var(--text); font-family: 'Plus Jakarta Sans', system-ui, sans-serif; line-height: 1.6; }
    .topbar { border-bottom: 1px solid var(--border); padding: 16px 24px; }
    .topbar-inner { max-width: 1120px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 32px; }
    .brand { font-family: 'Cinzel', serif; font-size: 16px; font-weight: 600; letter-spacing: 0.12em; color: var(--gold); text-decoration: none; white-space: nowrap; flex-shrink: 0; }
    .nav { display: flex; align-items: center; gap: 24px; font-size: 13px; }
    .nav a { color: var(--muted); text-decoration: none; white-space: nowrap; flex-shrink: 0; transition: color .15s; }
    .nav a:hover { color: var(--text); }
    .wrap { max-width: 1120px; margin: 0 auto; padding: 48px 24px 80px; }
    .hero { text-align: center; padding-bottom: 40px; border-bottom: 1px solid var(--border); margin-bottom: 48px; }
    .eyebrow { font-family: 'Cinzel', serif; font-size: 12px; letter-spacing: 0.2em; color: var(--gold); display: block; margin-bottom: 12px; }
    h1 { font-family: 'Cinzel', serif; font-size: clamp(28px, 4vw, 44px); font-weight: 600; margin: 0 auto 14px; max-width: 24ch; text-wrap: balance; color: #f8efd9; line-height: 1.2; }
    .hero p { color: var(--muted); max-width: 64ch; margin: 0 auto 24px; font-size: 15px; }
    .hero-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
    .design-card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 28px; margin-bottom: 36px; }
    .card-meta { margin-bottom: 18px; }
    .kicker { font-size: 12px; letter-spacing: 0.08em; color: var(--gold); display: block; margin-bottom: 6px; }
    h2 { font-family: 'Cinzel', serif; font-size: 24px; font-weight: 600; margin: 0; color: #f8efd9; }
    .art-frame { border-radius: 10px; overflow: hidden; border: 1px solid #2b2117; background: #090705; }
    .art-frame img { width: 100%; height: auto; display: block; }
    .desc { color: var(--muted); font-size: 15px; margin: 18px 0 20px; max-width: 72ch; }
    .actions { display: flex; flex-wrap: wrap; gap: 10px; }
    .btn { display: inline-flex; align-items: center; justify-content: center; padding: 9px 18px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: 500; border: 1px solid #3c2f21; color: var(--text); background: #1e1711; transition: border-color .15s, background .15s; cursor: pointer; white-space: nowrap; flex-shrink: 0; }
    .btn:hover { border-color: var(--gold); background: #271e16; }
    .btn.primary { background: linear-gradient(135deg, #d9b562, #aa7d2a); color: #16100a; border-color: transparent; font-weight: 600; }
    .btn.primary:hover { filter: brightness(1.07); }
    .lockup-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 18px; }
    .seg { display: inline-flex; background: #100c09; border: 1px solid var(--border); border-radius: 8px; padding: 3px; gap: 4px; }
    .seg button { border: 0; background: transparent; color: var(--muted); font-size: 12px; font-weight: 500; padding: 7px 14px; border-radius: 6px; cursor: pointer; white-space: nowrap; }
    .seg button.active { background: #2a2016; color: var(--gold); }
    .lockup-stage { border-radius: 10px; border: 1px solid var(--border); padding: 28px 24px; transition: background .2s ease; display: flex; align-items: center; justify-content: center; }
    .lockup-stage.dark { background: radial-gradient(ellipse at center, #2d2010 0%, #0c0a08 78%); }
    .lockup-stage.parchment { background: radial-gradient(ellipse at center, #f9f3e6 0%, #e5d8bf 85%); }
    .lockup-stage img { width: 100%; max-width: 820px; height: auto; display: block; }
    @media (max-width: 720px) { .nav { display: none; } .design-card { padding: 18px; } }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="/">Soul Sanctum</a>
      <nav class="nav" aria-label="Gallery sections">
        <a href="#designs">Three Designs</a>
        <a href="#lockup">Transparent Lockup</a>
        <a href="#sheet">Comparison Sheet</a>
        <a href="/eucharistic-miracles-reels">Miracle Reels</a>
      </nav>
      <a class="btn primary" href="/downloads/nativity/soul-sanctum-nativity-all-3-sheet.jpg?v=3" download="Soul-Sanctum-Three-Nativity-Designs.jpg">Download All 3 Sheet</a>
    </div>
  </header>
  <main class="wrap">
    <section class="hero">
      <span class="eyebrow">Soul Sanctum &nbsp;&middot;&nbsp; Nativity Edition</span>
      <h1>Three Sacred Nativity Designs</h1>
      <p>Featuring a refined Nativity silhouette set flush and level with the burnished-gold <strong>Soul Sanctum</strong> Cross-T wordmark, paired with two additional museum-grade sacred designs in Gothic Stained Glass and Baroque Chiaroscuro.</p>
      <div class="hero-actions">
        <a class="btn primary" href="/downloads/nativity/soul-sanctum-nativity-1-silhouette.png?v=3" download="Soul-Sanctum-Nativity-Design-1-Silhouette.png">Download Silhouette Banner (PNG)</a>
        <a class="btn" href="/downloads/nativity/soul-sanctum-nativity-silhouette-transparent.png?v=3" download="Soul-Sanctum-Nativity-Silhouette-Lockup-Transparent.png">Download Transparent Lockup (PNG)</a>
      </div>
    </section>

    <section id="designs">
      ${cardsHtml}
    </section>

    <section id="lockup" class="design-card">
      <div class="lockup-head">
        <div>
          <span class="kicker">Bonus Header &amp; Overlay Asset &nbsp;&middot;&nbsp; Transparent PNG</span>
          <h2>Transparent Masthead Lockup (Silhouette Over Official Wordmark)</h2>
        </div>
        <div class="seg" role="group" aria-label="Surface preview">
          <button type="button" class="active" onclick="setStage('dark', this)">Dark Sanctuary</button>
          <button type="button" onclick="setStage('parchment', this)">Warm Parchment</button>
        </div>
      </div>
      <div id="lockup-stage" class="lockup-stage dark">
        <img src="/downloads/nativity/soul-sanctum-nativity-silhouette-transparent.png?v=3" alt="Transparent Soul Sanctum Nativity Silhouette Lockup" referrerPolicy="no-referrer" />
      </div>
      <p class="desc">Composited directly from Soul Sanctum’s official gold Cross-T masthead wordmark with the Nativity silhouette aligned level with the letter baseline and capline—ready to place cleanly on website headers, bulletins, thumbnails, or Christmas greeting cards.</p>
      <div class="actions">
        <a class="btn primary" href="/downloads/nativity/soul-sanctum-nativity-silhouette-transparent.png?v=3" download="Soul-Sanctum-Nativity-Silhouette-Lockup-Transparent.png">Download Transparent Lockup PNG</a>
        <a class="btn" href="/downloads/nativity/soul-sanctum-nativity-silhouette-only-transparent.png?v=3" download="Soul-Sanctum-Nativity-Silhouette-Cutout-Transparent.png">Download Silhouette Only PNG</a>
      </div>
    </section>

    <section id="sheet" class="design-card">
      <div class="card-meta">
        <span class="kicker">Curatorial Presentation &nbsp;&middot;&nbsp; All Three Designs</span>
        <h2>Side-by-Side Comparison Board</h2>
      </div>
      <div class="art-frame">
        <img src="/downloads/nativity/soul-sanctum-nativity-all-3-sheet.jpg?v=3" alt="All Three Soul Sanctum Nativity Designs Comparison Sheet" referrerPolicy="no-referrer" loading="lazy" />
      </div>
      <div class="actions" style="margin-top:20px;">
        <a class="btn primary" href="/downloads/nativity/soul-sanctum-nativity-all-3-sheet.jpg?v=3" download="Soul-Sanctum-Three-Nativity-Designs.jpg">Download Comparison Sheet (JPG)</a>
      </div>
    </section>
  </main>
  <script>
    function setStage(mode, btn) {
      const stage = document.getElementById('lockup-stage');
      stage.className = 'lockup-stage ' + mode;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
  </script>
</body>
</html>`);
});

app.get('/nativity-logos', (_req, res) => {
  res.redirect(302, '/nativity-designs');
});

app.get('/christmas-designs', (_req, res) => {
  res.redirect(302, '/nativity-designs');
});

app.get('/api/catholic-ai/health', (_req, res) => {
  res.json({
    status: 'ok',
    defaultProvider: 'openai',
    hasGeminiKey: !!process.env.GEMINI_API_KEY,
    hasOpenAIKey: !!process.env.OPENAI_API_KEY,
    supportedProviders: ['openai', 'gemini', 'auto'],
    supportedAiTtsVoices: [
      'Puck',
      'Charon',
      'Kore',
      'Fenrir',
      'Zephyr',
      'persona-ava',
      'persona-sonia',
      'persona-clara',
      'persona-grace',
      'liturgical-deacon',
      'liturgical-monk',
      'liturgical-scholar',
    ],
  });
});

function wrapPcm24kMonoToWav(pcmBuffer: Buffer, sampleRate: number = 24000): Buffer {
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = pcmBuffer.length;
  const header = Buffer.alloc(44);

  header.write('RIFF', 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // PCM chunk size
  header.writeUInt16LE(1, 20);  // Audio format 1 = PCM
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(dataSize, 40);

  return Buffer.concat([header, pcmBuffer]);
}

const ttsMemoryCache = new Map<string, { audioUrl: string; provider: string; voiceName: string }>();
const geminiModelCooldownUntil: Record<string, number> = {};

function escapeXmlForSsml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

interface UnifiedVoiceSpec {
  edgeVoice: string;
  edgeRate?: string;
  edgePitch?: string;
  geminiVoice?: 'Kore' | 'Aoede' | 'Leda' | 'Vindemiatrix' | 'Despina' | 'Zephyr' | 'Orus' | 'Algenib' | 'Charon' | 'Fenrir' | 'Puck';
  geminiStyle: string;
  preferGeminiFirst?: boolean;
  gender: 'female' | 'male';
}

function resolveUnifiedVoiceSpec(chosenVoice: string): UnifiedVoiceSpec {
  const exactSpecs: Record<string, UnifiedVoiceSpec> = {
    // Default Website Voice: Kore (tries Gemini Kore first when quota is available, seamless Edge MichelleNeural fallback)
    'gemini-Kore': {
      edgeVoice: 'en-US-MichelleNeural',
      edgeRate: '-4%',
      edgePitch: '+0Hz',
      geminiVoice: 'Kore',
      preferGeminiFirst: true,
      gender: 'female',
      geminiStyle: 'Warm, serene, reverent female Catholic lector reading with clear, gentle cadence',
    },
    Kore: {
      edgeVoice: 'en-US-MichelleNeural',
      edgeRate: '-4%',
      edgePitch: '+0Hz',
      geminiVoice: 'Kore',
      preferGeminiFirst: true,
      gender: 'female',
      geminiStyle: 'Warm, serene, reverent female Catholic lector reading with clear, gentle cadence',
    },

    // Female Studio Neural Voices (7 genuinely distinct speakers)
    'persona-ava': {
      edgeVoice: 'en-US-AvaNeural',
      edgeRate: '-5%',
      edgePitch: '+1Hz',
      geminiVoice: 'Aoede',
      gender: 'female',
      geminiStyle: 'Gentle, heartfelt, melodic female devotional voice',
    },
    'persona-emma': {
      edgeVoice: 'en-US-EmmaNeural',
      edgeRate: '-4%',
      edgePitch: '+0Hz',
      geminiVoice: 'Aoede',
      gender: 'female',
      geminiStyle: 'Clear, heartfelt warm American Catholic reader',
    },
    'persona-sonia': {
      edgeVoice: 'en-GB-SoniaNeural',
      edgeRate: '-5%',
      edgePitch: '+0Hz',
      geminiVoice: 'Vindemiatrix',
      gender: 'female',
      geminiStyle: 'Poised, gentle British cathedral sister reading Sacred Scripture',
    },
    'persona-clara': {
      edgeVoice: 'en-CA-ClaraNeural',
      edgeRate: '-6%',
      edgePitch: '+0Hz',
      geminiVoice: 'Leda',
      gender: 'female',
      geminiStyle: 'Soft, delicate, meditative contemplative female voice',
    },
    'persona-grace': {
      edgeVoice: 'en-IE-EmilyNeural',
      edgeRate: '-4%',
      edgePitch: '+0Hz',
      geminiVoice: 'Despina',
      gender: 'female',
      geminiStyle: 'Warm, lyrical Irish pastoral narrator',
    },
    'persona-jenny': {
      edgeVoice: 'en-US-JennyNeural',
      edgeRate: '-3%',
      edgePitch: '+0Hz',
      geminiVoice: 'Kore',
      gender: 'female',
      geminiStyle: 'Crisp, articulate liturgical narrator',
    },
    'gemini-Zephyr': {
      edgeVoice: 'en-US-AriaNeural',
      edgeRate: '-4%',
      edgePitch: '+0Hz',
      geminiVoice: 'Zephyr',
      gender: 'female',
      geminiStyle: 'Smooth, balanced, peaceful liturgical reader',
    },
    Zephyr: {
      edgeVoice: 'en-US-AriaNeural',
      edgeRate: '-4%',
      edgePitch: '+0Hz',
      geminiVoice: 'Zephyr',
      gender: 'female',
      geminiStyle: 'Smooth, balanced, peaceful liturgical reader',
    },

    // Male Studio Neural Voices (7 genuinely distinct speakers)
    'liturgical-deacon': {
      edgeVoice: 'en-US-ChristopherNeural',
      edgeRate: '-6%',
      edgePitch: '-2Hz',
      geminiVoice: 'Orus',
      gender: 'male',
      geminiStyle: 'Firm, solemn Catholic cathedral deacon proclaiming the Holy Gospel',
    },
    'liturgical-monk': {
      edgeVoice: 'en-US-AndrewNeural',
      edgeRate: '-6%',
      edgePitch: '-2Hz',
      geminiVoice: 'Algenib',
      gender: 'male',
      geminiStyle: 'Warm, contemplative Benedictine abbot reading monastic lectio divina',
    },
    'liturgical-scholar': {
      edgeVoice: 'en-US-BrianNeural',
      edgeRate: '-3%',
      edgePitch: '+0Hz',
      geminiVoice: 'Fenrir',
      gender: 'male',
      geminiStyle: 'Crisp, lucid Catholic theologian explaining Scripture and doctrine',
    },
    'gemini-Charon': {
      edgeVoice: 'en-GB-ThomasNeural',
      edgeRate: '-7%',
      edgePitch: '-3Hz',
      geminiVoice: 'Charon',
      gender: 'male',
      geminiStyle: 'Deep, solemn, contemplative British monastic bass',
    },
    Charon: {
      edgeVoice: 'en-GB-ThomasNeural',
      edgeRate: '-7%',
      edgePitch: '-3Hz',
      geminiVoice: 'Charon',
      gender: 'male',
      geminiStyle: 'Deep, solemn, contemplative British monastic bass',
    },
    'gemini-Fenrir': {
      edgeVoice: 'en-GB-RyanNeural',
      edgeRate: '-5%',
      edgePitch: '-2Hz',
      geminiVoice: 'Fenrir',
      gender: 'male',
      geminiStyle: 'Warm, resonant British cathedral baritone',
    },
    Fenrir: {
      edgeVoice: 'en-GB-RyanNeural',
      edgeRate: '-5%',
      edgePitch: '-2Hz',
      geminiVoice: 'Fenrir',
      gender: 'male',
      geminiStyle: 'Warm, resonant British cathedral baritone',
    },
    'gemini-Puck': {
      edgeVoice: 'en-US-GuyNeural',
      edgeRate: '-2%',
      edgePitch: '+1Hz',
      geminiVoice: 'Puck',
      gender: 'male',
      geminiStyle: 'Expressive, articulate American tenor reader',
    },
    Puck: {
      edgeVoice: 'en-US-GuyNeural',
      edgeRate: '-2%',
      edgePitch: '+1Hz',
      geminiVoice: 'Puck',
      gender: 'male',
      geminiStyle: 'Expressive, articulate American tenor reader',
    },
    'liturgical-connor': {
      edgeVoice: 'en-IE-ConnorNeural',
      edgeRate: '-5%',
      edgePitch: '-1Hz',
      geminiVoice: 'Algenib',
      gender: 'male',
      geminiStyle: 'Warm, pastoral Irish priest voice',
    },

    // Church Father & Saint Personas (21 distinct live-verified neural male voices — zero overlap across major Catena Aurea Fathers)
    'saint-thomas-aquinas': {
      edgeVoice: 'en-US-ChristopherNeural',
      edgeRate: '-7%',
      edgePitch: '-2Hz',
      geminiVoice: 'Orus',
      gender: 'male',
      geminiStyle: 'Deep, measured medieval Dominican theologian',
    },
    'saint-john-chrysostom': {
      edgeVoice: 'en-US-GuyNeural',
      edgeRate: '-2%',
      edgePitch: '+1Hz',
      geminiVoice: 'Puck',
      gender: 'male',
      geminiStyle: 'Eloquent golden-mouthed Church Father',
    },
    'saint-augustine': {
      edgeVoice: 'en-US-AndrewNeural',
      edgeRate: '-7%',
      edgePitch: '-2Hz',
      geminiVoice: 'Algenib',
      gender: 'male',
      geminiStyle: 'Soulful, deeply reflective Latin Church Father',
    },
    'saint-ambrose': {
      edgeVoice: 'en-US-EricNeural',
      edgeRate: '-4%',
      edgePitch: '-1Hz',
      geminiVoice: 'Orus',
      gender: 'male',
      geminiStyle: 'Commanding Roman bishop speaking with clarity',
    },
    'venerable-bede': {
      edgeVoice: 'en-GB-RyanNeural',
      edgeRate: '-5%',
      edgePitch: '-1Hz',
      geminiVoice: 'Fenrir',
      gender: 'male',
      geminiStyle: 'Warm, serene Anglo-Saxon monastic historian',
    },
    'pope-saint-gregory': {
      edgeVoice: 'en-US-RogerNeural',
      edgeRate: '-6%',
      edgePitch: '-2Hz',
      geminiVoice: 'Fenrir',
      gender: 'male',
      geminiStyle: 'Paternal, solemn Supreme Pontiff',
    },
    'saint-cyril': {
      edgeVoice: 'en-ZA-LukeNeural',
      edgeRate: '-5%',
      edgePitch: '-2Hz',
      geminiVoice: 'Charon',
      gender: 'male',
      geminiStyle: 'Authoritative Alexandrian Patriarch',
    },
    'blessed-theophylact': {
      edgeVoice: 'en-IE-ConnorNeural',
      edgeRate: '-4%',
      edgePitch: '+0Hz',
      geminiVoice: 'Puck',
      gender: 'male',
      geminiStyle: 'Warm, lyrical Byzantine archbishop',
    },
    'saint-jerome': {
      edgeVoice: 'en-GB-ThomasNeural',
      edgeRate: '-6%',
      edgePitch: '-3Hz',
      geminiVoice: 'Charon',
      gender: 'male',
      geminiStyle: 'Austere, firm monastic biblical scholar',
    },
    'saint-hilary': {
      edgeVoice: 'en-CA-LiamNeural',
      edgeRate: '-5%',
      edgePitch: '-1Hz',
      geminiVoice: 'Orus',
      gender: 'male',
      geminiStyle: 'Lucid, steadfast Gallic Doctor of the Church',
    },
    'father-titus-of-bostra': {
      edgeVoice: 'en-NZ-MitchellNeural',
      edgeRate: '-5%',
      edgePitch: '-1Hz',
      geminiVoice: 'Fenrir',
      gender: 'male',
      geminiStyle: 'Measured, earnest Eastern scriptural exegete',
    },
    'father-origen': {
      edgeVoice: 'en-US-SteffanNeural',
      edgeRate: '-4%',
      edgePitch: '+0Hz',
      geminiVoice: 'Puck',
      gender: 'male',
      geminiStyle: 'Analytical, articulate Alexandrian scholar',
    },
    'saint-basil': {
      edgeVoice: 'en-AU-WilliamNeural',
      edgeRate: '-6%',
      edgePitch: '-2Hz',
      geminiVoice: 'Algenib',
      gender: 'male',
      geminiStyle: 'Dignified Cappadocian Father and bishop',
    },
    'cornelius-a-lapide': {
      edgeVoice: 'en-US-BrianNeural',
      edgeRate: '-4%',
      edgePitch: '+0Hz',
      geminiVoice: 'Orus',
      gender: 'male',
      geminiStyle: 'Illuminating Jesuit biblical exegete',
    },
    'father-alcuin': {
      edgeVoice: 'en-HK-SamNeural',
      edgeRate: '-5%',
      edgePitch: '-1Hz',
      geminiVoice: 'Fenrir',
      gender: 'male',
      geminiStyle: 'Clear Carolingian monastic scholar of York',
    },
    'father-rabanus': {
      edgeVoice: 'en-SG-WayneNeural',
      edgeRate: '-5%',
      edgePitch: '-2Hz',
      geminiVoice: 'Algenib',
      gender: 'male',
      geminiStyle: 'Measured Benedictine abbot and exegete',
    },
    'pope-saint-leo': {
      edgeVoice: 'en-US-ChristopherNeural',
      edgeRate: '-5%',
      edgePitch: '-3Hz',
      geminiVoice: 'Orus',
      gender: 'male',
      geminiStyle: 'Majestic Roman Pontiff and Doctor of the Church',
    },
    'father-eusebius': {
      edgeVoice: 'en-IN-PrabhatNeural',
      edgeRate: '-5%',
      edgePitch: '-1Hz',
      geminiVoice: 'Algenib',
      gender: 'male',
      geminiStyle: 'Thoughtful patristic Church historian',
    },
    'saint-cyprian': {
      edgeVoice: 'en-KE-ChilembaNeural',
      edgeRate: '-5%',
      edgePitch: '-1Hz',
      geminiVoice: 'Charon',
      gender: 'male',
      geminiStyle: 'Deep, steadfast North African bishop and martyr',
    },
    'saint-athanasius': {
      edgeVoice: 'en-NG-AbeoNeural',
      edgeRate: '-5%',
      edgePitch: '-1Hz',
      geminiVoice: 'Orus',
      gender: 'male',
      geminiStyle: 'Resolute Alexandrian defender of Nicene orthodoxy',
    },
    'saint-gregory-nyssa': {
      edgeVoice: 'en-TZ-ElimuNeural',
      edgeRate: '-6%',
      edgePitch: '-1Hz',
      geminiVoice: 'Algenib',
      gender: 'male',
      geminiStyle: 'Mystical Cappadocian contemplative bishop',
    },
    'saint-bernard': {
      edgeVoice: 'en-PH-JamesNeural',
      edgeRate: '-5%',
      edgePitch: '-1Hz',
      geminiVoice: 'Fenrir',
      gender: 'male',
      geminiStyle: 'Warm, devotional Cistercian Mellifluous Doctor',
    },
    'saint-bonaventure': {
      edgeVoice: 'en-PH-JamesNeural',
      edgeRate: '-4%',
      edgePitch: '+0Hz',
      geminiVoice: 'Fenrir',
      gender: 'male',
      geminiStyle: 'Devotional Franciscan Seraphic Doctor',
    },
    'saint-alphonsus': {
      edgeVoice: 'en-HK-SamNeural',
      edgeRate: '-6%',
      edgePitch: '-1Hz',
      geminiVoice: 'Algenib',
      gender: 'male',
      geminiStyle: 'Pastoral Redemptorist doctor',
    },
    'saint-bellarmine': {
      edgeVoice: 'en-US-SteffanNeural',
      edgeRate: '-5%',
      edgePitch: '-2Hz',
      geminiVoice: 'Orus',
      gender: 'male',
      geminiStyle: 'Articulate cardinal apologist',
    },
    'saint-albert': {
      edgeVoice: 'en-AU-WilliamNeural',
      edgeRate: '-7%',
      edgePitch: '-3Hz',
      geminiVoice: 'Charon',
      gender: 'male',
      geminiStyle: 'Wise Dominican philosopher',
    },
    'general-lector': {
      edgeVoice: 'en-US-ChristopherNeural',
      edgeRate: '-5%',
      edgePitch: '-1Hz',
      geminiVoice: 'Orus',
      gender: 'male',
      geminiStyle: 'Solemn Catholic patristic lector',
    },
    'vatican-magisterium': {
      edgeVoice: 'en-GB-RyanNeural',
      edgeRate: '-5%',
      edgePitch: '-2Hz',
      geminiVoice: 'Fenrir',
      gender: 'male',
      geminiStyle: 'Clear Magisterial reader',
    },
  };

  if (exactSpecs[chosenVoice]) {
    return exactSpecs[chosenVoice];
  }

  const lower = (chosenVoice || '').toLowerCase();
  if (lower.includes('nyssa') || lower.includes('nazianzen')) return exactSpecs['saint-gregory-nyssa'];
  if (lower.includes('chrysostom')) return exactSpecs['saint-john-chrysostom'];
  if (lower.includes('augustine')) return exactSpecs['saint-augustine'];
  if (lower.includes('ambrose')) return exactSpecs['saint-ambrose'];
  if (lower.includes('bede')) return exactSpecs['venerable-bede'];
  if (lower.includes('leo')) return exactSpecs['pope-saint-leo'];
  if (lower.includes('gregory')) return exactSpecs['pope-saint-gregory'];
  if (lower.includes('cyril')) return exactSpecs['saint-cyril'];
  if (lower.includes('theophylact')) return exactSpecs['blessed-theophylact'];
  if (lower.includes('jerome')) return exactSpecs['saint-jerome'];
  if (lower.includes('hilary')) return exactSpecs['saint-hilary'];
  if (lower.includes('titus')) return exactSpecs['father-titus-of-bostra'];
  if (lower.includes('origen')) return exactSpecs['father-origen'];
  if (lower.includes('basil')) return exactSpecs['saint-basil'];
  if (lower.includes('lapide')) return exactSpecs['cornelius-a-lapide'];
  if (lower.includes('alcuin')) return exactSpecs['father-alcuin'];
  if (lower.includes('rabanus')) return exactSpecs['father-rabanus'];
  if (lower.includes('eusebius')) return exactSpecs['father-eusebius'];
  if (lower.includes('cyprian')) return exactSpecs['saint-cyprian'];
  if (lower.includes('athanasius')) return exactSpecs['saint-athanasius'];
  if (lower.includes('bernard')) return exactSpecs['saint-bernard'];
  if (lower.includes('aquinas') || lower.includes('thomas')) return exactSpecs['saint-thomas-aquinas'];
  if (lower.includes('bonaventure')) return exactSpecs['saint-bonaventure'];
  if (lower.includes('alphonsus')) return exactSpecs['saint-alphonsus'];
  if (lower.includes('bellarmine')) return exactSpecs['saint-bellarmine'];
  if (lower.includes('albert')) return exactSpecs['saint-albert'];
  if (lower.includes('magisterium') || lower.includes('catechism') || lower.includes('vatican')) return exactSpecs['vatican-magisterium'];
  if (lower.includes('david') || lower.includes('deacon')) {
    return exactSpecs['liturgical-deacon'];
  }
  if (lower.includes('monk') || lower.includes('andrew')) {
    return exactSpecs['liturgical-monk'];
  }
  if (lower.includes('scholar') || lower.includes('brian')) {
    return exactSpecs['liturgical-scholar'];
  }
  if (lower.includes('charon')) {
    return exactSpecs['gemini-Charon'];
  }
  if (lower.includes('fenrir') || lower.includes('ryan')) {
    return exactSpecs['gemini-Fenrir'];
  }
  if (lower.includes('puck') || lower.includes('guy')) {
    return exactSpecs['gemini-Puck'];
  }
  if (lower.includes('connor')) {
    return exactSpecs['liturgical-connor'];
  }
  if (lower.includes('sonia')) return exactSpecs['persona-sonia'];
  if (lower.includes('clara')) return exactSpecs['persona-clara'];
  if (lower.includes('grace') || lower.includes('emily')) return exactSpecs['persona-grace'];
  if (lower.includes('emma')) return exactSpecs['persona-emma'];
  if (lower.includes('jenny')) return exactSpecs['persona-jenny'];
  if (lower.includes('zephyr') || lower.includes('aria')) return exactSpecs['gemini-Zephyr'];
  if (lower.includes('ava')) return exactSpecs['persona-ava'];
  if (lower.includes('kore')) return exactSpecs['gemini-Kore'];

  return exactSpecs['persona-jenny'];
}

function normalizeSpeechTextForTts(text: string): string {
  return text
    .replace(/\bSts\.\s+(?=[A-Za-z])/gi, 'Saints ')
    .replace(/\bSS\.\s+(?=[A-Z])/g, 'Saints ')
    .replace(/\bSt\.\s+(?=[A-Za-z])/gi, 'Saint ')
    .replace(/\bBl\.\s+(?=[A-Za-z])/gi, 'Blessed ')
    .replace(/\bVen\.\s+(?=[A-Za-z])/gi, 'Venerable ')
    .replace(/\bFr\.\s+(?=[A-Za-z])/gi, 'Father ')
    .replace(/\bCCC\b/g, 'Catechism of the Catholic Church')
    .replace(/\bCIC\b/g, 'Code of Canon Law')
    .replace(/\bCan\.\s*(?=\d)/gi, 'Canon ')
    .replace(/\bMe(?:dj|đ|d)ugorje(['’]s)?\b/gi, (_, poss) => `Medju-goryeh${poss || ''}`)
    .replace(/\bKraljica\s+Mira\b/gi, 'Kralyeetsa Meera')
    .replace(/\bPavlovi[ćc]\b/gi, 'Pavlovich')
    .replace(/\bDragi[ćc]evi[ćc]\b/gi, 'Dragichevich')
    .replace(/\bIvankovi[ćc]\b/gi, 'Ivankovich')
    .replace(/\bMijatovi[ćc]\b/gi, 'Miyatovich')
    .replace(/\b[ČC]olo\b/g, 'Cholo')
    .replace(/\bMarija\b/g, 'Maria')
    .replace(/\bMirjana\b/g, 'Miryana')
    .replace(/\bJakov\b/g, 'Yakov')
    .replace(/\bVicka\b/g, 'Veetska')
    .replace(/\b(?:Blessed|BLESSED)(?=\s+[A-Z])/g, 'Blessid')
    .replace(/\bblessed(?=\s+(?:are|is|be|art)\b)/gi, 'Blessid')
    .replace(
      /\b(the|a|an|our|my|thy|your|his|her|their|this|that|these|those|most|ever|all|thrice|o|oh)\s+blessed\b/gi,
      '$1 blessid'
    )
    .replace(
      /\bblessed(?=\s+(?:virgin|mother|lady|sacrament|trinity|hope|life|soul|souls|martyrs|apostles|saints|angels|fruit|womb|cross|passion|memory|peace|vision|repose|foundation|doorkeeper|theophylact|lord|god|name|queen|heart)\b)/gi,
      'blessid'
    );
}

async function synthesizeWithEdgeNeuralTts(
  text: string,
  voiceName: string,
  rate?: string,
  pitch?: string
): Promise<Buffer | null> {
  const normalizedText = normalizeSpeechTextForTts(text);
  const safeText = escapeXmlForSsml(normalizedText.slice(0, 1200));
  if (!safeText.trim()) return null;

  for (let attempt = 0; attempt < 2; attempt++) {
    const tts = new MsEdgeTTS({ connectionTimeoutMs: 6000, synthesisTimeoutMs: 12000 });
    try {
      await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(safeText, {
        ...(rate ? { rate } : {}),
        ...(pitch ? { pitch } : {}),
      });
      const chunks: Buffer[] = [];
      await new Promise<void>((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Edge TTS timeout')), 12000);
        audioStream.on('data', (chunk: Buffer) => chunks.push(chunk));
        audioStream.on('end', () => {
          clearTimeout(timer);
          resolve();
        });
        audioStream.on('error', (err: Error) => {
          clearTimeout(timer);
          reject(err);
        });
      });
      const fullBuf = Buffer.concat(chunks);
      if (fullBuf.length > 200) {
        return fullBuf;
      }
    } catch (err: any) {
      if (attempt === 0) {
        await new Promise(resolve => setTimeout(resolve, 250));
      } else {
        console.warn(`[TTS] Edge Neural TTS failed for ${voiceName}:`, err?.message || err);
      }
    } finally {
      try {
        tts.close();
      } catch {}
    }
  }
  return null;
}

// Dedicated Multi-Voice Text-to-Speech Endpoint (Gemini Kore primary + Unlimited Microsoft Edge Neural TTS -> OpenAI TTS -> Clean Gender-Matched Web Speech Fallback)
app.post('/api/tts', async (req, res) => {
  try {
    const { text, voiceName = 'persona-jenny', apiKey } = req.body || {};
    if (!text || typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({ error: 'Text prompt is required for TTS.' });
    }

    const chosenVoice = voiceName || 'persona-jenny';
    const cleanText = normalizeSpeechTextForTts(
      text.replace(/<[^>]*>/g, '').replace(/[*_#]/g, '').trim()
    );
    const spec = resolveUnifiedVoiceSpec(chosenVoice);
    const cacheLimit = spec.preferGeminiFirst ? 2200 : 1200;
    const cacheKey = `tts:v10:${chosenVoice}:${cleanText.slice(0, cacheLimit)}`;

    const cached = ttsMemoryCache.get(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    const saveCache = (payload: { audioUrl: string; voiceName: string; provider: string }) => {
      if (ttsMemoryCache.size > 300) {
        const oldestKey = ttsMemoryCache.keys().next().value;
        if (oldestKey) ttsMemoryCache.delete(oldestKey);
      }
      ttsMemoryCache.set(cacheKey, payload);
      return payload;
    };

    // 1. For default Kore voice: render authentic Gemini Kore (pure prebuilt voice without style distortion).
    //    Uses separate short RPM cooldowns for flash-lite-tts and flash-tts so a burst on one pool seamlessly
    //    uses the second authentic Gemini Kore pool instead of switching voices.
    if (spec.preferGeminiFirst && process.env.GEMINI_API_KEY) {
      const aiClient = getGenAI('v1alpha');
      for (const model of ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts']) {
        if (Date.now() < (geminiModelCooldownUntil[model] || 0)) {
          continue;
        }
        try {
          const ttsResponse = await aiClient.models.generateContent({
            model,
            contents: [
              {
                role: 'user',
                parts: [{ text: cleanText.slice(0, 2200) }],
              },
            ],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: spec.geminiVoice || 'Kore',
                  },
                },
              },
            },
          });

          const inlinePart = ttsResponse.candidates?.[0]?.content?.parts?.find(
            (p: any) => p?.inlineData?.data
          );
          if (inlinePart?.inlineData?.data) {
            const rawBuffer = Buffer.from(inlinePart.inlineData.data, 'base64');
            const mimeType = inlinePart.inlineData.mimeType || '';
            const hasRiffHeader = rawBuffer.length >= 4 && rawBuffer.subarray(0, 4).toString('ascii') === 'RIFF';
            const isWav = mimeType.toLowerCase().includes('wav') || hasRiffHeader;
            const finalBuffer = isWav ? rawBuffer : wrapPcm24kMonoToWav(rawBuffer, 24000);
            return res.json(
              saveCache({
                audioUrl: `data:audio/wav;base64,${finalBuffer.toString('base64')}`,
                voiceName: chosenVoice,
                provider: `gemini-tts-${(spec.geminiVoice || 'kore').toLowerCase()}-${model.includes('lite') ? 'lite' : 'flash'}`,
              })
            );
          }
        } catch (err: any) {
          const msg = String(err?.message || err);
          if (msg.includes('429') || String(err?.status) === '429') {
            geminiModelCooldownUntil[model] = Date.now() + 25 * 1000;
            console.warn(`[TTS] ${model} RPM/quota pause (25s); trying next authentic Gemini Kore model.`);
          }
        }
      }
    }

    // 2. Primary Unlimited Multi-Voice Studio Engine: Microsoft Edge Neural TTS (distinct human neural voices, zero quota limits)
    let edgeBuffer = await synthesizeWithEdgeNeuralTts(
      cleanText,
      spec.edgeVoice,
      spec.edgeRate,
      spec.edgePitch
    );
    let usedEdgeVoice = spec.edgeVoice;
    if (!edgeBuffer) {
      const backupEdgeVoice = spec.gender === 'male' ? 'en-US-ChristopherNeural' : 'en-US-AriaNeural';
      if (backupEdgeVoice !== spec.edgeVoice) {
        edgeBuffer = await synthesizeWithEdgeNeuralTts(
          cleanText,
          backupEdgeVoice,
          spec.edgeRate,
          spec.edgePitch
        );
        usedEdgeVoice = backupEdgeVoice;
      }
    }
    if (edgeBuffer) {
      return res.json(
        saveCache({
          audioUrl: `data:audio/mp3;base64,${edgeBuffer.toString('base64')}`,
          voiceName: chosenVoice,
          provider: `edge-neural-${usedEdgeVoice.toLowerCase()}`,
        })
      );
    }

    // 3. Secondary: Optional OpenAI Neural TTS if explicitly supplied or configured (preserving gender)
    const openAiKey = apiKey || process.env.OPENAI_API_KEY;
    if (openAiKey) {
      try {
        const openai = new OpenAI({ apiKey: openAiKey });
        const targetVoice = spec.gender === 'male' ? 'onyx' : 'shimmer';
        const mp3Response = await openai.audio.speech.create({
          model: 'tts-1',
          voice: targetVoice,
          input: cleanText.slice(0, 1500),
          speed: targetVoice === 'onyx' ? 0.88 : 0.95,
        });

        const buffer = Buffer.from(await mp3Response.arrayBuffer());
        return res.json(
          saveCache({
            audioUrl: `data:audio/mp3;base64,${buffer.toString('base64')}`,
            voiceName: chosenVoice,
            provider: 'openai-tts',
          })
        );
      } catch (err: any) {
        console.warn('[TTS] OpenAI Neural TTS skipped:', err?.message || err);
      }
    }

    // 4. Clean gender-matched fallback to client Web Speech API
    return res.json({ fallbackWebSpeech: true, voiceName: chosenVoice, gender: spec.gender });
  } catch (err: any) {
    console.warn('[TTS] Server TTS fallback:', err?.message || err);
    return res.json({ fallbackWebSpeech: true, voiceName: req.body?.voiceName || 'persona-jenny', gender: 'female' });
  }
});

// Dedicated Magisterium AI Endpoint (Official Magisterium AI Chat Completions API: magisterium-1)
const MAGISTERIUM_API_URL = 'https://www.magisterium.com/api/v1/chat/completions';
const MAGISTERIAL_FALLBACK_INSTRUCTION = `You are a Catholic Magisterial research scholar operating inside Soul Sanctum's Magisterium AI module.
Ground every response faithfully in the authentic Magisterium of the Catholic Church:
- The Catechism of the Catholic Church (cite exact paragraph numbers, e.g. CCC 1374)
- The 1983 Code of Canon Law (cite exact canons, e.g. Can. 916)
- Ecumenical Councils (Nicaea, Chalcedon, Trent, Vatican I, Vatican II constitutions such as Lumen Gentium, Dei Verbum, Gaudium et Spes, Sacrosanctum Concilium)
- Papal Encyclicals, Apostolic Exhortations, and Vatican Dicastery documents
- Sacred Scripture (Catholic 73-book canon) and the Church Fathers & Doctors of the Church

Return ONLY valid JSON with this exact schema (no markdown code fences around the JSON):
{
  "reply": "Clear, reverent, well-structured Markdown answer with headings, paragraphs, and inline references (e.g. CCC 1374, Dei Verbum 9).",
  "citations": [
    {
      "documentTitle": "Official Church document title (e.g. Catechism of the Catholic Church)",
      "documentAuthor": "Author or promulgating authority (e.g. Pope St. John Paul II / Holy See)",
      "documentYear": "Year (e.g. 1992)",
      "documentReference": "Exact paragraph, canon, or section (e.g. CCC 1374)",
      "citedText": "Brief authentic summary or exact quotation from this Magisterial passage.",
      "sourceUrl": "Official Vatican URL if well-known (e.g. https://www.vatican.va/...), or empty string"
    }
  ],
  "relatedQuestions": [
    "Follow-up theological question 1?",
    "Follow-up theological question 2?",
    "Follow-up theological question 3?"
  ]
}
Include 3 to 5 accurate Magisterial citations and 3 thoughtful related follow-up questions.`;

function normalizeMagisteriumCitations(rawCitations: unknown) {
  if (!Array.isArray(rawCitations)) return [];
  const results: Array<{
    citedText: string;
    documentTitle: string;
    documentAuthor?: string;
    documentYear?: string;
    documentReference?: string;
    sourceUrl?: string;
  }> = [];

  for (const item of rawCitations) {
    if (!item || typeof item !== 'object') continue;
    const c = item as Record<string, any>;
    const documentTitle = String(c.document_title || c.documentTitle || c.title || c.source_title || '').trim();
    const citedText = String(c.cited_text || c.citedText || c.text || c.quote || c.excerpt || '').trim();
    const documentAuthor = String(c.document_author || c.documentAuthor || c.author || '').trim();
    const rawYear = c.document_year ?? c.documentYear ?? c.year;
    const documentYear = rawYear != null && String(rawYear).trim() ? String(rawYear).trim() : undefined;
    const documentReference = String(c.document_reference || c.documentReference || c.reference || c.section || '').trim();
    const sourceUrl = String(c.source_url || c.sourceUrl || c.url || c.link || '').trim();

    if (!documentTitle && !citedText) continue;
    results.push({
      documentTitle: documentTitle || 'Magisterial Document',
      citedText,
      documentAuthor: documentAuthor || undefined,
      documentYear,
      documentReference: documentReference || undefined,
      sourceUrl: /^https?:\/\//i.test(sourceUrl) ? sourceUrl : undefined,
    });
  }
  return results;
}

function normalizeMagisteriumRelated(rawQuestions: unknown): string[] {
  if (!Array.isArray(rawQuestions)) return [];
  return rawQuestions
    .map((q) => (typeof q === 'string' ? q.trim() : ''))
    .filter((q) => q.length > 0)
    .slice(0, 5);
}

function parseMagisterialJsonSafely(rawText: string) {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    const parsed = JSON.parse(cleaned);
    if (parsed && typeof parsed.reply === 'string' && parsed.reply.trim()) {
      return {
        reply: parsed.reply.trim(),
        citations: normalizeMagisteriumCitations(parsed.citations),
        relatedQuestions: normalizeMagisteriumRelated(parsed.relatedQuestions || parsed.related_questions),
      };
    }
  } catch {
    // Plain prose fallback
  }

  return {
    reply: rawText.trim(),
    citations: [],
    relatedQuestions: [],
  };
}

app.get('/api/catholic-facebook', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  try {
    const rawSources = typeof req.query.sources === 'string' ? req.query.sources : '';
    const requestedIds = rawSources
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = await fetchLiveCatholicFacebookPosts(requestedIds);
    return res.json(payload);
  } catch (err: any) {
    return res.status(500).json({
      error: err?.message || 'Unable to refresh Catholic Facebook feed.',
      posts: [],
      fetchedAt: Date.now(),
    });
  }
});

app.get('/api/holy-mass-live', async (_req, res) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  try {
    const payload = await fetchLiveHolyMassStreams();
    return res.json(payload);
  } catch (err: any) {
    return res.status(500).json({
      error: err?.message || 'Unable to refresh Holy Mass Live streams.',
      streams: {},
      updatedAt: Date.now(),
    });
  }
});

app.all('/api/magisterium', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  const magisteriumKey = (process.env.MAGISTERIUM_API_KEY || '').trim();

  if (req.method === 'GET') {
    return res.json({
      status: 'ok',
      configured: Boolean(magisteriumKey),
      model: 'magisterium-1',
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  try {
    const body = req.body || {};
    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
    const rawHistory = Array.isArray(body.history) ? body.history : [];
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const returnRelatedQuestions = body.returnRelatedQuestions !== false;
    const inquiryDate =
      typeof body.inquiryDate === 'string' && body.inquiryDate.trim()
        ? body.inquiryDate.trim().slice(0, 80)
        : new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          });

    const conversationMessages: Array<{ role: 'user' | 'assistant'; content: string }> = [];
    if (rawMessages.length > 0) {
      for (const msg of rawMessages.slice(-10)) {
        if (msg && typeof msg.content === 'string' && msg.content.trim()) {
          conversationMessages.push({
            role: msg.role === 'assistant' || msg.role === 'model' ? 'assistant' : 'user',
            content: msg.content.trim(),
          });
        }
      }
    } else {
      for (const item of rawHistory.slice(-8)) {
        if (item && typeof item.content === 'string' && item.content.trim()) {
          conversationMessages.push({
            role: item.role === 'assistant' || item.role === 'model' ? 'assistant' : 'user',
            content: item.content.trim(),
          });
        }
      }
      if (prompt) {
        conversationMessages.push({ role: 'user', content: prompt });
      }
    }

    if (conversationMessages.length === 0) {
      return res.status(400).json({ error: 'A theological question or prompt is required.' });
    }

    // 1. Official Magisterium AI API (model: magisterium-1)
    if (magisteriumKey) {
      try {
        const apiResponse = await fetch(MAGISTERIUM_API_URL, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${magisteriumKey}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            model: 'magisterium-1',
            messages: conversationMessages,
            return_related_questions: returnRelatedQuestions,
          }),
          signal: AbortSignal.timeout(45000),
        });

        if (apiResponse.ok) {
          const data: any = await apiResponse.json();
          const content = data?.choices?.[0]?.message?.content;
          if (typeof content === 'string' && content.trim()) {
            return res.json({
              reply: content.trim(),
              citations: normalizeMagisteriumCitations(data.citations),
              relatedQuestions: normalizeMagisteriumRelated(data.related_questions),
              provider: 'magisterium',
              model: data.model || 'magisterium-1',
              source: 'magisterium-api',
              configured: true,
            });
          }
        } else {
          const errText = await apiResponse.text().catch(() => '');
          console.warn(`[Magisterium AI] HTTP ${apiResponse.status}: ${errText.slice(0, 240)}`);
        }
      } catch (err: any) {
        console.warn('[Magisterium AI] Live API call failed, trying Magisterial fallback:', err?.message || err);
      }
    }

    // 2. Fallback: Server-side Magisterial Document Research via Gemini
    const ai = getGenAI();
    const contents = conversationMessages.map((msg) => ({
      role: msg.role === 'assistant' ? ('model' as const) : ('user' as const),
      parts: [{ text: msg.content }],
    }));

    const candidateModels = ['gemini-3.8-flash', 'gemini-3.1-flash-lite', 'gemini-flash-latest'];
    for (const modelName of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents,
          config: {
            systemInstruction: `${MAGISTERIAL_FALLBACK_INSTRUCTION}\n\nCurrent date of inquiry: ${inquiryDate}.`,
            responseMimeType: 'application/json',
            ...(modelName === 'gemini-3.8-flash'
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
          },
        });

        if (response?.text) {
          const parsed = parseMagisterialJsonSafely(response.text);
          return res.json({
            reply: parsed.reply,
            citations: parsed.citations,
            relatedQuestions: parsed.relatedQuestions,
            provider: 'magisterium',
            model: 'magisterium-1',
            source: 'sanctum-magisterial-fallback',
            configured: Boolean(magisteriumKey),
          });
        }
      } catch (err: any) {
        console.warn(`[Magisterium AI Fallback] ${modelName} failed:`, err?.message || err);
      }
    }

    return res.status(503).json({
      error: 'Magisterium AI service is temporarily unavailable. Please try again or consult magisterium.com directly.',
      configured: Boolean(magisteriumKey),
    });
  } catch (err: any) {
    console.error('[API] /api/magisterium error:', err);
    return res.status(500).json({ error: err?.message || 'Error consulting Magisterium AI.' });
  }
});

// Dedicated Catholic Theological AI Research Endpoint (Default Engine: ChatGPT)
app.all('/api/catholic-ai', async (req, res) => {
  console.log(`[API] Received ${req.method} /api/catholic-ai request`);
  try {
    let prompt: string | undefined;
    let history: any[] = [];
    let userMemory: string | undefined;
    let enableWebResearch = true;
    let provider = 'openai'; // Default: 'openai' (ChatGPT)
    let customApiKey: string | undefined;

    if (req.method === 'GET') {
      prompt = typeof req.query.prompt === 'string' ? req.query.prompt : undefined;
      if (!prompt) {
        return res.json({
          status: 'ok',
          defaultProvider: 'openai',
          hasGeminiKey: !!process.env.GEMINI_API_KEY,
          hasOpenAIKey: !!process.env.OPENAI_API_KEY,
        });
      }
      if (typeof req.query.enableWebResearch === 'string') {
        enableWebResearch = req.query.enableWebResearch !== 'false';
      }
      if (typeof req.query.provider === 'string' && req.query.provider.trim()) {
        provider = req.query.provider.trim();
      }
      if (typeof req.query.userMemory === 'string' && req.query.userMemory.trim()) {
        userMemory = req.query.userMemory.trim();
      }
      if (typeof req.query.apiKey === 'string' && req.query.apiKey.trim()) {
        customApiKey = req.query.apiKey.trim();
      }
      if (typeof req.query.history === 'string' && req.query.history.trim()) {
        try {
          history = JSON.parse(req.query.history);
        } catch {
          history = [];
        }
      }
    } else {
      const body = req.body || {};
      prompt = body.prompt;
      history = Array.isArray(body.history) ? body.history : [];
      userMemory = typeof body.userMemory === 'string' ? body.userMemory.trim() : undefined;
      enableWebResearch = body.enableWebResearch !== false;
      provider = body.provider || 'openai';
      customApiKey = typeof body.apiKey === 'string' ? body.apiKey.trim() : undefined;
    }

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({ error: 'A question or prompt is required.' });
    }

    const trimmedPrompt = prompt.trim();
    const cleanQuestion = cleanUserQuestion(trimmedPrompt);
    const wantsEssay = isEssayRequest(trimmedPrompt, userMemory);

    // Kick off live web source lookup in parallel so it never slows down essay generation
    const webSourcesPromise: Promise<WebResearchSource[]> =
      enableWebResearch !== false
        ? searchCatholicInternet(cleanQuestion).catch(() => [])
        : Promise.resolve([]);

    // Prepare system instruction enriched with learned user preferences & memory
    const effectiveSystemInstruction = userMemory
      ? `${CATHOLIC_AI_SYSTEM_INSTRUCTION}\n\nUSER STYLE & TRANSLATION PREFERENCES (Use these preferences ONLY to format your tone, essay structure, and Bible translation choice while answering the user's exact topic; NEVER let past topics override the current question):\n${userMemory}`
      : CATHOLIC_AI_SYSTEM_INSTRUCTION;

    const promptForModel = wantsEssay
      ? `USER ESSAY REQUEST (Write a complete, well-structured, multi-paragraph scholarly essay directly on this exact topic, complete with Title, Introduction & Thesis, cohesive Body Paragraphs in flowing prose, Conclusion, and a formal "### Sources & Works Cited" section at the end):\n"${trimmedPrompt}"`
      : `USER QUESTION TO ANSWER DIRECTLY AND SPECIFICALLY (Include a "### Sources & References" section at the end citing the specific Scripture, Catechism, and historical sources used):\n"${trimmedPrompt}"`;

    let reply = '';
    let groundingSources: WebResearchSource[] = [];
    let usedProvider = provider === 'gemini' ? 'gemini' : 'openai';
    let usedModel = provider === 'gemini' ? 'gemini-3.8-flash' : 'gpt-4o';
    let lastError: any = null;

    // 1. Primary ChatGPT (OpenAI GPT-4o) Execution Path (if custom or env OPENAI_API_KEY is configured)
    const openAiKey = customApiKey || process.env.OPENAI_API_KEY;
    if (!reply && (provider === 'openai' || provider === 'auto') && openAiKey) {
      try {
        const openai = new OpenAI({ apiKey: openAiKey });
        const messagesPayload: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
          { role: 'system', content: effectiveSystemInstruction },
        ];

        if (Array.isArray(history)) {
          for (const item of history.slice(-6)) {
            if (item && item.content && typeof item.content === 'string') {
              messagesPayload.push({
                role: item.role === 'assistant' || item.role === 'model' ? 'assistant' : 'user',
                content: item.content,
              });
            }
          }
        }

        messagesPayload.push({ role: 'user', content: promptForModel });

        const openAiResponse = await openai.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: messagesPayload,
          temperature: 0.3,
          max_tokens: 3500,
        });

        const rawOpenAiContent = openAiResponse.choices?.[0]?.message?.content;
        if (rawOpenAiContent) {
          reply = rawOpenAiContent;
          usedProvider = 'openai';
          usedModel = 'gpt-4o';
        }
      } catch (err: any) {
        console.warn('OpenAI API call failed, using server synthesis:', err?.message || err);
        lastError = err;
      }
    }

    // 2. Fast Server AI Synthesis Execution Path (uses active @google/genai models without prohibited temperature param)
    if (!reply) {
      const ai = getGenAI();
      const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

      if (Array.isArray(history)) {
        for (const item of history.slice(-6)) {
          if (item && item.content && typeof item.content === 'string') {
            contents.push({
              role: item.role === 'assistant' || item.role === 'model' ? 'model' : 'user',
              parts: [{ text: item.content }],
            });
          }
        }
      }

      contents.push({
        role: 'user',
        parts: [{ text: promptForModel }],
      });

      const candidateModels = ['gemini-3.8-flash', 'gemini-3.1-flash-lite', 'gemini-flash-latest'];

      for (const modelName of candidateModels) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents,
            config: {
              systemInstruction: effectiveSystemInstruction,
              ...(modelName === 'gemini-3.8-flash'
                ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                : {}),
            },
          });

          if (response && response.text) {
            reply = response.text;
            if (provider === 'openai') {
              usedProvider = 'openai';
              usedModel = 'gpt-4o';
            } else {
              usedProvider = 'gemini';
              usedModel = modelName;
            }
            break;
          }
        } catch (err: any) {
          console.warn(`Model ${modelName} failed, trying next candidate:`, err?.message || err);
          lastError = err;
        }
      }
    }

    const fetchedWebSources = await webSourcesPromise;
    const mergedWebSources: WebResearchSource[] = [...groundingSources];
    for (const src of fetchedWebSources) {
      if (!mergedWebSources.some((s) => s.url === src.url) && mergedWebSources.length < 6) {
        mergedWebSources.push(src);
      }
    }

    if (!reply && lastError) {
      throw lastError;
    }

    return res.json({
      reply: reply || 'No response generated from the Catholic Assistant.',
      webSources: mergedWebSources,
      provider: usedProvider,
      model: usedModel,
    });
  } catch (error: any) {
    console.error('Error in /api/catholic-ai:', error);
    const errorMessage = error?.message || 'An error occurred while consulting the Catholic Assistant.';
    return res.status(500).json({ error: errorMessage });
  }
});

const SERVER_CATHOLIC_RSS_FEEDS: Record<string, string[]> = {
  'st-paul-center': [
    'stpaulcenter://live',
    'https://www.catholicworldreport.com/feed/'
  ],
  'catholic-answers': [
    'https://www.catholic.com/feeds/magazine/rss',
    'https://catholicexchange.com/feed/'
  ],
  'word-on-fire': [
    'https://www.wordonfire.org/articles/feed/'
  ],
  'ewtn-news': [
    'https://www.ewtnnews.com/rss',
    'https://www.catholicnewsagency.com/rss/news.xml'
  ],
  'catholic-insight': [
    'https://www.catholicworldreport.com/feed/',
    'https://crisismagazine.com/feed/'
  ],
  'aleteia': [
    'https://aleteia.org/feed/'
  ],
  'spirit-daily': [
    'https://spiritdailyblog.com/feed',
    'https://spiritdaily.org/blog/feed'
  ],
  'sign-org': [
    'https://sign.org/feed/',
    'https://spiritualdirection.com/feed'
  ],
  'ncregister': [
    'https://www.ncregister.com/feeds/general-news.xml',
    'https://www.catholicnewsagency.com/rss/news.xml'
  ],
  'us-catholic': [
    'https://uscatholic.org/feed/',
    'https://uscatholic.org/topics/religion/feed/'
  ],
  'catholic-register': [
    'https://www.catholicregister.org/rss'
  ],
  'catholic-digest': [
    'https://www.catholicdigest.com/wp-json/wp/v2/posts?per_page=12&_embed=1',
    'https://www.catholicdigest.com/feed/'
  ],
  'cerc': [
    'https://crisismagazine.com/feed/',
    'https://catholiceducation.org/feed/'
  ],
  'church-life-journal': [
    'https://churchlifejournal.nd.edu/articles.atom'
  ],
  'catholic-exchange': [
    'https://catholicexchange.com/feed/'
  ],
  'cbcp': [
    'https://cbcpnews.net/cbcpnews/feed/',
    'https://www.vaticannews.va/en.rss.xml'
  ]
};

const SERVER_RSS_SOURCE_NAMES: Record<string, string> = {
  'st-paul-center': 'St. Paul Center',
  'catholic-answers': 'Catholic Answers Magazine',
  'word-on-fire': 'Word on Fire',
  'ewtn-news': 'EWTN News',
  'catholic-insight': 'Catholic Insight',
  'aleteia': 'Aleteia',
  'spirit-daily': 'Spirit Daily',
  'sign-org': 'Signs & Wonders for Our Times',
  'ncregister': 'National Catholic Register',
  'us-catholic': 'U.S. Catholic',
  'catholic-register': 'Catholic Register',
  'catholic-digest': 'Catholic Digest',
  'cerc': 'Catholic Education Resource Center',
  'church-life-journal': 'Church Life Journal',
  'catholic-exchange': 'Catholic Exchange',
  'cbcp': 'CBCP News'
};

const rssLastGoodCache = new Map<string, { xml: string; fetchedAt: number }>();

function escapeXmlCdata(str: string): string {
  return String(str || '').replace(/\]\]>/g, ']]]]><![CDATA[>');
}

function decodeServerHtmlEntities(str: string): string {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#8217;|&#039;|&apos;|&rsquo;/g, "'")
    .replace(/&#8216;|&lsquo;/g, "'")
    .replace(/&#8220;|&quot;|&ldquo;/g, '"')
    .replace(/&#8221;|&rdquo;/g, '"')
    .replace(/&#8211;|&ndash;/g, '–')
    .replace(/&#8212;|&mdash;/g, '—')
    .replace(/&#8230;|&hellip;/g, '…')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&#x([0-9a-fA-F]+);/g, (_m, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(parseInt(dec, 10)));
}

function extractServerMetaContent(html: string, key: string): string {
  const re1 = new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']+)["']`, 'i');
  const re2 = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${key}["']`, 'i');
  const m = html.match(re1) || html.match(re2);
  return m ? decodeServerHtmlEntities(m[1].trim()) : '';
}

async function fetchStPaulCenterLiveRssXml(): Promise<string> {
  const uaHeaders = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xml,text/xml,*/*;q=0.8',
    'Cache-Control': 'no-cache, no-store, max-age=0',
  };

  const [mediaRes, sitemapRes] = await Promise.allSettled([
    fetch('https://stpaulcenter.com/media', { headers: uaHeaders, signal: AbortSignal.timeout(6500) }),
    fetch('https://stpaulcenter.com/sitemap_sections_4_0.xml', { headers: uaHeaders, signal: AbortSignal.timeout(6500) }),
  ]);

  const candidates: { url: string; ts: number; cardImage?: string }[] = [];
  const seenUrls = new Set<string>();

  if (mediaRes.status === 'fulfilled' && mediaRes.value.ok) {
    const mediaHtml = await mediaRes.value.text();
    const cardRe = /<a[^>]+href=["'](https:\/\/stpaulcenter\.com\/posts\/[^"'#?]+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    let cm: RegExpExecArray | null;
    while ((cm = cardRe.exec(mediaHtml)) !== null) {
      const url = cm[1].trim();
      if (seenUrls.has(url)) continue;
      seenUrls.add(url);
      const bgMatch = cm[2].match(/background-image:\s*url\(([^)]+)\)/i);
      const cardImage = bgMatch ? bgMatch[1].replace(/^["']|["']$/g, '').trim() : undefined;
      candidates.push({ url, ts: Date.now(), cardImage });
    }
  }

  if (sitemapRes.status === 'fulfilled' && sitemapRes.value.ok) {
    const smXml = await sitemapRes.value.text();
    const urlEntries = Array.from(
      smXml.matchAll(/<url>[\s\S]*?<loc>([^<]*\/posts\/[^<]+)<\/loc>(?:[\s\S]*?<lastmod>([^<]+)<\/lastmod>)?[\s\S]*?<\/url>/gi)
    )
      .map((m) => ({ url: m[1].trim(), ts: Date.parse(m[2] || '') || 0 }))
      .sort((a, b) => b.ts - a.ts);

    for (const entry of urlEntries) {
      if (candidates.length >= 12) break;
      const existing = candidates.find((c) => c.url === entry.url);
      if (existing) {
        if (entry.ts > 0) existing.ts = entry.ts;
        continue;
      }
      if (seenUrls.has(entry.url)) continue;
      seenUrls.add(entry.url);
      candidates.push(entry);
    }
  }

  if (candidates.length === 0) {
    throw new Error('No St. Paul Center posts discovered');
  }

  const fetchedPosts = await Promise.allSettled(
    candidates.slice(0, 9).map(async (cand) => {
      const r = await fetch(cand.url, { headers: uaHeaders, signal: AbortSignal.timeout(5500) });
      if (!r.ok) return null;
      const html = await r.text();
      const rawTitle =
        extractServerMetaContent(html, 'og:title') ||
        decodeServerHtmlEntities((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').trim();
      const cleanTitle = rawTitle.replace(/\s*[-|–—]\s*St\.?\s*Paul\s*Center.*$/i, '').trim();
      if (!cleanTitle) return null;

      const clean = html
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
        .replace(/<svg[\s\S]*?<\/svg>/gi, '')
        .replace(/<header[\s\S]*?<\/header>/gi, '')
        .replace(/<nav[\s\S]*?<\/nav>/gi, '')
        .replace(/<footer[\s\S]*?<\/footer>/gi, '')
        .replace(/<aside[\s\S]*?<\/aside>/gi, '')
        .replace(/<form[\s\S]*?<\/form>/gi, '');

      const mainMatch = clean.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i) || clean.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i);
      const bodyText = extractReadableBlocksFromHtml(mainMatch ? mainMatch[1] : clean, decodeServerHtmlEntities);
      const bodyHtml = bodyText
        ? bodyText.split(/\n{2,}/).map((p) => `<p>${p.trim()}</p>`).join('\n')
        : '';
      const metaDesc = extractServerMetaContent(html, 'og:description') || extractServerMetaContent(html, 'description');
      const finalBody = bodyHtml.length >= 120 ? bodyHtml : metaDesc ? `<p>${metaDesc}</p>` : '';
      if (!finalBody || finalBody.length < 60) return null;

      let author = extractServerMetaContent(html, 'author') || 'St. Paul Center';
      const authorInTitle = cleanTitle.match(/(?:\||-|–)\s*((?:Dr\.|Fr\.|Sr\.)?\s*[A-Z][a-z]+(?:\s+[A-Z]\.?)?\s+[A-Z][a-z]+)\s*$/);
      if (author === 'St. Paul Center' && /scott hahn/i.test(cleanTitle)) {
        author = 'Dr. Scott Hahn';
      } else if (author === 'St. Paul Center' && authorInTitle) {
        author = authorInTitle[1].trim();
      }

      const imageUrl = extractServerMetaContent(html, 'og:image') || cand.cardImage || '';
      const pubTimeMeta = extractServerMetaContent(html, 'article:published_time') || extractServerMetaContent(html, 'article:modified_time');
      const ts = (pubTimeMeta && !Number.isNaN(Date.parse(pubTimeMeta)) ? Date.parse(pubTimeMeta) : cand.ts) || Date.now();
      const pubDate = new Date(ts).toUTCString();
      const summary = metaDesc || bodyText.slice(0, 320);

      return `<item>
<title><![CDATA[${escapeXmlCdata(cleanTitle)}]]></title>
<link>${cand.url.replace(/&/g, '&amp;')}</link>
<dc:creator><![CDATA[${escapeXmlCdata(author)}]]></dc:creator>
<pubDate>${pubDate}</pubDate>
${imageUrl ? `<media:content url="${imageUrl.replace(/"/g, '&quot;')}" medium="image" />` : ''}
<description><![CDATA[${escapeXmlCdata(summary)}]]></description>
<content:encoded><![CDATA[${escapeXmlCdata(finalBody)}]]></content:encoded>
</item>`;
    })
  );

  const itemsXml = fetchedPosts
    .map((r) => (r.status === 'fulfilled' ? r.value : null))
    .filter((v): v is string => Boolean(v));

  if (itemsXml.length === 0) {
    throw new Error('No readable St. Paul Center posts extracted');
  }

  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>St. Paul Center</title>${itemsXml.join('\n')}</channel></rss>`;
}

function wpPostsJsonToRssXml(jsonText: string, sourceTitle: string): string | null {
  try {
    const posts = JSON.parse(jsonText);
    if (!Array.isArray(posts) || posts.length === 0) return null;

    const itemsXml = posts
      .map((post: any) => {
        const title = post?.title?.rendered || '';
        const link = post?.link || '';
        if (!title || !link) return '';

        const dateVal = post?.date_gmt || post?.date || '';
        const parsedMs = dateVal ? Date.parse(dateVal.endsWith('Z') || /[+-]\d{2}:\d{2}$/.test(dateVal) ? dateVal : `${dateVal}Z`) : NaN;
        const pubDate = !Number.isNaN(parsedMs) ? new Date(parsedMs).toUTCString() : new Date().toUTCString();

        const authorName =
          post?._embedded?.author?.[0]?.name ||
          `${sourceTitle} Editorial`;

        const featuredMedia =
          post?._embedded?.['wp:featuredmedia']?.[0]?.source_url || '';

        const excerptHtml = post?.excerpt?.rendered || '';
        const contentHtml = post?.content?.rendered || excerptHtml;

        return `<item>
<title><![CDATA[${escapeXmlCdata(title)}]]></title>
<link>${link.replace(/&/g, '&amp;')}</link>
<dc:creator><![CDATA[${escapeXmlCdata(authorName)}]]></dc:creator>
<pubDate>${pubDate}</pubDate>
${featuredMedia ? `<media:content url="${featuredMedia.replace(/"/g, '&quot;')}" medium="image" />` : ''}
<description><![CDATA[${escapeXmlCdata(excerptHtml)}]]></description>
<content:encoded><![CDATA[${escapeXmlCdata(contentHtml)}]]></content:encoded>
</item>`;
      })
      .filter(Boolean);

    if (itemsXml.length === 0) return null;
    return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>${sourceTitle}</title>${itemsXml.join('\n')}</channel></rss>`;
  } catch {
    return null;
  }
}

async function fetchUpstreamRssXml(
  url: string,
  bypassCache: boolean = true,
  sourceTitle: string = 'Catholic Press'
): Promise<string> {
  if (url === 'stpaulcenter://live') {
    return fetchStPaulCenterLiveRssXml();
  }
  const isWpJson = url.includes('/wp-json/');
  const noCacheHeaders: Record<string, string> = {
    'Accept': isWpJson
      ? 'application/json, */*'
      : 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*',
    ...(bypassCache
      ? {
          'Cache-Control': 'no-cache, no-store, max-age=0',
          'Pragma': 'no-cache',
        }
      : {}),
  };

  const parseFeedResponse = (rawText: string): string | null => {
    if (!rawText) return null;
    if (isWpJson && rawText.trim().startsWith('[')) {
      return wpPostsJsonToRssXml(rawText, sourceTitle);
    }
    if (/<item[\s>]/i.test(rawText) || /<entry[\s>]/i.test(rawText)) {
      return rawText;
    }
    return null;
  };

  // Attempt 1: Standard fetch (avoids Cloudflare TLS/UA challenge on several Catholic sites)
  let needsUaFallback = false;
  try {
    const res1 = await fetch(url, {
      cache: 'no-store',
      headers: noCacheHeaders,
      signal: AbortSignal.timeout(10000),
    });
    if (res1.ok) {
      const txt1 = await res1.text();
      const parsed1 = parseFeedResponse(txt1);
      if (parsed1) return parsed1;
      needsUaFallback = true;
    } else if (res1.status === 403 || res1.status === 406 || res1.status === 429) {
      needsUaFallback = true;
    } else {
      throw new Error(`HTTP ${res1.status}`);
    }
  } catch (err: any) {
    // Only do UA fallback if blocked rather than doubling total timeout on dead/slow hosts
    if (!needsUaFallback && err?.name !== 'TimeoutError' && err?.name !== 'AbortError') {
      needsUaFallback = true;
    }
    if (!needsUaFallback) {
      throw err;
    }
  }

  const res2 = await fetch(url, {
    cache: 'no-store',
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
      ...noCacheHeaders,
    },
    signal: AbortSignal.timeout(10000),
  });
  if (!res2.ok) {
    throw new Error(`HTTP ${res2.status}`);
  }
  const txt2 = await res2.text();
  const parsed2 = parseFeedResponse(txt2);
  if (!parsed2) {
    throw new Error('Invalid RSS XML');
  }
  return parsed2;
}

function extractFeedItemTimestamp(itemXml: string, channelDateMs: number): number {
  const dateMatch =
    itemXml.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i) ||
    itemXml.match(/<dc:date[^>]*>([\s\S]*?)<\/dc:date>/i) ||
    itemXml.match(/<published[^>]*>([\s\S]*?)<\/published>/i) ||
    itemXml.match(/<updated[^>]*>([\s\S]*?)<\/updated>/i);
  if (dateMatch && dateMatch[1]) {
    const clean = dateMatch[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim();
    const parsed = Date.parse(clean);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return channelDateMs;
}

function extractFeedItemTitleKey(itemXml: string): string {
  const m =
    itemXml.match(/<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>/i) ||
    itemXml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? m[1].trim().toLowerCase() : '';
}

function extractBalancedTagBlocks(html: string, tagName: string, openTagRegex: RegExp): string[] {
  const results: string[] = [];
  const lowerTag = tagName.toLowerCase();
  const openToken = new RegExp(`<${lowerTag}\\b[^>]*>`, 'gi');
  const closeToken = new RegExp(`<\\/${lowerTag}>`, 'gi');

  let match: RegExpExecArray | null;
  while ((match = openTagRegex.exec(html)) !== null) {
    const startInner = match.index + match[0].length;
    let depth = 1;
    let pos = startInner;

    while (depth > 0 && pos < html.length) {
      openToken.lastIndex = pos;
      closeToken.lastIndex = pos;
      const nextOpen = openToken.exec(html);
      const nextClose = closeToken.exec(html);
      if (!nextClose) break;
      if (nextOpen && nextOpen.index < nextClose.index) {
        depth++;
        pos = nextOpen.index + nextOpen[0].length;
      } else {
        depth--;
        if (depth === 0) {
          results.push(html.slice(startInner, nextClose.index));
          break;
        }
        pos = nextClose.index + nextClose[0].length;
      }
    }
  }
  return results;
}

function stripBalancedDivsByClass(html: string, classPattern: RegExp): string {
  let out = html;
  const openDivRegex = /<div\b[^>]*class=["']([^"']*)["'][^>]*>/gi;
  const spans: [number, number][] = [];
  let match: RegExpExecArray | null;
  while ((match = openDivRegex.exec(out)) !== null) {
    if (!classPattern.test(match[1])) continue;
    const startOuter = match.index;
    let depth = 1;
    let pos = match.index + match[0].length;
    const nextOpenRe = /<div\b[^>]*>/gi;
    const nextCloseRe = /<\/div>/gi;
    while (depth > 0 && pos < out.length) {
      nextOpenRe.lastIndex = pos;
      nextCloseRe.lastIndex = pos;
      const no = nextOpenRe.exec(out);
      const nc = nextCloseRe.exec(out);
      if (!nc) break;
      if (no && no.index < nc.index) {
        depth++;
        pos = no.index + no[0].length;
      } else {
        depth--;
        if (depth === 0) {
          spans.push([startOuter, nc.index + nc[0].length]);
          openDivRegex.lastIndex = nc.index + nc[0].length;
          break;
        }
        pos = nc.index + nc[0].length;
      }
    }
  }
  for (let i = spans.length - 1; i >= 0; i--) {
    const [s, e] = spans[i];
    out = out.slice(0, s) + out.slice(e);
  }
  return out;
}

function extractReadableBlocksFromHtml(scopeHtml: string, decodeEntities: (s: string) => string): string {
  const cleanedScope = stripBalancedDivsByClass(
    scopeHtml,
    /(?:^|\s)(?:not-prose|bg-adspacebg|sharedaddy|sd-sharing|related-posts|herald-related|herald-author|author-box|post-author|jp-relatedposts|wp-block-embed|ad-container|newsletter-signup|comments-area)(?:\s|$)/i
  );

  // Normalize HTML5 optional closing </p> tags so every <p> block terminates cleanly before the next block tag
  const normalizedScope = cleanedScope.replace(
    /<p\b[^>]*>([\s\S]*?)(?=<\/p>|<p\b|<h[1-6]\b|<div\b|<blockquote\b|<ul\b|<ol\b|<figure\b|<section\b|<article\b|<footer\b|$)/gi,
    '<p>$1</p>'
  );

  const blocks: string[] = [];
  const blockRegex = /<(p|h2|h3|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let m: RegExpExecArray | null;
  const boilerplatePatterns = /^(?:read more|related:|also read:|subscribe to|sign up for|follow us on|share this|click here|advertisement|copyright ©|all rights reserved|support .* journalism|donate today|already a subscriber|about the author|the post .* (?:first appeared|appeared first) on|image:|photo:|courtesy of|credit:)/i;

  while ((m = blockRegex.exec(normalizedScope)) !== null) {
    const tag = m[1].toLowerCase();
    const text = decodeEntities(
      m[2]
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    );
    if (!text) continue;
    if (boilerplatePatterns.test(text)) continue;
    if (tag === 'p' && text.length < 30 && !/[.!?"]$/.test(text)) continue;
    if (blocks.includes(text)) continue;

    if (tag === 'h2' || tag === 'h3') {
      if (text.length < 160) {
        blocks.push(`\n${text}`);
      }
    } else if (tag === 'blockquote') {
      blocks.push(`“${text.replace(/^["“]|["”]$/g, '')}”`);
    } else {
      blocks.push(text);
    }
  }

  return blocks.join('\n\n').replace(/\n{3,}/g, '\n\n').trim();
}

app.get('/api/catholic-rss', async (req, res) => {
  try {
    const sourceKey = typeof req.query.source === 'string' ? req.query.source.trim() : 'st-paul-center';
    const forceRefresh = req.query.refresh === '1' || req.query.refresh === 'true';
    const candidateUrls = SERVER_CATHOLIC_RSS_FEEDS[sourceKey];
    if (!candidateUrls || candidateUrls.length === 0) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
      return res.status(404).json({ error: `Unknown RSS publication source: ${sourceKey}` });
    }
    const sourceTitle = SERVER_RSS_SOURCE_NAMES[sourceKey] || sourceKey;

    const collected: { xml: string; ts: number; index: number; titleKey: string }[] = [];
    const seenTitles = new Set<string>();
    let lastErr: any = null;

    // Fetch candidate URLs in strict priority order so fallback feeds only activate if the primary feed fails or returns 0 items
    for (const targetUrl of candidateUrls) {
      try {
        const xml = await fetchUpstreamRssXml(targetUrl, forceRefresh || true, sourceTitle);
        const channelBuildMatch =
          xml.match(/<lastBuildDate[^>]*>([\s\S]*?)<\/lastBuildDate>/i) ||
          xml.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i);
        const channelDateMs =
          channelBuildMatch && channelBuildMatch[1] && !Number.isNaN(Date.parse(channelBuildMatch[1].trim()))
            ? Date.parse(channelBuildMatch[1].trim())
            : 0;

        const itemMatches = xml.match(/<(?:item|entry)[\s>][\s\S]*?<\/(?:item|entry)>/gi) || [];
        for (let index = 0; index < itemMatches.length; index++) {
          const itemXml = itemMatches[index];
          const ts = extractFeedItemTimestamp(itemXml, channelDateMs);
          // Inject channel date if an RSS item omitted <pubDate> (e.g. Catholic Answers)
          const normalizedXml =
            ts > 0 &&
            !/<(?:pubDate|dc:date|published|updated)[\s>]/i.test(itemXml) &&
            /<\/(?:item|entry)>/i.test(itemXml)
              ? itemXml.replace(
                  /<\/(?:item|entry)>/i,
                  `<pubDate>${new Date(ts).toUTCString()}</pubDate></item>`
                )
              : itemXml;
          const titleKey = extractFeedItemTitleKey(itemXml);
          if (titleKey && seenTitles.has(titleKey)) continue;
          if (titleKey) seenTitles.add(titleKey);
          collected.push({
            xml: normalizedXml,
            ts,
            index,
            titleKey,
          });
        }

        if (collected.length > 0) {
          break;
        }
      } catch (err: any) {
        lastErr = err;
      }
    }

    if (collected.length === 0) {
      const cached = rssLastGoodCache.get(sourceKey);
      if (cached && Date.now() - cached.fetchedAt < 1000 * 60 * 60 * 6) {
        res.setHeader('Content-Type', 'application/xml; charset=utf-8');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
        return res.send(cached.xml);
      }
      throw lastErr || new Error('No RSS items returned from upstream feed');
    }

    // Sort strictly newest-first so fresh dispatches always appear at the top
    collected.sort((a, b) => {
      if (b.ts !== a.ts) return b.ts - a.ts;
      return a.index - b.index;
    });

    const combinedXml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>${sourceKey}</title>${collected
      .slice(0, 30)
      .map(c => c.xml)
      .join('\n')}</channel></rss>`;

    rssLastGoodCache.set(sourceKey, { xml: combinedXml, fetchedAt: Date.now() });

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    return res.send(combinedXml);
  } catch (err: any) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    return res.status(502).json({ error: err?.message || 'RSS fetch error' });
  }
});

app.get('/api/vatican-news', async (_req, res) => {
  try {
    const xml = await fetchUpstreamRssXml('https://www.vaticannews.va/en.rss.xml', true, 'Vatican News');
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    return res.send(xml);
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Vatican RSS error' });
  }
});

app.get('/api/catholic-article-full', async (req, res) => {
  try {
    const articleUrl = typeof req.query.url === 'string' ? req.query.url : '';
    if (!articleUrl || !/^https?:\/\//i.test(articleUrl)) {
      return res.status(400).json({ error: 'Invalid article URL' });
    }
    const parsedUrl = new URL(articleUrl);
    const host = parsedUrl.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host === '169.254.169.254'
    ) {
      return res.status(400).json({ error: 'Blocked article host' });
    }

    let html = '';
    try {
      const r1 = await fetch(articleUrl, {
        headers: {
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9'
        },
        signal: AbortSignal.timeout(9000)
      });
      if (r1.ok) {
        html = await r1.text();
      }
    } catch {
      // Try browser UA next
    }

    if (!html) {
      const r2 = await fetch(articleUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9'
        },
        signal: AbortSignal.timeout(9000)
      });
      if (!r2.ok) {
        throw new Error(`HTTP ${r2.status}`);
      }
      html = await r2.text();
    }

    const decodeEntities = (str: string): string =>
      str
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
        .replace(/&#8217;|&#039;|&apos;|&rsquo;/g, "'")
        .replace(/&#8216;|&lsquo;/g, "'")
        .replace(/&#8220;|&quot;|&ldquo;/g, '"')
        .replace(/&#8221;|&rdquo;/g, '"')
        .replace(/&#8211;|&ndash;/g, '–')
        .replace(/&#8212;|&mdash;/g, '—')
        .replace(/&#8230;|&hellip;/g, '…')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&nbsp;|&#160;/g, ' ')
        .replace(/&#x([0-9a-fA-F]+);/g, (_m, hex) => String.fromCharCode(parseInt(hex, 16)))
        .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(parseInt(dec, 10)));

    const ogImageMatch =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
    const ogImage = ogImageMatch ? decodeEntities(ogImageMatch[1].trim()) : undefined;

    let extractedText = '';
    const ldJsonMatches = Array.from(
      html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)
    );
    for (const match of ldJsonMatches) {
      try {
        const parsed = JSON.parse(match[1].trim());
        const candidates = Array.isArray(parsed)
          ? parsed
          : parsed['@graph'] && Array.isArray(parsed['@graph'])
            ? parsed['@graph']
            : [parsed];
        for (const item of candidates) {
          if (item && typeof item.articleBody === 'string' && item.articleBody.trim().length > 400) {
            extractedText = decodeEntities(item.articleBody.trim())
              .replace(/\r\n/g, '\n')
              .replace(/\n{3,}/g, '\n\n');
            break;
          }
        }
        if (extractedText.length > 400) break;
      } catch {
        // ignore malformed JSON-LD
      }
    }

    const cleanHtml = html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
      .replace(/<svg[\s\S]*?<\/svg>/gi, '')
      .replace(/<header[\s\S]*?<\/header>/gi, '')
      .replace(/<nav[\s\S]*?<\/nav>/gi, '')
      .replace(/<footer[\s\S]*?<\/footer>/gi, '')
      .replace(/<aside[\s\S]*?<\/aside>/gi, '')
      .replace(/<form[\s\S]*?<\/form>/gi, '');

    // Collect balanced candidate content containers (specific article body divs first, then <article>, then <main>)
    const contentDivCandidates = extractBalancedTagBlocks(
      cleanHtml,
      'div',
      /<div\b[^>]*class=["'][^"']*(?:entry-content|herald-entry-content|post-content|article-content|article-body|td-post-content|single-content|c-article-content|\bprose\b)[^"']*["'][^>]*>/gi
    );
    const articleTagCandidates = extractBalancedTagBlocks(cleanHtml, 'article', /<article\b[^>]*>/gi);
    const mainTagCandidates = extractBalancedTagBlocks(cleanHtml, 'main', /<main\b[^>]*>/gi);

    let bestHtmlText = '';
    const prioritizedGroups = [contentDivCandidates, articleTagCandidates, mainTagCandidates];
    for (const group of prioritizedGroups) {
      let groupBest = '';
      for (const candidateHtml of group) {
        const text = extractReadableBlocksFromHtml(candidateHtml, decodeEntities);
        if (text.length > groupBest.length) {
          groupBest = text;
        }
      }
      if (groupBest.length > bestHtmlText.length) {
        bestHtmlText = groupBest;
      }
      // If a dedicated content container already yielded a substantial article body, prefer it over wider wrappers
      if (group === contentDivCandidates && groupBest.length >= 450) {
        break;
      }
    }

    if (bestHtmlText.length < 250) {
      const fallbackText = extractReadableBlocksFromHtml(cleanHtml, decodeEntities);
      if (fallbackText.length > bestHtmlText.length) {
        bestHtmlText = fallbackText;
      }
    }

    const finalContent =
      bestHtmlText.length > extractedText.length * 0.75 && bestHtmlText.length > 350
        ? bestHtmlText
        : extractedText || bestHtmlText;

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Access-Control-Allow-Origin', '*');
    return res.json({
      content: finalContent,
      imageUrl: ogImage
    });
  } catch (err: any) {
    return res.status(502).json({ error: err?.message || 'Article fetch error' });
  }
});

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

const igImageUrlCache = new Map<string, { url: string; ts: number }>();
const igAvatarUrlCache = new Map<string, { url: string; ts: number }>();
const IG_IMAGE_CACHE_TTL_MS = 20 * 60 * 1000;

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

async function fetchInstagramEmbedFallbackImage(shortcode: string): Promise<{ buf: Buffer; contentType: string } | null> {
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
    igImageUrlCache.set(shortcode, { url: decoded, ts: Date.now() });
    return await fetchImageBuffer(decoded);
  } catch {
    return null;
  }
}

app.get('/api/social-image-proxy', async (req, res) => {
  try {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url.trim() : '';
    const rawShortcode =
      typeof req.query.shortcode === 'string' ? req.query.shortcode.trim() : '';
    const rawAvatar =
      typeof req.query.avatar === 'string' ? req.query.avatar.trim() : '';

    let result: { buf: Buffer; contentType: string } | null = null;

    if (rawShortcode) {
      if (!/^[A-Za-z0-9_-]{5,25}$/.test(rawShortcode)) {
        return res.status(400).send('Invalid shortcode');
      }
      // Tier 1: Server-cached live display_url from contextJSON
      const cached = igImageUrlCache.get(rawShortcode);
      if (cached && Date.now() - cached.ts < IG_IMAGE_CACHE_TTL_MS && isAllowedSocialImageUrl(cached.url)) {
        result = await fetchImageBuffer(cached.url);
      }
      // Tier 2: Official Instagram /p/<code>/media/?size=l redirect
      if (!result) {
        result = await fetchImageBuffer(`https://www.instagram.com/p/${rawShortcode}/media/?size=l`);
      }
      // Tier 3: Extract fresh EmbeddedMediaImage from post embed HTML
      if (!result) {
        result = await fetchInstagramEmbedFallbackImage(rawShortcode);
      }
    } else if (rawAvatar) {
      const cleanUser = rawAvatar.replace(/[^a-zA-Z0-9._]/g, '');
      const cached = igAvatarUrlCache.get(cleanUser);
      if (cached && isAllowedSocialImageUrl(cached.url)) {
        result = await fetchImageBuffer(cached.url);
      }
    } else if (rawUrl) {
      if (!isAllowedSocialImageUrl(rawUrl)) {
        return res.status(400).send('Disallowed image host');
      }
      result = await fetchImageBuffer(rawUrl);
    } else {
      return res.status(400).send('Missing shortcode, avatar, or url');
    }

    if (!result) {
      return res.status(502).send('Upstream image unavailable');
    }

    res.setHeader('Content-Type', result.contentType);
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.setHeader('Cache-Control', 'public, max-age=1800');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.send(result.buf);
  } catch {
    return res.status(502).send('Image proxy error');
  }
});

app.get('/api/catholic-instagram', async (req, res) => {
  try {
    const rawUser = String(req.query.username || 'aleteia_en').replace(/[^a-zA-Z0-9._]/g, '');
    const embedUrl = `https://www.instagram.com/${rawUser}/embed/?_t=${Date.now()}`;

    const response = await fetch(embedUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        Pragma: 'no-cache'
      },
      signal: AbortSignal.timeout(7500)
    });

    if (!response.ok) {
      throw new Error(`Instagram Embed HTTP ${response.status}`);
    }

    const html = await response.text();
    let shortcodes: string[] = [];
    const posts: any[] = [];
    let profilePicUrl = '';

    const rawMatch = html.match(/"contextJSON":"((?:\\.|[^"\\])*)"/);
    if (rawMatch) {
      try {
        const unescaped = JSON.parse('"' + rawMatch[1] + '"');
        const parsed = JSON.parse(unescaped);
        const ctx = parsed?.context || {};
        if (typeof ctx.profile_pic_url === 'string' && isAllowedSocialImageUrl(ctx.profile_pic_url)) {
          igAvatarUrlCache.set(rawUser, { url: ctx.profile_pic_url, ts: Date.now() });
          profilePicUrl = `/api/social-image-proxy?avatar=${encodeURIComponent(rawUser)}`;
        }
        const brokenShortcodes = new Set(['DfagCq8D3sp', 'DfYQhEYAB8J', 'DfWDi7HDNuW', 'DfPX9L3D8mF']);
        const mediaList = Array.isArray(ctx.graphql_media) ? ctx.graphql_media : [];
        for (const item of mediaList) {
          const sm = item?.shortcode_media;
          if (!sm || !sm.shortcode || brokenShortcodes.has(sm.shortcode)) continue;
          const code = String(sm.shortcode);
          shortcodes.push(code);
          const displayUrl = typeof sm.display_url === 'string' ? sm.display_url : '';
          if (displayUrl && isAllowedSocialImageUrl(displayUrl)) {
            igImageUrlCache.set(code, { url: displayUrl, ts: Date.now() });
          }
          const caption =
            sm.edge_media_to_caption?.edges?.[0]?.node?.text ||
            `Latest post from @${rawUser}`;
          posts.push({
            id: String(sm.id || code),
            shortcode: code,
            typename: String(sm.__typename || 'GraphImage'),
            isVideo: Boolean(sm.is_video),
            imageUrl: `/api/social-image-proxy?shortcode=${encodeURIComponent(code)}`,
            carouselImages: [],
            caption: String(caption),
            timestamp: Number(sm.taken_at_timestamp || 0) * 1000 || Date.now(),
            likesCount: Number(sm.edge_liked_by?.count ?? 0),
            commentsCount: Number(sm.edge_media_to_comment?.count ?? 0),
            postUrl: `https://www.instagram.com/p/${code}/`,
          });
        }
      } catch {
        // Fallback to regex extraction below
      }
    }

    if (shortcodes.length === 0) {
      const matches = Array.from(html.matchAll(/shortcode\\?":\\?"([A-Za-z0-9_-]{11})\\?"/g)).map(m => m[1]);
      shortcodes = Array.from(new Set(matches)).slice(0, 12);
    }

    if (posts.length === 0 && shortcodes.length > 0) {
      for (const code of shortcodes.slice(0, 6)) {
        posts.push({
          id: code,
          shortcode: code,
          typename: 'GraphImage',
          isVideo: false,
          imageUrl: `/api/social-image-proxy?shortcode=${encodeURIComponent(code)}`,
          carouselImages: [],
          caption: `Latest post from @${rawUser}`,
          timestamp: Date.now(),
          likesCount: 0,
          commentsCount: 0,
          postUrl: `https://www.instagram.com/p/${code}/`,
        });
      }
    }

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    return res.json({
      username: rawUser,
      profilePicUrl,
      shortcodes,
      posts,
      fetchedAt: Date.now()
    });
  } catch (err: any) {
    return res.status(502).json({ error: err?.message || 'Instagram fetch error', shortcodes: [], posts: [] });
  }
});

// Live Official Medjugorje Messages API Proxy (St. James Parish, Medjugorje)
function cleanMedjugorjeContent(raw: string): { text: string; ecclesiasticalApproval: boolean } {
  const normalized = String(raw || '').replace(/\r\n/g, '\n').trim();
  const hasApproval = /\(\s*with\s+ecclesiastical\s+approval\s*\)/i.test(normalized) ||
    /\(\s*s\s+crkvenim\s+odobrenjem\s*\)/i.test(normalized);
  let cleaned = normalized
    .replace(/\(\s*with\s+ecclesiastical\s+approval\s*\)/gi, '')
    .replace(/\(\s*s\s+crkvenim\s+odobrenjem\s*\)/gi, '')
    .replace(/\s+/g, ' ')
    .replace(/([A-Za-z])['‘’]{2,}([A-Za-z])/g, '$1\u2019$2')
    .replace(/\.Thank you/g, '. Thank you')
    .replace(/!\s+([a-z])/g, (_m, ch: string) => `! ${ch.toUpperCase()}`)
    .trim();

  let prev = '';
  while (cleaned !== prev) {
    prev = cleaned;
    cleaned = cleaned
      .replace(/^[\s\u00A0]*['"‘’“”„‟«»]+/, '')
      .replace(/['"‘’“”„‟«»]+[\s\u00A0]*$/, '')
      .trim();
  }

  return { text: cleaned, ecclesiasticalApproval: hasApproval };
}

let cachedMedjugorjeMessages: { source: string; updatedAt: number; messages: any[] } | null = null;

app.get('/api/medjugorje-messages', async (_req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');

  try {
    const [enRes, hrRes] = await Promise.all([
      fetch('https://api.medjugorje.hr/api/our-lady-messages?locale=en&sort=date:desc&pagination[pageSize]=24', {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(8000),
      }),
      fetch('https://api.medjugorje.hr/api/our-lady-messages?locale=hr&sort=date:desc&pagination[pageSize]=24', {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(8000),
      }).catch(() => null),
    ]);

    if (!enRes.ok) {
      throw new Error(`Medjugorje API HTTP ${enRes.status}`);
    }

    const enJson: any = await enRes.json();
    const hrJson: any = hrRes && hrRes.ok ? await hrRes.json() : { data: [] };

    const hrMap = new Map<string, string>();
    for (const item of hrJson?.data || []) {
      const attrs = item?.attributes;
      if (!attrs?.date || !attrs?.content) continue;
      const key = `${attrs.date}:${attrs.type || 'monthly'}`;
      if (!hrMap.has(key)) {
        const cleanedHr = cleanMedjugorjeContent(attrs.content).text;
        hrMap.set(key, cleanedHr.length > 125 ? `${cleanedHr.slice(0, 122).trim()}...` : cleanedHr);
      }
    }

    const messages = (enJson?.data || [])
      .map((item: any) => {
        const attrs = item?.attributes;
        if (!attrs?.date || !attrs?.content) return null;
        const { text, ecclesiasticalApproval } = cleanMedjugorjeContent(attrs.content);
        if (!text) return null;
        const type = attrs.type || 'monthly';
        const hrExcerpt = hrMap.get(`${attrs.date}:${type}`) || '';
        return {
          id: `medj-live-${attrs.date}-${type}-${item.id}`,
          date: attrs.date,
          type,
          messageText: text,
          originalCroatianExcerpt: hrExcerpt,
          ecclesiasticalApproval,
        };
      })
      .filter(Boolean);

    const payload = {
      source: 'medjugorje.hr',
      updatedAt: Date.now(),
      messages,
    };
    if (messages.length > 0) {
      cachedMedjugorjeMessages = payload;
    }

    return res.status(200).json(payload);
  } catch (err: any) {
    if (cachedMedjugorjeMessages && cachedMedjugorjeMessages.messages.length > 0) {
      return res.status(200).json({
        ...cachedMedjugorjeMessages,
        stale: true,
      });
    }
    return res.status(502).json({
      error: err?.message || 'Unable to fetch Medjugorje messages',
      messages: [],
    });
  }
});

// Expose configured Google Maps Platform client key (never hardcoded in bundle)
app.get('/api/maps-config', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  const paused =
    String(process.env.GOOGLE_MAPS_PAUSED || '').toLowerCase() === 'true' ||
    String(process.env.VITE_GOOGLE_MAPS_PAUSED || '').toLowerCase() === 'true';
  if (paused) {
    return res.status(200).json({
      apiKey: '',
      configured: false,
      paused: true,
    });
  }
  const apiKey =
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    '';
  return res.status(200).json({
    apiKey,
    configured: Boolean(apiKey),
    paused: false,
  });
});

// Keyless OpenStreetMap + Nominatim/Photon fallback parish search when Google Maps is unconfigured or paused
app.get('/api/parish-search', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  try {
    const mode = String(req.query.mode || 'search').toLowerCase();
    if (mode === 'suggest') {
      const q = String(req.query.q || '');
      const lat = req.query.lat != null ? Number(req.query.lat) : undefined;
      const lng = req.query.lng != null ? Number(req.query.lng) : undefined;
      const result = await handleParishSuggest(q, lat, lng);
      return res.status(200).json(result);
    }

    const lat = Number(req.query.lat ?? 41.9022);
    const lng = Number(req.query.lng ?? 12.4539);
    const radiusMeters = Number(req.query.radius ?? 10000);
    const rawFilter = String(req.query.filter || 'all') as FallbackFilterId;
    const filter: FallbackFilterId = ['all', 'mass', 'confession', 'adoration', 'shrines'].includes(rawFilter)
      ? rawFilter
      : 'all';
    const queryText = String(req.query.q || '');
    const areaLabel = String(req.query.areaLabel || '');

    const result = await handleParishSearch({
      lat: Number.isFinite(lat) ? lat : 41.9022,
      lng: Number.isFinite(lng) ? lng : 12.4539,
      radiusMeters: Number.isFinite(radiusMeters) ? radiusMeters : 10000,
      filter,
      queryText,
      areaLabel,
    });
    return res.status(200).json(result);
  } catch (err: any) {
    return res.status(502).json({
      error: err?.message || 'Unable to search nearby Catholic parishes.',
      parishes: [],
    });
  }
});

// On-demand web-grounded Catholic parish Mass, Confession & Adoration schedule lookup
interface ParishScheduleCachePayload {
  parishName: string;
  scheduleMarkdown: string;
  sources: { title: string; uri: string }[];
  checkedAt: string;
}

const PARISH_SCHEDULE_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const parishScheduleCache = new Map<string, { expiresAt: number; payload: ParishScheduleCachePayload }>();

function classifyParishScheduleError(err: any) {
  const status = Number(err?.status || err?.code || 0);
  const msg = String(err?.message || err || '');
  const isQuotaOrRateLimit =
    status === 429 || /RESOURCE_EXHAUSTED|exceeded your current quota|rate[- ]?limit|too many requests/i.test(msg);
  const isHardQuota = /exceeded your current quota|check your plan and billing|billing details/i.test(msg);
  const isAuthError =
    status === 403 ||
    status === 400 ||
    /PERMISSION_DENIED|API_KEY_INVALID|invalid api key|API key not valid/i.test(msg);
  return { status, msg, isQuotaOrRateLimit, isHardQuota, isAuthError };
}

function isSafeParishPublicUrl(rawUrl: string): string | null {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();
    if (
      !host ||
      host === 'localhost' ||
      host === '0.0.0.0' ||
      host === '[::1]' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      /^127\./.test(host) ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function stripParishHtmlToText(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|svg|iframe)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<\/(p|div|li|tr|h1|h2|h3|h4|h5|h6|br|section|article)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#039;|&apos;/gi, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function fetchParishPageSnippet(url: string) {
  const safeUrl = isSafeParishPublicUrl(url);
  if (!safeUrl) return null;
  try {
    const response = await fetch(safeUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; SoulSanctumParishFinder/1.0)',
        Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
      },
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) return null;
    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    if (contentType && !contentType.includes('text/html') && !contentType.includes('text/plain')) {
      return null;
    }
    const html = (await response.text()).slice(0, 180_000);
    const text = stripParishHtmlToText(html).slice(0, 6500);
    if (text.length < 40) return null;
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const rawTitle = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
    return {
      title: rawTitle ? rawTitle.slice(0, 140) : new URL(safeUrl).hostname,
      uri: safeUrl,
      text,
      html,
    };
  } catch {
    return null;
  }
}

async function fetchParishWebSources(parishName: string, address: string, websiteUri: string) {
  const docs: Array<{ title: string; uri: string; text: string }> = [];
  const query = `${parishName} ${address} Catholic Mass Confession Adoration times`.trim();

  const ddgPromise = (async () => {
    try {
      const response = await fetch(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          Accept: 'text/html',
        },
        signal: AbortSignal.timeout(3500),
      });
      if (!response.ok) return [];
      const html = (await response.text()).slice(0, 180_000);
      const found: Array<{ title: string; uri: string; text: string }> = [];
      const seen = new Set<string>();
      const regex = /<a[^>]*class=["'][^"']*result__a[^"']*["'][^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>[\s\S]{0,900}?class=["'][^"']*result__snippet[^"']*["'][^>]*>([\s\S]*?)<\/[^>]+>/gi;
      let m: RegExpExecArray | null;
      while ((m = regex.exec(html)) !== null && found.length < 5) {
        let rawHref = (m[1] || '').trim();
        if (rawHref.startsWith('//')) rawHref = `https:${rawHref}`;
        if (rawHref.includes('uddg=')) {
          try {
            const target = new URL(rawHref, 'https://duckduckgo.com').searchParams.get('uddg');
            if (target) rawHref = target;
          } catch {
            // Keep original
          }
        }
        const safeUri = isSafeParishPublicUrl(rawHref);
        const title = stripParishHtmlToText(m[2] || '').slice(0, 140);
        const snippet = stripParishHtmlToText(m[3] || '').slice(0, 500);
        if (safeUri && title && snippet && !seen.has(safeUri)) {
          seen.add(safeUri);
          found.push({ title, uri: safeUri, text: snippet });
        }
      }
      return found;
    } catch {
      return [];
    }
  })();

  const [sitePage, ddgDocs] = await Promise.all([
    websiteUri ? fetchParishPageSnippet(websiteUri) : Promise.resolve(null),
    ddgPromise,
  ]);

  if (sitePage) {
    docs.push({ title: sitePage.title, uri: sitePage.uri, text: sitePage.text });
    const baseOrigin = new URL(sitePage.uri).origin;
    const subLinks: string[] = [];
    const seenSub = new Set<string>([sitePage.uri]);
    const anchorRegex = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    let m: RegExpExecArray | null;
    while ((m = anchorRegex.exec(sitePage.html)) !== null) {
      const href = (m[1] || '').trim();
      const label = (m[2] || '').replace(/<[^>]+>/g, ' ').trim();
      if (!href || href.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(href)) continue;
      if (!/(mass|confession|reconcil|adoration|schedule|liturg|sacrament|worship|times)/i.test(`${href} ${label}`)) {
        continue;
      }
      try {
        const resolved = new URL(href, sitePage.uri);
        if (resolved.origin !== baseOrigin) continue;
        const safe = isSafeParishPublicUrl(resolved.toString());
        if (safe && !seenSub.has(safe)) {
          seenSub.add(safe);
          subLinks.push(safe);
          if (subLinks.length >= 2) break;
        }
      } catch {
        // Ignore invalid href
      }
    }
    if (subLinks.length > 0) {
      const subPages = await Promise.all(subLinks.map((link) => fetchParishPageSnippet(link)));
      for (const sub of subPages) {
        if (sub && !docs.some((d) => d.uri === sub.uri)) {
          docs.push({ title: sub.title, uri: sub.uri, text: sub.text });
        }
      }
    }
  }

  for (const d of ddgDocs) {
    if (!docs.some((existing) => existing.uri === d.uri)) {
      docs.push(d);
    }
  }

  return docs.slice(0, 6);
}

app.post('/api/parish-schedule', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const parishName = String(req.body?.parishName || '').trim().slice(0, 180);
    const address = String(req.body?.address || '').trim().slice(0, 260);
    const websiteUri = String(req.body?.websiteUri || '').trim().slice(0, 300);
    const forceRefresh = Boolean(req.body?.forceRefresh);

    if (!parishName) {
      return res.status(400).json({ error: 'Parish name is required.' });
    }

    const cacheKey = `${parishName.toLowerCase()}|${address.toLowerCase()}|${websiteUri.toLowerCase()}`;
    const cached = parishScheduleCache.get(cacheKey);
    if (!forceRefresh && cached && cached.expiresAt > Date.now()) {
      return res.status(200).json(cached.payload);
    }

    const safeWebsite = isSafeParishPublicUrl(websiteUri);
    const fallbackLinks = {
      ...(safeWebsite ? { websiteUri: safeWebsite } : {}),
      masstimesUrl: 'https://masstimes.org/',
      googleSearchUrl: `https://www.google.com/search?q=${encodeURIComponent(`${parishName} ${address} Catholic Mass Confession Adoration times`.trim())}`,
    };

    const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY);
    const openAiKey = (process.env.OPENAI_API_KEY || '').trim();

    if (!hasGeminiKey && !openAiKey) {
      return res.status(503).json({
        error: 'Live parish schedule lookup is unavailable in this environment. Please check the parish website or links below directly.',
        code: 'SERVICE_UNCONFIGURED',
        fallbackLinks,
      });
    }

    const ai = hasGeminiKey ? getGenAI() : null;
    const todayLabel = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const formatInstructions = [
      `- Present ONLY verifiable schedule details found in search results or provided sources. Never guess or invent times.`,
      `- If a particular schedule (for example Confession or Adoration) is not published online, explicitly state "Not listed online — please verify with the parish office."`,
      `- Format concisely with clear markdown headings:`,
      `  ### Sunday & Saturday Vigil Mass`,
      `  ### Weekday / Daily Mass`,
      `  ### Confession (Reconciliation)`,
      `  ### Eucharistic Adoration`,
      `  ### Helpful Notes`,
    ].join('\n');

    const prompt = [
      `Find the current published Catholic Mass times, Confession (Reconciliation) schedule, and Eucharistic Adoration hours for:`,
      `Parish: ${parishName}`,
      address ? `Address: ${address}` : '',
      websiteUri ? `Official Website: ${websiteUri}` : '',
      `Today's date: ${todayLabel}`,
      ``,
      `Instructions:`,
      `- Search the parish's official website, diocesan directory, or MassTimes listings.`,
      formatInstructions,
    ]
      .filter(Boolean)
      .join('\n');

    const saveAndReturn = (payload: ParishScheduleCachePayload) => {
      if (parishScheduleCache.size >= 200) {
        const firstKey = parishScheduleCache.keys().next().value;
        if (firstKey) parishScheduleCache.delete(firstKey);
      }
      parishScheduleCache.set(cacheKey, {
        expiresAt: Date.now() + PARISH_SCHEDULE_CACHE_TTL_MS,
        payload,
      });
      return res.status(200).json(payload);
    };

    let lastClassified = {
      status: 0,
      msg: '',
      isQuotaOrRateLimit: false,
      isHardQuota: false,
      isAuthError: false,
    };

    // Tier 1: Gemini with Google Search Grounding (valid models per SDK matrix)
    if (ai) {
      const searchCandidates: Array<{ model: string; thinkingLow: boolean }> = [
        { model: 'gemini-4-hydrogen', thinkingLow: true },
        { model: 'gemini-3.1-flash-lite', thinkingLow: false },
      ];

      for (const candidate of searchCandidates) {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const response = await ai.models.generateContent({
              model: candidate.model,
              contents: prompt,
              config: {
                tools: [{ googleSearch: {} }],
                ...(candidate.thinkingLow
                  ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                  : {}),
              },
            });

            const scheduleMarkdown = (response.text || '').trim();
            const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
            const seen = new Set<string>();
            const sources: { title: string; uri: string }[] = [];

            for (const chunk of rawChunks as any[]) {
              const uri = chunk?.web?.uri;
              const title = chunk?.web?.title;
              if (typeof uri === 'string' && /^https?:\/\//i.test(uri) && !seen.has(uri)) {
                seen.add(uri);
                sources.push({
                  uri,
                  title: typeof title === 'string' && title.trim() ? title.trim() : uri,
                });
              }
            }

            if (scheduleMarkdown) {
              return saveAndReturn({
                parishName,
                scheduleMarkdown,
                sources: sources.slice(0, 6),
                checkedAt: new Date().toISOString(),
              });
            }
            break;
          } catch (err: any) {
            lastClassified = classifyParishScheduleError(err);
            if (lastClassified.isQuotaOrRateLimit && !lastClassified.isHardQuota && attempt === 0) {
              await new Promise((r) => setTimeout(r, 850));
              continue;
            }
            break;
          }
        }
      }
    }

    // Tier 2: Real live web fetching + non-Search AI synthesis
    const webDocs = await fetchParishWebSources(parishName, address, websiteUri);
    if (webDocs.length > 0) {
      const contextBlock = webDocs
        .map((doc, idx) => `[Source ${idx + 1}: ${doc.title} (${doc.uri})]\n${doc.text.slice(0, 3200)}`)
        .join('\n\n---\n\n');

      const extractionPrompt = [
        `Extract the published Catholic Mass times, Confession (Reconciliation) schedule, and Eucharistic Adoration hours for "${parishName}"${address ? ` (${address})` : ''} strictly from the verified web sources provided below.`,
        `Today's date: ${todayLabel}`,
        ``,
        `Instructions:`,
        formatInstructions,
        ``,
        `VERIFIED WEB SOURCES:`,
        contextBlock,
      ].join('\n');

      const docSources = webDocs.map((d) => ({ title: d.title, uri: d.uri }));

      if (ai) {
        for (const modelName of ['gemini-3.1-flash-lite', 'gemini-4-hydrogen']) {
          try {
            const response = await ai.models.generateContent({
              model: modelName,
              contents: extractionPrompt,
              ...(modelName === 'gemini-4-hydrogen'
                ? { config: { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } }
                : {}),
            });
            const text = (response.text || '').trim();
            if (text) {
              return saveAndReturn({
                parishName,
                scheduleMarkdown: text,
                sources: docSources,
                checkedAt: new Date().toISOString(),
              });
            }
          } catch (err: any) {
            lastClassified = classifyParishScheduleError(err);
          }
        }
      }

      if (openAiKey) {
        try {
          const oaRes = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${openAiKey}`,
            },
            body: JSON.stringify({
              model: 'gpt-4o-mini',
              temperature: 0.1,
              max_tokens: 900,
              messages: [
                {
                  role: 'system',
                  content: 'You extract verifiable Catholic parish liturgical schedules strictly from provided web source text.',
                },
                { role: 'user', content: extractionPrompt },
              ],
            }),
            signal: AbortSignal.timeout(8000),
          });
          if (oaRes.ok) {
            const oaData = (await oaRes.json()) as any;
            const text = String(oaData?.choices?.[0]?.message?.content || '').trim();
            if (text) {
              return saveAndReturn({
                parishName,
                scheduleMarkdown: text,
                sources: docSources,
                checkedAt: new Date().toISOString(),
              });
            }
          }
        } catch {
          // Proceed to structured error handling
        }
      }
    }

    if (lastClassified.isQuotaOrRateLimit) {
      console.warn(`[/api/parish-schedule] Gemini API quota limit (429) for "${parishName}". Returning actionable links.`);
      return res.status(429).json({
        error:
          'Live AI schedule lookup has reached the current Gemini API quota limit. Upgrading or selecting a billing-enabled Gemini API key in Settings > Secrets expands your quota, or you can open the parish links below directly.',
        code: 'RESOURCE_EXHAUSTED',
        isQuotaError: true,
        fallbackLinks,
      });
    }

    if (lastClassified.isAuthError) {
      console.warn(`[/api/parish-schedule] Gemini API key/permission error (${lastClassified.status}).`);
      return res.status(lastClassified.status === 400 ? 400 : 403).json({
        error:
          'The configured Gemini API key could not be authorized for live parish lookup. Please verify your API key in Settings > Secrets, or use the parish links below.',
        code: 'PERMISSION_DENIED',
        fallbackLinks,
      });
    }

    return res.status(502).json({
      error: 'Unable to retrieve the published parish schedule right now. Please check the parish website or MassTimes.org below.',
      code: 'LOOKUP_UNAVAILABLE',
      fallbackLinks,
    });
  } catch (err: any) {
    console.warn('[/api/parish-schedule] request error:', err?.message || 'Unknown error');
    return res.status(502).json({
      error: 'Unable to look up live parish schedule right now. Please check the parish website or MassTimes.org directly.',
      code: 'INTERNAL_ERROR',
    });
  }
});

async function startServer() {
  if (!isProd) {
    // Serve a zero-WebSocket /@vite/client shim in dev so CSS injection & HMR APIs work without
    // Vite 8 attempting a blocked HMR WebSocket connection (Error: WebSocket closed without opened.)
    const noWsViteClientJs = `
const sheetsMap = new Map();
let lastInsertedStyle;
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    if (!lastInsertedStyle) {
      document.head.appendChild(style);
      setTimeout(() => { lastInsertedStyle = undefined; }, 0);
    } else {
      lastInsertedStyle.insertAdjacentElement('afterend', style);
    }
    lastInsertedStyle = style;
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    if (style.parentNode) style.parentNode.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export function injectQuery(url, queryToInject) {
  if (url[0] !== '.' && url[0] !== '/') return url;
  const pathname = url.replace(/[?#].*$/, '');
  const { search, hash } = new URL(url, 'http://vite.dev');
  return pathname + '?' + queryToInject + (search ? '&' + search.slice(1) : '') + (hash || '');
}
export class ErrorOverlay extends HTMLElement {}
`.trim();

    app.set('etag', false);

    // Prevent browser HTTP caching & 304 Not Modified responses for ALL dev requests (including SW kill-switches)
    app.use((req, res, next) => {
      delete req.headers['if-none-match'];
      delete req.headers['if-modified-since'];
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
      if (
        req.method === 'GET' &&
        !req.path.startsWith('/api/') &&
        !/\.[a-z0-9]+$/i.test(req.path) &&
        req.headers.accept?.includes('text/html')
      ) {
        res.setHeader('Clear-Site-Data', '"cache"');
      }
      next();
    });

    app.get('/@vite/client', (_req, res) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.send(noWsViteClientJs);
    });

    // Self-destructing dev Service Worker kill-switch: evicts any previously installed
    // Workbox dev-sw.js / sw.js, clears its caches, unregisters itself, and reloads Preview.
    const killSwitchSwJs = `
self.addEventListener('install', () => {
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      await self.clients.claim();
    } catch {}
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    } catch {}
    try {
      const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      await self.registration.unregister();
      for (const client of clients) {
        try { client.postMessage({ type: 'SANCTUM_SW_EVICTED' }); } catch {}
        try { if ('navigate' in client) client.navigate(client.url); } catch {}
      }
    } catch {}
  })());
});
`.trim();

    const unregisterSwClientJs = `
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => {
    for (const r of regs) r.unregister().catch(() => {});
  }).catch(() => {});
}
`.trim();

    app.get(['/dev-sw.js', '/sw.js'], (_req, res) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Service-Worker-Allowed', '/');
      res.send(killSwitchSwJs);
    });

    app.get('/registerSW.js', (_req, res) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.send(unregisterSwClientJs);
    });

    // In dev, bind port 3000 immediately while initializing Vite middlewares asynchronously
    // and excluding large media downloads from chokidar watching so cold starts never time out.
    const vitePromise = import('vite').then(({ createServer: createViteServer }) =>
      createViteServer({
        optimizeDeps: {
          holdUntilCrawlEnd: false,
        },
        server: {
          middlewareMode: true,
          ws: false,
          hmr: false,
          watch: {
            ignored: [
              '**/public/**',
              '**/src/assets/**',
              '**/tmp/**',
              '**/.eucharistic_hymns/**',
              '**/dist/**',
              '**/node_modules/**',
              '**/.git/**',
            ],
          },
        },
        appType: 'spa',
      })
    );

    vitePromise.catch((err) => {
      console.error('Failed to initialize Vite dev middleware:', err);
    });

    app.use((req, res, next) => {
      vitePromise
        .then((vite) => vite.middlewares(req, res, next))
        .catch((err) => next(err));
    });
  } else {
    // In production, serve static build output (Express 5 compatible fallback)
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath, {
      setHeaders: (res, filePath) => {
        const base = path.basename(filePath);
        if (base === 'index.html' || base === 'sw.js' || base === 'dev-sw.js') {
          res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
          res.setHeader('Pragma', 'no-cache');
          res.setHeader('Expires', '0');
        }
      }
    }));
    app.use((_req, res) => {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Soul Sanctum Server running at http://0.0.0.0:${PORT}`);
  });
}

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled promise rejection in Soul Sanctum server:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception in Soul Sanctum server:', err);
});

startServer().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

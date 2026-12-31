/**
 * Catholic Chronicles — Archival Broadsheet Vertical 9:16 HD Reel Engine
 *
 * Visually & editorially distinct from Soul Sanctum's dark-gold Caravaggio series:
 *   - Warm Aged Vellum Parchment (#F3EBDC) + Deep Vatican Crimson (#7A1E1E)
 *     + Archival Charcoal Ink (#181512) + Burnished Brass (#9C7A3C)
 *   - Dedicated 960x720 (4:3) museum-matted historical plate window supporting
 *     PER-SLIDE historical places, landmarks, and authentic artifacts with
 *     ZERO text overlap over artwork and smooth documentary Ken Burns motion
 *   - Archival plate caption ribbon identifying each place/object beneath the frame
 *   - Giant archival YEAR masthead + 4-chapter Chronicle Timeline Rail
 *   - Authoritative British documentary narrator (en-GB-RyanNeural) + classical underscore
 *   - Global rule enforced: ALL reel titles & slide headings rendered in UPPERCASE
 *
 * Usage:
 *   node /app/applet/.eucharistic_hymns/catholic_chronicles_template.mjs /path/to/config.json
 */
let activeReject = null;
process.on('uncaughtException', (err) => {
  if (/Stream closed before|WebSocket|turn\.end/i.test(String(err))) {
    if (activeReject) {
      const r = activeReject;
      activeReject = null;
      r(err);
    }
    return;
  }
  throw err;
});

import { MsEdgeTTS, OUTPUT_FORMAT } from '/app/applet/node_modules/msedge-tts/dist/index.js';
import { execFileSync, spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const cfgPath = process.argv[2];
if (!cfgPath) {
  console.error('Usage: node catholic_chronicles_template.mjs <config.json>');
  process.exit(1);
}

const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const WORK = `/tmp/chronicles_work/${cfg.slug}`;
fs.mkdirSync(WORK, { recursive: true });

const FONT_SERIF_BOLD = '/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf';
const FONT_SERIF_REG  = '/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf';
const FONT_SERIF_ITAL = '/usr/share/fonts/truetype/noto/NotoSerif-Italic.ttf';
const FONT_SANS_BOLD  = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf';
const FONT_SANS_REG   = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf';
const FONT_NARROW_BOLD = '/usr/share/fonts/truetype/liberation/LiberationSansNarrow-Bold.ttf';

// Layout constants (1080x1920)
const W = 1080;
const H = 1920;
const PLATE_X = 60;
const PLATE_Y = 310;
const PLATE_W = 960;
const PLATE_H = 720;

const CHAPTERS = [
  { num: '01', label: 'THE EVENT' },
  { num: '02', label: 'THE HISTORY' },
  { num: '03', label: 'TODAY' },
  { num: '04', label: 'LEGACY' },
];

function runAsync(cmd, args, timeoutMs = 240000) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let errBuf = '';
    p.stderr.on('data', (d) => { errBuf += d.toString().slice(-800); });
    const timer = setTimeout(() => { p.kill('SIGKILL'); reject(new Error(`${cmd} timeout`)); }, timeoutMs);
    p.on('close', (code) => {
      clearTimeout(timer);
      if (code === 0) resolve();
      else reject(new Error(`${cmd} exited ${code}: ${errBuf.slice(-400)}`));
    });
    p.on('error', (err) => { clearTimeout(timer); reject(err); });
  });
}

function applyPhonetics(text) {
  let out = String(text || '')
    .replace(/\bPope St\. Paul VI\b/g, 'Pope Saint Paul the Sixth')
    .replace(/\bPaul VI\b/g, 'Paul the Sixth')
    .replace(/\bPope Leo X\b/g, 'Pope Leo the Tenth')
    .replace(/\bLeo X\b/g, 'Leo the Tenth')
    .replace(/\bPope Alexander III\b/g, 'Pope Alexander the Third')
    .replace(/\bAlexander III\b/g, 'Alexander the Third')
    .replace(/\bPope Gregory IX\b/g, 'Pope Gregory the Ninth')
    .replace(/\bGregory IX\b/g, 'Gregory the Ninth')
    .replace(/\bSt\.\s+/g, 'Saint ')
    .replace(/\bCaesarea\b/g, 'Sess-uh-ree-uh')
    .replace(/\bDecet Romanum Pontificem\b/g, 'Daychet Romanum Ponteefechem')
    .replace(/\bExsurge Domine\b/g, 'Exsoorgay Dominey')
    .replace(/\bDomrémy\b/g, 'Dom-ray-mee')
    .replace(/\bOrléans\b/g, 'Or-lay-ahn')
    .replace(/\bLes Tourelles\b/g, 'Lay Too-rel')
    .replace(/\bRouen\b/g, 'Roo-ahn')
    .replace(/\bPeñafort\b/g, 'Pen-yah-fort')
    .replace(/\bSumma contra Gentiles\b/g, 'Summa Contra Jenteelays')
    .replace(/\bCosmati\b/g, 'Koz-mah-tee')
    .replace(/\bEmmitsburg\b/g, 'Emmitsburg');

  if (Array.isArray(cfg.phonetics)) {
    for (const [pattern, replacement] of cfg.phonetics) {
      out = out.replace(new RegExp(pattern, 'g'), replacement);
    }
  }
  return out;
}

async function synthChunk(text, outPath) {
  for (let attempt = 1; attempt <= 12; attempt++) {
    let tts = null;
    try {
      tts = new MsEdgeTTS();
      await tts.setMetadata(cfg.voice || 'en-GB-RyanNeural', OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(text, {
        rate: cfg.voiceRate || '-4%',
        pitch: cfg.voicePitch || '-1Hz',
      });
      const chunks = [];
      await new Promise((resolve, reject) => {
        const doneReject = (err) => { activeReject = null; clearTimeout(timer); reject(err); };
        activeReject = doneReject;
        const timer = setTimeout(() => doneReject(new Error('TTS chunk timeout')), 18000);
        audioStream.on('data', (c) => chunks.push(c));
        let done = false;
        audioStream.on('end', () => { done = true; activeReject = null; clearTimeout(timer); resolve(); });
        audioStream.on('close', () => { if (!done) doneReject(new Error('stream closed early')); });
        audioStream.on('error', (e) => doneReject(e));
      });
      const buf = Buffer.concat(chunks);
      if (buf.length < 1000) throw new Error('Short TTS buffer');
      fs.writeFileSync(outPath, buf);
      try { tts.close(); } catch {}
      return;
    } catch (err) {
      activeReject = null;
      try { tts?.close(); } catch {}
      if (attempt === 12) throw err;
      await new Promise((r) => setTimeout(r, 450 * attempt));
    }
  }
}

async function synthTTS(text, outPath) {
  const spokenText = applyPhonetics(text);
  const rawSentences = spokenText.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()).filter(Boolean) || [spokenText];
  const chunks = [];
  for (const s of rawSentences) {
    if (s.length <= 165) { chunks.push(s); continue; }
    const mid = Math.floor(s.length / 2);
    let best = -1, bestDist = 1e9;
    for (let i = 28; i < s.length - 28; i++) {
      if (s[i] === ',' || s[i] === ';') {
        const d = Math.abs(i - mid);
        if (d < bestDist) { bestDist = d; best = i; }
      }
    }
    if (best > 0) {
      chunks.push(s.slice(0, best + 1).trim());
      chunks.push(s.slice(best + 1).trim());
    } else {
      chunks.push(s);
    }
  }
  if (chunks.length <= 1) return synthChunk(chunks[0], outPath);
  const parts = [];
  for (let i = 0; i < chunks.length; i++) {
    const p = `${outPath}.part${i}.mp3`;
    if (!fs.existsSync(p) || fs.statSync(p).size < 1000) {
      await synthChunk(chunks[i], p);
    }
    parts.push(p);
  }
  const concatArg = parts.map((_, i) => `[${i}:a]`).join('') + `concat=n=${parts.length}:v=0:a=1[a]`;
  const ffArgs = ['-y'];
  for (const p of parts) ffArgs.push('-i', p);
  ffArgs.push('-filter_complex', concatArg, '-map', '[a]', '-c:a', 'libmp3lame', '-b:a', '96k', outPath);
  execFileSync('ffmpeg', ffArgs, { stdio: 'ignore', timeout: 30000 });
  for (const p of parts) try { fs.unlinkSync(p); } catch {}
}

function getDuration(filePath) {
  return parseFloat(execFileSync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath,
  ]).toString().trim());
}

function wrapText(str, maxChars) {
  const words = String(str || '').trim().split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length <= maxChars) cur = (cur + ' ' + w).trim();
    else { if (cur) lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

/**
 * Prepares any 4:3 archival plate image (1440x1080 high-res source for crisp zoompan).
 * Supports per-slide shave, crop, gravity, and warm archival lift.
 */
function prepArchivalPlate(spec, outPath) {
  const args = [spec.image, '-auto-orient'];
  if (spec.imageShave) {
    args.push('-shave', spec.imageShave, '+repage');
  }
  if (spec.imageCrop) {
    args.push('-crop', spec.imageCrop, '+repage');
  }
  args.push('-resize', '1440x1080^', '-gravity', spec.imageGravity || 'center', '-extent', '1440x1080');
  if (spec.archivalLift) {
    args.push('-modulate', '114,90,100', '-sigmoidal-contrast', '2,42%');
  }
  args.push('-quality', '95', outPath);
  execFileSync('convert', args);
}

/**
 * Builds the reusable warm aged vellum background with outer archival double rules & masthead.
 */
function buildBaseParchment(outPath) {
  execFileSync('convert', [
    '-size', `${W}x${H}`, 'radial-gradient:#F8F3E8-#EAE0CD',
    // Outer archival double frame
    '-fill', 'none',
    '-stroke', '#7A1E1E', '-strokewidth', '3',
    '-draw', `rectangle 24,24 ${W - 24},${H - 24}`,
    '-stroke', '#2B2520', '-strokewidth', '1.2',
    '-draw', `rectangle 32,32 ${W - 32},${H - 32}`,
    // Masthead top divider lines
    '-stroke', '#7A1E1E', '-strokewidth', '2.5',
    '-draw', `line 56,104 ${W - 56},104`,
    '-stroke', '#2B2520', '-strokewidth', '1',
    '-draw', `line 56,110 ${W - 56},110`,
    // Masthead bottom divider line
    '-stroke', '#2B2520', '-strokewidth', '1.2',
    '-draw', `line 56,284 ${W - 56},284`,
    // Vertical crimson separator between Year Stamp and Date/Location
    '-stroke', '#7A1E1E', '-strokewidth', '3',
    '-draw', 'line 422,126 422,266',
    // Footer divider line
    '-stroke', '#A99982', '-strokewidth', '1.2',
    '-draw', `line 56,1826 ${W - 56},1826`,
    // Top eyebrow masthead text
    '-stroke', 'none',
    '-font', FONT_NARROW_BOLD, '-pointsize', '27', '-fill', '#7A1E1E',
    '-gravity', 'NorthWest', '-annotate', '+58+62', 'CATHOLIC CHRONICLES',
    '-font', FONT_SANS_REG, '-pointsize', '21', '-fill', '#665A4C',
    '-gravity', 'NorthEast', '-annotate', '+58+66', 'SOUL SANCTUM ARCHIVES',
    // Giant archival Year Stamp
    '-font', FONT_SERIF_BOLD,
    '-pointsize', String(cfg.yearDisplay).length > 5 ? '76' : '94',
    '-fill', '#181512',
    '-gravity', 'NorthWest', '-annotate',
    String(cfg.yearDisplay).length > 5 ? '+58+144' : '+58+132',
    String(cfg.yearDisplay).toUpperCase(),
    // Right of crimson divider: Date, Location, Category
    '-font', FONT_SANS_BOLD, '-pointsize', '35', '-fill', '#7A1E1E',
    '-gravity', 'NorthWest', '-annotate', '+448+132', String(cfg.dateLabel).toUpperCase(),
    '-font', FONT_SANS_REG, '-pointsize', '24', '-fill', '#3A322A',
    '-gravity', 'NorthWest', '-annotate', '+448+182', String(cfg.location).toUpperCase(),
    '-font', FONT_NARROW_BOLD, '-pointsize', '22', '-fill', '#8E6D32',
    '-gravity', 'NorthWest', '-annotate', '+448+222', String(cfg.category).toUpperCase(),
    // Footer colophon
    '-font', FONT_NARROW_BOLD, '-pointsize', '23', '-fill', '#5D5245',
    '-gravity', 'North', '-annotate', '+0+1844', 'SOUL SANCTUM  ·  CATHOLIC CHRONICLES  ·  WEEK I',
    outPath,
  ]);
}

/**
 * Generates a 1080x1920 RGBA PNG overlay for a single slide with:
 *   - Archival plate caption bar directly beneath the matted artwork window
 *   - 4-step Chronicle Timeline Rail highlighting the active chapter
 *   - Bold UPPERCASE headline + crisp editorial body / legacy callout
 *   - Crisp museum matte border around a TRANSPARENT 960x720 cutout at (60, 310)
 */
function buildSlideOverlay(baseParchmentPath, slide, slideIdx, outPngPath) {
  const headingUpper = String(slide.heading || '').toUpperCase();
  const headingLines = wrapText(headingUpper, slide.headingWrap || 27);
  const headingPt = headingLines.length >= 3 ? 37 : 41;
  const headingLineH = headingLines.length >= 3 ? 47 : 52;

  const isLegacySlide = slideIdx === 3;
  const bodyLines = wrapText(slide.body || '', isLegacySlide ? 36 : 38);
  const bodyPt = bodyLines.length >= 7 ? 32 : bodyLines.length >= 6 ? 34 : 36;
  const bodyLineH = bodyLines.length >= 7 ? 44 : bodyLines.length >= 6 ? 46 : 49;

  const args = [baseParchmentPath];

  // 1) Archival Plate Caption Strip directly below museum matte frame (y: 1046..1074)
  if (slide.plateCaption) {
    args.push(
      '-stroke', 'none',
      '-font', FONT_NARROW_BOLD, '-pointsize', '20', '-fill', '#6F5A3E',
      '-gravity', 'NorthWest',
      '-annotate', `+60+1046`,
      String(slide.plateCaption).toUpperCase()
    );
  }

  // 2) 4-Step Chronicle Timeline Rail (y: 1084..1132)
  const railY = 1084;
  const stepWidth = 240; // 4 * 240 = 960
  args.push(
    '-stroke', '#C7B89E', '-strokewidth', '2',
    '-draw', `line ${PLATE_X},${railY + 38} ${PLATE_X + PLATE_W},${railY + 38}`
  );

  for (let i = 0; i < CHAPTERS.length; i++) {
    const ch = CHAPTERS[i];
    const cx = PLATE_X + i * stepWidth;
    const isActive = i === slideIdx;
    const isPast = i < slideIdx;
    const textColor = isActive ? '#7A1E1E' : isPast ? '#3B332B' : '#8A7E6E';

    if (isActive) {
      args.push(
        '-stroke', '#7A1E1E', '-strokewidth', '5',
        '-draw', `line ${cx},${railY + 38} ${cx + stepWidth - 10},${railY + 38}`
      );
    } else if (isPast) {
      args.push(
        '-stroke', '#9C7A3C', '-strokewidth', '3',
        '-draw', `line ${cx},${railY + 38} ${cx + stepWidth - 10},${railY + 38}`
      );
    }

    args.push(
      '-stroke', 'none',
      '-font', isActive ? FONT_SANS_BOLD : FONT_NARROW_BOLD,
      '-pointsize', isActive ? '21' : '20',
      '-fill', textColor,
      '-gravity', 'NorthWest',
      '-annotate', `+${cx + 4}+${railY + 6}`,
      `${ch.num}  ${ch.label}`
    );
  }

  // 3) Lower Editorial Reading Panel (y: 1152 .. 1805)
  const headTopY = 1154;
  const headBlockH = headingLines.length * headingLineH;

  // Crimson vertical editorial accent bar beside headline
  args.push(
    '-stroke', 'none', '-fill', '#7A1E1E',
    '-draw', `rectangle 60,${headTopY + 4} 68,${headTopY + headBlockH - 4}`
  );

  // Uppercase Serif Headline
  for (let i = 0; i < headingLines.length; i++) {
    args.push(
      '-font', FONT_SERIF_BOLD, '-pointsize', String(headingPt), '-fill', '#181512',
      '-gravity', 'NorthWest',
      '-annotate', `+88+${headTopY + i * headingLineH}`,
      headingLines[i]
    );
  }

  // Subtle brass accent rule below headline
  const ruleY = headTopY + headBlockH + 20;
  args.push(
    '-stroke', '#9C7A3C', '-strokewidth', '2',
    '-draw', `line 60,${ruleY} 220,${ruleY}`
  );

  // Editorial Body or Legacy Callout Box
  const bodyTopY = ruleY + 30;
  if (isLegacySlide) {
    const boxH = Math.min(410, bodyLines.length * bodyLineH + 68);
    args.push(
      '-fill', '#EAE0CB', '-stroke', '#C2B194', '-strokewidth', '1.5',
      '-draw', `roundrectangle 60,${bodyTopY - 10} ${W - 60},${bodyTopY - 10 + boxH} 6,6`,
      '-stroke', 'none', '-fill', '#7A1E1E',
      '-draw', `rectangle 60,${bodyTopY - 10} 69,${bodyTopY - 10 + boxH}`
    );
    for (let i = 0; i < bodyLines.length; i++) {
      args.push(
        '-font', FONT_SERIF_ITAL, '-pointsize', String(bodyPt), '-fill', '#221D18',
        '-gravity', 'NorthWest',
        '-annotate', `+94+${bodyTopY + 20 + i * bodyLineH}`,
        bodyLines[i]
      );
    }
    const creditY = bodyTopY - 10 + boxH + 30;
    if (creditY < 1785) {
      args.push(
        '-font', FONT_NARROW_BOLD, '-pointsize', '22', '-fill', '#7A1E1E',
        '-gravity', 'NorthWest',
        '-annotate', `+60+${creditY}`,
        `KEY FIGURES:  ${String(cfg.figuresLine || '').toUpperCase()}`
      );
    }
  } else {
    for (let i = 0; i < bodyLines.length; i++) {
      args.push(
        '-stroke', 'none',
        '-font', FONT_SERIF_REG, '-pointsize', String(bodyPt), '-fill', '#231E19',
        '-gravity', 'NorthWest',
        '-annotate', `+60+${bodyTopY + i * bodyLineH}`,
        bodyLines[i]
      );
    }

    // Subtle archival metadata ribbon at bottom of reading area (y: 1762)
    if (slide.footnote) {
      args.push(
        '-stroke', 'none',
        '-font', FONT_NARROW_BOLD, '-pointsize', '22', '-fill', '#6F6253',
        '-gravity', 'NorthWest',
        '-annotate', '+60+1762',
        String(slide.footnote).toUpperCase()
      );
    }
  }

  // 4) Museum Matte Frame Border around the 960x720 plate cutout
  args.push(
    '-fill', '#FAF5EA', '-stroke', '#2B2520', '-strokewidth', '2.5',
    '-draw', `rectangle ${PLATE_X - 10},${PLATE_Y - 10} ${PLATE_X + PLATE_W + 10},${PLATE_Y + PLATE_H + 10}`,
    '-fill', 'none', '-stroke', '#9C7A3C', '-strokewidth', '1.8',
    '-draw', `rectangle ${PLATE_X - 2},${PLATE_Y - 2} ${PLATE_X + PLATE_W + 2},${PLATE_Y + PLATE_H + 2}`
  );

  // 5) Punch out a crisp transparent rectangle inside (PLATE_X, PLATE_Y, PLATE_W, PLATE_H)
  const opaqueTmp = `${outPngPath}.opaque.png`;
  args.push(opaqueTmp);
  execFileSync('convert', args);

  execFileSync('convert', [
    opaqueTmp,
    '(',
      '-size', `${W}x${H}`, 'xc:white',
      '-fill', 'black',
      '-draw', `rectangle ${PLATE_X},${PLATE_Y} ${PLATE_X + PLATE_W - 1},${PLATE_Y + PLATE_H - 1}`,
    ')',
    '-alpha', 'off', '-compose', 'CopyOpacity', '-composite',
    `PNG32:${outPngPath}`,
  ]);
  try { fs.unlinkSync(opaqueTmp); } catch {}
}

/**
 * Generates the dedicated 1080x1920 Archival Cover Poster JPG (UPPERCASE title!)
 */
function buildCoverPoster(baseParchmentPath, platePath, outJpgPath) {
  const titleUpper = String(cfg.title).toUpperCase();
  const titleLines = wrapText(titleUpper, 23);
  const titlePt = titleLines.length >= 4 ? 44 : titleLines.length === 3 ? 50 : 56;
  const titleLineH = titleLines.length >= 4 ? 56 : titleLines.length === 3 ? 64 : 70;

  const deckLines = wrapText(cfg.posterSummary || cfg.slides[0].body, 44);
  const deckPt = 32;
  const deckLineH = 44;

  const fittedPlate = `${WORK}/poster_plate.png`;
  execFileSync('convert', [platePath, '-resize', `${PLATE_W}x${PLATE_H}!`, fittedPlate]);

  const args = [
    baseParchmentPath,
    // Museum matte frame backing
    '-fill', '#FAF5EA', '-stroke', '#2B2520', '-strokewidth', '2.5',
    '-draw', `rectangle ${PLATE_X - 10},${PLATE_Y - 10} ${PLATE_X + PLATE_W + 10},${PLATE_Y + PLATE_H + 10}`,
    // Composite archival illustration
    fittedPlate, '-geometry', `+${PLATE_X}+${PLATE_Y}`, '-composite',
    // Inner brass hairline
    '-fill', 'none', '-stroke', '#9C7A3C', '-strokewidth', '1.8',
    '-draw', `rectangle ${PLATE_X},${PLATE_Y} ${PLATE_X + PLATE_W},${PLATE_Y + PLATE_H}`,
    // Series Tag strip below plate (generous width 395px so zero clipping!)
    '-stroke', 'none', '-fill', '#7A1E1E',
    '-draw', `rectangle ${PLATE_X},1066 456,1110`,
    '-font', FONT_NARROW_BOLD, '-pointsize', '22', '-fill', '#F8F3E8',
    '-gravity', 'NorthWest', '-annotate', '+80+1076', `EPISODE ${String(cfg.episodeNum || '01').padStart(2, '0')}  ·  CATHOLIC HISTORY`,
  ];

  // Giant UPPERCASE Title
  const titleTopY = 1144;
  const titleBlockH = titleLines.length * titleLineH;
  args.push(
    '-stroke', 'none', '-fill', '#7A1E1E',
    '-draw', `rectangle 60,${titleTopY + 6} 69,${titleTopY + titleBlockH - 6}`
  );
  for (let i = 0; i < titleLines.length; i++) {
    args.push(
      '-font', FONT_SERIF_BOLD, '-pointsize', String(titlePt), '-fill', '#181512',
      '-gravity', 'NorthWest',
      '-annotate', `+90+${titleTopY + i * titleLineH}`,
      titleLines[i]
    );
  }

  // Divider rule
  const deckRuleY = titleTopY + titleBlockH + 22;
  args.push(
    '-stroke', '#9C7A3C', '-strokewidth', '2',
    '-draw', `line 60,${deckRuleY} 240,${deckRuleY}`
  );

  // Summary Deck (never truncate!)
  const deckTopY = deckRuleY + 26;
  for (let i = 0; i < Math.min(6, deckLines.length); i++) {
    args.push(
      '-stroke', 'none',
      '-font', FONT_SERIF_REG, '-pointsize', String(deckPt), '-fill', '#2B2520',
      '-gravity', 'NorthWest',
      '-annotate', `+60+${deckTopY + i * deckLineH}`,
      deckLines[i]
    );
  }

  // Key Figures strip
  args.push(
    '-stroke', 'none',
    '-font', FONT_NARROW_BOLD, '-pointsize', '22', '-fill', '#7A1E1E',
    '-gravity', 'NorthWest',
    '-annotate', '+60+1760',
    `${String(cfg.figuresLine || '').toUpperCase()}  ·  ${String(cfg.location || '').toUpperCase()}`
  );

  args.push('-quality', '93', outJpgPath);
  execFileSync('convert', args);
  try { fs.unlinkSync(fittedPlate); } catch {}
}

/**
 * Renders a single animated slide MP4 (1080x1920, 20fps):
 *   - Animated 960x720 archival plate with smooth documentary Ken Burns camera motion
 *   - Overlaid cleanly with the 1080x1920 transparent-window archival broadsheet frame
 */
async function renderSlideVideo(platePath, overlayPngPath, durationSec, slideIdx, outMp4Path) {
  const fps = 20;
  const frames = Math.max(20, Math.round(durationSec * fps));
  const dMax = Math.max(1, frames - 1);

  let zpExpr;
  if (slideIdx === 0) {
    // Establishing gentle zoom-in (1.00 -> 1.09) centered
    zpExpr = `z='1.0+0.09*on/${dMax}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'`;
  } else if (slideIdx === 1) {
    // Smooth horizontal pan left-to-right at 1.13x
    zpExpr = `z='1.13':x='(iw-iw/zoom)*(0.12+0.76*on/${dMax})':y='(ih-ih/zoom)*0.45'`;
  } else if (slideIdx === 2) {
    // Smooth documentary reveal right-to-center (1.14 -> 1.07)
    zpExpr = `z='1.14-0.07*on/${dMax}':x='(iw-iw/zoom)*(0.80-0.34*on/${dMax})':y='(ih-ih/zoom)*0.44'`;
  } else {
    // Serene reverse pull-back (1.09 -> 1.00) revealing the full historical plate
    zpExpr = `z='1.09-0.09*on/${dMax}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'`;
  }

  const filterComplex = [
    `color=c=0xF3EBDC:s=${W}x${H}:r=${fps}:d=${durationSec.toFixed(3)}[bg]`,
    `[0:v]zoompan=${zpExpr}:d=${frames}:s=${PLATE_W}x${PLATE_H}:fps=${fps},format=yuv420p[plate]`,
    `[bg][plate]overlay=${PLATE_X}:${PLATE_Y}:shortest=1[stage]`,
    `[stage][1:v]overlay=0:0:shortest=1,format=yuv420p[vout]`,
  ].join(';');

  await runAsync('ffmpeg', [
    '-y',
    '-i', platePath,
    '-loop', '1', '-t', durationSec.toFixed(3), '-i', overlayPngPath,
    '-filter_complex', filterComplex,
    '-map', '[vout]',
    '-t', durationSec.toFixed(3),
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '22', '-r', String(fps),
    '-pix_fmt', 'yuv420p',
    outMp4Path,
  ], 180000);
}

async function main() {
  const posterOnly = process.argv.includes('--poster-only');
  console.log(`\n=== Building Catholic Chronicles Reel: ${cfg.slug}${posterOnly ? ' (poster-only)' : ''} ===`);
  const slides = cfg.slides;
  if (!Array.isArray(slides) || slides.length !== 4) {
    throw new Error('Catholic Chronicles template expects exactly 4 slides.');
  }

  // 1) Prepare base parchment & cover plate + per-slide historical place/object plates
  const baseParchmentPath = `${WORK}/base_parchment.png`;
  buildBaseParchment(baseParchmentPath);

  const coverPlatePath = `${WORK}/cover_plate_1440x1080.jpg`;
  prepArchivalPlate({
    image: cfg.image,
    imageShave: cfg.imageShave,
    imageCrop: cfg.imageCrop,
    imageGravity: cfg.imageGravity,
    archivalLift: cfg.archivalLift,
  }, coverPlatePath);

  // 2) Build cover poster immediately
  if (cfg.posterOut) {
    fs.mkdirSync(path.dirname(cfg.posterOut), { recursive: true });
    buildCoverPoster(baseParchmentPath, coverPlatePath, cfg.posterOut);
    console.log(`  Poster generated -> ${cfg.posterOut}`);
  }
  if (posterOnly) return;

  const slidePlatePaths = [];
  for (let i = 0; i < slides.length; i++) {
    const sl = slides[i];
    if (sl.image) {
      const p = `${WORK}/slide_plate_${i}_1440x1080.jpg`;
      prepArchivalPlate({
        image: sl.image,
        imageShave: sl.imageShave,
        imageCrop: sl.imageCrop,
        imageGravity: sl.imageGravity,
        archivalLift: sl.archivalLift,
      }, p);
      slidePlatePaths.push(p);
    } else {
      slidePlatePaths.push(coverPlatePath);
    }
  }

  // 3) Synthesize narration for all 4 slides & build overlays
  const audioFiles = [];
  const audioDurs = [];
  const overlayFiles = [];

  for (let i = 0; i < slides.length; i++) {
    const aPath = `${WORK}/narration_${i}.mp3`;
    await synthTTS(slides[i].narration, aPath);
    const dur = getDuration(aPath);
    audioFiles.push(aPath);
    audioDurs.push(dur);

    const ovPath = `${WORK}/overlay_${i}.png`;
    buildSlideOverlay(baseParchmentPath, slides[i], i, ovPath);
    overlayFiles.push(ovPath);
    console.log(`  Slide ${i + 1} TTS: ${dur.toFixed(2)}s`);
  }

  // 4) Compute timeline with crisp breathing gaps + 0.45s visual crossfades
  const LEAD_IN = 1.6;
  const GAP_BETWEEN = 0.75;
  const TAIL_OUT = 2.6;
  const XFADE = 0.45;

  const slideDurs = [];
  const narStartTimes = [];
  let cursor = 0;

  for (let i = 0; i < slides.length; i++) {
    const prePad = i === 0 ? LEAD_IN : 0.45;
    const postPad = i === slides.length - 1 ? TAIL_OUT : GAP_BETWEEN;
    const narStart = cursor + prePad;
    narStartTimes.push(narStart);
    const segDur = prePad + audioDurs[i] + postPad + (i < slides.length - 1 ? XFADE : 0);
    slideDurs.push(segDur);
    cursor += segDur - (i < slides.length - 1 ? XFADE : 0);
  }
  const totalDur = cursor;
  console.log(`  Total planned duration: ${totalDur.toFixed(2)}s`);

  // 5) Render all 4 slide videos (2 in parallel)
  const slideVideos = [];
  for (let i = 0; i < slides.length; i += 2) {
    const batch = [];
    for (let j = i; j < Math.min(i + 2, slides.length); j++) {
      const sv = `${WORK}/slide_${j}.mp4`;
      slideVideos.push(sv);
      batch.push(renderSlideVideo(slidePlatePaths[j], overlayFiles[j], slideDurs[j], j, sv));
    }
    await Promise.all(batch);
  }

  // 6) Concatenate slides with smooth crossfade
  const joinedVideo = `${WORK}/video_joined.mp4`;
  const offset01 = slideDurs[0] - XFADE;
  const offset12 = offset01 + slideDurs[1] - XFADE;
  const offset23 = offset12 + slideDurs[2] - XFADE;

  const xfFilter = [
    `[0:v][1:v]xfade=transition=fade:duration=${XFADE}:offset=${offset01.toFixed(3)}[v01]`,
    `[v01][2:v]xfade=transition=fade:duration=${XFADE}:offset=${offset12.toFixed(3)}[v02]`,
    `[v02][3:v]xfade=transition=fade:duration=${XFADE}:offset=${offset23.toFixed(3)},fade=t=in:st=0:d=0.6,fade=t=out:st=${(totalDur - 0.85).toFixed(3)}:d=0.85,format=yuv420p[vout]`,
  ].join(';');

  await runAsync('ffmpeg', [
    '-y',
    '-i', slideVideos[0],
    '-i', slideVideos[1],
    '-i', slideVideos[2],
    '-i', slideVideos[3],
    '-filter_complex', xfFilter,
    '-map', '[vout]',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '22', '-pix_fmt', 'yuv420p',
    joinedVideo,
  ], 180000);

  // 7) Mix narration (-15 LUFS) + looped classical underscore (-30.5 LUFS)
  const narMixed = `${WORK}/narration_full.wav`;
  const narArgs = ['-y'];
  const narFilters = [];
  const amixInputs = [];
  for (let i = 0; i < audioFiles.length; i++) {
    narArgs.push('-i', audioFiles[i]);
    const delayMs = Math.round(narStartTimes[i] * 1000);
    narFilters.push(`[${i}:a]aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=stereo,adelay=${delayMs}|${delayMs}[n${i}]`);
    amixInputs.push(`[n${i}]`);
  }
  narFilters.push(`${amixInputs.join('')}amix=inputs=${audioFiles.length}:duration=longest:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=9,apad=whole_dur=${totalDur.toFixed(3)}[nout]`);
  narArgs.push('-filter_complex', narFilters.join(';'), '-map', '[nout]', '-t', totalDur.toFixed(3), '-c:a', 'pcm_s16le', narMixed);
  execFileSync('ffmpeg', narArgs, { stdio: 'ignore', timeout: 60000 });

  fs.mkdirSync(path.dirname(cfg.outMp4), { recursive: true });
  const musicStart = cfg.musicStart || 0;
  const finalFilter = [
    `[1:a]aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=stereo[voice]`,
    `[2:a]atrim=start=${musicStart}:duration=${totalDur.toFixed(3)},asetpts=PTS-STARTPTS,aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=stereo,loudnorm=I=-30.5:TP=-2:LRA=11,afade=t=in:st=0:d=1.6,afade=t=out:st=${(totalDur - 2.4).toFixed(3)}:d=2.4:curve=hsin[bgm]`,
    `[voice][bgm]amix=inputs=2:duration=first:normalize=0[aout]`,
  ].join(';');

  await runAsync('ffmpeg', [
    '-y',
    '-i', joinedVideo,
    '-i', narMixed,
    '-stream_loop', '-1', '-i', cfg.music,
    '-filter_complex', finalFilter,
    '-map', '0:v', '-map', '[aout]',
    '-c:v', 'copy',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '44100',
    '-movflags', '+faststart',
    '-shortest',
    cfg.outMp4,
  ], 120000);

  const finalDur = getDuration(cfg.outMp4);
  const finalSize = fs.statSync(cfg.outMp4).size;
  console.log(`  DONE: ${cfg.outMp4} (${finalDur.toFixed(2)}s, ${(finalSize / 1024 / 1024).toFixed(2)} MB)`);
}

main().catch((err) => {
  console.error('ERROR:', err);
  process.exit(1);
});

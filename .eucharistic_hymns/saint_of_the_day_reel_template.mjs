/**
 * Reusable ~2-Minute Vertical 9:16 HD "Saint of the Day" Reel Template Engine (Jan 1 – Dec 31)
 *
 * Usage:
 *   node /app/applet/.eucharistic_hymns/saint_of_the_day_reel_template.mjs /path/to/saint_config.json
 *
 * Exact 6-Beat Template Structure (~120 seconds):
 *   01 • LIFE STORY            — Origins, upbringing, and early grace
 *   02 • TURNING POINT         — Decisive call, trial, conversion, or fiat
 *   03 • SPIRITUAL HIGHLIGHTS  — Miracles, pastoral heroism, theological/historical witness
 *   04 • SACRED DEVOTION       — Special spiritual devotion practiced or inspired by the saint
 *   05 • WORDS OF THE SAINT    — Prominent quotation from the saint (text + reflection)
 *   06 • CLOSING PRAYER        — Framed museum portrait + "St./[Title] [Name], patron of [Patronage], pray for us."
 *
 * Audio & Video Pipeline:
 *   - 1080x1920 Vertical 9:16 HD (20 fps, libx264 CRF 24, gentle alternating Ken Burns zoom + crossfades)
 *   - Soft 4-sided Gaussian edge-feathered museum paintings on #080706 obsidian canvas
 *   - Broadcast narration (-15 LUFS, en-US-AndrewNeural) + classical sacred music (-31 LUFS, amix normalize=0)
 *   - Closing musical swell after "pray for us. Amen." followed by half-sine fade out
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

const cfgPath = process.argv[2];
if (!cfgPath) {
  console.error('Usage: node saint_of_the_day_reel_template.mjs <config.json>');
  process.exit(1);
}
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const WORK = `/tmp/sotd_work/${cfg.slug}`;
fs.mkdirSync(WORK, { recursive: true });

const FONT_BOLD = '/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf';
const FONT_REG  = '/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf';
const FONT_ITAL = '/usr/share/fonts/truetype/noto/NotoSerif-Italic.ttf';

function runAsync(cmd, args, timeoutMs = 240000) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: 'ignore' });
    const timer = setTimeout(() => { p.kill('SIGKILL'); reject(new Error(`${cmd} timeout`)); }, timeoutMs);
    p.on('close', (code) => { clearTimeout(timer); code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}`)); });
    p.on('error', (err) => { clearTimeout(timer); reject(err); });
  });
}

function applyPhonetics(text) {
  let out = text
    .replace(/\bBlessed(?=\s+(?:Sacrament|Virgin|Mother|Trinity|Host|Altar|Eucharist|Carlo|Fulton|Mary|Body|Blood|Raymond|Anne|Alexandrina|Maria|Fra|Trinity|Fruit|Art))/gi, 'blessid')
    .replace(/\bMagnificat\b/g, 'Mahg-nee-fee-kaht')
    .replace(/\bJacopa\b/g, 'Yahcopa')
    .replace(/\bPortiuncula\b/g, 'Por-tsee-oon-koola')
    .replace(/\bAndré\b/g, 'Ahn-dray')
    .replace(/\bPeñafort\b/g, 'Pen-yah-fort')
    .replace(/\bBourgeoys\b/g, 'Boorzh-wah')
    .replace(/\bPoitiers\b/g, 'Pwah-tyay')
    .replace(/\bKraków\b/g, 'Krahkov')
    .replace(/\bPłock\b/g, 'Pwotsk')
    .replace(/\bFaustina\b/g, 'Fow-steena')
    .replace(/\bKowalska\b/g, 'Ko-vahl-ska');

  if (Array.isArray(cfg.phonetics)) {
    for (const [pattern, replacement] of cfg.phonetics) {
      out = out.replace(new RegExp(pattern, 'g'), replacement);
    }
  }
  return out;
}

async function synthChunk(text, outPath) {
  for (let attempt = 1; attempt <= 10; attempt++) {
    let tts = null;
    try {
      tts = new MsEdgeTTS();
      await tts.setMetadata(cfg.voice || 'en-US-AndrewNeural', OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(text, { rate: cfg.voiceRate || '-10%', pitch: cfg.voicePitch || '-2Hz' });
      const chunks = [];
      await new Promise((resolve, reject) => {
        const doneReject = (err) => { activeReject = null; clearTimeout(timer); reject(err); };
        activeReject = doneReject;
        const timer = setTimeout(() => doneReject(new Error('TTS chunk timeout')), 15000);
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
      if (attempt === 10) throw err;
      await new Promise((r) => setTimeout(r, 500 * attempt));
    }
  }
}

async function synthTTS(text, outPath) {
  const spokenText = applyPhonetics(text);
  const rawSentences = spokenText.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()).filter(Boolean) || [spokenText];
  const chunks = [];
  for (const s of rawSentences) {
    if (s.length <= 155) { chunks.push(s); continue; }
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
  const words = str.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length <= maxChars) cur = (cur + ' ' + w).trim();
    else { if (cur) lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines.join('\n');
}

function prepFullBleedBg(slide, outPath, geom = '960x1706') {
  const [w, h] = geom.split('x').map(Number);
  const prepped = `${outPath}.raw.png`;
  const args = [slide.img, '-auto-orient'];
  if (slide.shave) args.push('-shave', slide.shave, '+repage');
  if (slide.fitMode === 'contain_centered') {
    args.push('-resize', `${w}x${h}`, '-background', '#080706', '-gravity', slide.gravity || 'center', '-extent', geom, prepped);
  } else {
    args.push('-resize', `${geom}^`, '-gravity', 'center', '-extent', geom, prepped);
  }
  execFileSync('convert', args);

  const dims = slide.fitMode === 'contain_centered'
    ? execFileSync('identify', ['-format', '%w %h', slide.img]).toString().trim().split(/\s+/).map(Number)
    : [w, h];
  const scaledH = slide.fitMode === 'contain_centered' ? Math.min(h, Math.round((dims[1] * w) / Math.max(1, dims[0]))) : h;
  const topPad = slide.fitMode === 'contain_centered' ? Math.max(0, Math.round((h - scaledH) / 2)) : 0;

  const insetX = Math.round(w * (slide.fitMode === 'contain_centered' ? 0.045 : 0.072));
  const insetYTop = slide.fitMode === 'contain_centered' ? topPad + Math.round(scaledH * 0.055) : Math.round(h * 0.080);
  const insetYBot = slide.fitMode === 'contain_centered' ? h - topPad - Math.round(scaledH * 0.055) : h - Math.round(h * 0.080);
  const rad = Math.round(w * 0.09);
  const blurSigma = Math.round(w * 0.055);

  execFileSync('convert', [
    '-size', geom, 'xc:#080706',
    '(',
      prepped,
      '(',
        '-size', geom, 'xc:black',
        '-fill', 'white',
        '-draw', `roundrectangle ${insetX},${insetYTop} ${w - insetX},${insetYBot} ${rad},${rad}`,
        '-blur', `0x${blurSigma}`,
      ')',
      '-alpha', 'off', '-compose', 'CopyOpacity', '-composite',
    ')',
    '-compose', 'Over', '-composite',
    '-quality', '94', outPath,
  ]);
  try { fs.unlinkSync(prepped); } catch {}
}

/**
 * Prepares the museum Saint portrait with soft Gaussian edge feathering on obsidian radial-gold glow
 * so gentle Ken Burns zoom looks reverent and seamless on Slide 6.
 */
function buildSaintPortraitCanvas(outPath, width = 1080, height = 1920) {
  const croppedSaint = `${WORK}/saint_cropped_${width}.png`;
  const cropArgs = [cfg.saintImage, '-auto-orient'];
  if (cfg.saintCropGeom) {
    cropArgs.push('-crop', cfg.saintCropGeom, '+repage');
  }
  const boxW = Math.round(width * 0.76);
  const isContain = cfg.saintPortraitFit !== 'cover';
  const boxH = Math.round(height * (isContain ? 0.44 : 0.39));
  if (isContain) {
    cropArgs.push('-resize', `${boxW}x${boxH}`, croppedSaint);
  } else {
    cropArgs.push('-resize', `${boxW}x${boxH}^`, '-gravity', 'north', '-extent', `${boxW}x${boxH}`, croppedSaint);
  }
  execFileSync('convert', cropArgs);

  const dims = execFileSync('identify', ['-format', '%w %h', croppedSaint]).toString().trim().split(/\s+/).map(Number);
  const targetW = dims[0];
  const targetH = dims[1];

  const featheredSaint = `${WORK}/saint_feathered_${width}.png`;
  const insX = Math.round(targetW * 0.085);
  const insY = Math.round(targetH * 0.075);
  const rad = Math.round(Math.min(targetW, targetH) * 0.12);
  const blurS = Math.round(Math.min(targetW, targetH) * 0.055);
  execFileSync('convert', [
    croppedSaint,
    '(',
      '-size', `${targetW}x${targetH}`, 'xc:black',
      '-fill', 'white',
      '-draw', `roundrectangle ${insX},${insY} ${targetW - insX},${targetH - insY} ${rad},${rad}`,
      '-blur', `0x${blurS}`,
    ')',
    '-alpha', 'off', '-compose', 'CopyOpacity', '-composite',
    featheredSaint,
  ]);

  const portraitOffsetY = Math.round(height * (isContain ? 0.13 : 0.15));
  execFileSync('convert', [
    '-size', `${width}x${height}`,
    'radial-gradient:#251c12-#080706',
    '(', featheredSaint, ')', '-gravity', 'north', '-geometry', `+0+${portraitOffsetY}`, '-composite',
    '-quality', '95', outPath,
  ]);
}

function renderTitleOverlay(outPath, m) {
  const nameWrapped = wrapText(cfg.saintName.toUpperCase(), cfg.firstFrameNameWrap || 18);
  const namePts = String(cfg.firstFrameNameSize || '60');
  const subLabel = (m.sub || cfg.saintTitleLine || '').toUpperCase();
  const capWrapped = m.caption ? wrapText(m.caption, 42) : '';

  const args = [
    '-size', '1080x1920', 'xc:none',
    '(', '-size', '1080x380', 'gradient:rgba(8,7,6,0.90)-rgba(8,7,6,0)', ')', '-gravity', 'north', '-composite',
    '(', '-size', '1080x500', 'gradient:rgba(8,7,6,0)-rgba(8,7,6,0.92)', ')', '-gravity', 'south', '-composite',
    // Soft translucent central atmospheric veil so centered Saint Name stands out crisply over bright artwork
    '(', '-size', '1080x440', 'gradient:rgba(8,7,6,0)-rgba(8,7,6,0.62)', '-size', '1080x260', 'xc:rgba(8,7,6,0.62)', '-size', '1080x440', 'gradient:rgba(8,7,6,0.62)-rgba(8,7,6,0)', '-append', '-resize', '1080x560!', ')', '-gravity', 'center', '-geometry', '+0+0', '-composite',
    '-fill', 'none', '-stroke', 'rgba(212,178,112,0.55)', '-strokewidth', '2', '-draw', 'rectangle 38,38 1042,1882',
    '-stroke', 'rgba(212,178,112,0.24)', '-strokewidth', '1', '-draw', 'rectangle 50,50 1030,1870',
    '-stroke', 'none', '-gravity', 'north',
    // Exact user phrase "Saint of the Day" at the top of the first frame
    '-font', FONT_BOLD, '-pointsize', '40', '-kerning', '5', '-fill', 'rgba(0,0,0,0.75)', '-annotate', '+0+93', 'SAINT OF THE DAY',
    '-fill', '#e6c67e', '-annotate', '+0+90', 'SAINT OF THE DAY',
    '-font', FONT_REG, '-pointsize', '23', '-kerning', '5', '-fill', '#f6efe0', '-annotate', '+0+152', cfg.feastDate.toUpperCase(),
    '-fill', 'rgba(212,178,112,0.58)', '-draw', 'rectangle 360,196 720,198',
    // Saint Name centered cleanly in the middle of the first frame with subtle dark shadow + ivory luminance
    '-gravity', 'center',
    '-font', FONT_BOLD, '-pointsize', namePts, '-kerning', '1.8', '-interline-spacing', '10',
    '-fill', 'rgba(0,0,0,0.88)', '-annotate', '+0-14', nameWrapped,
    '-fill', '#ffffff', '-annotate', '+0-18', nameWrapped,
  ];
  if (subLabel) {
    const nameLines = nameWrapped.split('\n').length;
    const subOffset = nameLines >= 3 ? 156 : nameLines === 2 ? 120 : 84;
    args.push(
      '-font', FONT_REG, '-pointsize', '23', '-kerning', '4.2',
      '-fill', 'rgba(0,0,0,0.82)', '-annotate', `+0+${subOffset + 2}`, subLabel,
      '-fill', '#e8ca88', '-annotate', `+0+${subOffset}`, subLabel,
    );
  }
  args.push('-gravity', 'south');
  if (capWrapped) {
    args.push('-font', FONT_ITAL, '-pointsize', '32', '-kerning', '0.4', '-fill', '#f6f0e2', '-annotate', '+0+152', capWrapped);
  }
  args.push(
    '-fill', 'rgba(212,178,112,0.45)', '-draw', 'rectangle 410,1804 670,1806',
    '-font', FONT_REG, '-pointsize', '20', '-kerning', '4.5', '-fill', 'rgba(216,185,122,0.88)', '-annotate', '+0+72', `SOUL SANCTUM  •  ${cfg.feastDate.toUpperCase()}`,
    outPath,
  );
  execFileSync('convert', args);
}

const t0 = Date.now();
const meta = [];

// 1. Synthesize narration for all 6 template chapters
for (const s of cfg.slides) {
  const rawMp3 = `${WORK}/tts_${s.id}.mp3`;
  if (!fs.existsSync(rawMp3) || fs.statSync(rawMp3).size < 1500) {
    await synthTTS(s.narration, rawMp3);
  }
  const speechDur = getDuration(rawMp3);
  const totalDur = Number((s.padBefore + speechDur + s.padAfter).toFixed(2));
  const totalFrames = Math.ceil(totalDur * 20);
  const padWav = `${WORK}/aud_${s.id}.wav`;
  execFileSync('ffmpeg', [
    '-y', '-i', rawMp3,
    '-af', `adelay=${Math.round(s.padBefore * 1000)}|${Math.round(s.padBefore * 1000)},apad`,
    '-t', String(totalDur), '-ar', '44100', '-ac', '2', padWav,
  ], { stdio: 'ignore', timeout: 45000 });
  meta.push({ ...s, padWav, dur: totalDur, totalFrames });
}
console.log(`[${cfg.slug}] TTS ready (${meta.length} chapters) in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

// 2. Build Series Poster Cover (1080x1920) matching First Frame aesthetic (SAINT OF THE DAY at top, Saint Name in middle)
const posterOut = `/app/applet/public/downloads/${cfg.posterName}`;
const firstSlide = cfg.slides[0];
if (firstSlide.type === 'saint_title_story') {
  const posterBg = `${WORK}/poster_bg_hd.jpg`;
  const posterOv = `${WORK}/poster_ov.png`;
  prepFullBleedBg(firstSlide, posterBg, '1080x1920');
  renderTitleOverlay(posterOv, firstSlide);
  execFileSync('convert', [posterBg, posterOv, '-compose', 'Over', '-composite', '-quality', '93', posterOut]);
} else {
  const saintCanvasHD = `${WORK}/saint_canvas_hd.jpg`;
  buildSaintPortraitCanvas(saintCanvasHD, 1080, 1920);
  const wrappedName = wrapText(cfg.saintName.toUpperCase(), cfg.saintNameWrap || 21);
  const patronPrefix = (cfg.patronRole || 'Patron of').toUpperCase();
  const wrappedPatronage = wrapText(`${patronPrefix} ${cfg.patronageLine.toUpperCase()}`, 38);
  const wrappedQuotePoster = wrapText(`“${cfg.shortQuote}”`, 32);

  execFileSync('convert', [
    saintCanvasHD,
    '-fill', 'none', '-stroke', 'rgba(212,178,112,0.58)', '-strokewidth', '2', '-draw', 'rectangle 42,42 1038,1878',
    '-stroke', 'rgba(212,178,112,0.26)', '-strokewidth', '1', '-draw', 'rectangle 54,54 1026,1866',
    '-stroke', 'none', '-gravity', 'north',
    '-font', FONT_REG, '-pointsize', '25', '-kerning', '5', '-fill', '#d8b97a', '-annotate', '+0+104', `SAINT OF THE DAY  •  ${cfg.feastDate.toUpperCase()}`,
    '-fill', 'rgba(212,178,112,0.55)', '-draw', 'rectangle 340,152 740,154',
    '-font', FONT_BOLD, '-pointsize', cfg.saintNameSize || '46', '-kerning', '1.5', '-interline-spacing', '8', '-fill', '#ffffff', '-annotate', '+0+1140', wrappedName,
    '-font', FONT_REG, '-pointsize', '22', '-kerning', '4', '-interline-spacing', '6', '-fill', '#e3c78a', '-annotate', '+0+1292', wrappedPatronage,
    '-fill', 'rgba(212,178,112,0.50)', '-draw', 'rectangle 380,1418 700,1420',
    '-font', FONT_ITAL, '-pointsize', '36', '-kerning', '0.4', '-interline-spacing', '8', '-fill', '#f8f2e4', '-annotate', '+0+1458', wrappedQuotePoster,
    '-gravity', 'south',
    '-fill', 'rgba(212,178,112,0.42)', '-draw', 'rectangle 410,1786 670,1788',
    '-font', FONT_REG, '-pointsize', '21', '-kerning', '5', '-fill', '#d8b97a', '-annotate', '+0+82', 'SOUL SANCTUM  •  365-DAY SAINT REELS',
    '-quality', '93', posterOut,
  ]);
}

// 3. Per-slide canvases + transparent typography overlays
for (const m of meta) {
  const bgPath = `${WORK}/bg_${m.id}.jpg`;
  const ovPath = `${WORK}/ov_${m.id}.png`;

  if (m.type === 'saint_title_story') {
    prepFullBleedBg(m, bgPath, '960x1706');
    renderTitleOverlay(ovPath, m);
  } else if (m.type === 'saint_closing_prayer') {
    buildSaintPortraitCanvas(bgPath, 960, 1706);
    const prayerWrapped = wrapText(`“${m.closingPrayerText}”`, 30);
    const patronWrapped = wrapText(m.patronLabel.toUpperCase(), 38);
    const nameWrapped = wrapText(cfg.saintName.toUpperCase(), cfg.saintNameWrap || 21);
    const nameLineCount = nameWrapped.split('\n').length;
    const patronY = nameLineCount >= 3 ? '+0+1332' : nameLineCount === 2 ? '+0+1282' : '+0+1220';
    const ruleY = nameLineCount >= 3 ? 1442 : nameLineCount === 2 ? 1392 : 1334;
    const prayerY = nameLineCount >= 3 ? '+0+1476' : nameLineCount === 2 ? '+0+1430' : '+0+1376';

    execFileSync('convert', [
      '-size', '1080x1920', 'xc:none',
      '-fill', 'none', '-stroke', 'rgba(212,178,112,0.52)', '-strokewidth', '2', '-draw', 'rectangle 38,38 1042,1882',
      '-stroke', 'rgba(212,178,112,0.24)', '-strokewidth', '1', '-draw', 'rectangle 50,50 1030,1870',
      '-stroke', 'none', '-gravity', 'north',
      '-font', FONT_REG, '-pointsize', '24', '-kerning', '5', '-fill', '#d8b97a', '-annotate', '+0+96', m.eyebrow || `06 • CLOSING PRAYER  •  ${cfg.feastDate.toUpperCase()}`,
      '-fill', 'rgba(212,178,112,0.52)', '-draw', 'rectangle 350,142 730,144',
      '-font', FONT_BOLD, '-pointsize', cfg.saintNameSize || '46', '-kerning', '1.5', '-interline-spacing', '8', '-fill', '#ffffff', '-annotate', '+0+1140', nameWrapped,
      '-font', FONT_REG, '-pointsize', '22', '-kerning', '3.8', '-interline-spacing', '6', '-fill', '#e3c78a', '-annotate', patronY, patronWrapped,
      '-fill', 'rgba(212,178,112,0.50)', '-draw', `rectangle 380,${ruleY} 700,${ruleY + 2}`,
      '-font', FONT_ITAL, '-pointsize', '38', '-kerning', '0.4', '-interline-spacing', '9', '-fill', '#f8f2e4', '-annotate', prayerY, prayerWrapped,
      '-gravity', 'south',
      '-fill', 'rgba(212,178,112,0.42)', '-draw', 'rectangle 410,1796 670,1798',
      '-font', FONT_REG, '-pointsize', '20', '-kerning', '5', '-fill', 'rgba(216,185,122,0.88)', '-annotate', '+0+72', `SOUL SANCTUM  •  ${cfg.feastDate.toUpperCase()}`,
      ovPath,
    ]);
  } else if (m.type === 'saint_quotation') {
    prepFullBleedBg(m, bgPath, '960x1706');
    const quoteWrapped = wrapText(`“${m.quoteText}”`, 28);
    execFileSync('convert', [
      '-size', '1080x1920', 'xc:none',
      '(', '-size', '1080x360', 'gradient:rgba(8,7,6,0.90)-rgba(8,7,6,0)', ')', '-gravity', 'north', '-composite',
      '(', '-size', '1080x820', 'gradient:rgba(8,7,6,0)-rgba(8,7,6,0.96)', ')', '-gravity', 'south', '-composite',
      '-fill', 'none', '-stroke', 'rgba(212,178,112,0.46)', '-strokewidth', '2', '-draw', 'rectangle 38,38 1042,1882',
      '-stroke', 'none', '-gravity', 'north',
      '-font', FONT_REG, '-pointsize', '23', '-kerning', '4.5', '-fill', '#d8b97a', '-annotate', '+0+92', m.eyebrow || `05 • WORDS OF THE SAINT`,
      '-fill', 'rgba(212,178,112,0.48)', '-draw', 'rectangle 380,138 700,140',
      '-font', FONT_BOLD, '-pointsize', '54', '-kerning', '1', '-fill', '#ffffff', '-annotate', '+0+164', String(m.heading || 'SACRED WORDS').toUpperCase(),
      '-font', FONT_REG, '-pointsize', '24', '-kerning', '4', '-fill', '#e3c78a', '-annotate', '+0+242', m.sub || cfg.saintName.toUpperCase(),
      '-gravity', 'south',
      '-font', FONT_ITAL, '-pointsize', '44', '-kerning', '0.4', '-interline-spacing', '10', '-fill', '#ffffff', '-annotate', '+0+196', quoteWrapped,
      '-fill', 'rgba(212,178,112,0.45)', '-draw', 'rectangle 410,1804 670,1806',
      '-font', FONT_REG, '-pointsize', '20', '-kerning', '4.5', '-fill', 'rgba(216,185,122,0.86)', '-annotate', '+0+72', `SOUL SANCTUM  •  ${cfg.feastDate.toUpperCase()}`,
      ovPath,
    ]);
  } else {
    prepFullBleedBg(m, bgPath, '960x1706');
    const capWrapped = wrapText(m.caption, 42);
    const upperHeading = String(m.heading || '').toUpperCase();
    const hLen = upperHeading.length;
    const hSize = String(m.headingSize || (hLen <= 14 ? 64 : hLen <= 18 ? 56 : hLen <= 22 ? 48 : 42));
    const subY = Number(hSize) <= 52 ? '+0+240' : '+0+258';

    const args = [
      '-size', '1080x1920', 'xc:none',
      '(', '-size', '1080x420', 'gradient:rgba(8,7,6,0.88)-rgba(8,7,6,0)', ')', '-gravity', 'north', '-composite',
      '(', '-size', '1080x560', 'gradient:rgba(8,7,6,0)-rgba(8,7,6,0.94)', ')', '-gravity', 'south', '-composite',
      '-fill', 'none', '-stroke', 'rgba(212,178,112,0.42)', '-strokewidth', '2', '-draw', 'rectangle 38,38 1042,1882',
      '-stroke', 'none', '-gravity', 'north',
      '-font', FONT_REG, '-pointsize', '23', '-kerning', '4.5', '-fill', '#d8b97a', '-annotate', '+0+92', m.eyebrow,
      '-fill', 'rgba(212,178,112,0.48)', '-draw', 'rectangle 380,138 700,140',
      '-font', FONT_BOLD, '-pointsize', hSize, '-kerning', '1', '-fill', '#ffffff', '-annotate', '+0+164', upperHeading,
    ];
    if (m.sub) {
      args.push('-font', FONT_REG, '-pointsize', '24', '-kerning', '4', '-fill', '#e3c78a', '-annotate', subY, m.sub);
    }
    args.push(
      '-gravity', 'south',
      '-font', FONT_REG, '-pointsize', '20', '-kerning', '4.5', '-fill', 'rgba(216,185,122,0.85)', '-annotate', '+0+72', `SOUL SANCTUM  •  ${cfg.feastDate.toUpperCase()}`,
      '-fill', 'rgba(212,178,112,0.45)', '-draw', 'rectangle 410,1804 670,1806',
      '-font', FONT_ITAL, '-pointsize', '33', '-kerning', '0.4', '-fill', '#f6f0e2', '-annotate', '+0+156', capWrapped,
      ovPath,
    );
    execFileSync('convert', args);
  }
}

// 4. Render slides with gentle Ken Burns + crossfades (2 parallel workers)
async function buildClip(m, idx) {
  const bgPath = `${WORK}/bg_${m.id}.jpg`;
  const ovPath = `${WORK}/ov_${m.id}.png`;
  const outClip = `${WORK}/clip_${m.id}.mp4`;
  const maxZ = m.type === 'saint_closing_prayer' ? 1.04 : 1.08;
  const deltaZ = (maxZ - 1.0).toFixed(3);
  const zExpr = m.zoomDir === 'in'
    ? `min(1.0+${deltaZ}*on/${m.totalFrames},${maxZ})`
    : `max(${maxZ}-${deltaZ}*on/${m.totalFrames},1.0)`;
  const fadeInDur = idx === 0 ? 0.95 : 0.85;
  const fadeOutDur = idx === meta.length - 1 ? 1.65 : 0.85;
  const fadeOutStart = Math.max(0.5, Number((m.dur - fadeOutDur - 0.08).toFixed(2)));
  const vf = `[0:v]zoompan=z='${zExpr}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${m.totalFrames}:s=720x1280:fps=20,scale=1080:1920:flags=bicubic,format=rgba[bg];[bg][1:v]overlay=0:0,fade=t=in:st=0:d=${fadeInDur},fade=t=out:st=${fadeOutStart}:d=${fadeOutDur},format=yuv420p[v]`;
  await runAsync('ffmpeg', [
    '-y', '-i', bgPath, '-i', ovPath,
    '-filter_complex', vf,
    '-map', '[v]', '-t', String(m.dur), '-r', '20',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-threads', '1',
    outClip,
  ], 240000);
}

const queue = meta.map((m, idx) => ({ m, idx }));
await Promise.all([0, 1].map(async () => {
  while (queue.length) {
    const { m, idx } = queue.shift();
    await buildClip(m, idx);
  }
}));
console.log(`[${cfg.slug}] ${meta.length} clips ready in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

// 5. Concat + Broadcast Audio Mix (-15 LUFS voice / -31 LUFS music / normalize=0)
const vList = meta.map((m) => `file '${WORK}/clip_${m.id}.mp4'`).join('\n');
const aList = meta.map((m) => `file '${m.padWav}'`).join('\n');
fs.writeFileSync(`${WORK}/vlist.txt`, vList);
fs.writeFileSync(`${WORK}/alist.txt`, aList);

const vAll = `${WORK}/video_all.mp4`;
const voiceAll = `${WORK}/voice_all.wav`;
execFileSync('ffmpeg', ['-y', '-f', 'concat', '-safe', '0', '-i', `${WORK}/vlist.txt`, '-c:v', 'copy', vAll], { stdio: 'ignore', timeout: 60000 });
execFileSync('ffmpeg', ['-y', '-f', 'concat', '-safe', '0', '-i', `${WORK}/alist.txt`, '-c:a', 'pcm_s16le', voiceAll], { stdio: 'ignore', timeout: 60000 });

const totalDur = getDuration(vAll);
const lastPadAfter = meta[meta.length - 1].padAfter || 4.4;
const swellStart = Math.max(2, Number((totalDur - Math.min(lastPadAfter, 4.5)).toFixed(2)));
const swellPeak = Number((swellStart + 1.7).toFixed(2));
const musFadeOut = Number((totalDur - 2.4).toFixed(2));
const finalMp4 = `/app/applet/public/downloads/${cfg.mp4Name}`;
const volExpr = `if(lt(t,${swellStart}),1,if(lt(t,${swellPeak}),1+2.2*((t-${swellStart})/${(swellPeak - swellStart).toFixed(2)}),3.2))`;

const musicLufs = Number.isFinite(Number(cfg.musicLufs)) ? Number(cfg.musicLufs) : -31;

execFileSync('ffmpeg', [
  '-y', '-i', vAll, '-i', voiceAll, '-i', cfg.music,
  '-filter_complex',
  `[1:a]loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100[v1];[2:a]atrim=0:${totalDur.toFixed(2)},asetpts=PTS-STARTPTS,loudnorm=I=${musicLufs}:TP=-6:LRA=11,volume='${volExpr}':eval=frame,afade=t=in:st=0:d=1.5,afade=t=out:st=${musFadeOut}:d=2.3:curve=hsin,aresample=44100[m1];[v1][m1]amix=inputs=2:duration=first:dropout_transition=2:normalize=0,alimiter=limit=0.95[aout]`,
  '-map', '0:v', '-map', '[aout]',
  '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart',
  finalMp4,
], { stdio: 'ignore', timeout: 120000 });

// 6. Auto-extract verification assets (2 MP3 halves for full ~2m audio inspection + 6-tile visual contact sheet)
const midAudio = Math.floor(totalDur / 2);
execFileSync('ffmpeg', ['-y', '-ss', '0', '-t', String(midAudio), '-i', finalMp4, '-vn', '-c:a', 'libmp3lame', '-b:a', '96k', `/app/applet/_tmp_aud_${cfg.shortKey}_p1.mp3`], { stdio: 'ignore', timeout: 45000 });
execFileSync('ffmpeg', ['-y', '-ss', String(midAudio), '-i', finalMp4, '-vn', '-c:a', 'libmp3lame', '-b:a', '96k', `/app/applet/_tmp_aud_${cfg.shortKey}_p2.mp3`], { stdio: 'ignore', timeout: 45000 });

let cursor = 0;
const frameFiles = [];
for (let i = 0; i < meta.length; i++) {
  const mid = (cursor + meta[i].dur * 0.52).toFixed(2);
  const f = `${WORK}/frame_${i + 1}.jpg`;
  execFileSync('ffmpeg', ['-y', '-ss', mid, '-i', finalMp4, '-frames:v', '1', '-q:v', '3', f], { stdio: 'ignore', timeout: 20000 });
  frameFiles.push(f);
  cursor += meta[i].dur;
}
execFileSync('montage', [...frameFiles, '-tile', '6x1', '-geometry', '360x640+6+6', '-background', '#080706', `/app/applet/_tmp_sheet_${cfg.shortKey}.jpg`]);

const mb = (fs.statSync(finalMp4).size / 1024 / 1024).toFixed(2);
console.log(`DONE ${cfg.slug} | duration=${totalDur.toFixed(2)}s | size=${mb} MB | elapsed=${((Date.now() - t0) / 1000).toFixed(1)}s`);

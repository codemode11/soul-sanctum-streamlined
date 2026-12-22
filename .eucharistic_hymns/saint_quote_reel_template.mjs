/**
 * Reusable 30-Second Vertical 9:16 HD "Wisdom of the Saints" Quotation Reel Template
 *
 * Usage:
 *   node /app/applet/.eucharistic_hymns/saint_quote_reel_template.mjs /path/to/quote_config.json
 *
 * Features:
 * - Full-bleed supporting sacred paintings for each beat of the quotation (gentle Ken Burns motion)
 * - Dedicated finale slide showcasing the Saint's framed portrait/icon, Saint name, title, and full quotation
 * - Matching 1080x1920 series poster cover featuring the Saint's framed portrait and quotation
 * - Broadcast-loud narration (-15 LUFS) mixed with classical sacred music (-31 LUFS, amix normalize=0)
 * - Automatic temp cleanup & 20s ear-audit extract
 */
process.on('uncaughtException', (err) => {
  if (!/Stream closed before|WebSocket|turn\.end/i.test(String(err))) throw err;
});

import { MsEdgeTTS, OUTPUT_FORMAT } from '/app/applet/node_modules/msedge-tts/dist/index.js';
import { execFileSync, spawn } from 'child_process';
import fs from 'fs';

const cfgPath = process.argv[2];
if (!cfgPath) {
  console.error('Usage: node saint_quote_reel_template.mjs <config.json>');
  process.exit(1);
}
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const WORK = `/tmp/saint_quote_work/${cfg.slug}`;
fs.mkdirSync(WORK, { recursive: true });

const FONT_BOLD = '/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf';
const FONT_REG  = '/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf';
const FONT_ITAL = '/usr/share/fonts/truetype/noto/NotoSerif-Italic.ttf';

function runAsync(cmd, args, timeoutMs = 180000) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: 'ignore' });
    const timer = setTimeout(() => { p.kill('SIGKILL'); reject(new Error(`${cmd} timeout`)); }, timeoutMs);
    p.on('close', (code) => { clearTimeout(timer); code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}`)); });
    p.on('error', (err) => { clearTimeout(timer); reject(err); });
  });
}

async function synthChunk(text, outPath) {
  for (let attempt = 1; attempt <= 10; attempt++) {
    let tts = null;
    try {
      tts = new MsEdgeTTS();
      await tts.setMetadata(cfg.voice || 'en-US-AndrewMultilingualNeural', OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(text, { rate: cfg.voiceRate || '-11%', pitch: cfg.voicePitch || '-2Hz' });
      const chunks = [];
      await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('TTS chunk timeout')), 15000);
        let done = false;
        audioStream.on('data', (c) => chunks.push(c));
        audioStream.on('end', () => { done = true; clearTimeout(timer); resolve(); });
        audioStream.on('close', () => { if (!done) { clearTimeout(timer); reject(new Error('stream closed early')); } });
        audioStream.on('error', (e) => { clearTimeout(timer); reject(e); });
      });
      const buf = Buffer.concat(chunks);
      if (buf.length < 1000) throw new Error('Short TTS buffer');
      fs.writeFileSync(outPath, buf);
      try { tts.close(); } catch {}
      return;
    } catch (err) {
      try { tts?.close(); } catch {}
      if (attempt === 10) throw err;
      await new Promise((r) => setTimeout(r, 500 * attempt));
    }
  }
}

async function synthTTS(text, outPath) {
  const rawSentences = text.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()).filter(Boolean) || [text];
  const chunks = [];
  for (const s of rawSentences) {
    if (s.length <= 150) { chunks.push(s); continue; }
    const mid = Math.floor(s.length / 2);
    let best = -1, bestDist = 1e9;
    for (let i = 25; i < s.length - 25; i++) {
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
  const insetX = Math.round(w * 0.075);
  const insetY = Math.round(h * 0.085);
  const rad = Math.round(w * 0.14);
  const blurSigma = Math.round(w * 0.068);
  const prepped = `${outPath}.raw.png`;
  const args = [slide.img, '-auto-orient'];
  if (slide.shave) args.push('-shave', slide.shave, '+repage');
  args.push('-resize', `${geom}^`, '-gravity', 'center', '-extent', geom, prepped);
  execFileSync('convert', args);

  execFileSync('convert', [
    '-size', geom, 'xc:#080706',
    '(',
      prepped,
      '(',
        '-size', geom, 'xc:black',
        '-fill', 'white',
        '-draw', `roundrectangle ${insetX},${insetY} ${w - insetX},${h - insetY} ${rad},${rad}`,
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
 * Prepares the cropped Saint portrait with soft Gaussian edge feathering on a deep museum obsidian backdrop
 * with soft antique-gold glow so gentle Ken Burns zoom looks reverent and seamless.
 */
function buildSaintPortraitCanvas(outPath, width = 1080, height = 1920) {
  const croppedSaint = `${WORK}/saint_cropped.png`;
  const cropArgs = [cfg.saintImage, '-auto-orient'];
  if (cfg.saintCropGeom) {
    cropArgs.push('-crop', cfg.saintCropGeom, '+repage');
  }
  const boxW = Math.round(width * 0.78);
  const boxH = Math.round(height * (cfg.saintPortraitFit === 'contain' ? 0.455 : 0.39));
  if (cfg.saintPortraitFit === 'contain') {
    cropArgs.push('-resize', `${boxW}x${boxH}`, croppedSaint);
  } else {
    cropArgs.push('-resize', `${boxW}x${boxH}^`, '-gravity', 'north', '-extent', `${boxW}x${boxH}`, croppedSaint);
  }
  execFileSync('convert', cropArgs);

  const dims = execFileSync('identify', ['-format', '%w %h', croppedSaint]).toString().trim().split(/\s+/).map(Number);
  const targetW = dims[0];
  const targetH = dims[1];

  // Softly feather the edges of the Saint portrait so it blends seamlessly into the dark obsidian glow
  const featheredSaint = `${WORK}/saint_feathered.png`;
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

  const portraitOffsetY = Math.round(height * (cfg.saintPortraitFit === 'contain' ? 0.13 : 0.155));
  execFileSync('convert', [
    '-size', `${width}x${height}`,
    'radial-gradient:#241c13-#080706',
    '(', featheredSaint, ')', '-gravity', 'north', '-geometry', `+0+${portraitOffsetY}`, '-composite',
    '-quality', '95', outPath,
  ]);
}

const t0 = Date.now();
const meta = [];

// 1. Synthesize narration for all slides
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
console.log(`[${cfg.slug}] TTS done (${meta.length} slides) in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

// 2. Build the Saint Finale Canvas (1080x1920) & Poster Cover (1080x1920)
const saintCanvasHD = `${WORK}/saint_canvas_hd.jpg`;
buildSaintPortraitCanvas(saintCanvasHD, 1080, 1920);

const posterOut = `/app/applet/public/downloads/${cfg.posterName}`;
const wrappedFullQuote = wrapText(`“${cfg.fullQuote}”`, 30);
const isTall = cfg.saintPortraitFit === 'contain';
execFileSync('convert', [
  saintCanvasHD,
  '-fill', 'none', '-stroke', 'rgba(212,178,112,0.58)', '-strokewidth', '2', '-draw', 'rectangle 42,42 1038,1878',
  '-stroke', 'rgba(212,178,112,0.26)', '-strokewidth', '1', '-draw', 'rectangle 54,54 1026,1866',
  '-stroke', 'none', '-gravity', 'north',
  '-font', FONT_REG, '-pointsize', '25', '-kerning', '6', '-fill', '#d8b97a', '-annotate', '+0+104', 'WISDOM OF THE SAINTS',
  '-fill', 'rgba(212,178,112,0.55)', '-draw', 'rectangle 370,152 710,154',
  '-font', FONT_ITAL, '-pointsize', '42', '-kerning', '0.5', '-interline-spacing', '10', '-fill', '#f8f2e4', '-annotate', isTall ? '+0+1175' : '+0+1125', wrappedFullQuote,
  '-fill', 'rgba(212,178,112,0.55)', '-draw', isTall ? 'rectangle 380,1455 700,1457' : 'rectangle 380,1415 700,1417',
  '-font', FONT_BOLD, '-pointsize', cfg.saintNameSize || '54', '-kerning', '2', '-fill', '#ffffff', '-annotate', isTall ? '+0+1490' : '+0+1455', cfg.saintName.toUpperCase(),
  '-font', FONT_REG, '-pointsize', '24', '-kerning', '4.5', '-fill', '#e3c78a', '-annotate', isTall ? '+0+1572' : '+0+1538', cfg.saintTitle.toUpperCase(),
  '-gravity', 'south',
  '-fill', 'rgba(212,178,112,0.42)', '-draw', 'rectangle 420,1786 660,1788',
  '-font', FONT_REG, '-pointsize', '22', '-kerning', '5.5', '-fill', '#d8b97a', '-annotate', '+0+82', 'SOUL SANCTUM',
  '-quality', '93', posterOut,
]);

// 3. Per-slide canvases + transparent typography overlays
for (const m of meta) {
  const bgPath = `${WORK}/bg_${m.id}.jpg`;
  const ovPath = `${WORK}/ov_${m.id}.png`;

  if (m.type === 'saint_finale') {
    buildSaintPortraitCanvas(bgPath, 960, 1706);
    const qWrap = wrapText(`“${cfg.fullQuote}”`, 32);
    execFileSync('convert', [
      '-size', '1080x1920', 'xc:none',
      '-fill', 'none', '-stroke', 'rgba(212,178,112,0.52)', '-strokewidth', '2', '-draw', 'rectangle 38,38 1042,1882',
      '-stroke', 'rgba(212,178,112,0.24)', '-strokewidth', '1', '-draw', 'rectangle 50,50 1030,1870',
      '-stroke', 'none', '-gravity', 'north',
      '-font', FONT_REG, '-pointsize', '24', '-kerning', '6', '-fill', '#d8b97a', '-annotate', '+0+96', 'WISDOM OF THE SAINTS',
      '-fill', 'rgba(212,178,112,0.52)', '-draw', 'rectangle 380,142 700,144',
      // Saint Name prominently below the feathered portrait
      '-font', FONT_BOLD, '-pointsize', cfg.saintNameSize || '56', '-kerning', '2', '-fill', '#ffffff', '-annotate', isTall ? '+0+1175' : '+0+1118', cfg.saintName.toUpperCase(),
      '-font', FONT_REG, '-pointsize', '24', '-kerning', '4.5', '-fill', '#e3c78a', '-annotate', isTall ? '+0+1258' : '+0+1200', cfg.saintTitle.toUpperCase(),
      '-fill', 'rgba(212,178,112,0.50)', '-draw', isTall ? 'rectangle 380,1322 700,1324' : 'rectangle 380,1268 700,1270',
      '-font', FONT_ITAL, '-pointsize', '40', '-kerning', '0.5', '-interline-spacing', '8', '-fill', '#f8f2e4', '-annotate', isTall ? '+0+1368' : '+0+1315', qWrap,
      '-gravity', 'south',
      '-fill', 'rgba(212,178,112,0.42)', '-draw', 'rectangle 420,1796 660,1798',
      '-font', FONT_REG, '-pointsize', '20', '-kerning', '5', '-fill', 'rgba(216,185,122,0.88)', '-annotate', '+0+72', 'SOUL SANCTUM  •  WISDOM OF THE SAINTS',
      ovPath,
    ]);
  } else {
    prepFullBleedBg(m, bgPath, '960x1706');
    const quoteWrapped = wrapText(m.quoteText, 26);
    const subWrapped = m.subCaption ? wrapText(m.subCaption, 42) : '';
    const args = [
      '-size', '1080x1920', 'xc:none',
      '(', '-size', '1080x380', 'gradient:rgba(8,7,6,0.88)-rgba(8,7,6,0)', ')', '-gravity', 'north', '-composite',
      '(', '-size', '1080x760', 'gradient:rgba(8,7,6,0)-rgba(8,7,6,0.95)', ')', '-gravity', 'south', '-composite',
      '-fill', 'none', '-stroke', 'rgba(212,178,112,0.48)', '-strokewidth', '2', '-draw', 'rectangle 38,38 1042,1882',
      '-stroke', 'none', '-gravity', 'north',
      '-font', FONT_REG, '-pointsize', '24', '-kerning', '6', '-fill', '#d8b97a', '-annotate', '+0+96', m.eyebrow || 'WISDOM OF THE SAINTS',
      '-fill', 'rgba(212,178,112,0.50)', '-draw', 'rectangle 380,142 700,144',
      '-gravity', 'south',
      '-font', FONT_REG, '-pointsize', '20', '-kerning', '5', '-fill', 'rgba(216,185,122,0.85)', '-annotate', '+0+72', 'SOUL SANCTUM  •  WISDOM OF THE SAINTS',
      '-fill', 'rgba(212,178,112,0.45)', '-draw', 'rectangle 420,1796 660,1798',
    ];
    if (subWrapped) {
      args.push('-font', FONT_REG, '-pointsize', '27', '-kerning', '0.5', '-interline-spacing', '6', '-fill', '#e6cf9b', '-annotate', '+0+164', subWrapped);
      args.push('-font', FONT_ITAL, '-pointsize', '54', '-kerning', '0.5', '-interline-spacing', '10', '-fill', '#ffffff', '-annotate', '+0+320', quoteWrapped);
    } else {
      args.push('-font', FONT_ITAL, '-pointsize', '56', '-kerning', '0.5', '-interline-spacing', '10', '-fill', '#ffffff', '-annotate', '+0+210', quoteWrapped);
    }
    args.push(ovPath);
    execFileSync('convert', args);
  }
}

// 4. Render slides with gentle Ken Burns + crossfades
async function buildClip(m, idx) {
  const bgPath = `${WORK}/bg_${m.id}.jpg`;
  const ovPath = `${WORK}/ov_${m.id}.png`;
  const outClip = `${WORK}/clip_${m.id}.mp4`;
  const maxZ = m.type === 'saint_finale' ? 1.04 : 1.08;
  const deltaZ = (maxZ - 1.0).toFixed(3);
  const zExpr = m.zoomDir === 'in'
    ? `min(1.0+${deltaZ}*on/${m.totalFrames},${maxZ})`
    : `max(${maxZ}-${deltaZ}*on/${m.totalFrames},1.0)`;
  const fadeInDur = idx === 0 ? 0.9 : 0.8;
  const fadeOutDur = idx === meta.length - 1 ? 1.55 : 0.8;
  const fadeOutStart = Math.max(0.5, Number((m.dur - fadeOutDur - 0.08).toFixed(2)));
  const vf = `[0:v]zoompan=z='${zExpr}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${m.totalFrames}:s=720x1280:fps=20,scale=1080:1920:flags=bicubic,format=rgba[bg];[bg][1:v]overlay=0:0,fade=t=in:st=0:d=${fadeInDur},fade=t=out:st=${fadeOutStart}:d=${fadeOutDur},format=yuv420p[v]`;
  await runAsync('ffmpeg', [
    '-y', '-i', bgPath, '-i', ovPath,
    '-filter_complex', vf,
    '-map', '[v]', '-t', String(m.dur), '-r', '20',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-threads', '1',
    outClip,
  ], 180000);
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
const lastPadAfter = meta[meta.length - 1].padAfter || 4.2;
const swellStart = Math.max(2, Number((totalDur - Math.min(lastPadAfter, 4.4)).toFixed(2)));
const swellPeak = Number((swellStart + 1.6).toFixed(2));
const musFadeOut = Number((totalDur - 2.3).toFixed(2));
const finalMp4 = `/app/applet/public/downloads/${cfg.mp4Name}`;
const volExpr = `if(lt(t,${swellStart}),1,if(lt(t,${swellPeak}),1+2.2*((t-${swellStart})/${(swellPeak - swellStart).toFixed(2)}),3.2))`;

execFileSync('ffmpeg', [
  '-y', '-i', vAll, '-i', voiceAll, '-i', cfg.music,
  '-filter_complex',
  `[1:a]loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100[v1];[2:a]atrim=0:${totalDur.toFixed(2)},asetpts=PTS-STARTPTS,loudnorm=I=-31:TP=-6:LRA=11,volume='${volExpr}':eval=frame,afade=t=in:st=0:d=1.4,afade=t=out:st=${musFadeOut}:d=2.2:curve=hsin,aresample=44100[m1];[v1][m1]amix=inputs=2:duration=first:dropout_transition=2:normalize=0,alimiter=limit=0.95[aout]`,
  '-map', '0:v', '-map', '[aout]',
  '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart',
  finalMp4,
], { stdio: 'ignore', timeout: 90000 });

// Extract final 16s audio (closing words + musical swell + natural fade) for ear audit + mid-slide preview frames
const tailStart = Math.max(0, Number((totalDur - 16.0).toFixed(2)));
execFileSync('ffmpeg', ['-y', '-ss', String(tailStart), '-i', finalMp4, '-vn', '-c:a', 'libmp3lame', '-b:a', '128k', `/app/applet/_tmp_aud_${cfg.shortKey}.mp3`], { stdio: 'ignore', timeout: 30000 });
let cursor = 0;
for (let i = 0; i < meta.length; i++) {
  const mid = (cursor + meta[i].dur * 0.5).toFixed(2);
  execFileSync('ffmpeg', ['-y', '-ss', mid, '-i', finalMp4, '-frames:v', '1', '-q:v', '3', `/app/applet/_tmp_frame_${cfg.shortKey}_${i + 1}.jpg`], { stdio: 'ignore', timeout: 20000 });
  cursor += meta[i].dur;
}

const mb = (fs.statSync(finalMp4).size / 1024 / 1024).toFixed(2);
console.log(`DONE ${cfg.slug} | duration=${totalDur.toFixed(2)}s | size=${mb} MB | elapsed=${((Date.now() - t0) / 1000).toFixed(1)}s`);

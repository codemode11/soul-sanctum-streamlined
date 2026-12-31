let activeReject = null;
process.on("uncaughtException", err => {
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

const cfg = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const WORK = `/tmp/b11_turbo/work_${cfg.slug}`;
fs.mkdirSync(WORK, { recursive: true });

const FONT_BOLD = '/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf';
const FONT_REG  = '/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf';
const FONT_ITAL = '/usr/share/fonts/truetype/noto/NotoSerif-Italic.ttf';

function runAsync(cmd, args, timeoutMs = 180000) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: 'ignore' });
    const timer = setTimeout(() => { p.kill('SIGKILL'); reject(new Error(`${cmd} timeout`)); }, timeoutMs);
    p.on('close', code => { clearTimeout(timer); code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}`)); });
    p.on('error', err => { clearTimeout(timer); reject(err); });
  });
}

async function synthChunk(text, outPath) {
  for (let attempt = 1; attempt <= 10; attempt++) {
    let tts = null;
    try {
      tts = new MsEdgeTTS();
      await tts.setMetadata('en-US-AndrewNeural', OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(text, { rate: '-10%', pitch: '-2Hz' });
      const chunks = [];
      await new Promise((resolve, reject) => {
        const doneReject = err => { activeReject = null; clearTimeout(timer); reject(err); };
        activeReject = doneReject;
        const timer = setTimeout(() => doneReject(new Error('TTS chunk timeout')), 15000);
        audioStream.on('data', c => chunks.push(c));
        let done = false;
        audioStream.on('end', () => { done = true; activeReject = null; clearTimeout(timer); resolve(); });
        audioStream.on('close', () => { if (!done) doneReject(new Error('stream closed early')); });
        audioStream.on('error', e => doneReject(e));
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
      await new Promise(r => setTimeout(r, 500 * attempt));
    }
  }
}

async function synthTTS(text, outPath) {
  const spokenText = text
    .replace(/\bBlessed(?=\s+(?:Sacrament|Virgin|Mother|Trinity|Host|Altar|Eucharist|Carlo|Fulton|Mary|Body|Blood|Raymond|Anne|Alexandrina|Maria|Imelda))/gi, 'blessid')
    .replace(/\bBruges\b/g, 'Brouge')
    .replace(/\bLiège\b/g, 'Lee-ezh')
    .replace(/\bPanteléon\b/g, 'Pahn-tay-lay-ohn')
    .replace(/\bThourotte\b/g, 'Too-rote')
    .replace(/\bTransiturus de hoc mundo\b/g, 'Trahn-see-too-roos day hoke moon-doh')
    .replace(/\bRiedkapelle zum Hochwürdigen Gut\b/g, 'Reed-kah-pel-leh tsoom Hohk-voor-dee-gen Goot')
    .replace(/\bRiedkapelle\b/g, 'Reed-kah-pel-leh')
    .replace(/\bMiddleburg-Lovanio\b/g, 'Mid-dle-burg Loh-vah-nyoh')
    .replace(/\bLouvain\b/g, 'Loo-van')
    .replace(/\bCava de' Tirreni\b/g, 'Kah-vah day Teer-ray-nee')
    .replace(/\bSantuario di Monte Castello\b/g, 'Sahn-too-ah-ryoh dee Mohn-tay Kahs-tel-loh')
    .replace(/\bMonte Castello\b/g, 'Mohn-tay Kahs-tel-loh')
    .replace(/\bNeuvy-Saint-Sépulcre\b/g, 'Nuh-vee San Say-pewl-kruh')
    .replace(/\bLa Rochelle\b/g, 'Lah Roh-shell')
    .replace(/\bAdjutorium nostrum in nomine Domini\b/g, 'Ahd-yoo-toh-ree-oom noh-stroom een noh-mee-nay Doh-mee-nee')
    .replace(/\bAndré Frémiot\b/g, 'Ahn-dray Fray-myoh')
    .replace(/\bWeingarten\b/g, 'Vyne-gahr-ten')
    .replace(/\bWelf\b/g, 'Velf')
    .replace(/\bWilichon\b/g, 'Vee-lee-kon')
    .replace(/\bDer Blutritt\b/g, 'Dare Bloot-rit')
    .replace(/\bBlutritt\b/g, 'Bloot-rit')
    .replace(/\bIldegarde\b/g, 'Eel-day-gar-day')
    .replace(/\bCabitza\b/g, 'Kah-beet-sah')
    .replace(/\bGiovanotti\b/g, 'Joh-vah-noh-tee')
    .replace(/\b(?:Saint|St\.)[-\s]+Gilles[-\s]+du[-\s]+Gard\b/gi, 'San Zheel-doo-Gar')
    .replace(/\bEgidio\b/g, 'Eh-jeedio')
    .replace(/\bProvence\b/g, 'Pruh-vahns')
    .replace(/\bPoitiers\b/g, 'Pwah-tyay')
    .replace(/\bDülmen\b/g, 'Dool-men')
    .replace(/\bAgnetenberg\b/g, 'Ahg-net-en-berg')
    .replace(/\bSette Soli\b/g, 'Set-tay Soh-lee')
    .replace(/\bCelano\b/g, 'Cheh-lah-noh')
    .replace(/\bJacopa\b/g, 'Yahcopa')
    .replace(/\bPortiuncula\b/g, 'Por-tsee-oon-koola')
    .replace(/\bAndré Frossard\b/g, 'Ahn-dray Froh-sar')
    .replace(/\bFrossard\b/g, 'Froh-sar')
    .replace(/\bPłock\b/g, 'Pwotsk')
    .replace(/\bFaustina\b/g, 'Fow-steena')
    .replace(/\bKowalska\b/g, 'Ko-vahl-ska')
    .replace(/\bKraków-Łagiewniki\b/g, 'Krahkov Wahg-yev-neekee')
    .replace(/\bŁagiewniki\b/g, 'Wahg-yev-neekee')
    .replace(/\bKraków\b/g, 'Krahkov')
    .replace(/\bYvonne-Aimée\b/g, 'Ee-vohn Ay-may')
    .replace(/\bMalestroit\b/g, 'Mah-les-trwah')
    .replace(/\bLa Bradière\b/g, 'Lah Bra-dee-air')
    .replace(/\bVannes\b/g, 'Vahn')
    .replace(/\bBalasar\b/g, 'Bah-lah-zahr')
    .replace(/\bAlexandrina\b/g, 'Ah-leh-shahn-dree-nah')
    .replace(/\bMaria da Costa\b/g, 'Mah-ree-ah dah Kaw-stah')
    .replace(/\bFoce do Douro\b/g, 'Fohs doo Doh-roo')
    .replace(/\bKonnersreuth\b/g, 'Konners-royt')
    .replace(/\bTherese Neumann\b/g, 'Teh-ray-zeh Noy-mahn')
    .replace(/\bTherese\b/g, 'Teh-ray-zeh')
    .replace(/\bNeumann\b/g, 'Noy-mahn')
    .replace(/\bThérèse of Lisieux\b/g, 'Teh-rez of Lisieux')
    .replace(/\bRegensburg\b/g, 'Ray-gens-burg')
    .replace(/\bPibrac\b/g, 'Pee-brahk')
    .replace(/\bGermaine\b/g, 'Zher-men')
    .replace(/\bChâteauneuf-de-Galaure\b/g, 'Shah-toh-nuhf duh Gah-lor')
    .replace(/\bMarthe Robin\b/g, 'Mart Roh-ban')
    .replace(/\bMarthe\b/g, 'Mart')
    .replace(/\bFinet\b/g, 'Fee-nay')
    .replace(/\bJean Guitton\b/g, 'Zhahn Gee-tohn')
    .replace(/\bFoyers\b/g, 'Fwah-yay')
    .replace(/\bValence\b/g, 'Vah-lahns')
    .replace(/\bParay-le-Monial\b/g, 'Pah-ray luh Moh-nee-ahl')
    .replace(/\bAlacoque\b/g, 'Ah-lah-koke')
    .replace(/\bClaude de la Colombière\b/g, 'Klohd duh lah Koh-lohm-bee-air')
    .replace(/\bSatyrus\b/g, 'Satirus')
    .replace(/\bDe excessu fratris Satyri\b/g, 'Day ex-cess-u frah-tris Sah-tee-ree')
    .replace(/\bReginaldo\b/g, 'Reh-jee-nahl-doh')
    .replace(/\bSorbonne\b/g, 'Sor-bon')
    .replace(/\bMontefiascone\b/g, 'Mon-tay-fyah-skoh-nay')
    .replace(/\bLucia Filippini\b/g, 'Loo-chee-ah Filippini')
    .replace(/\bImelda Lambertini\b/g, 'Imelda Lamberteenee')
    .replace(/\bCabeço\b/g, 'Cabesso')
    .replace(/\bLeiria\b/g, 'Lay-ree-ah')
    .replace(/\bSoubirous\b/g, 'Soo-bee-roo')
    .replace(/\bPilar\b/g, 'Pee-lar')
    .replace(/\bApaolaza\b/g, 'Ah-pah-oh-lah-sah')
    .replace(/\bRue du Bac\b/g, 'Roo doo Bahk')
    .replace(/\bLabouré(?![A-Za-zÀ-ÿ])/g, 'Lah-boo-ray')
    .replace(/\bde Quélen\b/g, 'duh Kay-lahn')
    .replace(/\bLegontian\b/g, 'Lay-gon-tee-ahn')
    .replace(/\bOdoardo Linoli\b/g, 'Odowardo Leenolee')
    .replace(/\bRuggero Bertelli\b/g, 'Roo-jeh-roh Behr-tel-lee')
    .replace(/Bois-d['’]Haine/g, 'Bwaah den')
    .replace(/\bAcutis\b/g, 'Ah-koo-tis');
  const rawSentences = spokenText.match(/[^.!?]+[.!?]+/g)?.map(s => s.trim()).filter(Boolean) || [spokenText];
  const chunks = [];
  for (const s of rawSentences) {
    if (s.length <= 155) { chunks.push(s); continue; }
    // Split long sentence cleanly at a comma near the midpoint
    const mid = Math.floor(s.length / 2);
    let best = -1, bestDist = 1e9;
    for (let i = 30; i < s.length - 30; i++) {
      if (s[i] === "," || s[i] === ";") {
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
  const concatArg = parts.map((_, i) => `[${i}:a]`).join("") + `concat=n=${parts.length}:v=0:a=1[a]`;
  const ffArgs = ["-y"];
  for (const p of parts) ffArgs.push("-i", p);
  ffArgs.push("-filter_complex", concatArg, "-map", "[a]", "-c:a", "libmp3lame", "-b:a", "96k", outPath);
  execFileSync("ffmpeg", ffArgs, { stdio: "ignore", timeout: 30000 });
  for (const p of parts) try { fs.unlinkSync(p); } catch {}
}

function getDuration(path) {
  return parseFloat(execFileSync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', path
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

function prepImage(slide, outPath, geom = '1080x1920') {
  const [w, h] = geom.split('x').map(Number);
  const insetX = Math.round(w * 0.075);
  const insetY = Math.round(h * 0.085);
  const rad = Math.round(w * 0.14);
  const blurSigma = Math.round(w * 0.068);
  const prepped = `${outPath}.raw.png`;
  const args = [slide.img, '-auto-orient'];
  if (slide.cropCenter56) args.push('-gravity', 'center', '-crop', '100%x55%+0+0', '+repage');
  args.push('-resize', `${geom}^`, '-gravity', 'center', '-extent', geom);
  if (slide.caravaggioGrade) args.push('-modulate', '92,108,100', '-sigmoidal-contrast', '4,48%');
  args.push(prepped);
  execFileSync('convert', args);

  // Soft 4-sided Gaussian-feathered vignette mask composited smoothly onto deep obsidian #080706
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
    '-quality', '93', outPath
  ]);
  try { fs.unlinkSync(prepped); } catch {}
}

const t0 = Date.now();
const meta = [];

// 1. TTS Narration (sequential reliable sentence-chunked)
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
    '-t', String(totalDur), '-ar', '44100', '-ac', '2', padWav
  ], { stdio: 'ignore', timeout: 45000 });
  meta.push({ ...s, padWav, dur: totalDur, totalFrames });
}
console.log(`[${cfg.slug}] TTS done (${meta.length} slides) in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

// 2. Poster Cover (1080x1920)
const posterBase = `${WORK}/poster_base.jpg`;
prepImage(cfg.slides[0], posterBase, '1080x1920');
const posterOut = `/app/applet/public/downloads/${cfg.posterName}`;
execFileSync('convert', [
  posterBase,
  '(', '-size', '1080x620', 'gradient:rgba(8,7,6,0.92)-rgba(8,7,6,0)', ')', '-gravity', 'north', '-composite',
  '(', '-size', '1080x620', 'gradient:rgba(8,7,6,0)-rgba(8,7,6,0.94)', ')', '-gravity', 'south', '-composite',
  '-fill', 'none', '-stroke', 'rgba(212,178,112,0.55)', '-strokewidth', '2', '-draw', 'rectangle 42,42 1038,1878',
  '-stroke', 'rgba(212,178,112,0.28)', '-strokewidth', '1', '-draw', 'rectangle 54,54 1026,1866',
  '-stroke', 'none', '-gravity', 'north',
  '-font', FONT_REG, '-pointsize', '25', '-kerning', '4.5', '-fill', '#d8b97a', '-annotate', '+0+108', 'THE EUCHARISTIC MIRACLES OF THE WORLD',
  '-fill', 'rgba(212,178,112,0.55)', '-draw', 'rectangle 370,158 710,160',
  '-font', FONT_BOLD, '-pointsize', cfg.posterTitleSize || '84', '-kerning', '1', '-fill', '#ffffff', '-annotate', '+0+180', String(cfg.posterTitle || '').toUpperCase(),
  '-font', FONT_REG, '-pointsize', '30', '-kerning', '6', '-fill', '#e3c78a', '-annotate', '+0+312', cfg.posterSub,
  '-gravity', 'south',
  '(', '/app/applet/public/images/soul-sanctum-masthead-gold.png', '-resize', '310x', ')', '-geometry', '+0+78', '-compose', 'Over', '-composite',
  '-fill', 'rgba(212,178,112,0.55)', '-draw', 'rectangle 400,1782 680,1784',
  '-font', FONT_ITAL, '-pointsize', '36', '-kerning', '0.5', '-fill', '#f5efe0', '-annotate', '+0+184', cfg.posterTagline,
  '-quality', '92', posterOut
]);

// 3. Per-slide transparent 1080x1920 PNG overlays + prepped 960x1706 canvases
for (const m of meta) {
  const bgPath = `${WORK}/bg_${m.id}.jpg`;
  prepImage(m, bgPath, '960x1706');
  const ovPath = `${WORK}/ov_${m.id}.png`;
  const capWrapped = wrapText(m.caption, 42);
  const args = [
    '-size', '1080x1920', 'xc:none',
    '(', '-size', '1080x420', 'gradient:rgba(8,7,6,0.88)-rgba(8,7,6,0)', ')', '-gravity', 'north', '-composite',
    '(', '-size', '1080x560', 'gradient:rgba(8,7,6,0)-rgba(8,7,6,0.93)', ')', '-gravity', 'south', '-composite',
    '-fill', 'none', '-stroke', 'rgba(212,178,112,0.42)', '-strokewidth', '2', '-draw', 'rectangle 38,38 1042,1882',
    '-stroke', 'none', '-gravity', 'north',
    '-font', FONT_REG, '-pointsize', '23', '-kerning', '4', '-fill', '#d8b97a', '-annotate', '+0+92', m.eyebrow,
    '-fill', 'rgba(212,178,112,0.48)', '-draw', 'rectangle 390,138 690,140',
  ];
  if (m.heading) {
    const upperHeading = String(m.heading).toUpperCase();
    const hLen = upperHeading.length;
    const autoSize = m.isPrayer
      ? (hLen > 20 ? 44 : 52)
      : (hLen <= 14 ? 72 : hLen <= 17 ? 62 : hLen <= 20 ? 54 : hLen <= 24 ? 46 : 40);
    const hSize = String(m.headingSize || autoSize);
    const subY = m.isPrayer ? '+0+242' : (Number(hSize) <= 54 ? '+0+246' : '+0+274');
    args.push('-font', FONT_BOLD, '-pointsize', hSize, '-kerning', '1', '-fill', '#ffffff', '-annotate', '+0+164', upperHeading);
    if (m.sub) {
      args.push('-font', FONT_REG, '-pointsize', m.isPrayer ? '20' : '26', '-kerning', m.isPrayer ? '3' : '4.5', '-fill', '#e3c78a', '-annotate', subY, m.sub);
    }
  } else if (m.sub) {
    args.push('-font', FONT_REG, '-pointsize', m.isPrayer ? '20' : '26', '-kerning', m.isPrayer ? '3' : '4.5', '-fill', '#e3c78a', '-annotate', '+0+246', m.sub);
  }
  args.push(
    '-gravity', 'south',
    '-font', FONT_REG, '-pointsize', '20', '-kerning', '4.5', '-fill', 'rgba(216,185,122,0.85)', '-annotate', '+0+72', 'SOUL SANCTUM  •  THE EUCHARISTIC MIRACLES OF THE WORLD',
    '-fill', 'rgba(212,178,112,0.45)', '-draw', 'rectangle 420,1804 660,1806',
    '-font', FONT_ITAL, '-pointsize', '33', '-kerning', '0.4', '-fill', '#f6f0e2', '-annotate', '+0+156', capWrapped,
    ovPath
  );
  execFileSync('convert', args);
}

// 4. Render each slide single-pass with gentle Ken Burns + fade in/out (2 parallel workers)
async function buildClip(m, idx) {
  const bgPath = `${WORK}/bg_${m.id}.jpg`;
  const ovPath = `${WORK}/ov_${m.id}.png`;
  const outClip = `${WORK}/clip_${m.id}.mp4`;
  const zExpr = m.zoomDir === 'in'
    ? `min(1.0+0.09*on/${m.totalFrames},1.09)`
    : `max(1.09-0.09*on/${m.totalFrames},1.0)`;
  const fadeInDur = idx === 0 ? 0.95 : 0.85;
  const fadeOutDur = idx === meta.length - 1 ? 1.65 : 0.85;
  const fadeOutStart = Math.max(0.5, Number((m.dur - fadeOutDur - 0.08).toFixed(2)));
  const vf = `[0:v]zoompan=z='${zExpr}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${m.totalFrames}:s=720x1280:fps=20,scale=1080:1920:flags=bicubic,format=rgba[bg];[bg][1:v]overlay=0:0,fade=t=in:st=0:d=${fadeInDur},fade=t=out:st=${fadeOutStart}:d=${fadeOutDur},format=yuv420p[v]`;
  await runAsync('ffmpeg', [
    '-y', '-i', bgPath, '-i', ovPath,
    '-filter_complex', vf,
    '-map', '[v]', '-t', String(m.dur), '-r', '20',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '25', '-threads', '1',
    outClip
  ], 180000);
}

const queue = meta.map((m, idx) => ({ m, idx }));
await Promise.all([0, 1].map(async () => {
  while (queue.length) {
    const { m, idx } = queue.shift();
    await buildClip(m, idx);
  }
}));
console.log(`[${cfg.slug}] ${meta.length} final clips ready in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

// 5. Instant concat video + Broadcast-loud narration (-15 LUFS) + Classical Eucharistic Hymn (-32 LUFS) with normalize=0
const vList = meta.map(m => `file '${WORK}/clip_${m.id}.mp4'`).join('\n');
const aList = meta.map(m => `file '${m.padWav}'`).join('\n');
fs.writeFileSync(`${WORK}/vlist.txt`, vList);
fs.writeFileSync(`${WORK}/alist.txt`, aList);

const vAll = `${WORK}/video_all.mp4`;
const voiceAll = `${WORK}/voice_all.wav`;
execFileSync('ffmpeg', ['-y', '-f', 'concat', '-safe', '0', '-i', `${WORK}/vlist.txt`, '-c:v', 'copy', vAll], { stdio: 'ignore', timeout: 60000 });
execFileSync('ffmpeg', ['-y', '-f', 'concat', '-safe', '0', '-i', `${WORK}/alist.txt`, '-c:a', 'pcm_s16le', voiceAll], { stdio: 'ignore', timeout: 60000 });

const totalDur = getDuration(vAll);
const lastPadAfter = meta[meta.length - 1].padAfter || 4.2;
const swellStart = Math.max(2, Number((totalDur - Math.min(lastPadAfter, 4.4)).toFixed(2)));
const swellPeak = Number((swellStart + 1.7).toFixed(2));
const musFadeOut = Number((totalDur - 2.4).toFixed(2));
const finalMp4 = `/app/applet/public/downloads/${cfg.mp4Name}`;

// Smooth closing musical swell (+10 dB over 1.7s right after "Amen.") followed by natural half-sine fade to silence
const volExpr = `if(lt(t,${swellStart}),1,if(lt(t,${swellPeak}),1+2.2*((t-${swellStart})/${(swellPeak - swellStart).toFixed(2)}),3.2))`;

execFileSync('ffmpeg', [
  '-y', '-i', vAll, '-i', voiceAll, '-i', cfg.music,
  '-filter_complex',
  `[1:a]loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100[v1];[2:a]atrim=0:${totalDur.toFixed(2)},asetpts=PTS-STARTPTS,loudnorm=I=-32:TP=-6:LRA=11,volume='${volExpr}':eval=frame,afade=t=in:st=0:d=1.6,afade=t=out:st=${musFadeOut}:d=2.3:curve=hsin,aresample=44100[m1];[v1][m1]amix=inputs=2:duration=first:dropout_transition=2:normalize=0,alimiter=limit=0.95[aout]`,
  '-map', '0:v', '-map', '[aout]',
  '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart',
  finalMp4
], { stdio: 'ignore', timeout: 90000 });

// Extract 24s ear-audit clip: 10s mid narration + final 14s (including closing prayer + musical swell + natural fade!)
const s2Start = Number((meta[0].dur + 0.3).toFixed(2));
const tailStart = Math.max(0, Number((totalDur - 14.0).toFixed(2)));
execFileSync('ffmpeg', [
  '-y',
  '-ss', String(s2Start), '-t', '10', '-i', finalMp4,
  '-ss', String(tailStart), '-t', '14', '-i', finalMp4,
  '-filter_complex', '[0:a][1:a]concat=n=2:v=0:a=1[a]',
  '-map', '[a]', '-c:a', 'libmp3lame', '-b:a', '128k',
  `/app/applet/_tmp_aud_${cfg.shortKey}.mp3`
], { stdio: 'ignore', timeout: 45000 });

const mb = (fs.statSync(finalMp4).size / 1024 / 1024).toFixed(2);
console.log(`DONE ${cfg.slug} | duration=${totalDur.toFixed(2)}s | size=${mb} MB | elapsed=${((Date.now() - t0) / 1000).toFixed(1)}s`);

import { MsEdgeTTS, OUTPUT_FORMAT } from '/app/applet/node_modules/msedge-tts/dist/index.js';
import { execFileSync } from 'child_process';
import fs from 'fs';

let activeReject = null;
process.on('uncaughtException', (err) => {
  if (/Stream closed before|WebSocket|turn\.end|ECONNRESET|ETIMEDOUT|TTS chunk timeout/i.test(String(err))) {
    if (activeReject) {
      const r = activeReject;
      activeReject = null;
      r(err);
    }
    return;
  }
  throw err;
});

const cfg = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const WORK = `/tmp/static_reels/work_${cfg.slug}`;
fs.mkdirSync(WORK, { recursive: true });

const FONT_BOLD = '/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf';
const FONT_REG  = '/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf';
const FONT_ITAL = '/usr/share/fonts/truetype/noto/NotoSerif-Italic.ttf';

async function synthChunk(text, outPath) {
  for (let attempt = 1; attempt <= 45; attempt++) {
    let tts = null;
    try {
      tts = new MsEdgeTTS();
      const voiceName = cfg.voice || 'en-US-AndrewNeural';
      const voiceRate = cfg.rate || '-10%';
      const voicePitch = cfg.pitch || '-2Hz';
      await new Promise((resolve, reject) => {
        let done = false;
        const fin = (e) => { if (done) return; done = true; activeReject = null; clearTimeout(mt); e ? reject(e) : resolve(); };
        activeReject = (e) => fin(e);
        const mt = setTimeout(() => fin(new Error('setMetadata timeout')), 8000);
        tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3).then(() => fin(), fin);
      });
      const { audioStream } = tts.toStream(text, { rate: voiceRate, pitch: voicePitch });
      const chunks = [];
      await new Promise((resolve, reject) => {
        let settled = false;
        const finish = (err) => {
          if (settled) return;
          settled = true;
          activeReject = null;
          clearTimeout(timer);
          err ? reject(err) : resolve();
        };
        activeReject = (err) => finish(err);
        const timer = setTimeout(() => finish(new Error('TTS chunk timeout')), 12000);
        audioStream.on('data', (c) => chunks.push(c));
        audioStream.on('end', () => finish());
        audioStream.on('close', () => finish(new Error('stream closed early')));
        audioStream.on('error', (e) => finish(e));
      });
      const buf = Buffer.concat(chunks);
      if (buf.length < 1000) throw new Error('Short TTS buffer');
      fs.writeFileSync(outPath, buf);
      try { tts.close(); } catch {}
      return;
    } catch (err) {
      activeReject = null;
      try { tts?.close(); } catch {}
      if (attempt === 45) {
        console.error(`[TTS FAIL] "${text.slice(0, 48)}..." -> ${err?.message || err}`);
        throw err;
      }
      await new Promise((r) => setTimeout(r, Math.min(1200, 600 + attempt * 80)));
    }
  }
}

async function synthTTS(text, outPath) {
  let spokenText = text
    .replace(/\bBl\.\s+/g, 'blessid ')
    .replace(/\bas\s+Blessed\b/g, 'as blessid')
    .replace(/\bBlessed(?=\s+(?:Sacrament|Virgin|Mother|Trinity|Host|Altar|Eucharist|Carlo|Fulton|Mary|Body|Blood|Imelda|Lambertini|Nicolas|Anne|Alexandrina|Maria))/gi, 'blessid');

  if (cfg.useMultilingualPronunciation) {
    spokenText = spokenText
      .replace(/\bLambertini\b/g, 'Lamberteeni')
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[—–]/g, ', ')
      .replace(/…/g, '...');
    if (Array.isArray(cfg.pronunciationMap)) {
      for (const [pat, rep] of cfg.pronunciationMap) {
        spokenText = spokenText.replace(new RegExp(pat, 'g'), rep);
      }
    }
  } else {
    spokenText = spokenText
      .replace(/\bLambertini\b/g, 'Lahm-behr-tee-nee')
      .replace(/\bBologna\b/g, 'Boh-lohn-yah')
      .replace(/\bVal di Pietra\b/g, 'Vahl dee Pyeh-trah')
      .replace(/\bMaddalena\b/g, 'Mah-dah-leh-nah')
    .replace(/\bBruges\b/g, 'Brouge')
    .replace(/\bBaylón\b/g, 'Bay-lone')
    .replace(/\bVillarreal\b/g, 'Vee-yah-ray-ahl')
    .replace(/\bFalconieri\b/g, 'Fahl-ko-nyeh-ree')
    .replace(/\bSantissima Annunziata\b/g, 'Sahn-tee-see-mah Ah-noon-tsee-ah-tah')
    .replace(/\bMuro Lucano\b/g, 'Moo-roh Loo-kah-noh')
    .replace(/\bLiguori\b/g, 'Lee-gwoh-ree')
    .replace(/\bMajella\b/g, 'Mah-yel-lah')
    .replace(/\bMaterdomini\b/g, 'Mah-tehr-doh-mee-nee')
    .replace(/\bEymard\b/g, 'Ay-mahr')
    .replace(/\bFourvière\b/g, 'Foor-vyehr')
    .replace(/\bMechtilde\b/g, 'Mek-til-deh')
    .replace(/\bTarcisius\b/g, 'Tahr-sish-us')
    .replace(/\bCallixtus\b/g, 'Kah-liks-tus')
    .replace(/\bValerian\b/g, 'Vah-leh-ree-an')
    .replace(/\bDamasus\b/g, 'Dah-mah-sus')
    .replace(/\bBagnoregio\b/g, 'Bahn-yoh-reh-joh')
    .replace(/\bBonaventure\b/g, 'Bon-ah-ven-chur')
    .replace(/\bGenoa\b/g, 'Jeh-noh-ah')
    .replace(/\bPammatone\b/g, 'Pahm-mah-toh-neh')
    .replace(/\bÁvila\b/g, 'Ah-vee-lah')
    .replace(/\bVianney\b/g, 'Vee-ah-nay')
    .replace(/\bCuré\b/g, 'Koo-ray')
    .replace(/\bArs\b/g, 'Ahr')
    .replace(/\bGalgani\b/g, 'Gahl-gah-nee')
    .replace(/\bLucca\b/g, 'Loo-kah')
    .replace(/\bFieschi\b/g, 'Fyeh-skee')
    .replace(/\bGiannini\b/g, 'Jah-nee-nee')
    .replace(/\bSigismondo\b/g, 'See-jeez-mohn-do')
    .replace(/\bPadre Pio\b/g, 'Pah-dreh Pee-oh')
    .replace(/\bPio\b/g, 'Pee-oh')
    .replace(/\bPietrelcina\b/g, 'Pyeh-trehl-chee-nah')
    .replace(/\bSan Giovanni Rotondo\b/g, 'Sahn Joh-vahn-nee Roh-tohn-doh')
    .replace(/\bGargano\b/g, 'Gahr-gah-noh')
    .replace(/\bPagani\b/g, 'Pah-gah-nee')
    .replace(/\bSant['’]Agata de['’] Goti\b/g, 'Sahnt Ah-gah-tah deh Goh-tee')
    .replace(/\bFoligno\b/g, 'Foh-leen-yoh')
    .replace(/\bUmbria\b/g, 'Oom-bree-ah')
    .replace(/\bArnaldo\b/g, 'Ahr-nahl-doh')
    .replace(/\bAssisi\b/g, 'Ah-see-zee')
    .replace(/\bde['’]\s*Pazzi\b/g, 'deh Paht-see')
    .replace(/\bPazzi\b/g, 'Paht-see')
    .replace(/\bSanta Maria degli Angeli\b/g, 'Sahn-tah Mah-ree-ah dehl-yee Ahn-jeh-lee')
    .replace(/\bThérèse\b/g, 'Teh-rehz')
    .replace(/\bLisieux\b/g, 'Lee-zyuh')
    .replace(/\bAlençon\b/g, 'Ah-lahn-sohn')
    .replace(/\bCittà di Castello\b/g, 'Chee-tah dee Kah-stehl-loh')
    .replace(/\bGiuliani\b/g, 'Joo-lee-ah-nee')
    .replace(/\bMercatello\b/g, 'Mehr-kah-tehl-loh')
    .replace(/\bNeri\b/g, 'Neh-ree')
    .replace(/\bQuarant['’]Ore\b/g, 'Kwah-rahnt Oh-reh')
    .replace(/\bChiesa Nuova\b/g, 'Kyeh-zah Nwoh-vah')
    .replace(/\bWartburg\b/g, 'Vahrt-boorg')
    .replace(/\bMarburg\b/g, 'Mahr-boorg')
    .replace(/\bEisenach\b/g, 'Eye-zeh-nahk')
    .replace(/\bThuringia\b/g, 'Thoo-rin-jee-ah')
    .replace(/\bValdocco\b/g, 'Vahl-dok-koh')
    .replace(/\bSavio\b/g, 'Sah-vyoh')
    .replace(/\bRiva di Chieri\b/g, 'Ree-vah dee Kyeh-ree')
    .replace(/\bMondonio\b/g, 'Mohn-doh-nyoh')
    .replace(/\bRiese\b/g, 'Ree-eh-zeh')
    .replace(/\bSarto\b/g, 'Sahr-toh')
    .replace(/\bQuam Singulari\b/g, 'Kwahm Sin-goo-lah-ree')
    .replace(/\bSacra Tridentina Synodus\b/g, 'Sah-krah Tree-dehn-tee-nah See-noh-doos')
    .replace(/\bNiepokalanów\b/g, 'Nyeh-poh-kah-lah-noof')
    .replace(/\bKolbe\b/g, 'Kohl-beh')
    .replace(/\bZduńska Wola\b/g, 'Zdoon-skah Voh-lah')
    .replace(/\bOświęcim\b/g, 'Osh-vyehn-cheem')
    .replace(/\bAcutis\b/g, 'Ah-koo-tis')
    .replace(/\bSanta Maria Maggiore\b/g, 'Sahn-tah Mah-ree-ah Mah-joh-reh')
    .replace(/\bSmyrna\b/g, 'Smur-nah')
    .replace(/\bTrajan\b/g, 'Tray-jan')
    .replace(/\bChrysostom\b/g, 'Criss-uh-stuhm')
    .replace(/\bFoucauld\b/g, 'Foo-koh')
    .replace(/\bBeni Abbès\b/g, 'Beh-nee Ah-behs')
    .replace(/\bTamanrasset\b/g, 'Tah-mahn-rah-seht')
    .replace(/\bTuareg\b/g, 'Twah-reg')
    .replace(/\bGonzález García\b/g, 'Gohn-zah-lez Gahr-see-ah')
    .replace(/\bPalomares del Río\b/g, 'Pah-loh-mah-rehs dehl Ree-oh')
    .replace(/\bPalencia\b/g, 'Pah-lehn-see-ah')
    .replace(/\bMálaga\b/g, 'Mah-lah-gah')
    .replace(/\bHuelva\b/g, 'Wehl-vah')
    .replace(/\bNirmal Hriday\b/g, 'Neer-mahl Hree-day')
    .replace(/\bTe Deum laudamus\b/gi, 'Tay Day-um loud-ah-moos')
    .replace(/\bTe Deum\b/gi, 'Tay Day-um')
    .replace(/\bNicetas\b/g, 'Niseetas')
    .replace(/\bRemesiana\b/g, 'Remesee-ahna')
    .replace(/\bEnchiridion Indulgentiarum\b/g, 'En-kye-rid-ee-un In-dool-jen-tsee-ah-room')
    .replace(/\bDacia\b/g, 'Daysha')
    .replace(/\bPoitiers\b/g, 'Pwah-tyay')
    .replace(/\bGermain Morin\b/g, 'Jehr-main Mor-an')
    .replace(/\bMystagogical\b/g, 'Miss-tah-goj-ih-kul')
    .replace(/\bCatecheses\b/g, 'Kat-eh-kee-seez')
    .replace(/\bRegius\b/g, 'Ree-jee-us')
    .replace(/\bDe Mysteriis\b/g, 'Day Miss-teh-ree-ees')
    .replace(/\bIrenaeus\b/g, 'Eye-reh-nay-us')
    .replace(/\bMar Saba\b/g, 'Mahr Sah-bah')
    .replace(/\bEphrem\b/g, 'Eff-rehm')
    .replace(/\bNisibis\b/g, 'Niss-ih-biss')
    .replace(/\bEdessa\b/g, 'Eh-dess-ah')
    .replace(/\bMolokai\b/g, 'Moh-loh-kye')
    .replace(/\bKalaupapa\b/g, 'Kah-low-pah-pah')
    .replace(/\bde Veuster\b/g, 'deh Voo-stehr')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[—–]/g, ', ')
    .replace(/…/g, '...')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  }
  const rawSentences = spokenText.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()).filter(Boolean) || [spokenText];
  const chunks = [];
  for (const s of rawSentences) {
    if (s.length <= 185) { chunks.push(s); continue; }
    const mid = Math.floor(s.length / 2);
    let best = -1, bestDist = 1e9;
    for (let i = 30; i < s.length - 30; i++) {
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

// 1. Sequential TTS narration across all 4 slides (avoids Edge TTS WebSocket collisions)
const meta = [];
for (const s of cfg.slides) {
  const rawMp3 = `${WORK}/tts_${s.id}.mp3`;
  if (!fs.existsSync(rawMp3) || fs.statSync(rawMp3).size < 1500) {
    await synthTTS(s.narration, rawMp3);
  }
  const speechDur = getDuration(rawMp3);
  const totalDur = Number((s.padBefore + speechDur + s.padAfter).toFixed(2));
  const padWav = `${WORK}/aud_${s.id}.wav`;
  execFileSync('ffmpeg', [
    '-y', '-i', rawMp3,
    '-af', `adelay=${Math.round(s.padBefore * 1000)}|${Math.round(s.padBefore * 1000)},apad`,
    '-t', String(totalDur), '-ar', '44100', '-ac', '2', padWav
  ], { stdio: 'ignore', timeout: 45000 });
  meta.push({ ...s, padWav, dur: totalDur });
}
console.log(`[${cfg.slug}] TTS done (${meta.length} slides) in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

// 2. Poster Cover (1080x1920) — exact Soul Sanctum template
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
  '-font', FONT_REG, '-pointsize', '25', '-kerning', '4.5', '-fill', '#d8b97a', '-annotate', '+0+108', cfg.seriesLabel || 'THE EUCHARISTIC MIRACLES OF THE WORLD',
  '-fill', 'rgba(212,178,112,0.55)', '-draw', 'rectangle 370,158 710,160',
  '-font', FONT_BOLD, '-pointsize', cfg.posterTitleSize || '84', '-kerning', '1', '-fill', '#ffffff', '-annotate', '+0+180', String(cfg.posterTitle || '').toUpperCase(),
  '-font', FONT_REG, '-pointsize', '30', '-kerning', '6', '-fill', '#e3c78a', '-annotate', '+0+312', cfg.posterSub,
  '-gravity', 'south',
  '(', '/app/applet/public/images/soul-sanctum-masthead-gold.png', '-resize', '310x', ')', '-geometry', '+0+78', '-compose', 'Over', '-composite',
  '-fill', 'rgba(212,178,112,0.55)', '-draw', 'rectangle 400,1782 680,1784',
  '-font', FONT_ITAL, '-pointsize', String(cfg.posterTagline.length > 50 ? 29 : cfg.posterTagline.length > 44 ? 32 : 36), '-kerning', '0.5', '-fill', '#f5efe0', '-annotate', '+0+184', cfg.posterTagline,
  '-quality', '92', posterOut
]);

// 3. Static 1080x1920 composited plates + ultra-fast sequential split fade/hold encoding (NO animation, NO Ken Burns, NO embers)
const FPS = '15';
const TS = '15360';
const encFlags = ['-r', FPS, '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'stillimage', '-crf', '23', '-g', '150', '-video_track_timescale', TS, '-threads', '2'];

const segPaths = [];
for (let idx = 0; idx < meta.length; idx++) {
  const m = meta[idx];
  const bgPath = `${WORK}/bg_${m.id}.jpg`;
  prepImage(m, bgPath, '1080x1920');
  const platePath = `${WORK}/plate_${m.id}.jpg`;
  const capWrapped = wrapText(m.caption, 42);
  const args = [
    bgPath,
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
    '-font', FONT_REG, '-pointsize', '20', '-kerning', '4.5', '-fill', 'rgba(216,185,122,0.85)', '-annotate', '+0+72', cfg.footerLabel || 'SOUL SANCTUM  •  THE EUCHARISTIC MIRACLES OF THE WORLD',
    '-fill', 'rgba(212,178,112,0.45)', '-draw', 'rectangle 420,1804 660,1806',
    '-font', FONT_ITAL, '-pointsize', '33', '-kerning', '0.4', '-fill', '#f6f0e2', '-annotate', '+0+156', capWrapped,
    '-quality', '94', platePath
  );
  execFileSync('convert', args);

  const fadeInDur = idx === 0 ? 0.8 : 0.6;
  const fadeOutDur = idx === meta.length - 1 ? 1.4 : 0.6;
  const holdDur = Math.max(0.5, Number((m.dur - fadeInDur - fadeOutDur).toFixed(2)));

  const segIn  = `${WORK}/seg_${m.id}_in.mp4`;
  const segMid = `${WORK}/seg_${m.id}_mid.mp4`;
  const segOut = `${WORK}/seg_${m.id}_out.mp4`;

  execFileSync('ffmpeg', [
    '-y', '-framerate', FPS, '-loop', '1', '-i', platePath,
    '-vf', `format=yuv420p,fade=t=in:st=0:d=${fadeInDur}`,
    '-t', String(fadeInDur), ...encFlags, segIn
  ], { stdio: 'ignore', timeout: 45000 });

  execFileSync('ffmpeg', [
    '-y', '-framerate', '2', '-loop', '1', '-i', platePath,
    '-vf', 'format=yuv420p',
    '-t', String(holdDur), ...encFlags, segMid
  ], { stdio: 'ignore', timeout: 45000 });

  execFileSync('ffmpeg', [
    '-y', '-framerate', FPS, '-loop', '1', '-i', platePath,
    '-vf', `format=yuv420p,fade=t=out:st=0:d=${fadeOutDur}`,
    '-t', String(fadeOutDur), ...encFlags, segOut
  ], { stdio: 'ignore', timeout: 45000 });

  segPaths.push(segIn, segMid, segOut);
}
console.log(`[${cfg.slug}] ${meta.length} static HD clips ready in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

// 4. Instant concat video + Broadcast-loud narration (-15 LUFS) + Classical Eucharistic Hymn (-32 LUFS) with closing swell
fs.writeFileSync(`${WORK}/vlist.txt`, segPaths.map((p) => `file '${p}'`).join('\n'));
fs.writeFileSync(`${WORK}/alist.txt`, meta.map((m) => `file '${m.padWav}'`).join('\n'));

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
const tmpMp4 = `${WORK}/final_${cfg.mp4Name}`;

const volExpr = `if(lt(t,${swellStart}),1,if(lt(t,${swellPeak}),1+2.2*((t-${swellStart})/${(swellPeak - swellStart).toFixed(2)}),3.2))`;

execFileSync('ffmpeg', [
  '-y', '-i', vAll, '-i', voiceAll, '-stream_loop', '-1', '-i', cfg.music,
  '-filter_complex',
  `[1:a]loudnorm=I=-15:TP=-1.5:LRA=9,aresample=44100[v1];[2:a]atrim=0:${totalDur.toFixed(2)},asetpts=PTS-STARTPTS,loudnorm=I=-32:TP=-6:LRA=11,volume='${volExpr}':eval=frame,afade=t=in:st=0:d=1.6,afade=t=out:st=${musFadeOut}:d=2.3:curve=hsin,aresample=44100[m1];[v1][m1]amix=inputs=2:duration=first:dropout_transition=2:normalize=0,alimiter=limit=0.95[aout]`,
  '-map', '0:v', '-map', '[aout]',
  '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart',
  tmpMp4
], { stdio: 'ignore', timeout: 90000 });
fs.copyFileSync(tmpMp4, `${finalMp4}.tmp`);
fs.renameSync(`${finalMp4}.tmp`, finalMp4);

const mins = Math.floor(totalDur / 60);
const secs = Math.round(totalDur % 60);
const durStr = `${mins}m ${String(secs).padStart(2, '0')}s`;
const mb = (fs.statSync(finalMp4).size / 1024 / 1024).toFixed(1);
console.log(`DONE ${cfg.slug} | duration=${totalDur.toFixed(2)}s (${durStr}) | size=${mb} MB | elapsed=${((Date.now() - t0) / 1000).toFixed(1)}s`);

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import {
  CATHOLIC_BIBLE_GUIDE_BOOKS,
  CANON_HISTORY_SECTIONS,
  FOUR_SENSES_OF_SCRIPTURE,
  SALVATION_HISTORY_ERAS,
  GUIDE_PAGE_LAYOUT,
  getBookStartPage,
  getSalvationEra,
} from '../src/data/bibleGuide/index.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const IMG_DIR = path.join(ROOT, 'public', 'images', 'bible-guide');
const WORDMARK_PATH = path.join(
  ROOT,
  'public',
  'images',
  'soul-sanctum-masthead-brown-gold.png'
);
const OUT_DIR = path.join(ROOT, 'public', 'downloads');
const OUT_PDF = path.join(OUT_DIR, 'Soul-Sanctum-Catholic-Bible-Guide.pdf');

fs.mkdirSync(OUT_DIR, { recursive: true });

// Letter size in points (612 x 792)
const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN_X = 40;
const CONTENT_W = PAGE_W - MARGIN_X * 2; // 532 pt

// Crisp White Archival Monograph Palette with Deep Espresso Brown Feature Panels
const C = {
  paper: '#FFFFFF',
  panel: '#F7F6F3',
  panelWarm: '#F8F4F1',
  panelBorder: '#DFDCD5',
  crimsonBorder: '#D8B7B4',
  darkBrown: '#3B2418',
  darkBrownBorder: '#6E4F37',
  darkBrownGold: '#E8CA8C',
  darkBrownRef: '#F4E5CA',
  crimson: '#7B1E24',
  crimsonDeep: '#5A1318',
  gold: '#9E7B3A',
  goldSoft: '#C5A971',
  ink: '#1C1917',
  inkSoft: '#332E29',
  muted: '#665D52',
  hairline: '#E2DDD4',
  white: '#FFFFFF',
};

const FONT_DIR = path.join(__dirname, 'fonts');
const FONTS = {
  serifBold: path.join(FONT_DIR, 'CormorantGaramond-700-normal.ttf'),
  serif: path.join(FONT_DIR, 'CormorantGaramond-500-normal.ttf'),
  serifItalic: path.join(FONT_DIR, 'CormorantGaramond-500-italic.ttf'),
  sansBold: path.join(FONT_DIR, 'PlusJakartaSans-700-normal.ttf'),
  sans: path.join(FONT_DIR, 'PlusJakartaSans-400-normal.ttf'),
  sansItalic: path.join(FONT_DIR, 'PlusJakartaSans-400-italic.ttf'),
  narrowBold: path.join(FONT_DIR, 'PlusJakartaSans-600-normal.ttf'),
};

function sanitizeText(str) {
  return String(str || '')
    .replace(/\u02B9|\u02BC|\u2018/g, '‘')
    .replace(/\u2019/g, '’')
    .replace(/\u201C/g, '“')
    .replace(/\u201D/g, '”')
    .replace(/\u2014/g, '—')
    .replace(/\u2013/g, '–')
    .replace(/\u2192/g, '»')
    .replace(/\u25AA/g, '•')
    .replace(/ᵃ/g, 'a');
}

function paintBackground(doc) {
  doc.save();
  doc.rect(0, 0, PAGE_W, PAGE_H).fill(C.paper);
  doc.restore();
}

function drawDoubleFrame(doc, inset = 22) {
  doc.save();
  doc
    .rect(inset, inset, PAGE_W - inset * 2, PAGE_H - inset * 2)
    .lineWidth(1.2)
    .strokeColor(C.gold)
    .stroke();
  doc
    .rect(inset + 4, inset + 4, PAGE_W - (inset + 4) * 2, PAGE_H - (inset + 4) * 2)
    .lineWidth(0.5)
    .strokeColor(C.crimson)
    .stroke();
  doc.restore();
}

function drawImageContain(doc, imgPath, x, y, boxW, boxH, border = true) {
  doc.save();
  doc.rect(x, y, boxW, boxH).fill('#F3F1EC');
  if (fs.existsSync(imgPath)) {
    try {
      const innerX = x + 2;
      const innerY = y + 2;
      const innerW = boxW - 4;
      const innerH = boxH - 4;
      doc.save();
      doc.rect(innerX, innerY, innerW, innerH).clip();
      const opened = doc.openImage(imgPath);
      const isPortrait = opened.height > opened.width * 1.05;
      doc.image(opened, innerX, innerY, {
        cover: [innerW, innerH],
        align: 'center',
        valign: isPortrait ? 'top' : 'center',
      });
      doc.restore();
    } catch (err) {
      console.warn(`Image embed warning (${imgPath}):`, err.message);
    }
  }
  if (border) {
    doc.rect(x, y, boxW, boxH).lineWidth(0.8).strokeColor(C.goldSoft).stroke();
  }
  doc.restore();
}

function fitFontSize(
  doc,
  text,
  width,
  maxHeight,
  fontName,
  startSize,
  minSize = 7.2,
  lineGap = 1.6
) {
  const clean = sanitizeText(text);
  let size = startSize;
  while (size > minSize) {
    doc.font(fontName).fontSize(size);
    const h = doc.heightOfString(clean, { width, lineGap });
    if (h <= maxHeight) return { size, height: h };
    size = Number((size - 0.25).toFixed(2));
  }
  doc.font(fontName).fontSize(minSize);
  return {
    size: minSize,
    height: doc.heightOfString(clean, { width, lineGap }),
  };
}

function drawFittedParagraph(
  doc,
  text,
  x,
  y,
  width,
  maxHeight,
  {
    font = 'serif',
    startSize = 9.3,
    minSize = 7.2,
    lineGap = 1.8,
    color = C.inkSoft,
    align = 'left',
  } = {}
) {
  const clean = sanitizeText(text);
  const { size, height } = fitFontSize(
    doc,
    clean,
    width,
    maxHeight,
    font,
    startSize,
    minSize,
    lineGap
  );
  doc
    .font(font)
    .fontSize(size)
    .fillColor(color)
    .text(clean, x, y, {
      width,
      height: maxHeight + 4,
      lineGap,
      align,
      ellipsis: true,
    });
  return Math.min(height, maxHeight);
}

function drawSectionLabel(doc, label, x, y, color = C.crimson) {
  doc
    .font('serifBold')
    .fontSize(9.8)
    .fillColor(color)
    .text(label.toUpperCase(), x, y, { characterSpacing: 0.5, lineBreak: false });
  return y + 13;
}

function drawStandardFooter(doc, pageNum, centerNote) {
  const y = PAGE_H - 36;
  doc.save();
  doc
    .moveTo(MARGIN_X, y - 6)
    .lineTo(PAGE_W - MARGIN_X, y - 6)
    .lineWidth(0.5)
    .strokeColor(C.hairline)
    .stroke();
  doc
    .font('narrowBold')
    .fontSize(7.5)
    .fillColor(C.muted)
    .text('THE CATHOLIC BIBLE GUIDE  ·  GENESIS TO REVELATION', MARGIN_X, y, {
      lineBreak: false,
    });
  if (centerNote) {
    doc
      .font('serifItalic')
      .fontSize(7.8)
      .fillColor(C.gold)
      .text(sanitizeText(centerNote), MARGIN_X, y - 0.5, {
        width: CONTENT_W,
        align: 'center',
        lineBreak: false,
      });
  }
  doc
    .font('sansBold')
    .fontSize(8)
    .fillColor(C.crimson)
    .text(`Page ${pageNum}`, MARGIN_X, y, {
      width: CONTENT_W,
      align: 'right',
      lineBreak: false,
    });
  doc.restore();
}

/**
 * Color-Coded Continuous Visual Genesis-to-Revelation Timeline Strip along the bottom of every book spread
 */
function drawBookTimelineFooter(doc, book, isSecondPage, pageNum) {
  const bandY = PAGE_H - 64;
  const bandH = 44;
  const era = getSalvationEra(book.timelinePeriod);

  doc.save();
  // Pure white timeline strip with solid colored double outline only
  doc
    .lineWidth(1.0)
    .rect(MARGIN_X, bandY, CONTENT_W, bandH)
    .fillAndStroke('#FFFFFF', era.borderColor);
  doc
    .lineWidth(0.55)
    .rect(MARGIN_X + 2.2, bandY + 2.2, CONTENT_W - 4.4, bandH - 4.4)
    .stroke(era.borderColor);

  // 12-Period Solid Color-Coded Segmented Timeline Bar (lowered baseline, taller current period, no center circle)
  const railX = MARGIN_X + 10;
  const railW = CONTENT_W - 20;
  const segGap = 2.5;
  const segW = (railW - segGap * 11) / 12;
  const segH = 4.6;
  const currentSegH = 9.2;
  const baseY = bandY + 14.4;

  SALVATION_HISTORY_ERAS.forEach((pEra, idx) => {
    const sx = railX + idx * (segW + segGap);
    const isCurrent = pEra.period === book.timelinePeriod;
    const h = isCurrent ? currentSegH : segH;
    const sy = baseY - h;
    doc
      .lineWidth(isCurrent ? 1.2 : 0.65)
      .rect(sx, sy, segW, h)
      .fillAndStroke(pEra.color, pEra.borderColor);
  });

  // Timeline details line with solid color-coded period badge
  const textY = bandY + 17.5;
  const badgeText = `PERIOD ${book.timelinePeriod}/12`;
  const badgeW = 54;
  doc
    .lineWidth(0.9)
    .rect(railX, textY - 1, badgeW, 10.5)
    .fillAndStroke(era.color, era.borderColor);
  doc
    .font('narrowBold')
    .fontSize(6.9)
    .fillColor(era.onColor)
    .text(badgeText, railX, textY + 0.8, {
      width: badgeW,
      align: 'center',
      lineBreak: false,
    });

  const leftLabel = isSecondPage
    ? `TIMELINE CONTINUES  ·  ${book.timelineEra.toUpperCase()}`
    : `${book.timelineEra.toUpperCase()} (${book.timelineDate})`;

  doc
    .font('narrowBold')
    .fontSize(7.4)
    .fillColor(C.ink)
    .text(sanitizeText(leftLabel), railX + badgeW + 6, textY + 0.5, {
      width: railW - badgeW - 68,
      lineBreak: false,
    });

  doc
    .font('sansBold')
    .fontSize(7.6)
    .fillColor(C.ink)
    .text(`p. ${pageNum} / ${GUIDE_PAGE_LAYOUT.totalPages}`, railX, textY + 0.2, {
      width: railW,
      align: 'right',
      lineBreak: false,
    });

  // Event / Next Book flow line
  const eventY = bandY + 29.5;
  const flowText = isSecondPage
    ? `Next on Timeline: ${book.timelineTransition}`
    : `${book.name} (${book.timelineDate}): ${book.timelineEvent}  —  continues p. ${pageNum + 1} →`;

  doc
    .font('serif')
    .fontSize(7.7)
    .fillColor(C.inkSoft)
    .text(sanitizeText(flowText), railX, eventY, {
      width: railW,
      height: 12,
      ellipsis: true,
      lineBreak: false,
    });

  doc.restore();
}

/* ============================================================================
 * PAGE 1: COVER PAGE
 * ========================================================================== */
function renderCoverPage(doc) {
  paintBackground(doc);
  drawDoubleFrame(doc, 22);

  // Subtle ornamental corner accents
  doc.save();
  for (const [cx, cy] of [
    [32, 32],
    [PAGE_W - 32, 32],
    [32, PAGE_H - 32],
    [PAGE_W - 32, PAGE_H - 32],
  ]) {
    doc.circle(cx, cy, 2.5).fill(C.gold);
  }
  doc.restore();

  // Top small-caps museum monograph kicker
  doc
    .font('narrowBold')
    .fontSize(9.5)
    .fillColor(C.crimson)
    .text(
      'AN ILLUSTRATED MONOGRAPH & COMPLETE 73-BOOK CANONICAL STUDY COMPANION',
      MARGIN_X,
      54,
      { width: CONTENT_W, align: 'center', characterSpacing: 1.4 }
    );

  // Gold horizontal rule with cross flourish
  doc
    .moveTo(MARGIN_X + 110, 74)
    .lineTo(PAGE_W - MARGIN_X - 110, 74)
    .lineWidth(0.8)
    .strokeColor(C.gold)
    .stroke();

  // Main monumental title
  doc
    .font('serifBold')
    .fontSize(38)
    .fillColor(C.ink)
    .text('The Catholic', MARGIN_X, 90, { width: CONTENT_W, align: 'center' });
  doc
    .font('serifBold')
    .fontSize(38)
    .fillColor(C.crimson)
    .text('Bible Guide', MARGIN_X, 134, { width: CONTENT_W, align: 'center' });

  doc
    .font('serifItalic')
    .fontSize(13.5)
    .fillColor(C.muted)
    .text(
      'From Genesis to Revelation — All 73 Books of Sacred Scripture',
      MARGIN_X,
      188,
      { width: CONTENT_W, align: 'center' }
    );

  // Framed cover museum plate
  const imgX = MARGIN_X + 36;
  const imgW = CONTENT_W - 72;
  const imgY = 224;
  const imgH = 290;
  drawImageContain(
    doc,
    path.join(IMG_DIR, 'cover-sanctuary.jpg'),
    imgX,
    imgY,
    imgW,
    imgH,
    true
  );

  doc
    .font('serifBold')
    .fontSize(9.2)
    .fillColor(C.ink)
    .text(
      'Jesus Expounding the Scriptures at Emmaus (Luke 24:25–27)',
      imgX,
      imgY + imgH + 6,
      { width: imgW, align: 'center' }
    );
  doc
    .font('serif')
    .fontSize(7.9)
    .fillColor(C.muted)
    .text(
      'The risen Christ points with his scarred hand across the scrolls of Moses and the Prophets as Cleopas and his companion listen with burning hearts along the road to Emmaus.',
      imgX,
      imgY + imgH + 19,
      { width: imgW, align: 'center', lineGap: 1.2 }
    );

  // Curatorial dossier band
  const boxY = 554;
  doc
    .rect(MARGIN_X + 16, boxY, CONTENT_W - 32, 92)
    .fillAndStroke(C.panel, C.panelBorder);

  const cols = [
    ['73 BOOKS', '46 Old Testament\n27 New Testament'],
    ['CANON HISTORY', 'Septuagint, Rome 382,\nCarthage & Trent'],
    ['2 PAGES / BOOK', 'Art, Exegesis, Dogma,\nTypology & Summary'],
    ['FULL TIMELINE', 'Continuous Genesis to\nRevelation Chronicle'],
  ];
  const colW = (CONTENT_W - 32) / 4;
  cols.forEach(([head, sub], i) => {
    const cx = MARGIN_X + 16 + i * colW;
    if (i > 0) {
      doc
        .moveTo(cx, boxY + 14)
        .lineTo(cx, boxY + 78)
        .lineWidth(0.5)
        .strokeColor(C.hairline)
        .stroke();
    }
    doc
      .font('narrowBold')
      .fontSize(9.5)
      .fillColor(C.crimson)
      .text(head, cx + 6, boxY + 18, {
        width: colW - 12,
        align: 'center',
        characterSpacing: 0.7,
      });
    doc
      .font('serif')
      .fontSize(8.6)
      .fillColor(C.inkSoft)
      .text(sub, cx + 6, boxY + 37, {
        width: colW - 12,
        align: 'center',
        lineGap: 2.5,
      });
  });

  // Closing scriptural epigraph on cover
  doc
    .font('serifItalic')
    .fontSize(10.5)
    .fillColor(C.inkSoft)
    .text(
      '“Your word is a lamp for my feet, a light for my path.”  — Psalm 119:105',
      MARGIN_X,
      674,
      { width: CONTENT_W, align: 'center' }
    );

  doc
    .font('narrowBold')
    .fontSize(7.2)
    .fillColor(C.gold)
    .text(
      'ILLUSTRATED WITH MUSEUM PAINTINGS · CLASSICAL SCULPTURES · ANCIENT MANUSCRIPTS · HOLY LAND ARCHITECTURE',
      MARGIN_X,
      714,
      { width: CONTENT_W, align: 'center', characterSpacing: 0.55 }
    );
}

/* ============================================================================
 * PAGES 2–3: COMPLETE TABLE OF CONTENTS
 * ========================================================================== */
function renderTocPages(doc) {
  // PAGE 2: Front Matter + Old Testament (46 Books)
  doc.addPage();
  paintBackground(doc);

  doc
    .font('narrowBold')
    .fontSize(8.5)
    .fillColor(C.gold)
    .text('CANONICAL CONTENTS  ·  PART I', MARGIN_X, 38, {
      characterSpacing: 1.2,
    });
  doc
    .font('serifBold')
    .fontSize(22)
    .fillColor(C.ink)
    .text('Table of Contents', MARGIN_X, 50);
  doc
    .moveTo(MARGIN_X, 80)
    .lineTo(PAGE_W - MARGIN_X, 80)
    .lineWidth(1)
    .strokeColor(C.crimson)
    .stroke();

  // Front matter strip
  doc
    .rect(MARGIN_X, 90, CONTENT_W, 56)
    .fillAndStroke(C.panel, C.panelBorder);
  const frontItems = [
    ['History of the Catholic Canon of Scriptures (Four Illustrated Essays & Four Senses)', 'pp. 4–7'],
    ['Master Salvation History Timeline: Twelve Periods from Creation to New Jerusalem', 'pp. 8–9'],
  ];
  frontItems.forEach(([label, pg], idx) => {
    const ry = 101 + idx * 20;
    doc.font('serifBold').fontSize(9).fillColor(C.ink).text(label, MARGIN_X + 12, ry);
    doc
      .font('sansBold')
      .fontSize(8.8)
      .fillColor(C.crimson)
      .text(pg, MARGIN_X + 12, ry, { width: CONTENT_W - 24, align: 'right' });
  });

  // Old Testament Header
  doc
    .font('serifBold')
    .fontSize(13)
    .fillColor(C.crimson)
    .text('The Old Testament  (46 Canonical Books)', MARGIN_X, 160);
  doc
    .font('serifItalic')
    .fontSize(8.2)
    .fillColor(C.muted)
    .text(
      'Books marked with [D] are the 7 Deuterocanonical Books received through the Septuagint and Councils of Rome (382), Hippo, Carthage & Trent.',
      MARGIN_X,
      178,
      { width: CONTENT_W }
    );

  const otBooks = CATHOLIC_BIBLE_GUIDE_BOOKS.filter(
    (b) => b.testament === 'Old Testament'
  );
  const leftOt = otBooks.slice(0, 23);
  const rightOt = otBooks.slice(23);
  const colW = (CONTENT_W - 24) / 2;

  const drawTocCol = (books, startX, startY) => {
    let y = startY;
    let lastSec = '';
    for (const b of books) {
      if (b.section !== lastSec) {
        lastSec = b.section;
        y += 4;
        doc
          .font('narrowBold')
          .fontSize(7.6)
          .fillColor(C.gold)
          .text(b.section.toUpperCase(), startX, y, { characterSpacing: 0.9 });
        y += 11.5;
      }
      const p1 = getBookStartPage(b.order);
      const p2 = p1 + 1;
      const numStr = String(b.order).padStart(2, '0');
      const titleStr = `${numStr}.  ${b.name}${b.isDeuterocanonical ? '  [D]' : ''}`;
      doc
        .font(b.isDeuterocanonical ? 'serifBold' : 'serif')
        .fontSize(8.7)
        .fillColor(b.isDeuterocanonical ? C.crimson : C.ink)
        .text(titleStr, startX, y, { width: colW - 56, lineBreak: false });
      doc
        .font('sans')
        .fontSize(8.1)
        .fillColor(C.muted)
        .text(`pp. ${p1}–${p2}`, startX, y + 0.5, {
          width: colW,
          align: 'right',
          lineBreak: false,
        });
      y += 18.2;
    }
  };

  drawTocCol(leftOt, MARGIN_X, 198);
  doc
    .moveTo(MARGIN_X + colW + 12, 200)
    .lineTo(MARGIN_X + colW + 12, 728)
    .lineWidth(0.5)
    .strokeColor(C.hairline)
    .stroke();
  drawTocCol(rightOt, MARGIN_X + colW + 24, 198);

  drawStandardFooter(doc, 2, 'Old Testament Canonical Index');

  // PAGE 3: New Testament (27 Books) + How to Use This Guide
  doc.addPage();
  paintBackground(doc);

  doc
    .font('narrowBold')
    .fontSize(8.5)
    .fillColor(C.gold)
    .text('CANONICAL CONTENTS  ·  PART II', MARGIN_X, 38, {
      characterSpacing: 1.2,
    });
  doc
    .font('serifBold')
    .fontSize(22)
    .fillColor(C.ink)
    .text('The New Testament & Guide Key', MARGIN_X, 50);
  doc
    .moveTo(MARGIN_X, 80)
    .lineTo(PAGE_W - MARGIN_X, 80)
    .lineWidth(1)
    .strokeColor(C.crimson)
    .stroke();

  doc
    .font('serifBold')
    .fontSize(13)
    .fillColor(C.crimson)
    .text('The New Testament  (27 Canonical Books)', MARGIN_X, 94);

  const ntBooks = CATHOLIC_BIBLE_GUIDE_BOOKS.filter(
    (b) => b.testament === 'New Testament'
  );
  const leftNt = ntBooks.slice(0, 14);
  const rightNt = ntBooks.slice(14);

  drawTocCol(leftNt, MARGIN_X, 118);
  doc
    .moveTo(MARGIN_X + colW + 12, 120)
    .lineTo(MARGIN_X + colW + 12, 465)
    .lineWidth(0.5)
    .strokeColor(C.hairline)
    .stroke();
  drawTocCol(rightNt, MARGIN_X + colW + 24, 118);

  // Colophon entry
  doc
    .rect(MARGIN_X, 476, CONTENT_W, 28)
    .fillAndStroke(C.panel, C.panelBorder);
  doc
    .font('serifBold')
    .fontSize(9.2)
    .fillColor(C.ink)
    .text('Final Archival Colophon & Publisher Wordmark', MARGIN_X + 12, 485);
  doc
    .font('sansBold')
    .fontSize(8.8)
    .fillColor(C.crimson)
    .text(`p. ${GUIDE_PAGE_LAYOUT.finalWordmarkPage}`, MARGIN_X + 12, 485, {
      width: CONTENT_W - 24,
      align: 'right',
    });

  // Curatorial Reader's Key Box
  const keyY = 524;
  doc
    .rect(MARGIN_X, keyY, CONTENT_W, 206)
    .fillAndStroke(C.panelWarm, C.crimsonBorder);
  doc
    .font('narrowBold')
    .fontSize(8.8)
    .fillColor(C.crimson)
    .text('HOW EACH TWO-PAGE BOOK SPREAD IS CRAFTED', MARGIN_X + 16, keyY + 14, {
      characterSpacing: 1,
    });

  const leftGuide = [
    '• Real Museum Plate: Every book opens with an authentic museum painting, classical sculpture, cathedral, Holy Land site, or ancient manuscript.',
    '• Bibliographic Dossier: Authorship, historical date of composition, canonical section, Latin title, and a central Scriptural quotation.',
    '• Summary & Main Message: Clear synthesis of the narrative arc and enduring spiritual thesis of the book.',
    '• Main Characters & Major Chapters: Quick-reference directory of pivotal people and landmark chapters.',
  ];
  const rightGuide = [
    '• Points to Jesus & New Testament Use: Typology, prophecy, and how Christ and the Apostles cite and fulfill the book.',
    '• Difficult Passages & Catholic Exegesis: Honest, faithful Catholic answers to challenging verses using the Fathers and Catechism.',
    '• Catholic Beliefs, Sacraments, and Dogmas Supported: Exact Scriptural foundations for the Eucharist, Papacy, Marian dogmas, Sacraments, and Purgatory.',
    '• Continuous Genesis→Revelation Timeline: Running along the foot of every single book page, linking salvation history page by page.',
  ];

  let gy = keyY + 34;
  for (const line of leftGuide) {
    const h = drawFittedParagraph(doc, line, MARGIN_X + 16, gy, colW - 8, 42, {
      font: 'serif',
      startSize: 8.4,
      minSize: 7.5,
      lineGap: 1.6,
    });
    gy += h + 6;
  }
  gy = keyY + 34;
  for (const line of rightGuide) {
    const h = drawFittedParagraph(
      doc,
      line,
      MARGIN_X + colW + 24,
      gy,
      colW - 14,
      42,
      {
        font: 'serif',
        startSize: 8.4,
        minSize: 7.5,
        lineGap: 1.6,
      }
    );
    gy += h + 6;
  }

  drawStandardFooter(doc, 3, 'New Testament Index & Reader’s Guide');
}

/* ============================================================================
 * PAGES 4–7: HISTORY OF THE CATHOLIC CANON OF SCRIPTURES
 * ========================================================================== */
function renderCanonHistoryPages(doc) {
  CANON_HISTORY_SECTIONS.forEach((sec, idx) => {
    const pageNum = GUIDE_PAGE_LAYOUT.canonHistoryStartPage + idx;
    doc.addPage();
    paintBackground(doc);

    doc
      .font('narrowBold')
      .fontSize(8.2)
      .fillColor(C.crimson)
      .text(
        `HISTORY OF THE CATHOLIC CANON OF SCRIPTURES  ·  PART ${sec.number} OF IV  ·  ${sec.period.toUpperCase()}`,
        MARGIN_X,
        36,
        { characterSpacing: 0.9 }
      );
    doc
      .moveTo(MARGIN_X, 50)
      .lineTo(PAGE_W - MARGIN_X, 50)
      .lineWidth(0.8)
      .strokeColor(C.gold)
      .stroke();

    const cleanTitle = sanitizeText(sec.title);
    doc.font('serifBold').fontSize(18.5).fillColor(C.ink);
    const titleH = doc.heightOfString(cleanTitle, { width: CONTENT_W });
    doc.text(cleanTitle, MARGIN_X, 56, { width: CONTENT_W });

    const subY = 56 + titleH + 4;
    const cleanSub = sanitizeText(sec.subtitle);
    doc.font('serifItalic').fontSize(10.2).fillColor(C.muted);
    const subH = doc.heightOfString(cleanSub, { width: CONTENT_W });
    doc.text(cleanSub, MARGIN_X, subY, { width: CONTENT_W });

    // Framed museum plate
    const plateY = subY + subH + 10;
    const plateH = idx === 3 ? 156 : 198;
    drawImageContain(
      doc,
      path.join(IMG_DIR, `${sec.imageSlug}.jpg`),
      MARGIN_X,
      plateY,
      CONTENT_W,
      plateH,
      true
    );
    const capTitle = sanitizeText(sec.imageTitle);
    const capBody = sanitizeText(sec.imageAttribution);
    doc.font('serifBold').fontSize(8.2).fillColor(C.ink);
    const capTitleH = doc.heightOfString(capTitle, { width: CONTENT_W });
    doc.text(capTitle, MARGIN_X, plateY + plateH + 4, {
      width: CONTENT_W,
      align: 'center',
    });
    doc.font('serif').fontSize(7.6).fillColor(C.muted);
    const capBodyH = doc.heightOfString(capBody, { width: CONTENT_W });
    doc.text(capBody, MARGIN_X, plateY + plateH + 5 + capTitleH, {
      width: CONTENT_W,
      align: 'center',
    });
    const capH = capTitleH + capBodyH + 2;

    // Body prose paragraphs
    let curY = plateY + plateH + capH + 12;
    const maxBodyBottom = idx === 3 ? 526 : 636;
    const availPerPara = (maxBodyBottom - curY - 14) / sec.body.length;

    for (const para of sec.body) {
      const h = drawFittedParagraph(doc, para, MARGIN_X, curY, CONTENT_W, availPerPara + 10, {
        font: 'serif',
        startSize: idx === 3 ? 8.9 : 9.7,
        minSize: 7.8,
        lineGap: 2.0,
        color: C.inkSoft,
        align: 'justify',
      });
      curY += h + 8;
    }

    // Historical Archive Note (plain unboxed prose, no container)
    const factY = idx === 3 ? 532 : Math.max(curY + 6, 646);
    const factH = idx === 3 ? 62 : 76;
    doc
      .font('narrowBold')
      .fontSize(7.8)
      .fillColor(C.crimson)
      .text('HISTORICAL ARCHIVE NOTE', MARGIN_X, factY, {
        characterSpacing: 0.9,
      });
    drawFittedParagraph(
      doc,
      sec.keyFact,
      MARGIN_X,
      factY + 12,
      CONTENT_W,
      factH - 14,
      {
        font: 'serifItalic',
        startSize: 9.0,
        minSize: 7.8,
        lineGap: 1.7,
        color: C.ink,
      }
    );

    // On Page 7 (Part IV), include the 4 Senses of Scripture 2x2 grid
    if (idx === 3) {
      const gridY = 600;
      doc
        .font('narrowBold')
        .fontSize(8.2)
        .fillColor(C.gold)
        .text(
          'HOW CATHOLICS READ SACRED SCRIPTURE: THE FOUR SENSES (CCC 115–119)',
          MARGIN_X,
          gridY,
          { characterSpacing: 0.8 }
        );
      const cellW = (CONTENT_W - 12) / 2;
      const cellH = 62;
      FOUR_SENSES_OF_SCRIPTURE.forEach((sense, sIdx) => {
        const col = sIdx % 2;
        const row = Math.floor(sIdx / 2);
        const cx = MARGIN_X + col * (cellW + 12);
        const cy = gridY + 14 + row * (cellH + 8);
        doc.rect(cx, cy, cellW, cellH).fillAndStroke(C.panel, C.panelBorder);
        doc
          .font('serifBold')
          .fontSize(8.5)
          .fillColor(C.crimson)
          .text(`${sense.name} `, cx + 8, cy + 6, { continued: true })
          .font('serifItalic')
          .fontSize(7.6)
          .fillColor(C.muted)
          .text(`(${sense.latin})`);
        drawFittedParagraph(doc, sense.summary, cx + 8, cy + 19, cellW - 16, cellH - 23, {
          font: 'serif',
          startSize: 7.8,
          minSize: 7.0,
          lineGap: 1.3,
          color: C.inkSoft,
        });
      });
    }

    drawStandardFooter(doc, pageNum, `History of the Catholic Canon · Part ${sec.number}`);
  });
}

/* ============================================================================
 * PAGES 8–9: MASTER SALVATION HISTORY TIMELINE (12 PERIODS)
 * ========================================================================== */
function renderMasterTimelinePages(doc) {
  const halves = [
    {
      pageNum: GUIDE_PAGE_LAYOUT.masterTimelineStartPage,
      subtitle: 'Periods I – VI: From Creation to the Royal Kingdom of David & Solomon',
      eras: SALVATION_HISTORY_ERAS.slice(0, 6),
    },
    {
      pageNum: GUIDE_PAGE_LAYOUT.masterTimelineEndPage,
      subtitle: 'Periods VII – XII: From the Divided Kingdom to Christ & the New Jerusalem',
      eras: SALVATION_HISTORY_ERAS.slice(6, 12),
    },
  ];

  halves.forEach((half, hIdx) => {
    doc.addPage();
    paintBackground(doc);

    doc
      .font('narrowBold')
      .fontSize(8.2)
      .fillColor(C.crimson)
      .text(
        `MASTER SALVATION HISTORY TIMELINE  ·  GENESIS TO REVELATION  ·  PART ${hIdx + 1} OF 2`,
        MARGIN_X,
        36,
        { characterSpacing: 0.9 }
      );
    doc
      .font('serifBold')
      .fontSize(20)
      .fillColor(C.ink)
      .text('The Twelve Periods of Salvation History', MARGIN_X, 50);
    doc
      .font('serifItalic')
      .fontSize(10)
      .fillColor(C.muted)
      .text(half.subtitle, MARGIN_X, 76);
    doc
      .moveTo(MARGIN_X, 94)
      .lineTo(PAGE_W - MARGIN_X, 94)
      .lineWidth(0.9)
      .strokeColor(C.gold)
      .stroke();

    // Compact 12-Period Solid Color-Coded Legend Bar
    const legY = 98;
    const legGap = 3;
    const legW = (CONTENT_W - legGap * 11) / 12;
    SALVATION_HISTORY_ERAS.forEach((pEra) => {
      const i = pEra.period - 1;
      const lx = MARGIN_X + i * (legW + legGap);
      const onThisPage = half.eras.some((e) => e.period === pEra.period);
      doc
        .lineWidth(onThisPage ? 1.3 : 0.8)
        .rect(lx, legY, legW, 10)
        .fillAndStroke(pEra.color, pEra.borderColor);
      doc
        .font('sansBold')
        .fontSize(6.2)
        .fillColor(pEra.onColor)
        .text(String(pEra.period).padStart(2, '0'), lx, legY + 1.8, {
          width: legW,
          align: 'center',
          lineBreak: false,
        });
    });

    // Vertical timeline spine (color-coded numbered medallions)
    const spineX = MARGIN_X + 22;
    const startY = 120;
    const cardH = 94;
    const gap = 10;

    half.eras.forEach((era, idx) => {
      const cy = startY + idx * (cardH + gap);

      // Spine connector line in era's outline color
      if (idx < half.eras.length - 1) {
        doc
          .moveTo(spineX, cy + 28)
          .lineTo(spineX, cy + cardH + gap + 28)
          .lineWidth(1.5)
          .strokeColor(era.borderColor)
          .stroke();
      }

      // Color-coded numbered medallion with crisp inner ring
      doc
        .lineWidth(1.5)
        .circle(spineX, cy + 28, 14.5)
        .fillAndStroke(era.color, era.borderColor);
      doc
        .lineWidth(0.6)
        .circle(spineX, cy + 28, 11.8)
        .stroke(era.color === '#FFFFFF' ? era.borderColor : era.onColor);
      doc
        .font('sansBold')
        .fontSize(9.5)
        .fillColor(era.onColor)
        .text(String(era.period).padStart(2, '0'), spineX - 14, cy + 23.2, {
          width: 28,
          align: 'center',
        });

      // Horizontal connector line in era's outline color
      doc
        .moveTo(spineX + 14.5, cy + 28)
        .lineTo(spineX + 28, cy + 28)
        .lineWidth(1.3)
        .strokeColor(era.borderColor)
        .stroke();

      // Pure white era card with solid architectural double outline in era.borderColor
      const bx = spineX + 28;
      const bw = CONTENT_W - (bx - MARGIN_X);
      doc
        .lineWidth(1.4)
        .rect(bx, cy, bw, cardH)
        .fillAndStroke('#FFFFFF', era.borderColor);
      doc
        .lineWidth(0.6)
        .rect(bx + 3, cy + 3, bw - 6, cardH - 6)
        .stroke(era.borderColor);

      doc
        .font('serifBold')
        .fontSize(12.2)
        .fillColor(C.ink)
        .text(`${era.period}. ${era.name}`, bx + 14, cy + 9, {
          width: bw - 145,
        });
      doc
        .font('sansBold')
        .fontSize(8.0)
        .fillColor(C.inkSoft)
        .text(sanitizeText(era.dateRange), bx + 14, cy + 11, {
          width: bw - 28,
          align: 'right',
        });

      const metaText = sanitizeText(
        `BOOKS: ${era.booksRange}  ·  MEDIATOR: ${era.covenantMediator}`
      );
      doc.font('narrowBold').fontSize(6.6).fillColor(C.muted);
      const metaH = doc.heightOfString(metaText, { width: bw - 28 });
      doc.text(metaText, bx + 14, cy + 25.5, { width: bw - 28 });

      const sumTop = cy + 25.5 + metaH + 3.5;
      const sumAvail = Math.max(22, cy + 72 - sumTop);
      drawFittedParagraph(doc, era.summary, bx + 14, sumTop, bw - 28, sumAvail, {
        font: 'serif',
        startSize: 9.6,
        minSize: 8.1,
        lineGap: 1.4,
        color: C.inkSoft,
      });

      // Subtle hairline separating milestone line
      doc
        .moveTo(bx + 14, cy + 73.5)
        .lineTo(bx + bw - 14, cy + 73.5)
        .lineWidth(0.4)
        .strokeColor(C.hairline)
        .stroke();

      doc
        .font('serif')
        .fontSize(8.8)
        .fillColor(C.ink)
        .text(
          sanitizeText(`Milestone: ${era.keyMilestone}`),
          bx + 14,
          cy + 77,
          { width: bw - 28, ellipsis: true, lineBreak: false }
        );
    });

    drawStandardFooter(
      doc,
      half.pageNum,
      hIdx === 0
        ? 'Timeline continues across every book spread →'
        : '73 Canonical Books begin on p. 10 → Genesis'
    );
  });
}

/* ============================================================================
 * PAGES 10–155: EXACTLY TWO PAGES FOR EACH OF THE 73 CATHOLIC BOOKS
 * ========================================================================== */
function renderBookSpread(doc, book) {
  const p1 = getBookStartPage(book.order);
  const p2 = p1 + 1;

  // =========================================================================
  // PAGE A (LEFT / PAGE 1 OF BOOK): Image, Dossier, Quote, Summary, Message, Characters & Chapters
  // =========================================================================
  doc.addPage();
  paintBackground(doc);

  // Top Header Strip
  const kicker = `BOOK ${String(book.order).padStart(2, '0')} OF 73  ·  ${book.testament.toUpperCase()}  ·  ${book.section.toUpperCase()}${
    book.isDeuterocanonical ? '  ·  DEUTEROCANONICAL' : ''
  }`;
  doc
    .font('narrowBold')
    .fontSize(7.8)
    .fillColor(book.isDeuterocanonical ? C.gold : C.crimson)
    .text(kicker, MARGIN_X, 32, { characterSpacing: 0.85, lineBreak: false });

  doc
    .font('serifItalic')
    .fontSize(8.5)
    .fillColor(C.muted)
    .text(
      `${book.latinName}  ·  ${book.chaptersCount} ${
        book.chaptersCount === 1 ? 'Chapter' : 'Chapters'
      }`,
      MARGIN_X,
      31.5,
      { width: CONTENT_W, align: 'right', lineBreak: false }
    );

  // Title Row
  doc
    .font('serifBold')
    .fontSize(26.5)
    .fillColor(C.ink)
    .text(book.name, MARGIN_X, 43, { lineBreak: false });

  doc
    .moveTo(MARGIN_X, 77)
    .lineTo(PAGE_W - MARGIN_X, 77)
    .lineWidth(1.2)
    .strokeColor(C.crimson)
    .stroke();
  doc
    .moveTo(MARGIN_X, 79.5)
    .lineTo(PAGE_W - MARGIN_X, 79.5)
    .lineWidth(0.4)
    .strokeColor(C.gold)
    .stroke();

  // HERO ROW (Y = 88..294): Left Framed Plate + Right Dossier & Focal Quotation
  const heroY = 88;
  const imgW = 286;
  const imgH = 166;
  drawImageContain(
    doc,
    path.join(IMG_DIR, `${book.imageSlug}.jpg`),
    MARGIN_X,
    heroY,
    imgW,
    imgH,
    true
  );

  // Caption directly below plate: bold title + explanation of the biblical scene
  const capTitleY = heroY + imgH + 4;
  const capTitleH = drawFittedParagraph(
    doc,
    book.imageTitle,
    MARGIN_X,
    capTitleY,
    imgW,
    12,
    { font: 'serifBold', startSize: 7.8, minSize: 6.4, lineGap: 0.9, color: C.ink }
  );
  drawFittedParagraph(
    doc,
    book.imageAttribution,
    MARGIN_X,
    capTitleY + Math.max(9.5, capTitleH + 1),
    imgW,
    Math.max(16, 294 - (capTitleY + Math.max(9.5, capTitleH + 1))),
    { font: 'serif', startSize: 7.0, minSize: 5.8, lineGap: 1.0, color: C.muted }
  );

  // Right column dossier + focal quotation
  const rightX = MARGIN_X + imgW + 14;
  const rightW = CONTENT_W - imgW - 14; // 232 pt

  // Dossier box (Author + Date Written)
  const dossierH = 92;
  doc.rect(rightX, heroY, rightW, dossierH).fillAndStroke(C.panel, C.panelBorder);

  doc
    .font('narrowBold')
    .fontSize(7.2)
    .fillColor(C.crimson)
    .text('WHO WROTE THE BOOK', rightX + 9, heroY + 7, { characterSpacing: 0.7 });
  drawFittedParagraph(doc, book.author, rightX + 9, heroY + 17, rightW - 18, 28, {
    font: 'serif',
    startSize: 9.7,
    minSize: 8.0,
    lineGap: 1.1,
    color: C.ink,
  });

  doc
    .moveTo(rightX + 9, heroY + 48)
    .lineTo(rightX + rightW - 9, heroY + 48)
    .lineWidth(0.4)
    .strokeColor(C.hairline)
    .stroke();

  doc
    .font('narrowBold')
    .fontSize(7.2)
    .fillColor(C.crimson)
    .text('WHEN IT WAS WRITTEN', rightX + 9, heroY + 53, { characterSpacing: 0.7 });
  drawFittedParagraph(
    doc,
    book.dateWritten,
    rightX + 9,
    heroY + 63,
    rightW - 18,
    26,
    {
      font: 'serif',
      startSize: 9.7,
      minSize: 8.0,
      lineGap: 1.1,
      color: C.ink,
    }
  );

  // Focal Quotation box directly below dossier — Dark Brown Container, White Sans-Serif Text
  const quoteY = heroY + dossierH + 8;
  const quoteH = 104;
  doc
    .rect(rightX, quoteY, rightW, quoteH)
    .fillAndStroke(C.darkBrown, C.darkBrownBorder);

  doc
    .font('sansBold')
    .fontSize(7.2)
    .fillColor(C.darkBrownGold)
    .text('KEY QUOTATION', rightX + 10, quoteY + 8, { characterSpacing: 0.85 });

  drawFittedParagraph(
    doc,
    `“${book.quotation.text}”`,
    rightX + 10,
    quoteY + 20,
    rightW - 20,
    64,
    {
      font: 'sans',
      startSize: 8.6,
      minSize: 7.1,
      lineGap: 1.6,
      color: C.white,
    }
  );

  doc
    .font('sansBold')
    .fontSize(7.6)
    .fillColor(C.darkBrownRef)
    .text(`— ${book.quotation.reference}`, rightX + 10, quoteY + quoteH - 15, {
      width: rightW - 20,
      align: 'right',
    });

  // SUMMARY OF THE BOOK (Y = 300..418)
  let curY = 302;
  curY = drawSectionLabel(doc, 'Summary of the Book', MARGIN_X, curY, C.crimson);
  const sumH = drawFittedParagraph(
    doc,
    book.summary,
    MARGIN_X,
    curY,
    CONTENT_W,
    108,
    {
      font: 'serif',
      startSize: 10.6,
      minSize: 8.8,
      lineGap: 1.7,
      color: C.inkSoft,
      align: 'justify',
    }
  );
  curY += sumH + 10;

  // MAIN MESSAGE BAND (Height = 58 pt)
  const msgY = Math.max(curY, 420);
  const msgH = 56;
  doc.rect(MARGIN_X, msgY, CONTENT_W, msgH).fillAndStroke(C.panel, C.goldSoft);
  doc
    .font('serifBold')
    .fontSize(9.2)
    .fillColor(C.gold)
    .text('THE MAIN MESSAGE', MARGIN_X + 12, msgY + 6, { characterSpacing: 0.5 });
  drawFittedParagraph(
    doc,
    book.mainMessage,
    MARGIN_X + 12,
    msgY + 19,
    CONTENT_W - 24,
    33,
    {
      font: 'serifBold',
      startSize: 10.4,
      minSize: 8.6,
      lineGap: 1.4,
      color: C.ink,
    }
  );

  // TWO-COLUMN BOTTOM SECTION (Y = 488..718): Main Characters | Major Chapters
  const colsY = msgY + msgH + 14;
  const colsMaxH = PAGE_H - 72 - colsY; // generous ~226 pt down to timeline strip
  const halfW = (CONTENT_W - 18) / 2;

  // Left: Main Characters
  let leftY = drawSectionLabel(doc, 'Main Characters', MARGIN_X, colsY, C.crimson);
  const charLines = book.mainCharacters.map((c) => `•  ${c}`).join('\n');
  drawFittedParagraph(
    doc,
    charLines,
    MARGIN_X,
    leftY + 2,
    halfW,
    colsMaxH - 16,
    {
      font: 'serif',
      startSize: 9.9,
      minSize: 8.2,
      lineGap: 2.6,
      color: C.inkSoft,
    }
  );

  // Center vertical divider
  doc
    .moveTo(MARGIN_X + halfW + 9, colsY)
    .lineTo(MARGIN_X + halfW + 9, PAGE_H - 74)
    .lineWidth(0.5)
    .strokeColor(C.hairline)
    .stroke();

  // Right: Major Chapters
  let rightY = drawSectionLabel(
    doc,
    'Major Chapters',
    MARGIN_X + halfW + 18,
    colsY,
    C.crimson
  );
  const chapLines = book.majorChapters.map((c) => `•  ${c}`).join('\n');
  drawFittedParagraph(
    doc,
    chapLines,
    MARGIN_X + halfW + 18,
    rightY + 2,
    halfW,
    colsMaxH - 16,
    {
      font: 'serif',
      startSize: 9.9,
      minSize: 8.2,
      lineGap: 2.6,
      color: C.inkSoft,
    }
  );

  drawBookTimelineFooter(doc, book, false, p1);

  // =========================================================================
  // PAGE B (RIGHT / PAGE 2 OF BOOK): Points to Jesus, NT Use, Difficult Passages, Dogma & Inspiration
  // =========================================================================
  doc.addPage();
  paintBackground(doc);

  // Running Header
  doc
    .font('narrowBold')
    .fontSize(8)
    .fillColor(C.crimson)
    .text(
      `BOOK ${String(book.order).padStart(2, '0')}  ·  ${book.name.toUpperCase()} (CONTINUED)`,
      MARGIN_X,
      32,
      { characterSpacing: 0.9, lineBreak: false }
    );
  doc
    .font('serifItalic')
    .fontSize(8.4)
    .fillColor(C.muted)
    .text(
      'Christological Fulfillment, Catholic Exegesis, Dogma & Inspiration',
      MARGIN_X,
      31.5,
      { width: CONTENT_W, align: 'right', lineBreak: false }
    );
  doc
    .moveTo(MARGIN_X, 46)
    .lineTo(PAGE_W - MARGIN_X, 46)
    .lineWidth(0.9)
    .strokeColor(C.gold)
    .stroke();

  // SECTION 1 (Y = 56..234): Two-Column Christological Grid
  const topY = 56;
  const topBoxH = 180;

  // Left card: How This Book Points to Jesus
  doc
    .rect(MARGIN_X, topY, halfW, topBoxH)
    .fillAndStroke(C.panel, C.panelBorder);
  doc
    .font('serifBold')
    .fontSize(9.0)
    .fillColor(C.crimson)
    .text('HOW THIS BOOK POINTS TO JESUS', MARGIN_X + 10, topY + 8, {
      characterSpacing: 0.4,
    });
  drawFittedParagraph(
    doc,
    book.pointsToJesus,
    MARGIN_X + 10,
    topY + 23,
    halfW - 20,
    topBoxH - 31,
    {
      font: 'serif',
      startSize: 10.6,
      minSize: 8.5,
      lineGap: 1.7,
      color: C.inkSoft,
      align: 'justify',
    }
  );

  // Right card: How This Book Is Used in the New Testament
  const ntColX = MARGIN_X + halfW + 18;
  doc
    .rect(ntColX, topY, halfW, topBoxH)
    .fillAndStroke(C.panel, C.panelBorder);
  doc
    .font('serifBold')
    .fontSize(8.4)
    .fillColor(C.gold)
    .text(
      book.testament === 'Old Testament'
        ? 'HOW THIS BOOK IS USED IN THE NEW TESTAMENT'
        : 'NEW TESTAMENT & LITURGICAL WITNESS',
      ntColX + 10,
      topY + 8.5,
      { characterSpacing: 0.25 }
    );
  drawFittedParagraph(
    doc,
    book.usedInNewTestament,
    ntColX + 10,
    topY + 23,
    halfW - 20,
    topBoxH - 31,
    {
      font: 'serif',
      startSize: 10.6,
      minSize: 8.5,
      lineGap: 1.7,
      color: C.inkSoft,
      align: 'justify',
    }
  );

  // SECTION 2 (Y = 248..410): Difficult Passages & Catholic Exegesis
  const diffY = 248;
  const diffH = 156;
  doc.rect(MARGIN_X, diffY, CONTENT_W, diffH).fillAndStroke(C.panel, C.panelBorder);
  doc
    .font('serifBold')
    .fontSize(9.2)
    .fillColor(C.crimson)
    .text(
      'DIFFICULT PASSAGES & HOW CATHOLIC EXEGESIS EXPLAINS THEM',
      MARGIN_X + 12,
      diffY + 8.5,
      { characterSpacing: 0.4 }
    );
  drawFittedParagraph(
    doc,
    book.difficultPassages,
    MARGIN_X + 12,
    diffY + 24,
    CONTENT_W - 24,
    diffH - 32,
    {
      font: 'serif',
      startSize: 10.7,
      minSize: 8.6,
      lineGap: 1.7,
      color: C.inkSoft,
      align: 'justify',
    }
  );

  // SECTION 3 (Y = 416..568): Catholic Beliefs & Dogmas Supported — Dark Brown Container
  const dogmaY = 416;
  const dogmaH = 152;
  doc
    .rect(MARGIN_X, dogmaY, CONTENT_W, dogmaH)
    .fillAndStroke(C.darkBrown, C.darkBrownBorder);
  doc
    .font('serifBold')
    .fontSize(9.2)
    .fillColor(C.darkBrownGold)
    .text(
      'CATHOLIC BELIEFS, SACRAMENTS, AND DOGMAS SUPPORTED',
      MARGIN_X + 12,
      dogmaY + 8.5,
      { characterSpacing: 0.4 }
    );
  drawFittedParagraph(
    doc,
    book.catholicBeliefsAndDogmas,
    MARGIN_X + 12,
    dogmaY + 24,
    CONTENT_W - 24,
    dogmaH - 32,
    {
      font: 'serif',
      startSize: 10.7,
      minSize: 8.6,
      lineGap: 1.7,
      color: C.white,
      align: 'justify',
    }
  );

  // SECTION 4 (Y = 580..716): Standalone Lines for Inspiration
  const inspY = 580;
  const inspH = 136;
  doc
    .rect(MARGIN_X, inspY, CONTENT_W, inspH)
    .fillAndStroke(C.white, C.goldSoft);
  doc
    .font('serifBold')
    .fontSize(9.2)
    .fillColor(C.gold)
    .text('STANDALONE LINES FOR INSPIRATION & MEDITATION', MARGIN_X + 12, inspY + 8, {
      characterSpacing: 0.45,
    });

  const slotH = (inspH - 28) / book.inspirationalLines.length;
  book.inspirationalLines.forEach((line, idx) => {
    const slotTop = inspY + 24 + idx * slotH;
    drawFittedParagraph(
      doc,
      line,
      MARGIN_X + 20,
      slotTop + 3,
      CONTENT_W - 36,
      slotH - 8,
      {
        font: 'serifItalic',
        startSize: 10.4,
        minSize: 8.4,
        lineGap: 1.4,
        color: C.ink,
      }
    );
    doc.save();
    doc.circle(MARGIN_X + 11, slotTop + 8.5, 2).fill(C.gold);
    doc.restore();
    if (idx < book.inspirationalLines.length - 1) {
      doc
        .moveTo(MARGIN_X + 16, slotTop + slotH - 2)
        .lineTo(PAGE_W - MARGIN_X - 16, slotTop + slotH - 2)
        .lineWidth(0.35)
        .strokeColor(C.hairline)
        .stroke();
    }
  });

  drawBookTimelineFooter(doc, book, true, p2);
}

/* ============================================================================
 * PAGE 156: DEDICATED FINAL COLOPHON PAGE WITH OFFICIAL SOUL SANCTUM WORDMARK
 * ========================================================================== */
function renderFinalWordmarkPage(doc) {
  doc.addPage();
  paintBackground(doc);
  drawDoubleFrame(doc, 24);

  // Top ornamental rule
  doc
    .font('narrowBold')
    .fontSize(9)
    .fillColor(C.gold)
    .text(
      'FINIS  ·  FROM GENESIS TO REVELATION  ·  ALL 73 BOOKS OF SACRED SCRIPTURE',
      MARGIN_X,
      86,
      { width: CONTENT_W, align: 'center', characterSpacing: 1.3 }
    );

  doc
    .moveTo(MARGIN_X + 140, 108)
    .lineTo(PAGE_W - MARGIN_X - 140, 108)
    .lineWidth(0.8)
    .strokeColor(C.crimson)
    .stroke();

  // Patristic Benediction
  doc
    .font('serifItalic')
    .fontSize(17)
    .fillColor(C.ink)
    .text('“Ignorance of Scripture is ignorance of Christ.”', MARGIN_X + 20, 148, {
      width: CONTENT_W - 40,
      align: 'center',
    });
  doc
    .font('narrowBold')
    .fontSize(8.8)
    .fillColor(C.crimson)
    .text('— SAINT JEROME, DOCTOR OF THE CHURCH (AD 347–420)', MARGIN_X, 180, {
      width: CONTENT_W,
      align: 'center',
      characterSpacing: 1,
    });

  // Archival Colophon paragraph
  doc
    .rect(MARGIN_X + 42, 224, CONTENT_W - 84, 174)
    .fillAndStroke(C.panel, C.panelBorder);
  doc
    .font('narrowBold')
    .fontSize(8.2)
    .fillColor(C.gold)
    .text('COLOPHON', MARGIN_X + 42, 240, {
      width: CONTENT_W - 84,
      align: 'center',
      characterSpacing: 1.4,
    });
  doc
    .font('serif')
    .fontSize(10.0)
    .fillColor(C.inkSoft)
    .text(
      'This complete illustrated Catholic Bible Guide encompasses the history of the 73-book Sacred Canon received from the Apostles through the Councils of Rome (382), Hippo (393), Carthage (397 & 419), Florence (1442), and Trent (1546), followed by two-page archival studies of all forty-six Old Testament books—including the seven Deuterocanonical Scriptures—and all twenty-seven New Testament books, united by a continuous salvation-history timeline from Creation to the New Jerusalem.',
      MARGIN_X + 64,
      262,
      {
        width: CONTENT_W - 128,
        align: 'center',
        lineGap: 3.1,
      }
    );

  // Official SOUL SANCTUM Wordmark prominently centered on the final page
  doc
    .moveTo(MARGIN_X + 120, 444)
    .lineTo(PAGE_W - MARGIN_X - 120, 444)
    .lineWidth(0.7)
    .strokeColor(C.gold)
    .stroke();

  if (fs.existsSync(WORDMARK_PATH)) {
    const wmW = 340;
    const wmX = (PAGE_W - wmW) / 2;
    doc.image(WORDMARK_PATH, wmX, 476, { width: wmW });
  } else {
    doc
      .font('serifBold')
      .fontSize(34)
      .fillColor(C.ink)
      .text('SOUL SANCTUM', MARGIN_X, 488, {
        width: CONTENT_W,
        align: 'center',
        characterSpacing: 4,
      });
  }

  doc
    .font('serifItalic')
    .fontSize(10.5)
    .fillColor(C.muted)
    .text(
      'Sacred Scripture · Liturgical Tradition · Catholic History & Devotion',
      MARGIN_X,
      542,
      { width: CONTENT_W, align: 'center' }
    );

  doc
    .moveTo(MARGIN_X + 120, 574)
    .lineTo(PAGE_W - MARGIN_X - 120, 574)
    .lineWidth(0.7)
    .strokeColor(C.gold)
    .stroke();

  // Final Doxology
  doc
    .font('serifBold')
    .fontSize(11)
    .fillColor(C.crimson)
    .text('AD MAIOREM DEI GLORIAM', MARGIN_X, 622, {
      width: CONTENT_W,
      align: 'center',
      characterSpacing: 1.8,
    });
  doc
    .font('serifItalic')
    .fontSize(9.5)
    .fillColor(C.muted)
    .text('“Amen! Come, Lord Jesus!”  (Revelation 22:20)', MARGIN_X, 646, {
      width: CONTENT_W,
      align: 'center',
    });

  doc
    .font('sans')
    .fontSize(8)
    .fillColor(C.muted)
    .text(`Page ${GUIDE_PAGE_LAYOUT.finalWordmarkPage} of ${GUIDE_PAGE_LAYOUT.totalPages}`, MARGIN_X, 720, {
      width: CONTENT_W,
      align: 'center',
    });
}

async function generatePdf() {
  if (CATHOLIC_BIBLE_GUIDE_BOOKS.length !== 73) {
    throw new Error(
      `Expected 73 Catholic Bible books, found ${CATHOLIC_BIBLE_GUIDE_BOOKS.length}`
    );
  }

  const doc = new PDFDocument({
    size: 'LETTER',
    margin: 0,
    bufferPages: true,
    compress: true,
    info: {
      Title: 'The Catholic Bible Guide: All 73 Books from Genesis to Revelation',
      Author: 'Soul Sanctum',
      Subject:
        'History of the Catholic Canon of Scriptures, Two-Page Illustrated Studies of All 73 Canonical Books, and Continuous Salvation History Timeline',
      Keywords:
        'Catholic Bible Guide, 73 Books, Deuterocanonical, Catholic Canon, Exegesis, Dogma, Timeline, Soul Sanctum',
      Creator: 'Soul Sanctum Editorial Press',
    },
  });

  // Register embedded TrueType fonts
  doc.registerFont('serifBold', FONTS.serifBold);
  doc.registerFont('serif', FONTS.serif);
  doc.registerFont('serifItalic', FONTS.serifItalic);
  doc.registerFont('sansBold', FONTS.sansBold);
  doc.registerFont('sans', FONTS.sans);
  doc.registerFont('sansItalic', FONTS.sansItalic);
  doc.registerFont('narrowBold', FONTS.narrowBold);

  const stream = fs.createWriteStream(OUT_PDF);
  doc.pipe(stream);

  renderCoverPage(doc);
  renderTocPages(doc);
  renderCanonHistoryPages(doc);
  renderMasterTimelinePages(doc);

  for (const book of CATHOLIC_BIBLE_GUIDE_BOOKS) {
    renderBookSpread(doc, book);
  }

  renderFinalWordmarkPage(doc);

  const range = doc.bufferedPageRange();
  console.log(
    `Generated PDF page count: ${range.count} (expected: ${GUIDE_PAGE_LAYOUT.totalPages})`
  );
  if (range.count !== GUIDE_PAGE_LAYOUT.totalPages) {
    throw new Error(
      `Page count mismatch! Got ${range.count}, expected ${GUIDE_PAGE_LAYOUT.totalPages}. Check for unintended auto-pagination!`
    );
  }

  doc.end();

  await new Promise((resolve, reject) => {
    stream.on('finish', resolve);
    stream.on('error', reject);
  });

  const stat = fs.statSync(OUT_PDF);
  console.log(
    `SUCCESS: ${OUT_PDF} (${(stat.size / (1024 * 1024)).toFixed(2)} MB, ${range.count} pages)`
  );
}

generatePdf().catch((err) => {
  console.error(err);
  process.exit(1);
});

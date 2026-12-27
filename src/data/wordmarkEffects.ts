import {
  RELIEF_WORDMARK_STYLES,
  ReliefDepthCategory,
  ReliefWordmarkId,
} from './wordmarkReliefDefs';

export type WordmarkEffectId =
  | 'classic'
  | 'gold-outer-glow'
  | 'celestial-cross-aura'
  | 'architectural-drop-shadow'
  | 'carved-letterpress'
  | 'gilded-manuscript-rim'
  | 'velvet-indigo-halo'
  | 'illuminated-brass-emboss'
  | 'basilica-marble-reflection'
  | 'living-gold-shimmer'
  | 'vatican-hairline-frame'
  | 'chiaroscuro-dual-halo'
  | 'carved-velvet-indigo'
  | 'deep-royal-relief'
  | 'gold-indigo-split-aura'
  | 'roman-travertine-intaglio'
  | 'cathedral-clerestory-shadow'
  | 'burnished-gold-bevel'
  | 'cloister-parchment-offset'
  | 'twilight-vespers-horizon'
  | 'gilded-vignette-medallion'
  | 'florentine-bronze-slate'
  | 'basilica-colonnade-pedestal'
  | 'luminous-alabaster-crown'
  | 'vatican-archival-ink'
  | ReliefWordmarkId;

export interface WordmarkEffectSpec {
  id: WordmarkEffectId;
  index: string;
  name: string;
  category: string;
  description: string;
  reliefDepth?: ReliefDepthCategory;
  lightAuraStyle?: string;
  darkAuraStyle?: string;
  hasShimmer?: boolean;
  hasReflection?: boolean;
  hasHairlineFrame?: boolean;
  hasPedestalRule?: boolean;
  hasVaticanEntablatureCross?: boolean;
}

export const WORDMARK_EFFECT_STORAGE_KEY = 'sanctum_wordmark_effect_v4';

export const DEFAULT_WORDMARK_EFFECT_ID: WordmarkEffectId = 'deep-royal-relief';

export const WORDMARK_EFFECTS: WordmarkEffectSpec[] = [
  {
    id: 'classic',
    index: '01',
    name: 'Current Classic Baseline',
    category: 'Minimalist · Contact Shadow',
    description:
      'Your current understated broadsheet treatment with a whisper-soft indigo contact shadow for reference.',
  },
  {
    id: 'gold-outer-glow',
    index: '02',
    name: 'Sanctuary Gold Outer Glow',
    category: 'Outer Glow · Candlelight Halo',
    description:
      'A warm antique-gold luminescence softly radiating behind the lettering, evoking beeswax sanctuary light.',
    lightAuraStyle:
      'radial-gradient(ellipse 68% 66% at 50% 52%, rgba(217,168,58,0.22) 0%, rgba(217,168,58,0.08) 52%, transparent 78%)',
    darkAuraStyle:
      'radial-gradient(ellipse 72% 70% at 50% 52%, rgba(251,191,36,0.42) 0%, rgba(217,119,6,0.18) 54%, transparent 80%)',
  },
  {
    id: 'celestial-cross-aura',
    index: '03',
    name: 'Celestial Cross Bloom',
    category: 'Focused Glow · Liturgical Accent',
    description:
      'Concentrates a soft golden sunburst halo directly behind the gilded Cross “T” while keeping the indigo letters razor crisp.',
    lightAuraStyle:
      'radial-gradient(circle at 77.5% 48%, rgba(218,165,45,0.42) 0%, rgba(235,192,86,0.18) 26%, transparent 56%)',
    darkAuraStyle:
      'radial-gradient(circle at 77.5% 48%, rgba(253,224,112,0.58) 0%, rgba(217,151,38,0.24) 30%, transparent 60%)',
  },
  {
    id: 'architectural-drop-shadow',
    index: '04',
    name: 'Architectural Drop Shadow',
    category: 'Drop Shadow · Elevated Relief',
    description:
      'Dual-stage gallery shadow that gently lifts the wordmark off the alabaster masthead with clean editorial depth.',
  },
  {
    id: 'carved-letterpress',
    index: '05',
    name: 'Carved Marble Letterpress',
    category: 'Sculpted · Engraved Stone',
    description:
      'Pairs a tight upper highlight with a crisp lower shadow so the letters read like classical basilica stone carving.',
  },
  {
    id: 'gilded-manuscript-rim',
    index: '06',
    name: 'Illuminated Manuscript Rim',
    category: 'Layered Shadow · Gold Edge',
    description:
      'An offset antique-gold rim shadow tucked right behind the deep indigo letters, inspired by medieval illuminated psalters.',
  },
  {
    id: 'velvet-indigo-halo',
    index: '07',
    name: 'Velvet Indigo Outer Glow',
    category: 'Outer Glow · Liturgical Violet',
    description:
      'An ethereal royal-indigo bloom harmonizing directly with the Advent and Lenten broadsheet palette.',
    lightAuraStyle:
      'radial-gradient(ellipse 68% 64% at 50% 50%, rgba(182,140,98,0.20) 0%, rgba(204,168,130,0.09) 54%, transparent 78%)',
    darkAuraStyle:
      'radial-gradient(ellipse 70% 66% at 50% 50%, rgba(196,154,110,0.32) 0%, rgba(140,98,60,0.18) 55%, transparent 80%)',
  },
  {
    id: 'illuminated-brass-emboss',
    index: '08',
    name: 'Burnished Brass Emboss',
    category: 'Metallic · High-Contrast Sheen',
    description:
      'Richer contrast and warm metallic saturation with a crisp specular rim so the Cross gleams like hammered altar brass.',
  },
  {
    id: 'basilica-marble-reflection',
    index: '09',
    name: 'Basilica Marble Reflection',
    category: 'Specular · Polished Floor',
    description:
      'Clean architectural shadow above a faint, softly fading mirror reflection reminiscent of polished Roman basilica marble.',
    hasReflection: true,
  },
  {
    id: 'living-gold-shimmer',
    index: '10',
    name: 'Living Candlelight Shimmer',
    category: 'Subtle Motion · Liturgical Glint',
    description:
      'A serene, unhurried diagonal band of warm golden light glides across the wordmark every 7 seconds, paired with soft relief.',
    hasShimmer: true,
  },
  {
    id: 'vatican-hairline-frame',
    index: '11',
    name: 'Vatican Broadsheet Hairlines',
    category: 'Editorial · Gilded Rules',
    description:
      'Frames the wordmark with whisper-thin antique gold horizontal rules and a subtle central diamond accent for timeless newspaper gravitas.',
    hasHairlineFrame: true,
  },
  {
    id: 'chiaroscuro-dual-halo',
    index: '12',
    name: 'Chiaroscuro Dual-Tone Halo',
    category: 'Drop Shadow + Outer Glow · Signature',
    description:
      'Combines a crisp architectural drop shadow for sharp legibility with a warm golden outer glow radiating quietly behind the mark.',
    lightAuraStyle:
      'radial-gradient(ellipse 66% 64% at 50% 52%, rgba(212,163,56,0.18) 0%, rgba(212,163,56,0.06) 54%, transparent 78%)',
    darkAuraStyle:
      'radial-gradient(ellipse 70% 68% at 50% 52%, rgba(251,191,36,0.38) 0%, rgba(217,119,6,0.14) 55%, transparent 80%)',
  },
  {
    id: 'carved-velvet-indigo',
    index: '5+7',
    name: 'Carved Light Brown (No. 5 + Light Brown Glow)',
    category: 'Sculpted Letterpress + Light Brown Glow · Active',
    description:
      'Combines the crisp upper highlight and engraved relief of Carved Marble Letterpress (No. 5) with a warm light-brown outer glow.',
    lightAuraStyle:
      'radial-gradient(ellipse 68% 64% at 50% 50%, rgba(182,140,98,0.20) 0%, rgba(204,168,130,0.09) 54%, transparent 78%)',
    darkAuraStyle:
      'radial-gradient(ellipse 70% 66% at 50% 50%, rgba(196,154,110,0.32) 0%, rgba(140,98,60,0.18) 55%, transparent 80%)',
  },
  {
    id: 'deep-royal-relief',
    index: '13',
    name: 'Deep Royal Relief',
    category: 'Carved Depth + Vatican Entablature Cross · Active',
    description:
      'Sharp upper chisel highlight and deep carved relief on the lettering, paired with the Vatican Entablature sculpted shape on the original antique-gold Cross “T” (no indigo blur).',
    hasVaticanEntablatureCross: true,
  },
  {
    id: 'gold-indigo-split-aura',
    index: '14',
    name: 'Antique Gold & Indigo Split Aura',
    category: 'Dual-Zone Halo · Cross & Lettering',
    description:
      'Pairs a soft velvet-indigo bloom behind the indigo letters with a warm antique-gold sunburst halo centered behind the solid golden Cross “T”.',
    lightAuraStyle:
      'radial-gradient(circle at 77.5% 48%, rgba(212,160,44,0.34) 0%, rgba(226,184,78,0.12) 26%, transparent 52%), radial-gradient(ellipse 64% 60% at 38% 52%, rgba(67,50,130,0.14) 0%, rgba(95,82,126,0.05) 54%, transparent 78%)',
    darkAuraStyle:
      'radial-gradient(circle at 77.5% 48%, rgba(251,210,96,0.52) 0%, rgba(217,151,38,0.20) 28%, transparent 56%), radial-gradient(ellipse 64% 60% at 38% 52%, rgba(139,92,246,0.28) 0%, rgba(76,29,149,0.14) 55%, transparent 78%)',
  },
  {
    id: 'roman-travertine-intaglio',
    index: '15',
    name: 'Roman Travertine Intaglio',
    category: 'Recessed Engraving · Inverted Relief',
    description:
      'An inverted letterpress cut—subtle dark shadow along the upper ridge and bright alabaster highlight underneath—so the letters read as carved into stone.',
  },
  {
    id: 'cathedral-clerestory-shadow',
    index: '16',
    name: 'Cathedral Clerestory Long Shadow',
    category: 'Angled Cast · Morning Light',
    description:
      'A serene 45° architectural cast shadow inspired by morning sunlight slanting across a Roman basilica nave.',
  },
  {
    id: 'burnished-gold-bevel',
    index: '17',
    name: 'Burnished Gold Leaf Bevel',
    category: 'Chiseled Metallic · Rich Contrast',
    description:
      'Crisp upper specular highlight, warm bronze base shadow, and slightly richer saturation so the solid golden Cross gleams like forged 24k gold leaf.',
  },
  {
    id: 'cloister-parchment-offset',
    index: '18',
    name: 'Cloister Parchment Double-Offset',
    category: 'Fine-Press Print · Two-Tone Relief',
    description:
      'Layers a crisp offset antique-gold registration edge directly behind a soft indigo drop shadow, recalling illuminated monastery presswork.',
  },
  {
    id: 'twilight-vespers-horizon',
    index: '19',
    name: 'Twilight Vespers Horizon Glow',
    category: 'Baseline Mist · Lower Ambient Lift',
    description:
      'Rests a gentle royal-indigo and warm-amber mist strictly along the lower baseline of the lettering, keeping the upper masthead completely open.',
    lightAuraStyle:
      'radial-gradient(ellipse 74% 44% at 50% 82%, rgba(76,58,138,0.16) 0%, rgba(196,151,58,0.09) 46%, transparent 78%)',
    darkAuraStyle:
      'radial-gradient(ellipse 76% 48% at 50% 82%, rgba(139,92,246,0.34) 0%, rgba(245,180,66,0.20) 48%, transparent 80%)',
  },
  {
    id: 'gilded-vignette-medallion',
    index: '20',
    name: 'Gilded Vignette Bookplate',
    category: 'Archival Wash · Soft Framing',
    description:
      'A whisper-soft warm parchment-gold radial wash tucked behind the mark with a clean marble contact shadow, like an engraved classical ex-libris.',
    lightAuraStyle:
      'radial-gradient(ellipse 78% 74% at 50% 50%, rgba(214,174,92,0.16) 0%, rgba(214,174,92,0.06) 54%, transparent 78%)',
    darkAuraStyle:
      'radial-gradient(ellipse 78% 74% at 50% 50%, rgba(212,175,55,0.28) 0%, rgba(161,116,32,0.12) 56%, transparent 80%)',
  },
  {
    id: 'florentine-bronze-slate',
    index: '21',
    name: 'Florentine Bronze & Slate',
    category: 'Old-Master Patina · Velvety Depth',
    description:
      'Warms the tone ever so slightly toward archival Florentine patina and adds a smooth, velvety slate drop shadow.',
  },
  {
    id: 'basilica-colonnade-pedestal',
    index: '22',
    name: 'Basilica Colonnade Pedestal',
    category: 'Editorial Double-Rule · Architectural',
    description:
      'Grounds the wordmark on a crisp double broadsheet rule (deep indigo over antique gold) with elevated gallery shadow and zero top clutter.',
    hasPedestalRule: true,
  },
  {
    id: 'luminous-alabaster-crown',
    index: '23',
    name: 'Luminous Alabaster Crown',
    category: 'Upper Radiance · Grounded Base',
    description:
      'A subtle warm-gold crown of light rising softly above the upper edge of the Cross and lettering, anchored by a crisp dark-indigo shadow underneath.',
    lightAuraStyle:
      'radial-gradient(ellipse 70% 48% at 50% 18%, rgba(224,178,72,0.24) 0%, rgba(224,178,72,0.07) 52%, transparent 78%)',
    darkAuraStyle:
      'radial-gradient(ellipse 72% 52% at 50% 18%, rgba(253,224,112,0.38) 0%, rgba(217,151,38,0.15) 54%, transparent 80%)',
  },
  {
    id: 'vatican-archival-ink',
    index: '24',
    name: 'High-Contrast Vatican Ink',
    category: 'Crisp Print Precision · Ultra-Clean',
    description:
      'Sharpens contrast and richness with a razor-tight micro-shadow and subtle bevel so every serif reads with authoritative print clarity.',
  },
  ...RELIEF_WORDMARK_STYLES.map((style) => ({
    id: style.id,
    index: style.index,
    name: style.name,
    category: style.category,
    description: style.description,
    reliefDepth: style.depth,
  })),
];

export function getWordmarkEffectById(id: string | null | undefined): WordmarkEffectSpec {
  const found = WORDMARK_EFFECTS.find((item) => item.id === id);
  return found || WORDMARK_EFFECTS.find((item) => item.id === DEFAULT_WORDMARK_EFFECT_ID) || WORDMARK_EFFECTS[0];
}

export function getSavedWordmarkEffect(): WordmarkEffectSpec {
  if (typeof window === 'undefined') {
    return getWordmarkEffectById(DEFAULT_WORDMARK_EFFECT_ID);
  }
  try {
    const saved = window.localStorage.getItem(WORDMARK_EFFECT_STORAGE_KEY);
    return getWordmarkEffectById(saved || DEFAULT_WORDMARK_EFFECT_ID);
  } catch {
    return getWordmarkEffectById(DEFAULT_WORDMARK_EFFECT_ID);
  }
}

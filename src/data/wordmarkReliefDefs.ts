export type ReliefDepthCategory = 'shallow' | 'deep';

export type ReliefWordmarkId =
  | 'relief-shallow-roman-bas'
  | 'relief-shallow-lapidary-intaglio'
  | 'relief-shallow-cloister-letterpress'
  | 'relief-shallow-raking-frieze'
  | 'relief-shallow-papal-medallion'
  | 'relief-deep-cathedral-alto'
  | 'relief-deep-basilica-chisel'
  | 'relief-deep-baroque-chiaroscuro'
  | 'relief-deep-vatican-entablature'
  | 'relief-deep-monumental-plinth';

export interface ExtrudeStep {
  dx: number;
  dy: number;
  shade: number; // RGB multiplier on SourceGraphic to keep exact letter hues (brown stays brown, gold stays gold)
}

export interface InnerShadowSpec {
  dx: number;
  dy: number;
  blur: number;
  color: string;
  opacity: number;
}

export interface RimEdgeSpec {
  dx: number;
  dy: number;
  blur?: number;
  color: string;
  opacity: number;
}

export interface CastShadowSpec {
  dx: number;
  dy: number;
  blur: number;
  color: string;
  opacity: number;
}

export interface SpecularBevelSpec {
  blur: number;
  surfaceScale: number;
  exponent: number;
  azimuth: number;
  elevation: number;
  lightColor: string;
  opacity: number;
}

export interface ReliefSurfacePipeline {
  filterId: string;
  extrudeSteps?: ExtrudeStep[];
  specular?: SpecularBevelSpec;
  innerShadows?: InnerShadowSpec[];
  rimEdges?: RimEdgeSpec[];
  castShadows?: CastShadowSpec[];
}

export interface ReliefStyleSpec {
  id: ReliefWordmarkId;
  index: string;
  name: string;
  depth: ReliefDepthCategory;
  depthLabel: string;
  category: string;
  projectionMetric: string;
  description: string;
  light: ReliefSurfacePipeline;
  dark: ReliefSurfacePipeline;
}

export const RELIEF_WORDMARK_STYLES: ReliefStyleSpec[] = [
  // =========================================================================
  // SECTION I — SHALLOW RELIEF (BAS-RELIEF · R01–R05)
  // =========================================================================
  {
    id: 'relief-shallow-roman-bas',
    index: 'R01',
    name: 'Roman Bas-Relief',
    depth: 'shallow',
    depthLabel: 'Shallow Relief',
    category: 'Shallow Relief · Raised Stone Frieze',
    projectionMetric: '1.2 px · Bas-Relief',
    description:
      'Delicate raised travertine frieze with a subtle top-left specular bevel, a crisp 1.2 px self-toned sculptural edge, and a quiet marble contact shadow.',
    light: {
      filterId: 'sanctum-r01-light',
      specular: {
        blur: 1.1,
        surfaceScale: 1.8,
        exponent: 22,
        azimuth: 225,
        elevation: 44,
        lightColor: '#FFFDF8',
        opacity: 0.28,
      },
      extrudeSteps: [
        { dx: 0.4, dy: 1.0, shade: 0.56 },
        { dx: 0.7, dy: 1.5, shade: 0.44 },
      ],
      rimEdges: [
        { dx: -0.4, dy: -0.9, color: '#FFFFFF', opacity: 0.92 },
      ],
      castShadows: [
        { dx: 0.8, dy: 2.4, blur: 1.8, color: '#24140B', opacity: 0.22 },
      ],
    },
    dark: {
      filterId: 'sanctum-r01-dark',
      specular: {
        blur: 1.1,
        surfaceScale: 2.0,
        exponent: 20,
        azimuth: 225,
        elevation: 44,
        lightColor: '#FFF8E2',
        opacity: 0.34,
      },
      extrudeSteps: [
        { dx: 0.4, dy: 1.0, shade: 0.58 },
        { dx: 0.8, dy: 1.6, shade: 0.40 },
      ],
      rimEdges: [
        { dx: -0.4, dy: -0.8, color: '#FFF2CC', opacity: 0.36 },
      ],
      castShadows: [
        { dx: 1.0, dy: 2.8, blur: 2.6, color: '#000000', opacity: 0.84 },
      ],
    },
  },
  {
    id: 'relief-shallow-lapidary-intaglio',
    index: 'R02',
    name: 'Lapidary Intaglio',
    depth: 'shallow',
    depthLabel: 'Shallow Relief',
    category: 'Shallow Relief · Incised Stone Engraving',
    projectionMetric: '−1.4 px · Recessed',
    description:
      'Inverted shallow relief cut cleanly into the stone—an inner upper ridge shadow inside every serif paired with a luminous lower alabaster catch-light lip.',
    light: {
      filterId: 'sanctum-r02-light',
      innerShadows: [
        { dx: 0.5, dy: 1.5, blur: 0.8, color: '#0E0703', opacity: 0.62 },
      ],
      rimEdges: [
        { dx: 0, dy: -0.7, color: '#2C190E', opacity: 0.20 },
        { dx: 0.4, dy: 1.4, color: '#FFFFFF', opacity: 0.98 },
      ],
    },
    dark: {
      filterId: 'sanctum-r02-dark',
      innerShadows: [
        { dx: 0.5, dy: 1.6, blur: 0.9, color: '#000000', opacity: 0.74 },
      ],
      rimEdges: [
        { dx: 0, dy: -0.8, color: '#000000', opacity: 0.92 },
        { dx: 0.4, dy: 1.3, color: '#FCE7B2', opacity: 0.42 },
      ],
    },
  },
  {
    id: 'relief-shallow-cloister-letterpress',
    index: 'R03',
    name: 'Cloister Letterpress',
    depth: 'shallow',
    depthLabel: 'Shallow Relief',
    category: 'Shallow Relief · Fine-Press Blind Bite',
    projectionMetric: '1.0 px · Fine-Press',
    description:
      'Sixteenth-century Roman folio impression with a razor-tight upper paper ridge, crisp vertical inner bite, and whisper-close ink contact shadow.',
    light: {
      filterId: 'sanctum-r03-light',
      innerShadows: [
        { dx: 0, dy: 1.0, blur: 0.5, color: '#140904', opacity: 0.44 },
      ],
      specular: {
        blur: 0.8,
        surfaceScale: 1.3,
        exponent: 28,
        azimuth: 270,
        elevation: 50,
        lightColor: '#FFFFFF',
        opacity: 0.18,
      },
      rimEdges: [
        { dx: 0, dy: -1.0, color: '#FFFFFF', opacity: 0.96 },
      ],
      castShadows: [
        { dx: 0, dy: 1.3, blur: 0.7, color: '#24140B', opacity: 0.30 },
        { dx: 0, dy: 2.4, blur: 2.0, color: '#24140B', opacity: 0.10 },
      ],
    },
    dark: {
      filterId: 'sanctum-r03-dark',
      innerShadows: [
        { dx: 0, dy: 1.1, blur: 0.5, color: '#000000', opacity: 0.56 },
      ],
      specular: {
        blur: 0.8,
        surfaceScale: 1.5,
        exponent: 24,
        azimuth: 270,
        elevation: 50,
        lightColor: '#FFF7DF',
        opacity: 0.24,
      },
      rimEdges: [
        { dx: 0, dy: -0.9, color: '#FCE9BC', opacity: 0.34 },
      ],
      castShadows: [
        { dx: 0, dy: 1.8, blur: 1.2, color: '#000000', opacity: 0.94 },
        { dx: 0, dy: 3.6, blur: 3.2, color: '#000000', opacity: 0.55 },
      ],
    },
  },
  {
    id: 'relief-shallow-raking-frieze',
    index: 'R04',
    name: 'Clerestory Raking Frieze',
    depth: 'shallow',
    depthLabel: 'Shallow Relief',
    category: 'Shallow Relief · Low-Angle Sidelight',
    projectionMetric: '1.8 px · 35° Rake',
    description:
      'Low-angle clerestory sunlight grazing across the left edge of each letterform, throwing a sleek shallow bevel and elongated morning frieze shadow.',
    light: {
      filterId: 'sanctum-r04-light',
      specular: {
        blur: 1.1,
        surfaceScale: 2.3,
        exponent: 18,
        azimuth: 200,
        elevation: 28,
        lightColor: '#FFFDF7',
        opacity: 0.38,
      },
      extrudeSteps: [
        { dx: 0.9, dy: 0.6, shade: 0.58 },
        { dx: 1.7, dy: 1.2, shade: 0.45 },
      ],
      rimEdges: [
        { dx: -0.8, dy: -0.5, color: '#FFFFFF', opacity: 0.88 },
      ],
      castShadows: [
        { dx: 3.4, dy: 2.2, blur: 2.2, color: '#24140B', opacity: 0.22 },
      ],
    },
    dark: {
      filterId: 'sanctum-r04-dark',
      specular: {
        blur: 1.1,
        surfaceScale: 2.5,
        exponent: 18,
        azimuth: 200,
        elevation: 28,
        lightColor: '#FFF6D8',
        opacity: 0.44,
      },
      extrudeSteps: [
        { dx: 0.9, dy: 0.6, shade: 0.56 },
        { dx: 1.8, dy: 1.2, shade: 0.38 },
      ],
      rimEdges: [
        { dx: -0.8, dy: -0.5, color: '#FFF0C2', opacity: 0.38 },
      ],
      castShadows: [
        { dx: 4.0, dy: 2.6, blur: 3.2, color: '#000000', opacity: 0.86 },
      ],
    },
  },
  {
    id: 'relief-shallow-papal-medallion',
    index: 'R05',
    name: 'Papal Medallion Coin',
    depth: 'shallow',
    depthLabel: 'Shallow Relief',
    category: 'Shallow Relief · Burnished Mint Strike',
    projectionMetric: '1.6 px · Domed Bevel',
    description:
      'Struck-bronze medallion low relief featuring a softly domed specular crown across every stroke and an exact, tight coin-strike rim undercut.',
    light: {
      filterId: 'sanctum-r05-light',
      specular: {
        blur: 1.8,
        surfaceScale: 2.6,
        exponent: 14,
        azimuth: 230,
        elevation: 38,
        lightColor: '#FFFDF6',
        opacity: 0.40,
      },
      innerShadows: [
        { dx: -0.7, dy: -0.9, blur: 0.8, color: '#180B04', opacity: 0.34 },
      ],
      extrudeSteps: [
        { dx: 0.5, dy: 0.9, shade: 0.60 },
        { dx: 1.0, dy: 1.6, shade: 0.42 },
      ],
      rimEdges: [
        { dx: -0.5, dy: -0.8, color: '#FFFFFF', opacity: 0.90 },
      ],
      castShadows: [
        { dx: 0.9, dy: 2.0, blur: 1.2, color: '#24140B', opacity: 0.24 },
      ],
    },
    dark: {
      filterId: 'sanctum-r05-dark',
      specular: {
        blur: 1.8,
        surfaceScale: 2.8,
        exponent: 14,
        azimuth: 230,
        elevation: 38,
        lightColor: '#FFF8DF',
        opacity: 0.46,
      },
      innerShadows: [
        { dx: -0.7, dy: -0.9, blur: 0.9, color: '#000000', opacity: 0.46 },
      ],
      extrudeSteps: [
        { dx: 0.5, dy: 0.9, shade: 0.56 },
        { dx: 1.0, dy: 1.7, shade: 0.36 },
      ],
      rimEdges: [
        { dx: -0.5, dy: -0.8, color: '#FFF2C8', opacity: 0.42 },
      ],
      castShadows: [
        { dx: 1.0, dy: 2.4, blur: 2.0, color: '#000000', opacity: 0.90 },
      ],
    },
  },

  // =========================================================================
  // SECTION II — DEEP RELIEF (ALTO-RELIEVO · R06–R10)
  // =========================================================================
  {
    id: 'relief-deep-cathedral-alto',
    index: 'R06',
    name: 'Cathedral Alto-Relievo',
    depth: 'deep',
    depthLabel: 'Deep Relief',
    category: 'Deep Relief · High Sculpted Raise',
    projectionMetric: '4.0 px · Alto-Relievo',
    description:
      'Monumental high relief lifting the wordmark cleanly off the facade with four self-colored sculptural wall steps, bright crown lighting, and dual gallery occlusion.',
    light: {
      filterId: 'sanctum-r06-light',
      specular: {
        blur: 1.5,
        surfaceScale: 2.8,
        exponent: 18,
        azimuth: 225,
        elevation: 40,
        lightColor: '#FFFDF8',
        opacity: 0.36,
      },
      extrudeSteps: [
        { dx: 0.6, dy: 1.0, shade: 0.62 },
        { dx: 1.2, dy: 2.0, shade: 0.52 },
        { dx: 1.8, dy: 3.0, shade: 0.43 },
        { dx: 2.4, dy: 4.0, shade: 0.34 },
      ],
      rimEdges: [
        { dx: -0.6, dy: -1.0, color: '#FFFFFF', opacity: 0.96 },
      ],
      castShadows: [
        { dx: 2.6, dy: 5.4, blur: 2.4, color: '#24140B', opacity: 0.34 },
        { dx: 3.8, dy: 8.8, blur: 6.5, color: '#24140B', opacity: 0.20 },
      ],
    },
    dark: {
      filterId: 'sanctum-r06-dark',
      specular: {
        blur: 1.5,
        surfaceScale: 3.0,
        exponent: 18,
        azimuth: 225,
        elevation: 40,
        lightColor: '#FFF7DF',
        opacity: 0.42,
      },
      extrudeSteps: [
        { dx: 0.6, dy: 1.0, shade: 0.62 },
        { dx: 1.2, dy: 2.0, shade: 0.50 },
        { dx: 1.8, dy: 3.0, shade: 0.38 },
        { dx: 2.4, dy: 4.0, shade: 0.28 },
      ],
      rimEdges: [
        { dx: -0.6, dy: -1.0, color: '#FFF2C8', opacity: 0.46 },
      ],
      castShadows: [
        { dx: 2.8, dy: 5.8, blur: 3.2, color: '#000000', opacity: 0.94 },
        { dx: 4.2, dy: 9.8, blur: 8.2, color: '#000000', opacity: 0.72 },
      ],
    },
  },
  {
    id: 'relief-deep-basilica-chisel',
    index: 'R07',
    name: 'Basilica Chisel Block',
    depth: 'deep',
    depthLabel: 'Deep Relief',
    category: 'Deep Relief · 45° Architectural Extrusion',
    projectionMetric: '5.0 px · Solid Block',
    description:
      'Five-step solid 45° architectural extrusion rendering every brown serif and the antique-gold Cross as forged, beveled blocks projecting boldly from stone.',
    light: {
      filterId: 'sanctum-r07-light',
      specular: {
        blur: 0.9,
        surfaceScale: 2.2,
        exponent: 24,
        azimuth: 220,
        elevation: 36,
        lightColor: '#FFFFFF',
        opacity: 0.32,
      },
      extrudeSteps: [
        { dx: 1.0, dy: 1.0, shade: 0.66 },
        { dx: 2.0, dy: 2.0, shade: 0.56 },
        { dx: 3.0, dy: 3.0, shade: 0.47 },
        { dx: 4.0, dy: 4.0, shade: 0.39 },
        { dx: 5.0, dy: 5.0, shade: 0.32 },
      ],
      rimEdges: [
        { dx: -0.7, dy: -0.7, color: '#FFFFFF', opacity: 0.95 },
      ],
      castShadows: [
        { dx: 6.4, dy: 6.4, blur: 3.2, color: '#24140B', opacity: 0.30 },
        { dx: 8.6, dy: 8.6, blur: 7.2, color: '#24140B', opacity: 0.16 },
      ],
    },
    dark: {
      filterId: 'sanctum-r07-dark',
      specular: {
        blur: 0.9,
        surfaceScale: 2.5,
        exponent: 22,
        azimuth: 220,
        elevation: 36,
        lightColor: '#FFF7DE',
        opacity: 0.38,
      },
      extrudeSteps: [
        { dx: 1.0, dy: 1.0, shade: 0.64 },
        { dx: 2.0, dy: 2.0, shade: 0.52 },
        { dx: 3.0, dy: 3.0, shade: 0.42 },
        { dx: 4.0, dy: 4.0, shade: 0.32 },
        { dx: 5.0, dy: 5.0, shade: 0.24 },
      ],
      rimEdges: [
        { dx: -0.7, dy: -0.7, color: '#FFF0C2', opacity: 0.44 },
      ],
      castShadows: [
        { dx: 6.8, dy: 6.8, blur: 4.0, color: '#000000', opacity: 0.94 },
        { dx: 9.2, dy: 9.2, blur: 8.8, color: '#000000', opacity: 0.72 },
      ],
    },
  },
  {
    id: 'relief-deep-baroque-chiaroscuro',
    index: 'R08',
    name: 'Baroque Chiaroscuro Carve',
    depth: 'deep',
    depthLabel: 'Deep Relief',
    category: 'Deep Relief · Dramatic Tenebrist Sculpt',
    projectionMetric: '4.6 px · Chiaroscuro',
    description:
      'High-drama sculptural carving lit like a Baroque altarpiece—strong domed upper-left light, deep sculpted undercut walls, and rich velvety chiaroscuro shadow.',
    light: {
      filterId: 'sanctum-r08-light',
      specular: {
        blur: 2.1,
        surfaceScale: 3.8,
        exponent: 14,
        azimuth: 215,
        elevation: 32,
        lightColor: '#FFFDF6',
        opacity: 0.48,
      },
      innerShadows: [
        { dx: -0.8, dy: -1.1, blur: 1.1, color: '#140803', opacity: 0.42 },
      ],
      extrudeSteps: [
        { dx: 0.7, dy: 1.2, shade: 0.58 },
        { dx: 1.4, dy: 2.4, shade: 0.46 },
        { dx: 2.1, dy: 3.5, shade: 0.36 },
        { dx: 2.8, dy: 4.6, shade: 0.26 },
      ],
      rimEdges: [
        { dx: -0.8, dy: -1.1, color: '#FFFFFF', opacity: 0.96 },
      ],
      castShadows: [
        { dx: 2.6, dy: 5.8, blur: 2.2, color: '#1E1008', opacity: 0.44 },
        { dx: 4.5, dy: 11.2, blur: 8.8, color: '#1E1008', opacity: 0.26 },
      ],
    },
    dark: {
      filterId: 'sanctum-r08-dark',
      specular: {
        blur: 2.1,
        surfaceScale: 4.0,
        exponent: 14,
        azimuth: 215,
        elevation: 32,
        lightColor: '#FFF8DF',
        opacity: 0.54,
      },
      innerShadows: [
        { dx: -0.8, dy: -1.1, blur: 1.1, color: '#000000', opacity: 0.52 },
      ],
      extrudeSteps: [
        { dx: 0.7, dy: 1.2, shade: 0.58 },
        { dx: 1.4, dy: 2.4, shade: 0.44 },
        { dx: 2.1, dy: 3.5, shade: 0.32 },
        { dx: 2.8, dy: 4.6, shade: 0.22 },
      ],
      rimEdges: [
        { dx: -0.8, dy: -1.1, color: '#FFF2C8', opacity: 0.52 },
      ],
      castShadows: [
        { dx: 2.8, dy: 6.2, blur: 2.8, color: '#000000', opacity: 0.98 },
        { dx: 4.8, dy: 12.0, blur: 10.0, color: '#000000', opacity: 0.80 },
      ],
    },
  },
  {
    id: 'relief-deep-vatican-entablature',
    index: 'R09',
    name: 'Vatican Entablature',
    depth: 'deep',
    depthLabel: 'Deep Relief',
    category: 'Deep Relief · Deeply Recessed Coffer',
    projectionMetric: '−3.4 px · Deep Cavity',
    description:
      'Deeply chiselled pediment inscription recessed boldly into thick stone—a heavy upper inner cavity shadow balanced by a crisp illuminated lower sill edge.',
    light: {
      filterId: 'sanctum-r09-light',
      innerShadows: [
        { dx: 1.1, dy: 3.2, blur: 1.5, color: '#0B0502', opacity: 0.80 },
        { dx: 0.4, dy: 1.4, blur: 0.5, color: '#0B0502', opacity: 0.56 },
      ],
      rimEdges: [
        { dx: -0.4, dy: -1.4, blur: 0.5, color: '#24140B', opacity: 0.30 },
        { dx: 0.5, dy: 1.3, color: '#FFFFFF', opacity: 0.98 },
        { dx: 0.8, dy: 2.5, blur: 0.7, color: '#FFFFFF', opacity: 0.84 },
      ],
    },
    dark: {
      filterId: 'sanctum-r09-dark',
      innerShadows: [
        { dx: 1.1, dy: 3.2, blur: 1.6, color: '#000000', opacity: 0.90 },
        { dx: 0.4, dy: 1.5, blur: 0.5, color: '#000000', opacity: 0.74 },
      ],
      rimEdges: [
        { dx: -0.4, dy: -1.5, blur: 0.6, color: '#000000', opacity: 0.96 },
        { dx: 0.5, dy: 1.3, color: '#FCE7B2', opacity: 0.48 },
        { dx: 0.9, dy: 2.6, blur: 0.8, color: '#E8C56A', opacity: 0.24 },
      ],
    },
  },
  {
    id: 'relief-deep-monumental-plinth',
    index: 'R10',
    name: 'Monumental Plinth',
    depth: 'deep',
    depthLabel: 'Deep Relief',
    category: 'Deep Relief · Crowned Vertical Pedestal',
    projectionMetric: '6.0 px · Vertical Plinth',
    description:
      'Maximum architectural projection—six straight-down vertical self-toned relief tiers with zero horizontal skew, luminous crown bevel, and deep cathedral plinth shadow.',
    light: {
      filterId: 'sanctum-r10-light',
      specular: {
        blur: 1.5,
        surfaceScale: 2.8,
        exponent: 18,
        azimuth: 270,
        elevation: 40,
        lightColor: '#FFFDF8',
        opacity: 0.40,
      },
      extrudeSteps: [
        { dx: 0, dy: 1.0, shade: 0.64 },
        { dx: 0, dy: 2.0, shade: 0.56 },
        { dx: 0, dy: 3.0, shade: 0.48 },
        { dx: 0, dy: 4.0, shade: 0.41 },
        { dx: 0, dy: 5.0, shade: 0.35 },
        { dx: 0, dy: 6.0, shade: 0.29 },
      ],
      rimEdges: [
        { dx: 0, dy: -1.1, color: '#FFFFFF', opacity: 0.98 },
      ],
      castShadows: [
        { dx: 0, dy: 7.4, blur: 3.0, color: '#24140B', opacity: 0.36 },
        { dx: 0, dy: 11.8, blur: 8.5, color: '#24140B', opacity: 0.22 },
      ],
    },
    dark: {
      filterId: 'sanctum-r10-dark',
      specular: {
        blur: 1.5,
        surfaceScale: 3.0,
        exponent: 18,
        azimuth: 270,
        elevation: 40,
        lightColor: '#FFF8E0',
        opacity: 0.46,
      },
      extrudeSteps: [
        { dx: 0, dy: 1.0, shade: 0.62 },
        { dx: 0, dy: 2.0, shade: 0.52 },
        { dx: 0, dy: 3.0, shade: 0.43 },
        { dx: 0, dy: 4.0, shade: 0.35 },
        { dx: 0, dy: 5.0, shade: 0.28 },
        { dx: 0, dy: 6.0, shade: 0.22 },
      ],
      rimEdges: [
        { dx: 0, dy: -1.1, color: '#FFF2C8', opacity: 0.48 },
      ],
      castShadows: [
        { dx: 0, dy: 7.8, blur: 3.6, color: '#000000', opacity: 0.96 },
        { dx: 0, dy: 12.8, blur: 9.8, color: '#000000', opacity: 0.76 },
      ],
    },
  },
];

function renderSingleFilterHtml(p: ReliefSurfacePipeline): string {
  const parts: string[] = [];
  const mergeInputs: string[] = [];

  // 1. Cast shadows (furthest back)
  (p.castShadows || []).forEach((s, idx) => {
    const id = `cs${idx}`;
    parts.push(
      `<feOffset in="SourceAlpha" dx="${s.dx}" dy="${s.dy}" result="${id}Off"/>`,
      `<feGaussianBlur in="${id}Off" stdDeviation="${s.blur}" result="${id}Blur"/>`,
      `<feFlood flood-color="${s.color}" flood-opacity="${s.opacity}" result="${id}Flood"/>`,
      `<feComposite in="${id}Flood" in2="${id}Blur" operator="in" result="${id}"/>`
    );
    mergeInputs.push(id);
  });

  // 2. Rim edges behind the letter face (chisel catchlights / sills)
  (p.rimEdges || []).forEach((r, idx) => {
    const id = `rm${idx}`;
    parts.push(`<feOffset in="SourceAlpha" dx="${r.dx}" dy="${r.dy}" result="${id}Off"/>`);
    const shapeIn = r.blur && r.blur > 0 ? `${id}Blur` : `${id}Off`;
    if (r.blur && r.blur > 0) {
      parts.push(`<feGaussianBlur in="${id}Off" stdDeviation="${r.blur}" result="${id}Blur"/>`);
    }
    parts.push(
      `<feFlood flood-color="${r.color}" flood-opacity="${r.opacity}" result="${id}Flood"/>`,
      `<feComposite in="${id}Flood" in2="${shapeIn}" operator="in" result="${id}"/>`
    );
    mergeInputs.push(id);
  });

  // 3. Self-colored 3D extrusion side walls (back-to-front so nearer tiers overlap deeper tiers)
  const steps = p.extrudeSteps || [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const st = steps[i];
    const id = `ex${i}`;
    const s = st.shade.toFixed(2);
    parts.push(
      `<feColorMatrix in="SourceGraphic" type="matrix" values="${s} 0 0 0 0  0 ${s} 0 0 0  0 0 ${s} 0 0  0 0 0 1 0" result="${id}Col"/>`,
      `<feOffset in="${id}Col" dx="${st.dx}" dy="${st.dy}" result="${id}"/>`
    );
    mergeInputs.push(id);
  }

  // 4. Original untouched SourceGraphic front face (preserves 100% exact brown & antique gold colors)
  mergeInputs.push('SourceGraphic');

  // 5. Recessed inner shadows clipped strictly inside SourceAlpha
  (p.innerShadows || []).forEach((ins, idx) => {
    const id = `is${idx}`;
    parts.push(
      `<feOffset in="SourceAlpha" dx="${ins.dx}" dy="${ins.dy}" result="${id}Shift"/>`,
      `<feComposite in="SourceAlpha" in2="${id}Shift" operator="out" result="${id}Edge"/>`,
      `<feGaussianBlur in="${id}Edge" stdDeviation="${ins.blur}" result="${id}Blur"/>`,
      `<feComposite in="${id}Blur" in2="SourceAlpha" operator="in" result="${id}Mask"/>`,
      `<feFlood flood-color="${ins.color}" flood-opacity="${ins.opacity}" result="${id}Flood"/>`,
      `<feComposite in="${id}Flood" in2="${id}Mask" operator="in" result="${id}"/>`
    );
    mergeInputs.push(id);
  });

  // 6. Specular bevel highlight clipped strictly inside SourceAlpha (flat faces stay 100% original color)
  if (p.specular) {
    const sp = p.specular;
    parts.push(
      `<feGaussianBlur in="SourceAlpha" stdDeviation="${sp.blur}" result="spBlur"/>`,
      `<feSpecularLighting in="spBlur" surfaceScale="${sp.surfaceScale}" specularConstant="1.0" specularExponent="${sp.exponent}" lighting-color="${sp.lightColor}" result="spRaw"><feDistantLight azimuth="${sp.azimuth}" elevation="${sp.elevation}"/></feSpecularLighting>`,
      `<feComposite in="spRaw" in2="SourceAlpha" operator="in" result="spIn"/>`,
      `<feComponentTransfer in="spIn" result="spSoft"><feFuncA type="linear" slope="${sp.opacity}"/></feComponentTransfer>`
    );
    mergeInputs.push('spSoft');
  }

  const mergeNodes = mergeInputs.map((node) => `<feMergeNode in="${node}"/>`).join('');

  return `<filter id="${p.filterId}" x="-12%" y="-45%" width="124%" height="190%" color-interpolation-filters="sRGB">${parts.join('')}<feMerge>${mergeNodes}</feMerge></filter>`;
}

/**
 * Dedicated Vatican Entablature Cross "T" filter preserving the original antique gold
 * letter color while retaining the exact recessed cornice & luminous lower sill shape.
 */
export const VATICAN_ENTABLATURE_CROSS_PIPELINES: {
  light: ReliefSurfacePipeline;
  dark: ReliefSurfacePipeline;
} = {
  light: {
    filterId: 'sanctum-vatican-cross-light',
    innerShadows: [
      { dx: 0.25, dy: 0.7, blur: 0.35, color: '#5C3A0B', opacity: 0.28 },
    ],
    rimEdges: [
      { dx: -0.4, dy: -1.4, blur: 0.5, color: '#24140B', opacity: 0.30 },
      { dx: 0.5, dy: 1.3, color: '#FFFFFF', opacity: 0.98 },
      { dx: 0.8, dy: 2.5, blur: 0.7, color: '#FFFFFF', opacity: 0.84 },
    ],
  },
  dark: {
    filterId: 'sanctum-vatican-cross-dark',
    innerShadows: [
      { dx: 0.25, dy: 0.75, blur: 0.4, color: '#3A2204', opacity: 0.36 },
    ],
    rimEdges: [
      { dx: -0.4, dy: -1.5, blur: 0.6, color: '#000000', opacity: 0.96 },
      { dx: 0.5, dy: 1.3, color: '#FCE7B2', opacity: 0.48 },
      { dx: 0.9, dy: 2.6, blur: 0.8, color: '#E8C56A', opacity: 0.24 },
    ],
  },
};

/**
 * Generates the hidden inline SVG <defs> block containing all sculptural
 * relief filters (10 light + 10 dark + dedicated Cross T filters) for server-rendered preview pages.
 */
export function renderWordmarkReliefSvgDefsHtml(): string {
  const filters = [
    ...RELIEF_WORDMARK_STYLES.flatMap((style) => [
      renderSingleFilterHtml(style.light),
      renderSingleFilterHtml(style.dark),
    ]),
    renderSingleFilterHtml(VATICAN_ENTABLATURE_CROSS_PIPELINES.light),
    renderSingleFilterHtml(VATICAN_ENTABLATURE_CROSS_PIPELINES.dark),
  ].join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none"><defs>${filters}</defs></svg>`;
}

export type DashboardWidgetId =
  | 'mass-readings'
  | 'ewtn-media'
  | 'holy-mass-live'
  | 'saint-of-the-day'
  | 'chaplet-rosary'
  | 'catholic-radio'
  | 'catholic-social'
  | 'catholic-articles'
  | 'vatican-news'
  | 'magisterium-ai'
  | 'medjugorje-messages'
  | 'catholic-glossary'
  | 'divine-office'
  | 'bible-commentary';

export type DashboardWidgetSize = 'third' | 'half' | 'full';
export type DashboardWidgetHeight = 'half' | 'full' | 'double';

export interface DashboardWidgetConfig {
  id: DashboardWidgetId;
  visible: boolean;
  size: DashboardWidgetSize;
  height?: DashboardWidgetHeight;
}

export interface DashboardWidgetMeta {
  id: DashboardWidgetId;
  title: string;
  shortTitle: string;
  category: 'Liturgy & Prayer' | 'Live Media' | 'News & Reading' | 'Study & Devotion';
  description: string;
  defaultSize: DashboardWidgetSize;
}

export interface DashboardLayoutPreset {
  id: string;
  label: string;
  description: string;
  widgets: DashboardWidgetConfig[];
}

export const DASHBOARD_WIDGET_META: Record<DashboardWidgetId, DashboardWidgetMeta> = {
  'mass-readings': {
    id: 'mass-readings',
    title: 'Daily Mass Readings Player',
    shortTitle: 'Mass Readings',
    category: 'Liturgy & Prayer',
    description: 'Audio proclamation and text preview of today’s First Reading, Psalm, Second Reading, and Gospel.',
    defaultSize: 'half',
  },
  'ewtn-media': {
    id: 'ewtn-media',
    title: 'EWTN TV, Radio & Perpetual Adoration',
    shortTitle: 'EWTN & Adoration',
    category: 'Live Media',
    description: 'Switch between live EWTN Television, EWTN Radio audio, and 24/7 Perpetual Eucharistic Adoration.',
    defaultSize: 'half',
  },
  'holy-mass-live': {
    id: 'holy-mass-live',
    title: 'Holy Mass Live',
    shortTitle: 'Holy Mass Live',
    category: 'Live Media',
    description: 'Watch live Holy Mass, Papal broadcasts, Marian apparition shrines, and global sanctuaries.',
    defaultSize: 'half',
  },
  'saint-of-the-day': {
    id: 'saint-of-the-day',
    title: 'Saint of the Day',
    shortTitle: 'Saint of the Day',
    category: 'Liturgy & Prayer',
    description: 'Daily feast portrait, patronage, quote, audio reading, and biography from Butler’s Lives.',
    defaultSize: 'third',
  },
  'chaplet-rosary': {
    id: 'chaplet-rosary',
    title: 'Chaplet & Holy Rosary',
    shortTitle: 'Chaplet & Rosary',
    category: 'Liturgy & Prayer',
    description: 'Today’s Rosary Mysteries and the Divine Mercy Chaplet with guided prayer stepper and audio.',
    defaultSize: 'third',
  },
  'catholic-radio': {
    id: 'catholic-radio',
    title: 'Catholic Radio',
    shortTitle: 'Catholic Radio',
    category: 'Live Media',
    description: 'One-click live streams from EWTN, Vatican Radio, Relevant Radio, and Sacred Chant.',
    defaultSize: 'third',
  },
  'catholic-social': {
    id: 'catholic-social',
    title: 'Catholic Social',
    shortTitle: 'Catholic Social',
    category: 'Live Media',
    description: 'Verified Catholic Facebook dispatches and live Catholic Instagram photo feeds.',
    defaultSize: 'half',
  },
  'catholic-articles': {
    id: 'catholic-articles',
    title: 'Catholic Articles & Designated Reader',
    shortTitle: 'Catholic Articles',
    category: 'News & Reading',
    description: 'Curated and live Catholic journalism with an integrated distraction-free serif reader and audio.',
    defaultSize: 'half',
  },
  'vatican-news': {
    id: 'vatican-news',
    title: 'Vatican News',
    shortTitle: 'Vatican News',
    category: 'News & Reading',
    description: 'Official daily dispatches from the Holy See and global Church coverage.',
    defaultSize: 'half',
  },
  'magisterium-ai': {
    id: 'magisterium-ai',
    title: 'Magisterium AI',
    shortTitle: 'Magisterium AI',
    category: 'Study & Devotion',
    description: 'Ask theological questions grounded in the Catechism, Canon Law, Councils, and Church Fathers.',
    defaultSize: 'third',
  },
  'medjugorje-messages': {
    id: 'medjugorje-messages',
    title: 'Medjugorje Messages',
    shortTitle: 'Medjugorje',
    category: 'Study & Devotion',
    description: 'Browse and listen to monthly messages of Our Lady, Queen of Peace, with Scripture anchors.',
    defaultSize: 'third',
  },
  'catholic-glossary': {
    id: 'catholic-glossary',
    title: 'Catholic Glossary',
    shortTitle: 'Catholic Glossary',
    category: 'Study & Devotion',
    description: 'Daily theological term with instant search, pronunciation, Latin/Greek root, and Catechism references.',
    defaultSize: 'third',
  },
  'divine-office': {
    id: 'divine-office',
    title: 'Divine Office (Liturgy of the Hours)',
    shortTitle: 'Divine Office',
    category: 'Liturgy & Prayer',
    description: 'Daily Liturgy of the Hours synced to the current hour with psalmody, readings, canticle, collect, and audio.',
    defaultSize: 'full',
  },
  'bible-commentary': {
    id: 'bible-commentary',
    title: 'Bible Commentary',
    shortTitle: 'Bible Commentary',
    category: 'Study & Devotion',
    description: 'Daily Gospel commentary from the Church Fathers, Catena Aurea, Cornelius à Lapide, and the Magisterium with audio.',
    defaultSize: 'full',
  },
};

export const DEFAULT_DASHBOARD_WIDGETS: DashboardWidgetConfig[] = [
  { id: 'mass-readings', visible: true, size: 'half' },
  { id: 'ewtn-media', visible: true, size: 'half' },
  { id: 'bible-commentary', visible: true, size: 'full' },
  { id: 'divine-office', visible: true, size: 'full' },
  { id: 'saint-of-the-day', visible: true, size: 'third' },
  { id: 'chaplet-rosary', visible: true, size: 'third' },
  { id: 'catholic-radio', visible: true, size: 'third' },
  { id: 'holy-mass-live', visible: true, size: 'half' },
  { id: 'catholic-social', visible: true, size: 'half' },
  { id: 'catholic-articles', visible: true, size: 'half' },
  { id: 'vatican-news', visible: true, size: 'half' },
  { id: 'magisterium-ai', visible: true, size: 'third' },
  { id: 'medjugorje-messages', visible: true, size: 'third' },
  { id: 'catholic-glossary', visible: true, size: 'third' },
];

export const DASHBOARD_LAYOUT_PRESETS: DashboardLayoutPreset[] = [
  {
    id: 'complete',
    label: 'Complete Sanctum',
    description: 'All 14 essential daily widgets arranged in balanced rows.',
    widgets: DEFAULT_DASHBOARD_WIDGETS,
  },
  {
    id: 'morning-prayer',
    label: 'Morning Prayer',
    description: 'Focus on Daily Mass Readings, Divine Office, Holy Mass Live, Saint of the Day, Chaplet & Rosary, Adoration, and Medjugorje.',
    widgets: [
      { id: 'mass-readings', visible: true, size: 'half' },
      { id: 'holy-mass-live', visible: true, size: 'half' },
      { id: 'bible-commentary', visible: true, size: 'full' },
      { id: 'divine-office', visible: true, size: 'full' },
      { id: 'saint-of-the-day', visible: true, size: 'third' },
      { id: 'chaplet-rosary', visible: true, size: 'third' },
      { id: 'ewtn-media', visible: true, size: 'third' },
      { id: 'medjugorje-messages', visible: true, size: 'full' },
      { id: 'vatican-news', visible: false, size: 'half' },
      { id: 'catholic-radio', visible: false, size: 'third' },
      { id: 'catholic-social', visible: false, size: 'half' },
      { id: 'catholic-articles', visible: false, size: 'half' },
      { id: 'magisterium-ai', visible: false, size: 'third' },
      { id: 'catholic-glossary', visible: false, size: 'third' },
    ],
  },
  {
    id: 'news-study',
    label: 'News & Study',
    description: 'Vatican News, Catholic Articles Reader, Catholic Social, Magisterium AI, Catholic Radio, and Glossary.',
    widgets: [
      { id: 'bible-commentary', visible: true, size: 'full' },
      { id: 'catholic-articles', visible: true, size: 'half' },
      { id: 'vatican-news', visible: true, size: 'half' },
      { id: 'catholic-social', visible: true, size: 'half' },
      { id: 'magisterium-ai', visible: true, size: 'half' },
      { id: 'catholic-glossary', visible: true, size: 'half' },
      { id: 'catholic-radio', visible: true, size: 'half' },
      { id: 'mass-readings', visible: false, size: 'half' },
      { id: 'divine-office', visible: false, size: 'full' },
      { id: 'holy-mass-live', visible: false, size: 'half' },
      { id: 'ewtn-media', visible: false, size: 'half' },
      { id: 'saint-of-the-day', visible: false, size: 'third' },
      { id: 'chaplet-rosary', visible: false, size: 'third' },
      { id: 'medjugorje-messages', visible: false, size: 'third' },
    ],
  },
];

export const DASHBOARD_STORAGE_KEY = 'sanctum_hero_dashboard_layout_v1';
export const HERO_VIEW_MODE_STORAGE_KEY = 'sanctum_hero_view_mode_v1';

export type HeroViewMode = 'dashboard' | 'broadsheet';

export function loadDashboardLayout(): DashboardWidgetConfig[] {
  if (typeof window === 'undefined') return DEFAULT_DASHBOARD_WIDGETS;
  try {
    const raw = window.localStorage.getItem(DASHBOARD_STORAGE_KEY);
    if (!raw) return DEFAULT_DASHBOARD_WIDGETS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_DASHBOARD_WIDGETS;

    const validIds = new Set<DashboardWidgetId>(
      DEFAULT_DASHBOARD_WIDGETS.map((w) => w.id)
    );
    const seen = new Set<DashboardWidgetId>();
    const cleaned: DashboardWidgetConfig[] = [];

    for (const item of parsed) {
      if (
        item &&
        typeof item === 'object' &&
        validIds.has(item.id) &&
        !seen.has(item.id)
      ) {
        seen.add(item.id);
        const size: DashboardWidgetSize =
          item.size === 'third' || item.size === 'half' || item.size === 'full'
            ? item.size
            : DASHBOARD_WIDGET_META[item.id as DashboardWidgetId].defaultSize;
        const height: DashboardWidgetHeight =
          item.height === 'half' || item.height === 'double'
            ? item.height
            : 'full';
        cleaned.push({
          id: item.id,
          visible: Boolean(item.visible),
          size,
          height,
        });
      }
    }

    // Ensure any newly introduced widgets are always included
    for (const def of DEFAULT_DASHBOARD_WIDGETS) {
      if (!seen.has(def.id)) {
        cleaned.push(def);
      }
    }

    return cleaned.length > 0 ? cleaned : DEFAULT_DASHBOARD_WIDGETS;
  } catch {
    return DEFAULT_DASHBOARD_WIDGETS;
  }
}

export function saveDashboardLayout(widgets: DashboardWidgetConfig[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DASHBOARD_STORAGE_KEY, JSON.stringify(widgets));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadHeroViewMode(): HeroViewMode {
  if (typeof window === 'undefined') return 'dashboard';
  try {
    const raw = window.localStorage.getItem(HERO_VIEW_MODE_STORAGE_KEY);
    return raw === 'broadsheet' ? 'broadsheet' : 'dashboard';
  } catch {
    return 'dashboard';
  }
}

export function saveHeroViewMode(mode: HeroViewMode): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(HERO_VIEW_MODE_STORAGE_KEY, mode);
  } catch {
    // Ignore storage quota errors
  }
}

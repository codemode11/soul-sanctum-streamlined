export type DashboardBackgroundId =
  | 'white-indigo'
  | 'dark-brown-white'
  | 'dark-brown-parchment'
  | 'parchment-white'
  | 'midnight-parchment'
  | 'burgundy-ivory'
  | 'frosted-glass';

export interface DashboardBackgroundOption {
  id: DashboardBackgroundId;
  label: string;
  description: string;
  /** Full-page vertical background gradient class (literal Tailwind v4 string). */
  bgClass: string;
  /** Compact swatch preview class inside the Settings dropdown menu. */
  swatchClass: string;
  /** True when the upper edge behind the masthead is dark so header text switches to light/gold. */
  topIsDark: boolean;
  /** True when layered frosted glass refraction, sheen, and etched grain should render. */
  isFrostedGlass?: boolean;
}

export const DASHBOARD_BACKGROUND_STORAGE_KEY = 'soul_sanctum_dashboard_bg_v2';

export const DEFAULT_DASHBOARD_BACKGROUND_ID: DashboardBackgroundId = 'dark-brown-white';

export const DASHBOARD_BACKGROUND_OPTIONS: DashboardBackgroundOption[] = [
  {
    id: 'dark-brown-white',
    label: 'White to Dark Brown',
    description: 'Pure white masthead fading to espresso umber',
    bgClass:
      'bg-[linear-gradient(180deg,#FFFFFF_0%,#FFFFFF_9%,#F4EFE9_20%,#E2D7CB_34%,#B8A390_50%,#7A5D47_68%,#452F20_84%,#1C120C_100%)]',
    swatchClass:
      'bg-[linear-gradient(180deg,#FFFFFF_0%,#E2D7CB_34%,#7A5D47_70%,#1C120C_100%)]',
    topIsDark: false,
    isFrostedGlass: true,
  },
  {
    id: 'dark-brown-parchment',
    label: 'Parchment to Dark Brown',
    description: 'Warm parchment masthead fading to deep walnut',
    bgClass:
      'bg-[linear-gradient(180deg,#F4ECE0_0%,#F4ECE0_10%,#E7DAC4_24%,#CBB597_42%,#9B7F5E_60%,#634630_78%,#362317_90%,#1C120C_100%)]',
    swatchClass:
      'bg-[linear-gradient(180deg,#F4ECE0_0%,#CBB597_40%,#634630_76%,#1C120C_100%)]',
    topIsDark: false,
    isFrostedGlass: true,
  },
  {
    id: 'parchment-white',
    label: 'White to Parchment',
    description: 'Luminous white masthead fading to warm cream',
    bgClass:
      'bg-[linear-gradient(180deg,#FFFFFF_0%,#FFFFFF_12%,#FAF6EF_30%,#F2E9DA_55%,#E9DAC1_78%,#DECBA9_100%)]',
    swatchClass:
      'bg-[linear-gradient(180deg,#FFFFFF_0%,#F2E9DA_55%,#DECBA9_100%)]',
    topIsDark: false,
    isFrostedGlass: true,
  },
  {
    id: 'white-indigo',
    label: 'White to Midnight Indigo',
    description: 'Sanctuary ivory fading to dusk indigo',
    bgClass:
      'bg-[linear-gradient(180deg,#FFFFFF_0%,#FFFFFF_9%,#F8F7FA_18%,#EAE7F1_29%,#CFC8DF_42%,#9B8FB8_56%,#5F527E_70%,#352A46_83%,#221D36_93%,#111022_100%)]',
    swatchClass:
      'bg-[linear-gradient(180deg,#FFFFFF_0%,#CFC8DF_42%,#5F527E_74%,#111022_100%)]',
    topIsDark: false,
    isFrostedGlass: true,
  },
  {
    id: 'midnight-parchment',
    label: 'Dark Blue & White',
    description: 'Pure white masthead fading to classic dark blue',
    bgClass:
      'bg-[linear-gradient(180deg,#FFFFFF_0%,#FFFFFF_9%,#F0F3FA_20%,#CFD8EE_35%,#8398C9_53%,#3152A0_72%,#112C73_87%,#071642_100%)]',
    swatchClass:
      'bg-[linear-gradient(180deg,#FFFFFF_0%,#CFD8EE_36%,#3152A0_72%,#071642_100%)]',
    topIsDark: false,
    isFrostedGlass: true,
  },
  {
    id: 'burgundy-ivory',
    label: 'White to Cardinal Burgundy',
    description: 'Pure ivory masthead fading to liturgical crimson',
    bgClass:
      'bg-[linear-gradient(180deg,#FFFFFF_0%,#FFFFFF_9%,#F7F0EE_20%,#E7D3CF_34%,#BE9592_52%,#82434A_70%,#4E1A25_86%,#2D0C14_100%)]',
    swatchClass:
      'bg-[linear-gradient(180deg,#FFFFFF_0%,#E2CBC7_38%,#7D3B44_72%,#2D0C14_100%)]',
    topIsDark: false,
    isFrostedGlass: true,
  },
  {
    id: 'frosted-glass',
    label: 'Light Limestone',
    description: 'Pale limestone with smooth frosted glass effect',
    bgClass:
      'bg-[linear-gradient(180deg,#F7F5F0_0%,#EFECE5_28%,#E5E1D8_64%,#DAD5CA_100%)]',
    swatchClass:
      'bg-[linear-gradient(135deg,#FAF9F5_0%,#EAE6DC_42%,#DCD7CC_72%,#CFC9BC_100%)] ring-1 ring-inset ring-white/80',
    topIsDark: false,
    isFrostedGlass: true,
  },
];

export function getDashboardBackgroundOption(
  id: string | null | undefined
): DashboardBackgroundOption {
  return (
    DASHBOARD_BACKGROUND_OPTIONS.find((opt) => opt.id === id) ||
    DASHBOARD_BACKGROUND_OPTIONS.find((opt) => opt.id === DEFAULT_DASHBOARD_BACKGROUND_ID)!
  );
}

export function loadDashboardBackgroundId(): DashboardBackgroundId {
  if (typeof window === 'undefined') return DEFAULT_DASHBOARD_BACKGROUND_ID;
  try {
    const saved = window.localStorage.getItem(DASHBOARD_BACKGROUND_STORAGE_KEY);
    if (saved && DASHBOARD_BACKGROUND_OPTIONS.some((opt) => opt.id === saved)) {
      return saved as DashboardBackgroundId;
    }
  } catch {
    // Ignore storage errors (e.g., private browsing)
  }
  return DEFAULT_DASHBOARD_BACKGROUND_ID;
}

export function saveDashboardBackgroundId(id: DashboardBackgroundId): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DASHBOARD_BACKGROUND_STORAGE_KEY, id);
  } catch {
    // Ignore storage errors
  }
}

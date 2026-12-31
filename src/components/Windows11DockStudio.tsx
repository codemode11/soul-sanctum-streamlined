import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Download,
  FolderOpen,
  Globe,
  Terminal,
  Code2,
  FileText,
  Settings,
  Music,
  MessageSquare,
  Calculator,
  Mail,
  Image as ImageIcon,
  Search,
  Wifi,
  Volume2,
  BatteryCharging,
  Sun,
  Bluetooth,
  Moon,
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
  RotateCcw,
  Copy,
  Check,
  Minus,
  Square,
  X,
  Power,
  Monitor,
  Layers,
  ShieldCheck,
  Sparkles,
  BookOpen,
  Radio,
  Headphones,
  Clock as ClockIcon,
  Disc3,
  Cpu,
  HardDrive,
  Shield,
  Cloud,
  Usb,
  Activity,
} from 'lucide-react';
import darkWallpaper from '../assets/images/win11_bloom_dark_wallpaper_1798438297936.jpg';
import lightWallpaper from '../assets/images/win11_bloom_light_wallpaper_1798438303225.jpg';

type DockPosition = 'bottom' | 'left' | 'right' | 'top';
type DockMaterial = 'acrylic-dark' | 'acrylic-light' | 'mica-slate' | 'obsidian';
type StudioTab = 'desktop' | 'apps' | 'source' | 'install';

interface PinnedAppEntry {
  id: string;
  name: string;
  executable: string;
  arguments: string;
  accent: string;
  iconKey?: string;
}

interface DockConfig {
  position: DockPosition;
  material: DockMaterial;
  iconSize: number;
  magnification: boolean;
  magnificationScale: number;
  spacing: number;
  cornerRadius: number;
  autoHide: boolean;
  hideNativeTaskbar: boolean;
  reserveWorkArea: boolean;
  showStartButton: boolean;
  showTrayChevron: boolean;
  showHardwareMeters: boolean;
  showSystemTray: boolean;
  showClock: boolean;
  pinnedApps: PinnedAppEntry[];
}

interface SimulatedWindow {
  id: string;
  appId: string;
  title: string;
  minimized: boolean;
  maximized: boolean;
  zIndex: number;
}

interface SourceFileItem {
  name: string;
  content: string;
  bytes: number;
}

const DEFAULT_PINNED_APPS: PinnedAppEntry[] = [
  { id: 'verbum', name: 'Verbum', executable: '%LocalAppData%\\Verbum\\Verbum.exe', arguments: '', accent: '#7F1D1D', iconKey: 'verbum' },
  { id: 'word', name: 'Word', executable: 'winword.exe', arguments: '', accent: '#1D4ED8', iconKey: 'word' },
  { id: 'vivaldi', name: 'Vivaldi', executable: '%LocalAppData%\\Vivaldi\\Application\\vivaldi.exe', arguments: '', accent: '#DC2626', iconKey: 'vivaldi' },
  { id: 'fio', name: 'Fio', executable: 'https://app.fio.fm', arguments: '', accent: '#B45309', iconKey: 'fio' },
  { id: 'pocketcasts', name: 'Pocket Casts', executable: 'https://play.pocketcasts.com', arguments: '', accent: '#E11D48', iconKey: 'pocketcasts' },
  { id: 'soulsanctum', name: 'Soul Sanctum', executable: 'https://soul-sanctum.vercel.app', arguments: '', accent: '#5B341D', iconKey: 'soulsanctum' },
  { id: 'dopamine3', name: 'Dopamine 3', executable: '%LocalAppData%\\Programs\\Dopamine\\Dopamine.exe', arguments: '', accent: '#7C3AED', iconKey: 'dopamine3' },
  { id: 'pdfgear', name: 'PDFGear', executable: '%ProgramFiles(x86)%\\PDFgear\\PDFgear.exe', arguments: '', accent: '#BE123C', iconKey: 'pdfgear' },
  { id: 'calculator', name: 'Calculator', executable: 'calc.exe', arguments: '', accent: '#0F766E', iconKey: 'calc' },
  { id: 'clock', name: 'Clock', executable: 'ms-clock:', arguments: '', accent: '#0284C7', iconKey: 'clock' },
  { id: 'musicplayer', name: 'Music Player', executable: 'mswindowsmusic:', arguments: '', accent: '#C026D3', iconKey: 'music' },
];

const QUICK_ADD_PRESETS: PinnedAppEntry[] = [
  { id: 'explorer', name: 'File Explorer', executable: 'explorer.exe', arguments: '', accent: '#D97706', iconKey: 'explorer' },
  { id: 'terminal', name: 'Windows Terminal', executable: 'wt.exe', arguments: '', accent: '#334155', iconKey: 'terminal' },
  { id: 'vscode', name: 'VS Code', executable: 'code', arguments: '', accent: '#2563EB', iconKey: 'vscode' },
  { id: 'outlook', name: 'Outlook', executable: 'olk.exe', arguments: '', accent: '#0369A1', iconKey: 'mail' },
  { id: 'settings', name: 'Windows Settings', executable: 'ms-settings:', arguments: '', accent: '#475569', iconKey: 'settings' },
  { id: 'photos', name: 'Photos', executable: 'ms-photos:', arguments: '', accent: '#2563EB', iconKey: 'image' },
];

const DEFAULT_CONFIG: DockConfig = {
  position: 'bottom',
  material: 'acrylic-dark',
  iconSize: 42,
  magnification: true,
  magnificationScale: 1.42,
  spacing: 7,
  cornerRadius: 20,
  autoHide: false,
  hideNativeTaskbar: true,
  reserveWorkArea: true,
  showStartButton: true,
  showTrayChevron: true,
  showHardwareMeters: true,
  showSystemTray: true,
  showClock: true,
  pinnedApps: DEFAULT_PINNED_APPS,
};

const STORAGE_KEY = 'aerodock11_config_v2';

function loadSavedConfig(): DockConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
      pinnedApps: Array.isArray(parsed?.pinnedApps) && parsed.pinnedApps.length > 0 ? parsed.pinnedApps : DEFAULT_PINNED_APPS,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

function renderAppGlyph(app: PinnedAppEntry, sizePx: number) {
  const iconSize = Math.round(sizePx * 0.5);
  const key = app.iconKey || app.id;
  switch (key) {
    case 'verbum':
      return <BookOpen style={{ width: iconSize, height: iconSize }} className="text-amber-100" strokeWidth={1.9} />;
    case 'word':
      return (
        <span className="font-bold text-white tracking-tight select-none" style={{ fontSize: Math.round(sizePx * 0.44) }}>
          W
        </span>
      );
    case 'vivaldi':
      return (
        <span className="font-extrabold text-white tracking-tight select-none" style={{ fontSize: Math.round(sizePx * 0.46) }}>
          V
        </span>
      );
    case 'fio':
      return <Radio style={{ width: iconSize, height: iconSize }} className="text-amber-50" strokeWidth={1.95} />;
    case 'pocketcasts':
      return <Headphones style={{ width: iconSize, height: iconSize }} className="text-rose-50" strokeWidth={1.95} />;
    case 'soulsanctum':
      return (
        <svg viewBox="0 0 24 24" style={{ width: iconSize, height: iconSize }} className="text-amber-300" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M12 3v18M6.5 9h11" />
        </svg>
      );
    case 'dopamine3':
      return <Disc3 style={{ width: iconSize, height: iconSize }} className="text-violet-100" strokeWidth={1.95} />;
    case 'pdfgear':
      return <FileText style={{ width: iconSize, height: iconSize }} className="text-rose-50" strokeWidth={1.95} />;
    case 'calc':
    case 'calculator':
      return <Calculator style={{ width: iconSize, height: iconSize }} className="text-teal-50" strokeWidth={1.9} />;
    case 'clock':
      return <ClockIcon style={{ width: iconSize, height: iconSize }} className="text-sky-50" strokeWidth={1.9} />;
    case 'music':
    case 'musicplayer':
      return <Music style={{ width: iconSize, height: iconSize }} className="text-fuchsia-50" strokeWidth={1.95} />;
    case 'explorer':
      return <FolderOpen style={{ width: iconSize, height: iconSize }} className="text-amber-50" strokeWidth={1.85} />;
    case 'edge':
      return <Globe style={{ width: iconSize, height: iconSize }} className="text-sky-50" strokeWidth={1.85} />;
    case 'terminal':
      return <Terminal style={{ width: iconSize, height: iconSize }} className="text-slate-100" strokeWidth={1.9} />;
    case 'vscode':
      return <Code2 style={{ width: iconSize, height: iconSize }} className="text-blue-50" strokeWidth={1.9} />;
    case 'settings':
      return <Settings style={{ width: iconSize, height: iconSize }} className="text-slate-100" strokeWidth={1.85} />;
    case 'chat':
      return <MessageSquare style={{ width: iconSize, height: iconSize }} className="text-indigo-50" strokeWidth={1.85} />;
    case 'mail':
      return <Mail style={{ width: iconSize, height: iconSize }} className="text-sky-50" strokeWidth={1.85} />;
    case 'image':
      return <ImageIcon style={{ width: iconSize, height: iconSize }} className="text-blue-50" strokeWidth={1.85} />;
    default:
      return (
        <span className="font-semibold text-white select-none" style={{ fontSize: Math.round(sizePx * 0.38) }}>
          {(app.name || 'A').slice(0, 1).toUpperCase()}
        </span>
      );
  }
}

function renderSimulatedWindowBody(
  appId: string,
  isLight: boolean,
  metrics: { cpu: number; ram: number; gpu: number }
) {
  const mutedText = isLight ? 'text-slate-600' : 'text-slate-400';
  const strongText = isLight ? 'text-slate-900' : 'text-slate-100';
  const rowBorder = isLight ? 'border-slate-200' : 'border-slate-800';

  if (appId === 'taskmgr') {
    const cards = [
      { label: 'CPU Utilization', value: `${metrics.cpu}%`, sub: '12 Cores · 3.85 GHz', pct: metrics.cpu, color: 'bg-sky-400' },
      { label: 'Memory (RAM)', value: `${metrics.ram}%`, sub: `${((metrics.ram / 100) * 32).toFixed(1)} / 32.0 GB DDR5`, pct: metrics.ram, color: 'bg-violet-400' },
      { label: 'GPU Engine (3D)', value: `${metrics.gpu}%`, sub: 'DirectX 12 · Hardware Accelerated', pct: metrics.gpu, color: 'bg-emerald-400' },
    ];
    return (
      <div className="p-4 h-full overflow-auto space-y-3">
        <div className={`text-xs font-medium ${mutedText}`}>Real-Time Performance (Windows 11 kernel32 &amp; pdh counters)</div>
        <div className="space-y-3">
          {cards.map((c) => (
            <div key={c.label} className={`p-3 rounded-lg border ${rowBorder} space-y-1.5`}>
              <div className="flex items-baseline justify-between">
                <span className={`text-xs font-semibold ${strongText}`}>{c.label}</span>
                <span className={`font-mono text-sm font-semibold tabular-nums ${strongText}`}>{c.value}</span>
              </div>
              <div className={`h-1.5 w-full rounded-full overflow-hidden ${isLight ? 'bg-slate-200' : 'bg-slate-800'}`}>
                <div className={`h-full rounded-full transition-all duration-500 ${c.color}`} style={{ width: `${c.pct}%` }} />
              </div>
              <div className={`text-[11px] ${mutedText}`}>{c.sub}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (appId === 'soulsanctum') {
    return (
      <div className="p-5 h-full flex flex-col justify-between bg-[#1A110B] text-amber-50">
        <div className="space-y-2">
          <div className="text-[11px] uppercase tracking-[0.18em] text-amber-300/80">Soul Sanctum · Daily Companion</div>
          <div className="text-base font-semibold">Feast of the Holy Family · December 27, 2026</div>
          <p className="text-xs text-amber-100/75 leading-relaxed">
            Daily Mass Readings, Liturgy of the Hours, Saint of the Day, Catechism, and Eucharistic Miracles gallery ready in one click from your Windows 11 dock.
          </p>
        </div>
        <a
          href="/"
          className="inline-flex items-center justify-center self-start px-3.5 py-1.5 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-medium hover:bg-amber-500/30 transition-colors"
        >
          Open Soul Sanctum Home
        </a>
      </div>
    );
  }

  if (appId === 'verbum') {
    return (
      <div className="p-5 h-full overflow-auto space-y-3 text-xs">
        <div className={`font-semibold text-sm ${strongText}`}>Verbum Catholic Bible Study — Luke 2:41–52</div>
        <p className={`${mutedText} leading-relaxed`}>
          “Did you not know that I must be in my Father’s house?” — Cross-referenced with Catechism of the Catholic Church §§531–534, Catena Aurea, and Summa Theologiae III, Q. 36.
        </p>
        <div className={`pt-2 border-t ${rowBorder} flex items-center justify-between ${mutedText}`}>
          <span>RSV-2CE · Latin Vulgate Parallel</span>
          <span>Patristic Commentary Ready</span>
        </div>
      </div>
    );
  }

  if (appId === 'dopamine3' || appId === 'musicplayer' || appId === 'fio' || appId === 'pocketcasts') {
    const labels: Record<string, { now: string; artist: string }> = {
      dopamine3: { now: 'Ave Verum Corpus, K. 618', artist: 'Wolfgang Amadeus Mozart · FLAC 24-bit' },
      musicplayer: { now: 'Cantique de Jean Racine, Op. 11', artist: 'Gabriel Fauré · Local Library' },
      fio: { now: 'Vespers & Sacred Polyphony Radio', artist: 'Fio Catholic Audio · Streaming' },
      pocketcasts: { now: 'The Bible in a Year — Day 361', artist: 'Fr. Mike Schmitz · 22m remaining' },
    };
    const info = labels[appId];
    return (
      <div className="p-5 h-full flex flex-col justify-between">
        <div className="space-y-1.5">
          <div className={`text-[11px] uppercase tracking-wider ${mutedText}`}>Now Playing</div>
          <div className={`text-sm font-semibold ${strongText}`}>{info.now}</div>
          <div className={`text-xs ${mutedText}`}>{info.artist}</div>
        </div>
        <div className="space-y-2">
          <div className={`h-1.5 rounded-full overflow-hidden ${isLight ? 'bg-slate-200' : 'bg-slate-800'}`}>
            <div className="h-full w-2/3 bg-sky-400 rounded-full" />
          </div>
          <div className={`flex justify-between text-[11px] font-mono tabular-nums ${mutedText}`}>
            <span>2:14</span>
            <span>3:28</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-5 h-full flex flex-col justify-between text-sm ${strongText}`}>
      <div className="space-y-2">
        <p className="font-semibold">Windows 11 Application Window</p>
        <p className={`text-xs leading-relaxed ${mutedText}`}>
          Maximize this window while toggling <strong className={strongText}>Reserve Screen Space</strong> or{' '}
          <strong className={strongText}>Auto-Hide Dock</strong> to test how AeroDock 11 manages desktop geometry.
        </p>
      </div>
      <div className={`text-xs ${mutedText} pt-3 border-t ${rowBorder}`}>
        Click the app icon in the dock to minimize or restore this window.
      </div>
    </div>
  );
}

export const Windows11DockStudio: React.FC = () => {
  const [config, setConfig] = useState<DockConfig>(loadSavedConfig);
  const [activeTab, setActiveTab] = useState<StudioTab>('desktop');
  const [now, setNow] = useState<Date>(() => new Date());
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadFeedback, setDownloadFeedback] = useState<string | null>(null);

  // Live hardware monitor readout for CPU / RAM / GPU preview
  const [hwMetrics, setHwMetrics] = useState({ cpu: 18, ram: 46, gpu: 12 });

  // Desktop simulator interactive state
  const [windows, setWindows] = useState<SimulatedWindow[]>([
    { id: 'win-verbum', appId: 'verbum', title: 'Verbum — Scripture & Catechism', minimized: false, maximized: false, zIndex: 10 },
    { id: 'win-soulsanctum', appId: 'soulsanctum', title: 'Soul Sanctum — Daily Companion', minimized: false, maximized: false, zIndex: 11 },
  ]);
  const [zCounter, setZCounter] = useState(12);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [chevronMenuOpen, setChevronMenuOpen] = useState(false);
  const [quickSettingsOpen, setQuickSettingsOpen] = useState(false);
  const [clockFlyoutOpen, setClockFlyoutOpen] = useState(false);
  const [startSearch, setStartSearch] = useState('');
  const [wifiOn, setWifiOn] = useState(true);
  const [btOn, setBtOn] = useState(true);
  const [nightLightOn, setNightLightOn] = useState(false);
  const [volume, setVolume] = useState(72);
  const [brightness, setBrightness] = useState(86);

  // Hover magnification + auto-hide state
  const dockRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);
  const [hoveredAppId, setHoveredAppId] = useState<string | null>(null);
  const [dockRevealed, setDockRevealed] = useState(true);

  // Pinned apps custom form state
  const [newAppName, setNewAppName] = useState('');
  const [newAppExe, setNewAppExe] = useState('');
  const [newAppArgs, setNewAppArgs] = useState('');
  const [newAppAccent, setNewAppAccent] = useState('#2563EB');

  // Source inspector state
  const [sourceFiles, setSourceFiles] = useState<SourceFileItem[]>([]);
  const [sourceLoading, setSourceLoading] = useState(false);
  const [selectedSourceName, setSelectedSourceName] = useState<string>('MainWindow.xaml.cs');
  const [copiedSource, setCopiedSource] = useState(false);

  useEffect(() => {
    document.title = 'AeroDock 11 — Native Windows 11 Taskbar Replacement Dock';
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage errors
    }
  }, [config]);

  useEffect(() => {
    const clockId = window.setInterval(() => setNow(new Date()), 1000);
    const metricId = window.setInterval(() => {
      setHwMetrics((prev) => ({
        cpu: Math.max(4, Math.min(89, prev.cpu + Math.round((Math.random() - 0.48) * 7))),
        ram: Math.max(32, Math.min(78, prev.ram + Math.round((Math.random() - 0.5) * 2))),
        gpu: Math.max(2, Math.min(72, prev.gpu + Math.round((Math.random() - 0.49) * 6))),
      }));
    }, 1800);
    return () => {
      window.clearInterval(clockId);
      window.clearInterval(metricId);
    };
  }, []);

  useEffect(() => {
    if (!config.autoHide) {
      setDockRevealed(true);
    }
  }, [config.autoHide]);

  useEffect(() => {
    if (activeTab !== 'source' || sourceFiles.length > 0) return;
    setSourceLoading(true);
    fetch('/api/windows11-dock/files')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Failed to load source files'))))
      .then((data: { files?: SourceFileItem[] }) => {
        if (Array.isArray(data.files)) {
          setSourceFiles(data.files);
          if (data.files.length > 0 && !data.files.some((f) => f.name === selectedSourceName)) {
            setSelectedSourceName(data.files[0].name);
          }
        }
      })
      .catch(() => {})
      .finally(() => setSourceLoading(false));
  }, [activeTab, sourceFiles.length, selectedSourceName]);

  const configJsonText = useMemo(() => {
    const exportObj = {
      position: config.position,
      material: config.material,
      iconSize: config.iconSize,
      magnification: config.magnification,
      magnificationScale: config.magnificationScale,
      spacing: config.spacing,
      cornerRadius: config.cornerRadius,
      autoHide: config.autoHide,
      hideNativeTaskbar: config.hideNativeTaskbar,
      reserveWorkArea: config.reserveWorkArea,
      showStartButton: config.showStartButton,
      showTrayChevron: config.showTrayChevron,
      showHardwareMeters: config.showHardwareMeters,
      showSystemTray: config.showSystemTray,
      showClock: config.showClock,
      pinnedApps: config.pinnedApps.map(({ id, name, executable, arguments: args, accent }) => ({
        id,
        name,
        executable,
        arguments: args,
        accent,
      })),
    };
    return JSON.stringify(exportObj, null, 2);
  }, [config]);

  const allSourceFiles = useMemo<SourceFileItem[]>(() => {
    return [
      { name: 'dock-config.json (Your Custom Settings)', content: configJsonText, bytes: configJsonText.length },
      ...sourceFiles,
    ];
  }, [configJsonText, sourceFiles]);

  const activeSourceFile = useMemo(() => {
    return allSourceFiles.find((f) => f.name === selectedSourceName) || allSourceFiles[0] || null;
  }, [allSourceFiles, selectedSourceName]);

  const isLightMaterial = config.material === 'acrylic-light';
  const isVertical = config.position === 'left' || config.position === 'right';

  const dockShellStyle = useMemo(() => {
    switch (config.material) {
      case 'acrylic-light':
        return 'bg-white/80 border-white/85 text-slate-900 shadow-[0_18px_48px_rgba(15,23,42,0.18)]';
      case 'mica-slate':
        return 'bg-[#1D2432]/88 border-white/14 text-slate-100 shadow-[0_20px_54px_rgba(0,0,0,0.48)]';
      case 'obsidian':
        return 'bg-[#090C12]/92 border-white/12 text-slate-100 shadow-[0_22px_60px_rgba(0,0,0,0.62)]';
      default:
        return 'bg-[#121824]/78 border-white/16 text-slate-100 shadow-[0_20px_54px_rgba(0,0,0,0.46)]';
    }
  }, [config.material]);

  const closeAllFlyouts = () => {
    setStartMenuOpen(false);
    setChevronMenuOpen(false);
    setQuickSettingsOpen(false);
    setClockFlyoutOpen(false);
  };

  const computeScaleForItem = (id: string) => {
    if (!config.magnification || !pointerPos) return 1;
    const el = itemRefs.current[id];
    if (!el) return 1;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = isVertical ? Math.abs(pointerPos.y - cy) : Math.abs(pointerPos.x - cx);
    const radius = config.iconSize * 2.55;
    if (dist >= radius) return 1;
    const factor = Math.cos((dist / radius) * (Math.PI / 2));
    return 1 + (config.magnificationScale - 1) * factor * factor;
  };

  const openOrToggleApp = (app: PinnedAppEntry) => {
    closeAllFlyouts();

    const existing = windows.find((w) => w.appId === app.id);
    if (!existing) {
      const nextZ = zCounter + 1;
      setZCounter(nextZ);
      setWindows((prev) => [
        ...prev,
        { id: `win-${app.id}-${Date.now()}`, appId: app.id, title: app.name, minimized: false, maximized: false, zIndex: nextZ },
      ]);
      return;
    }

    const topVisibleZ = Math.max(0, ...windows.filter((w) => !w.minimized).map((w) => w.zIndex));
    if (existing.minimized) {
      const nextZ = zCounter + 1;
      setZCounter(nextZ);
      setWindows((prev) => prev.map((w) => (w.id === existing.id ? { ...w, minimized: false, zIndex: nextZ } : w)));
    } else if (existing.zIndex === topVisibleZ) {
      setWindows((prev) => prev.map((w) => (w.id === existing.id ? { ...w, minimized: true } : w)));
    } else {
      const nextZ = zCounter + 1;
      setZCounter(nextZ);
      setWindows((prev) => prev.map((w) => (w.id === existing.id ? { ...w, zIndex: nextZ } : w)));
    }
  };

  const openTaskManagerWindow = () => {
    closeAllFlyouts();
    const existing = windows.find((w) => w.appId === 'taskmgr');
    const nextZ = zCounter + 1;
    setZCounter(nextZ);
    if (existing) {
      setWindows((prev) => prev.map((w) => (w.id === existing.id ? { ...w, minimized: false, zIndex: nextZ } : w)));
    } else {
      setWindows((prev) => [
        ...prev,
        { id: 'win-taskmgr', appId: 'taskmgr', title: 'Task Manager — Performance', minimized: false, maximized: false, zIndex: nextZ },
      ]);
    }
  };

  const focusWindow = (winId: string) => {
    const nextZ = zCounter + 1;
    setZCounter(nextZ);
    setWindows((prev) => prev.map((w) => (w.id === winId ? { ...w, zIndex: nextZ, minimized: false } : w)));
  };

  const toggleMaximizeWindow = (winId: string) => {
    const nextZ = zCounter + 1;
    setZCounter(nextZ);
    setWindows((prev) => prev.map((w) => (w.id === winId ? { ...w, maximized: !w.maximized, zIndex: nextZ } : w)));
  };

  const minimizeWindow = (winId: string) => {
    setWindows((prev) => prev.map((w) => (w.id === winId ? { ...w, minimized: true } : w)));
  };

  const closeWindow = (winId: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== winId));
  };

  const showDesktop = () => {
    const anyOpen = windows.some((w) => !w.minimized);
    setWindows((prev) => prev.map((w) => ({ ...w, minimized: anyOpen })));
    closeAllFlyouts();
  };

  const handleDownloadZip = async () => {
    setIsDownloading(true);
    setDownloadFeedback(null);
    try {
      const res = await fetch('/api/windows11-dock/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: configJsonText,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'AeroDock11-Windows11.zip';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setDownloadFeedback('Downloaded AeroDock11-Windows11.zip with all 11 apps and live CPU/RAM/GPU/Chevron tray widgets.');
    } catch {
      setDownloadFeedback('Download failed. Please retry in a moment.');
    } finally {
      setIsDownloading(false);
    }
  };

  const addCustomApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAppName.trim() || !newAppExe.trim()) return;
    const entry: PinnedAppEntry = {
      id: `custom-${Date.now()}`,
      name: newAppName.trim(),
      executable: newAppExe.trim(),
      arguments: newAppArgs.trim(),
      accent: newAppAccent,
    };
    setConfig((prev) => ({ ...prev, pinnedApps: [...prev.pinnedApps, entry] }));
    setNewAppName('');
    setNewAppExe('');
    setNewAppArgs('');
  };

  const movePinnedApp = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= config.pinnedApps.length) return;
    setConfig((prev) => {
      const next = [...prev.pinnedApps];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return { ...prev, pinnedApps: next };
    });
  };

  const removePinnedApp = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      pinnedApps: prev.pinnedApps.filter((a) => a.id !== id),
    }));
  };

  const copyActiveSource = async () => {
    if (!activeSourceFile) return;
    try {
      await navigator.clipboard.writeText(activeSourceFile.content);
      setCopiedSource(true);
      window.setTimeout(() => setCopiedSource(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const topVisibleZ = Math.max(0, ...windows.filter((w) => !w.minimized).map((w) => w.zIndex));
  const timeString = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const dateString = now.toLocaleDateString([], { month: 'short', day: 'numeric' });
  const fullDateString = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  const dockReservedPx = config.reserveWorkArea && !config.autoHide ? config.iconSize + 36 : 0;
  const nativeTaskbarPx = !config.hideNativeTaskbar ? 46 : 0;
  const maxInsets = {
    bottom: (config.position === 'bottom' ? dockReservedPx : 0) + nativeTaskbarPx,
    top: config.position === 'top' ? dockReservedPx : 0,
    left: config.position === 'left' ? dockReservedPx : 0,
    right: config.position === 'right' ? dockReservedPx : 0,
  };

  const dockPlacementClass = useMemo(() => {
    const hiddenTransform = config.autoHide && !dockRevealed;
    if (config.position === 'top') {
      return `top-3 left-1/2 -translate-x-1/2 ${hiddenTransform ? '-translate-y-[125%] opacity-0' : 'translate-y-0 opacity-100'}`;
    }
    if (config.position === 'left') {
      return `left-3 top-1/2 -translate-y-1/2 ${hiddenTransform ? '-translate-x-[125%] opacity-0' : 'translate-x-0 opacity-100'}`;
    }
    if (config.position === 'right') {
      return `right-3 top-1/2 -translate-y-1/2 ${hiddenTransform ? 'translate-x-[125%] opacity-0' : 'translate-x-0 opacity-100'}`;
    }
    const bottomOffset = !config.hideNativeTaskbar ? 'bottom-14' : 'bottom-3';
    return `${bottomOffset} left-1/2 -translate-x-1/2 ${hiddenTransform ? 'translate-y-[125%] opacity-0' : 'translate-y-0 opacity-100'}`;
  }, [config.position, config.autoHide, config.hideNativeTaskbar, dockRevealed]);

  return (
    <div
      className="min-h-screen bg-[#0B0F17] text-slate-100 flex flex-col selection:bg-sky-500/30 selection:text-sky-100"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* Top Bar Contract: 3 exact zones separated by gap-8 */}
      <header className="h-16 px-6 border-b border-slate-800/90 bg-[#0D121C] flex items-center justify-between gap-8 shrink-0">
        <a
          href="/windows11-dock"
          className="text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          AeroDock 11
        </a>

        <nav className="flex items-center gap-6 overflow-x-auto" aria-label="Studio sections">
          {(
            [
              { id: 'desktop', label: 'Live Desktop' },
              { id: 'apps', label: 'Pinned Apps' },
              { id: 'source', label: 'Source Code' },
              { id: 'install', label: 'Install Guide' },
            ] as { id: StudioTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                activeTab === tab.id
                  ? 'text-white border-sky-400'
                  : 'text-slate-400 border-transparent hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleDownloadZip}
            disabled={isDownloading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 disabled:opacity-60 text-slate-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isDownloading ? 'Packaging ZIP...' : 'Download Windows 11 App'}</span>
          </button>
        </div>
      </header>

      {downloadFeedback && (
        <div className="px-6 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs text-slate-300">
          <span>{downloadFeedback}</span>
          <button
            type="button"
            onClick={() => setDownloadFeedback(null)}
            className="text-slate-400 hover:text-white cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* TAB 1: LIVE INTERACTIVE WINDOWS 11 DESKTOP SIMULATOR + CUSTOMIZER */}
      {activeTab === 'desktop' && (
        <main className="flex-1 flex flex-col lg:flex-row min-h-0">
          <section className="flex-1 p-4 lg:p-6 flex flex-col min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3">
              <div>
                <h1 className="text-lg font-semibold text-white tracking-tight">
                  Interactive Windows 11 Taskbar Replacement Preview
                </h1>
                <p className="text-xs text-slate-400 mt-0.5">
                  Windows 11 (.NET 8 WPF) · {config.pinnedApps.length} pinned apps · Chevron · Live CPU / RAM / GPU · Quick Settings · Time &amp; Date
                </p>
              </div>
              <div className="text-xs text-slate-400 tabular-nums">
                {config.hideNativeTaskbar ? 'Native taskbar hidden' : 'Native taskbar visible'}
              </div>
            </div>

            {/* Simulated Desktop Monitor Frame */}
            <div
              className="relative flex-1 min-h-[540px] lg:min-h-[620px] rounded-xl overflow-hidden border border-slate-800 bg-slate-950 select-none"
              onClick={closeAllFlyouts}
            >
              <img
                src={isLightMaterial ? lightWallpaper : darkWallpaper}
                alt="Windows 11 desktop backdrop"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none transition-opacity duration-300"
              />
              {nightLightOn && (
                <div className="absolute inset-0 bg-amber-500/15 mix-blend-multiply pointer-events-none" />
              )}

              {/* Auto-Hide Edge Trigger */}
              {config.autoHide && (
                <div
                  onMouseEnter={() => setDockRevealed(true)}
                  className={
                    config.position === 'top'
                      ? 'absolute top-0 inset-x-0 h-5 z-40'
                      : config.position === 'left'
                      ? 'absolute left-0 inset-y-0 w-5 z-40'
                      : config.position === 'right'
                      ? 'absolute right-0 inset-y-0 w-5 z-40'
                      : 'absolute bottom-0 inset-x-0 h-5 z-40'
                  }
                />
              )}

              {/* Simulated Open Application Windows */}
              {windows.map((win, idx) => {
                if (win.minimized) return null;
                const app = config.pinnedApps.find((a) => a.id === win.appId);
                const isFocused = win.zIndex === topVisibleZ;
                const winStyle: React.CSSProperties = win.maximized
                  ? {
                      top: maxInsets.top + 8,
                      bottom: maxInsets.bottom + 8,
                      left: maxInsets.left + 8,
                      right: maxInsets.right + 8,
                      zIndex: win.zIndex,
                    }
                  : {
                      top: 40 + (idx % 4) * 32,
                      left: 48 + (idx % 4) * 44,
                      width: 'min(520px, calc(100% - 88px))',
                      height: 300,
                      zIndex: win.zIndex,
                    };

                return (
                  <div
                    key={win.id}
                    style={winStyle}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      focusWindow(win.id);
                    }}
                    className={`absolute rounded-xl overflow-hidden flex flex-col border transition-[top,right,bottom,left] duration-200 ${
                      isLightMaterial
                        ? 'bg-white/94 border-slate-300/90 text-slate-900 shadow-[0_18px_46px_rgba(15,23,42,0.18)]'
                        : 'bg-[#141A26]/94 border-white/14 text-slate-100 shadow-[0_22px_54px_rgba(0,0,0,0.52)]'
                    } ${isFocused ? 'ring-1 ring-sky-400/40' : 'opacity-92'}`}
                  >
                    <div
                      className={`h-10 px-3 flex items-center justify-between border-b shrink-0 ${
                        isLightMaterial ? 'border-slate-200 bg-slate-50/80' : 'border-white/10 bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                          style={{ backgroundColor: win.appId === 'taskmgr' ? '#0284C7' : app?.accent || '#2563EB' }}
                        >
                          {win.appId === 'taskmgr' ? (
                            <Activity className="w-3 h-3 text-white" />
                          ) : app ? (
                            renderAppGlyph(app, 22)
                          ) : (
                            <Monitor className="w-3 h-3 text-white" />
                          )}
                        </span>
                        <span className="text-xs font-medium truncate">{win.title}</span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            minimizeWindow(win.id);
                          }}
                          aria-label="Minimize window"
                          className={`w-7 h-7 rounded-md flex items-center justify-center cursor-pointer transition-colors ${
                            isLightMaterial ? 'hover:bg-slate-200/80' : 'hover:bg-white/10'
                          }`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleMaximizeWindow(win.id);
                          }}
                          aria-label="Maximize window"
                          className={`w-7 h-7 rounded-md flex items-center justify-center cursor-pointer transition-colors ${
                            isLightMaterial ? 'hover:bg-slate-200/80' : 'hover:bg-white/10'
                          }`}
                        >
                          <Square className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            closeWindow(win.id);
                          }}
                          aria-label="Close window"
                          className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-red-500 hover:text-white cursor-pointer transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="flex-1 min-h-0">{renderSimulatedWindowBody(win.appId, isLightMaterial, hwMetrics)}</div>
                  </div>
                );
              })}

              {/* Start Menu Flyout */}
              {startMenuOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`absolute left-1/2 -translate-x-1/2 bottom-24 w-[min(500px,calc(100%-32px))] rounded-2xl border backdrop-blur-2xl p-5 z-50 ${
                    isLightMaterial
                      ? 'bg-white/88 border-white/80 text-slate-900 shadow-[0_24px_64px_rgba(15,23,42,0.22)]'
                      : 'bg-[#141A26]/88 border-white/16 text-slate-100 shadow-[0_24px_64px_rgba(0,0,0,0.58)]'
                  }`}
                >
                  <div className="relative mb-4">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={startSearch}
                      onChange={(e) => setStartSearch(e.target.value)}
                      placeholder="Search apps, settings, and documents"
                      className={`w-full pl-9 pr-3 py-2 text-xs rounded-lg border focus:outline-none focus:ring-2 focus:ring-sky-400 ${
                        isLightMaterial
                          ? 'bg-white/90 border-slate-300 text-slate-900 placeholder:text-slate-400'
                          : 'bg-slate-950/70 border-white/12 text-slate-100 placeholder:text-slate-500'
                      }`}
                    />
                  </div>

                  <div className="text-xs font-semibold mb-3 opacity-80">Pinned</div>
                  <div className="grid grid-cols-4 gap-2">
                    {config.pinnedApps
                      .filter((a) => !startSearch.trim() || a.name.toLowerCase().includes(startSearch.toLowerCase()))
                      .map((app) => (
                        <button
                          key={app.id}
                          type="button"
                          onClick={() => openOrToggleApp(app)}
                          className={`p-2 rounded-xl flex flex-col items-center gap-1.5 cursor-pointer transition-colors ${
                            isLightMaterial ? 'hover:bg-slate-200/70' : 'hover:bg-white/10'
                          }`}
                        >
                          <span
                            className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: app.accent }}
                          >
                            {renderAppGlyph(app, 32)}
                          </span>
                          <span className="text-[11px] truncate w-full text-center">{app.name}</span>
                        </button>
                      ))}
                  </div>

                  <div
                    className={`mt-4 pt-3 border-t flex items-center justify-between text-xs ${
                      isLightMaterial ? 'border-slate-200 text-slate-600' : 'border-white/10 text-slate-400'
                    }`}
                  >
                    <span>Windows 11 User</span>
                    <button
                      type="button"
                      onClick={() => setStartMenuOpen(false)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md hover:bg-white/10 cursor-pointer"
                    >
                      <Power className="w-3.5 h-3.5" />
                      <span>Close</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Chevron Hidden System Tray Icons Flyout */}
              {chevronMenuOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`absolute right-44 bottom-24 w-56 rounded-2xl border backdrop-blur-2xl p-3 z-50 ${
                    isLightMaterial
                      ? 'bg-white/92 border-white/80 text-slate-900 shadow-[0_20px_54px_rgba(15,23,42,0.2)]'
                      : 'bg-[#141A26]/92 border-white/16 text-slate-100 shadow-[0_20px_54px_rgba(0,0,0,0.58)]'
                  }`}
                >
                  <div className="text-[11px] font-medium opacity-70 px-1.5 pb-2">Hidden System Tray Icons</div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { label: 'Windows Security', icon: <Shield className="w-4 h-4 text-emerald-400" /> },
                      { label: 'OneDrive', icon: <Cloud className="w-4 h-4 text-sky-400" /> },
                      { label: 'Bluetooth', icon: <Bluetooth className="w-4 h-4 text-blue-400" /> },
                      { label: 'USB Devices', icon: <Usb className="w-4 h-4 text-slate-400" /> },
                      { label: 'GPU Control', icon: <Cpu className="w-4 h-4 text-violet-400" /> },
                      { label: 'Drives', icon: <HardDrive className="w-4 h-4 text-amber-400" /> },
                    ].map((tray) => (
                      <button
                        key={tray.label}
                        type="button"
                        title={tray.label}
                        onClick={() => setChevronMenuOpen(false)}
                        className={`p-2.5 rounded-xl flex flex-col items-center gap-1 cursor-pointer transition-colors ${
                          isLightMaterial ? 'hover:bg-slate-200/70' : 'hover:bg-white/10'
                        }`}
                      >
                        {tray.icon}
                        <span className="text-[10px] truncate w-full text-center opacity-80">{tray.label.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Settings Flyout */}
              {quickSettingsOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`absolute right-4 bottom-24 w-72 rounded-2xl border backdrop-blur-2xl p-4 z-50 space-y-4 ${
                    isLightMaterial
                      ? 'bg-white/90 border-white/80 text-slate-900 shadow-[0_24px_60px_rgba(15,23,42,0.2)]'
                      : 'bg-[#141A26]/90 border-white/16 text-slate-100 shadow-[0_24px_60px_rgba(0,0,0,0.58)]'
                  }`}
                >
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setWifiOn((v) => !v)}
                      className={`p-2.5 rounded-xl flex flex-col items-center gap-1.5 text-[11px] font-medium cursor-pointer transition-colors ${
                        wifiOn ? 'bg-sky-500 text-slate-950' : isLightMaterial ? 'bg-slate-200/80 text-slate-700' : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      <Wifi className="w-4 h-4" />
                      <span>Wi-Fi</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBtOn((v) => !v)}
                      className={`p-2.5 rounded-xl flex flex-col items-center gap-1.5 text-[11px] font-medium cursor-pointer transition-colors ${
                        btOn ? 'bg-sky-500 text-slate-950' : isLightMaterial ? 'bg-slate-200/80 text-slate-700' : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      <Bluetooth className="w-4 h-4" />
                      <span>Bluetooth</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setNightLightOn((v) => !v)}
                      className={`p-2.5 rounded-xl flex flex-col items-center gap-1.5 text-[11px] font-medium cursor-pointer transition-colors ${
                        nightLightOn ? 'bg-amber-400 text-slate-950' : isLightMaterial ? 'bg-slate-200/80 text-slate-700' : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      <Moon className="w-4 h-4" />
                      <span>Night Light</span>
                    </button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <label className="flex items-center gap-2.5">
                      <Sun className="w-4 h-4 shrink-0 opacity-75" />
                      <input
                        type="range"
                        min={20}
                        max={100}
                        value={brightness}
                        onChange={(e) => setBrightness(Number(e.target.value))}
                        className="flex-1 accent-sky-500"
                      />
                      <span className="w-8 text-right tabular-nums opacity-75">{brightness}%</span>
                    </label>
                    <label className="flex items-center gap-2.5">
                      <Volume2 className="w-4 h-4 shrink-0 opacity-75" />
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={volume}
                        onChange={(e) => setVolume(Number(e.target.value))}
                        className="flex-1 accent-sky-500"
                      />
                      <span className="w-8 text-right tabular-nums opacity-75">{volume}%</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Time & Date Flyout */}
              {clockFlyoutOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`absolute right-4 bottom-24 w-72 rounded-2xl border backdrop-blur-2xl p-4 z-50 ${
                    isLightMaterial
                      ? 'bg-white/90 border-white/80 text-slate-900 shadow-[0_24px_60px_rgba(15,23,42,0.2)]'
                      : 'bg-[#141A26]/90 border-white/16 text-slate-100 shadow-[0_24px_60px_rgba(0,0,0,0.58)]'
                  }`}
                >
                  <div className="text-2xl font-semibold tabular-nums">
                    {now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' })}
                  </div>
                  <div className="text-xs opacity-75 mt-0.5">{fullDateString}</div>
                  <div className={`mt-3 pt-3 border-t text-xs opacity-75 ${isLightMaterial ? 'border-slate-200' : 'border-white/10'}`}>
                    No new notifications · Focus mode ready
                  </div>
                </div>
              )}

              {/* Optional Native Windows 11 Taskbar for visual comparison */}
              {!config.hideNativeTaskbar && (
                <div
                  className={`absolute bottom-0 inset-x-0 h-11 px-4 flex items-center justify-between border-t backdrop-blur-xl z-20 ${
                    isLightMaterial
                      ? 'bg-white/85 border-slate-300 text-slate-800'
                      : 'bg-[#11151E]/92 border-white/10 text-slate-200'
                  }`}
                >
                  <span className="text-[11px] opacity-65">Default Windows 11 Taskbar (Shell_TrayWnd)</span>
                  <span className="text-[11px] font-mono tabular-nums opacity-75">
                    {timeString} · {dateString}
                  </span>
                </div>
              )}

              {/* FLOATING AERODOCK 11 LIVE DOCK */}
              <div
                ref={dockRef}
                onClick={(e) => e.stopPropagation()}
                onMouseMove={(e) => {
                  setPointerPos({ x: e.clientX, y: e.clientY });
                  if (config.autoHide) setDockRevealed(true);
                }}
                onMouseLeave={() => {
                  setPointerPos(null);
                  setHoveredAppId(null);
                  if (config.autoHide) setDockRevealed(false);
                }}
                style={{
                  borderRadius: `${config.cornerRadius}px`,
                }}
                className={`absolute z-40 max-w-[calc(100%-20px)] border backdrop-blur-2xl transition-[transform,opacity] duration-200 ease-out flex items-center ${
                  isVertical ? 'flex-col py-2.5 px-2' : 'flex-row px-2.5 py-2'
                } ${dockShellStyle} ${dockPlacementClass}`}
              >
                {/* Start Button */}
                {config.showStartButton && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !startMenuOpen;
                        closeAllFlyouts();
                        setStartMenuOpen(next);
                      }}
                      title="Start (Win)"
                      style={{ width: Math.max(34, config.iconSize - 4), height: Math.max(34, config.iconSize - 4) }}
                      className={`rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                        isLightMaterial ? 'hover:bg-slate-900/10' : 'hover:bg-white/12'
                      }`}
                    >
                      <span className="grid grid-cols-2 gap-[2px] w-4 h-4">
                        <span className="rounded-[1.5px] bg-sky-400" />
                        <span className="rounded-[1.5px] bg-sky-500" />
                        <span className="rounded-[1.5px] bg-blue-500" />
                        <span className="rounded-[1.5px] bg-blue-600" />
                      </span>
                    </button>
                    <div
                      className={`shrink-0 ${isVertical ? 'w-7 h-px my-1.5' : 'w-px h-7 mx-1.5'} ${
                        isLightMaterial ? 'bg-slate-900/15' : 'bg-white/15'
                      }`}
                    />
                  </>
                )}

                {/* 11 Pinned Applications */}
                <div
                  className={`flex items-center ${isVertical ? 'flex-col' : 'flex-row'}`}
                  style={{ gap: `${config.spacing}px` }}
                >
                  {config.pinnedApps.map((app) => {
                    const scale = computeScaleForItem(app.id);
                    const matchingWin = windows.find((w) => w.appId === app.id);
                    const isRunning = Boolean(matchingWin);
                    const isActive = Boolean(matchingWin && !matchingWin.minimized && matchingWin.zIndex === topVisibleZ);
                    const liftPx = config.magnification ? (scale - 1) * 16 : 0;

                    const transformValue =
                      config.position === 'top'
                        ? `translateY(${liftPx}px) scale(${scale})`
                        : config.position === 'left'
                        ? `translateX(${liftPx}px) scale(${scale})`
                        : config.position === 'right'
                        ? `translateX(${-liftPx}px) scale(${scale})`
                        : `translateY(${-liftPx}px) scale(${scale})`;

                    return (
                      <div key={app.id} className="relative flex flex-col items-center shrink-0">
                        {hoveredAppId === app.id && (
                          <div
                            className={`pointer-events-none absolute whitespace-nowrap px-2.5 py-1 rounded-lg text-[11px] font-medium border shadow-lg z-50 ${
                              isLightMaterial
                                ? 'bg-white/95 border-slate-200 text-slate-900'
                                : 'bg-[#0F141F]/95 border-white/15 text-white'
                            } ${
                              config.position === 'top'
                                ? 'top-full mt-3 left-1/2 -translate-x-1/2'
                                : config.position === 'left'
                                ? 'left-full ml-3 top-1/2 -translate-y-1/2'
                                : config.position === 'right'
                                ? 'right-full mr-3 top-1/2 -translate-y-1/2'
                                : 'bottom-full mb-3 left-1/2 -translate-x-1/2'
                            }`}
                          >
                            {app.name}
                          </div>
                        )}

                        <button
                          ref={(el) => {
                            itemRefs.current[app.id] = el;
                          }}
                          type="button"
                          onClick={() => openOrToggleApp(app)}
                          onMouseEnter={() => setHoveredAppId(app.id)}
                          onMouseLeave={() => setHoveredAppId((cur) => (cur === app.id ? null : cur))}
                          style={{
                            width: config.iconSize,
                            height: config.iconSize,
                            borderRadius: Math.max(9, Math.round(config.iconSize * 0.24)),
                            backgroundColor: app.accent,
                            transform: transformValue,
                          }}
                          className="relative flex items-center justify-center border border-white/25 shadow-[0_6px_16px_rgba(0,0,0,0.28)] cursor-pointer transition-transform duration-100 ease-out will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                          aria-label={app.name}
                        >
                          {renderAppGlyph(app, config.iconSize)}
                        </button>

                        <span
                          className={`mt-1 h-[3px] rounded-full transition-all duration-150 ${
                            isActive
                              ? 'w-4 bg-sky-400'
                              : isRunning
                              ? isLightMaterial
                                ? 'w-1.5 bg-slate-600'
                                : 'w-1.5 bg-slate-300/80'
                              : 'w-1.5 bg-transparent'
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* System Area: Chevron · CPU · RAM · GPU · Quick Settings · Time & Date */}
                {(config.showTrayChevron || config.showHardwareMeters || config.showSystemTray || config.showClock) && (
                  <>
                    <div
                      className={`shrink-0 ${isVertical ? 'w-7 h-px my-1.5' : 'w-px h-7 mx-2'} ${
                        isLightMaterial ? 'bg-slate-900/15' : 'bg-white/15'
                      }`}
                    />
                    <div className={`flex items-center gap-1 shrink-0 ${isVertical ? 'flex-col' : 'flex-row'}`}>
                      {/* 1. Chevron (Hidden Tray Icons) */}
                      {config.showTrayChevron && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = !chevronMenuOpen;
                            closeAllFlyouts();
                            setChevronMenuOpen(next);
                          }}
                          title="Show hidden icons (Win+B)"
                          className={`w-7 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
                            chevronMenuOpen
                              ? isLightMaterial
                                ? 'bg-slate-900/12'
                                : 'bg-white/15'
                              : isLightMaterial
                              ? 'hover:bg-slate-900/10'
                              : 'hover:bg-white/12'
                          }`}
                          aria-label="Show hidden icons"
                        >
                          <ChevronUp className={`w-3.5 h-3.5 transition-transform ${chevronMenuOpen ? 'rotate-180' : ''}`} />
                        </button>
                      )}

                      {/* 2. CPU · RAM · GPU Live Hardware Readout */}
                      {config.showHardwareMeters && (
                        <button
                          type="button"
                          onClick={openTaskManagerWindow}
                          title="CPU · RAM · GPU — Click to open Task Manager"
                          className={`px-2 py-1 rounded-lg flex items-center gap-2.5 cursor-pointer transition-colors ${
                            isVertical ? 'flex-col gap-1 py-1.5' : 'flex-row'
                          } ${isLightMaterial ? 'hover:bg-slate-900/10' : 'hover:bg-white/12'}`}
                        >
                          <div className="text-center leading-tight">
                            <div className="text-[9px] font-semibold opacity-60 tracking-wide">CPU</div>
                            <div className="text-[11px] font-mono font-semibold tabular-nums">{hwMetrics.cpu}%</div>
                          </div>
                          <div className="text-center leading-tight">
                            <div className="text-[9px] font-semibold opacity-60 tracking-wide">RAM</div>
                            <div className="text-[11px] font-mono font-semibold tabular-nums">{hwMetrics.ram}%</div>
                          </div>
                          <div className="text-center leading-tight">
                            <div className="text-[9px] font-semibold opacity-60 tracking-wide">GPU</div>
                            <div className="text-[11px] font-mono font-semibold tabular-nums">{hwMetrics.gpu}%</div>
                          </div>
                        </button>
                      )}

                      {/* 3. Quick Settings */}
                      {config.showSystemTray && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = !quickSettingsOpen;
                            closeAllFlyouts();
                            setQuickSettingsOpen(next);
                          }}
                          title="Quick Settings (Win+A)"
                          className={`px-2 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors ${
                            isLightMaterial ? 'hover:bg-slate-900/10' : 'hover:bg-white/12'
                          }`}
                        >
                          <Wifi className={`w-3.5 h-3.5 ${wifiOn ? '' : 'opacity-40'}`} />
                          <Volume2 className="w-3.5 h-3.5" />
                          <BatteryCharging className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {/* 4. Time & Date */}
                      {config.showClock && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = !clockFlyoutOpen;
                            closeAllFlyouts();
                            setClockFlyoutOpen(next);
                          }}
                          title="Time & Date — Click for Notifications & Calendar (Win+N)"
                          className={`px-2 py-1 rounded-lg text-right leading-tight cursor-pointer transition-colors ${
                            isLightMaterial ? 'hover:bg-slate-900/10' : 'hover:bg-white/12'
                          }`}
                        >
                          <div className="text-[11.5px] font-semibold tabular-nums whitespace-nowrap">{timeString}</div>
                          <div className="text-[10px] opacity-70 tabular-nums whitespace-nowrap">{dateString}</div>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={showDesktop}
                        title="Show Desktop (Win+D)"
                        className={`w-2 h-7 rounded-full cursor-pointer transition-colors ${
                          isLightMaterial ? 'bg-slate-900/15 hover:bg-slate-900/30' : 'bg-white/15 hover:bg-white/35'
                        }`}
                        aria-label="Show Desktop"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          </section>

          {/* Right Sidebar: Live Dock Customizer */}
          <aside className="w-full lg:w-[340px] border-t lg:border-t-0 lg:border-l border-slate-800/90 bg-[#0D121C] p-5 overflow-y-auto shrink-0 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">Dock Appearance &amp; Behavior</h2>
              <button
                type="button"
                onClick={() => setConfig(DEFAULT_CONFIG)}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Position */}
            <div className="space-y-2">
              <div className="text-xs font-medium text-slate-400">Screen Position</div>
              <div className="grid grid-cols-4 gap-1 p-1 bg-slate-900/90 rounded-lg border border-slate-800">
                {(['bottom', 'left', 'right', 'top'] as DockPosition[]).map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => setConfig((prev) => ({ ...prev, position: pos }))}
                    className={`py-1.5 text-xs font-medium rounded-md capitalize cursor-pointer transition-colors ${
                      config.position === pos ? 'bg-sky-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {pos}
                  </button>
                ))}
              </div>
            </div>

            {/* Material */}
            <div className="space-y-2">
              <div className="text-xs font-medium text-slate-400">Windows 11 Glass Material</div>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: 'acrylic-dark', label: 'Acrylic Dark' },
                    { id: 'acrylic-light', label: 'Acrylic Light' },
                    { id: 'mica-slate', label: 'Mica Slate' },
                    { id: 'obsidian', label: 'Obsidian' },
                  ] as { id: DockMaterial; label: string }[]
                ).map((mat) => (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setConfig((prev) => ({ ...prev, material: mat.id }))}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border text-left cursor-pointer transition-colors ${
                      config.material === mat.id
                        ? 'bg-sky-500/15 border-sky-400 text-white'
                        : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {mat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-4 pt-2 border-t border-slate-800/80">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300">Icon Size</span>
                  <span className="font-mono tabular-nums text-slate-400">{config.iconSize}px</span>
                </div>
                <input
                  type="range"
                  min={34}
                  max={64}
                  value={config.iconSize}
                  onChange={(e) => setConfig((prev) => ({ ...prev, iconSize: Number(e.target.value) }))}
                  className="w-full accent-sky-500"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300">Hover Magnification</span>
                  <span className="font-mono tabular-nums text-slate-400">
                    {config.magnification ? `${config.magnificationScale.toFixed(2)}x` : 'Off'}
                  </span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={1.75}
                  step={0.05}
                  value={config.magnification ? config.magnificationScale : 1.0}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setConfig((prev) => ({ ...prev, magnification: val > 1.02, magnificationScale: val }));
                  }}
                  className="w-full accent-sky-500"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300">Icon Spacing</span>
                  <span className="font-mono tabular-nums text-slate-400">{config.spacing}px</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={18}
                  value={config.spacing}
                  onChange={(e) => setConfig((prev) => ({ ...prev, spacing: Number(e.target.value) }))}
                  className="w-full accent-sky-500"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300">Corner Radius</span>
                  <span className="font-mono tabular-nums text-slate-400">{config.cornerRadius}px</span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={30}
                  value={config.cornerRadius}
                  onChange={(e) => setConfig((prev) => ({ ...prev, cornerRadius: Number(e.target.value) }))}
                  className="w-full accent-sky-500"
                />
              </div>
            </div>

            {/* Behavior & System Widget Toggles */}
            <div className="space-y-3 pt-2 border-t border-slate-800/80">
              {(
                [
                  {
                    key: 'hideNativeTaskbar',
                    label: 'Hide Windows 11 Taskbar',
                    desc: 'Hides Shell_TrayWnd cleanly; auto-restores on exit',
                  },
                  {
                    key: 'reserveWorkArea',
                    label: 'Reserve Screen Space',
                    desc: 'Maximized windows stop neatly beside the dock',
                  },
                  {
                    key: 'autoHide',
                    label: 'Auto-Hide Dock',
                    desc: 'Slides away until pointer reaches screen edge',
                  },
                  {
                    key: 'showStartButton',
                    label: 'Start Button',
                    desc: 'Triggers native Windows 11 Start menu',
                  },
                  {
                    key: 'showTrayChevron',
                    label: 'Chevron (Hidden Tray Icons)',
                    desc: 'Opens overflow system tray icons (Win+B)',
                  },
                  {
                    key: 'showHardwareMeters',
                    label: 'CPU · RAM · GPU Monitors',
                    desc: 'Real kernel32 & PDH gauges; click opens Task Manager',
                  },
                  {
                    key: 'showSystemTray',
                    label: 'Quick Settings',
                    desc: 'Wi-Fi, Volume & Battery flyout (Win+A)',
                  },
                  {
                    key: 'showClock',
                    label: 'Time & Date',
                    desc: 'Live clock & date; click opens Calendar (Win+N)',
                  },
                ] as { key: keyof DockConfig; label: string; desc: string }[]
              ).map((toggle) => {
                const checked = Boolean(config[toggle.key]);
                return (
                  <label key={toggle.key} className="flex items-start justify-between gap-3 cursor-pointer">
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-slate-200">{toggle.label}</div>
                      <div className="text-[11px] text-slate-500 leading-snug">{toggle.desc}</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => setConfig((prev) => ({ ...prev, [toggle.key]: !prev[toggle.key] }))}
                      className="mt-0.5 w-4 h-4 accent-sky-500 cursor-pointer shrink-0"
                    />
                  </label>
                );
              })}
            </div>
          </aside>
        </main>
      )}

      {/* TAB 2: PINNED APPS MANAGER */}
      {activeTab === 'apps' && (
        <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-white tracking-tight">Pinned Windows 11 Applications</h1>
              <p className="text-sm text-slate-400 mt-1">
                All 11 requested apps are pre-configured in <span className="font-mono text-slate-300">dock-config.json</span>. Edit paths if any app is installed in a custom directory, or drag shortcuts directly onto the dock on Windows 11.
              </p>
            </div>
          </div>

          {/* Quick-Add Windows Presets */}
          <div className="space-y-2.5">
            <div className="text-xs font-medium text-slate-400">Quick-Add Additional Windows Apps</div>
            <div className="flex flex-wrap gap-2">
              {QUICK_ADD_PRESETS.map((preset) => {
                const exists = config.pinnedApps.some((a) => a.executable.toLowerCase() === preset.executable.toLowerCase());
                return (
                  <button
                    key={preset.id}
                    type="button"
                    disabled={exists}
                    onClick={() =>
                      setConfig((prev) => ({
                        ...prev,
                        pinnedApps: [...prev.pinnedApps, { ...preset, id: `${preset.id}-${Date.now()}` }],
                      }))
                    }
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900/80 hover:border-sky-500/60 hover:text-white disabled:opacity-40 text-xs text-slate-300 cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5 text-sky-400" />
                    <span>{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Current Pinned Apps Table */}
          <div className="rounded-xl border border-slate-800 bg-[#0D121C] overflow-hidden">
            <div className="grid grid-cols-[1.2fr_1.6fr_0.7fr_auto] gap-4 px-4 py-3 border-b border-slate-800 text-xs font-medium text-slate-400">
              <span>Application</span>
              <span>Executable / URL</span>
              <span>Arguments</span>
              <span className="text-right">Order</span>
            </div>
            <div className="divide-y divide-slate-800/80">
              {config.pinnedApps.map((app, idx) => (
                <div key={app.id} className="grid grid-cols-[1.2fr_1.6fr_0.7fr_auto] gap-4 px-4 py-3 items-center text-sm">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: app.accent }}
                    >
                      {renderAppGlyph(app, 32)}
                    </span>
                    <span className="font-medium text-slate-100 truncate">{app.name}</span>
                  </div>
                  <input
                    type="text"
                    value={app.executable}
                    onChange={(e) => {
                      const val = e.target.value;
                      setConfig((prev) => ({
                        ...prev,
                        pinnedApps: prev.pinnedApps.map((p) => (p.id === app.id ? { ...p, executable: val } : p)),
                      }));
                    }}
                    className="font-mono text-xs text-slate-300 bg-slate-950/60 border border-slate-800/80 rounded px-2 py-1 focus:outline-none focus:border-sky-400 min-w-0"
                  />
                  <span className="font-mono text-xs text-slate-500 truncate">{app.arguments || '—'}</span>
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => movePinnedApp(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                      aria-label={`Move ${app.name} up`}
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => movePinnedApp(idx, 1)}
                      disabled={idx === config.pinnedApps.length - 1}
                      className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                      aria-label={`Move ${app.name} down`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removePinnedApp(app.id)}
                      className="p-1.5 rounded-md text-slate-400 hover:text-red-400 hover:bg-red-500/10 cursor-pointer"
                      aria-label={`Remove ${app.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Custom App Form */}
          <form onSubmit={addCustomApp} className="rounded-xl border border-slate-800 bg-[#0D121C] p-5 space-y-4">
            <h2 className="text-sm font-semibold text-white">Add Custom Windows Application</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <input
                type="text"
                required
                value={newAppName}
                onChange={(e) => setNewAppName(e.target.value)}
                placeholder="Display Name (e.g. Obsidian)"
                className="px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
              <input
                type="text"
                required
                value={newAppExe}
                onChange={(e) => setNewAppExe(e.target.value)}
                placeholder="Path or command (e.g. chrome.exe)"
                className="px-3 py-2 text-xs font-mono rounded-lg bg-slate-950 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
              <input
                type="text"
                value={newAppArgs}
                onChange={(e) => setNewAppArgs(e.target.value)}
                placeholder="Optional arguments"
                className="px-3 py-2 text-xs font-mono rounded-lg bg-slate-950 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={newAppAccent}
                  onChange={(e) => setNewAppAccent(e.target.value)}
                  className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer shrink-0"
                  title="Fallback tile accent color"
                />
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
                >
                  Pin App
                </button>
              </div>
            </div>
          </form>
        </main>
      )}

      {/* TAB 3: NATIVE C# / WPF SOURCE CODE INSPECTOR */}
      {activeTab === 'source' && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8 flex flex-col gap-4 min-h-0">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-white tracking-tight">Native C# / .NET 8 WPF Source Code</h1>
              <p className="text-sm text-slate-400 mt-1">
                Zero external NuGet packages · Pure Win32 APIs (<span className="font-mono text-slate-300">user32.dll</span>, <span className="font-mono text-slate-300">shell32.dll</span>, <span className="font-mono text-slate-300">kernel32.dll</span>, <span className="font-mono text-slate-300">pdh.dll</span>)
              </p>
            </div>
            <button
              type="button"
              onClick={copyActiveSource}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-xs font-medium text-slate-200 cursor-pointer"
            >
              {copiedSource ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSource ? 'Copied' : 'Copy File'}</span>
            </button>
          </div>

          <div className="flex-1 min-h-[520px] grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] rounded-xl border border-slate-800 bg-[#0D121C] overflow-hidden">
            <div className="border-b md:border-b-0 md:border-r border-slate-800 p-2 space-y-0.5 overflow-y-auto">
              {sourceLoading ? (
                <div className="p-3 text-xs text-slate-500">Loading project files...</div>
              ) : (
                allSourceFiles.map((file) => (
                  <button
                    key={file.name}
                    type="button"
                    onClick={() => setSelectedSourceName(file.name)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono truncate cursor-pointer transition-colors ${
                      activeSourceFile?.name === file.name
                        ? 'bg-sky-500/15 text-sky-300'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                  >
                    {file.name}
                  </button>
                ))
              )}
            </div>

            <div className="min-w-0 flex flex-col bg-[#0A0E16]">
              <div className="px-4 py-2.5 border-b border-slate-800/90 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>{activeSourceFile?.name || ''}</span>
                <span className="tabular-nums">{activeSourceFile ? `${(activeSourceFile.bytes / 1024).toFixed(1)} KB` : ''}</span>
              </div>
              <pre className="flex-1 p-4 text-xs font-mono leading-relaxed text-slate-200 overflow-auto max-h-[600px]">
                <code>{activeSourceFile?.content || ''}</code>
              </pre>
            </div>
          </div>
        </main>
      )}

      {/* TAB 4: WINDOWS 11 INSTALL & SAFETY GUIDE */}
      {activeTab === 'install' && (
        <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10 space-y-8">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-white tracking-tight text-balance">
              Install AeroDock 11 on Windows 11 in Under 60 Seconds
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
              Your download includes the full native C# (.NET 8 WPF) project, your custom <span className="font-mono text-slate-300">dock-config.json</span> with all 11 apps and hardware monitors, a one-click launcher, a Windows startup installer, and an instant taskbar-recovery script.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl border border-slate-800 bg-[#0D121C] space-y-2">
              <div className="text-xs font-mono text-sky-400">01. Extract</div>
              <h2 className="text-base font-semibold text-white">Download &amp; Unzip</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Click <strong className="text-slate-200">Download Windows 11 App</strong> above and extract the ZIP to a permanent folder such as <span className="font-mono text-slate-300">C:\Tools\AeroDock11</span>.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-800 bg-[#0D121C] space-y-2">
              <div className="text-xs font-mono text-sky-400">02. Launch</div>
              <h2 className="text-base font-semibold text-white">Run One-Click Launcher</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Double-click <span className="font-mono text-slate-300">Run-AeroDock11.bat</span>. It compiles the native Windows 11 binary (installing .NET 8 via <span className="font-mono text-slate-300">winget</span> if needed) and starts your dock.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-slate-800 bg-[#0D121C] space-y-2">
              <div className="text-xs font-mono text-sky-400">03. Auto-Start</div>
              <h2 className="text-base font-semibold text-white">Optional Login Startup</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Right-click <span className="font-mono text-slate-300">Install-Startup.ps1</span> and choose <strong className="text-slate-200">Run with PowerShell</strong> to replace your taskbar automatically at every sign-in.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0D121C] p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-white font-semibold text-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Guaranteed Safe Taskbar Restoration</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-400 leading-relaxed">
              <p>
                AeroDock 11 never modifies system registry shell keys or replaces <span className="font-mono text-slate-300">explorer.exe</span>. It hides <span className="font-mono text-slate-300">Shell_TrayWnd</span> and <span className="font-mono text-slate-300">Shell_SecondaryTrayWnd</span> safely at runtime and automatically restores them on exit, crash, or sign-out.
              </p>
              <p>
                At any time, right-click the dock or its notification-area icon and click <strong className="text-slate-200">Restore Windows Taskbar &amp; Quit</strong>, or run the bundled <span className="font-mono text-slate-300">Restore-Taskbar.ps1</span> script to bring your default taskbar back instantaneously.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Layers className="w-4 h-4 text-sky-400" />
                <span>Real-Time Hardware Telemetry</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                CPU and RAM utilization are sampled directly from <span className="font-mono text-slate-300">kernel32.dll</span> (<span className="font-mono text-slate-300">GetSystemTimes</span> and <span className="font-mono text-slate-300">GlobalMemoryStatusEx</span>), and 3D GPU load via <span className="font-mono text-slate-300">pdh.dll</span>. Clicking the readout opens Windows Task Manager.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span>Customizing Install Paths</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Verbum, Vivaldi, Dopamine 3, and PDFGear use standard Windows 11 install paths with environment variables expanded automatically. You can edit any executable path on the <strong className="text-slate-200">Pinned Apps</strong> tab before downloading or drag shortcuts onto the dock anytime.
              </p>
            </div>
          </div>
        </main>
      )}
    </div>
  );
};

export default Windows11DockStudio;

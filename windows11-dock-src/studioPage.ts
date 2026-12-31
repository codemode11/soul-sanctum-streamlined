export function renderWindows11DockStudioHtml(): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AeroDock 11 — Native Windows 11 Taskbar Replacement Dock</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg: #0b0f17;
      --surface: #0d121c;
      --surface-2: #121826;
      --border: rgba(148, 163, 184, 0.16);
      --text: #f1f5f9;
      --muted: #94a3b8;
      --accent: #38bdf8;
      --accent-dark: #0284c7;
    }
    html, body {
      min-height: 100vh;
      background: var(--bg);
      color: var(--text);
      font-family: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .mono { font-family: 'JetBrains Mono', Consolas, monospace; font-variant-numeric: tabular-nums; }
    .tabular { font-variant-numeric: tabular-nums; }

    /* Top Bar Contract: 3 zones */
    .topbar {
      height: 64px;
      padding: 0 24px;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 32px;
      position: sticky;
      top: 0;
      z-index: 60;
    }
    .brand {
      font-size: 16px;
      font-weight: 700;
      color: #fff;
      text-decoration: none;
      white-space: nowrap;
      flex-shrink: 0;
      letter-spacing: -0.01em;
    }
    .nav {
      display: flex;
      align-items: center;
      gap: 24px;
      overflow-x: auto;
    }
    .nav-btn {
      background: none;
      border: none;
      border-bottom: 2px solid transparent;
      color: var(--muted);
      font: 500 14px/1 'Plus Jakarta Sans', sans-serif;
      padding: 22px 2px 20px;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      transition: color 150ms, border-color 150ms;
    }
    .nav-btn:hover { color: #e2e8f0; }
    .nav-btn.active { color: #fff; border-bottom-color: var(--accent); }
    .cta-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 9px 16px;
      border-radius: 8px;
      border: none;
      background: var(--accent);
      color: #08101c;
      font: 600 12.5px/1 'Plus Jakarta Sans', sans-serif;
      cursor: pointer;
      text-decoration: none;
      white-space: nowrap;
      flex-shrink: 0;
      transition: background 150ms;
    }
    .cta-btn:hover { background: #7dd3fc; }
    .cta-btn:disabled { opacity: 0.65; cursor: wait; }

    .toast {
      display: none;
      padding: 9px 24px;
      background: #111827;
      border-bottom: 1px solid var(--border);
      font-size: 12.5px;
      color: #cbd5e1;
      align-items: center;
      justify-content: space-between;
    }
    .toast.show { display: flex; }
    .toast button {
      background: none; border: none; color: #94a3b8; cursor: pointer; font-size: 12px;
    }

    /* Tab Panes */
    .tab-pane { display: none; }
    .tab-pane.active { display: flex; }

    /* Desktop Layout */
    #pane-desktop {
      flex: 1;
      min-height: calc(100vh - 64px);
      flex-direction: row;
    }
    @media (max-width: 1024px) {
      #pane-desktop { flex-direction: column; }
    }
    .canvas-col {
      flex: 1;
      min-width: 0;
      padding: 20px 24px 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .canvas-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 10px;
    }
    .canvas-head h1 { font-size: 18px; font-weight: 600; color: #fff; letter-spacing: -0.01em; }
    .canvas-meta { font-size: 12px; color: var(--muted); }

    .monitor {
      position: relative;
      flex: 1;
      min-height: 580px;
      border-radius: 14px;
      overflow: hidden;
      border: 1px solid var(--border);
      background: #060911;
      user-select: none;
    }
    .wallpaper {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      pointer-events: none;
      transition: opacity 250ms ease;
    }
    .night-tint {
      position: absolute;
      inset: 0;
      background: rgba(245, 158, 11, 0.16);
      mix-blend-mode: multiply;
      pointer-events: none;
      display: none;
    }
    .night-tint.on { display: block; }

    /* Native Windows 11 Taskbar comparison strip */
    .native-taskbar {
      position: absolute;
      left: 0; right: 0; bottom: 0;
      height: 44px;
      padding: 0 16px;
      display: none;
      align-items: center;
      justify-content: space-between;
      background: rgba(17, 21, 30, 0.92);
      border-top: 1px solid rgba(255,255,255,0.1);
      backdrop-filter: blur(18px);
      font-size: 11.5px;
      color: #cbd5e1;
      z-index: 20;
    }
    .native-taskbar.visible { display: flex; }
    .native-taskbar.light {
      background: rgba(248, 250, 252, 0.88);
      border-top-color: rgba(15,23,42,0.12);
      color: #334155;
    }

    /* Simulated Windows */
    .sim-win {
      position: absolute;
      border-radius: 12px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      border: 1px solid rgba(255,255,255,0.14);
      background: rgba(20, 26, 38, 0.94);
      color: #f1f5f9;
      box-shadow: 0 22px 54px rgba(0,0,0,0.52);
      backdrop-filter: blur(20px);
      transition: top 180ms, left 180ms, right 180ms, bottom 180ms;
    }
    .sim-win.light {
      background: rgba(255,255,255,0.94);
      border-color: rgba(148,163,184,0.4);
      color: #0f172a;
      box-shadow: 0 18px 44px rgba(15,23,42,0.18);
    }
    .sim-win.focused { box-shadow: 0 0 0 1px rgba(56,189,248,0.45), 0 24px 60px rgba(0,0,0,0.55); }
    .sim-win-bar {
      height: 38px;
      padding: 0 10px 0 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255,255,255,0.08);
      background: rgba(255,255,255,0.03);
      flex-shrink: 0;
    }
    .sim-win.light .sim-win-bar {
      border-bottom-color: rgba(15,23,42,0.08);
      background: rgba(241,245,249,0.75);
    }
    .sim-win-title { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; min-width: 0; }
    .sim-win-badge { width: 20px; height: 20px; border-radius: 5px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; color: #fff; font-size: 11px; font-weight: 700; }
    .sim-win-controls { display: flex; align-items: center; gap: 4px; }
    .win-ctl {
      width: 26px; height: 26px; border: none; border-radius: 6px;
      background: transparent; color: inherit; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; font-size: 12px;
    }
    .win-ctl:hover { background: rgba(255,255,255,0.12); }
    .sim-win.light .win-ctl:hover { background: rgba(15,23,42,0.08); }
    .win-ctl.close:hover { background: #ef4444; color: #fff; }
    .sim-win-body { flex: 1; padding: 16px; overflow: auto; font-size: 12.5px; line-height: 1.55; }

    /* Floating AeroDock 11 */
    .edge-trigger { position: absolute; z-index: 38; display: none; }
    .edge-trigger.on { display: block; }

    .dock {
      position: absolute;
      z-index: 40;
      display: flex;
      align-items: center;
      max-width: calc(100% - 20px);
      border: 1px solid rgba(255,255,255,0.16);
      backdrop-filter: blur(26px) saturate(150%);
      -webkit-backdrop-filter: blur(26px) saturate(150%);
      transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease;
    }
    .dock.mat-acrylic-dark { background: rgba(18, 24, 36, 0.78); color: #f8fafc; box-shadow: 0 20px 54px rgba(0,0,0,0.48); }
    .dock.mat-acrylic-light { background: rgba(255, 255, 255, 0.82); border-color: rgba(255,255,255,0.88); color: #0f172a; box-shadow: 0 18px 46px rgba(15,23,42,0.18); }
    .dock.mat-mica-slate { background: rgba(29, 36, 50, 0.90); border-color: rgba(255,255,255,0.14); color: #f8fafc; box-shadow: 0 20px 54px rgba(0,0,0,0.52); }
    .dock.mat-obsidian { background: rgba(9, 12, 18, 0.93); border-color: rgba(255,255,255,0.12); color: #f8fafc; box-shadow: 0 22px 60px rgba(0,0,0,0.62); }

    .dock.pos-bottom { bottom: 12px; left: 50%; transform: translateX(-50%); flex-direction: row; padding: 7px 10px; }
    .dock.pos-bottom.above-taskbar { bottom: 56px; }
    .dock.pos-bottom.hidden { transform: translateX(-50%) translateY(130%); opacity: 0; pointer-events: none; }

    .dock.pos-top { top: 12px; left: 50%; transform: translateX(-50%); flex-direction: row; padding: 7px 10px; }
    .dock.pos-top.hidden { transform: translateX(-50%) translateY(-130%); opacity: 0; pointer-events: none; }

    .dock.pos-left { left: 12px; top: 50%; transform: translateY(-50%); flex-direction: column; padding: 10px 7px; }
    .dock.pos-left.hidden { transform: translateY(-50%) translateX(-130%); opacity: 0; pointer-events: none; }

    .dock.pos-right { right: 12px; top: 50%; transform: translateY(-50%); flex-direction: column; padding: 10px 7px; }
    .dock.pos-right.hidden { transform: translateY(-50%) translateX(130%); opacity: 0; pointer-events: none; }

    .dock-sep { flex-shrink: 0; background: rgba(255,255,255,0.16); }
    .dock.mat-acrylic-light .dock-sep { background: rgba(15,23,42,0.14); }
    .dock.pos-bottom .dock-sep, .dock.pos-top .dock-sep { width: 1px; height: 26px; margin: 0 7px; }
    .dock.pos-left .dock-sep, .dock.pos-right .dock-sep { width: 26px; height: 1px; margin: 7px 0; }

    .dock-apps { display: flex; align-items: center; }
    .dock.pos-left .dock-apps, .dock.pos-right .dock-apps { flex-direction: column; }

    .dock-item-wrap { position: relative; display: flex; flex-direction: column; align-items: center; flex-shrink: 0; }
    .dock-tip {
      position: absolute;
      pointer-events: none;
      white-space: nowrap;
      padding: 4px 9px;
      border-radius: 7px;
      font-size: 11px;
      font-weight: 500;
      background: rgba(15, 20, 31, 0.96);
      color: #fff;
      border: 1px solid rgba(255,255,255,0.14);
      box-shadow: 0 8px 20px rgba(0,0,0,0.4);
      opacity: 0;
      transition: opacity 110ms;
      z-index: 55;
    }
    .dock.mat-acrylic-light .dock-tip { background: rgba(255,255,255,0.96); color: #0f172a; border-color: rgba(15,23,42,0.12); }
    .dock.pos-bottom .dock-tip { bottom: calc(100% + 14px); left: 50%; transform: translateX(-50%); }
    .dock.pos-top .dock-tip { top: calc(100% + 14px); left: 50%; transform: translateX(-50%); }
    .dock.pos-left .dock-tip { left: calc(100% + 14px); top: 50%; transform: translateY(-50%); }
    .dock.pos-right .dock-tip { right: calc(100% + 14px); top: 50%; transform: translateY(-50%); }
    .dock-item-wrap:hover .dock-tip { opacity: 1; }

    .dock-icon-btn {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(255,255,255,0.24);
      box-shadow: 0 6px 16px rgba(0,0,0,0.3);
      color: #fff;
      cursor: pointer;
      transition: transform 90ms ease-out;
      will-change: transform;
    }
    .dock-dot {
      margin-top: 4px;
      height: 3px;
      width: 5px;
      border-radius: 99px;
      background: transparent;
      transition: width 140ms, background 140ms;
    }
    .dock-dot.running { background: rgba(226,232,240,0.75); }
    .dock.mat-acrylic-light .dock-dot.running { background: rgba(51,65,85,0.7); }
    .dock-dot.active { width: 15px; background: #38bdf8 !important; }

    .dock-util-btn {
      border: none;
      background: transparent;
      color: inherit;
      border-radius: 9px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: background 120ms;
    }
    .dock-util-btn:hover { background: rgba(255,255,255,0.12); }
    .dock.mat-acrylic-light .dock-util-btn:hover { background: rgba(15,23,42,0.08); }

    .sys-cluster { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
    .dock.pos-left .sys-cluster, .dock.pos-right .sys-cluster { flex-direction: column; }

    .hw-btn {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 4px 8px;
      border: none;
      border-radius: 9px;
      background: transparent;
      color: inherit;
      cursor: pointer;
      transition: background 120ms;
    }
    .dock.pos-left .hw-btn, .dock.pos-right .hw-btn { flex-direction: column; gap: 4px; padding: 6px 4px; }
    .hw-btn:hover { background: rgba(255,255,255,0.12); }
    .dock.mat-acrylic-light .hw-btn:hover { background: rgba(15,23,42,0.08); }
    .hw-col { text-align: center; line-height: 1.15; }
    .hw-lbl { font-size: 8.5px; font-weight: 700; opacity: 0.62; letter-spacing: 0.04em; }
    .hw-val { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 600; font-variant-numeric: tabular-nums; }

    .clock-btn {
      border: none;
      background: transparent;
      color: inherit;
      padding: 4px 8px;
      border-radius: 9px;
      text-align: right;
      line-height: 1.2;
      cursor: pointer;
      transition: background 120ms;
    }
    .clock-btn:hover { background: rgba(255,255,255,0.12); }
    .dock.mat-acrylic-light .clock-btn:hover { background: rgba(15,23,42,0.08); }
    .clock-time { font-size: 11.5px; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .clock-date { font-size: 10px; opacity: 0.72; white-space: nowrap; font-variant-numeric: tabular-nums; }

    /* Flyouts */
    .flyout {
      position: absolute;
      bottom: 84px;
      border-radius: 16px;
      border: 1px solid rgba(255,255,255,0.16);
      background: rgba(20, 26, 38, 0.92);
      color: #f8fafc;
      backdrop-filter: blur(26px);
      box-shadow: 0 24px 64px rgba(0,0,0,0.58);
      padding: 16px;
      z-index: 50;
      display: none;
    }
    .flyout.open { display: block; }
    .flyout.light {
      background: rgba(255,255,255,0.92);
      border-color: rgba(255,255,255,0.9);
      color: #0f172a;
      box-shadow: 0 20px 56px rgba(15,23,42,0.22);
    }

    /* Sidebar Customizer */
    .sidebar {
      width: 340px;
      flex-shrink: 0;
      background: var(--surface);
      border-left: 1px solid var(--border);
      padding: 20px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    @media (max-width: 1024px) {
      .sidebar { width: 100%; border-left: none; border-top: 1px solid var(--border); }
    }
    .side-head { display: flex; align-items: center; justify-content: space-between; }
    .side-head h2 { font-size: 14px; font-weight: 600; color: #fff; }
    .link-btn { background: none; border: none; color: var(--muted); font-size: 12px; cursor: pointer; }
    .link-btn:hover { color: #fff; }

    .ctrl-group { display: flex; flex-direction: column; gap: 8px; }
    .ctrl-label { font-size: 12px; font-weight: 500; color: var(--muted); display: flex; justify-content: space-between; }
    .seg-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; padding: 4px; background: #0a0e16; border: 1px solid var(--border); border-radius: 9px; }
    .seg-btn {
      border: none; background: transparent; color: var(--muted); font: 500 12px/1 'Plus Jakarta Sans', sans-serif;
      padding: 7px 4px; border-radius: 6px; cursor: pointer; text-transform: capitalize;
    }
    .seg-btn.active { background: var(--accent); color: #08101c; font-weight: 600; }

    .mat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
    .mat-btn {
      padding: 8px 10px; border-radius: 8px; border: 1px solid var(--border);
      background: rgba(15,23,42,0.65); color: #cbd5e1; font-size: 12px; font-weight: 500;
      text-align: left; cursor: pointer;
    }
    .mat-btn.active { border-color: var(--accent); background: rgba(56,189,248,0.14); color: #fff; }

    .divider { border-top: 1px solid var(--border); padding-top: 16px; display: flex; flex-direction: column; gap: 14px; }
    input[type="range"] { width: 100%; accent-color: var(--accent); cursor: pointer; }
    .toggle-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; cursor: pointer; }
    .toggle-title { font-size: 12px; font-weight: 500; color: #e2e8f0; }
    .toggle-desc { font-size: 11px; color: #64748b; margin-top: 2px; line-height: 1.35; }
    .toggle-row input { margin-top: 2px; width: 15px; height: 15px; accent-color: var(--accent); cursor: pointer; flex-shrink: 0; }

    /* Apps / Source / Install Tabs */
    .page-wrap { max-width: 1080px; width: 100%; margin: 0 auto; padding: 32px 24px 48px; flex-direction: column; gap: 24px; }
    .page-title { font-size: 24px; font-weight: 600; color: #fff; letter-spacing: -0.02em; }
    .page-sub { font-size: 13.5px; color: var(--muted); margin-top: 6px; line-height: 1.55; max-width: 720px; }

    .table-card { border-radius: 12px; border: 1px solid var(--border); background: var(--surface); overflow: hidden; }
    .app-row {
      display: grid;
      grid-template-columns: 1.15fr 1.65fr 0.65fr auto;
      gap: 14px;
      padding: 11px 16px;
      align-items: center;
      border-bottom: 1px solid var(--border);
      font-size: 13px;
    }
    .app-row:last-child { border-bottom: none; }
    .app-row.head { font-size: 11.5px; font-weight: 600; color: var(--muted); background: rgba(255,255,255,0.02); }
    .text-in {
      width: 100%;
      padding: 7px 10px;
      border-radius: 7px;
      border: 1px solid var(--border);
      background: #080c14;
      color: #e2e8f0;
      font-size: 12px;
      outline: none;
    }
    .text-in:focus { border-color: var(--accent); }
    .icon-sm-btn {
      width: 28px; height: 28px; border-radius: 6px; border: none; background: transparent;
      color: var(--muted); cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
    }
    .icon-sm-btn:hover { background: rgba(255,255,255,0.08); color: #fff; }
    .icon-sm-btn.danger:hover { background: rgba(239,68,68,0.15); color: #f87171; }

    .source-split {
      display: grid;
      grid-template-columns: 240px minmax(0, 1fr);
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--surface);
      overflow: hidden;
      min-height: 540px;
    }
    @media (max-width: 820px) { .source-split { grid-template-columns: 1fr; } }
    .file-list { border-right: 1px solid var(--border); padding: 8px; display: flex; flex-direction: column; gap: 3px; }
    .file-btn {
      width: 100%; text-align: left; padding: 8px 10px; border: none; border-radius: 7px;
      background: transparent; color: var(--muted); font: 500 12px/1.2 'JetBrains Mono', monospace;
      cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .file-btn:hover { background: rgba(255,255,255,0.05); color: #e2e8f0; }
    .file-btn.active { background: rgba(56,189,248,0.14); color: #7dd3fc; }
    .code-pane { display: flex; flex-direction: column; background: #090d15; min-width: 0; }
    .code-bar { padding: 10px 16px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); }
    .code-pre { flex: 1; padding: 16px; overflow: auto; max-height: 580px; font: 400 12px/1.6 'JetBrains Mono', monospace; color: #e2e8f0; white-space: pre; }

    .steps-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
    @media (max-width: 820px) { .steps-3 { grid-template-columns: 1fr; } }
    .step-card { padding: 20px; border-radius: 12px; border: 1px solid var(--border); background: var(--surface); display: flex; flex-direction: column; gap: 8px; }
    .step-num { font-size: 12px; color: var(--accent); font-family: 'JetBrains Mono', monospace; }
    .step-card h3 { font-size: 15px; font-weight: 600; color: #fff; }
    .step-card p { font-size: 12.5px; color: var(--muted); line-height: 1.55; }
  </style>
</head>
<body>
  <header class="topbar">
    <a href="/windows11-dock" class="brand">AeroDock 11</a>
    <nav class="nav" aria-label="AeroDock sections">
      <button type="button" class="nav-btn active" data-tab="desktop">Live Desktop</button>
      <button type="button" class="nav-btn" data-tab="apps">Pinned Apps</button>
      <button type="button" class="nav-btn" data-tab="source">Source Code</button>
      <button type="button" class="nav-btn" data-tab="install">Install Guide</button>
    </nav>
    <button type="button" id="downloadBtn" class="cta-btn">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      <span>Download Windows 11 App</span>
    </button>
  </header>

  <div id="toast" class="toast">
    <span id="toastText"></span>
    <button type="button" id="toastClose">Dismiss</button>
  </div>

  <!-- TAB 1: LIVE DESKTOP -->
  <main id="pane-desktop" class="tab-pane active">
    <section class="canvas-col">
      <div class="canvas-head">
        <div>
          <h1>Interactive Windows 11 Taskbar Replacement Preview</h1>
          <div id="canvasMeta" class="canvas-meta">Windows 11 (.NET 8 WPF) · 11 pinned apps · Chevron · Live CPU / RAM / GPU · Quick Settings · Time &amp; Date</div>
        </div>
        <div id="taskbarStatus" class="canvas-meta tabular">Native taskbar hidden</div>
      </div>

      <div id="monitor" class="monitor">
        <img id="wallpaperImg" class="wallpaper" src="/downloads/win11-bloom-dark.jpg" alt="Windows 11 desktop backdrop" />
        <div id="nightTint" class="night-tint"></div>
        <div id="edgeTrigger" class="edge-trigger"></div>
        <div id="windowsLayer"></div>

        <!-- Start Menu Flyout -->
        <div id="startFlyout" class="flyout" style="left:50%;transform:translateX(-50%);width:min(500px,calc(100% - 32px));">
          <input id="startSearch" class="text-in" placeholder="Search apps, settings, and documents" style="margin-bottom:14px;" />
          <div style="font-size:12px;font-weight:600;opacity:0.8;margin-bottom:10px;">Pinned</div>
          <div id="startGrid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;"></div>
        </div>

        <!-- Chevron Hidden Tray Icons Flyout -->
        <div id="chevronFlyout" class="flyout" style="right:170px;width:236px;">
          <div style="font-size:11px;font-weight:600;opacity:0.7;margin-bottom:10px;">Hidden System Tray Icons</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;font-size:10.5px;">
            <div style="padding:10px 6px;border-radius:10px;background:rgba(255,255,255,0.06);">Security</div>
            <div style="padding:10px 6px;border-radius:10px;background:rgba(255,255,255,0.06);">OneDrive</div>
            <div style="padding:10px 6px;border-radius:10px;background:rgba(255,255,255,0.06);">Bluetooth</div>
            <div style="padding:10px 6px;border-radius:10px;background:rgba(255,255,255,0.06);">USB</div>
            <div style="padding:10px 6px;border-radius:10px;background:rgba(255,255,255,0.06);">GPU</div>
            <div style="padding:10px 6px;border-radius:10px;background:rgba(255,255,255,0.06);">AeroDock</div>
          </div>
        </div>

        <!-- Quick Settings Flyout -->
        <div id="quickFlyout" class="flyout" style="right:16px;width:280px;">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px;">
            <button type="button" id="qsWifi" class="seg-btn active" style="padding:10px 6px;border-radius:10px;">Wi-Fi</button>
            <button type="button" id="qsBt" class="seg-btn active" style="padding:10px 6px;border-radius:10px;">Bluetooth</button>
            <button type="button" id="qsNight" class="seg-btn" style="padding:10px 6px;border-radius:10px;background:rgba(255,255,255,0.08);">Night Light</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;font-size:11.5px;">
            <label style="display:flex;align-items:center;gap:10px;">
              <span style="width:68px;opacity:0.75;">Brightness</span>
              <input id="qsBright" type="range" min="25" max="100" value="86" />
            </label>
            <label style="display:flex;align-items:center;gap:10px;">
              <span style="width:68px;opacity:0.75;">Volume</span>
              <input id="qsVol" type="range" min="0" max="100" value="72" />
            </label>
          </div>
        </div>

        <!-- Time & Date Flyout -->
        <div id="clockFlyout" class="flyout" style="right:16px;width:276px;">
          <div id="flyoutTime" class="tabular" style="font-size:24px;font-weight:600;"></div>
          <div id="flyoutDate" style="font-size:12px;opacity:0.75;margin-top:2px;"></div>
          <div style="margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.12);font-size:11.5px;opacity:0.72;">
            No new notifications · Focus assist ready
          </div>
        </div>

        <!-- Optional Default Windows 11 Taskbar -->
        <div id="nativeTaskbar" class="native-taskbar">
          <span>Default Windows 11 Taskbar (Shell_TrayWnd)</span>
          <span id="nativeClock" class="mono"></span>
        </div>

        <!-- FLOATING AERODOCK 11 -->
        <div id="dock" class="dock mat-acrylic-dark pos-bottom"></div>
      </div>
    </section>

    <aside class="sidebar">
      <div class="side-head">
        <h2>Dock Appearance &amp; Behavior</h2>
        <button type="button" id="resetBtn" class="link-btn">Reset</button>
      </div>

      <div class="ctrl-group">
        <div class="ctrl-label"><span>Screen Position</span></div>
        <div class="seg-4" id="posControls">
          <button type="button" class="seg-btn active" data-pos="bottom">bottom</button>
          <button type="button" class="seg-btn" data-pos="left">left</button>
          <button type="button" class="seg-btn" data-pos="right">right</button>
          <button type="button" class="seg-btn" data-pos="top">top</button>
        </div>
      </div>

      <div class="ctrl-group">
        <div class="ctrl-label"><span>Windows 11 Glass Material</span></div>
        <div class="mat-grid" id="matControls">
          <button type="button" class="mat-btn active" data-mat="acrylic-dark">Acrylic Dark</button>
          <button type="button" class="mat-btn" data-mat="acrylic-light">Acrylic Light</button>
          <button type="button" class="mat-btn" data-mat="mica-slate">Mica Slate</button>
          <button type="button" class="mat-btn" data-mat="obsidian">Obsidian</button>
        </div>
      </div>

      <div class="divider">
        <div class="ctrl-group">
          <div class="ctrl-label"><span>Icon Size</span><span id="valIconSize" class="mono">42px</span></div>
          <input id="slIconSize" type="range" min="34" max="64" value="42" />
        </div>
        <div class="ctrl-group">
          <div class="ctrl-label"><span>Hover Magnification</span><span id="valMag" class="mono">1.42x</span></div>
          <input id="slMag" type="range" min="1.00" max="1.75" step="0.05" value="1.42" />
        </div>
        <div class="ctrl-group">
          <div class="ctrl-label"><span>Icon Spacing</span><span id="valSpacing" class="mono">7px</span></div>
          <input id="slSpacing" type="range" min="4" max="18" value="7" />
        </div>
        <div class="ctrl-group">
          <div class="ctrl-label"><span>Corner Radius</span><span id="valRadius" class="mono">20px</span></div>
          <input id="slRadius" type="range" min="8" max="30" value="20" />
        </div>
      </div>

      <div class="divider" id="toggleList"></div>
    </aside>
  </main>

  <!-- TAB 2: PINNED APPS -->
  <section id="pane-apps" class="tab-pane page-wrap">
    <div>
      <h1 class="page-title">Pinned Windows 11 Applications</h1>
      <p class="page-sub">All 11 requested apps are pre-configured in <span class="mono">dock-config.json</span>. Edit any executable path if installed in a custom folder, reorder icons, or add new Windows apps before downloading.</p>
    </div>

    <div class="table-card" id="appsTable"></div>

    <form id="addAppForm" class="table-card" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
      <div style="font-size:14px;font-weight:600;color:#fff;">Add Custom Windows Application</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;align-items:center;">
        <input id="newName" class="text-in" required placeholder="Display Name (e.g. Obsidian)" />
        <input id="newExe" class="text-in mono" required placeholder="Path or command (e.g. chrome.exe)" />
        <input id="newArgs" class="text-in mono" placeholder="Optional arguments" />
        <div style="display:flex;gap:8px;align-items:center;">
          <input id="newAccent" type="color" value="#2563EB" style="width:36px;height:34px;border-radius:7px;border:1px solid var(--border);background:#080c14;cursor:pointer;" />
          <button type="submit" class="cta-btn" style="flex:1;justify-content:center;">Pin App</button>
        </div>
      </div>
    </form>
  </section>

  <!-- TAB 3: SOURCE CODE -->
  <section id="pane-source" class="tab-pane page-wrap">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
      <div>
        <h1 class="page-title">Native C# / .NET 8 WPF Source Code</h1>
        <p class="page-sub">Zero external NuGet dependencies · Pure Win32 APIs (<span class="mono">user32.dll</span>, <span class="mono">shell32.dll</span>, <span class="mono">kernel32.dll</span>, <span class="mono">pdh.dll</span>).</p>
      </div>
      <button type="button" id="copyCodeBtn" class="cta-btn" style="background:transparent;color:#e2e8f0;border:1px solid var(--border);">Copy File</button>
    </div>
    <div class="source-split">
      <div id="fileList" class="file-list"></div>
      <div class="code-pane">
        <div class="code-bar"><span id="codeName" class="mono"></span><span id="codeSize" class="mono"></span></div>
        <pre id="codePre" class="code-pre"></pre>
      </div>
    </div>
  </section>

  <!-- TAB 4: INSTALL GUIDE -->
  <section id="pane-install" class="tab-pane page-wrap">
    <div>
      <h1 class="page-title">Install AeroDock 11 on Windows 11 in Under 60 Seconds</h1>
      <p class="page-sub">Your ZIP download includes the complete native C# (.NET 8 WPF) project, your custom <span class="mono">dock-config.json</span> with all 11 apps and hardware monitors, a one-click launcher, a Windows startup installer, and an instant taskbar-recovery script.</p>
    </div>

    <div class="steps-3">
      <div class="step-card">
        <div class="step-num">01. Extract</div>
        <h3>Download &amp; Unzip</h3>
        <p>Click <strong>Download Windows 11 App</strong> in the top bar (or <a href="/api/windows11-dock/download" style="color:#38bdf8;">download default ZIP directly</a>) and extract to a folder such as <span class="mono">C:\\Tools\\AeroDock11</span>.</p>
      </div>
      <div class="step-card">
        <div class="step-num">02. Launch</div>
        <h3>Run One-Click Launcher</h3>
        <p>Double-click <span class="mono">Run-AeroDock11.bat</span>. It builds and launches <span class="mono">AeroDock11.exe</span> automatically (installing .NET 8 SDK via <span class="mono">winget</span> if not yet present).</p>
      </div>
      <div class="step-card">
        <div class="step-num">03. Auto-Start</div>
        <h3>Optional Login Startup</h3>
        <p>Right-click <span class="mono">Install-Startup.ps1</span> &rarr; <strong>Run with PowerShell</strong> to replace your Windows 11 taskbar automatically on sign-in.</p>
      </div>
    </div>

    <div class="step-card" style="gap:10px;">
      <h3>Guaranteed Safe Taskbar Restoration</h3>
      <p>AeroDock 11 never modifies registry shell keys or replaces <span class="mono">explorer.exe</span>. It hides <span class="mono">Shell_TrayWnd</span> and <span class="mono">Shell_SecondaryTrayWnd</span> safely at runtime and restores them automatically on exit, sign-out, or error. You can also run <span class="mono">Restore-Taskbar.ps1</span> at any time to restore the default Windows 11 taskbar immediately.</p>
    </div>
  </section>

  <script>
  (function () {
    const STORAGE_KEY = 'aerodock11_config_v2';
    const DEFAULT_APPS = [
      { id: 'verbum', name: 'Verbum', executable: '%LocalAppData%\\\\Verbum\\\\Verbum.exe', arguments: '', accent: '#7F1D1D', iconKey: 'verbum' },
      { id: 'word', name: 'Word', executable: 'winword.exe', arguments: '', accent: '#1D4ED8', iconKey: 'word' },
      { id: 'vivaldi', name: 'Vivaldi', executable: '%LocalAppData%\\\\Vivaldi\\\\Application\\\\vivaldi.exe', arguments: '', accent: '#DC2626', iconKey: 'vivaldi' },
      { id: 'fio', name: 'Fio', executable: 'https://app.fio.fm', arguments: '', accent: '#B45309', iconKey: 'fio' },
      { id: 'pocketcasts', name: 'Pocket Casts', executable: 'https://play.pocketcasts.com', arguments: '', accent: '#E11D48', iconKey: 'pocketcasts' },
      { id: 'soulsanctum', name: 'Soul Sanctum', executable: 'https://soul-sanctum.vercel.app', arguments: '', accent: '#5B341D', iconKey: 'soulsanctum' },
      { id: 'dopamine3', name: 'Dopamine 3', executable: '%LocalAppData%\\\\Programs\\\\Dopamine\\\\Dopamine.exe', arguments: '', accent: '#7C3AED', iconKey: 'dopamine3' },
      { id: 'pdfgear', name: 'PDFGear', executable: '%ProgramFiles(x86)%\\\\PDFgear\\\\PDFgear.exe', arguments: '', accent: '#BE123C', iconKey: 'pdfgear' },
      { id: 'calculator', name: 'Calculator', executable: 'calc.exe', arguments: '', accent: '#0F766E', iconKey: 'calc' },
      { id: 'clock', name: 'Clock', executable: 'ms-clock:', arguments: '', accent: '#0284C7', iconKey: 'clock' },
      { id: 'musicplayer', name: 'Music Player', executable: 'mswindowsmusic:', arguments: '', accent: '#C026D3', iconKey: 'music' }
    ];
    const DEFAULT_CONFIG = {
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
      pinnedApps: DEFAULT_APPS.map(a => ({ ...a }))
    };

    function loadCfg() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return structuredClone(DEFAULT_CONFIG);
        const p = JSON.parse(raw);
        return { ...DEFAULT_CONFIG, ...p, pinnedApps: Array.isArray(p.pinnedApps) && p.pinnedApps.length ? p.pinnedApps : DEFAULT_APPS.map(a => ({ ...a })) };
      } catch {
        return structuredClone(DEFAULT_CONFIG);
      }
    }

    let config = loadCfg();
    let hw = { cpu: 18, ram: 46, gpu: 12 };
    let zCounter = 12;
    let simWindows = [
      { id: 'w-verbum', appId: 'verbum', title: 'Verbum — Scripture & Catechism', minimized: false, maximized: false, zIndex: 10 },
      { id: 'w-ss', appId: 'soulsanctum', title: 'Soul Sanctum — Daily Companion', minimized: false, maximized: false, zIndex: 11 }
    ];
    let activeFlyout = null;
    let dockRevealed = true;
    let sourceFiles = [];
    let selectedSource = 'dock-config.json (Your Custom Settings)';

    function saveCfg() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(config)); } catch {}
    }

    function esc(s) {
      return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    function appGlyphSvg(app, sz) {
      const s = Math.round(sz * 0.5);
      const k = app.iconKey || app.id;
      const common = 'width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
      if (k === 'verbum') return '<svg ' + common + '><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';
      if (k === 'word') return '<span style="font-weight:800;font-size:' + Math.round(sz * 0.44) + 'px;">W</span>';
      if (k === 'vivaldi') return '<span style="font-weight:800;font-size:' + Math.round(sz * 0.46) + 'px;">V</span>';
      if (k === 'fio') return '<svg ' + common + '><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>';
      if (k === 'pocketcasts') return '<svg ' + common + '><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>';
      if (k === 'soulsanctum') return '<svg ' + common + ' stroke="#fcd34d" stroke-width="2.3"><path d="M12 3v18M6.5 9h11"/></svg>';
      if (k === 'dopamine3') return '<svg ' + common + '><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/><path d="M6 12c0-1.7.7-3.2 1.8-4.2"/><path d="M18 12c0 1.7-.7 3.2-1.8 4.2"/></svg>';
      if (k === 'pdfgear') return '<svg ' + common + '><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>';
      if (k === 'calc' || k === 'calculator') return '<svg ' + common + '><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8.01" y2="11"/><line x1="12" y1="11" x2="12.01" y2="11"/><line x1="16" y1="11" x2="16.01" y2="11"/><line x1="8" y1="15" x2="8.01" y2="15"/><line x1="12" y1="15" x2="12.01" y2="15"/><line x1="16" y1="15" x2="16.01" y2="15"/></svg>';
      if (k === 'clock') return '<svg ' + common + '><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
      if (k === 'music' || k === 'musicplayer') return '<svg ' + common + '><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
      return '<span style="font-weight:700;font-size:' + Math.round(sz * 0.4) + 'px;">' + esc((app.name || 'A')[0].toUpperCase()) + '</span>';
    }

    function closeFlyouts() {
      activeFlyout = null;
      ['startFlyout', 'chevronFlyout', 'quickFlyout', 'clockFlyout'].forEach(id => {
        document.getElementById(id).classList.remove('open');
      });
    }

    function toggleFlyout(id) {
      const opening = activeFlyout !== id;
      closeFlyouts();
      if (opening) {
        activeFlyout = id;
        const el = document.getElementById(id);
        el.classList.toggle('light', config.material === 'acrylic-light');
        el.classList.add('open');
        if (id === 'startFlyout') renderStartGrid();
      }
    }

    function renderStartGrid() {
      const q = (document.getElementById('startSearch').value || '').toLowerCase();
      const grid = document.getElementById('startGrid');
      grid.innerHTML = config.pinnedApps
        .filter(a => !q || a.name.toLowerCase().includes(q))
        .map(a => '<button type="button" data-start-app="' + esc(a.id) + '" style="border:none;background:transparent;color:inherit;padding:8px 4px;border-radius:10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;">' +
          '<span style="width:34px;height:34px;border-radius:9px;background:' + esc(a.accent) + ';display:flex;align-items:center;justify-content:center;color:#fff;">' + appGlyphSvg(a, 34) + '</span>' +
          '<span style="font-size:11px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(a.name) + '</span></button>')
        .join('');
      grid.querySelectorAll('[data-start-app]').forEach(btn => {
        btn.addEventListener('click', () => {
          const app = config.pinnedApps.find(a => a.id === btn.dataset.startApp);
          if (app) openOrToggleApp(app);
        });
      });
    }

    function openOrToggleApp(app) {
      closeFlyouts();
      const existing = simWindows.find(w => w.appId === app.id);
      if (!existing) {
        simWindows.push({ id: 'w-' + app.id + '-' + Date.now(), appId: app.id, title: app.name, minimized: false, maximized: false, zIndex: ++zCounter });
      } else {
        const topZ = Math.max(0, ...simWindows.filter(w => !w.minimized).map(w => w.zIndex));
        if (existing.minimized) { existing.minimized = false; existing.zIndex = ++zCounter; }
        else if (existing.zIndex === topZ) { existing.minimized = true; }
        else { existing.zIndex = ++zCounter; }
      }
      renderWindows();
      renderDock();
    }

    function openTaskManager() {
      closeFlyouts();
      const ex = simWindows.find(w => w.appId === 'taskmgr');
      if (ex) { ex.minimized = false; ex.zIndex = ++zCounter; }
      else simWindows.push({ id: 'w-taskmgr', appId: 'taskmgr', title: 'Task Manager — CPU / RAM / GPU', minimized: false, maximized: false, zIndex: ++zCounter });
      renderWindows();
      renderDock();
    }

    function renderWindowBodyHtml(w) {
      if (w.appId === 'taskmgr') {
        const rows = [
          ['CPU Utilization', hw.cpu, '12 Cores · kernel32 GetSystemTimes', '#38bdf8'],
          ['Memory (RAM)', hw.ram, ((hw.ram / 100) * 32).toFixed(1) + ' / 32.0 GB · GlobalMemoryStatusEx', '#a78bfa'],
          ['GPU Engine (3D)', hw.gpu, 'DirectX 12 · pdh.dll GPU Engine Counter', '#34d399']
        ];
        return rows.map(([lbl, pct, sub, col]) =>
          '<div style="padding:10px 12px;border-radius:9px;border:1px solid rgba(148,163,184,0.2);margin-bottom:10px;">' +
          '<div style="display:flex;justify-content:space-between;font-weight:600;margin-bottom:6px;"><span>' + lbl + '</span><span class="mono">' + pct + '%</span></div>' +
          '<div style="height:6px;border-radius:99px;background:rgba(148,163,184,0.2);overflow:hidden;"><div style="height:100%;width:' + pct + '%;background:' + col + ';border-radius:99px;"></div></div>' +
          '<div style="font-size:11px;opacity:0.68;margin-top:5px;">' + sub + '</div></div>'
        ).join('');
      }
      if (w.appId === 'soulsanctum') {
        return '<div style="display:flex;flex-direction:column;gap:10px;">' +
          '<div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#fbbf24;">Soul Sanctum · Daily Companion</div>' +
          '<div style="font-weight:600;font-size:14px;">Feast of the Holy Family · December 27, 2026</div>' +
          '<p style="opacity:0.8;">Daily Mass Readings, Liturgy of the Hours, Saint of the Day, Catechism, and Eucharistic Miracles gallery ready from your dock.</p>' +
          '<a href="/" style="align-self:flex-start;padding:7px 12px;border-radius:7px;background:rgba(245,158,11,0.18);border:1px solid rgba(251,191,36,0.4);color:#fde68a;text-decoration:none;font-size:12px;font-weight:600;">Open Soul Sanctum Home</a></div>';
      }
      if (w.appId === 'verbum') {
        return '<div style="display:flex;flex-direction:column;gap:8px;"><div style="font-weight:600;">Verbum Catholic Bible Study — Luke 2:41–52</div>' +
          '<p style="opacity:0.8;">“Did you not know that I must be in my Father’s house?” — Linked with Catechism §§531–534, Catena Aurea, and RSV-2CE.</p></div>';
      }
      return '<div style="display:flex;flex-direction:column;gap:8px;"><div style="font-weight:600;">' + esc(w.title) + '</div>' +
        '<p style="opacity:0.78;">Maximize this window while toggling <strong>Reserve Screen Space</strong> or <strong>Auto-Hide Dock</strong> in the sidebar to see exact Windows 11 AppBar behavior.</p></div>';
    }

    function renderWindows() {
      const layer = document.getElementById('windowsLayer');
      const isLight = config.material === 'acrylic-light';
      const topZ = Math.max(0, ...simWindows.filter(w => !w.minimized).map(w => w.zIndex));
      const dockRes = (config.reserveWorkArea && !config.autoHide) ? (config.iconSize + 36) : 0;
      const tbRes = !config.hideNativeTaskbar ? 46 : 0;

      layer.innerHTML = '';
      simWindows.forEach((w, idx) => {
        if (w.minimized) return;
        const app = config.pinnedApps.find(a => a.id === w.appId);
        const div = document.createElement('div');
        div.className = 'sim-win' + (isLight ? ' light' : '') + (w.zIndex === topZ ? ' focused' : '');
        div.style.zIndex = String(w.zIndex);
        if (w.maximized) {
          div.style.top = ((config.position === 'top' ? dockRes : 0) + 8) + 'px';
          div.style.bottom = (((config.position === 'bottom' ? dockRes : 0) + tbRes) + 8) + 'px';
          div.style.left = ((config.position === 'left' ? dockRes : 0) + 8) + 'px';
          div.style.right = ((config.position === 'right' ? dockRes : 0) + 8) + 'px';
        } else {
          div.style.top = (38 + (idx % 4) * 32) + 'px';
          div.style.left = (44 + (idx % 4) * 44) + 'px';
          div.style.width = 'min(500px, calc(100% - 88px))';
          div.style.height = '286px';
        }
        div.addEventListener('mousedown', (e) => { e.stopPropagation(); w.zIndex = ++zCounter; renderWindows(); renderDock(); });
        div.innerHTML =
          '<div class="sim-win-bar">' +
            '<div class="sim-win-title"><span class="sim-win-badge" style="background:' + esc(w.appId === 'taskmgr' ? '#0284C7' : (app ? app.accent : '#2563EB')) + ';">' + esc(w.title[0]) + '</span><span>' + esc(w.title) + '</span></div>' +
            '<div class="sim-win-controls">' +
              '<button type="button" class="win-ctl min" title="Minimize">&minus;</button>' +
              '<button type="button" class="win-ctl max" title="Maximize">&#9633;</button>' +
              '<button type="button" class="win-ctl close" title="Close">&times;</button>' +
            '</div>' +
          '</div>' +
          '<div class="sim-win-body">' + renderWindowBodyHtml(w) + '</div>';
        div.querySelector('.min').addEventListener('click', (e) => { e.stopPropagation(); w.minimized = true; renderWindows(); renderDock(); });
        div.querySelector('.max').addEventListener('click', (e) => { e.stopPropagation(); w.maximized = !w.maximized; w.zIndex = ++zCounter; renderWindows(); });
        div.querySelector('.close').addEventListener('click', (e) => { e.stopPropagation(); simWindows = simWindows.filter(x => x.id !== w.id); renderWindows(); renderDock(); });
        layer.appendChild(div);
      });
    }

    function renderDock() {
      const dock = document.getElementById('dock');
      const isLight = config.material === 'acrylic-light';
      const isVert = config.position === 'left' || config.position === 'right';
      const topZ = Math.max(0, ...simWindows.filter(w => !w.minimized).map(w => w.zIndex));

      document.getElementById('wallpaperImg').src = isLight ? '/downloads/win11-bloom-light.jpg' : '/downloads/win11-bloom-dark.jpg';
      const nativeTb = document.getElementById('nativeTaskbar');
      nativeTb.className = 'native-taskbar' + (!config.hideNativeTaskbar ? ' visible' : '') + (isLight ? ' light' : '');
      document.getElementById('taskbarStatus').textContent = config.hideNativeTaskbar ? 'Native taskbar hidden' : 'Native taskbar visible';
      document.getElementById('canvasMeta').textContent = 'Windows 11 (.NET 8 WPF) · ' + config.pinnedApps.length + ' pinned apps · Chevron · Live CPU / RAM / GPU · Quick Settings · Time & Date';

      const trig = document.getElementById('edgeTrigger');
      trig.className = 'edge-trigger' + (config.autoHide ? ' on' : '');
      trig.style.cssText = config.position === 'top' ? 'top:0;left:0;right:0;height:18px;'
        : config.position === 'left' ? 'left:0;top:0;bottom:0;width:18px;'
        : config.position === 'right' ? 'right:0;top:0;bottom:0;width:18px;'
        : 'bottom:0;left:0;right:0;height:18px;';

      dock.className = 'dock mat-' + config.material + ' pos-' + config.position +
        (!config.hideNativeTaskbar && config.position === 'bottom' ? ' above-taskbar' : '') +
        (config.autoHide && !dockRevealed ? ' hidden' : '');
      dock.style.borderRadius = config.cornerRadius + 'px';

      let html = '';
      if (config.showStartButton) {
        const sSz = Math.max(34, config.iconSize - 4);
        html += '<button type="button" id="dockStartBtn" class="dock-util-btn" title="Start (Win)" style="width:' + sSz + 'px;height:' + sSz + 'px;">' +
          '<span style="display:grid;grid-template-columns:1fr 1fr;gap:2px;width:16px;height:16px;">' +
          '<span style="border-radius:1.5px;background:#38bdf8;"></span><span style="border-radius:1.5px;background:#0ea5e9;"></span>' +
          '<span style="border-radius:1.5px;background:#3b82f6;"></span><span style="border-radius:1.5px;background:#2563eb;"></span></span></button>' +
          '<div class="dock-sep"></div>';
      }

      html += '<div class="dock-apps" style="gap:' + config.spacing + 'px;">';
      config.pinnedApps.forEach(app => {
        const win = simWindows.find(w => w.appId === app.id);
        const running = Boolean(win);
        const active = Boolean(win && !win.minimized && win.zIndex === topZ);
        const rad = Math.max(9, Math.round(config.iconSize * 0.24));
        html += '<div class="dock-item-wrap">' +
          '<div class="dock-tip">' + esc(app.name) + '</div>' +
          '<button type="button" class="dock-icon-btn" data-app-id="' + esc(app.id) + '" aria-label="' + esc(app.name) + '" style="width:' + config.iconSize + 'px;height:' + config.iconSize + 'px;border-radius:' + rad + 'px;background:' + esc(app.accent) + ';">' +
          appGlyphSvg(app, config.iconSize) + '</button>' +
          '<span class="dock-dot' + (active ? ' active' : running ? ' running' : '') + '"></span></div>';
      });
      html += '</div>';

      if (config.showTrayChevron || config.showHardwareMeters || config.showSystemTray || config.showClock) {
        html += '<div class="dock-sep"></div><div class="sys-cluster">';
        if (config.showTrayChevron) {
          html += '<button type="button" id="dockChevronBtn" class="dock-util-btn" title="Show hidden icons (Win+B)" style="width:28px;height:32px;">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg></button>';
        }
        if (config.showHardwareMeters) {
          html += '<button type="button" id="dockHwBtn" class="hw-btn" title="CPU · RAM · GPU — Click to open Task Manager">' +
            '<div class="hw-col"><div class="hw-lbl">CPU</div><div id="mCpu" class="hw-val">' + hw.cpu + '%</div></div>' +
            '<div class="hw-col"><div class="hw-lbl">RAM</div><div id="mRam" class="hw-val">' + hw.ram + '%</div></div>' +
            '<div class="hw-col"><div class="hw-lbl">GPU</div><div id="mGpu" class="hw-val">' + hw.gpu + '%</div></div></button>';
        }
        if (config.showSystemTray) {
          html += '<button type="button" id="dockQuickBtn" class="dock-util-btn" title="Quick Settings (Win+A)" style="padding:7px 8px;gap:6px;">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="13" x2="23" y2="11"/></svg></button>';
        }
        if (config.showClock) {
          const now = new Date();
          html += '<button type="button" id="dockClockBtn" class="clock-btn" title="Time & Date — Click for Notifications & Calendar (Win+N)">' +
            '<div id="dockTime" class="clock-time">' + now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '</div>' +
            '<div id="dockDate" class="clock-date">' + now.toLocaleDateString([], { month: 'short', day: 'numeric' }) + '</div></button>';
        }
        html += '<button type="button" id="dockShowDesktopBtn" title="Show Desktop (Win+D)" style="border:none;width:' + (isVert ? '22px;height:6px;' : '6px;height:26px;') + 'border-radius:99px;background:rgba(148,163,184,0.35);cursor:pointer;"></button>';
        html += '</div>';
      }

      dock.innerHTML = html;

      dock.querySelectorAll('[data-app-id]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const app = config.pinnedApps.find(a => a.id === btn.dataset.appId);
          if (app) openOrToggleApp(app);
        });
      });

      const sBtn = document.getElementById('dockStartBtn');
      if (sBtn) sBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleFlyout('startFlyout'); });
      const cBtn = document.getElementById('dockChevronBtn');
      if (cBtn) cBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleFlyout('chevronFlyout'); });
      const hwBtn = document.getElementById('dockHwBtn');
      if (hwBtn) hwBtn.addEventListener('click', (e) => { e.stopPropagation(); openTaskManager(); });
      const qBtn = document.getElementById('dockQuickBtn');
      if (qBtn) qBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleFlyout('quickFlyout'); });
      const clBtn = document.getElementById('dockClockBtn');
      if (clBtn) clBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleFlyout('clockFlyout'); });
      const sdBtn = document.getElementById('dockShowDesktopBtn');
      if (sdBtn) sdBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const anyOpen = simWindows.some(w => !w.minimized);
        simWindows.forEach(w => w.minimized = anyOpen);
        closeFlyouts();
        renderWindows();
        renderDock();
      });
    }

    // Parabolic cosine magnification on mouse move
    const dockEl = document.getElementById('dock');
    dockEl.addEventListener('mousemove', (e) => {
      if (config.autoHide) { dockRevealed = true; dockEl.classList.remove('hidden'); }
      if (!config.magnification) return;
      const isVert = config.position === 'left' || config.position === 'right';
      const radius = config.iconSize * 2.55;
      dockEl.querySelectorAll('.dock-icon-btn').forEach(btn => {
        const r = btn.getBoundingClientRect();
        const dist = isVert ? Math.abs(e.clientY - (r.top + r.height / 2)) : Math.abs(e.clientX - (r.left + r.width / 2));
        let scale = 1;
        if (dist < radius) {
          const f = Math.cos((dist / radius) * (Math.PI / 2));
          scale = 1 + (config.magnificationScale - 1) * f * f;
        }
        const lift = (scale - 1) * 16;
        btn.style.transform = config.position === 'top' ? 'translateY(' + lift + 'px) scale(' + scale + ')'
          : config.position === 'left' ? 'translateX(' + lift + 'px) scale(' + scale + ')'
          : config.position === 'right' ? 'translateX(' + (-lift) + 'px) scale(' + scale + ')'
          : 'translateY(' + (-lift) + 'px) scale(' + scale + ')';
      });
    });
    dockEl.addEventListener('mouseleave', () => {
      dockEl.querySelectorAll('.dock-icon-btn').forEach(btn => { btn.style.transform = 'scale(1)'; });
      if (config.autoHide) { dockRevealed = false; dockEl.classList.add('hidden'); }
    });
    document.getElementById('edgeTrigger').addEventListener('mouseenter', () => {
      dockRevealed = true;
      dockEl.classList.remove('hidden');
    });

    // Sidebar Controls
    const TOGGLES = [
      ['hideNativeTaskbar', 'Hide Windows 11 Taskbar', 'Hides Shell_TrayWnd cleanly; auto-restores on exit'],
      ['reserveWorkArea', 'Reserve Screen Space', 'Maximized windows stop neatly beside the dock'],
      ['autoHide', 'Auto-Hide Dock', 'Slides away until pointer reaches screen edge'],
      ['showStartButton', 'Start Button', 'Triggers native Windows 11 Start menu'],
      ['showTrayChevron', 'Chevron (Hidden Tray Icons)', 'Opens overflow system tray icons (Win+B)'],
      ['showHardwareMeters', 'CPU · RAM · GPU Monitors', 'Real kernel32 & PDH gauges; click opens Task Manager'],
      ['showSystemTray', 'Quick Settings', 'Wi-Fi, Volume & Battery flyout (Win+A)'],
      ['showClock', 'Time & Date', 'Live clock & date; click opens Calendar (Win+N)']
    ];

    function syncSidebar() {
      document.querySelectorAll('#posControls .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.pos === config.position));
      document.querySelectorAll('#matControls .mat-btn').forEach(b => b.classList.toggle('active', b.dataset.mat === config.material));
      document.getElementById('slIconSize').value = config.iconSize;
      document.getElementById('valIconSize').textContent = config.iconSize + 'px';
      document.getElementById('slMag').value = config.magnification ? config.magnificationScale : 1;
      document.getElementById('valMag').textContent = config.magnification ? config.magnificationScale.toFixed(2) + 'x' : 'Off';
      document.getElementById('slSpacing').value = config.spacing;
      document.getElementById('valSpacing').textContent = config.spacing + 'px';
      document.getElementById('slRadius').value = config.cornerRadius;
      document.getElementById('valRadius').textContent = config.cornerRadius + 'px';

      const tl = document.getElementById('toggleList');
      tl.innerHTML = TOGGLES.map(([key, label, desc]) =>
        '<label class="toggle-row"><div><div class="toggle-title">' + label + '</div><div class="toggle-desc">' + desc + '</div></div>' +
        '<input type="checkbox" data-toggle="' + key + '"' + (config[key] ? ' checked' : '') + ' /></label>'
      ).join('');
      tl.querySelectorAll('[data-toggle]').forEach(inp => {
        inp.addEventListener('change', () => {
          config[inp.dataset.toggle] = inp.checked;
          if (inp.dataset.toggle === 'autoHide' && !inp.checked) dockRevealed = true;
          saveCfg();
          renderWindows();
          renderDock();
        });
      });
    }

    document.querySelectorAll('#posControls .seg-btn').forEach(btn => {
      btn.addEventListener('click', () => { config.position = btn.dataset.pos; saveCfg(); syncSidebar(); renderWindows(); renderDock(); });
    });
    document.querySelectorAll('#matControls .mat-btn').forEach(btn => {
      btn.addEventListener('click', () => { config.material = btn.dataset.mat; saveCfg(); syncSidebar(); renderWindows(); renderDock(); });
    });
    document.getElementById('slIconSize').addEventListener('input', e => { config.iconSize = Number(e.target.value); saveCfg(); syncSidebar(); renderDock(); });
    document.getElementById('slMag').addEventListener('input', e => { const v = Number(e.target.value); config.magnification = v > 1.02; config.magnificationScale = v; saveCfg(); syncSidebar(); });
    document.getElementById('slSpacing').addEventListener('input', e => { config.spacing = Number(e.target.value); saveCfg(); syncSidebar(); renderDock(); });
    document.getElementById('slRadius').addEventListener('input', e => { config.cornerRadius = Number(e.target.value); saveCfg(); syncSidebar(); renderDock(); });
    document.getElementById('resetBtn').addEventListener('click', () => { config = structuredClone(DEFAULT_CONFIG); saveCfg(); syncSidebar(); renderWindows(); renderDock(); renderAppsTable(); });

    // Pinned Apps Manager
    function renderAppsTable() {
      const box = document.getElementById('appsTable');
      let html = '<div class="app-row head"><span>Application</span><span>Executable / URL</span><span>Arguments</span><span style="text-align:right;">Order</span></div>';
      config.pinnedApps.forEach((app, idx) => {
        html += '<div class="app-row">' +
          '<div style="display:flex;align-items:center;gap:10px;min-width:0;">' +
            '<span style="width:30px;height:30px;border-radius:8px;background:' + esc(app.accent) + ';display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;">' + appGlyphSvg(app, 30) + '</span>' +
            '<span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(app.name) + '</span></div>' +
          '<input class="text-in mono" data-exe-idx="' + idx + '" value="' + esc(app.executable) + '" />' +
          '<span class="mono" style="font-size:12px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;">' + esc(app.arguments || '—') + '</span>' +
          '<div style="display:flex;justify-content:flex-end;gap:4px;">' +
            '<button type="button" class="icon-sm-btn" data-move-up="' + idx + '" title="Move up">&#9650;</button>' +
            '<button type="button" class="icon-sm-btn" data-move-dn="' + idx + '" title="Move down">&#9660;</button>' +
            '<button type="button" class="icon-sm-btn danger" data-del="' + idx + '" title="Remove">&times;</button>' +
          '</div></div>';
      });
      box.innerHTML = html;

      box.querySelectorAll('[data-exe-idx]').forEach(inp => {
        inp.addEventListener('change', () => { config.pinnedApps[Number(inp.dataset.exeIdx)].executable = inp.value; saveCfg(); });
      });
      box.querySelectorAll('[data-move-up]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.moveUp);
          if (i > 0) { const [it] = config.pinnedApps.splice(i, 1); config.pinnedApps.splice(i - 1, 0, it); saveCfg(); renderAppsTable(); renderDock(); }
        });
      });
      box.querySelectorAll('[data-move-dn]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.moveDn);
          if (i < config.pinnedApps.length - 1) { const [it] = config.pinnedApps.splice(i, 1); config.pinnedApps.splice(i + 1, 0, it); saveCfg(); renderAppsTable(); renderDock(); }
        });
      });
      box.querySelectorAll('[data-del]').forEach(btn => {
        btn.addEventListener('click', () => {
          config.pinnedApps.splice(Number(btn.dataset.del), 1);
          saveCfg(); renderAppsTable(); renderDock();
        });
      });
    }

    document.getElementById('addAppForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('newName').value.trim();
      const exe = document.getElementById('newExe').value.trim();
      const args = document.getElementById('newArgs').value.trim();
      const accent = document.getElementById('newAccent').value;
      if (!name || !exe) return;
      config.pinnedApps.push({ id: 'custom-' + Date.now(), name, executable: exe, arguments: args, accent });
      document.getElementById('newName').value = '';
      document.getElementById('newExe').value = '';
      document.getElementById('newArgs').value = '';
      saveCfg();
      renderAppsTable();
      renderDock();
    });

    // Source Inspector
    function exportPayload() {
      return {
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
        pinnedApps: config.pinnedApps.map(({ id, name, executable, arguments: args, accent }) => ({ id, name, executable, arguments: args || '', accent }))
      };
    }

    function renderSourceInspector() {
      const cfgJson = JSON.stringify(exportPayload(), null, 2);
      const all = [{ name: 'dock-config.json (Your Custom Settings)', content: cfgJson, bytes: cfgJson.length }, ...sourceFiles];
      const active = all.find(f => f.name === selectedSource) || all[0];
      const list = document.getElementById('fileList');
      list.innerHTML = all.map(f => '<button type="button" class="file-btn' + (f.name === active.name ? ' active' : '') + '" data-fn="' + esc(f.name) + '">' + esc(f.name) + '</button>').join('');
      list.querySelectorAll('[data-fn]').forEach(btn => {
        btn.addEventListener('click', () => { selectedSource = btn.dataset.fn; renderSourceInspector(); });
      });
      document.getElementById('codeName').textContent = active.name;
      document.getElementById('codeSize').textContent = (active.bytes / 1024).toFixed(1) + ' KB';
      document.getElementById('codePre').textContent = active.content;
    }

    document.getElementById('copyCodeBtn').addEventListener('click', async () => {
      const txt = document.getElementById('codePre').textContent || '';
      try {
        await navigator.clipboard.writeText(txt);
        const btn = document.getElementById('copyCodeBtn');
        btn.textContent = 'Copied';
        setTimeout(() => btn.textContent = 'Copy File', 1600);
      } catch {}
    });

    // Tabs
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.toggle('active', p.id === 'pane-' + tab));
        if (tab === 'apps') renderAppsTable();
        if (tab === 'source') {
          if (!sourceFiles.length) {
            fetch('/api/windows11-dock/files').then(r => r.json()).then(d => {
              sourceFiles = Array.isArray(d.files) ? d.files : [];
              renderSourceInspector();
            }).catch(() => renderSourceInspector());
          } else {
            renderSourceInspector();
          }
        }
      });
    });

    // Quick settings interactions
    document.getElementById('qsWifi').addEventListener('click', function () { this.classList.toggle('active'); });
    document.getElementById('qsBt').addEventListener('click', function () { this.classList.toggle('active'); });
    document.getElementById('qsNight').addEventListener('click', function () {
      this.classList.toggle('active');
      document.getElementById('nightTint').classList.toggle('on', this.classList.contains('active'));
    });
    document.getElementById('startSearch').addEventListener('input', renderStartGrid);
    document.getElementById('monitor').addEventListener('click', closeFlyouts);
    ['startFlyout', 'chevronFlyout', 'quickFlyout', 'clockFlyout'].forEach(id => {
      document.getElementById(id).addEventListener('click', e => e.stopPropagation());
    });

    // Download ZIP with live custom config
    document.getElementById('downloadBtn').addEventListener('click', async () => {
      const btn = document.getElementById('downloadBtn');
      btn.disabled = true;
      btn.querySelector('span').textContent = 'Packaging ZIP...';
      try {
        const res = await fetch('/api/windows11-dock/download', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(exportPayload())
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'AeroDock11-Windows11.zip';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        document.getElementById('toastText').textContent = 'Downloaded AeroDock11-Windows11.zip with all 11 apps and CPU/RAM/GPU/Chevron widgets.';
        document.getElementById('toast').classList.add('show');
      } catch {
        window.location.href = '/api/windows11-dock/download';
      } finally {
        btn.disabled = false;
        btn.querySelector('span').textContent = 'Download Windows 11 App';
      }
    });
    document.getElementById('toastClose').addEventListener('click', () => document.getElementById('toast').classList.remove('show'));

    // Live clock + hardware metrics ticker
    function updateLiveReadouts() {
      const now = new Date();
      const t = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      const d = now.toLocaleDateString([], { month: 'short', day: 'numeric' });
      const dt = document.getElementById('dockTime'); if (dt) dt.textContent = t;
      const dd = document.getElementById('dockDate'); if (dd) dd.textContent = d;
      const nc = document.getElementById('nativeClock'); if (nc) nc.textContent = t + ' · ' + d;
      document.getElementById('flyoutTime').textContent = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' });
      document.getElementById('flyoutDate').textContent = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    }
    setInterval(updateLiveReadouts, 1000);
    setInterval(() => {
      hw.cpu = Math.max(4, Math.min(88, hw.cpu + Math.round((Math.random() - 0.48) * 7)));
      hw.ram = Math.max(34, Math.min(76, hw.ram + Math.round((Math.random() - 0.5) * 2)));
      hw.gpu = Math.max(2, Math.min(70, hw.gpu + Math.round((Math.random() - 0.49) * 6)));
      const c = document.getElementById('mCpu'); if (c) c.textContent = hw.cpu + '%';
      const r = document.getElementById('mRam'); if (r) r.textContent = hw.ram + '%';
      const g = document.getElementById('mGpu'); if (g) g.textContent = hw.gpu + '%';
      if (simWindows.some(w => w.appId === 'taskmgr' && !w.minimized)) renderWindows();
    }, 1800);

    // Initial boot
    syncSidebar();
    renderWindows();
    renderDock();
    updateLiveReadouts();
  })();
  </script>
</body>
</html>`;
}

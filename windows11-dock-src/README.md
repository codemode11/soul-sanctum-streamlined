# AeroDock 11 — Native Windows 11 Taskbar Replacement Dock

AeroDock 11 is a lightweight, zero-dependency **.NET 8 WPF** floating dock built specifically for Windows 11.

## Features
- **True Taskbar Replacement**: Hides both primary (`Shell_TrayWnd`) and multi-monitor secondary (`Shell_SecondaryTrayWnd`) Windows 11 taskbars cleanly, and automatically restores them when you exit, sign out, or restart.
- **Screen-Edge Reservation (`SHAppBarMessage`)**: Reserves desktop work area when Auto-Hide is off so maximized windows stop neatly beside the dock.
- **Live Running Windows & Pinned Apps**: Tracks open desktop applications in real time, extracts crisp native icons, shows Windows 11 active indicator pills, and lets you focus/minimize/close windows from the dock.
- **Drag-and-Drop Pinning**: Drop any `.exe`, `.lnk`, or folder onto the dock to pin it immediately.
- **60fps Cosine Magnification**: Smooth parabolic icon hover scaling.
- **System Controls & Live Clock**: One-click Start (`Win`), Search (`Win+S`), Task View (`Win+Tab`), Quick Settings (`Win+A`), Notifications (`Win+N`), Show Desktop (`Win+D`), and live clock.

## Quick Start on Windows 11
1. Extract this ZIP anywhere (e.g., `C:\Tools\AeroDock11`).
2. Double-click **`Run-AeroDock11.bat`**. (It automatically builds and launches `AeroDock11.exe`; if .NET 8 SDK is not installed yet, it installs it via `winget`.)
3. *(Optional)* Right-click **`Install-Startup.ps1` → Run with PowerShell** to launch AeroDock 11 automatically at Windows login.
4. *(Safety)* Right-click the dock or its system-tray icon → **Restore Windows Taskbar & Quit** at any time, or run **`Restore-Taskbar.ps1`** to instantly restore the default taskbar.

## Configuration
Your customized `dock-config.json` is already bundled inside this folder. At runtime, AeroDock 11 reads and saves live changes to `%AppData%\AeroDock11\dock-config.json`.

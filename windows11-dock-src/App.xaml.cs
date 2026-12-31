using System;
using System.Threading;
using System.Windows;
using Microsoft.Win32;
using Forms = System.Windows.Forms;

namespace AeroDock11;

public partial class App : System.Windows.Application
{
    private Mutex? _singleInstanceMutex;
    private Forms.NotifyIcon? _trayIcon;
    private MainWindow? _dockWindow;

    protected override void OnStartup(StartupEventArgs e)
    {
        _singleInstanceMutex = new Mutex(true, "Global\\AeroDock11_SingleInstance", out bool createdNew);
        if (!createdNew)
        {
            Shutdown();
            return;
        }

        base.OnStartup(e);

        // Always restore the native Windows 11 taskbar on exit, logoff, or unhandled error
        AppDomain.CurrentDomain.ProcessExit += (_, _) => TaskbarManager.RestoreTaskbar();
        AppDomain.CurrentDomain.UnhandledException += (_, _) => TaskbarManager.RestoreTaskbar();
        DispatcherUnhandledException += (_, args) =>
        {
            TaskbarManager.RestoreTaskbar();
            args.Handled = false;
        };
        SystemEvents.SessionEnding += (_, _) => TaskbarManager.RestoreTaskbar();

        var config = DockConfig.Load();
        _dockWindow = new MainWindow(config);
        MainWindow = _dockWindow;
        _dockWindow.Show();

        SetupTrayIcon();
    }

    private void SetupTrayIcon()
    {
        var menu = new Forms.ContextMenuStrip();
        menu.Items.Add("Toggle Windows 11 Taskbar", null, (_, _) => _dockWindow?.ToggleNativeTaskbar());
        menu.Items.Add("Toggle Auto-Hide", null, (_, _) => _dockWindow?.ToggleAutoHide());
        menu.Items.Add("Open Config Folder", null, (_, _) => _dockWindow?.OpenConfigFolder());
        menu.Items.Add(new Forms.ToolStripSeparator());
        menu.Items.Add("Restore Taskbar & Exit", null, (_, _) =>
        {
            TaskbarManager.RestoreTaskbar();
            Shutdown();
        });

        _trayIcon = new Forms.NotifyIcon
        {
            Text = "AeroDock 11 — Windows 11 Dock",
            Icon = System.Drawing.SystemIcons.Application,
            ContextMenuStrip = menu,
            Visible = true
        };
        _trayIcon.DoubleClick += (_, _) => _dockWindow?.RevealDock();
    }

    protected override void OnExit(ExitEventArgs e)
    {
        TaskbarManager.RestoreTaskbar();
        if (_trayIcon != null)
        {
            _trayIcon.Visible = false;
            _trayIcon.Dispose();
        }
        _singleInstanceMutex?.ReleaseMutex();
        _singleInstanceMutex?.Dispose();
        base.OnExit(e);
    }
}

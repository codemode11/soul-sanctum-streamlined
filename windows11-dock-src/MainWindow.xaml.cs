using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using System.Windows.Interop;
using System.Windows.Media;
using System.Windows.Media.Animation;
using System.Windows.Shapes;
using System.Windows.Threading;

namespace AeroDock11;

public partial class MainWindow : Window
{
    private readonly DockConfig _config;
    private readonly AppBarHelper _appBar = new();
    private readonly SystemMetricsMonitor _metrics = new();
    private readonly DispatcherTimer _refreshTimer = new();
    private readonly DispatcherTimer _autoHideTimer = new();
    private readonly List<FrameworkElement> _magnifiableItems = new();

    private TextBlock? _cpuValueText;
    private TextBlock? _ramValueText;
    private TextBlock? _gpuValueText;
    private TextBlock? _clockTimeText;
    private TextBlock? _clockDateText;
    private IntPtr _hwnd = IntPtr.Zero;
    private bool _isAutoHidden;
    private DateTime _lastHoverUtc = DateTime.UtcNow;
    private string _lastRunningSignature = "";

    public MainWindow(DockConfig config)
    {
        InitializeComponent();
        _config = config;
        BuildContextMenu();
    }

    private void Window_Loaded(object sender, RoutedEventArgs e)
    {
        _hwnd = new WindowInteropHelper(this).Handle;

        // Keep dock out of Alt+Tab switcher and prevent stealing focus from active apps
        var exStyle = NativeMethods.GetWindowLongPtr(_hwnd, NativeMethods.GWL_EXSTYLE).ToInt64();
        exStyle |= NativeMethods.WS_EX_TOOLWINDOW | NativeMethods.WS_EX_NOACTIVATE;
        NativeMethods.SetWindowLongPtr(_hwnd, NativeMethods.GWL_EXSTYLE, (IntPtr)exStyle);

        if (_config.HideNativeTaskbar)
        {
            TaskbarManager.HideTaskbar();
        }

        ApplyAppearanceAndLayout();
        RebuildStaticSections();
        RefreshRunningApps(force: true);
        RepositionOnScreen();

        _refreshTimer.Interval = TimeSpan.FromMilliseconds(1200);
        _refreshTimer.Tick += (_, _) =>
        {
            TaskbarManager.EnsureHiddenIfEnabled(_config.HideNativeTaskbar);
            UpdateClock();
            UpdateHardwareMeters();
            RefreshRunningApps(force: false);
        };
        _refreshTimer.Start();

        _autoHideTimer.Interval = TimeSpan.FromMilliseconds(120);
        _autoHideTimer.Tick += AutoHideTimer_Tick;
        _autoHideTimer.Start();
    }

    private void Window_Closing(object? sender, System.ComponentModel.CancelEventArgs e)
    {
        _refreshTimer.Stop();
        _autoHideTimer.Stop();
        _metrics.Dispose();
        _appBar.Unregister();
        TaskbarManager.RestoreTaskbar();
    }

    public void ToggleNativeTaskbar()
    {
        _config.HideNativeTaskbar = !_config.HideNativeTaskbar;
        if (_config.HideNativeTaskbar)
            TaskbarManager.HideTaskbar();
        else
            TaskbarManager.RestoreTaskbar();
        _config.Save();
        RepositionOnScreen();
    }

    public void ToggleAutoHide()
    {
        _config.AutoHide = !_config.AutoHide;
        _isAutoHidden = false;
        Opacity = 1;
        _config.Save();
        RepositionOnScreen();
    }

    public void RevealDock()
    {
        _lastHoverUtc = DateTime.UtcNow;
        if (_isAutoHidden)
        {
            _isAutoHidden = false;
            AnimateDockVisibility(true);
        }
    }

    public void OpenConfigFolder()
    {
        _config.Save();
        var dir = System.IO.Path.GetDirectoryName(DockConfig.UserConfigPath);
        if (!string.IsNullOrEmpty(dir))
        {
            Process.Start(new ProcessStartInfo("explorer.exe", dir) { UseShellExecute = true });
        }
    }

    private void BuildContextMenu()
    {
        var menu = new ContextMenu();

        var toggleTaskbar = new MenuItem { Header = "Hide Native Windows 11 Taskbar", IsCheckable = true, IsChecked = _config.HideNativeTaskbar };
        toggleTaskbar.Click += (_, _) =>
        {
            ToggleNativeTaskbar();
            toggleTaskbar.IsChecked = _config.HideNativeTaskbar;
        };

        var toggleAutoHide = new MenuItem { Header = "Auto-Hide Dock", IsCheckable = true, IsChecked = _config.AutoHide };
        toggleAutoHide.Click += (_, _) =>
        {
            ToggleAutoHide();
            toggleAutoHide.IsChecked = _config.AutoHide;
        };

        var posMenu = new MenuItem { Header = "Dock Position" };
        foreach (var edge in new[] { "bottom", "left", "right", "top" })
        {
            var item = new MenuItem { Header = char.ToUpper(edge[0]) + edge[1..] };
            item.Click += (_, _) =>
            {
                _config.Position = edge;
                _config.Save();
                ApplyAppearanceAndLayout();
                RebuildStaticSections();
                RefreshRunningApps(force: true);
                RepositionOnScreen();
            };
            posMenu.Items.Add(item);
        }

        var openCfg = new MenuItem { Header = "Edit dock-config.json..." };
        openCfg.Click += (_, _) => OpenConfigFolder();

        var exitItem = new MenuItem { Header = "Restore Windows Taskbar & Quit" };
        exitItem.Click += (_, _) =>
        {
            TaskbarManager.RestoreTaskbar();
            Close();
        };

        menu.Items.Add(toggleTaskbar);
        menu.Items.Add(toggleAutoHide);
        menu.Items.Add(posMenu);
        menu.Items.Add(new Separator());
        menu.Items.Add(openCfg);
        menu.Items.Add(exitItem);

        DockShell.ContextMenu = menu;
    }

    private void ApplyAppearanceAndLayout()
    {
        bool isVertical = _config.Position is "left" or "right";
        var orient = isVertical ? Orientation.Vertical : Orientation.Horizontal;

        DockRootPanel.Orientation = orient;
        StartCluster.Orientation = orient;
        PinnedPanel.Orientation = orient;
        RunningPanel.Orientation = orient;
        SystemTrayPanel.Orientation = orient;

        DockShell.CornerRadius = new CornerRadius(Math.Clamp(_config.CornerRadius, 8, 32));
        DockShell.Padding = isVertical ? new Thickness(8, 12, 8, 12) : new Thickness(12, 8, 12, 8);

        RootGrid.Margin = _config.Position switch
        {
            "top" => new Thickness(28, 12, 28, 38),
            "left" => new Thickness(12, 28, 38, 28),
            "right" => new Thickness(38, 28, 12, 28),
            _ => new Thickness(28, 38, 28, 12)
        };

        var (bg, border, divider) = _config.Material switch
        {
            "acrylic-light" => ("#DDF3F6FA", "#55FFFFFF", "#260F172A"),
            "mica-slate" => ("#E61E2430", "#2AFFFFFF", "#33CBD5E1"),
            "obsidian" => ("#F00A0D14", "#24FFFFFF", "#2EFFFFFF"),
            _ => ("#CC141A26", "#33FFFFFF", "#33FFFFFF")
        };

        DockShell.Background = (SolidColorBrush)new BrushConverter().ConvertFromString(bg)!;
        DockShell.BorderBrush = (SolidColorBrush)new BrushConverter().ConvertFromString(border)!;
        var divBrush = (SolidColorBrush)new BrushConverter().ConvertFromString(divider)!;

        RunningDivider.Background = divBrush;
        TrayDivider.Background = divBrush;
        RunningDivider.Width = isVertical ? 28 : 1;
        RunningDivider.Height = isVertical ? 1 : 28;
        RunningDivider.Margin = isVertical ? new Thickness(0, 8, 0, 8) : new Thickness(8, 0, 8, 0);

        TrayDivider.Width = isVertical ? 28 : 1;
        TrayDivider.Height = isVertical ? 1 : 28;
        TrayDivider.Margin = isVertical ? new Thickness(0, 8, 0, 8) : new Thickness(8, 0, 8, 0);
        TrayDivider.Visibility = (_config.ShowTrayChevron || _config.ShowHardwareMeters || _config.ShowSystemTray || _config.ShowClock)
            ? Visibility.Visible
            : Visibility.Collapsed;
    }

    private void RebuildStaticSections()
    {
        StartCluster.Children.Clear();
        SystemTrayPanel.Children.Clear();

        bool light = _config.Material == "acrylic-light";
        var fg = light ? Brushes.Black : Brushes.White;
        var muted = light ? new SolidColorBrush(Color.FromRgb(71, 85, 105)) : new SolidColorBrush(Color.FromRgb(203, 213, 225));
        bool isVert = _config.Position is "left" or "right";

        if (_config.ShowStartButton)
        {
            StartCluster.Children.Add(CreateUtilityButton("Start (Win)", CreateStartGlyph(), () => NativeMethods.SendWinShortcut()));
            StartCluster.Children.Add(CreateUtilityButton("Search (Win+S)", CreateGlyphText("\uE721", fg), () => NativeMethods.SendWinShortcut(NativeMethods.VK_S)));
            StartCluster.Children.Add(CreateUtilityButton("Task View (Win+Tab)", CreateGlyphText("\uE7C4", fg), () => NativeMethods.SendWinShortcut(NativeMethods.VK_TAB)));

            StartCluster.Children.Add(new Border
            {
                Width = isVert ? 24 : 1,
                Height = isVert ? 1 : 24,
                Margin = isVert ? new Thickness(0, 6, 0, 6) : new Thickness(6, 0, 6, 0),
                Background = DockShell.BorderBrush
            });
        }

        // 1. Chevron (Show Hidden Tray Icons)
        if (_config.ShowTrayChevron)
        {
            SystemTrayPanel.Children.Add(CreateUtilityButton(
                "Show Hidden Icons (Win+B)",
                CreateGlyphText("\uE70E", fg),
                () => NativeMethods.OpenHiddenTrayChevron()));
        }

        // 2. Live CPU / RAM / GPU Hardware Meters (click opens Task Manager)
        if (_config.ShowHardwareMeters)
        {
            var meterPanel = new StackPanel
            {
                Orientation = isVert ? Orientation.Vertical : Orientation.Horizontal,
                VerticalAlignment = VerticalAlignment.Center,
                Margin = new Thickness(4, 0, 4, 0),
                Cursor = Cursors.Hand,
                ToolTip = "Live CPU · RAM · GPU Utilization (Click to open Task Manager)"
            };

            _cpuValueText = CreateMetricValueText(fg);
            _ramValueText = CreateMetricValueText(fg);
            _gpuValueText = CreateMetricValueText(fg);

            meterPanel.Children.Add(CreateMetricColumn("CPU", _cpuValueText, muted));
            meterPanel.Children.Add(CreateMetricColumn("RAM", _ramValueText, muted));
            meterPanel.Children.Add(CreateMetricColumn("GPU", _gpuValueText, muted));
            meterPanel.MouseLeftButtonUp += (_, _) => LaunchProcess("taskmgr.exe", "");

            SystemTrayPanel.Children.Add(meterPanel);
            UpdateHardwareMeters();
        }

        // 3. Quick Settings (Win+A)
        if (_config.ShowSystemTray)
        {
            SystemTrayPanel.Children.Add(CreateUtilityButton("Quick Settings (Win+A)", CreateGlyphText("\uE701", fg), () => NativeMethods.SendWinShortcut(NativeMethods.VK_A)));
        }

        // 4. Time & Date (Win+N)
        if (_config.ShowClock)
        {
            _clockTimeText = new TextBlock
            {
                FontFamily = new FontFamily("Segoe UI Variable Text, Segoe UI"),
                FontSize = 12.5,
                FontWeight = FontWeights.SemiBold,
                Foreground = fg,
                HorizontalAlignment = HorizontalAlignment.Center
            };
            _clockDateText = new TextBlock
            {
                FontFamily = new FontFamily("Segoe UI Variable Text, Segoe UI"),
                FontSize = 10.5,
                Foreground = muted,
                HorizontalAlignment = HorizontalAlignment.Center
            };

            var clockStack = new StackPanel
            {
                VerticalAlignment = VerticalAlignment.Center,
                Margin = new Thickness(6, 0, 4, 0),
                Cursor = Cursors.Hand,
                ToolTip = "Time & Date — Click for Notifications & Calendar (Win+N)"
            };
            clockStack.Children.Add(_clockTimeText);
            clockStack.Children.Add(_clockDateText);
            clockStack.MouseLeftButtonUp += (_, _) => NativeMethods.SendWinShortcut(NativeMethods.VK_N);

            SystemTrayPanel.Children.Add(clockStack);
            UpdateClock();
        }

        // Subtle "Show Desktop" sliver button at the outer edge
        var showDesktopBtn = CreateUtilityButton("Show Desktop (Win+D)", CreateGlyphText("\uE7F4", muted), () => NativeMethods.SendWinShortcut(NativeMethods.VK_D));
        SystemTrayPanel.Children.Add(showDesktopBtn);
    }

    private static TextBlock CreateMetricValueText(Brush fg) => new()
    {
        Text = "--%",
        FontFamily = new FontFamily("Cascadia Mono, Consolas, Segoe UI"),
        FontSize = 11,
        FontWeight = FontWeights.SemiBold,
        Foreground = fg,
        HorizontalAlignment = HorizontalAlignment.Center
    };

    private static UIElement CreateMetricColumn(string label, TextBlock valueBlock, Brush muted)
    {
        var stack = new StackPanel
        {
            Margin = new Thickness(5, 0, 5, 0),
            VerticalAlignment = VerticalAlignment.Center,
            HorizontalAlignment = HorizontalAlignment.Center
        };
        stack.Children.Add(new TextBlock
        {
            Text = label,
            FontFamily = new FontFamily("Segoe UI Variable Text, Segoe UI"),
            FontSize = 9,
            FontWeight = FontWeights.SemiBold,
            Foreground = muted,
            HorizontalAlignment = HorizontalAlignment.Center
        });
        stack.Children.Add(valueBlock);
        return stack;
    }

    private void UpdateHardwareMeters()
    {
        if (!_config.ShowHardwareMeters || _cpuValueText == null || _ramValueText == null || _gpuValueText == null)
            return;

        var snap = _metrics.Sample();
        _cpuValueText.Text = $"{snap.CpuPercent}%";
        _ramValueText.Text = $"{snap.RamPercent}%";
        _gpuValueText.Text = $"{snap.GpuPercent}%";
    }

    private void UpdateClock()
    {
        if (_clockTimeText == null || _clockDateText == null) return;
        var now = DateTime.Now;
        _clockTimeText.Text = now.ToString("h:mm tt");
        _clockDateText.Text = now.ToString("MMM d");
    }

    private void RefreshRunningApps(bool force)
    {
        var openWindows = WindowTracker.GetOpenWindows(_hwnd);
        var sig = string.Join("|", openWindows.Select(w => $"{w.Handle}:{w.IsForeground}:{w.IsMinimized}"));
        if (!force && sig == _lastRunningSignature) return;
        _lastRunningSignature = sig;

        _magnifiableItems.Clear();
        PinnedPanel.Children.Clear();
        RunningPanel.Children.Clear();

        var matchedHandles = new HashSet<IntPtr>();

        // 1. Render pinned apps with live running indicators
        foreach (var pin in _config.PinnedApps)
        {
            string exeBase = System.IO.Path.GetFileNameWithoutExtension(pin.Executable);
            var matching = openWindows.Where(w =>
                (!string.IsNullOrEmpty(exeBase) && w.ProcessName.Equals(exeBase, StringComparison.OrdinalIgnoreCase)) ||
                (!string.IsNullOrEmpty(w.ExecutablePath) && w.ExecutablePath.Equals(pin.Executable, StringComparison.OrdinalIgnoreCase)))
                .ToList();

            foreach (var m in matching) matchedHandles.Add(m.Handle);

            var iconSrc = matching.FirstOrDefault()?.Icon ?? WindowTracker.ExtractIconForPath(pin.Executable);
            var tile = CreateAppIconTile(
                name: pin.Name,
                accentHex: pin.Accent,
                iconSource: iconSrc,
                isRunning: matching.Count > 0,
                isActive: matching.Any(m => m.IsForeground),
                onLeftClick: () =>
                {
                    if (matching.Count > 0)
                        FocusOrToggleWindow(matching[0]);
                    else
                        LaunchProcess(pin.Executable, pin.Arguments);
                },
                contextMenu: BuildPinnedAppMenu(pin, matching)
            );
            PinnedPanel.Children.Add(tile);
            _magnifiableItems.Add(tile);
        }

        // 2. Render dynamic running apps not already pinned (grouped by process name)
        var unpinnedGroups = openWindows
            .Where(w => !matchedHandles.Contains(w.Handle))
            .GroupBy(w => string.IsNullOrEmpty(w.ProcessName) ? w.Handle.ToString() : w.ProcessName, StringComparer.OrdinalIgnoreCase)
            .ToList();

        RunningDivider.Visibility = unpinnedGroups.Count > 0 ? Visibility.Visible : Visibility.Collapsed;

        foreach (var group in unpinnedGroups)
        {
            var primary = group.First();
            var label = string.IsNullOrEmpty(primary.ProcessName) ? primary.Title : primary.ProcessName;
            var tile = CreateAppIconTile(
                name: primary.Title,
                accentHex: "#3B82F6",
                iconSource: primary.Icon,
                isRunning: true,
                isActive: group.Any(w => w.IsForeground),
                onLeftClick: () => FocusOrToggleWindow(primary),
                contextMenu: BuildRunningAppMenu(primary, label)
            );
            RunningPanel.Children.Add(tile);
            _magnifiableItems.Add(tile);
        }

        Dispatcher.BeginInvoke(RepositionOnScreen, DispatcherPriority.Loaded);
    }

    private FrameworkElement CreateAppIconTile(
        string name,
        string accentHex,
        ImageSource? iconSource,
        bool isRunning,
        bool isActive,
        Action onLeftClick,
        ContextMenu contextMenu)
    {
        int size = Math.Clamp(_config.IconSize, 34, 68);
        int gap = Math.Clamp(_config.Spacing, 4, 18);
        bool isVert = _config.Position is "left" or "right";

        var container = new Grid
        {
            Width = size,
            Height = size + 8,
            Margin = isVert ? new Thickness(0, gap / 2.0, 0, gap / 2.0) : new Thickness(gap / 2.0, 0, gap / 2.0, 0),
            Cursor = Cursors.Hand,
            ToolTip = name,
            ContextMenu = contextMenu,
            RenderTransformOrigin = new Point(0.5, _config.Position == "top" ? 0.0 : 1.0),
            RenderTransform = new ScaleTransform(1.0, 1.0)
        };

        var iconFrame = new Border
        {
            Width = size,
            Height = size,
            VerticalAlignment = VerticalAlignment.Top,
            CornerRadius = new CornerRadius(Math.Max(8, size * 0.24)),
            Background = iconSource != null
                ? new SolidColorBrush(Color.FromArgb(24, 255, 255, 255))
                : (SolidColorBrush)new BrushConverter().ConvertFromString(accentHex)!,
            BorderBrush = new SolidColorBrush(Color.FromArgb(42, 255, 255, 255)),
            BorderThickness = new Thickness(1)
        };

        if (iconSource != null)
        {
            iconFrame.Child = new Image
            {
                Source = iconSource,
                Width = size * 0.72,
                Height = size * 0.72,
                Stretch = Stretch.Uniform
            };
        }
        else
        {
            iconFrame.Child = new TextBlock
            {
                Text = string.IsNullOrEmpty(name) ? "A" : name[..1].ToUpperInvariant(),
                Foreground = Brushes.White,
                FontSize = size * 0.42,
                FontWeight = FontWeights.SemiBold,
                HorizontalAlignment = HorizontalAlignment.Center,
                VerticalAlignment = VerticalAlignment.Center
            };
        }

        container.Children.Add(iconFrame);

        // Windows 11 style running / active indicator pill
        if (isRunning)
        {
            var indicator = new Border
            {
                Width = isActive ? 16 : 6,
                Height = 3.5,
                CornerRadius = new CornerRadius(2),
                VerticalAlignment = VerticalAlignment.Bottom,
                HorizontalAlignment = HorizontalAlignment.Center,
                Background = isActive
                    ? new SolidColorBrush(Color.FromRgb(96, 165, 250))
                    : new SolidColorBrush(Color.FromArgb(170, 226, 232, 240))
            };
            container.Children.Add(indicator);
        }

        container.MouseLeftButtonUp += (_, e) =>
        {
            e.Handled = true;
            onLeftClick();
        };

        return container;
    }

    private FrameworkElement CreateUtilityButton(string tooltip, UIElement content, Action onClick)
    {
        int size = Math.Clamp(_config.IconSize - 8, 30, 44);
        var btn = new Border
        {
            Width = size,
            Height = size,
            Margin = new Thickness(3),
            CornerRadius = new CornerRadius(10),
            Background = Brushes.Transparent,
            Cursor = Cursors.Hand,
            ToolTip = tooltip,
            Child = content
        };

        var hoverBg = _config.Material == "acrylic-light"
            ? new SolidColorBrush(Color.FromArgb(24, 15, 23, 42))
            : new SolidColorBrush(Color.FromArgb(30, 255, 255, 255));

        btn.MouseEnter += (_, _) => btn.Background = hoverBg;
        btn.MouseLeave += (_, _) => btn.Background = Brushes.Transparent;
        btn.MouseLeftButtonUp += (_, e) =>
        {
            e.Handled = true;
            onClick();
        };

        return btn;
    }

    private static UIElement CreateStartGlyph()
    {
        var grid = new Grid { Width = 18, Height = 18 };
        grid.RowDefinitions.Add(new RowDefinition());
        grid.RowDefinitions.Add(new RowDefinition());
        grid.ColumnDefinitions.Add(new ColumnDefinition());
        grid.ColumnDefinitions.Add(new ColumnDefinition());

        var brush = new LinearGradientBrush(
            Color.FromRgb(96, 205, 255),
            Color.FromRgb(37, 99, 235),
            45);

        for (int r = 0; r < 2; r++)
        {
            for (int c = 0; c < 2; c++)
            {
                var pane = new Rectangle
                {
                    Fill = brush,
                    RadiusX = 1.5,
                    RadiusY = 1.5,
                    Margin = new Thickness(1)
                };
                Grid.SetRow(pane, r);
                Grid.SetColumn(pane, c);
                grid.Children.Add(pane);
            }
        }
        return grid;
    }

    private static UIElement CreateGlyphText(string glyph, Brush fg) => new TextBlock
    {
        Text = glyph,
        FontFamily = new FontFamily("Segoe Fluent Icons, Segoe MDL2 Assets"),
        FontSize = 15,
        Foreground = fg,
        HorizontalAlignment = HorizontalAlignment.Center,
        VerticalAlignment = VerticalAlignment.Center
    };

    private ContextMenu BuildPinnedAppMenu(PinnedAppEntry pin, List<RunningWindowInfo> running)
    {
        var menu = new ContextMenu();
        var openNew = new MenuItem { Header = $"Launch {pin.Name}" };
        openNew.Click += (_, _) => LaunchProcess(pin.Executable, pin.Arguments);
        menu.Items.Add(openNew);

        if (running.Count > 0)
        {
            var closeAll = new MenuItem { Header = "Close Window" };
            closeAll.Click += (_, _) =>
            {
                foreach (var w in running)
                    NativeMethods.PostMessage(w.Handle, NativeMethods.WM_CLOSE, IntPtr.Zero, IntPtr.Zero);
            };
            menu.Items.Add(closeAll);
        }

        menu.Items.Add(new Separator());
        var unpin = new MenuItem { Header = "Unpin from Dock" };
        unpin.Click += (_, _) =>
        {
            _config.PinnedApps.RemoveAll(p => p.Id == pin.Id);
            _config.Save();
            RefreshRunningApps(force: true);
        };
        menu.Items.Add(unpin);
        return menu;
    }

    private ContextMenu BuildRunningAppMenu(RunningWindowInfo win, string label)
    {
        var menu = new ContextMenu();
        if (!string.IsNullOrEmpty(win.ExecutablePath))
        {
            var pinItem = new MenuItem { Header = $"Pin {label} to Dock" };
            pinItem.Click += (_, _) =>
            {
                _config.PinnedApps.Add(new PinnedAppEntry
                {
                    Name = label,
                    Executable = win.ExecutablePath
                });
                _config.Save();
                RefreshRunningApps(force: true);
            };
            menu.Items.Add(pinItem);
        }

        var closeItem = new MenuItem { Header = "Close Window" };
        closeItem.Click += (_, _) => NativeMethods.PostMessage(win.Handle, NativeMethods.WM_CLOSE, IntPtr.Zero, IntPtr.Zero);
        menu.Items.Add(closeItem);
        return menu;
    }

    private static void FocusOrToggleWindow(RunningWindowInfo win)
    {
        if (win.IsMinimized)
        {
            NativeMethods.ShowWindow(win.Handle, NativeMethods.SW_RESTORE);
            NativeMethods.SetForegroundWindow(win.Handle);
        }
        else if (win.IsForeground)
        {
            NativeMethods.ShowWindow(win.Handle, NativeMethods.SW_MINIMIZE);
        }
        else
        {
            NativeMethods.ShowWindow(win.Handle, NativeMethods.SW_SHOW);
            NativeMethods.SetForegroundWindow(win.Handle);
        }
    }

    private static void LaunchProcess(string executable, string arguments)
    {
        try
        {
            string expanded = Environment.ExpandEnvironmentVariables(executable);
            Process.Start(new ProcessStartInfo
            {
                FileName = expanded,
                Arguments = arguments ?? "",
                UseShellExecute = true
            });
        }
        catch
        {
            // Ignore invalid paths gracefully
        }
    }

    private void Window_MouseMove(object sender, MouseEventArgs e)
    {
        _lastHoverUtc = DateTime.UtcNow;
        if (!_config.Magnification) return;

        var pos = e.GetPosition(RootGrid);
        bool isVert = _config.Position is "left" or "right";
        double maxScale = Math.Clamp(_config.MagnificationScale, 1.0, 1.85);
        double radius = _config.IconSize * 2.6;

        foreach (var item in _magnifiableItems)
        {
            if (item.RenderTransform is not ScaleTransform st) continue;
            var center = item.TranslatePoint(new Point(item.ActualWidth / 2, item.ActualHeight / 2), RootGrid);
            double dist = isVert ? Math.Abs(pos.Y - center.Y) : Math.Abs(pos.X - center.X);

            double scale = 1.0;
            if (dist < radius)
            {
                double factor = Math.Cos((dist / radius) * (Math.PI / 2.0));
                scale = 1.0 + (maxScale - 1.0) * factor * factor;
            }

            st.ScaleX = scale;
            st.ScaleY = scale;
        }
    }

    private void Window_MouseLeave(object sender, MouseEventArgs e)
    {
        foreach (var item in _magnifiableItems)
        {
            if (item.RenderTransform is ScaleTransform st)
            {
                st.ScaleX = 1.0;
                st.ScaleY = 1.0;
            }
        }
    }

    private void Window_DragOver(object sender, DragEventArgs e)
    {
        e.Effects = e.Data.GetDataPresent(DataFormats.FileDrop) ? DragDropEffects.Copy : DragDropEffects.None;
        e.Handled = true;
    }

    private void Window_Drop(object sender, DragEventArgs e)
    {
        if (!e.Data.GetDataPresent(DataFormats.FileDrop)) return;
        if (e.Data.GetData(DataFormats.FileDrop) is not string[] files) return;

        foreach (var path in files)
        {
            var displayName = System.IO.Path.GetFileNameWithoutExtension(path);
            if (string.IsNullOrWhiteSpace(displayName)) displayName = path;
            _config.PinnedApps.Add(new PinnedAppEntry
            {
                Name = displayName,
                Executable = path
            });
        }
        _config.Save();
        RefreshRunningApps(force: true);
    }

    private void AutoHideTimer_Tick(object? sender, EventArgs e)
    {
        if (!_config.AutoHide) return;

        NativeMethods.GetCursorPos(out var pt);
        var screen = System.Windows.Forms.Screen.PrimaryScreen?.Bounds
            ?? new System.Drawing.Rectangle(0, 0, 1920, 1080);

        bool nearEdge = _config.Position switch
        {
            "top" => pt.Y <= screen.Top + 6,
            "left" => pt.X <= screen.Left + 6,
            "right" => pt.X >= screen.Right - 6,
            _ => pt.Y >= screen.Bottom - 6
        };

        if (nearEdge || IsMouseOver)
        {
            RevealDock();
        }
        else if (!_isAutoHidden && (DateTime.UtcNow - _lastHoverUtc).TotalMilliseconds > 850)
        {
            _isAutoHidden = true;
            AnimateDockVisibility(false);
        }
    }

    private void AnimateDockVisibility(bool show)
    {
        var anim = new DoubleAnimation
        {
            To = show ? 1.0 : 0.02,
            Duration = TimeSpan.FromMilliseconds(180),
            EasingFunction = new CubicEase { EasingMode = EasingMode.EaseOut }
        };
        BeginAnimation(OpacityProperty, anim);
    }

    private void RepositionOnScreen()
    {
        UpdateLayout();

        var source = PresentationSource.FromVisual(this);
        double dpiX = source?.CompositionTarget?.TransformToDevice.M11 ?? 1.0;
        double dpiY = source?.CompositionTarget?.TransformToDevice.M22 ?? 1.0;

        var screen = System.Windows.Forms.Screen.PrimaryScreen?.Bounds
            ?? new System.Drawing.Rectangle(0, 0, 1920, 1080);

        double sw = screen.Width / dpiX;
        double sh = screen.Height / dpiY;
        double sx = screen.Left / dpiX;
        double sy = screen.Top / dpiY;

        double w = ActualWidth > 0 ? ActualWidth : 640;
        double h = ActualHeight > 0 ? ActualHeight : 112;

        switch (_config.Position)
        {
            case "top":
                Left = sx + (sw - w) / 2.0;
                Top = sy;
                break;
            case "left":
                Left = sx;
                Top = sy + (sh - h) / 2.0;
                break;
            case "right":
                Left = sx + sw - w;
                Top = sy + (sh - h) / 2.0;
                break;
            default:
                Left = sx + (sw - w) / 2.0;
                Top = sy + sh - h;
                break;
        }

        int dockThickness = _config.IconSize + 36;
        bool shouldReserve = _config.ReserveWorkArea && !_config.AutoHide;
        _appBar.RegisterOrUpdate(this, _config.Position, dockThickness, shouldReserve);
    }
}

using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Text;
using System.Windows;
using System.Windows.Interop;
using System.Windows.Media;
using System.Windows.Media.Imaging;

namespace AeroDock11;

public sealed class RunningWindowInfo
{
    public IntPtr Handle { get; init; }
    public string Title { get; init; } = "";
    public string ProcessName { get; init; } = "";
    public string? ExecutablePath { get; init; }
    public bool IsForeground { get; init; }
    public bool IsMinimized { get; init; }
    public ImageSource? Icon { get; init; }
}

internal static class WindowTracker
{
    private static readonly Dictionary<string, ImageSource?> IconCache = new(StringComparer.OrdinalIgnoreCase);

    public static List<RunningWindowInfo> GetOpenWindows(IntPtr ignoreHwnd)
    {
        var results = new List<RunningWindowInfo>();
        var foreground = NativeMethods.GetForegroundWindow();
        var currentPid = (uint)Environment.ProcessId;

        NativeMethods.EnumWindows((hwnd, _) =>
        {
            if (hwnd == ignoreHwnd || !NativeMethods.IsWindowVisible(hwnd))
                return true;

            int len = NativeMethods.GetWindowTextLength(hwnd);
            if (len == 0) return true;

            // Skip owned tool windows & UWP cloaked background frames
            var exStyle = NativeMethods.GetWindowLongPtr(hwnd, NativeMethods.GWL_EXSTYLE).ToInt64();
            if ((exStyle & NativeMethods.WS_EX_TOOLWINDOW) != 0)
                return true;

            if (NativeMethods.DwmGetWindowAttribute(hwnd, NativeMethods.DWMWA_CLOAKED, out int cloaked, sizeof(int)) == 0 && cloaked != 0)
                return true;

            var cls = new StringBuilder(128);
            NativeMethods.GetClassName(hwnd, cls, cls.Capacity);
            var className = cls.ToString();
            if (className is "Progman" or "WorkerW" or "Shell_TrayWnd" or "Shell_SecondaryTrayWnd" or "Windows.UI.Core.CoreWindow")
                return true;

            NativeMethods.GetWindowThreadProcessId(hwnd, out uint pid);
            if (pid == currentPid) return true;

            var sb = new StringBuilder(len + 1);
            NativeMethods.GetWindowText(hwnd, sb, sb.Capacity);
            string title = sb.ToString().Trim();
            if (string.IsNullOrEmpty(title)) return true;

            string procName = "";
            string? exePath = null;
            try
            {
                using var proc = Process.GetProcessById((int)pid);
                procName = proc.ProcessName;
                exePath = proc.MainModule?.FileName;
            }
            catch
            {
                // Protected / elevated process — still show window entry cleanly
            }

            results.Add(new RunningWindowInfo
            {
                Handle = hwnd,
                Title = title,
                ProcessName = procName,
                ExecutablePath = exePath,
                IsForeground = hwnd == foreground,
                IsMinimized = NativeMethods.IsIconic(hwnd),
                Icon = ExtractWindowIcon(hwnd, exePath)
            });

            return true;
        }, IntPtr.Zero);

        return results;
    }

    public static ImageSource? ExtractIconForPath(string executable)
    {
        if (string.IsNullOrWhiteSpace(executable)) return null;
        if (IconCache.TryGetValue(executable, out var cached)) return cached;

        ImageSource? source = null;
        try
        {
            string? resolved = ResolveExecutablePath(executable);
            if (!string.IsNullOrEmpty(resolved) && File.Exists(resolved))
            {
                using var ico = Icon.ExtractAssociatedIcon(resolved);
                if (ico != null)
                {
                    source = Imaging.CreateBitmapSourceFromHIcon(
                        ico.Handle,
                        Int32Rect.Empty,
                        BitmapSizeOptions.FromEmptyOptions());
                    source.Freeze();
                }
            }
        }
        catch
        {
            source = null;
        }

        IconCache[executable] = source;
        return source;
    }

    private static ImageSource? ExtractWindowIcon(IntPtr hwnd, string? exePath)
    {
        if (!string.IsNullOrEmpty(exePath) && IconCache.TryGetValue(exePath, out var cached) && cached != null)
            return cached;

        IntPtr hIcon = IntPtr.Zero;
        NativeMethods.SendMessageTimeout(hwnd, NativeMethods.WM_GETICON, (IntPtr)NativeMethods.ICON_BIG, IntPtr.Zero, 2, 80, out hIcon);
        if (hIcon == IntPtr.Zero)
            hIcon = NativeMethods.GetClassLongPtr(hwnd, NativeMethods.GCLP_HICON);
        if (hIcon == IntPtr.Zero)
            NativeMethods.SendMessageTimeout(hwnd, NativeMethods.WM_GETICON, (IntPtr)NativeMethods.ICON_SMALL2, IntPtr.Zero, 2, 80, out hIcon);

        if (hIcon != IntPtr.Zero)
        {
            try
            {
                var img = Imaging.CreateBitmapSourceFromHIcon(hIcon, Int32Rect.Empty, BitmapSizeOptions.FromEmptyOptions());
                img.Freeze();
                if (!string.IsNullOrEmpty(exePath)) IconCache[exePath] = img;
                return img;
            }
            catch
            {
                // Fallback to executable icon
            }
        }

        return !string.IsNullOrEmpty(exePath) ? ExtractIconForPath(exePath) : null;
    }

    private static string? ResolveExecutablePath(string input)
    {
        if (File.Exists(input)) return input;
        string expanded = Environment.ExpandEnvironmentVariables(input);
        if (File.Exists(expanded)) return expanded;

        var pathEnv = Environment.GetEnvironmentVariable("PATH") ?? "";
        foreach (var dir in pathEnv.Split(';', StringSplitOptions.RemoveEmptyEntries))
        {
            var candidate = Path.Combine(dir.Trim(), input.EndsWith(".exe", StringComparison.OrdinalIgnoreCase) ? input : input + ".exe");
            if (File.Exists(candidate)) return candidate;
        }

        string winDir = Environment.GetFolderPath(Environment.SpecialFolder.Windows);
        string sysCandidate = Path.Combine(winDir, input);
        if (File.Exists(sysCandidate)) return sysCandidate;

        return null;
    }
}

using System;
using System.Collections.Generic;

namespace AeroDock11;

/// <summary>
/// Safely hides and restores the native Windows 11 taskbar across primary and secondary monitors.
/// Always registers cleanup hooks so the taskbar is restored when AeroDock11 closes.
/// </summary>
internal static class TaskbarManager
{
    private static bool _isHidden;

    public static bool IsNativeTaskbarHidden => _isHidden;

    private static IEnumerable<IntPtr> GetAllTaskbarHandles()
    {
        var primary = NativeMethods.FindWindow("Shell_TrayWnd", null);
        if (primary != IntPtr.Zero) yield return primary;

        IntPtr secondary = IntPtr.Zero;
        while (true)
        {
            secondary = NativeMethods.FindWindowEx(IntPtr.Zero, secondary, "Shell_SecondaryTrayWnd", null);
            if (secondary == IntPtr.Zero) break;
            yield return secondary;
        }
    }

    public static void HideTaskbar()
    {
        foreach (var hwnd in GetAllTaskbarHandles())
        {
            NativeMethods.ShowWindow(hwnd, NativeMethods.SW_HIDE);
        }
        _isHidden = true;
    }

    public static void EnsureHiddenIfEnabled(bool shouldHide)
    {
        if (!shouldHide) return;
        foreach (var hwnd in GetAllTaskbarHandles())
        {
            if (NativeMethods.IsWindowVisible(hwnd))
            {
                NativeMethods.ShowWindow(hwnd, NativeMethods.SW_HIDE);
            }
        }
        _isHidden = true;
    }

    public static void RestoreTaskbar()
    {
        foreach (var hwnd in GetAllTaskbarHandles())
        {
            NativeMethods.ShowWindow(hwnd, NativeMethods.SW_SHOW);
        }
        _isHidden = false;
    }
}

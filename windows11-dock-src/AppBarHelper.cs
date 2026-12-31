using System;
using System.Runtime.InteropServices;
using System.Windows;
using System.Windows.Interop;

namespace AeroDock11;

/// <summary>
/// Reserves real desktop work-area space via SHAppBarMessage so maximized windows stop cleanly
/// beside the dock instead of overlapping behind it.
/// </summary>
internal sealed class AppBarHelper : IDisposable
{
    private IntPtr _hwnd = IntPtr.Zero;
    private uint _callbackId;
    private bool _registered;

    public void RegisterOrUpdate(Window window, string position, int thicknessDip, bool reserveSpace)
    {
        var helper = new WindowInteropHelper(window);
        _hwnd = helper.Handle;
        if (_hwnd == IntPtr.Zero) return;

        if (!reserveSpace)
        {
            Unregister();
            return;
        }

        if (!_registered)
        {
            _callbackId = NativeMethods.RegisterWindowMessage("AeroDock11_AppBarCallback");
            var abd = new NativeMethods.APPBARDATA
            {
                cbSize = Marshal.SizeOf<NativeMethods.APPBARDATA>(),
                hWnd = _hwnd,
                uCallbackMessage = _callbackId
            };
            NativeMethods.SHAppBarMessage(NativeMethods.ABM_NEW, ref abd);
            _registered = true;
        }

        var source = PresentationSource.FromVisual(window);
        double dpiX = source?.CompositionTarget?.TransformToDevice.M11 ?? 1.0;
        double dpiY = source?.CompositionTarget?.TransformToDevice.M22 ?? 1.0;

        var screen = System.Windows.Forms.Screen.PrimaryScreen?.Bounds
            ?? new System.Drawing.Rectangle(0, 0, 1920, 1080);

        int pxThickness = (int)Math.Round(thicknessDip * (position is "left" or "right" ? dpiX : dpiY));

        var data = new NativeMethods.APPBARDATA
        {
            cbSize = Marshal.SizeOf<NativeMethods.APPBARDATA>(),
            hWnd = _hwnd,
            uEdge = position switch
            {
                "top" => NativeMethods.ABE_TOP,
                "left" => NativeMethods.ABE_LEFT,
                "right" => NativeMethods.ABE_RIGHT,
                _ => NativeMethods.ABE_BOTTOM
            },
            rc = new NativeMethods.RECT
            {
                Left = screen.Left,
                Top = screen.Top,
                Right = screen.Right,
                Bottom = screen.Bottom
            }
        };

        switch (position)
        {
            case "top":
                data.rc.Bottom = screen.Top + pxThickness;
                break;
            case "left":
                data.rc.Right = screen.Left + pxThickness;
                break;
            case "right":
                data.rc.Left = screen.Right - pxThickness;
                break;
            default:
                data.rc.Top = screen.Bottom - pxThickness;
                break;
        }

        NativeMethods.SHAppBarMessage(NativeMethods.ABM_QUERYPOS, ref data);
        NativeMethods.SHAppBarMessage(NativeMethods.ABM_SETPOS, ref data);
    }

    public void Unregister()
    {
        if (!_registered || _hwnd == IntPtr.Zero) return;
        var abd = new NativeMethods.APPBARDATA
        {
            cbSize = Marshal.SizeOf<NativeMethods.APPBARDATA>(),
            hWnd = _hwnd
        };
        NativeMethods.SHAppBarMessage(NativeMethods.ABM_REMOVE, ref abd);
        _registered = false;
    }

    public void Dispose() => Unregister();
}

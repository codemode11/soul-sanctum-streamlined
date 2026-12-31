# Emergency Recovery Script: Immediately restores the native Windows 11 taskbar on all monitors.
Add-Type @"
using System;
using System.Runtime.InteropServices;
public static class WinTaskbarRestore {
    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    public static extern IntPtr FindWindow(string cls, string name);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    public static extern IntPtr FindWindowEx(IntPtr parent, IntPtr after, string cls, string name);
    [DllImport("user32.dll")]
    public static extern bool ShowWindow(IntPtr hWnd, int cmd);
}
"@

$primary = [WinTaskbarRestore]::FindWindow("Shell_TrayWnd", $null)
if ($primary -ne [IntPtr]::Zero) {
    [WinTaskbarRestore]::ShowWindow($primary, 5) | Out-Null
}

$sec = [IntPtr]::Zero
while ($true) {
    $sec = [WinTaskbarRestore]::FindWindowEx([IntPtr]::Zero, $sec, "Shell_SecondaryTrayWnd", $null)
    if ($sec -eq [IntPtr]::Zero) { break }
    [WinTaskbarRestore]::ShowWindow($sec, 5) | Out-Null
}

Write-Host "Windows 11 taskbar restored cleanly." -ForegroundColor Green

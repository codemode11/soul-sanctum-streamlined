# Adds AeroDock 11 to your Windows 11 Startup folder so it launches automatically on sign-in.
$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ExePath = Join-Path $ScriptDir "bin\Release\net8.0-windows\win-x64\AeroDock11.exe"

if (-not (Test-Path $ExePath)) {
    Write-Host "Building AeroDock 11 first..." -ForegroundColor Cyan
    Push-Location $ScriptDir
    dotnet build -c Release --nologo
    Pop-Location
}

$StartupDir = [Environment]::GetFolderPath("Startup")
$ShortcutPath = Join-Path $StartupDir "AeroDock 11.lnk"

$WshShell = New-Object -ComObject WScript.Shell
$Shortcut = $WshShell.CreateShortcut($ShortcutPath)
$Shortcut.TargetPath = $ExePath
$Shortcut.WorkingDirectory = Split-Path -Parent $ExePath
$Shortcut.Description = "AeroDock 11 — Native Windows 11 Dock"
$Shortcut.Save()

Write-Host "Installed! AeroDock 11 will now start automatically when you sign in to Windows 11." -ForegroundColor Green
Write-Host "Shortcut created at: $ShortcutPath"

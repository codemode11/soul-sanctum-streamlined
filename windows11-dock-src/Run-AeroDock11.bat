@echo off
setlocal
title AeroDock 11 — Windows 11 Taskbar Replacement Dock

echo ========================================================
echo   AeroDock 11 — Native Windows 11 Dock
echo ========================================================
echo.

where dotnet >nul 2>nul
if %errorlevel% neq 0 (
    echo [.NET 8 SDK not detected]
    echo Installing .NET 8 SDK via Windows Package Manager ^(winget^)...
    winget install --id Microsoft.DotNet.SDK.8 --exact --accept-source-agreements --accept-package-agreements
    if %errorlevel% neq 0 (
        echo Please install .NET 8 SDK from https://dotnet.microsoft.com/download/dotnet/8.0
        pause
        exit /b 1
    )
    echo Please close and re-run Run-AeroDock11.bat after installation finishes.
    pause
    exit /b 0
)

echo Building AeroDock 11 ^(Release^)...
dotnet build -c Release --nologo
if %errorlevel% neq 0 (
    echo Build failed. Check the messages above.
    pause
    exit /b 1
)

echo Launching AeroDock 11...
start "" "bin\Release\net8.0-windows\win-x64\AeroDock11.exe"
exit /b 0

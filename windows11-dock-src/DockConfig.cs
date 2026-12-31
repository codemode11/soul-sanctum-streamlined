using System;
using System.Collections.Generic;
using System.IO;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace AeroDock11;

public sealed class PinnedAppEntry
{
    [JsonPropertyName("id")]
    public string Id { get; set; } = Guid.NewGuid().ToString("N");

    [JsonPropertyName("name")]
    public string Name { get; set; } = "";

    [JsonPropertyName("executable")]
    public string Executable { get; set; } = "";

    [JsonPropertyName("arguments")]
    public string Arguments { get; set; } = "";

    [JsonPropertyName("accent")]
    public string Accent { get; set; } = "#2563EB";
}

public sealed class DockConfig
{
    [JsonPropertyName("position")]
    public string Position { get; set; } = "bottom"; // bottom | top | left | right

    [JsonPropertyName("material")]
    public string Material { get; set; } = "acrylic-dark"; // acrylic-dark | acrylic-light | mica-slate | obsidian

    [JsonPropertyName("iconSize")]
    public int IconSize { get; set; } = 42;

    [JsonPropertyName("magnification")]
    public bool Magnification { get; set; } = true;

    [JsonPropertyName("magnificationScale")]
    public double MagnificationScale { get; set; } = 1.42;

    [JsonPropertyName("spacing")]
    public int Spacing { get; set; } = 7;

    [JsonPropertyName("cornerRadius")]
    public int CornerRadius { get; set; } = 20;

    [JsonPropertyName("autoHide")]
    public bool AutoHide { get; set; } = false;

    [JsonPropertyName("hideNativeTaskbar")]
    public bool HideNativeTaskbar { get; set; } = true;

    [JsonPropertyName("reserveWorkArea")]
    public bool ReserveWorkArea { get; set; } = true;

    [JsonPropertyName("showStartButton")]
    public bool ShowStartButton { get; set; } = true;

    [JsonPropertyName("showTrayChevron")]
    public bool ShowTrayChevron { get; set; } = true;

    [JsonPropertyName("showHardwareMeters")]
    public bool ShowHardwareMeters { get; set; } = true;

    [JsonPropertyName("showSystemTray")]
    public bool ShowSystemTray { get; set; } = true;

    [JsonPropertyName("showClock")]
    public bool ShowClock { get; set; } = true;

    [JsonPropertyName("pinnedApps")]
    public List<PinnedAppEntry> PinnedApps { get; set; } = new()
    {
        new() { Id = "verbum", Name = "Verbum", Executable = "%LocalAppData%\\Verbum\\Verbum.exe", Accent = "#7F1D1D" },
        new() { Id = "word", Name = "Word", Executable = "winword.exe", Accent = "#1D4ED8" },
        new() { Id = "vivaldi", Name = "Vivaldi", Executable = "%LocalAppData%\\Vivaldi\\Application\\vivaldi.exe", Accent = "#DC2626" },
        new() { Id = "fio", Name = "Fio", Executable = "https://app.fio.fm", Accent = "#B45309" },
        new() { Id = "pocketcasts", Name = "Pocket Casts", Executable = "https://play.pocketcasts.com", Accent = "#E11D48" },
        new() { Id = "soulsanctum", Name = "Soul Sanctum", Executable = "https://soul-sanctum.vercel.app", Accent = "#5B341D" },
        new() { Id = "dopamine3", Name = "Dopamine 3", Executable = "%LocalAppData%\\Programs\\Dopamine\\Dopamine.exe", Accent = "#7C3AED" },
        new() { Id = "pdfgear", Name = "PDFGear", Executable = "%ProgramFiles(x86)%\\PDFgear\\PDFgear.exe", Accent = "#BE123C" },
        new() { Id = "calculator", Name = "Calculator", Executable = "calc.exe", Accent = "#0F766E" },
        new() { Id = "clock", Name = "Clock", Executable = "ms-clock:", Accent = "#0284C7" },
        new() { Id = "musicplayer", Name = "Music Player", Executable = "mswindowsmusic:", Accent = "#C026D3" }
    };

    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        WriteIndented = true,
        PropertyNameCaseInsensitive = true
    };

    public static string UserConfigPath =>
        Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "AeroDock11", "dock-config.json");

    public static string LocalConfigPath =>
        Path.Combine(AppContext.BaseDirectory, "dock-config.json");

    public static DockConfig Load()
    {
        foreach (var path in new[] { LocalConfigPath, UserConfigPath })
        {
            try
            {
                if (File.Exists(path))
                {
                    var json = File.ReadAllText(path);
                    var parsed = JsonSerializer.Deserialize<DockConfig>(json, JsonOpts);
                    if (parsed != null) return parsed;
                }
            }
            catch
            {
                // Fall back to defaults if JSON is malformed
            }
        }

        var cfg = new DockConfig();
        cfg.Save();
        return cfg;
    }

    public void Save()
    {
        try
        {
            var dir = Path.GetDirectoryName(UserConfigPath);
            if (!string.IsNullOrEmpty(dir)) Directory.CreateDirectory(dir);
            File.WriteAllText(UserConfigPath, JsonSerializer.Serialize(this, JsonOpts));
        }
        catch
        {
            // Ignore write errors in read-only directories
        }
    }
}

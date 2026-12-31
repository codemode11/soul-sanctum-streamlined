using System;
using System.Runtime.InteropServices;

namespace AeroDock11;

public readonly record struct HardwareSnapshot(int CpuPercent, int RamPercent, int GpuPercent);

/// <summary>
/// Zero-dependency real-time Windows 11 hardware monitor using kernel32.dll (CPU & RAM)
/// and pdh.dll (Windows GPU Engine 3D utilization counter).
/// </summary>
internal sealed class SystemMetricsMonitor : IDisposable
{
    private ulong _prevIdle;
    private ulong _prevKernel;
    private ulong _prevUser;
    private bool _hasCpuSample;

    private IntPtr _pdhQuery = IntPtr.Zero;
    private IntPtr _gpuCounter = IntPtr.Zero;
    private bool _gpuReady;

    public SystemMetricsMonitor()
    {
        if (NativeMethods.GetSystemTimes(out var idle, out var kernel, out var user))
        {
            _prevIdle = idle.ToUInt64();
            _prevKernel = kernel.ToUInt64();
            _prevUser = user.ToUInt64();
            _hasCpuSample = true;
        }

        try
        {
            if (NativeMethods.PdhOpenQuery(null, IntPtr.Zero, out _pdhQuery) == 0 && _pdhQuery != IntPtr.Zero)
            {
                if (NativeMethods.PdhAddEnglishCounter(
                        _pdhQuery,
                        @"\GPU Engine(*engtype_3D)\Utilization Percentage",
                        IntPtr.Zero,
                        out _gpuCounter) == 0)
                {
                    NativeMethods.PdhCollectQueryData(_pdhQuery);
                    _gpuReady = true;
                }
            }
        }
        catch
        {
            _gpuReady = false;
        }
    }

    public HardwareSnapshot Sample()
    {
        int cpu = SampleCpu();
        int ram = SampleRam();
        int gpu = SampleGpu();
        return new HardwareSnapshot(cpu, ram, gpu);
    }

    private int SampleCpu()
    {
        if (!NativeMethods.GetSystemTimes(out var idleFt, out var kernelFt, out var userFt))
            return 0;

        ulong idle = idleFt.ToUInt64();
        ulong kernel = kernelFt.ToUInt64();
        ulong user = userFt.ToUInt64();

        if (!_hasCpuSample)
        {
            _prevIdle = idle;
            _prevKernel = kernel;
            _prevUser = user;
            _hasCpuSample = true;
            return 0;
        }

        ulong idleDelta = idle - _prevIdle;
        ulong totalDelta = (kernel - _prevKernel) + (user - _prevUser);

        _prevIdle = idle;
        _prevKernel = kernel;
        _prevUser = user;

        if (totalDelta == 0) return 0;
        double busy = (double)(totalDelta - idleDelta) / totalDelta * 100.0;
        return Math.Clamp((int)Math.Round(busy), 0, 100);
    }

    private static int SampleRam()
    {
        var mem = new NativeMethods.MEMORYSTATUSEX
        {
            dwLength = (uint)Marshal.SizeOf<NativeMethods.MEMORYSTATUSEX>()
        };
        if (!NativeMethods.GlobalMemoryStatusEx(ref mem))
            return 0;
        return Math.Clamp((int)mem.dwMemoryLoad, 0, 100);
    }

    private int SampleGpu()
    {
        if (!_gpuReady || _pdhQuery == IntPtr.Zero || _gpuCounter == IntPtr.Zero)
            return 0;

        try
        {
            if (NativeMethods.PdhCollectQueryData(_pdhQuery) == 0 &&
                NativeMethods.PdhGetFormattedCounterValue(_gpuCounter, NativeMethods.PDH_FMT_DOUBLE, out _, out var val) == 0)
            {
                return Math.Clamp((int)Math.Round(val.doubleValue), 0, 100);
            }
        }
        catch
        {
            // Ignore transient PDH errors on systems without GPU perf counters
        }
        return 0;
    }

    public void Dispose()
    {
        if (_pdhQuery != IntPtr.Zero)
        {
            NativeMethods.PdhCloseQuery(_pdhQuery);
            _pdhQuery = IntPtr.Zero;
        }
    }
}

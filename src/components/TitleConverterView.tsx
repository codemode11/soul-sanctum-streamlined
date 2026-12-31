import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Copy,
  Check,
  ClipboardPaste,
  Trash2,
  ArrowLeftRight,
  Download,
  RotateCcw,
} from 'lucide-react';

type ConversionMode = 'uppercase' | 'title' | 'sentence' | 'lowercase';

interface HistoryEntry {
  id: string;
  source: string;
  result: string;
  mode: ConversionMode;
  createdAt: number;
}

const HISTORY_STORAGE_KEY = 'sanctum_title_converter_history_v1';
const PREFS_STORAGE_KEY = 'sanctum_title_converter_prefs_v1';

const MINOR_WORDS = new Set([
  'a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'from', 'if', 'in',
  'into', 'nor', 'of', 'off', 'on', 'onto', 'or', 'out', 'over', 'per',
  'so', 'the', 'to', 'up', 'via', 'with', 'yet',
  // Common sacred / Romance particles in saint names & places
  'de', 'del', 'della', 'di', 'da', 'la', 'le', 'du', 'des', 'van', 'von',
]);

const ROMAN_NUMERAL_RE = /^(?=[ivxlcdm]+$)m{0,3}(cm|cd|d?c{0,3})(xc|xl|l?x{0,3})(ix|iv|v?i{0,3})$/i;

function normalizeLineWhitespace(line: string, trimSpaces: boolean): string {
  if (!trimSpaces) return line;
  return line.replace(/[ \t]+/g, ' ').trim();
}

function toSmartTitleCaseLine(line: string): string {
  const tokens = line.split(/(\s+)/);
  const wordIndices: number[] = [];
  tokens.forEach((tok, idx) => {
    if (tok.trim().length > 0) wordIndices.push(idx);
  });
  const firstWordIdx = wordIndices[0];
  const lastWordIdx = wordIndices[wordIndices.length - 1];

  return tokens
    .map((tok, idx) => {
      if (!tok.trim()) return tok;
      const isEdge = idx === firstWordIdx || idx === lastWordIdx;
      const prevNonSpaceIdx = wordIndices[wordIndices.indexOf(idx) - 1];
      const prevTok = prevNonSpaceIdx !== undefined ? tokens[prevNonSpaceIdx] : '';
      const afterBreakPunct = /[:—–\-?!.]$/.test(prevTok);

      return tok
        .split(/([-—–/])/)
        .map((part, pIdx) => {
          if (/^[-—–/]$/.test(part) || !part) return part;
          const match = part.match(/^([^A-Za-zÀ-ÖØ-öø-ÿ]*)([A-Za-zÀ-ÖØ-öø-ÿ’']+)([^A-Za-zÀ-ÖØ-öø-ÿ]*)$/);
          if (!match) return part;
          const [, lead, core, trail] = match;
          const lower = core.toLowerCase();

          // Preserve Roman numerals (e.g. II, III, XVI) except standalone "I" which is uppercase anyway
          if (lower.length >= 2 && ROMAN_NUMERAL_RE.test(lower)) {
            return `${lead}${core.toUpperCase()}${trail}`;
          }

          const shouldLower =
            !isEdge &&
            !afterBreakPunct &&
            pIdx === 0 &&
            MINOR_WORDS.has(lower);

          if (shouldLower) {
            return `${lead}${lower}${trail}`;
          }
          return `${lead}${lower.charAt(0).toUpperCase()}${lower.slice(1)}${trail}`;
        })
        .join('');
    })
    .join('');
}

function toSentenceCaseLine(line: string): string {
  const lower = line.toLowerCase();
  return lower.replace(/(^|[.!?]\s+)([a-zà-öø-ÿ])/g, (_m, prefix: string, ch: string) => {
    return `${prefix}${ch.toUpperCase()}`;
  });
}

function convertText(input: string, mode: ConversionMode, trimSpaces: boolean): string {
  if (!input) return '';
  return input
    .split('\n')
    .map((rawLine) => {
      const line = normalizeLineWhitespace(rawLine, trimSpaces);
      if (!line) return '';
      switch (mode) {
        case 'uppercase':
          return line.toUpperCase();
        case 'lowercase':
          return line.toLowerCase();
        case 'title':
          return toSmartTitleCaseLine(line);
        case 'sentence':
          return toSentenceCaseLine(line);
      }
    })
    .join('\n');
}

const MODE_OPTIONS: { id: ConversionMode; label: string; sample: string }[] = [
  { id: 'uppercase', label: 'UPPERCASE', sample: 'ALL CAPS' },
  { id: 'title', label: 'Title Case', sample: 'Smart Caps' },
  { id: 'sentence', label: 'Sentence case', sample: 'First letter' },
  { id: 'lowercase', label: 'lowercase', sample: 'all lower' },
];

const MODE_LABELS: Record<ConversionMode, string> = {
  uppercase: 'UPPERCASE',
  title: 'Title Case',
  sentence: 'Sentence case',
  lowercase: 'lowercase',
};

async function copyStringToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to execCommand below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export const TitleConverterView: React.FC = () => {
  const [input, setInput] = useState<string>('');
  const [mode, setMode] = useState<ConversionMode>('uppercase');
  const [trimSpaces, setTrimSpaces] = useState<boolean>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PREFS_STORAGE_KEY) || '{}');
      return typeof saved.trimSpaces === 'boolean' ? saved.trimSpaces : true;
    } catch {
      return true;
    }
  });
  const [autoCopyOnPaste, setAutoCopyOnPaste] = useState<boolean>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PREFS_STORAGE_KEY) || '{}');
      return typeof saved.autoCopyOnPaste === 'boolean' ? saved.autoCopyOnPaste : false;
    } catch {
      return false;
    }
  });
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(0, 12) : [];
    } catch {
      return [];
    }
  });
  const [copiedTarget, setCopiedTarget] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string>('');
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.title = 'Title Converter – Instant Uppercase & Case Tool | Soul Sanctum';
    inputRef.current?.focus();
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        PREFS_STORAGE_KEY,
        JSON.stringify({ trimSpaces, autoCopyOnPaste }),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [trimSpaces, autoCopyOnPaste]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const output = useMemo(
    () => convertText(input, mode, trimSpaces),
    [input, mode, trimSpaces],
  );

  const nonEmptyLines = useMemo(
    () =>
      output
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0),
    [output],
  );

  const stats = useMemo(() => {
    const trimmed = input.trim();
    const chars = output.length;
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const titles = nonEmptyLines.length;
    return { chars, words, titles };
  }, [input, output, nonEmptyLines]);

  const flashCopied = useCallback((target: string, message?: string) => {
    setCopiedTarget(target);
    if (message) setStatusNote(message);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedTarget(null);
      setStatusNote('');
    }, 1800);
  }, []);

  const recordHistory = useCallback((sourceText: string, resultText: string, activeMode: ConversionMode) => {
    const cleanSource = sourceText.trim();
    const cleanResult = resultText.trim();
    if (!cleanSource || !cleanResult) return;
    setHistory((prev) => {
      const deduped = prev.filter(
        (item) => !(item.result === cleanResult && item.mode === activeMode),
      );
      return [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          source: cleanSource,
          result: cleanResult,
          mode: activeMode,
          createdAt: Date.now(),
        },
        ...deduped,
      ].slice(0, 12);
    });
  }, []);

  const handleCopyOutput = useCallback(async () => {
    if (!output) return;
    const ok = await copyStringToClipboard(output);
    if (ok) {
      recordHistory(input, output, mode);
      flashCopied('main', 'Copied converted text to clipboard');
    } else {
      setStatusNote('Unable to access clipboard — select text and press Ctrl+C');
    }
  }, [output, input, mode, recordHistory, flashCopied]);

  const handlePasteFromClipboard = useCallback(async () => {
    try {
      if (!navigator.clipboard?.readText) {
        inputRef.current?.focus();
        setStatusNote('Press Ctrl+V (or ⌘V) to paste directly into the box');
        return;
      }
      const pasted = await navigator.clipboard.readText();
      if (!pasted) {
        setStatusNote('Clipboard is empty');
        return;
      }
      setInput(pasted);
      if (autoCopyOnPaste) {
        const converted = convertText(pasted, mode, trimSpaces);
        const ok = await copyStringToClipboard(converted);
        if (ok) {
          recordHistory(pasted, converted, mode);
          flashCopied('main', 'Pasted and auto-copied converted text');
        }
      } else {
        inputRef.current?.focus();
      }
    } catch {
      inputRef.current?.focus();
      setStatusNote('Press Ctrl+V (or ⌘V) inside the input box to paste');
    }
  }, [autoCopyOnPaste, mode, trimSpaces, recordHistory, flashCopied]);

  const handleTextareaPaste = useCallback(
    (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
      if (!autoCopyOnPaste) return;
      const pasted = e.clipboardData.getData('text');
      if (!pasted) return;
      const el = e.currentTarget;
      const start = el.selectionStart ?? input.length;
      const end = el.selectionEnd ?? input.length;
      const nextVal = input.slice(0, start) + pasted + input.slice(end);
      const converted = convertText(nextVal, mode, trimSpaces);
      window.setTimeout(async () => {
        const ok = await copyStringToClipboard(converted);
        if (ok) {
          recordHistory(nextVal, converted, mode);
          flashCopied('main', 'Auto-copied converted text on paste');
        }
      }, 20);
    },
    [autoCopyOnPaste, input, mode, trimSpaces, recordHistory, flashCopied],
  );

  const handleCopySingleLine = useCallback(
    async (line: string, idx: number) => {
      const ok = await copyStringToClipboard(line);
      if (ok) {
        flashCopied(`line-${idx}`, `Copied line ${idx + 1}`);
      }
    },
    [flashCopied],
  );

  const handleCopyHistoryItem = useCallback(
    async (entry: HistoryEntry) => {
      const ok = await copyStringToClipboard(entry.result);
      if (ok) {
        flashCopied(`hist-${entry.id}`, 'Copied from recent history');
      }
    },
    [flashCopied],
  );

  const handleSwapOutputToInput = useCallback(() => {
    if (!output) return;
    setInput(output);
    inputRef.current?.focus();
  }, [output]);

  const handleDownloadTxt = useCallback(() => {
    if (!output) return;
    const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `converted-titles-${mode}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [output, mode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        handleCopyOutput();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleCopyOutput]);

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#181715] font-sans flex flex-col selection:bg-amber-200 selection:text-amber-950">
      {/* Top Bar Contract: 3 zones, gap-8, single-line controls */}
      <header className="sticky top-0 z-30 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E5E2DB]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="/title-converter"
            className="font-serif text-2xl font-semibold tracking-tight text-[#181715] whitespace-nowrap shrink-0"
          >
            Title Converter
          </a>

          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-[#5C5850]">
            <a
              href="/"
              className="hover:text-[#181715] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Soul Sanctum
            </a>
            <a
              href="/eucharistic-miracles-reels"
              className="hover:text-[#181715] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Reels Gallery
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleCopyOutput}
              disabled={!output}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-semibold rounded-lg bg-[#9A4A12] text-white hover:bg-[#7F3B0C] disabled:bg-[#D8D4CC] disabled:text-[#847F75] disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A4A12]"
            >
              {copiedTarget === 'main' ? (
                <>
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Copy Result</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-8 sm:py-10 flex flex-col gap-8">
        {/* Editorial Heading & Toolbar */}
        <section className="flex flex-col gap-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#181715] [text-wrap:balance]">
                Convert titles to uppercase in an instant
              </h1>
              <p className="text-[15px] text-[#5C5850] leading-relaxed">
                Paste a single headline or a batch of titles (one per line). Output updates live and copies with one click or Ctrl+Enter.
              </p>
            </div>
            <div className="text-xs text-[#6B665D] tabular-nums whitespace-nowrap shrink-0">
              <span>{stats.titles} {stats.titles === 1 ? 'title' : 'titles'}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{stats.words} {stats.words === 1 ? 'word' : 'words'}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{stats.chars} {stats.chars === 1 ? 'char' : 'chars'}</span>
            </div>
          </div>

          {/* Mode Selector + Speed Options Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-4 border-t border-[#E5E2DB]">
            <div
              role="tablist"
              aria-label="Conversion format"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ECEAE4] rounded-lg w-fit"
            >
              {MODE_OPTIONS.map((opt) => {
                const isActive = mode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setMode(opt.id)}
                    className={`px-3.5 py-2 min-h-[40px] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#9A4A12] ${
                      isActive
                        ? 'bg-white text-[#181715] shadow-xs'
                        : 'text-[#5C5850] hover:text-[#181715]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm text-[#4A463F]">
              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none min-h-[40px]">
                <input
                  type="checkbox"
                  checked={autoCopyOnPaste}
                  onChange={(e) => setAutoCopyOnPaste(e.target.checked)}
                  className="w-4 h-4 accent-[#9A4A12] rounded border-[#C8C3B9] cursor-pointer"
                />
                <span className="whitespace-nowrap">Auto-copy on paste</span>
              </label>

              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none min-h-[40px]">
                <input
                  type="checkbox"
                  checked={trimSpaces}
                  onChange={(e) => setTrimSpaces(e.target.checked)}
                  className="w-4 h-4 accent-[#9A4A12] rounded border-[#C8C3B9] cursor-pointer"
                />
                <span className="whitespace-nowrap">Trim extra spaces</span>
              </label>
            </div>
          </div>
        </section>

        {/* Main 2-Column Split Workspace */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Input Pane */}
          <div className="bg-white border border-[#E5E2DB] rounded-xl flex flex-col overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#EFECE6] flex items-center justify-between gap-3">
              <label
                htmlFor="title-source-input"
                className="text-sm font-semibold text-[#181715] whitespace-nowrap"
              >
                Original titles
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePasteFromClipboard}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium text-[#4A463F] hover:text-[#181715] hover:bg-[#F3F1EC] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <ClipboardPaste className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Paste</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInput('');
                    inputRef.current?.focus();
                  }}
                  disabled={!input}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium text-[#5C5850] hover:text-[#991B1B] hover:bg-[#FBF3F2] disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            <textarea
              id="title-source-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onPaste={handleTextareaPaste}
              placeholder={'Paste or type titles here — one per line for batch conversion.\n\nExample:\nst. gianna beretta molla\nthe eucharistic miracles of the world'}
              spellCheck={false}
              className="flex-1 w-full min-h-[260px] sm:min-h-[300px] p-5 text-[16px] leading-relaxed text-[#181715] placeholder:text-[#9E9990] bg-white resize-y focus:outline-none"
            />
          </div>

          {/* Output Pane */}
          <div className="bg-white border border-[#E5E2DB] rounded-xl flex flex-col overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#EFECE6] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm font-semibold text-[#181715] whitespace-nowrap">
                  Converted output
                </span>
                <span aria-hidden="true" className="text-[#C8C3B9]">·</span>
                <span className="text-xs text-[#6B665D] truncate">
                  {MODE_LABELS[mode]}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleSwapOutputToInput}
                  disabled={!output}
                  title="Move converted output back to input"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium text-[#4A463F] hover:text-[#181715] hover:bg-[#F3F1EC] disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Use as input</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  disabled={!output}
                  title="Download converted titles as .txt"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium text-[#4A463F] hover:text-[#181715] hover:bg-[#F3F1EC] disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Export</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyOutput}
                  disabled={!output}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-semibold text-[#9A4A12] hover:bg-[#FDF4EA] disabled:text-[#A8A29A] disabled:hover:bg-transparent disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedTarget === 'main' ? (
                    <>
                      <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-[260px] sm:min-h-[300px] p-5 bg-[#FCFBF9] flex flex-col justify-between">
              {output ? (
                <pre
                  onClick={(e) => {
                    const sel = window.getSelection();
                    if (!sel) return;
                    const range = document.createRange();
                    range.selectNodeContents(e.currentTarget);
                    sel.removeAllRanges();
                    sel.addRange(range);
                  }}
                  title="Click to select all"
                  className={`font-sans whitespace-pre-wrap break-words text-[17px] leading-relaxed text-[#181715] cursor-text select-all ${
                    mode === 'uppercase' ? 'tracking-[0.02em] font-medium' : 'font-normal'
                  }`}
                >
                  {output}
                </pre>
              ) : (
                <p className="text-[15px] text-[#9E9990] leading-relaxed">
                  Your converted title will appear here immediately as you type or paste.
                </p>
              )}

              <div
                aria-live="polite"
                className="pt-4 mt-4 border-t border-[#EFECE6] flex items-center justify-between gap-4 text-xs text-[#6B665D]"
              >
                <span>
                  {statusNote || 'Shortcut: press Ctrl+Enter (or ⌘+Enter) anytime to copy'}
                </span>
                <span className="tabular-nums whitespace-nowrap shrink-0">
                  {output.length} chars
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Per-Line Quick Copy List (appears automatically when converting 2+ titles) */}
        {nonEmptyLines.length > 1 && (
          <section className="pt-6 border-t border-[#E5E2DB] space-y-3">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-xl font-semibold text-[#181715]">
                Individual titles
              </h2>
              <span className="text-xs text-[#6B665D] tabular-nums">
                {nonEmptyLines.length} lines ready to copy individually
              </span>
            </div>

            <div className="divide-y divide-[#E9E6DF] border-y border-[#E5E2DB] bg-white">
              {nonEmptyLines.map((line, idx) => (
                <div
                  key={`${idx}-${line.slice(0, 24)}`}
                  className="px-4 sm:px-5 py-3 flex items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors"
                >
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span className="text-xs text-[#8C877E] tabular-nums w-6 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[15px] text-[#181715] break-words leading-snug">
                      {line}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopySingleLine(line, idx)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium text-[#4A463F] hover:text-[#9A4A12] hover:bg-[#FDF4EA] rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedTarget === `line-${idx}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#9A4A12]" aria-hidden="true" />
                        <span className="text-[#9A4A12]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Recent History (saved locally when copied) */}
        {history.length > 0 && (
          <section className="pt-6 border-t border-[#E5E2DB] space-y-3">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-xl font-semibold text-[#181715]">
                Recently copied
              </h2>
              <button
                type="button"
                onClick={() => setHistory([])}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B665D] hover:text-[#991B1B] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear history</span>
              </button>
            </div>

            <div className="divide-y divide-[#E9E6DF] border-y border-[#E5E2DB] bg-white">
              {history.map((entry) => {
                const firstLine = entry.result.split('\n')[0];
                const extraLines = entry.result.split('\n').length - 1;
                return (
                  <div
                    key={entry.id}
                    className="px-4 sm:px-5 py-3 flex items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setInput(entry.source);
                        setMode(entry.mode);
                        inputRef.current?.focus();
                      }}
                      className="text-left min-w-0 flex-1 space-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A4A12] rounded"
                    >
                      <div className="text-[14px] font-medium text-[#181715] truncate">
                        {firstLine}
                        {extraLines > 0 && (
                          <span className="text-[#6B665D] font-normal">
                            {' '}
                            (+{extraLines} more)
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[#7A756B] tabular-nums">
                        <span>{MODE_LABELS[entry.mode]}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{entry.result.length} chars</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyHistoryItem(entry)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium text-[#4A463F] hover:text-[#9A4A12] hover:bg-[#FDF4EA] rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      {copiedTarget === `hist-${entry.id}` ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#9A4A12]" aria-hidden="true" />
                          <span className="text-[#9A4A12]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-[#E5E2DB] py-5 mt-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B665D]">
          <span>Soul Sanctum Editorial Tools</span>
          <span>All conversions run locally in your browser</span>
        </div>
      </footer>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  FileText,
  Search,
} from 'lucide-react';
import {
  CATHOLIC_BIBLE_GUIDE_BOOKS,
  CANON_HISTORY_SECTIONS,
  FOUR_SENSES_OF_SCRIPTURE,
  SALVATION_HISTORY_ERAS,
  GUIDE_PAGE_LAYOUT,
  getBookStartPage,
  getBookEndPage,
  getSalvationEra,
  type BibleGuideBook,
} from '../data/bibleGuide';

type BookFilter = 'all' | 'ot' | 'deutero' | 'nt';

const PDF_DOWNLOAD_URL =
  '/downloads/Soul-Sanctum-Catholic-Bible-Guide.pdf?download=1';
const PDF_VIEW_URL = '/downloads/Soul-Sanctum-Catholic-Bible-Guide.pdf';

export function CatholicBibleGuideView() {
  const [activeCanonIdx, setActiveCanonIdx] = useState(0);
  const [filter, setFilter] = useState<BookFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState<number | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<number>(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATHOLIC_BIBLE_GUIDE_BOOKS.filter((book) => {
      if (filter === 'ot' && book.testament !== 'Old Testament') return false;
      if (filter === 'nt' && book.testament !== 'New Testament') return false;
      if (filter === 'deutero' && !book.isDeuterocanonical) return false;
      if (selectedPeriod !== null && book.timelinePeriod !== selectedPeriod) {
        return false;
      }
      if (!q) return true;
      return (
        book.name.toLowerCase().includes(q) ||
        book.latinName.toLowerCase().includes(q) ||
        book.section.toLowerCase().includes(q) ||
        book.mainMessage.toLowerCase().includes(q) ||
        book.catholicBeliefsAndDogmas.toLowerCase().includes(q)
      );
    });
  }, [filter, searchQuery, selectedPeriod]);

  const activeBook: BibleGuideBook = useMemo(() => {
    return (
      CATHOLIC_BIBLE_GUIDE_BOOKS.find((b) => b.order === selectedOrder) ||
      CATHOLIC_BIBLE_GUIDE_BOOKS[0]
    );
  }, [selectedOrder]);

  const activeCanon = CANON_HISTORY_SECTIONS[activeCanonIdx];

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const selectBookAndScroll = (order: number) => {
    setSelectedOrder(order);
    const el = document.getElementById('book-study-reader');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTimelinePeriodSelect = (period: number) => {
    const nextPeriod = selectedPeriod === period ? null : period;
    setSelectedPeriod(nextPeriod);
    if (nextPeriod !== null) {
      setFilter('all');
      const firstMatch = CATHOLIC_BIBLE_GUIDE_BOOKS.find(
        (b) => b.timelinePeriod === nextPeriod
      );
      if (firstMatch) setSelectedOrder(firstMatch.order);
    }
  };

  const p1 = getBookStartPage(activeBook.order);
  const p2 = getBookEndPage(activeBook.order);
  const activeEra = getSalvationEra(activeBook.timelinePeriod);
  const progressPct = Math.round(
    (activeBook.order / CATHOLIC_BIBLE_GUIDE_BOOKS.length) * 100
  );

  return (
    <div className="min-h-screen bg-white text-[#1C1917] selection:bg-[#7B1E24]/15 selection:text-[#7B1E24]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E5E0D5]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] hover:text-[#7B1E24] transition-colors whitespace-nowrap shrink-0"
          >
            Soul Sanctum
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#575047]">
            <a
              href="#canon-history"
              className="hover:text-[#7B1E24] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Canon History
            </a>
            <a
              href="#salvation-timeline"
              className="hover:text-[#7B1E24] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Timeline
            </a>
            <a
              href="#book-directory"
              className="hover:text-[#7B1E24] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              73 Books
            </a>
            <a
              href="/"
              className="hover:text-[#7B1E24] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sanctuary Home
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={PDF_DOWNLOAD_URL}
              download="Soul-Sanctum-Catholic-Bible-Guide.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-[#FBF9F5] bg-[#7B1E24] hover:bg-[#5E161B] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B1E24]"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              Download PDF
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-16 space-y-20">
        {/* Hero Monograph Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch border-b border-[#E5DEC9] pb-14">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs tracking-[0.18em] uppercase text-[#7B1E24] font-medium">
                Complete Illustrated Monograph · 73 Canonical Books · 156 Pages
              </p>
              <h1
                className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-[#1C1917]"
                style={{ textWrap: 'balance' }}
              >
                The Catholic Bible Guide: From Genesis to Revelation
              </h1>
              <p className="font-serif text-lg leading-relaxed text-[#4A433B] max-w-2xl">
                An archival two-page study of every book in the Catholic Bible—including
                the complete history of the Sacred Canon, all seven Deuterocanonical
                books, museum art and historic architecture, Catholic exegesis of
                difficult passages, doctrinal foundations, and a continuous page-to-page
                salvation timeline.
              </p>
            </div>

            <div className="space-y-5 pt-2">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={PDF_DOWNLOAD_URL}
                  download="Soul-Sanctum-Catholic-Bible-Guide.pdf"
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#FBF9F5] bg-[#7B1E24] hover:bg-[#5E161B] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B1E24]"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  Download Illustrated PDF (156 Pages)
                </a>
                <a
                  href={PDF_VIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1C1917] bg-[#F7F6F3] hover:bg-[#EFECE6] border border-[#DDD7CB] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B1E24]"
                >
                  <FileText className="w-4 h-4 shrink-0 text-[#7B1E24]" />
                  Preview PDF
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#665D52] tabular-nums">
                <span>46 Old Testament Books (7 Deuterocanonical)</span>
                <span aria-hidden="true">·</span>
                <span>27 New Testament Books</span>
                <span aria-hidden="true">·</span>
                <span>78 Real Museum Artworks &amp; Landmarks</span>
                <span aria-hidden="true">·</span>
                <span>PDF Print Edition (9.8 MB)</span>
              </div>
            </div>
          </div>

          <figure className="lg:col-span-5 flex flex-col justify-between bg-[#F7F6F3] border border-[#E2DDD2] p-4">
            <div className="relative flex-1 min-h-[260px] bg-[#EFECE6] overflow-hidden flex items-center justify-center">
              {!failedImages['cover'] ? (
                <img
                  src="/images/bible-guide/cover-sanctuary.jpg"
                  alt="Disputation of the Holy Sacrament (La Disputa) by Raphael in the Vatican Museums"
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed('cover')}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="p-8 text-center font-serif text-[#575047]">
                  <BookOpen className="w-10 h-10 mx-auto mb-3 text-[#7B1E24]" />
                  <p className="text-sm font-medium">
                    The Catholic Bible Guide — Frontispiece
                  </p>
                </div>
              )}
            </div>
            <figcaption className="mt-3 text-xs font-serif italic text-[#665D52] leading-relaxed">
              Fig. 1 — Disputation of the Holy Sacrament (La Disputa, 1509–1510),
              Fresco by Raphael, Stanza della Segnatura, Vatican Museums. Featured on
              Page 1 of the downloadable PDF edition.
            </figcaption>
          </figure>
        </section>

        {/* Section 1: History of the Catholic Canon of Scriptures */}
        <section id="canon-history" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E0D5] pb-5">
            <div className="space-y-1.5">
              <p className="text-xs tracking-[0.16em] uppercase text-[#9E7B3A] font-medium">
                Pages 4–7 of the PDF Edition
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
                History of the Catholic Canon of Scriptures
              </h2>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#F4F2ED] rounded-lg overflow-x-auto">
              {CANON_HISTORY_SECTIONS.map((sec, idx) => (
                <button
                  key={sec.number}
                  type="button"
                  onClick={() => setActiveCanonIdx(idx)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCanonIdx === idx
                      ? 'bg-white text-[#7B1E24] shadow-xs'
                      : 'text-[#575047] hover:text-[#1C1917]'
                  }`}
                >
                  Part {sec.number} · {sec.period}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-1">
                <p className="text-xs tracking-[0.14em] uppercase text-[#7B1E24] font-medium">
                  Part {activeCanon.number} of IV · {activeCanon.period}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                  {activeCanon.title}
                </h3>
                <p className="font-serif italic text-base text-[#665D52]">
                  {activeCanon.subtitle}
                </p>
              </div>

              <div className="space-y-4 font-serif text-[15.5px] leading-[1.8] text-[#332E28] max-w-prose">
                {activeCanon.body.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className={
                      pIdx === 0
                        ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#7B1E24] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85] first-letter:mt-1'
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="bg-[#F6ECEA] border border-[#DEC4C0] p-5 space-y-1.5">
                <p className="text-[11px] tracking-[0.15em] uppercase font-semibold text-[#7B1E24]">
                  Historical Archive Note
                </p>
                <p className="font-serif italic text-sm leading-relaxed text-[#2C2621]">
                  {activeCanon.keyFact}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <figure className="bg-[#F7F6F3] border border-[#E2DDD2] p-4">
                <div className="aspect-[4/3] bg-[#EFECE6] overflow-hidden flex items-center justify-center">
                  {!failedImages[activeCanon.imageSlug] ? (
                    <img
                      src={`/images/bible-guide/${activeCanon.imageSlug}.jpg`}
                      alt={activeCanon.imageTitle}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(activeCanon.imageSlug)}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <p className="text-xs font-serif text-[#665D52] p-6 text-center">
                      {activeCanon.imageTitle}
                    </p>
                  )}
                </div>
                <figcaption className="mt-3 text-xs font-serif italic text-[#665D52]">
                  {activeCanon.imageMedium}: {activeCanon.imageTitle} —{' '}
                  {activeCanon.imageAttribution}
                </figcaption>
              </figure>

              <div className="border-t border-[#E5DEC9] pt-5 space-y-3">
                <p className="text-xs tracking-[0.14em] uppercase font-semibold text-[#9E7B3A]">
                  The Four Senses of Scripture (CCC 115–119)
                </p>
                <dl className="divide-y divide-[#E8E1D3]">
                  {FOUR_SENSES_OF_SCRIPTURE.map((sense) => (
                    <div key={sense.name} className="py-2.5">
                      <dt className="font-serif text-sm font-semibold text-[#1C1917]">
                        {sense.name}{' '}
                        <span className="font-normal italic text-[#665D52]">
                          ({sense.latin})
                        </span>
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-[#4A433B]">
                        {sense.summary}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Master Salvation History Timeline (Genesis to Revelation) */}
        <section id="salvation-timeline" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E0D5] pb-5">
            <div className="space-y-1.5">
              <p className="text-xs tracking-[0.16em] uppercase text-[#9E7B3A] font-medium">
                Color-Coded Across Pages 8–9 &amp; Every Book Spread (Pages 10–155)
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
                Salvation History Timeline: Genesis to Revelation
              </h2>
            </div>
            {selectedPeriod !== null && (
              <button
                type="button"
                onClick={() => setSelectedPeriod(null)}
                className="text-xs font-medium text-[#7B1E24] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
              >
                Show all 12 periods
              </button>
            )}
          </div>

          {/* 12-Period Color-Coded Master Spectrum Bar */}
          <div
            className="grid grid-cols-6 sm:grid-cols-12 gap-1"
            role="group"
            aria-label="Salvation History 12-period color key"
          >
            {SALVATION_HISTORY_ERAS.map((era) => {
              const isSelected = selectedPeriod === era.period;
              const isDimmed = selectedPeriod !== null && !isSelected;
              return (
                <button
                  key={era.period}
                  type="button"
                  onClick={() => handleTimelinePeriodSelect(era.period)}
                  title={`Period ${era.period}: ${era.name} (${era.dateRange})`}
                  style={{
                    backgroundColor: era.color,
                    color: era.onColor,
                    borderColor: era.borderColor,
                    opacity: isDimmed ? 0.3 : 1,
                  }}
                  className={`py-1.5 px-1 border text-[11px] font-sans font-bold text-center transition-opacity cursor-pointer tabular-nums ${
                    isSelected ? 'ring-2 ring-offset-2 ring-[#1C1917]' : 'hover:opacity-90'
                  }`}
                >
                  {String(era.period).padStart(2, '0')}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SALVATION_HISTORY_ERAS.map((era) => {
              const isSelected = selectedPeriod === era.period;
              return (
                <button
                  key={era.period}
                  type="button"
                  onClick={() => handleTimelinePeriodSelect(era.period)}
                  style={{
                    backgroundColor: isSelected ? era.tint : '#FFFFFF',
                    borderColor: isSelected ? era.borderColor : '#E2DDD2',
                    borderTopColor: era.borderColor,
                    borderTopWidth: '3px',
                  }}
                  className="text-left p-4 border transition-colors cursor-pointer hover:bg-[#FAF9F6]"
                >
                  <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                    <span
                      className="inline-flex items-center gap-1.5 font-sans font-semibold"
                      style={{ color: era.textColor }}
                    >
                      <span
                        className="w-2.5 h-2.5 shrink-0 border"
                        style={{
                          backgroundColor: era.color,
                          borderColor: era.borderColor,
                        }}
                        aria-hidden="true"
                      />
                      Period {String(era.period).padStart(2, '0')}
                    </span>
                    <span className="text-[#665D52]">{era.dateRange}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-base font-semibold text-[#1C1917]">
                    {era.name}
                  </h3>
                  <p
                    className="mt-1 text-xs font-medium"
                    style={{ color: era.textColor }}
                  >
                    {era.booksRange}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A433B]">
                    {era.keyMilestone}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 3: Complete 73-Book Directory & Two-Page Study Reader */}
        <section id="book-directory" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E5DEC9] pb-5">
            <div className="space-y-1.5">
              <p className="text-xs tracking-[0.16em] uppercase text-[#9E7B3A] font-medium">
                Pages 10–155 · Exactly Two Pages per Book in the PDF
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
                All 73 Books of the Catholic Bible
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex items-center gap-1 p-1 bg-[#F4F2ED] rounded-lg">
                {(
                  [
                    ['all', 'All 73'],
                    ['ot', 'Old Testament (46)'],
                    ['deutero', 'Deuterocanonical (7)'],
                    ['nt', 'New Testament (27)'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setFilter(key);
                      setSelectedPeriod(null);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filter === key
                        ? 'bg-white text-[#7B1E24] shadow-xs'
                        : 'text-[#575047] hover:text-[#1C1917]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#7A7064] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search book, dogma, theme..."
                  aria-label="Search the 73 Catholic Bible books"
                  className="w-full sm:w-56 pl-8 pr-3 py-1.5 text-xs bg-white border border-[#DDD7CB] rounded-md text-[#1C1917] placeholder:text-[#8B8175] focus:outline-none focus:border-[#7B1E24]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Catalog Rail: 73-Book Canonical Index */}
            <aside className="lg:col-span-4 border border-[#E2DDD2] bg-white">
              <div className="px-4 py-3 border-b border-[#E2DDD2] bg-[#FAF9F6] flex items-center justify-between text-xs text-[#665D52] tabular-nums">
                <span className="font-semibold text-[#1C1917]">
                  Canonical Index
                </span>
                <span>
                  {filteredBooks.length} of {CATHOLIC_BIBLE_GUIDE_BOOKS.length}{' '}
                  books
                </span>
              </div>

              <div className="max-h-[780px] overflow-y-auto divide-y divide-[#EEEBE4]">
                {filteredBooks.length === 0 ? (
                  <div className="p-6 text-center text-xs text-[#665D52]">
                    No books matched your filter. Try clearing the search query.
                  </div>
                ) : (
                  filteredBooks.map((book) => {
                    const isActive = book.order === activeBook.order;
                    const startPg = getBookStartPage(book.order);
                    const bookEra = getSalvationEra(book.timelinePeriod);
                    return (
                      <button
                        key={book.slug}
                        type="button"
                        onClick={() => selectBookAndScroll(book.order)}
                        className={`w-full text-left px-4 py-3 transition-colors cursor-pointer flex items-baseline justify-between gap-3 ${
                          isActive
                            ? 'bg-[#3B2418] text-white'
                            : 'hover:bg-[#F7F6F3] text-[#1C1917]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 shrink-0 border"
                              style={{
                                backgroundColor: isActive
                                  ? '#E8CA8C'
                                  : bookEra.color,
                                borderColor: isActive
                                  ? '#E8CA8C'
                                  : bookEra.borderColor,
                              }}
                              aria-hidden="true"
                            />
                            <span
                              className={`text-[11px] font-mono tabular-nums ${
                                isActive ? 'text-[#E8CA8C]' : 'text-[#8B8175]'
                              }`}
                            >
                              {String(book.order).padStart(2, '0')}
                            </span>
                            <span className="font-serif text-sm font-semibold truncate">
                              {book.name}
                            </span>
                            {book.isDeuterocanonical && (
                              <span
                                className={`text-[10px] tracking-wider uppercase font-semibold ${
                                  isActive ? 'text-[#F4E5CA]' : 'text-[#9E7B3A]'
                                }`}
                              >
                                Deutero.
                              </span>
                            )}
                          </div>
                          <p
                            className={`mt-0.5 pl-4 text-[11px] truncate ${
                              isActive ? 'text-[#E6D9CE]' : 'text-[#665D52]'
                            }`}
                          >
                            {book.section} · {book.timelineDate}
                          </p>
                        </div>
                        <span
                          className={`text-[11px] font-mono tabular-nums whitespace-nowrap shrink-0 ${
                            isActive ? 'text-[#E8CA8C]' : 'text-[#7A7064]'
                          }`}
                        >
                          pp. {startPg}–{startPg + 1}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            {/* Right Interactive Two-Page Monograph Spread Preview (White Paper) */}
            <article
              id="book-study-reader"
              className="lg:col-span-8 bg-white border border-[#DED8CC] p-6 sm:p-8 space-y-8 scroll-mt-24"
            >
              {/* Spread Header */}
              <div className="border-b-2 border-[#7B1E24] pb-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#665D52]">
                  <span className="font-semibold tracking-[0.12em] uppercase text-[#7B1E24] tabular-nums">
                    Book {String(activeBook.order).padStart(2, '0')} of 73 ·{' '}
                    {activeBook.testament} · {activeBook.section}
                    {activeBook.isDeuterocanonical
                      ? ' · Deuterocanonical'
                      : ''}
                  </span>
                  <span className="font-serif italic tabular-nums">
                    {activeBook.latinName} · {activeBook.chaptersCount}{' '}
                    {activeBook.chaptersCount === 1 ? 'Chapter' : 'Chapters'} ·
                    PDF pp. {p1}–{p2}
                  </span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                  {activeBook.name}
                </h3>
              </div>

              {/* Museum Artwork + Bibliographic Dossier & Dark Brown Key Quotation */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <figure className="md:col-span-7 bg-[#F7F6F3] border border-[#E2DDD2] p-3">
                  <div className="aspect-[16/10] bg-[#EFECE6] overflow-hidden flex items-center justify-center">
                    {!failedImages[activeBook.imageSlug] ? (
                      <img
                        src={`/images/bible-guide/${activeBook.imageSlug}.jpg`}
                        alt={activeBook.imageTitle}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(activeBook.imageSlug)}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <p className="text-xs font-serif text-[#665D52] p-6 text-center">
                        {activeBook.imageTitle}
                      </p>
                    )}
                  </div>
                  <figcaption className="mt-2.5 text-xs font-serif italic text-[#665D52] leading-snug">
                    {activeBook.imageMedium}: {activeBook.imageTitle} (
                    {activeBook.imageAttribution})
                  </figcaption>
                </figure>

                <div className="md:col-span-5 space-y-4">
                  <dl className="bg-[#F7F6F3] border border-[#E2DDD2] p-4 divide-y divide-[#E2DDD2] text-sm">
                    <div className="pb-3">
                      <dt className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#7B1E24]">
                        Who Wrote the Book
                      </dt>
                      <dd className="mt-1 font-serif text-[#1C1917] leading-snug">
                        {activeBook.author}
                      </dd>
                    </div>
                    <div className="pt-3">
                      <dt className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#7B1E24]">
                        When It Was Written
                      </dt>
                      <dd className="mt-1 font-serif text-[#1C1917] leading-snug">
                        {activeBook.dateWritten}
                      </dd>
                    </div>
                  </dl>

                  {/* Key Quotation — Dark Brown Container, White Sans-Serif Text */}
                  <blockquote className="bg-[#3B2418] border border-[#6E4F37] p-4 space-y-2 text-white">
                    <p className="font-sans text-[11px] tracking-[0.14em] uppercase font-semibold text-[#E8CA8C]">
                      Key Quotation
                    </p>
                    <p className="font-sans not-italic text-sm leading-relaxed text-white">
                      “{activeBook.quotation.text}”
                    </p>
                    <footer className="font-sans text-xs font-semibold text-[#F4E5CA] text-right">
                      — {activeBook.quotation.reference}
                    </footer>
                  </blockquote>
                </div>
              </div>

              {/* Summary & Main Message */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h4 className="text-xs tracking-[0.14em] uppercase font-semibold text-[#7B1E24]">
                    Summary of the Book
                  </h4>
                  <p className="font-serif text-[15px] leading-[1.75] text-[#332E28]">
                    {activeBook.summary}
                  </p>
                </div>

                <div className="bg-[#F7F6F3] border border-[#C5A971] p-4 space-y-1">
                  <h4 className="text-[11px] tracking-[0.15em] uppercase font-semibold text-[#8A6A2E]">
                    The Main Message
                  </h4>
                  <p className="font-serif text-base font-medium leading-relaxed text-[#1C1917]">
                    {activeBook.mainMessage}
                  </p>
                </div>
              </div>

              {/* Characters & Major Chapters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1 border-t border-[#E5E0D5]">
                <div className="space-y-2">
                  <h4 className="text-xs tracking-[0.14em] uppercase font-semibold text-[#7B1E24]">
                    Main Characters
                  </h4>
                  <ul className="space-y-2 font-serif text-sm leading-relaxed text-[#332E28]">
                    {activeBook.mainCharacters.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-[#9E7B3A]" aria-hidden="true">
                          •
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs tracking-[0.14em] uppercase font-semibold text-[#7B1E24]">
                    Major Chapters
                  </h4>
                  <ul className="space-y-2 font-serif text-sm leading-relaxed text-[#332E28]">
                    {activeBook.majorChapters.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-[#7B1E24]" aria-hidden="true">
                          •
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Points to Jesus & New Testament Use */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1 border-t border-[#E5E0D5]">
                <div className="bg-[#FAF9F6] border border-[#E2DDD2] p-4 space-y-2">
                  <h4 className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#7B1E24]">
                    How This Book Points to Jesus
                  </h4>
                  <p className="font-serif text-sm leading-relaxed text-[#332E28]">
                    {activeBook.pointsToJesus}
                  </p>
                </div>

                <div className="bg-[#FAF9F6] border border-[#E2DDD2] p-4 space-y-2">
                  <h4 className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#8A6A2E]">
                    {activeBook.testament === 'Old Testament'
                      ? 'How This Book Is Used in the New Testament'
                      : 'New Testament & Liturgical Witness'}
                  </h4>
                  <p className="font-serif text-sm leading-relaxed text-[#332E28]">
                    {activeBook.usedInNewTestament}
                  </p>
                </div>
              </div>

              {/* Difficult Passages & Dark Brown Catholic Beliefs & Dogmas */}
              <div className="space-y-4">
                <div className="bg-[#F7F6F3] border border-[#E2DDD2] p-5 space-y-2">
                  <h4 className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#7B1E24]">
                    Difficult Passages &amp; How Catholic Exegesis Explains Them
                  </h4>
                  <p className="font-serif text-sm leading-relaxed text-[#332E28]">
                    {activeBook.difficultPassages}
                  </p>
                </div>

                <div className="bg-[#3B2418] border border-[#6E4F37] p-5 space-y-2">
                  <h4 className="font-sans text-[11px] tracking-[0.14em] uppercase font-semibold text-[#E8CA8C]">
                    Catholic Beliefs, Sacraments &amp; Dogmas Supported
                  </h4>
                  <p className="font-serif text-sm leading-relaxed text-white">
                    {activeBook.catholicBeliefsAndDogmas}
                  </p>
                </div>
              </div>

              {/* Standalone Lines for Inspiration */}
              <div className="border border-[#C5A971] bg-white p-5 space-y-3">
                <h4 className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#8A6A2E]">
                  Standalone Lines for Inspiration
                </h4>
                <ul className="divide-y divide-[#EEEBE4]">
                  {activeBook.inspirationalLines.map((line, i) => (
                    <li
                      key={i}
                      className="py-2.5 first:pt-0 last:pb-0 font-serif italic text-sm leading-relaxed text-[#1C1917]"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Color-Coded Page-to-Page Salvation History Timeline Footer Bar */}
              <div
                className="border p-4 space-y-3"
                style={{
                  backgroundColor: activeEra.tint,
                  borderColor: activeEra.borderColor,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="px-2 py-0.5 border text-[10px] font-sans font-bold tracking-wider uppercase"
                      style={{
                        backgroundColor: activeEra.color,
                        color: activeEra.onColor,
                        borderColor: activeEra.borderColor,
                      }}
                    >
                      Period {activeBook.timelinePeriod}/12
                    </span>
                    <span
                      className="font-sans font-semibold tracking-wide uppercase"
                      style={{ color: activeEra.textColor }}
                    >
                      {activeBook.timelineEra} ({activeBook.timelineDate})
                    </span>
                  </div>
                  <span className="font-mono text-[#575047]">
                    {progressPct}% · PDF pp. {p1}–{p2} /{' '}
                    {GUIDE_PAGE_LAYOUT.totalPages}
                  </span>
                </div>

                {/* 12-Segment Color-Coded Salvation Timeline Track */}
                <div
                  className="grid grid-cols-12 gap-1"
                  role="group"
                  aria-label="12-period color-coded salvation history timeline"
                >
                  {SALVATION_HISTORY_ERAS.map((era) => {
                    const isCurrent = era.period === activeBook.timelinePeriod;
                    const isCompleted = era.period < activeBook.timelinePeriod;
                    const isWhiteEra = era.color === '#FFFFFF';
                    return (
                      <button
                        key={era.period}
                        type="button"
                        onClick={() => {
                          const firstInEra = CATHOLIC_BIBLE_GUIDE_BOOKS.find(
                            (b) => b.timelinePeriod === era.period
                          );
                          if (firstInEra) setSelectedOrder(firstInEra.order);
                        }}
                        title={`Period ${era.period}: ${era.name} (${era.dateRange})`}
                        style={{
                          backgroundColor: era.color,
                          borderColor: era.borderColor,
                          opacity: isWhiteEra
                            ? isCurrent
                              ? 1
                              : 0.85
                            : isCurrent
                              ? 1
                              : isCompleted
                                ? 0.85
                                : 0.28,
                        }}
                        className={`h-2.5 border transition-all cursor-pointer ${
                          isCurrent
                            ? 'ring-2 ring-offset-1 ring-[#1C1917] scale-y-110'
                            : 'hover:opacity-90'
                        }`}
                        aria-label={`Jump to Period ${era.period}: ${era.name}`}
                      />
                    );
                  })}
                </div>

                <p className="font-serif italic text-xs text-[#2C2621]">
                  {activeBook.timelineEvent} — Next:{' '}
                  {activeBook.timelineTransition}
                </p>

                <div
                  className="flex items-center justify-between pt-2 border-t"
                  style={{ borderColor: `${activeEra.borderColor}40` }}
                >
                  <button
                    type="button"
                    disabled={activeBook.order <= 1}
                    onClick={() => selectBookAndScroll(activeBook.order - 1)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] hover:text-[#7B1E24] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Previous Book
                  </button>

                  <a
                    href={PDF_DOWNLOAD_URL}
                    download="Soul-Sanctum-Catholic-Bible-Guide.pdf"
                    className="text-xs font-semibold hover:underline underline-offset-4 whitespace-nowrap"
                    style={{ color: activeEra.textColor }}
                  >
                    Download Full 156-Page PDF
                  </a>

                  <button
                    type="button"
                    disabled={
                      activeBook.order >= CATHOLIC_BIBLE_GUIDE_BOOKS.length
                    }
                    onClick={() => selectBookAndScroll(activeBook.order + 1)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] hover:text-[#7B1E24] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    Next Book
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>

      {/* Archival Colophon Footer Featuring Official Soul Sanctum Wordmark */}
      <footer className="border-t border-[#E2DDD2] bg-white mt-20">
        <div className="max-w-4xl mx-auto px-6 py-14 text-center space-y-5">
          <p className="font-serif italic text-base text-[#4A433B]">
            “Ignorance of Scripture is ignorance of Christ.” — St. Jerome
          </p>
          <div className="flex justify-center py-2">
            <img
              src="/images/soul-sanctum-masthead-brown-gold.png"
              alt="Soul Sanctum"
              referrerPolicy="no-referrer"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </div>
          <p className="text-xs text-[#665D52]">
            The Catholic Bible Guide · Complete 73-Book Canon · Printable
            156-Page PDF Edition
          </p>
        </div>
      </footer>
    </div>
  );
}

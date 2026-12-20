'use client'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { bits } from '@/utils/bits'

const DESKTOP_QUERY = '(min-width: 768px)';
const LOCATION_EVENT = 'bits:locationchange';

function subscribeToDesktop(onStoreChange: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener('change', onStoreChange);
  return () => mql.removeEventListener('change', onStoreChange);
}

function subscribeToSearch(onStoreChange: () => void) {
  window.addEventListener('popstate', onStoreChange);
  window.addEventListener(LOCATION_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('popstate', onStoreChange);
    window.removeEventListener(LOCATION_EVENT, onStoreChange);
  };
}

function updateUrlParams(nextQuery: string, nextPageZeroBased: number) {
  const params = new URLSearchParams();
  if (nextQuery) params.set('q', nextQuery);
  if (nextPageZeroBased > 0) params.set('page', String(nextPageZeroBased + 1));
  const qs = params.toString();
  window.history.replaceState(null, '', qs ? `/bits?${qs}` : '/bits');
  window.dispatchEvent(new Event(LOCATION_EVENT));
}

function renderHighlightedTitle(title: string, query: string) {
  if (!query) return title;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  return title.split(regex).map((part, idx) =>
    part.toLowerCase() === query ? (
      <mark key={idx} className="bg-[var(--text-color)] text-[var(--item-color)] px-0.5">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

const subscribeNoop = () => () => {};

/** Back link on bit detail pages that preserves the /bits page and search query. */
export function BackToBitsLink() {
  const search = useSyncExternalStore(
    subscribeNoop,
    () => window.location.search,
    () => ''
  );

  const source = new URLSearchParams(search);
  const backParams = new URLSearchParams();
  const q = source.get('q');
  const page = source.get('page');
  if (q) backParams.set('q', q);
  if (page && Number.parseInt(page, 10) > 1) backParams.set('page', page);
  const qs = backParams.toString();

  return (
    <Link
      href={qs ? `/bits?${qs}` : '/bits'}
      aria-label="back to bits list"
      className="text-base md:text-lg font-bold"
    >
      <span aria-hidden="true">&lt; </span>
      <span className="underline underline-offset-2 decoration-2">back</span>
    </Link>
  );
}

export default function BitsClient() {
  const search = useSyncExternalStore(
    subscribeToSearch,
    () => window.location.search,
    () => ''
  );

  const searchParams = new URLSearchParams(search);
  const query = searchParams.get('q') ?? '';
  const normalizedQuery = query.trim().toLowerCase();

  const [searchExpanded, setSearchExpanded] = useState(false);
  const isSearchOpen = searchExpanded || query.length > 0;
  const inputRef = useRef<HTMLInputElement>(null);

  const matchingBits = normalizedQuery
    ? bits.filter((bit) => bit.title.toLowerCase().includes(normalizedQuery))
    : bits;

  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => true
  );
  const itemsPerPage = isDesktop ? 4 : 3;

  const totalPages = Math.max(1, Math.ceil(matchingBits.length / itemsPerPage));
  const parsedPage = Number.parseInt(searchParams.get('page') ?? '1', 10);
  const currentPage = Number.isFinite(parsedPage)
    ? Math.min(Math.max(parsedPage - 1, 0), totalPages - 1)
    : 0;

  const displayedBits = matchingBits.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const focusInput = () => {
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      setSearchExpanded(true);
      focusInput();
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const toggleSearch = () => {
    if (isSearchOpen) {
      setSearchExpanded(false);
      if (query) updateUrlParams('', 0);
      inputRef.current?.blur();
    } else {
      setSearchExpanded(true);
      focusInput();
    }
  };

  const handleQueryChange = (next: string) => {
    updateUrlParams(next, 0);
  };

  const handleClear = () => {
    updateUrlParams('', 0);
    focusInput();
  };

  const updatePage = (nextPageZeroBased: number) => {
    const clamped = Math.min(Math.max(nextPageZeroBased, 0), totalPages - 1);
    updateUrlParams(query, clamped);
  };

  const detailParams = new URLSearchParams();
  if (query) detailParams.set('q', query);
  if (currentPage > 0) detailParams.set('page', String(currentPage + 1));
  const detailQs = detailParams.toString();
  const detailSuffix = detailQs ? `?${detailQs}` : '';

  return (
    <main
      id="main-content"
      className="relative z-10 flex-1 min-h-0 w-full overflow-y-auto px-4 py-2 flex"
    >
      {/* SEO: crawler-accessible full link list */}
      <nav aria-label="all bits archive" className="sr-only">
        <ul>
          {bits.map((bit) => (
            <li key={bit.id}>
              <Link href={`/bits/${bit.slug}`}>{bit.title} ({bit.date})</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="my-auto mx-auto w-full max-w-[92vw] md:max-w-3xl flex flex-col">

        <header className="flex items-center justify-between gap-4 mb-2.5 md:mb-3.5 shrink-0">
          <div className="flex items-baseline gap-3">
            <h1 className="text-[clamp(22px,3dvh,28px)] md:text-4xl font-bold whitespace-nowrap">bits &amp; logs</h1>
            <span aria-live="polite" className="text-xs md:text-sm font-bold opacity-60 whitespace-nowrap">
              {normalizedQuery
                ? `${matchingBits.length} of ${bits.length}`
                : `${bits.length} ${bits.length === 1 ? 'entry' : 'entries'}`}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleSearch}
            aria-expanded={isSearchOpen}
            aria-controls="bits-search-drawer"
            aria-label={isSearchOpen ? 'close search' : 'search bits'}
            className="brutalist px-2.5 py-1 md:px-3 md:py-1.5 text-xs md:text-sm font-bold cursor-pointer select-none shrink-0"
          >
            {isSearchOpen ? 'close' : 'search'}
          </button>
        </header>

        {/* Animated search drawer */}
        <div
          id="bits-search-drawer"
          aria-hidden={!isSearchOpen}
          className={`grid transition-[grid-template-rows,opacity,margin] duration-150 ease-out shrink-0 ${
            isSearchOpen
              ? 'grid-rows-[1fr] opacity-100 mb-2.5 md:mb-3.5'
              : 'grid-rows-[0fr] opacity-0 mb-0 pointer-events-none'
          }`}
        >
          <div className="overflow-hidden pb-[4px] pr-[4px]">
            <div className="brutalist flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2">
              <span aria-hidden="true" className="text-xs md:text-sm font-bold opacity-50 select-none">
                /
              </span>
              <input
                ref={inputRef}
                type="search"
                value={query}
                tabIndex={isSearchOpen ? 0 : -1}
                onChange={(e) => handleQueryChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    e.preventDefault();
                    if (query) {
                      updateUrlParams('', 0);
                    } else {
                      setSearchExpanded(false);
                      inputRef.current?.blur();
                    }
                  }
                }}
                placeholder="search by title..."
                aria-label="search bits by title"
                className="w-full bg-transparent text-sm md:text-base font-bold placeholder:font-medium placeholder:opacity-45 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="clear search query"
                  className="text-xs font-bold px-1.5 py-0.5 border border-current cursor-pointer select-none shrink-0"
                >
                  clear
                </button>
              )}
            </div>
          </div>
        </div>

        <section
          aria-label="bits list"
          className="grid grid-cols-1 md:grid-cols-2 content-start gap-2 md:gap-4 pb-1 min-h-[12.5rem] md:min-h-[15.5rem]"
        >
          {displayedBits.length > 0 ? (
            displayedBits.map((bit) => (
              <Link
                key={bit.id}
                href={`/bits/${bit.slug}${detailSuffix}`}
                aria-label={`read bit: ${bit.title}`}
                className="brutalist flex flex-col justify-between gap-2 md:gap-3 md:min-h-[6.75rem] p-3 md:p-5"
              >
                <h2 className="text-[clamp(15px,2dvh,17px)] md:text-xl font-bold leading-snug">
                  {renderHighlightedTitle(bit.title, normalizedQuery)}
                </h2>
                <div className="flex items-center justify-between gap-2 text-xs font-bold opacity-60">
                  <span>{bit.date}</span>
                  <span aria-hidden="true">&rarr;</span>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full py-10 flex flex-col items-center justify-center gap-3 text-center">
              <p className="opacity-60 text-[clamp(12px,1.7dvh,14px)] md:text-sm font-bold">
                [ nothing matched &ldquo;{query.trim()}&rdquo; ]
              </p>
              {query && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="brutalist px-3 py-1 text-xs font-bold cursor-pointer select-none"
                >
                  reset search
                </button>
              )}
            </div>
          )}
        </section>

        {totalPages > 1 && (
          <footer className="mt-2.5 md:mt-4 flex justify-center items-center gap-3 shrink-0 pt-1 select-none">
            <button
              aria-label="previous page"
              onClick={() => updatePage(currentPage - 1)}
              disabled={currentPage === 0}
              className="brutalist cursor-pointer w-8 h-8 md:w-10 md:h-10 flex items-center justify-center disabled:invisible font-bold text-sm"
            >
              <span aria-hidden="true">&lt;</span>
            </button>

            <span className="text-xs md:text-sm font-bold">
              page {currentPage + 1} of {totalPages}
            </span>

            <button
              aria-label="next page"
              onClick={() => updatePage(currentPage + 1)}
              disabled={currentPage >= totalPages - 1}
              className="brutalist cursor-pointer w-8 h-8 md:w-10 md:h-10 flex items-center justify-center disabled:invisible font-bold text-sm"
            >
              <span aria-hidden="true">&gt;</span>
            </button>
          </footer>
        )}

      </div>
    </main>
  );
}

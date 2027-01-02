import type React from 'react';

export const SANCTUM_NAVIGATE_EVENT = 'sanctum-navigate';

export interface SanctumLocation {
  pathname: string;
  search: string;
  hash: string;
}

export type SanctumTopRoute =
  | 'title-converter'
  | 'koine-greek'
  | 'catholic-bible-guide'
  | 'app';

let virtualLocation: SanctumLocation | null = null;
let popstateBound = false;

function ensurePopstateListener() {
  if (popstateBound || typeof window === 'undefined') return;
  popstateBound = true;
  window.addEventListener('popstate', () => {
    virtualLocation = null;
  });
}

function parseSanctumUrl(url: string): SanctumLocation {
  const base =
    typeof window !== 'undefined' &&
    window.location.origin &&
    window.location.origin !== 'null'
      ? window.location.origin
      : 'https://sanctum.local';
  try {
    const parsed = new URL(url, base);
    return {
      pathname: parsed.pathname || '/',
      search: parsed.search || '',
      hash: parsed.hash || '',
    };
  } catch {
    const [pathAndSearch, rawHash = ''] = url.split('#');
    const [rawPath = '/', rawSearch = ''] = pathAndSearch.split('?');
    return {
      pathname: rawPath.startsWith('/') ? rawPath : `/${rawPath}`,
      search: rawSearch ? `?${rawSearch}` : '',
      hash: rawHash ? `#${rawHash}` : '',
    };
  }
}

export function getSanctumLocation(): SanctumLocation {
  ensurePopstateListener();
  if (virtualLocation) {
    return virtualLocation;
  }
  if (typeof window === 'undefined') {
    return { pathname: '/', search: '', hash: '' };
  }
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
    hash: window.location.hash || '',
  };
}

export function resolveSanctumTopRoute(): SanctumTopRoute {
  if (typeof window === 'undefined') return 'app';
  const { pathname, search } = getSanctumLocation();
  const params = new URLSearchParams(search);
  const viewParam = (params.get('view') || '').toLowerCase();
  const guideParam = params.get('guide');
  const timelineParam = params.get('timeline');

  if (/^\/(title-converter|uppercase|case-converter)\/?$/i.test(pathname)) {
    return 'title-converter';
  }
  if (/^\/(koine-greek|greek|biblical-greek)\/?$/i.test(pathname)) {
    return 'koine-greek';
  }
  if (
    /^\/(catholic-bible-guide|bible-guide|catholic-bible-guide-pdf|salvation-timeline|timeline)\/?$/i.test(
      pathname
    ) ||
    viewParam === 'catholic-bible-guide' ||
    viewParam === 'salvation-timeline' ||
    viewParam === 'timeline' ||
    guideParam === '1' ||
    timelineParam === '1'
  ) {
    return 'catholic-bible-guide';
  }
  return 'app';
}

export function setSanctumHash(sectionId: string): void {
  const current = getSanctumLocation();
  const nextHash = sectionId ? `#${sectionId.replace(/^#/, '')}` : '';
  virtualLocation = {
    pathname: current.pathname,
    search: current.search,
    hash: nextHash,
  };
  if (typeof window !== 'undefined') {
    try {
      const nextUrl = `${current.pathname}${current.search}${nextHash}`;
      window.history.replaceState(null, '', nextUrl);
    } catch {
      // Ignore history restrictions in sandboxed environments
    }
  }
}

export function navigateSanctum(
  url: string,
  event?: React.MouseEvent<HTMLElement>
): void {
  ensurePopstateListener();

  if (event) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
  }

  const parsed = parseSanctumUrl(url);
  virtualLocation = parsed;

  if (typeof window !== 'undefined') {
    try {
      const nextRelative = `${parsed.pathname}${parsed.search}${parsed.hash}`;
      const currentRelative = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (nextRelative !== currentRelative) {
        window.history.pushState(null, '', nextRelative);
      }
    } catch {
      // Ignore history restrictions in sandboxed environments; virtualLocation keeps routing intact
    }

    window.dispatchEvent(new CustomEvent(SANCTUM_NAVIGATE_EVENT));
  }
}

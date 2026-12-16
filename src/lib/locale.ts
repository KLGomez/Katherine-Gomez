'use client';

import { useCallback, useSyncExternalStore } from 'react';

export type Locale = 'es' | 'en';

const LANG_EVENT = 'kg-lang-change';
const STORAGE_KEY = 'kg-lang';

function subscribeLocale(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(LANG_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(LANG_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getLocaleSnapshot(): Locale {
  if (typeof document === 'undefined') return 'es';
  return document.documentElement.lang === 'en' ? 'en' : 'es';
}

function getServerLocaleSnapshot(): Locale {
  return 'es';
}

export function applyLocale(next: Locale): void {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignorar si storage está restringido
  }
  window.dispatchEvent(new Event(LANG_EVENT));
}

export function useLocale(): {
  locale: Locale;
  setLocale: (next: Locale) => void;
} {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );

  const setLocale = useCallback((next: Locale) => {
    applyLocale(next);
  }, []);

  return { locale, setLocale };
}

'use client';

import { useEffect } from 'react';
import { UI_COPY } from '@/data/i18n';
import { useLocale, type Locale } from '@/lib/locale';

export function LanguageSwitch() {
  const { locale, setLocale } = useLocale();

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const basePath = window.location.pathname;
      if (basePath === '/' || basePath === '') {
        document.title = UI_COPY[locale].pageTitle;
      }
    }
  }, [locale]);

  const handleSelect = (next: Locale) => {
    if (next !== locale) {
      setLocale(next);
    }
  };

  return (
    <div
      role="group"
      aria-label="Idioma / Language"
      className="inline-flex items-center rounded-full border border-line bg-surface-alt p-[3px]"
    >
      {(['es', 'en'] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            data-lang={code}
            aria-pressed={active}
            onClick={() => handleSelect(code)}
            className={`min-h-8 rounded-full px-3 text-xs font-semibold uppercase transition-colors cursor-pointer ${
              active
                ? 'bg-btn-bg text-btn-ink'
                : 'text-mute hover:text-ink'
            }`}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}

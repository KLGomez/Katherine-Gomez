'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Download, Menu, X } from 'lucide-react';
import { UI_COPY } from '@/data/i18n';
import { profileData } from '@/data/portfolio.data';
import { useLocale } from '@/lib/locale';
import { LanguageSwitch } from './LanguageSwitch';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale } = useLocale();
  const t = UI_COPY[locale];

  const navItems = [
    { label: t.nav.projects, href: '/#projects' },
    { label: t.nav.stack, href: '/#stack' },
    { label: t.nav.about, href: '/#about' },
    { label: t.nav.contact, href: '/#contact' },
  ] as const;

  const cvHref =
    locale === 'en' ? profileData.contact.cvEnUrl : profileData.contact.cvEsUrl;

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-bg/88 backdrop-blur-md transition-colors">
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1240px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          aria-label={profileData.name}
          className="shrink-0 font-display text-[1.375rem] font-semibold tracking-[-0.04em] text-ink no-underline"
        >
          Katherine<span className="text-copper-ink">.</span>
        </Link>

        <nav
          aria-label={t.navAria}
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap py-2 text-[0.9375rem] font-medium text-mute transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitch />
          <ThemeToggle />

          <a
            href={cvHref}
            download={t.cvDownloadName}
            className="hidden min-h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-[0.9375rem] font-medium text-ink transition-colors hover:border-btn-bg hover:bg-btn-bg hover:text-btn-ink sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t.cvDownloadLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t.menuClose : t.menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-surface-alt md:hidden cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label={t.mobileNavAria}
          className="border-t border-line bg-surface px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-ink transition-colors hover:bg-surface-alt"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={cvHref}
              download={t.cvDownloadName}
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-btn-bg px-4 text-sm font-medium text-btn-ink"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t.cvDownloadMobileLabel}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

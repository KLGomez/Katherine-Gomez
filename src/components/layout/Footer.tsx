'use client';

import { Download, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons';
import { getLocalizedProfile, UI_COPY } from '@/data/i18n';
import { useLocale } from '@/lib/locale';

export function Footer() {
  const { locale } = useLocale();
  const profile = getLocalizedProfile(locale);
  const t = UI_COPY[locale].footer;

  return (
    <footer className="border-t border-line bg-bg py-8">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="space-y-1">
          <p className="text-sm font-medium text-ink">
            © 2026 {profile.name} · {profile.location}
          </p>
          <p className="text-xs text-mute">{profile.availability}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-alt"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-alt"
          >
            <LinkedinIcon className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${profile.contact.email}`}
            aria-label="Email"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-alt"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>
          <a
            href={profile.contact.cvEsUrl}
            download="CV_Katherine_Gomez.pdf"
            className="inline-flex min-h-10 items-center gap-1.5 border-b border-line-strong pb-0.5 text-xs font-medium text-ink transition-colors hover:border-copper-ink hover:text-copper-ink"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.cvEs}</span>
          </a>
          <a
            href={profile.contact.cvEnUrl}
            download="CV_Katherine_Gomez_en.pdf"
            className="inline-flex min-h-10 items-center gap-1.5 border-b border-line-strong pb-0.5 text-xs font-medium text-ink transition-colors hover:border-copper-ink hover:text-copper-ink"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.cvEn}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

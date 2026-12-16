'use client';

import { useState, type FormEvent } from 'react';
import { Check, Copy, Download, MessageSquare, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons';
import { UI_COPY } from '@/data/i18n';
import { profileData } from '@/data/portfolio.data';
import { useLocale } from '@/lib/locale';

export function ContactSection() {
  const { locale } = useLocale();
  const t = UI_COPY[locale].contact;
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle',
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const helper = document.createElement('textarea');
      helper.value = profileData.contact.email;
      helper.setAttribute('readonly', '');
      helper.style.position = 'absolute';
      helper.style.left = '-9999px';
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      } finally {
        helper.remove();
      }
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setFormState('submitting');

    try {
      const response = await fetch(profileData.contact.formspree, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setFormState('success');
        form.reset();
      } else {
        setFormState('error');
      }
    } catch {
      setFormState('error');
    }
  };

  const statusMessage =
    formState === 'submitting'
      ? t.formSubmitting
      : formState === 'success'
        ? t.formSuccess
        : formState === 'error'
          ? t.formError(profileData.contact.email)
          : '';

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
      <div>
        <h2
          id="contactTitle"
          className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.04em] text-ink"
        >
          {t.title}
        </h2>
        <p className="mt-3 max-w-[54ch] text-[1.0625rem] text-mute">{t.subtitle}</p>

        <p className="mt-6 break-all font-display text-[clamp(1.4rem,2.8vw,2.25rem)] font-medium leading-tight tracking-[-0.03em] text-ink">
          <a
            href={`mailto:${profileData.contact.email}`}
            className="border-b-2 border-line-strong pb-1 transition-colors hover:border-copper-ink hover:text-copper-ink"
          >
            {profileData.contact.email}
          </a>
        </p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-btn-bg hover:bg-btn-bg hover:text-btn-ink cursor-pointer"
          >
            {copied ? (
              <Check className="h-4 w-4 text-copper-ink" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copied ? t.copiedEmail : t.copyEmail}</span>
          </button>

          <a
            href={profileData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-btn-bg hover:bg-btn-bg hover:text-btn-ink"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={profileData.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-btn-bg hover:bg-btn-bg hover:text-btn-ink"
          >
            <LinkedinIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>

          <a
            href={profileData.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-btn-bg hover:bg-btn-bg hover:text-btn-ink"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp {profileData.contact.whatsappLabel}</span>
          </a>

          <a
            href={profileData.contact.cvEsUrl}
            download="CV_Katherine_Gomez.pdf"
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors ${
              locale === 'es'
                ? 'border border-copper-ink/40 bg-bg text-copper-ink hover:border-copper hover:bg-copper hover:text-[#f7f5ea]'
                : 'border border-line-strong bg-surface text-ink hover:border-btn-bg hover:bg-btn-bg hover:text-btn-ink'
            }`}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t.cvEs}</span>
          </a>

          <a
            href={profileData.contact.cvEnUrl}
            download="CV_Katherine_Gomez_en.pdf"
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors ${
              locale === 'en'
                ? 'border border-copper-ink/40 bg-bg text-copper-ink hover:border-copper hover:bg-copper hover:text-[#f7f5ea]'
                : 'border border-line-strong bg-surface text-ink hover:border-btn-bg hover:bg-btn-bg hover:text-btn-ink'
            }`}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t.cvEn}</span>
          </a>
        </div>

        <p
          role="status"
          aria-live="polite"
          className="mt-3 min-h-[1.5em] text-sm font-medium text-copper-ink"
        >
          {copied ? t.copiedStatus : ''}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-[20px] border border-line bg-surface p-6 sm:p-8"
      >
        <label className="grid gap-1.5">
          <span className="text-sm font-medium text-ink">{t.formName}</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            className="w-full rounded-xl border border-line-strong bg-bg px-3.5 py-3 text-base text-ink transition-colors focus:border-copper focus:outline-none"
          />
        </label>

        <label className="grid gap-1.5">
          <span className="text-sm font-medium text-ink">{t.formEmail}</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="w-full rounded-xl border border-line-strong bg-bg px-3.5 py-3 text-base text-ink transition-colors focus:border-copper focus:outline-none"
          />
        </label>

        <label className="grid gap-1.5">
          <span className="text-sm font-medium text-ink">{t.formMessage}</span>
          <textarea
            name="message"
            rows={4}
            required
            className="min-h-[120px] w-full resize-y rounded-xl border border-line-strong bg-bg px-3.5 py-3 text-base text-ink transition-colors focus:border-copper focus:outline-none"
          />
        </label>

        <input
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="sr-only"
        />

        <button
          type="submit"
          disabled={formState === 'submitting'}
          className="mt-1 inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-btn-bg px-6 text-base font-medium text-btn-ink transition-colors hover:bg-copper-hover hover:text-[#f7f5ea] disabled:cursor-wait disabled:opacity-65 cursor-pointer"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{formState === 'submitting' ? t.formSubmitting : t.formSubmit}</span>
        </button>

        <p
          role="status"
          aria-live="polite"
          className="min-h-[1.5em] text-sm font-medium text-copper-ink"
        >
          {statusMessage}
        </p>
      </form>
    </div>
  );
}

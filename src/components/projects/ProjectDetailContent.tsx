'use client';

import { useEffect } from 'react';
import { caseOverviews } from '@/data/case-overviews';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Package,
  ShieldCheck,
} from 'lucide-react';
import { GithubIcon } from '@/components/icons/BrandIcons';
import { ProjectPlate } from '@/components/projects/ProjectPlate';
import { getLocalizedProjectBySlug, getLocalizedProjects, UI_COPY } from '@/data/i18n';
import { isValidExternalUrl, profileData, type ProjectSlug } from '@/data/portfolio.data';
import { useLocale } from '@/lib/locale';

interface ProjectDetailContentProps {
  slug: ProjectSlug;
}

export function ProjectDetailContent({ slug }: ProjectDetailContentProps) {
  const { locale } = useLocale();
  const projects = getLocalizedProjects(locale);
  const project = getLocalizedProjectBySlug(slug, locale) ?? projects[0]!;
  const t = UI_COPY[locale].projectDetail;
  const categoryLabel = UI_COPY[locale].projects.categoryLabels[project.metadata.category];

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = `${project.cardPreview.title} · ${profileData.name}`;
    }
  }, [project.cardPreview.title]);

  const currentIndex = projects.findIndex((p) => p.metadata.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : undefined;

  const { metadata, cardPreview, caseStudy } = project;
  const { links } = metadata;
  const summary = caseOverviews[locale][metadata.slug];

  const liveHref = isValidExternalUrl(links.liveUrl) ? links.liveUrl : undefined;
  const demoHref = isValidExternalUrl(links.demoUrl) ? links.demoUrl : undefined;
  const marketplaceHref = isValidExternalUrl(links.marketplaceUrl)
    ? links.marketplaceUrl
    : undefined;
  const repoHref = isValidExternalUrl(links.repoUrl) ? links.repoUrl : undefined;
  const validAdditionalRepos = (links.additionalRepos ?? []).filter((repo) =>
    isValidExternalUrl(repo.url),
  );

  return (
    <article className="py-10 sm:py-16">
      <div className="mx-auto w-full max-w-[1040px] space-y-12 px-5 sm:px-8 lg:px-10">
        {/* Navegación superior */}
        <div>
          <Link
            href="/#projects"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-alt"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.backToProjects}</span>
          </Link>
        </div>

        {/* Cabecera del caso de estudio */}
        <header className="space-y-6 border-b border-line pb-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-copper-ink/40 bg-surface px-3.5 py-1 text-xs font-semibold tracking-wide text-copper-ink uppercase">
              {categoryLabel}
            </span>
            <span className="rounded-full border border-line bg-surface-alt px-3.5 py-1 text-xs font-medium text-ink">
              {metadata.statusBadge}
            </span>
          </div>

          <h1 className="font-display text-[clamp(1.9rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-ink">
            {cardPreview.title}
          </h1>

          <p className="max-w-[66ch] text-lg font-medium text-ink">
            {cardPreview.tagline}
          </p>

          <dl data-case-overview className="grid grid-cols-1 gap-5 rounded-[18px] border border-line bg-surface p-5 sm:grid-cols-3">
            {[
              [locale === 'en' ? 'Problem' : 'Problema', summary.problem],
              [locale === 'en' ? 'My contribution' : 'Mi aporte', summary.contribution],
              [locale === 'en' ? 'What you can verify' : 'Qué podés verificar', summary.evidence],
            ].map(([label, copy]) => (
              <div key={label}>
                <dt className="text-xs font-semibold uppercase tracking-wide text-mute">{label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink">{copy}</dd>
              </div>
            ))}
          </dl>

          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold tracking-wide text-mute uppercase">
                {t.roleLabel}
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">{metadata.role}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-mute uppercase">
                {t.statusLabel}
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">{metadata.status}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3">
            {liveHref && (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-btn-bg px-5 text-sm font-medium text-btn-ink transition-colors hover:bg-copper-hover hover:text-[#f7f5ea]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>{t.openLive}</span>
              </a>
            )}

            {demoHref && (
              <a
                href={demoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-btn-bg px-5 text-sm font-medium text-btn-ink transition-colors hover:bg-copper-hover hover:text-[#f7f5ea]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>{t.openDemo}</span>
              </a>
            )}

            {marketplaceHref && (
              <a
                href={marketplaceHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-copper-ink/40 bg-surface px-5 text-sm font-medium text-copper-ink transition-colors hover:bg-copper hover:text-[#f7f5ea]"
              >
                <Package className="h-4 w-4" aria-hidden="true" />
                <span>{t.marketplace}</span>
              </a>
            )}

            {repoHref && (
              <a
                href={repoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-alt"
              >
                <GithubIcon className="h-4 w-4" />
                <span>{t.mainRepo}</span>
              </a>
            )}

            {validAdditionalRepos.map((repo) => (
              <a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-xs font-medium text-mute transition-colors hover:border-line-strong hover:text-ink"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>{repo.label}</span>
              </a>
            ))}
          </div>
        </header>

        {/* Media principal */}
        <figure className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-line bg-surface-alt">
          {cardPreview.imageUrl ? (
            <Image
              src={cardPreview.imageUrl}
              alt={cardPreview.imageAlt ?? cardPreview.title}
              fill
              priority
              sizes="(max-width: 1040px) 100vw, 1040px"
              className="object-contain"
            />
          ) : (
            <ProjectPlate
              slug={metadata.slug}
              title={project.name}
              locale={locale}
            />
          )}
        </figure>
        <p className="text-sm text-mute">{summary.visual}</p>

        {metadata.slug === 'codescribe-ai' && (
          <figure className="overflow-hidden rounded-[20px] border border-line bg-surface">
            <Image
              src="/images/codescribe-demo.webp"
              alt={locale === 'en'
                ? 'CodeScribe local demo in Spanish: file tree on the left and generated sample documentation on the right.'
                : 'Demo local de CodeScribe: árbol de archivos a la izquierda y documentación de ejemplo a la derecha.'}
              width={1200}
              height={760}
              loading="lazy"
              className="w-full"
            />
            <figcaption className="px-5 py-4 text-sm text-mute">
              {locale === 'en'
                ? 'Actual screenshot from the local demo. It shows a curated example and does not call the AI service.'
                : 'Captura real de la demo local. Muestra un ejemplo preparado, sin llamadas al servicio de IA.'}
            </figcaption>
          </figure>
        )}

        {/* 1. Contexto y Problema */}
        <section aria-labelledby="sec-context" className="space-y-3">
          <h2
            id="sec-context"
            className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink"
          >
            {t.sec1}
          </h2>
          <p className="text-base leading-relaxed text-mute sm:text-[1.0625rem]">
            {caseStudy.contextAndProblem}
          </p>
        </section>

        {/* 2. Solución y Arquitectura */}
        <section aria-labelledby="sec-solution" className="space-y-5">
          <h2
            id="sec-solution"
            className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink"
          >
            {t.sec2}
          </h2>
          <p className="text-base leading-relaxed text-mute sm:text-[1.0625rem]">
            {caseStudy.solutionSummary}
          </p>

          <div className="rounded-[20px] border border-line bg-surface p-6">
            <h3 className="mb-4 flex items-center gap-2 font-display text-base font-semibold text-copper-ink">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>{t.endToEndFlow}</span>
            </h3>
            <ol className="space-y-3">
              {caseStudy.endToEndFlow.map((step, index) => (
                <li
                  key={step}
                  className="grid grid-cols-[28px_1fr] gap-3 text-sm leading-relaxed text-ink"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line-strong bg-bg text-xs font-bold tabular-nums text-copper-ink">
                    {index + 1}
                  </span>
                  <span className="pt-0.5 text-mute">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. Stack Tecnológico y Decisiones Clave */}
        <section aria-labelledby="sec-stack" className="space-y-5">
          <h2
            id="sec-stack"
            className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink"
          >
            {t.sec3}
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {caseStudy.stackDecisions.map((item) => (
              <article
                key={item.layer}
                className="flex flex-col gap-3 rounded-[18px] border border-line bg-surface p-5"
              >
                <h3 className="font-display text-base font-semibold text-ink">
                  {item.layer}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-line bg-bg px-2.5 py-0.5 text-xs font-medium text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-mute">{item.rationale}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Desafíos Técnicos Resueltos */}
        <section aria-labelledby="sec-highlights" className="space-y-5">
          <h2
            id="sec-highlights"
            className="flex items-center gap-2 font-display text-2xl font-semibold tracking-[-0.03em] text-ink"
          >
            <ShieldCheck className="h-6 w-6 text-copper-ink" aria-hidden="true" />
            <span>{t.sec4}</span>
          </h2>

          <div className="space-y-4">
            {caseStudy.engineeringHighlights.map((highlight, idx) => (
              <article
                key={highlight.title}
                className="space-y-4 rounded-[20px] border border-line bg-surface p-6"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-btn-bg text-xs font-bold text-btn-ink">
                    {idx + 1}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {highlight.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="rounded-xl border border-line bg-bg p-4">
                    <p className="text-xs font-bold tracking-wide text-copper-ink uppercase">
                      {t.problemLabel}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-mute">
                      {highlight.problem}
                    </p>
                  </div>
                  <div className="rounded-xl border border-line bg-bg p-4">
                    <p className="text-xs font-bold tracking-wide text-ink uppercase">
                      {t.solutionLabel}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-mute">
                      {highlight.solution}
                    </p>
                  </div>
                  <div className="rounded-xl border border-copper-ink/30 bg-bg p-4">
                    <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-copper-ink uppercase">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.impactLabel}</span>
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink">
                      {highlight.impact}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Aprendizajes y Próximos Pasos */}
        <section aria-labelledby="sec-learnings" className="space-y-3">
          <h2
            id="sec-learnings"
            className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink"
          >
            {t.sec5}
          </h2>
          <p className="rounded-[18px] border-l-4 border-copper bg-surface p-5 text-base leading-relaxed text-mute">
            {caseStudy.learningsAndNextSteps}
          </p>
        </section>

        {/* Navegación entre casos + CTA */}
        <footer className="space-y-6 border-t border-line pt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.metadata.slug}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-alt"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>
                  {t.prevLabel}: {prevProject.name}
                </span>
              </Link>
            ) : (
              <span />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.metadata.slug}`}
                className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-line-strong bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-alt sm:self-auto"
              >
                <span>
                  {t.nextLabel}: {nextProject.name}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-[22px] border border-line bg-surface p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg font-semibold text-ink">
                {t.ctaTitle(project.name)}
              </p>
              <p className="text-sm text-mute">{t.ctaBody}</p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-btn-bg px-6 text-sm font-medium text-btn-ink transition-colors hover:bg-copper-hover hover:text-[#f7f5ea]"
            >
              {t.ctaBtn}
            </Link>
          </div>
        </footer>
      </div>
    </article>
  );
}

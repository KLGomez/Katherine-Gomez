'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ExternalLink, Layers, Package, RotateCcw } from 'lucide-react';
import { GithubIcon } from '@/components/icons/BrandIcons';
import {
  ALL_PROJECT_TAGS,
  PROJECT_CATEGORIES,
  isValidExternalUrl,
  type ProjectCategory,
  type ProjectData,
} from '@/data/portfolio.data';
import { ProjectPlate } from './ProjectPlate';

interface ProjectsExplorerProps {
  projects: readonly ProjectData[];
}

export function ProjectsExplorer({ projects }: ProjectsExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProjectCategory>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'all' || project.metadata.category === selectedCategory;
      const matchesTag =
        selectedTag === 'all' || project.cardPreview.tags.includes(selectedTag);
      return matchesCategory && matchesTag;
    });
  }, [projects, selectedCategory, selectedTag]);

  const hasActiveFilter = selectedCategory !== 'all' || selectedTag !== 'all';

  return (
    <div className="space-y-8">
      {/* Controles de filtrado */}
      <div className="space-y-4 rounded-[20px] border border-line bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por categoría">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'border-btn-bg bg-btn-bg text-btn-ink'
                  : 'border-line-strong bg-bg text-ink hover:bg-surface-alt'
              }`}
            >
              Todos ({projects.length})
            </button>

            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-btn-bg bg-btn-bg text-btn-ink'
                      : 'border-line-strong bg-bg text-ink hover:bg-surface-alt'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedTag('all');
              }}
              className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-full border border-line-strong bg-bg px-3.5 text-xs font-medium text-copper-ink transition-colors hover:bg-surface-alt cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Limpiar filtros</span>
            </button>
          )}
        </div>

        <div className="border-t border-line pt-4">
          <p className="mb-2.5 text-xs font-semibold tracking-wide text-mute uppercase">
            Filtrar por tecnología clave
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tecnología">
            <button
              type="button"
              onClick={() => setSelectedTag('all')}
              aria-pressed={selectedTag === 'all'}
              className={`min-h-8 rounded-full border px-3 text-xs font-medium transition-colors cursor-pointer ${
                selectedTag === 'all'
                  ? 'border-copper bg-copper text-[#f7f5ea] dark:text-[#141513]'
                  : 'border-line bg-bg text-mute hover:border-line-strong hover:text-ink'
              }`}
            >
              Todas
            </button>
            {ALL_PROJECT_TAGS.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  aria-pressed={active}
                  className={`min-h-8 rounded-full border px-3 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-copper bg-copper text-[#f7f5ea] dark:text-[#141513]'
                      : 'border-line bg-bg text-mute hover:border-line-strong hover:text-ink'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Estado de resultados */}
      <p className="text-sm font-medium text-mute" aria-live="polite">
        Mostrando {filteredProjects.length} de {projects.length} proyectos unificados
      </p>

      {/* Grilla de tarjetas de altura uniforme */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-[20px] border border-dashed border-line-strong bg-surface p-10 text-center">
          <p className="font-display text-lg font-medium text-ink">
            No hay proyectos que coincidan con la combinación seleccionada.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSelectedTag('all');
            }}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-btn-bg px-5 text-sm font-medium text-btn-ink cursor-pointer"
          >
            Ver todos los proyectos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const { metadata, cardPreview } = project;
            const liveHref = isValidExternalUrl(metadata.links.liveUrl)
              ? metadata.links.liveUrl
              : isValidExternalUrl(metadata.links.demoUrl)
                ? metadata.links.demoUrl
                : undefined;
            const liveLabel = isValidExternalUrl(metadata.links.liveUrl)
              ? 'Ver en vivo'
              : 'Demo en vivo';
            const marketplaceHref = isValidExternalUrl(metadata.links.marketplaceUrl)
              ? metadata.links.marketplaceUrl
              : undefined;
            const repoHref = isValidExternalUrl(metadata.links.repoUrl)
              ? metadata.links.repoUrl
              : undefined;

            return (
              <article
                key={metadata.slug}
                className="flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface transition-colors hover:border-line-strong"
              >
                <Link
                  href={`/projects/${metadata.slug}`}
                  className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface-alt"
                >
                  {cardPreview.imageUrl ? (
                    <Image
                      src={cardPreview.imageUrl}
                      alt={cardPreview.imageAlt ?? cardPreview.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <ProjectPlate slug={metadata.slug} title={project.name} />
                  )}
                </Link>

                <div className="flex flex-1 flex-col gap-3.5 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-wide text-copper-ink uppercase">
                      {metadata.category}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-line bg-bg px-3 py-1 text-xs font-medium text-ink">
                      {metadata.statusBadge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
                    <Link
                      href={`/projects/${metadata.slug}`}
                      className="transition-colors hover:text-copper-ink"
                    >
                      {cardPreview.title}
                    </Link>
                  </h3>

                  <p className="text-sm font-medium text-ink">{cardPreview.tagline}</p>

                  <p className="text-sm leading-relaxed text-mute">
                    {cardPreview.executiveSummary}
                  </p>

                  <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                    {cardPreview.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line bg-bg px-3 py-1 text-xs font-medium text-ink"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-2.5 border-t border-line pt-4">
                    <Link
                      href={`/projects/${metadata.slug}`}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-btn-bg px-4 text-xs font-medium text-btn-ink transition-colors hover:bg-copper-hover hover:text-[#f7f5ea]"
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Caso de estudio</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {liveHref && (
                      <a
                        href={liveHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-copper-ink/40 bg-bg px-3.5 text-xs font-medium text-copper-ink transition-colors hover:border-copper hover:bg-copper hover:text-[#f7f5ea]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{liveLabel}</span>
                      </a>
                    )}

                    {marketplaceHref && (
                      <a
                        href={marketplaceHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line-strong bg-bg px-3.5 text-xs font-medium text-ink transition-colors hover:bg-surface-alt"
                      >
                        <Package className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>VS Code Marketplace</span>
                      </a>
                    )}

                    {repoHref && (
                      <a
                        href={repoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line-strong bg-bg px-3.5 text-xs font-medium text-ink transition-colors hover:bg-surface-alt"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

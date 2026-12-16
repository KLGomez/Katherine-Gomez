import { Award, Download, ExternalLink, GraduationCap, Languages, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons';
import { ContactSection } from '@/components/contact/ContactSection';
import { TiloStage } from '@/components/hero/TiloStage';
import { ProjectsExplorer } from '@/components/projects/ProjectsExplorer';
import { profileData, projectsData } from '@/data/portfolio.data';

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        id="top"
        aria-labelledby="heroTitle"
        className="relative overflow-x-clip py-10 sm:py-14 lg:py-16"
      >
        <div className="hero-glow pointer-events-none absolute inset-0 z-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-12">
          <div className="flex flex-col items-start">
            <p className="mb-4 inline-flex items-center rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-copper-ink sm:text-sm">
              {profileData.eyebrow}
            </p>

            <ul
              aria-label="Especializaciones principales"
              className="mb-5 flex flex-wrap gap-2"
            >
              {profileData.specializations.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line-strong bg-surface-alt/70 px-3 py-1 text-xs font-semibold text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>

            <h1
              id="heroTitle"
              className="font-display text-[clamp(2.2rem,4.3vw,3.85rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-ink"
            >
              {profileData.headline}
            </h1>

            <div className="mt-5 max-w-[60ch] space-y-2 text-base leading-relaxed text-mute sm:text-lg">
              {profileData.heroSubtitle.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <p className="mt-5 inline-flex items-center gap-2.5 text-sm font-medium text-ink">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-copper dark:bg-lime"
                aria-hidden="true"
              />
              <span>{profileData.availability}</span>
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={profileData.cta.primaryHref}
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-btn-bg bg-btn-bg px-7 text-base font-medium text-btn-ink transition-all hover:-translate-y-0.5 hover:border-copper-hover hover:bg-copper-hover hover:text-[#f7f5ea]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{profileData.cta.primaryLabel}</span>
              </a>

              <a
                href={profileData.cta.secondaryHref}
                download="CV_Katherine_Gomez.pdf"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-6 text-base font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-ink hover:bg-surface-alt"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{profileData.cta.secondaryLabel}</span>
              </a>
            </div>

            <ul
              aria-label="Perfiles y contacto directo"
              className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-mute"
            >
              <li>
                <a
                  href={profileData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-line pb-0.5 transition-colors hover:border-copper-ink hover:text-ink"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href={profileData.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-line pb-0.5 transition-colors hover:border-copper-ink hover:text-ink"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profileData.contact.email}`}
                  className="border-b border-line pb-0.5 transition-colors hover:border-copper-ink hover:text-ink"
                >
                  {profileData.contact.email}
                </a>
              </li>
            </ul>
          </div>

          <TiloStage />
        </div>
      </section>

      {/* Proof Bar */}
      <section aria-label="Indicadores clave verificables" className="border-t border-line bg-surface">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <ul className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {profileData.proofStats.map((stat) => (
              <li
                key={stat.value}
                className="flex flex-col gap-1 py-6 sm:px-5 lg:first:pl-0 lg:last:pr-0"
              >
                <strong className="font-display text-2xl font-bold tracking-[-0.03em] text-ink">
                  {stat.value}
                </strong>
                <span className="text-sm leading-snug text-mute">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Proyectos */}
      <section id="projects" aria-labelledby="projectsTitle" className="border-t border-line py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <h2
              id="projectsTitle"
              className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.04em] text-ink"
            >
              Proyectos y Casos de Estudio
            </h2>
            <p className="mt-3 max-w-[64ch] text-base text-mute sm:text-[1.0625rem]">
              Ecosistemas Full-Stack, herramientas para desarrolladores y sistemas con IA aplicada
              ordenados por evidencia productiva y madurez de entrega.
            </p>
          </div>

          <ProjectsExplorer projects={projectsData} />
        </div>
      </section>

      {/* Stack & Arquitectura */}
      <section
        id="stack"
        aria-labelledby="stackTitle"
        className="border-t border-line bg-surface py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10">
            <h2
              id="stackTitle"
              className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.04em] text-ink"
            >
              Stack &amp; Arquitectura
            </h2>
            <p className="mt-3 max-w-[64ch] text-base text-mute sm:text-[1.0625rem]">
              Cuatro pilares de ingeniería respaldados por los proyectos y la matriz completa de
              tecnologías agrupadas por dominio.
            </p>
          </div>

          <div className="mb-12 grid grid-cols-1 border-t border-line md:grid-cols-2">
            {profileData.technicalPillars.map((pillar, index) => (
              <article
                key={pillar.id}
                className="grid grid-cols-[44px_1fr] gap-4 border-b border-line py-6 md:px-6 md:odd:border-r md:odd:pl-0 md:even:pr-0"
              >
                <span
                  aria-hidden="true"
                  className="pt-1 font-display text-sm font-bold tabular-nums text-copper-ink"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {profileData.skillMatrix.map((category) => (
              <article
                key={category.id}
                className="flex flex-col gap-3 rounded-[20px] border border-line bg-bg p-6"
              >
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                  {category.label}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink sm:text-sm"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre Mí, Certificaciones y Formación */}
      <section id="about" aria-labelledby="aboutTitle" className="border-t border-line py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1240px] space-y-16 px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:gap-14">
            <div>
              <h2
                id="aboutTitle"
                className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.04em] text-ink"
              >
                Sobre mí
              </h2>
              <div className="mt-5 max-w-[64ch] space-y-4 text-base leading-relaxed text-mute sm:text-[1.0625rem]">
                {profileData.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <aside className="rounded-[20px] border border-line bg-[#171918] p-6 text-[#f0eedf] dark:bg-surface sm:p-8">
              <div className="flex items-center gap-2 text-lime">
                <Languages className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-display text-lg font-medium">Idiomas &amp; Foco Actual</h3>
              </div>

              <ul className="mt-4 space-y-3 border-b border-white/15 pb-5 text-sm">
                {profileData.languages.map((lang) => (
                  <li key={lang.name} className="flex flex-col gap-0.5">
                    <span className="font-semibold text-[#f7f5ea]">{lang.name}</span>
                    <span className="text-[#b7b9ad]">{lang.level}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-sm leading-relaxed text-[#d7d6c7]">
                Busco integrarme a un equipo de ingeniería o producto donde aportar desde el día
                uno en backend modular, sistemas full-stack y features con LLMs bajo control de
                seguridad y costos.
              </p>
            </aside>
          </div>

          {/* Certificaciones */}
          <div>
            <div className="mb-6 flex items-center gap-2.5">
              <Award className="h-5 w-5 text-copper-ink" aria-hidden="true" />
              <h3 className="font-display text-2xl font-medium tracking-[-0.03em] text-ink">
                Certificaciones
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {profileData.certifications.map((cert) => (
                <article
                  key={cert.id}
                  className={`flex flex-col justify-between gap-4 rounded-[20px] border bg-surface p-6 ${
                    cert.status === 'in-progress'
                      ? 'border-dashed border-line-strong'
                      : 'border-line-strong'
                  }`}
                >
                  <div className="space-y-2">
                    <span className="inline-block text-xs font-bold tracking-wide text-copper-ink uppercase">
                      {cert.statusLabel} · {cert.dateOrScope}
                    </span>
                    <h4 className="font-display text-lg font-semibold leading-snug text-ink">
                      {cert.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-mute">{cert.description}</p>
                  </div>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-full bg-btn-bg px-4 text-xs font-medium text-btn-ink transition-colors hover:bg-copper-hover hover:text-[#f7f5ea]"
                    >
                      <span>Verificar en Credly</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Educación */}
          <div>
            <div className="mb-6 flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-copper-ink" aria-hidden="true" />
              <h3 className="font-display text-2xl font-medium tracking-[-0.03em] text-ink">
                Formación Académica
              </h3>
            </div>

            <div className="divide-y divide-line border-t border-b border-line">
              {profileData.education.map((item) => (
                <article
                  key={item.title}
                  className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_1fr] md:gap-8"
                >
                  <div className="flex flex-col gap-1">
                    <time className="text-sm font-medium tabular-nums text-ink">
                      {item.period}
                    </time>
                    <span className="text-xs font-semibold text-copper-ink">{item.tag}</span>
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-medium text-ink">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm text-mute">
                      <span className="font-medium text-ink">{item.institution}</span> ·{' '}
                      {item.details}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section
        id="contact"
        aria-labelledby="contactTitle"
        className="border-t border-line bg-surface py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <ContactSection />
        </div>
      </section>
    </>
  );
}

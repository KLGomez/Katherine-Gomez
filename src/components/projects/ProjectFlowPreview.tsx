import type { Locale } from '@/lib/locale';
import { projectArchitecture, type ArchitectureSlug } from '@/data/project-architecture';
import styles from './ProjectShowcase.module.css';

type Slug = ArchitectureSlug | 'codescribe-ai';
type Copy = readonly [string, string];
type Node = readonly [x: number, y: number, w: number, label: Copy, tone?: 'decision' | 'output'];
type Preview = { layout: 'branch' | 'fallback' | 'parallel'; nodes: readonly Node[]; paths: readonly string[] };
const previews: Record<Slug, Preview> = {
  'codescribe-ai': {
    layout: 'branch',
    nodes: [
      [5, 32, 56, ['Repo', 'Repo']], [78, 32, 86, ['LangGraph', 'LangGraph'], 'decision'],
      [200, 7, 101, ['Directa', 'Direct']], [200, 57, 101, ['En paralelo', 'Parallel']],
      [119, 89, 132, ['Guía + Mermaid', 'Guide + Mermaid'], 'output'],
    ],
    paths: ['M61 44 H78 M164 44 H183 V19 H200 M301 19 H309 V101 H251', 'M183 44 V69 H200 M223 81 V89'],
  },
  evengo: {
    layout: 'fallback',
    nodes: [
      [5, 14, 75, ['Contexto', 'Context']], [101, 14, 81, ['Gemini', 'Gemini'], 'decision'],
      [101, 56, 81, ['Groq', 'Groq']], [101, 98, 81, ['Estática', 'Static']],
      [213, 56, 96, ['Itinerario', 'Itinerary'], 'output'],
    ],
    paths: ['M80 26 H101 M182 26 H199 V68 H213 M182 68 H213 M182 110 H199 V68', 'M141 38 V56 M141 80 V98'],
  },
  gitsos: {
    layout: 'parallel',
    nodes: [
      [5, 25, 72, ['Web', 'Web']], [96, 25, 89, ['Gemini', 'Gemini'], 'decision'], [205, 25, 104, ['Orientación', 'Guidance'], 'output'],
      [5, 79, 72, ['VS Code', 'VS Code']], [96, 79, 89, ['Catálogo local', 'Local catalog'], 'decision'], [205, 79, 104, ['Confirmación', 'Confirmation'], 'output'],
    ],
    paths: ['M77 37 H96 M185 37 H205 M77 91 H96 M185 91 H205'],
  },
  medora: {
    layout: 'parallel',
    nodes: [
      [5, 25, 72, ['Turnos', 'Bookings']], [96, 25, 89, ['Agenda', 'Calendar'], 'decision'], [205, 25, 104, ['Recordatorio', 'Reminder'], 'output'],
      [5, 79, 72, ['Consulta', 'Visit']], [96, 79, 89, ['CORA', 'CORA'], 'decision'], [205, 79, 104, ['Revisión clínica', 'Clinical review'], 'output'],
    ],
    paths: ['M77 37 H96 M185 37 H205 M77 91 H96 M185 91 H205'],
  },
  presupuestapp: {
    layout: 'branch',
    nodes: [
      [5, 47, 64, ['Gasto', 'Expense']], [89, 47, 89, ['Adaptador', 'Adapter'], 'decision'],
      [211, 20, 98, ['localStorage', 'localStorage'], 'output'], [211, 76, 98, ['Supabase', 'Supabase'], 'output'],
    ],
    paths: ['M69 59 H89 M178 59 H194 V32 H211', 'M194 59 V88 H211'],
  },
  gogym: {
    layout: 'branch',
    nodes: [
      [5, 47, 64, ['Reserva', 'Booking']], [89, 47, 89, ['Cupo atómico', 'Atomic check'], 'decision'],
      [211, 20, 98, ['Confirmada', 'Confirmed'], 'output'], [211, 76, 98, ['Sin cupo', 'Class full']],
    ],
    paths: ['M69 59 H89 M178 59 H194 V32 H211', 'M194 59 V88 H211'],
  },
};

export function ProjectFlowPreview({ slug, locale }: { slug: Slug; locale: Locale }) {
  const index = locale === 'en' ? 1 : 0;
  const preview = previews[slug];
  return (
    <div data-project-flow={slug} data-architecture-card={slug} className={`${styles.plate} rounded-xl border border-line p-3`}>
      <span className="mb-1 block text-[0.625rem] font-semibold tracking-[0.12em] text-mute uppercase">
        {locale === 'es' ? 'Mapa del flujo' : 'Flow map'}
      </span>
      <svg data-home-flow-layout={preview.layout} className={styles.diagram} viewBox="0 0 314 125" aria-hidden="true">
        {preview.paths.map((d, i) => <path key={d} d={d} className={`${styles.wire} ${i > 0 ? styles.alternate : ''}`} />)}
        {slug === 'codescribe-ai' && <circle cx="183" cy="44" r="2.5" className={styles.pin} />}
        {slug === 'gogym' && <circle cx="194" cy="59" r="2.5" className={styles.pin} />}
        {preview.nodes.map(([x, y, width, label, tone = 'node']) => (
          <g key={label[0]}>
            <rect x={x} y={y} width={width} height="24" rx="6" className={styles[tone]} />
            <text x={x + width / 2} y={y + 16} textAnchor="middle">{label[index]}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

const codeScribeDecision: Copy = [
  'Según el alcance del repositorio, el análisis va por una ruta directa o en paralelo.',
  'Depending on repository scope, analysis takes a direct or parallel path.',
];

export function projectFlowDecision(slug: Slug, locale: Locale): string {
  return (slug === 'codescribe-ai' ? codeScribeDecision : projectArchitecture[slug].takeaway)[locale === 'en' ? 1 : 0];
}

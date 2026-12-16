import { useId } from 'react';
import type { ProjectSlug } from '@/data/portfolio.data';
import type { Locale } from '@/lib/locale';

interface ProjectPlateProps {
  slug: ProjectSlug;
  title: string;
  locale?: Locale;
}

type Stage = readonly [title: string, detail: string];
type Flow = {
  kind: 'sequence' | 'parallel';
  stages: readonly [Stage, Stage, Stage, Stage];
  description: string;
};

const FLOWS: Record<Locale, Record<ProjectSlug, Flow>> = {
  es: {
    'codescribe-ai': {
      kind: 'sequence',
      stages: [
        ['Repositorio', 'Entrada desde GitHub'],
        ['Cola de análisis', 'NestJS · BullMQ'],
        ['Motor de IA', 'FastAPI · LangGraph'],
        ['Guía técnica', 'Markdown · Mermaid'],
      ],
      description: 'Se solicita analizar un repositorio de GitHub. NestJS encola el trabajo en BullMQ; el motor FastAPI con LangGraph genera la guía. La interfaz muestra el avance y el resultado con diagramas Mermaid.',
    },
    evengo: {
      kind: 'sequence',
      stages: [
        ['Datos públicos', 'Eventos y clima'],
        ['Agente con herramientas', 'Busca y filtra opciones'],
        ['Respuesta', 'Gemini · Groq si falla'],
        ['Plan de salida', 'Agenda e itinerario'],
      ],
      description: 'EvenGo normaliza los eventos y consulta el clima. El agente usa herramientas para buscar opciones; Gemini responde y Groq es una alternativa si falla. La persona puede guardar su itinerario.',
    },
    gitsos: {
      kind: 'parallel',
      stages: [
        ['Duda de Git en la web', 'Guía interactiva'],
        ['Asistente web', 'Gemini · pasos sugeridos'],
        ['Duda desde VS Code', 'Extensión local'],
        ['Ayuda sin conexión', 'Guía de comandos'],
      ],
      description: 'Hay dos recorridos independientes: en la web, la guía y el asistente Gemini explican pasos; en VS Code, la extensión ofrece una guía de comandos sin conexión.',
    },
    medora: {
      kind: 'parallel',
      stages: [
        ['Reserva de turno', 'Agenda del consultorio'],
        ['Confirmación', 'Avisos y recordatorios'],
        ['Consulta clínica', 'Solicitud del profesional'],
        ['Copiloto CORA', 'FastAPI · solo lectura'],
      ],
      description: 'Dos recorridos independientes. Cuando se reserva un turno, la plataforma gestiona los avisos. Durante una consulta, el profesional accede a CORA, que reúne contexto en solo lectura y no modifica registros.',
    },
    gogym: {
      kind: 'sequence',
      stages: [
        ['Socio o recepción', 'Acción en el portal'],
        ['Controles de acceso', 'Rol y membresía'],
        ['Operación', 'Reserva o ingreso por QR'],
        ['Registro', 'Asistencia y seguimiento'],
      ],
      description: 'Un socio o recepción inicia una acción. GoGYM comprueba el rol y la membresía; después registra una reserva de clase o un ingreso por QR según corresponda.',
    },
  },
  en: {
    'codescribe-ai': {
      kind: 'sequence',
      stages: [
        ['Repository', 'GitHub input'],
        ['Analysis queue', 'NestJS · BullMQ'],
        ['AI service', 'FastAPI · LangGraph'],
        ['Technical guide', 'Markdown · Mermaid'],
      ],
      description: 'A GitHub repository is submitted for analysis. NestJS queues the job in BullMQ. FastAPI and LangGraph produce the guide, and the interface shows progress and the result with Mermaid diagrams.',
    },
    evengo: {
      kind: 'sequence',
      stages: [
        ['Public data', 'Events and weather'],
        ['Agent with tools', 'Searches and filters'],
        ['Response', 'Gemini · Groq fallback'],
        ['Outing plan', 'Agenda and itinerary'],
      ],
      description: 'EvenGo normalizes event data and checks the weather. The agent searches using tools; Gemini generates a response and Groq is a fallback. The user can save an itinerary.',
    },
    gitsos: {
      kind: 'parallel',
      stages: [
        ['Git question on the web', 'Interactive guide'],
        ['Web assistant', 'Gemini · suggested steps'],
        ['Git question in VS Code', 'Local extension'],
        ['Offline help', 'Command guide'],
      ],
      description: 'Two independent paths: on the web, the guide and Gemini assistant explain possible steps; in VS Code, the extension offers an offline command guide.',
    },
    medora: {
      kind: 'parallel',
      stages: [
        ['Appointment booking', 'Practice calendar'],
        ['Confirmation', 'Notifications and reminders'],
        ['Clinical consultation', 'Clinician request'],
        ['CORA copilot', 'FastAPI · read-only'],
      ],
      description: 'Two independent paths. An appointment booking triggers notifications. During a consultation, the clinician can use CORA to gather read-only context without changing records.',
    },
    gogym: {
      kind: 'sequence',
      stages: [
        ['Member or front desk', 'Action in the portal'],
        ['Access checks', 'Role and membership'],
        ['Gym operation', 'Booking or QR check-in'],
        ['Record', 'Attendance and follow-up'],
      ],
      description: 'A member or front-desk worker starts an action. GoGYM checks the role and membership, then records a class booking or QR check-in as appropriate.',
    },
  },
};

const TOP_LEFT = [32, 94] as const;
const TOP_RIGHT = [356, 94] as const;
const BOTTOM_LEFT = [32, 234] as const;
const BOTTOM_RIGHT = [356, 234] as const;
const WIDTH = 252;
const HEIGHT = 92;

export function ProjectPlate({ slug, title, locale = 'es' }: ProjectPlateProps) {
  const id = useId();
  const flow = FLOWS[locale][slug];
  const parallel = flow.kind === 'parallel';
  const positions = parallel
    ? [TOP_LEFT, TOP_RIGHT, BOTTOM_LEFT, BOTTOM_RIGHT]
    : [TOP_LEFT, TOP_RIGHT, BOTTOM_RIGHT, BOTTOM_LEFT];
  const arrows = parallel
    ? ['M 284 140 H 347', 'M 284 280 H 347']
    : ['M 284 140 H 347', 'M 482 186 V 225', 'M 356 280 H 293'];

  return (
    <svg
      data-project-flow={slug}
      data-flow-layout={flow.kind}
      viewBox="0 0 640 360"
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
      className="block h-auto w-full font-sans"
    >
      <title id={`${id}-title`}>{`${locale === 'en' ? 'Flow diagram' : 'Diagrama de flujo'}: ${title}`}</title>
      <desc id={`${id}-desc`}>{flow.description}</desc>
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#dce99d" />
        </marker>
      </defs>
      <rect width="640" height="360" fill="#193229" />
      <path d="M 32 72 H 608" stroke="#687d6e" />
      <text x="32" y="47" fontSize="20" fontWeight="700" fill="#f6f2e5">{title}</text>
      <text x="608" y="47" textAnchor="end" fontSize="15" fontWeight="700" letterSpacing="1" fill="#dce99d">
        {parallel
          ? (locale === 'en' ? 'TWO PATHS' : 'DOS RECORRIDOS')
          : (locale === 'en' ? 'WORKFLOW' : 'FLUJO')}
      </text>
      {arrows.map((arrow) => (
        <path key={arrow} data-flow-arrow="" d={arrow} fill="none" stroke="#dce99d" strokeWidth="2.5" markerEnd={`url(#${id}-arrow)`} />
      ))}
      {flow.stages.map(([label, detail], index) => {
        const [x, y] = positions[index] ?? TOP_LEFT;
        const highlighted = parallel ? index % 2 === 1 : index === 3;
        return (
          <g key={label} data-flow-stage="">
            <rect x={x} y={y} width={WIDTH} height={HEIGHT} rx="17" fill={highlighted ? '#dce99d' : '#f6f2e5'} />
            <text x={x + 16} y={y + 24} fontSize="13" fontWeight="700" letterSpacing="1" fill="#536348">
              {parallel ? (index < 2 ? 'A' : 'B') : `0${index + 1}`}
            </text>
            <text x={x + 16} y={y + 52} fontSize="18" fontWeight="700" fill="#193229">{label}</text>
            <text x={x + 16} y={y + 75} fontSize="15" fill="#374f40">{detail}</text>
          </g>
        );
      })}
    </svg>
  );
}

import type { ProjectSlug } from './portfolio.data';
import type { Locale } from '@/lib/locale';

type CaseOverview = {
  title: string;
  subtitle: string;
  problem: string;
  contribution: string;
  evidence: string;
  visual: string;
};

export const caseOverviews: Record<Locale, Record<ProjectSlug, CaseOverview>> = {
  es: {
    presupuestapp: {
      title: 'PresupuestApp — Presupuestos personales y familiares',
      subtitle: 'Registrá gastos sin conexión y reuní las compras de varios dispositivos en un presupuesto familiar.',
      problem: 'Dos personas podían cargar compras distintas del mismo mes y aun así tener que resolver un conflicto.',
      contribution: 'Implementé una fusión de tres vías en TypeScript y sincronización incremental con Supabase. Las compras independientes se combinan automáticamente y las ediciones incompatibles se revisan.',
      evidence: 'Colaboración financiera sin conexión, resolución de conflictos por movimiento y acceso seguro a presupuestos compartidos.',
      visual: 'Seguí el recorrido de dos compras desde el borrador local hasta el presupuesto familiar.',
    },
    'codescribe-ai': {
      title: 'CodeScribe AI — Documentación de arquitectura con IA',
      subtitle: 'Convierte un repositorio en una guía técnica y diagramas, con seguimiento del análisis en tiempo real.',
      problem: 'Documentar repositorios lleva tiempo y un análisis largo no debería bloquear la interfaz.',
      contribution: 'Construí el flujo asíncrono de análisis con Python, FastAPI y LangGraph, integrado con GitHub y una interfaz React.',
      evidence: 'Documentación y diagramas que facilitan la comprensión de repositorios y la incorporación de desarrolladores. Demo local.',
      visual: 'Del repositorio a la guía técnica: entrada, cola, motor de análisis y resultado.',
    },
    evengo: {
      title: 'EvenGo — Agente para planificar salidas en Buenos Aires',
      subtitle: 'Combina eventos de la ciudad y el clima para recomendar actividades y armar un itinerario.',
      problem: 'Elegir una salida obliga a cruzar horarios, ubicaciones y clima en varias páginas.',
      contribution: 'Integré datos públicos, clima y herramientas del agente en React. Reduje el contenido enviado al modelo y sumé alternativas cuando falla un proveedor.',
      evidence: 'Una experiencia pública que reúne eventos, clima e itinerarios con un asistente diseñado para optimizar el consumo de IA.',
      visual: 'De los eventos y el clima a un itinerario; si falla Gemini, Groq es una alternativa.',
    },
    gitsos: {
      title: 'GitSOS — Guía de Git y extensión para VS Code',
      subtitle: 'Ayuda paso a paso para aprender Git y resolver errores desde la web o el editor.',
      problem: 'Un error o un conflicto de Git puede detener el trabajo de alguien que recién empieza.',
      contribution: 'Construí la guía web, el asistente con respuestas en tiempo real y la extensión de VS Code.',
      evidence: 'Ayuda contextual desde el editor y aprendizaje guiado desde la web, con una extensión disponible en Visual Studio Marketplace.',
      visual: 'Dos caminos: guía y asistente web, o ayuda de Git sin conexión en VS Code.',
    },
    medora: {
      title: 'Medora — Gestión de turnos y copiloto CORA',
      subtitle: 'Organiza la agenda de un consultorio y reúne el contexto para una consulta en un copiloto de solo lectura.',
      problem: 'Una agenda dispersa y los recordatorios manuales dificultan el seguimiento de turnos.',
      contribution: 'Diseñé CORA como servicio Python/FastAPI y trabajé en la agenda y los recordatorios de la plataforma.',
      evidence: 'Una versión implementada en un consultorio centraliza la gestión de turnos. CORA aporta contexto de solo lectura en una iteración posterior en revisión, sin demo pública.',
      visual: 'Dos recorridos: confirmaciones de turnos y asistencia de solo lectura durante la consulta.',
    },
    gogym: {
      title: 'GoGYM — Gestión de gimnasios y acceso QR',
      subtitle: 'Reúne socios, membresías, asistencia y reservas en una sola herramienta operativa.',
      problem: 'Los registros dispersos dificultan seguir vencimientos y controlar la asistencia.',
      contribution: 'En equipo, desarrollé funcionalidades para centralizar la asistencia, el acceso por roles y la gestión de membresías.',
      evidence: 'La gestión centralizada de socios y accesos tuvo instalaciones locales en dos gimnasios. La demo pública utiliza datos ficticios.',
      visual: 'Del control de rol y membresía al registro de la reserva o ingreso por QR.',
    },
  },
  en: {
    presupuestapp: {
      title: 'PresupuestApp — Personal and household budgeting',
      subtitle: 'Track expenses offline and combine purchases from multiple devices in one household budget.',
      problem: 'Two people could record different purchases in the same month and still have to resolve a conflict.',
      contribution: 'I built a three-way merge in TypeScript and added incremental sync with Supabase. Independent purchases merge automatically. Incompatible edits prompt a review.',
      evidence: 'Offline financial collaboration, expense-level conflict resolution and secure access to shared budgets.',
      visual: 'Follow two purchases from a local draft to a shared household budget.',
    },
    'codescribe-ai': {
      title: 'CodeScribe AI — AI-assisted architecture documentation',
      subtitle: 'Turns a repository into a technical guide and diagrams, with analysis progress visible in real time.',
      problem: 'Documenting repositories takes time, and long-running analysis should not block the interface.',
      contribution: 'I built the asynchronous analysis workflow with Python, FastAPI and LangGraph, integrated with GitHub and a React interface.',
      evidence: 'Documentation and diagrams help developers understand repositories and onboard faster. Local demo.',
      visual: 'From repository to technical guide: request, queue, analysis and output.',
    },
    evengo: {
      title: 'EvenGo — AI agent for planning outings in Buenos Aires',
      subtitle: 'Combines city events and weather to suggest activities and build an itinerary.',
      problem: 'Planning an outing means checking schedules, locations and weather across several sites.',
      contribution: 'I integrated public data, weather and agent tools into React. I trimmed model inputs and added fallback when a provider fails.',
      evidence: 'A public app combining events, weather and itineraries with an assistant designed to optimize AI usage.',
      visual: 'From events and weather to an itinerary, with Groq as fallback if Gemini fails.',
    },
    gitsos: {
      title: 'GitSOS — Git guide and VS Code extension',
      subtitle: 'Step-by-step help with Git and troubleshooting from the web or the editor.',
      problem: 'A Git error or merge conflict can bring a beginner’s work to a halt.',
      contribution: 'I built the web guide, the streaming assistant and the VS Code extension.',
      evidence: 'Contextual help in the editor and guided learning on the web, with an extension available on Visual Studio Marketplace.',
      visual: 'Two paths: web guide and assistant, or offline Git help in VS Code.',
    },
    medora: {
      title: 'Medora — Appointment workflows and the CORA copilot',
      subtitle: 'Organizes appointments and brings context into a read-only copilot for consultations.',
      problem: 'Disconnected calendars and manual reminders make appointments harder to track.',
      contribution: 'I designed CORA as a Python/FastAPI service and worked on the platform’s scheduling and reminder workflows.',
      evidence: 'A version deployed at a clinic centralizes appointment management. CORA adds read-only context in a later iteration under review, with no public demo.',
      visual: 'Two paths: appointment notifications and read-only support during consultations.',
    },
    gogym: {
      title: 'GoGYM — Gym operations and QR check-in',
      subtitle: 'Brings memberships, attendance, bookings and check-in into one operations tool.',
      problem: 'Scattered records make it hard to track membership renewals and attendance.',
      contribution: 'As part of a team, I developed features to centralize attendance, role-based access and membership management.',
      evidence: 'Centralized membership and access management was deployed locally at two gyms. The public demo uses fictional data.',
      visual: 'From role and membership checks to a class booking or QR check-in record.',
    },
  },
};

/**
 * Única fuente de verdad tipada para el portfolio profesional.
 * Sincronizada con `PORTFOLIO_MASTER_CONTENT.md` tras la auditoría `TA_PORTFOLIO_AUDIT.md`.
 * Cero invención de datos: todos los hechos provienen de los repositorios,
 * activos de `public/` y certificaciones verificables.
 */

// ============================================================================
// Tipos e Interfaces — Perfil, Certificaciones, Educación y Habilidades
// ============================================================================

export type SkillDomainId =
  | 'frontend'
  | 'backend-apis'
  | 'data-ai'
  | 'cloud-devops'
  | 'architecture-quality';

export interface SkillCategory {
  id: SkillDomainId;
  label: string;
  skills: readonly string[];
}

export interface TechnicalPillar {
  id: string;
  title: string;
  description: string;
  backedBySlugs: readonly ProjectSlug[];
}

export interface ProofStat {
  value: string;
  label: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: 'verified' | 'completed' | 'in-progress';
  statusLabel: string;
  dateOrScope: string;
  description: string;
  verifyUrl?: string;
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  details: string;
  tag: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface ProfileContact {
  email: string;
  github: string;
  linkedin: string;
  whatsapp: string;
  whatsappLabel: string;
  formspree: string;
  cvEsUrl: string;
  cvEnUrl: string;
}

export interface ProfileData {
  name: string;
  brandLabel: string;
  location: string;
  availability: string;
  eyebrow: string;
  headline: string;
  heroSubtitle: readonly [string, string];
  specializations: readonly string[];
  cta: {
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  contact: ProfileContact;
  proofStats: readonly ProofStat[];
  bio: readonly [string, string];
  technicalPillars: readonly TechnicalPillar[];
  skillMatrix: readonly SkillCategory[];
  certifications: readonly CertificationItem[];
  education: readonly EducationItem[];
  languages: readonly LanguageItem[];
}

// ============================================================================
// Tipos e Interfaces — Proyectos y Casos de Estudio
// ============================================================================

export type ProjectSlug =
  | 'gitsos'
  | 'evengo'
  | 'gogym'
  | 'codescribe-ai'
  | 'medora'
  | 'presupuestapp';

export type ProjectCategory =
  | 'DevTools & IA Aplicada'
  | 'Full-Stack & IA Aplicada'
  | 'Full-Stack & Operaciones'
  | 'IA & Sistemas Distribuidos';

export interface AdditionalRepo {
  label: string;
  url: string;
}

export interface ProjectLinks {
  repoUrl: string;
  additionalRepos?: readonly AdditionalRepo[];
  liveUrl: string;
  demoUrl?: string;
  marketplaceUrl?: string;
  openVsxUrl?: string;
}

export interface ProjectMetadata {
  slug: ProjectSlug;
  category: ProjectCategory;
  role: string;
  status: string;
  statusBadge: string;
  links: ProjectLinks;
}

export interface ProjectCardPreview {
  title: string;
  /** Máximo estricto: 110 caracteres */
  tagline: string;
  /** Máximo estricto: 240 caracteres */
  executiveSummary: string;
  /** Top 4–5 tags normalizados para cards y filtros */
  tags: readonly string[];
  imageUrl?: string;
  imageAlt?: string;
}

export interface StackDecision {
  layer: string;
  technologies: readonly string[];
  rationale: string;
}

export interface EngineeringHighlight {
  title: string;
  problem: string;
  solution: string;
  impact: string;
}

export interface ProjectCaseStudy {
  contextAndProblem: string;
  solutionSummary: string;
  endToEndFlow: readonly string[];
  stackDecisions: readonly StackDecision[];
  engineeringHighlights: readonly [
    EngineeringHighlight,
    EngineeringHighlight,
    EngineeringHighlight,
  ];
  learningsAndNextSteps: string;
}

export interface ProjectPendingChecklist {
  urlsAndMetrics: readonly string[];
  visualAssets: readonly string[];
  securityGitAndDocs: readonly string[];
}

export interface ProjectData {
  order: number;
  name: string;
  featured: boolean;
  homeDifferential: string;
  metadata: ProjectMetadata;
  cardPreview: ProjectCardPreview;
  caseStudy: ProjectCaseStudy;
  pendingChecklist: ProjectPendingChecklist;
}

// ============================================================================
// Datos Exportados — Perfil Global
// ============================================================================

export const profileData: ProfileData = {
  name: 'Katherine Lujan Gomez',
  brandLabel: 'Katherine.',
  location: 'Buenos Aires, AR',
  availability: 'Buenos Aires (CABA / AMBA) · Presencial / Híbrido · Remoto LATAM',
  eyebrow: 'Desarrolladora de software e IA aplicada',
  headline:
    'Construyo agentes de IA y aplicaciones que automatizan procesos reales',
  heroSubtitle: [
    'Desarrollo APIs con Python y FastAPI, integro sistemas y llevo el resultado a interfaces en React.',
    'En cada caso te muestro qué construí, qué decisiones tomé y cómo lo probé.',
  ],
  specializations: [
    'Full-Stack Engineering',
    'Applied AI & FinOps',
    'AWS Cloud (CLF-C02)',
  ],
  cta: {
    primaryLabel: 'Ver casos de estudio',
    primaryHref: '#projects',
    secondaryLabel: 'Descargar CV',
    secondaryHref: '/cv/CV_Katherine_Gomez.pdf',
  },
  contact: {
    email: 'katherinelujangomez@gmail.com',
    github: 'https://github.com/KLGomez',
    linkedin: 'https://www.linkedin.com/in/katherinelujangomez/',
    whatsapp: 'https://wa.me/541138726478',
    whatsappLabel: '+54 11 3872-6478',
    formspree: 'https://formspree.io/f/xovaoyvn',
    cvEsUrl: '/cv/CV_Katherine_Gomez.pdf',
    cvEnUrl: '/cv/CV_Katherine_Gomez_en.pdf',
  },
  proofStats: [
    {
      value: 'VS Code',
      label: 'extensión GitSOS publicada en Marketplace + web en Vercel',
    },
    {
      value: 'CodeScribe AI',
      label: 'orquestación con FastAPI y LangGraph',
    },
    {
      value: 'AWS CLF-C02',
      label: 'certificada oficialmente (Credly) · preparando DP-700',
    },
    {
      value: 'EvenGo',
      label: 'demo pública de un agente con herramientas y proveedores alternativos',
    },
  ],
  bio: [
    'Soy desarrolladora Full-Stack e IA Aplicada (TypeScript/NestJS, Python/FastAPI, React/Next.js) enfocada en construir software confiable que resiste uso real: APIs con control atómico de concurrencia, cobros idempotentes, colas asíncronas en BullMQ/Redis y sistemas conversacionales con Google Gemini y LangGraph diseñados bajo presupuesto (LLM FinOps).',
    'No me quedo en prototipos felices: blindo fronteras críticas (OAuth 2.0, cifrado AES-256-GCM, CSP y defensa anti-prompt-injection), respaldo las reglas de negocio con suites automatizadas en Vitest/Jest/Pytest y ya publiqué herramientas en producción como la extensión GitSOS en VS Code Marketplace. Busco sumarme a un equipo de producto donde aportar desde la primera semana en arquitectura backend, integración full-stack y features con IA.',
  ],
  technicalPillars: [
    {
      id: 'ai-systems-finops',
      title: 'IA Aplicada, Agentes & LLM FinOps',
      description:
        'Orquestación con LangGraph, Google Gemini, Groq y Vercel AI SDK usando tool-calling, RAG sobre MongoDB, failovers multi-proveedor, reducción de payloads y defensas anti-prompt-injection.',
      backedBySlugs: ['codescribe-ai', 'evengo', 'gitsos', 'medora'],
    },
    {
      id: 'backend-concurrency',
      title: 'Backend Modular, Concurrencia & Integridad',
      description:
        'APIs en NestJS y FastAPI con procesamiento asíncrono en BullMQ/Redis, control atómico anti-overbooking en MongoDB, pagos idempotentes en centavos, webhooks verificados (Svix) y auditoría inmutable.',
      backedBySlugs: ['gogym', 'codescribe-ai', 'medora', 'presupuestapp'],
    },
    {
      id: 'security-by-design',
      title: 'Seguridad Aplicativa End-to-End',
      description:
        'OAuth 2.0 con CSRF double-submit y GETDEL atómico, rotación de refresh tokens con reuse detection, AES-256-GCM en reposo, CSP estricta con nonce, DOMPurify y validación anti-command-injection.',
      backedBySlugs: ['gitsos', 'gogym', 'codescribe-ai', 'medora'],
    },
    {
      id: 'frontend-devtools',
      title: 'Frontend Reactivo, PWA & DevTools',
      description:
        'Aplicaciones en React, Next.js, Astro y Vite con TanStack Query, streaming SSE en cliente, PWAs con soporte offline, visualizaciones en Recharts y extensiones nativas para Visual Studio Code.',
      backedBySlugs: ['gitsos', 'evengo', 'gogym', 'codescribe-ai', 'medora'],
    },
  ],
  skillMatrix: [
    {
      id: 'frontend',
      label: 'Frontend',
      skills: [
        'TypeScript',
        'JavaScript',
        'React',
        'Next.js',
        'Astro',
        'Tailwind CSS',
        'TanStack Query',
        'Zustand',
        'Vite',
        'React Router',
        'Recharts',
        'PWA (Workbox)',
        'MDX',
        'Mermaid',
        'VS Code Extension API',
      ],
    },
    {
      id: 'backend-apis',
      label: 'Backend & APIs',
      skills: [
        'Node.js',
        'NestJS',
        'Python',
        'FastAPI',
        'Vercel Serverless Functions',
        'REST API',
        'Server-Sent Events (SSE)',
        'RxJS',
        'BullMQ',
        'Webhooks (Svix)',
        'Swagger / OpenAPI',
        'System Design',
        'RBAC',
        'Rate Limiting',
      ],
    },
    {
      id: 'data-ai',
      label: 'Datos & IA',
      skills: [
        'MongoDB',
        'Mongoose',
        'Motor',
        'Redis',
        'SQL',
        'Google Gemini',
        'Groq',
        'LangGraph',
        'Vercel AI SDK',
        'RAG',
        'LLM FinOps',
        'Prompt Engineering',
        'ETL',
        'Cloudflare R2',
        'AWS S3',
        'Cloudinary',
      ],
    },
    {
      id: 'cloud-devops',
      label: 'Cloud & DevOps',
      skills: [
        'AWS',
        'Docker',
        'Docker Compose',
        'Vercel',
        'Netlify',
        'Cloudflare Pages',
        'Render',
        'GitHub Actions',
        'CI/CD',
        'esbuild',
      ],
    },
    {
      id: 'architecture-quality',
      label: 'Arquitectura & Calidad',
      skills: [
        'OAuth 2.0',
        'JWT',
        'AES-256-GCM',
        'CSP',
        'DOMPurify',
        'Helmet',
        'Idempotency',
        'Vitest',
        'Jest',
        'Supertest',
        'Pytest',
        'Oxlint',
        'ESLint',
        'Ruff',
      ],
    },
  ],
  certifications: [
    {
      id: 'aws-clf-c02',
      title: 'AWS Certified Cloud Practitioner (CLF-C02)',
      issuer: 'Amazon Web Services',
      status: 'verified',
      statusLabel: 'Certificación oficial',
      dateOrScope: 'Junio 2026',
      description:
        'Arquitectura cloud, seguridad en AWS (IAM), S3, EC2, RDS, Lambda, servicios analíticos y optimización de costos.',
      verifyUrl:
        'https://www.credly.com/badges/b8255d84-9540-4350-ad6d-7059c958eeca/public_url',
    },
    {
      id: 'google-genai-leader',
      title: 'Google – Generative AI Leader',
      issuer: 'Google Cloud',
      status: 'completed',
      statusLabel: 'Ruta completada',
      dateOrScope: 'Completada',
      description:
        'Fundamentos estratégicos, arquitectura y adopción de IA generativa en entornos productivos.',
    },
    {
      id: 'ms-dp-700',
      title: 'Microsoft Certified: Fabric Data Engineer Associate (DP-700)',
      issuer: 'Microsoft',
      status: 'in-progress',
      statusLabel: 'En preparación',
      dateOrScope: 'Formación en curso',
      description:
        'Lakehouses, pipelines de carga incremental y soluciones analíticas en Microsoft Fabric.',
    },
  ],
  education: [
    { period: 'Diciembre 2026 · En curso', title: 'Python para Desarrollo de Agentes con IA', institution: 'EducaciónIT', details: 'Formación aplicada al desarrollo de agentes con Python.', tag: 'En curso' },
    {
      period: '2023 – Actualidad',
      title: 'Tecnicatura Universitaria en Programación',
      institution: 'Universidad Nacional Guillermo Brown (UNaB)',
      details: 'Tecnicatura en curso.',
      tag: 'Carrera en curso',
    },
    {
      period: 'Feb – Nov 2025 · 395 hs',
      title: 'Desarrollo Full Stack',
      institution: 'Fundación Pescar & Banco Nación',
      details:
        'Frontend (React, Next.js, Astro), backend (Node.js), SQL/NoSQL, Docker, APIs de IA y trabajo colaborativo.',
      tag: 'Formación intensiva',
    },
    {
      period: 'Noviembre 2025 · 30 hs',
      title: 'Data Engineer (Big Data, Spark & Hadoop)',
      institution: 'Educación IT',
      details:
        'Ciclo del dato (ETL), HDFS, YARN, Spark, Hive, SQL/NoSQL, Parquet, Docker y Airflow.',
      tag: 'Especialización',
    },
  ],
  languages: [
    { name: 'Español', level: 'Nativo' },
    {
      name: 'Inglés',
      level: 'B1+ (buena lectura técnica; práctica conversacional en curso)',
    },
  ],
};

// ============================================================================
// Datos Exportados — Casos de Estudio Unificados (Orden #1 a #6)
// ============================================================================

export const projectsData: ProjectData[] = [
  {
    order: 1,
    name: 'GitSOS',
    featured: true,
    homeDifferential:
      'Monorepo open-source en producción: web híbrida Astro/React en Vercel + chatbot GitMedic en streaming (Google Gemini) y extensión offline publicada en VS Code Marketplace (klgomez.gitsos).',
    metadata: {
      slug: 'gitsos',
      category: 'DevTools & IA Aplicada',
      role: 'Arquitectura de Software, Desarrollo Full-Stack (Web + Serverless IA), Ingeniería de Extensión VS Code, Diseño UX/UI y Publicación en Marketplace',
      status:
        'En producción (web en Vercel y extensión v0.2.3 publicada en VS Code Marketplace; Open VSX en preparación)',
      statusBadge: 'En Producción · VS Code Marketplace',
      links: {
        repoUrl: 'https://github.com/KLGomez/GitSOS',
        liveUrl: 'https://git-sos.vercel.app/',
        marketplaceUrl:
          'https://marketplace.visualstudio.com/items?itemName=klgomez.gitsos',
        openVsxUrl: '[COMPLETAR MANUALMENTE]',
      },
    },
    cardPreview: {
      title:
        'GitSOS — Plataforma Interactiva de Git, Asistente IA & Extensión VS Code',
      tagline:
        'Guía visual de Git/GitHub con chatbot Gemini en streaming y extensión offline para VS Code.',
      executiveSummary:
        'Ecosistema open-source en producción para aprender Git sin fricción. Combina una web híbrida en Astro y React con GitMedic (asistente en streaming con Google Gemini) y una extensión offline publicada en Visual Studio Marketplace.',
      tags: [
        'TypeScript',
        'Astro',
        'React',
        'Vercel AI SDK',
        'VS Code Extension API',
      ],
      imageUrl: '/images/gitsos.jpg',
      imageAlt: 'Captura de la plataforma web educativa y asistente GitSOS',
    },
    caseStudy: {
      contextAndProblem:
        'Aprender Git y GitHub genera frustración y miedo a perder trabajo entre estudiantes y desarrolladores junior: un .env subido por error, un commit en la rama equivocada o un conflicto de merge suelen bloquear el flujo, mientras la documentación oficial resulta poco accesible en emergencias.',
      solutionSummary:
        'GitSOS es un monorepo open-source (MIT) desacoplado por despliegue que opera en dos superficies complementarias: una aplicación web híbrida en Astro + React desplegada en Vercel con 8 rutas pedagógicas en MDX, diagrama de las 3 Zonas de Git y el asistente GitMedic en streaming (Google Gemini); y una extensión gratuita 100 % offline para Visual Studio Code (klgomez.gitsos) con panel buscable sin tildes, wizard de Conventional Commits en español y ejecución segura en terminal integrada.',
      endToEndFlow: [
        'En la web, 8 módulos MDX validados con Zod se prerenderizan en Vercel CDN (SSG), mientras la landing evalúa feature flags en servidor (SSR) e hidrata GitSOSInterface como Astro Island.',
        'Al consultar a GitMedic, useChat (Vercel AI SDK) envía POST /api/chat; el endpoint serverless normaliza historiales, aplica el System Prompt acotado y transmite Markdown en streaming desde Google Gemini (gemini-3.5-flash-lite).',
        'En VS Code, el Webview nativo (--vscode-*) envía únicamente { type, commandId } vía postMessage al Extension Host.',
        'GuideViewProvider valida el identificador contra commands.json (18 entradas), commandRunner.ts solicita inputs validados, exige confirmación modal en comandos destructivos y despacha los pasos línea por línea a la terminal GitSOS.',
      ],
      stackDecisions: [
        {
          layer: 'Web Educativa & IA',
          technologies: [
            'TypeScript',
            'Astro',
            'React',
            'Tailwind CSS',
            'MDX',
            'Vercel AI SDK',
            'Google Gemini',
            'Vercel',
          ],
          rationale:
            'Renderizado híbrido por ruta (output: server con prerender = true en MDX) para evitar cold starts en lectura manteniendo BFF serverless en /api/chat y rollout por feature flags.',
        },
        {
          layer: 'Extensión VS Code',
          technologies: ['TypeScript', 'VS Code Extension API', 'esbuild'],
          rationale:
            'Compilación dual (Node CJS + Webview IIFE) sin dependencias externas de runtime ni frameworks en Webview para arranque instantáneo offline, con puertos preparados para futura Fase 5 (vscode.lm / vscode.git).',
        },
        {
          layer: 'Seguridad & Testing',
          technologies: ['CSP', 'Vitest', 'ESLint'],
          rationale:
            'Doble tsconfig estricto, no-explicit-any en extensión, CSP con nonce criptográfico, escape anti-XSS y 32 tests unitarios en Vitest verificando seguridad, multi-shell y tokens --vscode-*.',
        },
      ],
      engineeringHighlights: [
        {
          title:
            'Prevención de inyección de comandos y frontera segura Webview → Host',
          problem:
            'Construir comandos Git con texto del usuario para terminal.sendText abre riesgos de inyección de metacaracteres de shell, flags (-) o ejecución arbitraria desde el Webview.',
          solution:
            'El Webview solo envía commandId validado por regex ^[a-z0-9-]+$; commandBuilder.ts y conventionalCommit.ts validan cada parámetro por categoría (branch, filePath, repoUrl, message), rechazan metacaracteres y exigen confirmación modal en acciones destructivas.',
          impact:
            'Bloquea errores sintácticos de principiantes y vectores de escalada hacia la terminal integrada.',
        },
        {
          title:
            'Compatibilidad multi-shell e integridad referencial del catálogo declarativo',
          problem:
            'El operador && falla en Windows PowerShell 5.1, ; varía entre shells y las plantillas JSON {{clave}} pueden desincronizarse de sus inputs.',
          solution:
            'loader.ts modela comandoGit como arreglo de pasos, prohíbe &&, ; y saltos de línea en la validación, y comprueba correspondencia bidireccional exacta entre placeholders e inputs[]; commandRunner.ts envía cada línea secuencialmente.',
          impact:
            'Ejecución portable en PowerShell 5.1, CMD, Bash y Zsh con integridad del catálogo garantizada en test.',
        },
        {
          title:
            'Seguridad y accesibilidad verificables automáticamente en Webview',
          problem:
            'Un Webview embebido puede sufrir XSS al interpolar contenido o perder contraste en temas claros, oscuros o de alto contraste.',
          solution:
            'guideHtml.ts inyecta CSP cerrada con nonce criptográfico y escapeHtml; guideWebview.test.ts prueba payloads XSS y valida por regex que guide.css tenga 0 colores hex/rgb/hsl hardcodeados usando solo variables --vscode-*.',
          impact:
            'Convierte la seguridad defensiva y la accesibilidad de temas en invariantes comprobadas en cada test.',
        },
      ],
      learningsAndNextSteps:
        'Mantener ambas superficies bajo un mismo producto subrayó la importancia del diseño defensivo frente a shells heterogéneas y de igualar el estándar de calidad entre web y extensión. Los próximos pasos incluyen publicar en Open VSX Registry, endurecer /api/chat con rate-limiting, Zod y errores 500 sanitizados, reemplazar el selector DOM en index.astro por CustomEvent, sumar tests y CI para la parte web, e implementar la Fase 5 (vscode.git y vscode.lm).',
    },
    pendingChecklist: {
      urlsAndMetrics: [
        'Completar openVsxUrl tras publicar en Open VSX Registry: [COMPLETAR MANUALMENTE].',
        'Completar métricas reales de adopción (visitas web y descargas/instalaciones en Marketplace): [COMPLETAR MANUALMENTE].',
      ],
      visualAssets: [
        'Agregar GIF de GitMedic en streaming y del wizard de Conventional Commits en VS Code.',
      ],
      securityGitAndDocs: [
        'Agregar rate-limiting, validación Zod, maxOutputTokens y sanitización de error?.message en src/pages/api/chat.ts.',
        'Reemplazar selector DOM frágil en index.astro por CustomEvent, actualizar v1.0.0-beta → v1.0.0 en GitSOSInterface.tsx y borrar archivos huérfanos (Sidebar.astro, docs/preview.png).',
        'Mergear chore/post-publicacion → main, sumar tests unitarios web (eliminando any), añadir .github/workflows/ci.yml y alinear gemini-3.5-flash-lite + extensión VS Code en README.md.',
      ],
    },
  },
  {
    order: 2,
    name: 'EvenGo',
    featured: true,
    homeDifferential:
      'PWA desplegada en Vercel Serverless con Concierge IA multi-LLM (failover Gemini → Groq → estático), capa LLM FinOps en 5 niveles, ETL en vivo del GCBA y analítica climática (140 tests en CI).',
    metadata: {
      slug: 'evengo',
      category: 'Full-Stack & IA Aplicada',
      role: 'Arquitectura Serverless, Ingeniería LLM/FinOps, Desarrollo Frontend React/PWA, Integración de APIs/ETL y QA/Testing',
      status:
        'Aplicación pública en Vercel. El código y la automatización de pruebas se pueden consultar por separado.',
      statusBadge: 'Aplicación pública',
      links: {
        repoUrl: 'https://github.com/KLGomez/EvenGo',
        liveUrl: 'https://even-go.vercel.app/',
      },
    },
    cardPreview: {
      title: 'EvenGo — Smart Cultural Event Planner & Concierge IA',
      tagline:
        'PWA cultural con agente IA multi-LLM (Gemini/Groq), optimización FinOps y dashboard climático en vivo.',
      executiveSummary:
        'PWA sobre Vercel Serverless que integra datos en vivo del GCBA con un Concierge IA en streaming SSE (failover Gemini a Groq), capa FinOps en 5 niveles y analítica cultural con cruce climático Open-Meteo y exportación CSV/PDF.',
      tags: [
        'React',
        'Vercel Serverless Functions',
        'Google Gemini',
        'Groq',
        'Vitest',
      ],
      imageUrl: '/images/evengo.jpg',
      imageAlt: 'Captura de EvenGo mostrando la agenda cultural inteligente',
    },
    caseStudy: {
      contextAndProblem:
        'La oferta cultural de Buenos Aires se reparte en portales lentos y sin contexto climático ni herramientas rápidas de planificación. Por otro lado, exponer un asistente IA con tool-calling sobre infraestructura serverless gratuita suele disparar el consumo de tokens por JSONs verbosos, caer ante límites 429/503 de un solo proveedor y mostrar recomendaciones desconectadas de la navegación real de la app.',
      solutionSummary:
        'EvenGo integra en una PWA (Workbox) con React 19 y Tailwind CSS 4 tres pilares acoplados: (1) agenda cultural en vivo extraída del portal oficial Linda (GCBA) con filtrado sin latencia y planner personal persistido vía localStorage + bus de eventos; (2) Concierge IA en Server-Sent Events (SSE) con 5 herramientas ejecutables (búsqueda, clima, favoritos, itinerario e invitaciones .ics RFC 5545) y failover multi-LLM; y (3) Radar Cultural (/radar-cultural), dashboard analítico con Recharts, índice de oportunidad climática (Open-Meteo API) y exportación CSV/PDF.',
      endToEndFlow: [
        'Al montar la PWA, EventProvider renderiza datos de respaldo vigentes y consulta GET /api/events sobre Vercel Serverless Functions.',
        'El endpoint lee caché in-memory (TTL 10 min) y CDN (s-maxage=300); en miss, consulta GCBA Linda / CKAN API, limpia HTML, ajusta UTC→GMT-3 y normaliza barrios y categorías en _normalize.js.',
        'En /radar-cultural, useEventAnalytics agrega KPIs y gráficos Recharts en una pasada O(N), mientras weatherOpportunity.js clasifica eventos indoor/outdoor cruzándolos con Open-Meteo API.',
        'Al chatear con el Concierge (POST /api/chat), el backend aplica short-circuit de saludos o sliding window, ejecuta hasta 5 tool-hops sobre Google Gemini (Plan A) usando trimForLLM() y reglas climáticas deterministas, y emite SSE con failover automático a Groq (Plan B) o respuesta estática (Plan C).',
        'En el cliente, ChatBot.jsx consume el stream tolerando chunks TCP partidos, guarda favoritos/pases .ics y conecta enlaces #event-{id} a focusEventCard.js para navegar, limpiar filtros y resaltar la tarjeta destino.',
      ],
      stackDecisions: [
        {
          layer: 'Frontend & Visualización',
          technologies: [
            'JavaScript',
            'React',
            'Vite',
            'Tailwind CSS',
            'React Router',
            'Recharts',
            'PWA (Workbox)',
          ],
          rationale:
            'Exportación PDF vectorial nativa vía @media print sin librerías pesadas, sincronización intra/inter-pestaña con CustomEvent + storage y renderizado seguro con react-markdown.',
        },
        {
          layer: 'Backend Serverless & ETL',
          technologies: [
            'Node.js',
            'Vercel Serverless Functions',
            'Server-Sent Events (SSE)',
            'ETL',
            'GCBA Linda / CKAN API',
            'Open-Meteo API',
          ],
          rationale:
            'Endpoints stateless con timeouts explícitos en APIs externas, módulo _normalize.js compartido entre /api/events y el agente para garantizar paridad de IDs, y librería ics para pases RFC 5545.',
        },
        {
          layer: 'IA & FinOps',
          technologies: [
            'Google Gemini',
            'Groq',
            'LLM FinOps',
            'Prompt Engineering',
          ],
          rationale:
            'Plan A (gemini-flash-lite-latest con 5 functionDeclarations) + Plan B (llama-3.1-8b-instant en streaming); secretos aislados server-side sin prefijo VITE_.',
        },
        {
          layer: 'Calidad & CI',
          technologies: ['Vitest', 'Oxlint', 'GitHub Actions', 'CI/CD'],
          rationale:
            'Configuración dual node + jsdom con 140 tests unitarios en 9 suites (59 de SSE/FinOps, 20 de ETL GCBA), 0 warnings en Oxlint sobre 43 archivos y pipeline CI en cada push/PR.',
        },
      ],
      engineeringHighlights: [
        {
          title: 'Capa LLM FinOps en 5 niveles para agentes con tool-calling',
          problem:
            'Inyectar catálogos extensos de eventos o archivos .ics Base64 (~2–4 KB) al contexto del modelo dispara el gasto de tokens, la latencia y los errores 429/503.',
          solution:
            'trimForLLM() separa claves privadas (_fullEvents, _calendarInvite) enviadas al cliente del payload reducido al LLM; evaluateBuenosAiresRules() resuelve clima/vestimenta en Node.js; saludos iniciales hacen short-circuit a 0 tokens; el historial aplica sliding window preservando alternancia user/model y el último turno evita doble inferencia.',
          impact:
            'Menor consumo de tokens por conversación y comportamiento predecible verificado por 59 tests.',
        },
        {
          title:
            'Streaming SSE resiliente con alta disponibilidad multi-LLM (Plan A → B → C)',
          problem:
            'Depender de un solo proveedor en tier gratuito genera caídas visibles ante saturación, y los parsers de ReadableStream fallan cuando TCP fragmenta un evento JSON.',
          solution:
            'El servidor reintenta Google Gemini con backoff (600ms × intento), conmuta a Groq en streaming adaptándolo al protocolo SSE propio y degrada finalmente a evento estático (sin HTTP 500). En cliente, ChatBot.jsx decodifica con TextDecoder({ stream: true }) y buffer acumulativo sseBuffer.',
          impact:
            'Continuidad conversacional garantizada ante fallos externos o fragmentación de paquetes de red.',
        },
        {
          title:
            'Sincronización UI-Agente (focusEventCard) y analítica climática O(N)',
          problem:
            'Las tarjetas recomendadas por el chat pueden estar en otra ruta o filtradas, y los eventos gubernamentales carecen de clasificación indoor/outdoor.',
          solution:
            'focusEventCard.js normaliza targets, navega por router, limpia filtros una vez si la tarjeta no está en DOM, reintenta getElementById en [60, 160, 380] ms cancelando timers previos; mientras weatherOpportunity.js clasifica entornos por heurística Unicode NFD y useEventAnalytics agrega KPIs y gráficos en una pasada O(N).',
          impact:
            'Experiencia integrada entre recomendaciones IA y SPA sin recargas ni degradación de renders.',
        },
      ],
      learningsAndNextSteps:
        'Diseñar un agente bajo restricciones FinOps confirmó que sacar reglas deterministas del LLM y desacoplar el payload de UI del payload de inferencia mejora costo, latencia y testabilidad a la vez. Antes de exponer tráfico público sostenido corresponde restringir Access-Control-Allow-Origin y añadir rate-limiting en /api/chat, mover el caché in-memory a Redis con sincronización periódica GCBA, corregir el bug de isFree en useEventAnalytics.js (que omite "gratuito") y mergear develop hacia main.',
    },
    pendingChecklist: {
      urlsAndMetrics: [
        'Documentar métricas reales de uso o benchmarks reproducibles de reducción de tokens por trimForLLM(): [COMPLETAR MANUALMENTE].',
      ],
      visualAssets: [
        'Agregar captura o GIF corto de Radar Cultural (/radar-cultural) y Concierge IA generando pases .ics.',
      ],
      securityGitAndDocs: [
        'Restringir Access-Control-Allow-Origin en /api/chat, añadir rate-limiting, validar longitud del payload y comprobar esquema http:/https: en enlaces externos de ChatBot.jsx.',
        'Corregir bug isFree en useEventAnalytics.js (incluir "gratuito"), actualizar prompt de prueba en scripts/verify-ha-chat.js (reemplazar "hola"), unificar vite.config.js / vitest.config.js y configurar IS_REACT_ACT_ENVIRONMENT = true.',
        'Mergear develop → main, crear archivo LICENSE (MIT), actualizar .env.example y alinear README.md (140 tests en 9 suites, gemini-flash-lite-latest, Radar Cultural y _normalize.js).',
      ],
    },
  },
  {
    order: 3,
    name: 'GoGYM',
    featured: true,
    homeDifferential:
      'Control atómico anti-overbooking en MongoDB, rotación de refresh tokens con single-flight, cobros inmutables e idempotentes, check-in QR y 10 endpoints analíticos AI-ready.',
    metadata: {
      slug: 'gogym',
      category: 'Full-Stack & Operaciones',
      role: 'Arquitectura Full-Stack, Desarrollo Backend NestJS/MongoDB, Migración a Next.js App Router, Seguridad de Sesiones e Integridad Transaccional',
      status:
        'El proyecto tuvo implementaciones locales en dos gimnasios. El enlace público abre una demo SPA con datos simulados, distinta de esas instalaciones.',
      statusBadge: 'Demo pública · Datos simulados',
      links: {
        repoUrl: 'https://github.com/KLGomez/GoGYM-Demo',
        liveUrl: '[COMPLETAR MANUALMENTE]',
        demoUrl: 'https://somosgogym.netlify.app/login',
      },
    },
    cardPreview: {
      title: 'GoGYM — Plataforma Full-Stack de Gestión de Gimnasios & Control QR',
      tagline:
        'Gestión operativa de gimnasios: cupos atómicos sin overbooking, caja idempotente y check-in QR.',
      executiveSummary:
        'Plataforma Next.js y NestJS sobre MongoDB Replica Set para operar socios, clases y caja. Implementa reservas atómicas concurrentes, rotación de refresh tokens, pagos inmutables con Idempotency-Key y terminal QR con carnets PDF.',
      tags: ['Next.js', 'NestJS', 'TypeScript', 'MongoDB', 'TanStack Query'],
      imageUrl: '/images/gogym.jpg',
      imageAlt: 'Captura de la interfaz operativa del sistema de gimnasios GoGYM',
    },
    caseStudy: {
      contextAndProblem:
        'Muchos gimnasios independientes administran socios, vencimientos, cupos de clases y caja diaria en planillas desconectadas o software legado. Esto deriva en sobreventa de cupos por inscripciones simultáneas, pérdidas por cuotas vencidas sin control en recepción, exposición de datos personales en pantallas públicas y falta de trazabilidad sobre cobros y anulaciones.',
      solutionSummary:
        'GoGYM evoluciona desde una demo SPA (Vite + React Router + localStorage desplegada en Netlify) hacia una arquitectura Cliente-Servidor desacoplada en NestJS + MongoDB (Replica Set rs0) y Next.js App Router con proxy same-origin y Route Handler BFF. Ofrece portales diferenciados (admin y user), cambio obligatorio de contraseña en primer ingreso, terminal de acceso QR, carnets descargables en PDF y un backend analítico y auditable preparado para conectar un futuro asistente administrativo (GYMY AI, actualmente en etapa de especificación).',
      endToEndFlow: [
        'El usuario inicia sesión desde Next.js hacia NestJS (rewrite same-origin) obteniendo cookies HttpOnly (access_token 15 min + refresh_token 7 días) con rotación y single-flight refresh en apiClient.js.',
        'Al inscribirse a una clase, EnrollmentsService ejecuta findOneAndUpdate atómico en MongoDB ($expr: { $lt: ["$enrolled", "$capacidad"] } + $inc: { enrolled: 1 }) respaldado por índice único y compensación ante colisiones.',
        'En recepción, la terminal escanea el QR con @zxing/browser (o ingresa código alfanumérico de entropía criptográfica) vía Route Handler BFF, validando membresía e infiriendo clase por ventana horaria (Luxon) sin exponer PII completa.',
        'En caja, POST /api/v1/payments exige Idempotency-Key (TTL 24h), guarda montos en centavos enteros y renueva la membresía en transacción MongoDB, mientras AuditInterceptor registra cada mutación en audit_log (append-only) con redacción de secretos y trazabilidad manual vs. assistant.',
      ],
      stackDecisions: [
        {
          layer: 'Frontend App, Landing & Demo',
          technologies: [
            'Next.js',
            'React',
            'TypeScript',
            'JavaScript',
            'TanStack Query',
            'Tailwind CSS',
            'Cloudinary',
            'Vite',
            'React Router',
            'Formspree',
          ],
          rationale:
            'Rewrites same-origin para cookies HttpOnly, capa mappers.js para migrar desde la SPA sin reescribir todas las vistas, carga dinámica de jspdf/html2canvas en carnets y @zxing/browser para lectura QR.',
        },
        {
          layer: 'Backend Modular & Seguridad',
          technologies: [
            'Node.js',
            'NestJS',
            'REST API',
            'JWT',
            'RBAC',
            'Rate Limiting',
            'Idempotency',
            'Helmet',
            'Swagger / OpenAPI',
          ],
          rationale:
            '13 módulos con ValidationPipe estricto, ThrottlerGuard en 3 buckets, Luxon para zona horaria America/Argentina/Buenos_Aires y 10 endpoints /api/v1/analytics/* determinísticos para administración e IA.',
        },
        {
          layer: 'Persistencia & Integridad',
          technologies: ['MongoDB', 'Mongoose'],
          rationale:
            'Replica Set rs0 para transacciones multi-documento, colecciones inmutables/append-only forzadas por hooks (payments con 405 en PATCH/DELETE y audit_log protegido), virtuals e índices compuestos y TTL.',
        },
        {
          layer: 'Infraestructura & Testing',
          technologies: [
            'Docker',
            'Docker Compose',
            'Netlify',
            'Jest',
            'Vitest',
            'Supertest',
            'ESLint',
          ],
          rationale:
            'Dockerfile multi-stage no-root, docker-compose con auto-inicialización de Replica Set, seed idempotente, 19 archivos de tests unitarios + E2E con mongodb-memory-server en API y 3 suites Vitest en frontend.',
        },
      ],
      engineeringHighlights: [
        {
          title: 'Prevención atómica de overbooking concurrente en inscripciones',
          problem:
            'Las validaciones read-then-write permiten que solicitudes paralelas superen la capacidad máxima de una clase o creen inscripciones duplicadas.',
          solution:
            'EnrollmentsService.create() ejecuta un único findOneAndUpdate condicional sobre el cupo disponible con $inc: { enrolled: 1 }, reforzado por índice único compuesto { userId: 1, classId: 1 } y compensación atómica ante error E11000, validado en E2E paralelo con Promise.all.',
          impact:
            'Garantiza consistencia estricta de cupos bajo concurrencia sin requerir locks distribuidos externos.',
        },
        {
          title:
            'Sesiones HttpOnly con rotación, reuse detection y single-flight refresh',
          problem:
            'Tokens cortos en cookies HttpOnly protegen contra XSS, pero múltiples peticiones paralelas expiradas pueden disparar renovaciones simultáneas y provocar falsos rechazos.',
          solution:
            'El backend firma cada refresh_token con jti, lo guarda hasheado (SHA-256) y revoca todas las sesiones si detecta reutilización; en frontend, apiClient.js comparte una única refreshPromise para ejecutar un solo /auth/refresh y reintentar el lote completo.',
          impact:
            'Mitiga el robo de refresh tokens manteniendo renovación transparente para el usuario.',
        },
        {
          title:
            'Integridad financiera, idempotencia y auditoría transversal con redacción',
          problem:
            'Reintentos de red o dobles clics pueden duplicar cobros, la edición/borrado rompe la contabilidad y auditar manualmente en cada servicio arriesga filtrar contraseñas.',
          solution:
            'Se almacenan montos en centavos enteros (amountCents), se bloquea PATCH/DELETE (solo anulación vía /void), @Idempotent exige Idempotency-Key con hash SHA-256 (TTL 24h) y AuditInterceptor redacta 10 claves sensibles antes de insertar en audit_log.',
          impact:
            'Libro contable auditable, prevención de cobros duplicados y trazabilidad limpia lista para agentes IA.',
        },
      ],
      learningsAndNextSteps:
        'La migración incremental a Next.js y NestJS permitió desacoplar la interfaz del backend y probar concurrencia. Los próximos pasos son reforzar la autorización del lado del servidor, la consistencia transaccional y las pruebas de integridad.',
    },
    pendingChecklist: {
      urlsAndMetrics: [
        'Completar liveUrl de GoGYM-Project (Next.js) y GoGYM-API (NestJS): [COMPLETAR MANUALMENTE].',
        'Completar métricas reales de adopción o confirmar si los números comerciales de Landing son ilustrativos: [COMPLETAR MANUALMENTE].',
      ],
      visualAssets: [
        'Capturas o GIF del escáner QR en vivo (CheckInPage) y carnet QR exportado a PDF.',
      ],
      securityGitAndDocs: [
        'Antes de ampliar el despliegue: reforzar la autorización del lado del servidor y administrar las credenciales fuera del código.',
        'Implementar claim atómico in_progress en IdempotencyInterceptor, restringir fallback no-transaccional en payments.service.ts y migrar @nestjs/throttler a Redis.',
        'Corregir CameraUploader.jsx (import.meta.env.VITE_* → process.env.NEXT_PUBLIC_*) y unificar Dockerfile (dist/src/main vs dist/main).',
        'Commitear/limpiar 3 modificados en GoGYM-API, mergear feat/initial-api y feat/api-integration a main, aclarar typo GoGYM-langing.git, sincronizar ambos READMEs (puerto 4000, TanStack Query, Vitest) y añadir CI en GitHub Actions.',
      ],
    },
  },
  {
    order: 4,
    name: 'CodeScribe AI',
    featured: true,
    homeDifferential:
      'Pipeline asíncrono NestJS + BullMQ/Redis fail-closed y grafo adaptativo Map-Reduce en LangGraph + Google Gemini con defensa en 4 capas anti-prompt-injection/XSS y 235+ tests en CI.',
    metadata: {
      slug: 'codescribe-ai',
      category: 'IA & Sistemas Distribuidos',
      role: 'Arquitectura de Microservicios, Desarrollo Full-Stack TypeScript/Python, Ingeniería de IA/LangGraph y DevSecOps',
      status:
        'Versión de prueba con código público. El modo de demostración es local; no hay una URL pública enlazada.',
      statusBadge: 'Versión de prueba · Código público',
      links: {
        repoUrl: 'https://github.com/KLGomez/CodeScribeAI-back',
        additionalRepos: [
          {
            label: 'Frontend (SPA)',
            url: 'https://github.com/KLGomez/CodeScribeAI-front',
          },
          {
            label: 'Motor IA (LangGraph)',
            url: 'https://github.com/KLGomez/CodeScribeAI-motor-ai',
          },
          {
            label: 'Umbrella / Infraestructura',
            url: '[COMPLETAR MANUALMENTE]',
          },
        ],
        liveUrl: '[COMPLETAR MANUALMENTE]',
      },
    },
    cardPreview: {
      title: 'CodeScribe AI — Plataforma de Documentación Arquitectónica con IA',
      tagline:
        'Convierte repositorios GitHub en arquitectura y diagramas Mermaid con LangGraph y Gemini.',
      executiveSummary:
        'Análisis asíncrono de repositorios con NestJS, BullMQ y LangGraph (Map-Reduce) sobre Google Gemini. Genera documentación arquitectónica y diagramas Mermaid con streaming SSE, defensa anti-XSS en 4 capas y cuotas fail-closed en Redis.',
      tags: ['TypeScript', 'NestJS', 'Python', 'LangGraph', 'Google Gemini'],
    },
    caseStudy: {
      contextAndProblem:
        'Los equipos de ingeniería suelen carecer de documentación arquitectónica actualizada porque redactarla compite con el delivery de producto, mientras que los generadores simples con LLMs solo transcriben código. Llevar esta solución a una plataforma pública exige evitar timeouts HTTP en repositorios extensos, controlar cuotas y costos de tokens del LLM, y proteger al sistema frente a prompt injection y XSS ocultos en código fuente de terceros.',
      solutionSummary:
        'CodeScribe AI transforma cualquier repositorio público de GitHub en una guía técnica estructurada en 6 secciones orientadas al comportamiento —con diagramas Mermaid interactivos y exportación a Markdown, PDF o Notion— sobre tres microservicios desacoplados (React + NestJS + FastAPI/LangGraph) contenerizados con Docker en imágenes multi-stage no-root y redes aisladas. Incluye un modo /demo curado de costo cero.',
      endToEndFlow: [
        'El usuario se autentica con OAuth 2.0 de GitHub (scopes mínimos de perfil), protección CSRF double-submit y canje atómico de código de un solo uso vía Redis (GETDEL).',
        'Al enviar una URL pública de GitHub, NestJS valida kill-switch, idempotencia de jobs activos y cuotas diarias/mensuales en Redis (fail-closed), persiste el job en MongoDB y lo encola en BullMQ.',
        'El frontend abre un stream Server-Sent Events (SSE) autenticado por cabecera Authorization: Bearer (@microsoft/fetch-event-source) para seguir el avance por etapas.',
        'El worker de BullMQ llama al motor FastAPI mediante un canal autenticado entre servicios.',
        'LangGraph ingesta el árbol mediante GitHub API (Git Trees), filtra secretos/binarios, elige síntesis directa o Map-Reduce paralelo con Send() sobre Google Gemini, sanitiza y autovalida la estructura.',
        'NestJS guarda el documento en MongoDB y emite el evento terminal por SSE hacia el visor modular del navegador, que renderiza Markdown y SVG sanitizados con DOMPurify.',
      ],
      stackDecisions: [
        {
          layer: 'Frontend',
          technologies: [
            'React',
            'TypeScript',
            'Vite',
            'Tailwind CSS',
            'React Router',
            'TanStack Query',
            'Zustand',
            'Mermaid',
            'DOMPurify',
          ],
          rationale:
            'Code splitting con React.lazy, separación entre estado UI (Zustand) y servidor (TanStack Query), reintentos ante cold starts (502/503) y renderizado SVG en securityLevel strict.',
        },
        {
          layer: 'Backend & Colas',
          technologies: [
            'Node.js',
            'NestJS',
            'BullMQ',
            'RxJS',
            'MongoDB',
            'Mongoose',
            'Redis',
            'Server-Sent Events (SSE)',
            'Notion API',
          ],
          rationale:
            'Procesamiento asíncrono persistente (concurrency: 3, lockDuration: 180s), recuperación de jobs colgados al arranque, AES-256-GCM en reposo y exportación paginada a Notion API con backoff.',
        },
        {
          layer: 'IA & Procesamiento',
          technologies: [
            'Python',
            'FastAPI',
            'LangGraph',
            'LangChain',
            'Google Gemini',
            'GitHub API',
            'LLM FinOps',
          ],
          rationale:
            'StateGraph con control por asyncio.Semaphore, cascada de modelos (gemini-3.8-flash → 3.6-flash → 3.5-flash-lite) y filtrado preventivo de archivos sensibles (.env, *.pem, *.key).',
        },
        {
          layer: 'Cloud, Seguridad & Testing',
          technologies: [
            'Docker',
            'Docker Compose',
            'Cloudflare Pages',
            'Vercel',
            'Render',
            'GitHub Actions',
            'CI/CD',
            'OAuth 2.0',
            'JWT',
            'AES-256-GCM',
            'CSP',
            'Vitest',
            'Supertest',
            'Pytest',
            'Oxlint',
            'Ruff',
          ],
          rationale:
            'Imágenes no-root aisladas, blueprints para stack $0.00/mes, auditoría bloqueante de dependencias en CI y 235+ pruebas automatizadas (40 frontend, 117 unit + 6 E2E backend, 72+ motor IA).',
        },
      ],
      engineeringHighlights: [
        {
          title: 'Orquestación adaptativa Map-Reduce y autovalidación en LangGraph',
          problem:
            'Analizar repositorios medianos o grandes en una sola llamada desbordaba el contexto y la cuota gratuita del LLM, generando secciones incompletas o diagramas Mermaid rotos.',
          solution:
            'Se modeló un StateGraph de 6 nodos donde select_files_node evalúa el tamaño real (> 20 archivos o > 80.000 caracteres): si cabe sintetiza directo; si lo supera, plan_groups_node divide por módulos (hasta 6 grupos) y Send() ejecuta resúmenes paralelos antes de reducir en compose_node, seguido de validate_node con hasta 2 reintentos de autocorrección.',
          impact:
            'Latencia y consumo de tokens predecibles sobre repositorios heterogéneos y garantía estructural de 6 secciones y diagramas Mermaid válidos.',
        },
        {
          title: 'Defensa en profundidad en 4 capas contra Prompt Injection y XSS',
          problem:
            'Un repositorio público malicioso puede ocultar instrucciones en comentarios o README.md para inducir al LLM a emitir etiquetas peligrosas, eventos inline o URLs javascript:.',
          solution:
            'Se aisló cada archivo en delimitadores <untrusted_repo_file> bajo reglas estrictas de SYSTEM_PROMPT, se aplicó sanitize_llm_markdown() en Python, se configuró Mermaid en securityLevel strict + DOMPurify sobre el SVG final en React y se impuso CSP estricta sin unsafe-inline.',
          impact:
            'Mitiga ataques de XSS almacenado y exfiltración de datos al analizar código fuente externo no confiable.',
        },
        {
          title:
            'Gobernanza FinOps fail-closed, resiliencia de colas y OAuth 2.0 endurecido',
          problem:
            'Prevenir el desvío de cuotas gratuitas, fugas de tokens en URLs o base de datos y caídas ante fallos transitorios de LLM o reinicios de worker.',
          solution:
            'Redis opera fail-closed en producción (503 si cae), OAuth usa cookie HttpOnly + GETDEL atómico sin JWT en query strings, los tokens se cifran con AES-256-GCM en MongoDB y BullMQ distingue errores 4xx (UnrecoverableError) de fallos transitorios con backoff exponencial.',
          impact:
            'Operación auditable bajo presupuesto controlado, sin fugas de credenciales ni jobs huérfanos.',
        },
      ],
      learningsAndNextSteps:
        'Llevar un producto con IA más allá del prototipo demostró que la complejidad real radica en tratar el código analizado como entrada hostil, modelar máquinas de estado recuperables y fijar límites presupuestarios estrictos desde el inicio. Los próximos pasos tras cerrar release/ola-0-1 incluyen añadir caché por (repoUrl, commitSha), paralelizar la descarga de blobs de GitHub API con httpx.AsyncClient y completar el despliegue público en staging/producción.',
    },
    pendingChecklist: {
      urlsAndMetrics: [
        'Publicar y enlazar el repositorio Umbrella (CodeScribeAI-umbrella): [COMPLETAR MANUALMENTE].',
        'Desplegar /demo y completar liveUrl (Cloudflare Pages / Vercel + Render + MongoDB Atlas + Redis): [COMPLETAR MANUALMENTE].',
        'Documentar métricas reales de uso post-lanzamiento: [COMPLETAR MANUALMENTE].',
      ],
      visualAssets: [
        'Screenshot o GIF (10–15 s) del progreso SSE en Dashboard, /demo y visor Mermaid en modo oscuro para public/images/.',
      ],
      securityGitAndDocs: [
        'Mergear la rama release/ola-0-1 → main en los 3 repositorios (render.yaml apunta a main).',
        'Resolver archivos untracked en frontend (amplify.jsonc y customHttp.yml) y eliminar dependencias sin uso en package.json.',
        'Corregir en README.md raíz el enlace local file:/// roto hacia ./DEPLOY.md, generalizar "(Kathy)" en DEPLOY.md y alinear documentador-ai-service/README.md con el contrato real ("markdown", "tokensUsed", etc.).',
      ],
    },
  },
  {
    order: 5,
    name: 'Medora',
    featured: false,
    homeDifferential:
      'Ecosistema clínico políglota (Next.js, NestJS, FastAPI) con agenda SSE, confirmaciones .ics + fallback automático WhatsApp/Web Push, subida a R2/S3 y copiloto CORA en solo lectura.',
    metadata: {
      slug: 'medora',
      category: 'Full-Stack & IA Aplicada',
      role: 'Arquitectura Full-Stack Políglota, Desarrollo Backend NestJS/FastAPI, Frontend Mobile-First y Diseño de Copiloto IA',
      status:
        'Una versión se implementó en un consultorio. La arquitectura de este caso incluye una iteración posterior que sigue en revisión técnica; no hay demo pública.',
      statusBadge: 'Caso de cliente · Revisión técnica',
      links: {
        repoUrl: 'https://github.com/KLGomez/Medora-front',
        liveUrl: '[COMPLETAR MANUALMENTE]',
      },
    },
    cardPreview: {
      title: 'Medora — Plataforma Clínica Mobile-First & Copiloto CORA AI',
      tagline:
        'Gestión clínica con agenda SSE, contingencia automática por WhatsApp y copiloto IA en solo lectura.',
      executiveSummary:
        'Ecosistema clínico políglota (Next.js, NestJS, FastAPI) sobre MongoDB. Automatiza confirmaciones .ics con fallback WhatsApp/Web Push, digitaliza estudios directo a Cloudflare R2/AWS S3 e integra a CORA, copiloto IA con Google Gemini.',
      tags: ['Next.js', 'NestJS', 'FastAPI', 'MongoDB', 'Google Gemini'],
    },
    caseStudy: {
      contextAndProblem:
        'Los consultorios médicos independientes operan frecuentemente con agendas desconectadas, archivos físicos y envíos de correo sin trazabilidad: cuando una confirmación rebota, el profesional no recibe aviso y aumenta el ausentismo. Además, buscar antecedentes clínicos y redactar evoluciones durante la consulta consume minutos valiosos frente al paciente.',
      solutionSummary:
        'Medora unifica la operación clínica en una interfaz Mobile-First con manifiesto PWA (Next.js + React + TanStack Query), respaldada por un núcleo transaccional y gateway en NestJS sobre MongoDB y un microservicio independiente de IA clínica (CORA) en Python/FastAPI conectado en solo lectura mediante Motor e inferencia directa con Google Gemini (google-genai). Centraliza agenda reactiva, directorio con alertas de alergias, historia clínica, captura de estudios desde cámara móvil hacia Object Storage y recordatorios multicanal con contingencia automática.',
      endToEndFlow: [
        'El médico agenda un turno en Next.js; NestJS lo guarda en MongoDB y despacha en segundo plano un correo vía Resend con adjunto RFC 5545 (.ics, doble alarma 24h y 2h) etiquetado con appointment_id.',
        'Los eventos de entrega, apertura o rebote ingresan por Webhooks (Svix); si ocurre email.bounced, NestJS dispara alerta Web Push (VAPID) al médico, reenvía por WhatsApp vía Evolution API y emite un evento SSE (RxJS) para invalidar la caché de TanStack Query.',
        'Para digitalizar estudios desde el móvil, la app solicita una Presigned PUT URL (300s) a NestJS, sube el binario directo a Cloudflare R2 / AWS S3 y persiste solo los metadatos en MongoDB.',
        'Para consultas clínicas o borradores de notas, NestJS autentica al profesional y delega la solicitud a CORA. El copiloto usa el contexto autorizado en solo lectura y devuelve un borrador que el profesional puede revisar.',
      ],
      stackDecisions: [
        {
          layer: 'Frontend Mobile-First',
          technologies: [
            'TypeScript',
            'Next.js',
            'React',
            'TanStack Query',
            'Tailwind CSS',
          ],
          rationale:
            'Manifiesto PWA instalable, captura nativa HTML5 con cámara trasera (capture="environment"), EventSource con cookies HttpOnly y parser CoraMessageRenderer para tarjetas clínicas y borradores SOAP.',
        },
        {
          layer: 'Backend & Mensajería',
          technologies: [
            'Node.js',
            'NestJS',
            'MongoDB',
            'Mongoose',
            'RxJS',
            'Server-Sent Events (SSE)',
            'Resend',
            'Webhooks (Svix)',
            'Evolution API (WhatsApp)',
            'Web Push (VAPID)',
            'Cloudflare R2',
            'AWS S3',
          ],
          rationale:
            'Guard global default-deny (JwtAuthGuard), firma de URLs prefirmadas con AWS SDK v3 y bus RxJS para sincronizar estado de agenda y entregabilidad en tiempo real.',
        },
        {
          layer: 'Microservicio IA (CORA)',
          technologies: [
            'Python',
            'FastAPI',
            'Motor',
            'Google Gemini',
            'RAG',
            'Prompt Engineering',
          ],
          rationale:
            'Consultas asíncronas de solo lectura sobre MongoDB previas a la llamada a gemini-3.8-flash vía SDK oficial google-genai (temperature=0.2) con cadena de fallback en 3 niveles (langchain figura en requirements.txt pero no se usa en runtime).',
        },
        {
          layer: 'Infraestructura & Calidad',
          technologies: [
            'Docker',
            'Docker Compose',
            'Vercel',
            'JWT',
            'Vitest',
            'Supertest',
            'Oxlint',
            'ESLint',
          ],
          rationale:
            'Orquestación local de MongoDB 7, Evolution API y CORA, combinada con conexión lazy de Motor y VercelPathRewriteMiddleware ASGI para correr en Vercel Serverless.',
        },
      ],
      engineeringHighlights: [
        {
          title:
            'Pipeline de confirmaciones multicanal reactivo con contingencia automática',
          problem:
            'Los rebotes de correo pasan desapercibidos hasta que el paciente se ausenta, y el polling frecuente desde la agenda sobrecarga cliente y servidor.',
          solution:
            'Se etiquetó cada envío Resend (.ics RFC 5545) con appointment_id; al recibir email.bounced por webhook Svix, NestJS dispara Web Push (VAPID), envía fallback vía Evolution API (WhatsApp) y emite por RxJS Subject hacia GET /appointments/stream invalidando TanStack Query.',
          impact:
            'Detección y mitigación automática de rebotes sin intervención manual y agenda actualizada al instante en pantalla.',
        },
        {
          title: 'Digitalización móvil zero-proxy hacia Cloudflare R2 / AWS S3',
          problem:
            'Enviar fotografías de alta resolución o PDFs clínicos desde celulares a través de NestJS consume memoria, ancho de banda y expone a timeouts.',
          solution:
            'CameraUploadModal.tsx solicita una Presigned PUT URL (TTL 300s) con clave particionada patients/{patientId}/..., sube el binario directamente al bucket R2/S3 mediante PUT y registra los metadatos finales en MongoDB.',
          impact:
            'Escala el almacenamiento de archivos pesados sin sobrecargar al servidor de aplicación.',
        },
        {
          title:
            'Copiloto clínico en solo lectura, UI generativa y portabilidad Docker/Serverless',
          problem:
            'Evitar alucinaciones clínicas o indisponibilidad ante caídas del LLM, y resolver los fallos de FastAPI + Motor en Vercel Serverless por cold starts y rutas /api/index.py.',
          solution:
            'Se aplicó temperature=0.2 con regla explícita anti-invención, degradación en 3 niveles (Gemini → motor local Python → respuesta NestJS), CoraMessageRenderer para pasar borradores SOAP al modal en 1 clic, e inicialización lazy de Motor más VercelPathRewriteMiddleware en FastAPI.',
          impact:
            'Asistente clínico resiliente, accionable en consulta y desplegable indistintamente en Docker o Vercel.',
        },
      ],
      learningsAndNextSteps:
        'Separar el núcleo transaccional en NestJS del servicio de IA en FastAPI facilitó aislar dependencias Python y diseñar fallbacks independientes, dejando claros los pasos previos a admitir datos clínicos reales: habilitar streaming SSE real pass-through en el gateway NestJS (evitando el buffering con response.text()), verificar Svix con req.rawBody en modo fail-closed, eliminar secretos fallback de desarrollo, aplicar aislamiento multi-tenant por doctorId (prevención de IDOR), migrar el bus SSE a Redis Pub/Sub y reemplazar los tests scaffold iniciales por cobertura unitaria/E2E real.',
    },
    pendingChecklist: {
      urlsAndMetrics: [
        'Desplegar y completar liveUrl (Next.js, NestJS y cora-service) y métricas reales si aplica: [COMPLETAR MANUALMENTE].',
      ],
      visualAssets: [
        'Screenshot o GIF de la agenda diaria reactiva (SSE), CoraSheet y modal de captura con cámara para public/images/.',
      ],
      securityGitAndDocs: [
        'Antes de ampliar el despliegue: revisar la configuración de producción y gestionar credenciales mediante un almacén de secretos, sin valores predeterminados.',
        'Corregir WebhooksController para validar req.rawBody en Svix (fail-closed), persistir whatsappFallback con idempotencia por svix-id, fallar si falla el PUT a R2/S3 y filtrar rutas clínicas por doctorId.',
        'Alinear whatsappStatus?.state en settings/page.tsx, añadir /public/icon.png y /public/apple-icon.png, alinear AppointmentStatus y seed, y quitar langchain sin uso en requirements.txt.',
        'Limpiar/commitear 9 modificados + 2 untracked del repo raíz, corregir links file:/// en README.md, alinear puertos (27017 vs 27018, 8005 vs 8000), aclarar estado de Service Worker y licencia, reemplazar tests scaffold ("Hello World!") y añadir CI en GitHub Actions.',
      ],
    },
  },
  {
    order: 6,
    name: 'PresupuestApp',
    featured: false,
    homeDifferential: 'Dos personas pueden registrar compras distintas del mismo mes y conservar ambas al recuperar la conexión.',
    metadata: {
      slug: 'presupuestapp',
      category: 'Full-Stack & IA Aplicada',
      role: 'Desarrollo full-stack, sincronización de datos e integración de IA',
      status: 'PWA de presupuesto familiar con borradores locales y fusión automática de cambios',
      statusBadge: '68 pruebas superadas',
      links: {
        repoUrl: 'https://github.com/KLGomez/presupuest-app',
        liveUrl: 'https://planner-presupuestapp.vercel.app/',
      },
    },
    cardPreview: {
      title: 'PresupuestApp — Presupuestos personales y familiares',
      tagline: 'Registrá gastos sin conexión y reuní las compras de varios dispositivos en un presupuesto familiar.',
      executiveSummary:
        'La app combina gastos independientes, señala ediciones incompatibles y sincroniza solo las entradas modificadas cuando el espacio de Supabase admite Delta Sync.',
      tags: ['React', 'Supabase', 'PostgreSQL', 'TypeScript', 'Google Gemini'],
    },
    caseStudy: {
      contextAndProblem:
        'Una persona anota la compra del supermercado sin conexión y otra registra el pago de la luz. Como ambos gastos pertenecen al mismo mes, antes la familia tenía que resolver manualmente un conflicto entre dos compras independientes.',
      solutionSummary:
        'Implementé en TypeScript una fusión de tres vías que compara la última versión compartida con los cambios locales y remotos. Conserva ambas compras y pide una revisión si dos personas asignan importes distintos al mismo gasto.',
      endToEndFlow: [
        'La persona carga un gasto a mano o escribe «Gasté $35.000 en el supermercado con Visa en tres cuotas».',
        'Si usa el asistente, una función de Python valida la sesión y la cuota de uso. Gemini interpreta el texto y Pydantic valida los campos que la persona revisa antes de guardar.',
        'Al confirmar la compra, el motor financiero actualiza el saldo y los totales por categoría en el navegador.',
        'El dispositivo guarda un borrador. Al recuperar la conexión, la app compara las versiones y combina los cambios compatibles antes de enviarlos a Supabase.',
      ],
      stackDecisions: [
        {
          layer: 'Interfaz y cálculo',
          technologies: ['React 19', 'TypeScript', 'Context API', 'Vite', 'Workbox'],
          rationale: 'Separé el estado, las acciones y las preferencias de interfaz en tres contextos de React. Organicé la sesión, los espacios, las invitaciones y la sincronización en hooks independientes.',
        },
        {
          layer: 'Datos compartidos',
          technologies: ['localStorage', 'Supabase', 'PostgreSQL'],
          rationale: 'Supabase Realtime avisa cuando cambia la revisión si está habilitado. Una consulta cada 30 segundos sirve de respaldo. Las políticas de PostgreSQL restringen el acceso por espacio.',
        },
        {
          layer: 'Asistente y recordatorios',
          technologies: ['Vercel', 'Python', 'LangChain', 'Gemini', 'Node.js', 'Brevo'],
          rationale: 'Las funciones de servidor controlan el consumo de IA y envían recordatorios de vencimientos por correo.',
        },
      ],
      engineeringHighlights: [
        {
          title: 'Cómo se combinan dos compras independientes',
          problem: 'Dos dispositivos pueden partir del mismo presupuesto y guardar cambios distintos.',
          solution: 'La fusión de tres vías identifica cada gasto por su ID y verifica los vínculos entre pagos y vencimientos.',
          impact: 'Las dos compras se conservan. Si alguien elimina un gasto mientras otra persona lo edita, la app pide una revisión.',
        },
        {
          title: 'Delta Sync por clave de almacenamiento',
          problem: 'Antes, editar un solo mes implicaba enviar todo el historial.',
          solution: 'La migración de PostgreSQL guarda cada clave en planner_space_entries. El cliente usa read_space_delta y sync_space_entries cuando están disponibles y recurre a la API anterior si faltan.',
          impact: 'Una prueba con más de 4 MB de historial verifica el límite de 500 KB por entrada. Otra comprueba que solo se envíe el mes editado.',
        },
        {
          title: 'Pruebas de las reglas financieras',
          problem: 'Una actualización fallida de categorías o tarjetas puede dejar varios meses con datos inconsistentes.',
          solution: 'Extraje las reglas a funciones tipadas, validé la versión antes de escribir y añadí una reversión si falla la actualización.',
          impact: 'Las 68 pruebas pasaron en local, incluidas las de permisos, historial de versiones y vencimientos en PGlite.',
        },
      ],
      learningsAndNextSteps:
        'La app combina los cambios gasto por gasto y transfiere los datos por clave, que puede representar un mes completo. El próximo paso es medir el volumen transferido y la frecuencia de revisiones manuales en espacios compartidos.',
    },
    pendingChecklist: {
      urlsAndMetrics: [],
      visualAssets: [],
      securityGitAndDocs: [],
    },
  },
];

// ============================================================================
// Helpers y Constantes Derivadas para UI (Filtros y Rutas Dinámicas)
// ============================================================================

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  'DevTools & IA Aplicada',
  'Full-Stack & IA Aplicada',
  'Full-Stack & Operaciones',
  'IA & Sistemas Distribuidos',
];

export const ALL_PROJECT_TAGS: readonly string[] = Array.from(
  new Set(projectsData.flatMap((project) => project.cardPreview.tags)),
);

export function getFeaturedProjects(): ProjectData[] {
  return projectsData.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projectsData.find((project) => project.metadata.slug === slug);
}

/**
 * Filtra placeholders `[COMPLETAR MANUALMENTE]` para que ningún componente
 * renderice enlaces rotos hacia rutas inexistentes.
 */
export function isValidExternalUrl(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.includes('[COMPLETAR MANUALMENTE]')) return false;
  return trimmed.startsWith('http://') || trimmed.startsWith('https://');
}

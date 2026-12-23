import { caseOverviews } from './case-overviews';
import {
  profileData,
  projectsData,
  type ProfileData,
  type ProjectCategory,
  type ProjectData,
} from '@/data/portfolio.data';
import type { Locale } from '@/lib/locale';

export interface UiCopy {
  pageTitle: string;
  skipToContent: string;
  navAria: string;
  mobileNavAria: string;
  nav: {
    projects: string;
    stack: string;
    about: string;
    contact: string;
  };
  cvDownloadLabel: string;
  cvDownloadMobileLabel: string;
  cvDownloadName: string;
  themeToDark: string;
  themeToLight: string;
  menuOpen: string;
  menuClose: string;
  hero: {
    specializationsAria: string;
    profilesAria: string;
    tiloStageAria: string;
    tiloSvgAlt: string;
    tiloButton: string;
    tiloGreeting: string;
  };
  proofBarAria: string;
  projects: {
    title: string;
    subtitle: string;
    filterCategoryAria: string;
    filterTechLabel: string;
    filterTechAria: string;
    allCategories: string;
    allTechs: string;
    clearFilters: string;
    showingCount: (visible: number, total: number) => string;
    emptyTitle: string;
    emptyCta: string;
    caseStudyBtn: string;
    liveBtn: string;
    demoBtn: string;
    marketplaceBtn: string;
    githubBtn: string;
    categoryLabels: Record<ProjectCategory, string>;
  };
  stack: {
    title: string;
    subtitle: string;
  };
  about: {
    title: string;
    focusCardTitle: string;
    focusCardBody: string;
    certificationsTitle: string;
    verifyCredly: string;
    educationTitle: string;
  };
  contact: {
    title: string;
    subtitle: string;
    copyEmail: string;
    copiedEmail: string;
    copiedStatus: string;
    cvEs: string;
    cvEn: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    formSubmit: string;
    formSubmitting: string;
    formSuccess: string;
    formError: (email: string) => string;
  };
  footer: {
    cvEs: string;
    cvEn: string;
  };
  projectDetail: {
    backToProjects: string;
    roleLabel: string;
    statusLabel: string;
    openLive: string;
    openDemo: string;
    marketplace: string;
    mainRepo: string;
    sec1: string;
    sec2: string;
    endToEndFlow: string;
    sec3: string;
    sec4: string;
    problemLabel: string;
    solutionLabel: string;
    impactLabel: string;
    sec5: string;
    prevLabel: string;
    nextLabel: string;
    ctaTitle: (name: string) => string;
    ctaBody: string;
    ctaBtn: string;
  };
  notFound: {
    badge: string;
    title: string;
    body: string;
    backHome: string;
  };
}

export const UI_COPY: Record<Locale, UiCopy> = {
  es: {
    pageTitle: 'Katherine Lujan Gomez · Software & Applied AI Developer',
    skipToContent: 'Saltar al contenido principal',
    navAria: 'Navegación principal',
    mobileNavAria: 'Navegación móvil',
    nav: {
      projects: 'Proyectos',
      stack: 'Stack & Arquitectura',
      about: 'Sobre mí',
      contact: 'Contacto',
    },
    cvDownloadLabel: 'Descargar CV',
    cvDownloadMobileLabel: 'Descargar CV (ES)',
    cvDownloadName: 'CV_Katherine_Gomez.pdf',
    themeToDark: 'Cambiar a modo oscuro',
    themeToLight: 'Cambiar a modo claro',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    hero: {
      specializationsAria: 'Especializaciones principales',
      profilesAria: 'Perfiles y contacto directo',
      tiloStageAria:
        'Escena interactiva 3D de Tilo. Usa el cursor o las flechas del teclado para mover la mirada y la tecla Inicio para centrar.',
      tiloSvgAlt: 'Ilustración estática de Tilo en cerámica crema y cobre',
      tiloButton: 'Saludar a Tilo',
      tiloGreeting: 'Hola. Ya tienes toda mi atención.',
    },
    proofBarAria: 'Indicadores clave verificables',
    projects: {
      title: 'Proyectos y Casos de Estudio',
      subtitle:
        'Casos de software e IA aplicada. Cada uno muestra mi aporte y qué podés verificar.',
      filterCategoryAria: 'Filtrar por categoría',
      filterTechLabel: 'Filtrar por tecnología clave',
      filterTechAria: 'Filtrar por tecnología',
      allCategories: 'Todos',
      allTechs: 'Todas',
      clearFilters: 'Limpiar filtros',
      showingCount: (visible, total) =>
        `Mostrando ${visible} de ${total} proyectos unificados`,
      emptyTitle: 'No hay proyectos que coincidan con la combinación seleccionada.',
      emptyCta: 'Ver todos los proyectos',
      caseStudyBtn: 'Caso de estudio',
      liveBtn: 'Ver en vivo',
      demoBtn: 'Demo en vivo',
      marketplaceBtn: 'VS Code Marketplace',
      githubBtn: 'GitHub',
      categoryLabels: {
        'DevTools & IA Aplicada': 'DevTools & IA Aplicada',
        'Full-Stack & IA Aplicada': 'Full-Stack & IA Aplicada',
        'Full-Stack & Operaciones': 'Full-Stack & Operaciones',
        'IA & Sistemas Distribuidos': 'IA & Sistemas Distribuidos',
      },
    },
    stack: {
      title: 'Stack & Arquitectura',
      subtitle:
        'Cuatro pilares de ingeniería respaldados por los proyectos y la matriz completa de tecnologías agrupadas por dominio.',
    },
    about: {
      title: 'Sobre mí',
      focusCardTitle: 'Idiomas & Foco Actual',
      focusCardBody:
        'Busco integrarme a un equipo de ingeniería o producto donde aportar desde el día uno en backend modular, sistemas full-stack y features con LLMs bajo control de seguridad y costos.',
      certificationsTitle: 'Certificaciones',
      verifyCredly: 'Verificar en Credly',
      educationTitle: 'Formación Académica',
    },
    contact: {
      title: 'Hablemos',
      subtitle:
        'Disponible para posiciones Full-Stack & Applied AI Engineer en Buenos Aires (CABA/AMBA) y remoto LATAM.',
      copyEmail: 'Copiar correo',
      copiedEmail: '¡Correo copiado!',
      copiedStatus: 'Dirección copiada al portapapeles.',
      cvEs: 'CV Español',
      cvEn: 'CV English',
      formName: 'Nombre',
      formEmail: 'Correo',
      formMessage: 'Mensaje',
      formSubmit: 'Enviar mensaje',
      formSubmitting: 'Enviando…',
      formSuccess: '¡Gracias! Recibí tu mensaje y respondo a la brevedad.',
      formError: (email) => `No se pudo enviar. Escribime a ${email}`,
    },
    footer: {
      cvEs: 'CV ES',
      cvEn: 'CV EN',
    },
    projectDetail: {
      backToProjects: 'Volver a proyectos',
      roleLabel: 'Rol',
      statusLabel: 'Estado del sistema',
      openLive: 'Abrir aplicación en vivo',
      openDemo: 'Abrir demo interactiva',
      marketplace: 'VS Code Marketplace',
      mainRepo: 'Repositorio principal',
      sec1: '1. Contexto y Problema',
      sec2: '2. Solución y Arquitectura',
      endToEndFlow: 'Flujo End-to-End',
      sec3: '3. Stack Tecnológico y Decisiones Clave',
      sec4: '4. Desafíos Técnicos Resueltos',
      problemLabel: 'Problema',
      solutionLabel: 'Solución',
      impactLabel: 'Impacto',
      sec5: '5. Aprendizajes y Próximos Pasos',
      prevLabel: 'Anterior',
      nextLabel: 'Siguiente',
      ctaTitle: (name) => `¿Querés profundizar en la arquitectura de ${name}?`,
      ctaBody:
        'Hablemos sobre decisiones técnicas, trade-offs o disponibilidad para tu equipo.',
      ctaBtn: 'Ir a contacto',
    },
    notFound: {
      badge: '404 · Ruta no encontrada',
      title: 'Este proyecto o sección no existe.',
      body: 'Volvé al inicio para explorar los casos de estudio o ponerte en contacto.',
      backHome: 'Volver al inicio',
    },
  },
  en: {
    pageTitle: 'Katherine Lujan Gomez · Software & Applied AI Developer',
    skipToContent: 'Skip to main content',
    navAria: 'Main navigation',
    mobileNavAria: 'Mobile navigation',
    nav: {
      projects: 'Projects',
      stack: 'Stack & Architecture',
      about: 'About me',
      contact: 'Contact',
    },
    cvDownloadLabel: 'Download Resume',
    cvDownloadMobileLabel: 'Download Resume (EN)',
    cvDownloadName: 'CV_Katherine_Gomez_en.pdf',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    hero: {
      specializationsAria: 'Core specializations',
      profilesAria: 'Profiles and direct contact',
      tiloStageAria:
        'Interactive 3D scene of Tilo. Use your pointer or arrow keys to look around, and Home to reset.',
      tiloSvgAlt: 'Static illustration of Tilo in cream ceramic and copper',
      tiloButton: 'Say hi to Tilo',
      tiloGreeting: 'Hi. You have my full attention.',
    },
    proofBarAria: 'Verifiable impact indicators',
    projects: {
      title: 'Projects & Case Studies',
      subtitle:
        'Software and applied AI case studies. Each one shows my contribution and what you can verify.',
      filterCategoryAria: 'Filter by category',
      filterTechLabel: 'Filter by key technology',
      filterTechAria: 'Filter by technology',
      allCategories: 'All',
      allTechs: 'All',
      clearFilters: 'Clear filters',
      showingCount: (visible, total) =>
        `Showing ${visible} of ${total} unified projects`,
      emptyTitle: 'No projects match the selected filter combination.',
      emptyCta: 'Show all projects',
      caseStudyBtn: 'Case study',
      liveBtn: 'Live app',
      demoBtn: 'Live demo',
      marketplaceBtn: 'VS Code Marketplace',
      githubBtn: 'GitHub',
      categoryLabels: {
        'DevTools & IA Aplicada': 'DevTools & Applied AI',
        'Full-Stack & IA Aplicada': 'Full-Stack & Applied AI',
        'Full-Stack & Operaciones': 'Full-Stack & Operations',
        'IA & Sistemas Distribuidos': 'AI & Distributed Systems',
      },
    },
    stack: {
      title: 'Stack & Architecture',
      subtitle:
        'Four engineering pillars backed by shipped systems and the complete technology matrix grouped by domain.',
    },
    about: {
      title: 'About me',
      focusCardTitle: 'Languages & Current Focus',
      focusCardBody:
        'Looking to join a product or engineering team where I can contribute from week one across modular backends, full-stack systems and LLM features built with security and cost discipline.',
      certificationsTitle: 'Certifications',
      verifyCredly: 'Verify on Credly',
      educationTitle: 'Education',
    },
    contact: {
      title: 'Let’s talk',
      subtitle:
        'Open to Full-Stack & Applied AI Engineer roles in Buenos Aires (CABA/AMBA) and Remote LATAM.',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied!',
      copiedStatus: 'Address copied to clipboard.',
      cvEs: 'Resume ES',
      cvEn: 'Resume EN',
      formName: 'Name',
      formEmail: 'Email',
      formMessage: 'Message',
      formSubmit: 'Send message',
      formSubmitting: 'Sending…',
      formSuccess: 'Thanks! I received your message and will reply soon.',
      formError: (email) => `Could not send. Write to me at ${email}`,
    },
    footer: {
      cvEs: 'CV ES',
      cvEn: 'CV EN',
    },
    projectDetail: {
      backToProjects: 'Back to projects',
      roleLabel: 'Role',
      statusLabel: 'System status',
      openLive: 'Open live app',
      openDemo: 'Open live demo',
      marketplace: 'VS Code Marketplace',
      mainRepo: 'Main repository',
      sec1: '1. Context & Problem',
      sec2: '2. Solution & Architecture',
      endToEndFlow: 'End-to-End Flow',
      sec3: '3. Tech Stack & Key Decisions',
      sec4: '4. Engineering Highlights',
      problemLabel: 'Problem',
      solutionLabel: 'Solution',
      impactLabel: 'Impact',
      sec5: '5. Learnings & Next Steps',
      prevLabel: 'Previous',
      nextLabel: 'Next',
      ctaTitle: (name) => `Want to dive deeper into ${name}’s architecture?`,
      ctaBody:
        'Let’s discuss engineering decisions, trade-offs or how I can contribute to your team.',
      ctaBtn: 'Go to contact',
    },
    notFound: {
      badge: '404 · Route not found',
      title: 'This project or section does not exist.',
      body: 'Head back home to explore the case studies or get in touch.',
      backHome: 'Back to home',
    },
  },
};

export const profileDataEn: ProfileData = {
  ...profileData,
  availability: 'Buenos Aires (CABA / AMBA) · On-site / Hybrid · Remote LATAM',
  eyebrow: 'Software & Applied AI Developer',
  headline:
    'I build AI agents and web applications that automate real workflows',
  heroSubtitle: [
    'I develop Python and FastAPI services, connect them to existing systems, and bring the results into React interfaces.',
    'My case studies show what I built, the decisions behind it, and how I tested it.',
  ],
  specializations: [
    'Full-Stack Engineering',
    'Applied AI & FinOps',
    'AWS Cloud (CLF-C02)',
  ],
  cta: {
    primaryLabel: 'View case studies',
    primaryHref: '#projects',
    secondaryLabel: 'Download Resume',
    secondaryHref: profileData.contact.cvEnUrl,
  },
  proofStats: [
    {
      value: 'VS Code',
      label: 'GitSOS extension published on Marketplace + web app on Vercel',
    },
    {
      value: 'CodeScribe AI',
      label: 'orchestration with FastAPI and LangGraph',
    },
    {
      value: 'AWS CLF-C02',
      label: 'officially certified (Credly) · preparing DP-700',
    },
    {
      value: 'EvenGo',
      label: 'public agent demo with tools and provider fallback',
    },
  ],
  bio: [
    'I am a Full-Stack & Applied AI Developer (TypeScript/NestJS, Python/FastAPI, React/Next.js) focused on building reliable software that holds up under real usage: APIs with atomic concurrency control, idempotent payments, asynchronous BullMQ/Redis queues and conversational systems powered by Google Gemini and LangGraph designed under strict token budgets (LLM FinOps).',
    'I do not stop at happy-path prototypes: I harden critical boundaries (OAuth 2.0, AES-256-GCM encryption, CSP and anti-prompt-injection defense), back business rules with automated Vitest/Jest/Pytest suites and have already shipped developer tools like the GitSOS extension on VS Code Marketplace. I am looking to join a product engineering team where I can contribute from week one across backend architecture, full-stack integration and AI features.',
  ],
  technicalPillars: [
    {
      id: 'ai-systems-finops',
      title: 'Applied AI, Agents & LLM FinOps',
      description:
        'Orchestration with LangGraph, Google Gemini, Groq and Vercel AI SDK featuring tool-calling, MongoDB RAG, multi-provider failovers, payload trimming and anti-prompt-injection guards.',
      backedBySlugs: ['codescribe-ai', 'evengo', 'gitsos', 'medora'],
    },
    {
      id: 'backend-concurrency',
      title: 'Modular Backend, Concurrency & Integrity',
      description:
        'NestJS and FastAPI services with BullMQ/Redis async queues, atomic anti-overbooking in MongoDB, integer-cents idempotent payments, Svix-verified webhooks and append-only audit logs.',
      backedBySlugs: ['gogym', 'codescribe-ai', 'medora', 'presupuestapp'],
    },
    {
      id: 'security-by-design',
      title: 'End-to-End Application Security',
      description:
        'OAuth 2.0 with double-submit CSRF and atomic GETDEL, refresh token rotation with reuse detection, AES-256-GCM at rest, nonce-based strict CSP, DOMPurify and anti-command-injection validation.',
      backedBySlugs: ['gitsos', 'gogym', 'codescribe-ai', 'medora'],
    },
    {
      id: 'frontend-devtools',
      title: 'Reactive Frontend, PWA & DevTools',
      description:
        'React, Next.js, Astro and Vite apps with TanStack Query, client-side SSE streaming, offline-capable PWAs, Recharts dashboards and native Visual Studio Code extensions.',
      backedBySlugs: ['gitsos', 'evengo', 'gogym', 'codescribe-ai', 'medora'],
    },
  ],
  skillMatrix: [
    profileData.skillMatrix[0]!,
    profileData.skillMatrix[1]!,
    {
      id: 'data-ai',
      label: 'Data & AI',
      skills: profileData.skillMatrix[2]!.skills,
    },
    profileData.skillMatrix[3]!,
    {
      id: 'architecture-quality',
      label: 'Architecture & Quality',
      skills: profileData.skillMatrix[4]!.skills,
    },
  ],
  certifications: [
    {
      id: 'aws-clf-c02',
      title: 'AWS Certified Cloud Practitioner (CLF-C02)',
      issuer: 'Amazon Web Services',
      status: 'verified',
      statusLabel: 'Official certification',
      dateOrScope: 'June 2026',
      description:
        'Cloud architecture, AWS security (IAM), S3, EC2, RDS, Lambda, analytics services and cost optimization.',
      verifyUrl:
        'https://www.credly.com/badges/b8255d84-9540-4350-ad6d-7059c958eeca/public_url',
    },
    {
      id: 'google-genai-leader',
      title: 'Google – Generative AI Leader',
      issuer: 'Google Cloud',
      status: 'completed',
      statusLabel: 'Path completed',
      dateOrScope: 'Completed',
      description:
        'Strategic foundations, architecture and production adoption of generative AI systems.',
    },
    {
      id: 'ms-dp-700',
      title: 'Microsoft Certified: Fabric Data Engineer Associate (DP-700)',
      issuer: 'Microsoft',
      status: 'in-progress',
      statusLabel: 'In progress',
      dateOrScope: 'Preparing for exam',
      description:
        'Lakehouses, incremental ingestion pipelines and analytics solutions on Microsoft Fabric.',
    },
  ],
  education: [
    { period: 'December 2026 · In progress', title: 'Python for AI Agent Development', institution: 'EducaciónIT', details: 'Applied training in building AI agents with Python.', tag: 'In progress' },
    {
      period: '2023 – Present',
      title: 'University Technical Degree in Programming',
      institution: 'Universidad Nacional Guillermo Brown (UNaB)',
      details: 'Degree in progress.',
      tag: 'In progress',
    },
    {
      period: 'Feb – Nov 2025 · 395 hrs',
      title: 'Full Stack Development',
      institution: 'Fundación Pescar & Banco Nación',
      details:
        'Frontend (React, Next.js, Astro), backend (Node.js), SQL/NoSQL, Docker, AI APIs and collaborative delivery.',
      tag: 'Intensive program',
    },
    {
      period: 'November 2025 · 30 hrs',
      title: 'Data Engineer (Big Data, Spark & Hadoop)',
      institution: 'Educación IT',
      details:
        'Data lifecycle (ETL), HDFS, YARN, Spark, Hive, SQL/NoSQL, Parquet, Docker and Airflow.',
      tag: 'Specialization',
    },
  ],
  languages: [
    { name: 'Spanish', level: 'Native' },
    {
      name: 'English',
      level: 'B1+ (strong technical reading; conversation practice ongoing)',
    },
  ],
};

export const projectsDataEn: ProjectData[] = [
  {
    ...projectsData[0]!,
    homeDifferential:
      'Production open-source monorepo: hybrid Astro/React web app on Vercel + GitMedic streaming chatbot (Google Gemini) and offline VS Code Marketplace extension (klgomez.gitsos).',
    metadata: {
      ...projectsData[0]!.metadata,
      role: 'Software Architecture, Full-Stack Development (Web + Serverless AI), VS Code Extension Engineering, UX/UI Design & Marketplace Publishing',
      status:
        'In production (Vercel web app and v0.2.3 extension published on VS Code Marketplace; Open VSX in progress)',
      statusBadge: 'In Production · VS Code Marketplace',
    },
    cardPreview: {
      ...projectsData[0]!.cardPreview,
      title: 'GitSOS — Interactive Git Platform, AI Assistant & VS Code Extension',
      tagline:
        'Visual Git/GitHub guide with streaming Gemini rescue chat and offline VS Code extension.',
      executiveSummary:
        'Production open-source ecosystem to learn Git without friction. Combines a hybrid Astro and React web app with GitMedic (streaming Google Gemini assistant) and an offline extension published on VS Code Marketplace.',

    },
    caseStudy: {
      contextAndProblem:
        'Learning Git and GitHub creates high operational anxiety for students and junior developers: an accidentally committed .env file, commits on the wrong branch or merge conflicts often stall workflows while official docs feel overwhelming during emergencies.',
      solutionSummary:
        'GitSOS is an MIT-licensed open-source monorepo decoupled by deployment surface: a hybrid Astro + React web app on Vercel featuring 8 MDX learning paths, an interactive 3-Zones diagram and GitMedic streaming rescue assistant (Google Gemini), paired with a 100% offline Visual Studio Code extension (klgomez.gitsos) with accent-insensitive search, a 3-step Conventional Commits wizard and modal confirmation before destructive terminal actions.',
      endToEndFlow: [
        'On the web, 8 Zod-validated MDX modules prerender statically on Vercel CDN (SSG), while the landing evaluates server feature flags (SSR) and hydrates GitSOSInterface as an Astro Island.',
        'When asking GitMedic, useChat (Vercel AI SDK) posts to /api/chat; the serverless route normalizes heterogeneous message payloads, enforces the Git/GitHub-scoped System Prompt and streams Markdown from Google Gemini (gemini-3.5-flash-lite).',
        'Inside VS Code, the native Webview (--vscode-*) only sends { type, commandId } via postMessage to the Extension Host.',
        'GuideViewProvider resolves the ID against commands.json (18 entries), commandRunner.ts collects validated inputs, requires modal confirmation on destructive actions and dispatches each step line-by-line to the dedicated GitSOS terminal.',
      ],
      stackDecisions: [
        {
          layer: 'Learning Web & AI',
          technologies: projectsData[0]!.caseStudy.stackDecisions[0]!.technologies,
          rationale:
            'Per-route hybrid rendering (output: server with prerender = true on MDX articles) avoids cold starts for readers while keeping /api/chat serverless and feature flags dynamic.',
        },
        {
          layer: 'VS Code Extension',
          technologies: projectsData[0]!.caseStudy.stackDecisions[1]!.technologies,
          rationale:
            'Dual esbuild bundle (Node CJS + Webview IIFE) with zero runtime dependencies for instant 100% offline startup and Phase 5 ports ready for vscode.lm and vscode.git.',
        },
        {
          layer: 'Security & Testing',
          technologies: projectsData[0]!.caseStudy.stackDecisions[2]!.technologies,
          rationale:
            'Dual strict tsconfig (noUncheckedIndexedAccess), no-explicit-any rule in extension, nonce-based CSP, XSS escaping and 32 Vitest unit tests verifying security, multi-shell behavior and --vscode-* tokens.',
        },
      ],
      engineeringHighlights: [
        {
          title: 'Command injection prevention & safe Webview-to-Host boundary',
          problem:
            'Building Git commands from user input for terminal.sendText introduces shell metacharacter injection, flag injection (-) and arbitrary execution risks from the Webview.',
          solution:
            'The Webview only emits a commandId validated by ^[a-z0-9-]+$; commandBuilder.ts and conventionalCommit.ts validate every parameter by type (branch, filePath, repoUrl, message), block metacharacters and require modal confirmation for destructive commands.',
          impact:
            'Prevents beginner syntax mistakes and privilege escalation paths into the integrated terminal.',
        },
        {
          title: 'Multi-shell compatibility & declarative catalog integrity',
          problem:
            'Chaining commands with && fails in Windows PowerShell 5.1, ; varies across shells, and JSON templates with {{key}} placeholders can silently drift from inputs.',
          solution:
            'loader.ts models comandoGit as line arrays, rejects &&, ; and newlines on load, and enforces exact bidirectional parity between placeholders and inputs[]; commandRunner.ts sends each line sequentially.',
          impact:
            'Identical execution across PowerShell 5.1, CMD, Bash and Zsh with test-enforced catalog integrity.',
        },
        {
          title: 'Automated Webview security & accessibility invariants',
          problem:
            'Embedded Webviews can suffer XSS via dynamic interpolation or break contrast across light, dark and high-contrast themes if colors are hardcoded.',
          solution:
            'guideHtml.ts generates a cryptographic nonce per instance with closed CSP (no unsafe-inline) and escapeHtml; guideWebview.test.ts injects XSS payloads and regex-scans guide.css to guarantee 0 hardcoded hex/rgb/hsl colors.',
          impact:
            'Turns defensive security and universal theme accessibility into automated CI/test invariants.',
        },
      ],
      learningsAndNextSteps:
        'Shipping both surfaces under one product highlighted the importance of defensive design across heterogeneous shells and matching quality standards between the extension and web app. Next milestones include completing the Open VSX Registry release, adding rate-limiting, Zod validation and sanitized 500 errors to /api/chat, replacing the DOM selector in index.astro with a CustomEvent, adding web unit tests + GitHub Actions CI, and implementing Phase 5 (vscode.git and vscode.lm).',
    },
  },
  {
    ...projectsData[1]!,
    homeDifferential:
      'Vercel Serverless PWA with multi-LLM AI Concierge (Gemini → Groq → static failover), 5-layer LLM FinOps, live GCBA ETL and weather analytics (140 CI tests).',
    metadata: {
      ...projectsData[1]!.metadata,
      role: 'Serverless Architecture, LLM/FinOps Engineering, React/PWA Frontend, API/ETL Integration & QA Testing',
      status:
        'Public app on Vercel. Source code and automated tests can be reviewed separately.',
      statusBadge: 'Public app',
    },
    cardPreview: {
      ...projectsData[1]!.cardPreview,
      title: 'EvenGo — Smart Cultural Event Planner & AI Concierge',
      tagline:
        'Cultural PWA with multi-LLM AI agent (Gemini/Groq), FinOps optimization and live weather.',
      executiveSummary:
        'Vercel Serverless PWA integrating live GCBA open data with a streaming SSE Concierge AI (Gemini-to-Groq failover), 5-layer FinOps optimization, Open-Meteo weather radar analytics and CSV/PDF export.',

    },
    caseStudy: {
      contextAndProblem:
        'Buenos Aires cultural listings are scattered across slow government portals without weather context or quick itinerary planning. Meanwhile, exposing a tool-calling AI assistant on free-tier serverless infrastructure often triggers token bloat from verbose JSON payloads, 429/503 failures from a single LLM provider, and recommendations disconnected from app navigation.',
      solutionSummary:
        'EvenGo unifies three capabilities inside a React 19 + Tailwind CSS 4 PWA (Workbox): (1) an instant client-filtered cultural agenda fed live from the official GCBA Linda portal with a localStorage + event-bus planner; (2) a streaming SSE AI Concierge with 5 executable tools (search, weather, favorites, itinerary and RFC 5545 .ics calendar invites) and multi-LLM failover; and (3) Radar Cultural (/radar-cultural), an analytics dashboard with Recharts, Open-Meteo weather opportunity scoring and CSV/PDF export.',
      endToEndFlow: [
        'On mount, EventProvider renders resilient fallback events immediately and fetches GET /api/events on Vercel Serverless Functions.',
        'The endpoint checks in-memory TTL cache (10 min) and CDN cache (s-maxage=300); on miss, it extracts GCBA Linda / CKAN data, strips HTML, shifts UTC to GMT-3 and normalizes neighborhoods/categories via _normalize.js.',
        'On /radar-cultural, useEventAnalytics aggregates KPIs and Recharts datasets in a single O(N) pass while weatherOpportunity.js classifies indoor/outdoor events against Open-Meteo API.',
        'When chatting with the Concierge (POST /api/chat), the backend short-circuits greetings at 0 tokens or applies a sliding window, executes up to 5 tool-hops on Google Gemini (Plan A) using trimForLLM() and deterministic weather rules, and streams SSE with automatic failover to Groq (Plan B) or static fallback (Plan C).',
        'On the client, ChatBot.jsx decodes fragmented TCP SSE chunks, syncs favorites/.ics downloads and connects #event-{id} links to focusEventCard.js to navigate, clear filters and highlight the target card.',
      ],
      stackDecisions: [
        {
          layer: 'Frontend & Visualization',
          technologies: projectsData[1]!.caseStudy.stackDecisions[0]!.technologies,
          rationale:
            'Native vector PDF export via @media print (0 KB extra bundle), cross-tab/in-tab favorite sync via CustomEvent + storage and safe Markdown rendering with react-markdown.',
        },
        {
          layer: 'Serverless Backend & ETL',
          technologies: projectsData[1]!.caseStudy.stackDecisions[1]!.technologies,
          rationale:
            'Stateless /api routes with explicit external timeouts, shared _normalize.js module guaranteeing ID parity between /api/events and agent tools, and RFC 5545 .ics generation.',
        },
        {
          layer: 'AI & FinOps',
          technologies: projectsData[1]!.caseStudy.stackDecisions[2]!.technologies,
          rationale:
            'Plan A (gemini-flash-lite-latest with 5 typed functionDeclarations) + Plan B (streaming llama-3.1-8b-instant); API keys strictly isolated server-side without VITE_ prefix.',
        },
        {
          layer: 'Quality & CI',
          technologies: projectsData[1]!.caseStudy.stackDecisions[3]!.technologies,
          rationale:
            'Dual node + jsdom Vitest setup with 140 unit tests across 9 suites (59 SSE/FinOps, 20 GCBA ETL), 0 Oxlint warnings across 43 files and automated GitHub Actions CI.',
        },
      ],
      engineeringHighlights: [
        {
          title: '5-layer LLM FinOps architecture for tool-calling agents',
          problem:
            'Passing full event payloads or Base64 .ics strings (~2–4 KB) into model context inflates token usage, latency and 429/503 quota errors.',
          solution:
            'trimForLLM() strips private keys (_fullEvents, _calendarInvite) before returning tool responses to the model; evaluateBuenosAiresRules() offloads weather/clothing rules to Node.js; initial greetings short-circuit at 0 tokens; sliding window preserves user/model alternation and the final turn skips redundant streaming inference.',
          impact:
            'Substantially lowers per-conversation token spend with deterministic behavior backed by 59 unit tests.',
        },
        {
          title: 'Resilient SSE streaming with 3-tier multi-LLM high availability',
          problem:
            'Single free-tier LLM providers suffer intermittent throttling, and naive ReadableStream readers break when TCP splits a JSON SSE chunk across packets.',
          solution:
            'The server retries Google Gemini with backoff (600ms × attempt), fails over to streaming Groq mapped into EvenGo’s SSE protocol, and degrades to a static SSE event (never HTTP 500). On the client, ChatBot.jsx uses TextDecoder({ stream: true }) with an accumulating sseBuffer.',
          impact:
            'Guaranteed conversational continuity despite upstream provider outages or packet fragmentation.',
        },
        {
          title: 'Deterministic UI-Agent sync (focusEventCard) & O(N) weather analytics',
          problem:
            'Recommended event links may target cards on another route or hidden behind active filters, and government feeds lack indoor/outdoor flags.',
          solution:
            'focusEventCard.js normalizes link formats, triggers router navigation, clears filters once if needed and retries getElementById at [60, 160, 380] ms while cancelling stale timers; weatherOpportunity.js classifies venues using Unicode NFD heuristics and useEventAnalytics computes all Recharts datasets in one O(N) pass.',
          impact:
            'Seamless SPA navigation from AI links without full reloads or re-render bottlenecks.',
        },
      ],
      learningsAndNextSteps:
        'Treating token budget as a first-class distributed systems constraint showed that moving deterministic rules out of the LLM and decoupling UI vs. model payloads improves cost, latency and testability simultaneously. Before scaling public traffic, next steps are restricting Access-Control-Allow-Origin and adding rate-limiting on /api/chat, moving in-memory cache to Redis fed by a scheduled GCBA sync job, fixing the isFree predicate bug in useEventAnalytics.js (missing "gratuito"), and merging develop into main.',
    },
  },
  {
    ...projectsData[2]!,
    homeDifferential:
      'Atomic anti-overbooking in MongoDB, refresh token rotation with single-flight client refresh, immutable idempotent payments, QR check-in and 10 AI-ready analytics endpoints.',
    metadata: {
      ...projectsData[2]!.metadata,
      role: 'Full-Stack Architecture, NestJS/MongoDB Backend Engineering, Next.js App Router Migration, Session Security & Transactional Integrity',
      status:
        'The project was deployed on premises at two gyms. The public link opens a separate SPA demo with simulated data.',
      statusBadge: 'Public demo · Simulated data',
    },
    cardPreview: {
      ...projectsData[2]!.cardPreview,
      title: 'GoGYM — Full-Stack Gym Operations Platform & QR Access Control',
      tagline:
        'Gym operations platform: atomic class capacity, idempotent cash ledger and QR check-in.',
      executiveSummary:
        'Next.js and NestJS platform on MongoDB Replica Set for gym operations, classes and billing. Implements atomic class booking without overbooking, refresh token rotation, Idempotency-Key payments and QR check-in with PDF passes.',

    },
    caseStudy: {
      contextAndProblem:
        'Independent gyms often track memberships, expiration dates, class capacities, check-ins and cash registers across disconnected spreadsheets. This leads to overbooked classes under concurrent sign-ups, missed expired memberships at reception, PII exposure on front-desk screens and zero auditability on payments or voids.',
      solutionSummary:
        'GoGYM evolves from a client-side SPA demo (Vite + React Router + localStorage deployed on Netlify) into a decoupled NestJS + MongoDB (Replica Set rs0) modular monolith and Next.js App Router frontend using same-origin rewrites and a BFF Route Handler. It provides role-based portals (admin and user), forced first-login password updates, QR check-in terminals, downloadable PDF passes and an auditable analytics backend ready for a future admin AI assistant (GYMY AI, currently in spec).',
      endToEndFlow: [
        'Members or admins sign in from Next.js through same-origin rewrites to NestJS, receiving HttpOnly access_token (15 min) and refresh_token (7 days) cookies with rotation and single-flight refresh in apiClient.js.',
        'When booking a class, EnrollmentsService runs a conditional atomic findOneAndUpdate in MongoDB ($expr: { $lt: ["$enrolled", "$capacidad"] } + $inc: { enrolled: 1 }) backed by a unique compound index and collision rollback.',
        'At reception, the terminal scans QR codes with @zxing/browser (or accepts high-entropy alphanumeric codes) through the Next.js BFF, verifying membership status and inferring the active class by Buenos Aires time window while returning only first name + initial to protect PII.',
        'At checkout, POST /api/v1/payments requires an Idempotency-Key (24h TTL), stores integer-cent amounts and extends membership dates in a MongoDB transaction while AuditInterceptor records redacted mutations to an append-only audit_log.',
      ],
      stackDecisions: [
        {
          layer: 'Frontend App, Landing & Demo',
          technologies: projectsData[2]!.caseStudy.stackDecisions[0]!.technologies,
          rationale:
            'Same-origin rewrites for HttpOnly cookies, a mappers.js adapter layer enabling incremental SPA migration, dynamic jspdf/html2canvas imports for PDF passes and @zxing/browser for QR scanning.',
        },
        {
          layer: 'Modular Backend & Security',
          technologies: projectsData[2]!.caseStudy.stackDecisions[1]!.technologies,
          rationale:
            '13 domain modules with strict ValidationPipe, 3-bucket ThrottlerGuard, deterministic Luxon timezone helpers and 10 /api/v1/analytics/* endpoints for operations and AI.',
        },
        {
          layer: 'Persistence & Integrity',
          technologies: projectsData[2]!.caseStudy.stackDecisions[2]!.technologies,
          rationale:
            'Replica Set rs0 for multi-document transactions, hook-enforced immutable/append-only collections (405 on payment PATCH/DELETE and 6 anti-mutation hooks on audit_log), virtuals and TTL/compound indexes.',
        },
        {
          layer: 'Infrastructure & Testing',
          technologies: projectsData[2]!.caseStudy.stackDecisions[3]!.technologies,
          rationale:
            'Non-root multi-stage Dockerfile, docker-compose with automatic Replica Set init, idempotent seeding, 19 backend unit specs + E2E suite with mongodb-memory-server and 3 frontend Vitest suites.',
        },
      ],
      engineeringHighlights: [
        {
          title: 'Atomic concurrency control to eliminate class overbooking',
          problem:
            'Classic read-then-write checks allow concurrent booking requests to exceed room capacity or create duplicate enrollments.',
          solution:
            'EnrollmentsService.create() pairs a conditional atomic findOneAndUpdate with $inc: { enrolled: 1 }, a unique { userId: 1, classId: 1 } index and atomic rollback on E11000 errors, verified via parallel Promise.all E2E tests.',
          impact:
            'Guarantees strict capacity consistency under concurrent load without external distributed locks.',
        },
        {
          title: 'HttpOnly sessions with token rotation, reuse detection & single-flight refresh',
          problem:
            'Short-lived HttpOnly tokens protect against XSS, but multiple concurrent 401 responses can trigger parallel refresh calls and false token-reuse lockouts.',
          solution:
            'The backend hashes each jti-tagged refresh_token (SHA-256), rotates on use and revokes all user sessions on reuse detection; on the client, apiClient.js shares a single refreshPromise so only one /auth/refresh executes per batch.',
          impact:
            'Strong session protection against token theft paired with seamless renewal UX.',
        },
        {
          title: 'Financial integrity, idempotency & redacted cross-cutting auditing',
          problem:
            'Network retries or double-clicks can duplicate payments, deleting records breaks accounting, and manual logging across services risks leaking passwords.',
          solution:
            'Amounts use integer cents (amountCents), PATCH/DELETE return 405 (voids go through POST /void), @Idempotent enforces SHA-256 payload matching on Idempotency-Key (24h TTL) and AuditInterceptor recursively redacts 10 sensitive keys before writing to audit_log.',
          impact:
            'Auditable financial ledger, duplicate-charge prevention and zero secret leakage in logs.',
        },
      ],
      learningsAndNextSteps:
        'Migrating incrementally to Next.js and NestJS separated the interface from the backend and made it possible to test concurrent workflows. The next priorities are stronger server-side authorization, transactional consistency and integrity tests.',
    },
  },
  {
    ...projectsData[3]!,
    homeDifferential:
      'Asynchronous NestJS + BullMQ/Redis fail-closed pipeline and adaptive LangGraph Map-Reduce workflow on Google Gemini with 4-layer anti-prompt-injection/XSS defense and 235+ CI tests.',
    metadata: {
      ...projectsData[3]!.metadata,
      role: 'Microservices Architecture, Full-Stack TypeScript/Python Engineering, LangGraph AI Workflows & DevSecOps',
      status:
        'Release candidate with public source code. The demo mode runs locally; no hosted demo is linked.',
      statusBadge: 'Release candidate · Public code',
    },
    cardPreview: {
      ...projectsData[3]!.cardPreview,
      title: 'CodeScribe AI — Automated Architecture Documentation Platform',
      tagline:
        'Turns GitHub repositories into documented architecture and Mermaid diagrams via LangGraph.',
      executiveSummary:
        'Asynchronous repository analysis with NestJS, BullMQ and LangGraph (Map-Reduce) on Google Gemini. Generates architectural docs and Mermaid diagrams with SSE streaming, 4-layer anti-XSS defense and fail-closed Redis quotas.',
    },
    caseStudy: {
      contextAndProblem:
        'Engineering teams often lack up-to-date architectural documentation because writing it competes with feature delivery, while naive LLM wrappers merely paraphrase code line by line. Turning this into a public platform also requires avoiding HTTP timeouts on large repos, enforcing strict token/cost quotas and defending against prompt injection and XSS hidden in third-party source code.',
      solutionSummary:
        'CodeScribe AI turns any public GitHub repository into a structured 6-section behavioral architecture guide —complete with interactive Mermaid diagrams and Markdown, PDF or Notion export— across three decoupled microservices (React + NestJS + FastAPI/LangGraph) packaged in non-root multi-stage Docker images with isolated networks. Also includes a zero-LLM-cost curated /demo mode.',
      endToEndFlow: [
        'Users sign in with GitHub OAuth 2.0 (minimal read-only profile scopes), double-submit CSRF protection and single-use Redis code exchange (GETDEL).',
        'Upon submitting a public GitHub URL, NestJS checks the global kill-switch, active job idempotency and atomic daily/monthly quotas in Redis (fail-closed), persists the Job in MongoDB and enqueues it in BullMQ.',
        'The frontend opens a Bearer-authenticated Server-Sent Events (SSE) stream (@microsoft/fetch-event-source) for live stage updates.',
        'The BullMQ worker calls the FastAPI analysis service over an authenticated service-to-service connection.',
        'LangGraph fetches the repo tree in one GitHub Git Trees API call, strips secrets/binaries, routes between direct synthesis or parallel Send() Map-Reduce on Google Gemini, sanitizes and self-validates structure.',
        'NestJS persists the Markdown in MongoDB and pushes the terminal SSE event to the browser viewer, rendered safely with DOMPurify.',
      ],
      stackDecisions: [
        {
          layer: 'Frontend',
          technologies: projectsData[3]!.caseStudy.stackDecisions[0]!.technologies,
          rationale:
            'Route-level code splitting via React.lazy, strict separation between UI state (Zustand) and server cache (TanStack Query), cold-start retry handling (502/503) and strict-mode DOMPurify SVG rendering.',
        },
        {
          layer: 'Backend & Queues',
          technologies: projectsData[3]!.caseStudy.stackDecisions[1]!.technologies,
          rationale:
            'Persistent BullMQ workers (concurrency: 3, lockDuration: 180s), stalled-job recovery on boot, AES-256-GCM token encryption at rest and chunked Notion API export respecting 100-block/2,000-char/rate limits.',
        },
        {
          layer: 'AI & Code Processing',
          technologies: projectsData[3]!.caseStudy.stackDecisions[2]!.technologies,
          rationale:
            'Stateful LangGraph workflow bounded by asyncio.Semaphore, automatic Gemini model fallback cascade (3.8-flash → 3.6-flash → 3.5-flash-lite) and preemptive exclusion of .env, *.pem and *.key files.',
        },
        {
          layer: 'Cloud, Security & Testing',
          technologies: projectsData[3]!.caseStudy.stackDecisions[3]!.technologies,
          rationale:
            'Isolated non-root containers, $0.00/month deployment blueprints, blocking CI dependency audits and 235+ automated tests (40 frontend, 117 unit + 6 E2E backend, 72+ AI service).',
        },
      ],
      engineeringHighlights: [
        {
          title: 'Adaptive Map-Reduce orchestration & self-validation in LangGraph',
          problem:
            'Single-pass analysis of medium or large repos overflows context windows and free-tier quotas while producing missing sections or broken Mermaid syntax.',
          solution:
            'A 6-node StateGraph inspects repo volume (> 20 files or > 80,000 chars) in select_files_node: small repos synthesize directly; larger ones split by module in plan_groups_node (up to 6 groups), run parallel Send() summaries, reduce in compose_node and self-correct up to 2 times in validate_node.',
          impact:
            'Predictable latency and token usage across diverse repositories with guaranteed 6-section output and valid Mermaid blocks.',
        },
        {
          title: '4-layer defense-in-depth against Prompt Injection & XSS',
          problem:
            'Malicious public repositories can embed hidden instructions in comments or READMEs to trick the LLM into emitting scripts, inline event handlers or javascript: URIs.',
          solution:
            'Untrusted files are wrapped in <untrusted_repo_file> delimiters under strict SYSTEM_PROMPT rules, Python sanitize_llm_markdown() strips dangerous tags/attributes/external images, Mermaid runs in securityLevel strict + DOMPurify, and HTTP headers enforce strict CSP.',
          impact:
            'Mitigates stored XSS and data exfiltration when analyzing untrusted external codebases.',
        },
        {
          title: 'Fail-closed FinOps governance, queue resilience & hardened OAuth 2.0',
          problem:
            'Preventing quota bypass on free-tier deployments, token leaks in URLs/databases and silent worker crashes on transient LLM errors.',
          solution:
            'Redis fails closed in production (HTTP 503 if unavailable), OAuth uses HttpOnly cookies + atomic GETDEL exchange without JWTs in URLs, tokens are encrypted with AES-256-GCM in MongoDB and BullMQ separates 4xx UnrecoverableError from transient retries.',
          impact:
            'Auditable operation under strict cost ceilings with zero credential leaks or orphaned jobs.',
        },
      ],
      learningsAndNextSteps:
        'Taking an AI workflow beyond a prototype proved that the real engineering lies in treating analyzed code as untrusted input, modeling recoverable state machines and enforcing hard cost/latency limits from day one. Next steps after release/ola-0-1 include caching by (repoUrl, commitSha), parallelizing GitHub blob downloads with httpx.AsyncClient and completing public staging/production deployment.',
    },
  },
  {
    ...projectsData[4]!,
    homeDifferential:
      'Polyglot clinical ecosystem (Next.js, NestJS, FastAPI) with live SSE schedule, .ics + automated WhatsApp/Web Push fallback, direct R2/S3 uploads and read-only CORA copilot.',
    metadata: {
      ...projectsData[4]!.metadata,
      role: 'Polyglot Full-Stack Architecture, NestJS/FastAPI Backend Engineering, Mobile-First Frontend & Clinical Copilot Design',
      status:
        'A version was deployed at a clinic. This case also describes a later iteration still under technical review; there is no public demo.',
      statusBadge: 'Client case · Technical review',
    },
    cardPreview: {
      ...projectsData[4]!.cardPreview,
      title: 'Medora — Mobile-First Clinical Platform & CORA AI Copilot',
      tagline:
        'Clinical platform with live SSE schedule, automated WhatsApp fallback and read-only AI.',
      executiveSummary:
        'Polyglot clinical ecosystem (Next.js, NestJS, FastAPI) on MongoDB. Automates .ics confirmations with WhatsApp/Web Push fallback, direct mobile uploads to Cloudflare R2/AWS S3 and CORA, a read-only Gemini clinical copilot.',
    },
    caseStudy: {
      contextAndProblem:
        'Independent medical practices often rely on disconnected calendars, paper records and untraceable email confirmations: bounced appointment emails go unnoticed and drive no-shows, while reviewing patient history and writing clinical notes slows down consultations.',
      solutionSummary:
        'Medora centralizes practice operations in a Mobile-First PWA (Next.js + React + TanStack Query), backed by a transactional NestJS gateway on MongoDB and an independent Python/FastAPI clinical AI service (CORA) with read-only Motor access to patient records via Google Gemini (google-genai, no LangChain at runtime). It combines a live SSE schedule, allergy alerts, longitudinal notes, mobile camera uploads to Object Storage and automated multi-channel reminders.',
      endToEndFlow: [
        'Physicians book appointments in Next.js; NestJS persists the record in MongoDB and asynchronously sends a Resend email with an RFC 5545 (.ics) invite (24h and 2h alarms) tagged with appointment_id.',
        'Delivery, open and bounce events arrive via verified Svix webhooks; on email.bounced, NestJS fires a VAPID Web Push alert to the doctor, sends a WhatsApp fallback via Evolution API and emits an RxJS SSE event to invalidate TanStack Query caches.',
        'To digitize lab results or imaging on mobile, the app requests a 300s Presigned PUT URL from NestJS, uploads directly to Cloudflare R2 / AWS S3 and stores metadata in MongoDB.',
        'For clinical questions or draft notes, NestJS authenticates the clinician and forwards the request to CORA. The copilot reads only authorized context and returns a draft for the clinician to review.',
      ],
      stackDecisions: [
        {
          layer: 'Mobile-First Frontend',
          technologies: projectsData[4]!.caseStudy.stackDecisions[0]!.technologies,
          rationale:
            'Installable PWA manifest, native HTML5 rear-camera capture (capture="environment"), cookie-authenticated EventSource and CoraMessageRenderer turning LLM output into structured clinical cards and SOAP drafts.',
        },
        {
          layer: 'Backend & Messaging',
          technologies: projectsData[4]!.caseStudy.stackDecisions[1]!.technologies,
          rationale:
            'Global default-deny JwtAuthGuard (@Public() opt-in), AWS SDK v3 presigned uploads to Cloudflare R2/AWS S3 and RxJS event bus for live schedule updates.',
        },
        {
          layer: 'AI Microservice (CORA)',
          technologies: projectsData[4]!.caseStudy.stackDecisions[2]!.technologies,
          rationale:
            'Read-only async Motor queries injected into gemini-3.8-flash via official google-genai SDK (single-round latency) with 3-tier fallback resilience (langchain remains unused in requirements.txt).',
        },
        {
          layer: 'Infrastructure & Quality',
          technologies: projectsData[4]!.caseStudy.stackDecisions[3]!.technologies,
          rationale:
            'Local Docker Compose stack (MongoDB 7, Evolution API, CORA) paired with lazy Motor initialization and VercelPathRewriteMiddleware ASGI for Vercel Serverless portability.',
        },
      ],
      engineeringHighlights: [
        {
          title: 'Reactive multi-channel confirmation pipeline with bounce fallback',
          problem:
            'Bounced confirmation emails go unnoticed until patients miss appointments, while UI polling wastes client and server resources.',
          solution:
            'Every Resend email (.ics RFC 5545) carries an appointment_id tag; upon receiving email.bounced via Svix webhook, NestJS triggers a VAPID Web Push alert, dispatches WhatsApp fallback via Evolution API and emits on an RxJS Subject to GET /appointments/stream.',
          impact:
            'Automated bounce recovery without manual follow-up and instant schedule badge updates.',
        },
        {
          title: 'Zero-proxy mobile upload pipeline to Cloudflare R2 / AWS S3',
          problem:
            'Streaming high-resolution camera photos or PDFs from mobile devices through NestJS consumes memory, bandwidth and risks server timeouts.',
          solution:
            'CameraUploadModal.tsx requests a partitioned Presigned PUT URL (TTL 300s, patients/{patientId}/...), uploads binary files directly to R2/S3 via HTTP PUT and commits metadata in MongoDB.',
          impact:
            'Decouples heavy binary traffic from the application tier and keeps mobile capture snappy.',
        },
        {
          title: 'Read-only clinical copilot, generative UI & Docker/Serverless portability',
          problem:
            'Clinical assistants must not hallucinate data or fail silently during LLM outages, and FastAPI + Motor apps often break on Vercel cold starts and /api/index.py routing.',
          solution:
            'Enforced temperature=0.2 with explicit anti-hallucination rules, 3-tier fallback (Gemini → local Python engine → NestJS responder), 1-click SOAP drafts via CoraMessageRenderer, lazy Motor init and VercelPathRewriteMiddleware.',
          impact:
            'Resilient clinical assistant portable across both Docker and Vercel Serverless.',
        },
      ],
      learningsAndNextSteps:
        'Separating NestJS from the FastAPI service isolates Python dependencies. Before expanding the deployment, the priorities are strengthening access controls, reviewing production configuration and adding tests for data isolation.',
    },
  },
  {
    ...projectsData[5]!,
    homeDifferential: 'Two people can record separate purchases in the same month and keep both when they reconnect.',
    metadata: {
      ...projectsData[5]!.metadata,
      role: 'Full-stack development, data synchronization and AI integration',
      status: 'Household budgeting PWA with offline drafts and automatic merging',
      statusBadge: '68 tests passed',
    },
    cardPreview: {
      ...projectsData[5]!.cardPreview,
      title: 'PresupuestApp — Personal and household budgeting',
      tagline: 'Track expenses offline and combine purchases from several devices in one household budget.',
      executiveSummary:
        'The app merges independent expenses, flags conflicting edits and syncs only changed entries when the Supabase workspace supports Delta Sync.',
    },
    caseStudy: {
      contextAndProblem:
        'One person records groceries offline while another pays an electricity bill. Both purchases belong to the same month. Treating the month as a single edit forced the household to reconcile unrelated changes.',
      solutionSummary:
        'I built a TypeScript merge routine that compares the last shared version with local and remote edits. It keeps both purchases and asks for a review if two people give the same expense different amounts.',
      endToEndFlow: [
        'A user enters a purchase manually or types “I spent $35,000 on groceries with Visa in three installments.”',
        'For assisted entry, a Python function checks the session and usage quota. Gemini parses the text and Pydantic validates the fields for the user to review.',
        'Once confirmed, the browser recalculates the balance and category totals.',
        'The device saves a draft. On reconnect, the app compares versions and merges compatible changes before sending them to Supabase.',
      ],
      stackDecisions: [
        {
          layer: 'Interface and calculations',
          technologies: projectsData[5]!.caseStudy.stackDecisions[0]!.technologies,
          rationale: 'I separated React state, actions and UI preferences. Dedicated hooks handle sessions, household invitations, workspaces and sync.',
        },
        {
          layer: 'Shared data',
          technologies: projectsData[5]!.caseStudy.stackDecisions[1]!.technologies,
          rationale: 'Supabase Realtime signals new revisions when enabled. A 30-second polling fallback checks for updates. PostgreSQL row-level security restricts access by workspace.',
        },
        {
          layer: 'Assistant and reminders',
          technologies: projectsData[5]!.caseStudy.stackDecisions[2]!.technologies,
          rationale: 'Serverless functions enforce AI usage limits and send email reminders for upcoming bills.',
        },
      ],
      engineeringHighlights: [
        {
          title: 'Merging independent purchases',
          problem: 'Two devices can start from the same budget and save different changes.',
          solution: 'The three-way merge matches expenses by ID and checks links between payments and due dates.',
          impact: 'Separate purchases survive a sync. Editing a purchase while someone else deletes it triggers a review.',
        },
        {
          title: 'Delta Sync by storage key',
          problem: 'Changing a single month used to require sending the entire history.',
          solution: 'The PostgreSQL migration stores each key in planner_space_entries. The client uses read_space_delta and sync_space_entries when available and falls back to the original API otherwise.',
          impact: 'A test with over 4 MB of history verifies the 500 KB per-entry limit. A separate test verifies that only the edited month is sent.',
        },
        {
          title: 'Testing the financial rules separately',
          problem: 'A failed category or card update can leave several months inconsistent.',
          solution: 'I moved the rules into typed functions, checked versions before writes and added rollback for failed updates.',
          impact: 'All 68 tests passed locally, including PGlite checks for access policies, revision history and due dates.',
        },
      ],
      learningsAndNextSteps:
        'Merge logic works at the expense level. Transfers work at the storage-key level, which can represent a full month. The next step is to measure data transfer and review frequency in shared workspaces.',
    },
  },
];

export function getLocalizedProfile(locale: Locale): ProfileData {
  return locale === 'en' ? profileDataEn : profileData;
}

export function getLocalizedProjects(locale: Locale): ProjectData[] {
  const projects = locale === 'en' ? projectsDataEn : projectsData;
  return ['codescribe-ai', 'evengo', 'gitsos', 'medora', 'gogym', 'presupuestapp'].flatMap((slug) =>
    projects.filter((project) => project.metadata.slug === slug).map((project) => {
      const overview = caseOverviews[locale][project.metadata.slug];
      return {
        ...project,
        cardPreview: {
          ...project.cardPreview,
          title: overview.title,
          tagline: overview.subtitle,
          executiveSummary: overview.evidence,

        },
      };
    }),
  );
}

export function getLocalizedProjectBySlug(
  slug: string,
  locale: Locale,
): ProjectData | undefined {
  return getLocalizedProjects(locale).find(
    (project) => project.metadata.slug === slug,
  );
}

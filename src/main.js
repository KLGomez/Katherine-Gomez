import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-700.css';
import '@fontsource/manrope/latin-800.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-700.css';
import './styles/main.css';

import { mountScene } from './scene/scenes.js';
import { COPY, PROFILE, PROJECTS, STACK } from './data/content.js';

const SECTION_IDS = ['about', 'value', 'projects', 'exp', 'stack', 'edu', 'contact'];

function getInitialLang() {
  try {
    const saved = localStorage.getItem('kg-lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch (e) {}
  return (navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'es';
}

function getInitialTheme() {
  try {
    return localStorage.getItem('kg-theme') === 'dark' ? 'dark' : 'light';
  } catch (e) {
    return 'light';
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

let lang = getInitialLang();
let theme = getInitialTheme();
let activeProjectFilter = 'all';
let activeCaseStudyId = null;

function renderProjectPlate(plateId, title, altText) {
  const safeLabel = escapeHtml(`${title} — ${altText}`);

  if (plateId === 'medora') {
    return `
      <svg viewBox="0 0 640 400" role="img" aria-label="${safeLabel}" font-family="'DM Sans', system-ui, sans-serif">
        <defs>
          <marker id="arrow-medora-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#171918" />
          </marker>
          <marker id="arrow-medora-copper" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#bd431f" />
          </marker>
        </defs>
        <rect width="640" height="400" fill="#f0eedf" />
        <rect x="24" y="24" width="592" height="352" rx="20" fill="#f7f5ea" stroke="#171918" stroke-opacity="0.16" stroke-width="1.5" />

        <rect x="48" y="44" width="214" height="28" rx="14" fill="#dfee97" stroke="#171918" stroke-opacity="0.2" />
        <text x="155" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#171918">MEDORA · ARQUITECTURA CLÍNICA</text>

        <rect x="48" y="150" width="144" height="100" rx="14" fill="#f0eedf" stroke="#171918" stroke-width="1.5" />
        <circle cx="68" cy="176" r="5" fill="#bd431f" />
        <text x="80" y="180" font-size="14" font-weight="700" fill="#171918">PWA Clínica</text>
        <text x="64" y="204" font-size="12" fill="#171918" fill-opacity="0.78">Agenda y turnos</text>
        <text x="64" y="222" font-size="12" fill="#171918" fill-opacity="0.78">Recordatorios</text>

        <rect x="234" y="150" width="146" height="100" rx="14" fill="#171918" />
        <text x="250" y="180" font-size="14" font-weight="700" fill="#f0eedf">NestJS API</text>
        <text x="250" y="204" font-size="12" fill="#dfee97">RBAC &amp; Turnos</text>
        <text x="250" y="222" font-size="12" fill="#f0eedf" fill-opacity="0.82">Estado transaccional</text>

        <rect x="424" y="88" width="168" height="88" rx="14" fill="#bd431f" />
        <text x="440" y="118" font-size="14" font-weight="700" fill="#f7f5ea">AWS S3</text>
        <text x="440" y="138" font-size="13" font-weight="500" fill="#f7f5ea">(Expedientes)</text>
        <text x="440" y="158" font-size="11.5" fill="#f7f5ea" fill-opacity="0.9">Adjuntos &amp; backups</text>

        <rect x="424" y="224" width="168" height="104" rx="14" fill="#171918" stroke="#bd431f" stroke-width="2" />
        <rect x="440" y="238" width="76" height="20" rx="10" fill="#dfee97" />
        <text x="478" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#171918">MICROSERVICIO</text>
        <text x="440" y="279" font-size="15" font-weight="700" fill="#f0eedf">CORA AI</text>
        <text x="440" y="300" font-size="12" font-weight="500" fill="#e46f48">FastAPI + LangChain</text>

        <path d="M 192 200 L 228 200" fill="none" stroke="#171918" stroke-width="2.2" marker-end="url(#arrow-medora-dark)" />
        <path d="M 380 182 L 402 182 L 402 132 L 418 132" fill="none" stroke="#bd431f" stroke-width="2.2" marker-end="url(#arrow-medora-copper)" />
        <path d="M 380 218 L 402 218 L 402 276 L 418 276" fill="none" stroke="#171918" stroke-width="2.2" marker-end="url(#arrow-medora-dark)" />
      </svg>
    `;
  }

  if (plateId === 'codescribe') {
    return `
      <svg viewBox="0 0 640 400" role="img" aria-label="${safeLabel}" font-family="'DM Sans', system-ui, sans-serif">
        <defs>
          <marker id="arrow-codescribe-light" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#f0eedf" />
          </marker>
          <marker id="arrow-codescribe-copper" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#e46f48" />
          </marker>
        </defs>
        <rect width="640" height="400" fill="#171918" />
        <rect x="24" y="24" width="592" height="352" rx="20" fill="#171918" stroke="#f0eedf" stroke-opacity="0.22" stroke-width="1.5" />

        <rect x="46" y="44" width="236" height="28" rx="14" fill="#dfee97" />
        <text x="164" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#171918">CODESCRIBE AI · PIPELINE FINOPS</text>

        <rect x="46" y="106" width="238" height="96" rx="14" fill="#f7f5ea" />
        <text x="64" y="136" font-size="15" font-weight="700" fill="#171918">GitHub OAuth</text>
        <text x="64" y="158" font-size="12.5" fill="#171918" fill-opacity="0.8">Lectura de repositorios</text>
        <text x="64" y="178" font-size="12" font-weight="600" fill="#bd431f">NestJS B2B Orchestrator</text>

        <rect x="356" y="106" width="238" height="96" rx="14" fill="#e46f48" />
        <text x="374" y="136" font-size="15" font-weight="700" fill="#171918">Filtro Inteligente</text>
        <text x="374" y="158" font-size="12.5" fill="#171918">Descarta lockfiles y binarios</text>
        <text x="374" y="178" font-size="12" font-weight="700" fill="#171918">Menos ruido · Ahorro tokens</text>

        <rect x="356" y="248" width="238" height="98" rx="14" fill="#f0eedf" />
        <text x="374" y="278" font-size="14.5" font-weight="700" fill="#171918">FastAPI + LangChain</text>
        <text x="374" y="299" font-size="13.5" font-weight="700" fill="#bd431f">(Gemini API)</text>
        <text x="374" y="322" font-size="12" fill="#171918" fill-opacity="0.8">Ingeniería inversa estructurada</text>

        <rect x="46" y="248" width="238" height="98" rx="14" fill="#dfee97" />
        <text x="64" y="278" font-size="15" font-weight="700" fill="#171918">Mermaid + Notion</text>
        <text x="64" y="300" font-size="12.5" fill="#171918">Diagramas interactivos en React</text>
        <text x="64" y="322" font-size="12" font-weight="700" fill="#bd431f">Exportación OAuth directa</text>

        <path d="M 284 154 L 350 154" fill="none" stroke="#f0eedf" stroke-width="2.4" marker-end="url(#arrow-codescribe-light)" />
        <path d="M 475 202 L 475 242" fill="none" stroke="#e46f48" stroke-width="2.4" marker-end="url(#arrow-codescribe-copper)" />
        <path d="M 356 297 L 290 297" fill="none" stroke="#f0eedf" stroke-width="2.4" marker-end="url(#arrow-codescribe-light)" />
      </svg>
    `;
  }

  if (plateId === 'evengo') {
    return `
      <svg viewBox="0 0 640 400" role="img" aria-label="${safeLabel}" font-family="'DM Sans', system-ui, sans-serif">
        <defs>
          <marker id="arrow-evengo-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#171918" />
          </marker>
          <marker id="arrow-evengo-copper" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#bd431f" />
          </marker>
        </defs>
        <rect width="640" height="400" fill="#f0eedf" />
        <rect x="24" y="24" width="592" height="352" rx="20" fill="#f7f5ea" stroke="#171918" stroke-opacity="0.16" stroke-width="1.5" />

        <rect x="42" y="42" width="256" height="28" rx="14" fill="#dfee97" stroke="#171918" stroke-opacity="0.2" />
        <text x="170" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#171918">EVENGO · ETL + LLM FINOPS 2×</text>

        <rect x="42" y="102" width="122" height="130" rx="14" fill="#f0eedf" stroke="#171918" stroke-width="1.5" />
        <text x="103" y="144" text-anchor="middle" font-size="13.5" font-weight="700" fill="#171918">Datos GCBA</text>
        <text x="103" y="170" text-anchor="middle" font-size="11.5" fill="#171918" fill-opacity="0.8">Open Data</text>
        <text x="103" y="188" text-anchor="middle" font-size="11.5" fill="#171918" fill-opacity="0.8">+ Clima</text>

        <rect x="186" y="102" width="126" height="130" rx="14" fill="#bd431f" />
        <text x="249" y="144" text-anchor="middle" font-size="13.5" font-weight="700" fill="#f7f5ea">ETL &amp; Trimming</text>
        <text x="249" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f7f5ea">FinOps · 2× cuota</text>
        <text x="249" y="188" text-anchor="middle" font-size="11.5" fill="#f7f5ea" fill-opacity="0.92">~2 → 4+ consultas</text>

        <rect x="334" y="102" width="126" height="130" rx="14" fill="#171918" />
        <text x="397" y="144" text-anchor="middle" font-size="13.5" font-weight="700" fill="#f0eedf">Gemini API</text>
        <text x="397" y="170" text-anchor="middle" font-size="11.5" fill="#dfee97">Vercel Serverless</text>
        <text x="397" y="188" text-anchor="middle" font-size="11.5" fill="#f0eedf" fill-opacity="0.82">Agente eventos</text>

        <rect x="482" y="102" width="116" height="130" rx="14" fill="#dfee97" stroke="#171918" stroke-width="1.5" />
        <text x="540" y="144" text-anchor="middle" font-size="13.5" font-weight="700" fill="#171918">PWA + iCal</text>
        <text x="540" y="170" text-anchor="middle" font-size="11.5" fill="#171918">React UI</text>
        <text x="540" y="188" text-anchor="middle" font-size="11.5" fill="#171918">Export agenda</text>

        <path d="M 164 167 L 180 167" fill="none" stroke="#bd431f" stroke-width="2" marker-end="url(#arrow-evengo-copper)" />
        <path d="M 312 167 L 328 167" fill="none" stroke="#171918" stroke-width="2" marker-end="url(#arrow-evengo-dark)" />
        <path d="M 460 167 L 476 167" fill="none" stroke="#171918" stroke-width="2" marker-end="url(#arrow-evengo-dark)" />

        <path d="M 249 232 L 249 276 M 397 232 L 397 276 M 540 232 L 540 276" fill="none" stroke="#bd431f" stroke-width="1.6" stroke-dasharray="4 3" />

        <rect x="42" y="276" width="556" height="70" rx="14" fill="#171918" />
        <circle cx="70" cy="311" r="7" fill="#e46f48" />
        <text x="90" y="307" font-size="14.5" font-weight="700" fill="#f0eedf">CI/CD Automatizado</text>
        <text x="90" y="327" font-size="12" fill="#dfee97">Tests unitarios con Vitest · Pipeline en GitHub Actions · Payload optimizado</text>
      </svg>
    `;
  }

  if (plateId === 'gitsos') {
    return `
      <svg viewBox="0 0 640 400" role="img" aria-label="${safeLabel}" font-family="'DM Sans', system-ui, sans-serif">
        <defs>
          <marker id="arrow-gitsos-light" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#f0eedf" />
          </marker>
          <marker id="arrow-gitsos-copper" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#e46f48" />
          </marker>
        </defs>
        <rect width="640" height="400" fill="#171918" />
        <rect x="24" y="24" width="592" height="352" rx="20" fill="#171918" stroke="#f0eedf" stroke-opacity="0.22" stroke-width="1.5" />

        <rect x="46" y="44" width="256" height="28" rx="14" fill="#dfee97" />
        <text x="174" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#171918">GITSOS · STREAMING &amp; DEVTOOLS</text>

        <rect x="46" y="106" width="238" height="96" rx="14" fill="#f7f5ea" />
        <text x="64" y="136" font-size="14.5" font-weight="700" fill="#171918">Error / Merge Conflict</text>
        <text x="64" y="158" font-size="12.5" fill="#171918" fill-opacity="0.8">Logs de consola y ramas Git</text>
        <text x="64" y="178" font-size="12" font-weight="600" fill="#bd431f">Diagnóstico interactivo</text>

        <rect x="356" y="106" width="238" height="96" rx="14" fill="#e46f48" />
        <text x="374" y="136" font-size="14.5" font-weight="700" fill="#171918">Astro + React / VS Code</text>
        <text x="374" y="158" font-size="12.5" fill="#171918">Guía Web + Extensión IDE</text>
        <text x="374" y="178" font-size="12" font-weight="700" fill="#171918">Contexto de flujo de trabajo</text>

        <rect x="356" y="248" width="238" height="98" rx="14" fill="#f0eedf" />
        <text x="374" y="278" font-size="14.5" font-weight="700" fill="#171918">Gemini API</text>
        <text x="374" y="299" font-size="13.5" font-weight="700" fill="#bd431f">(Streaming)</text>
        <text x="374" y="322" font-size="12" fill="#171918" fill-opacity="0.8">Respuestas progresivas en vivo</text>

        <rect x="46" y="248" width="238" height="98" rx="14" fill="#dfee97" />
        <text x="64" y="278" font-size="14.5" font-weight="700" fill="#171918">Resolución Paso a Paso</text>
        <text x="64" y="300" font-size="12.5" fill="#171918">Comandos seguros de rescate</text>
        <text x="64" y="322" font-size="12" font-weight="700" fill="#9a3416">VS Code Marketplace · Open VSX</text>

        <path d="M 284 154 L 350 154" fill="none" stroke="#f0eedf" stroke-width="2.4" marker-end="url(#arrow-gitsos-light)" />
        <path d="M 475 202 L 475 242" fill="none" stroke="#e46f48" stroke-width="2.4" marker-end="url(#arrow-gitsos-copper)" />
        <path d="M 356 297 L 290 297" fill="none" stroke="#f0eedf" stroke-width="2.4" marker-end="url(#arrow-gitsos-light)" />
      </svg>
    `;
  }

  if (plateId === 'gogym') {
    return `
      <svg viewBox="0 0 640 400" role="img" aria-label="${safeLabel}" font-family="'DM Sans', system-ui, sans-serif">
        <defs>
          <marker id="arrow-gogym-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#171918" />
          </marker>
          <marker id="arrow-gogym-copper" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#bd431f" />
          </marker>
        </defs>
        <rect width="640" height="400" fill="#f0eedf" />
        <rect x="24" y="24" width="592" height="352" rx="20" fill="#f7f5ea" stroke="#171918" stroke-opacity="0.16" stroke-width="1.5" />

        <rect x="48" y="44" width="254" height="28" rx="14" fill="#dfee97" stroke="#171918" stroke-opacity="0.2" />
        <text x="175" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#171918">GOGYM · DESPLIEGUE ON-PREMISE ×2</text>

        <rect x="48" y="146" width="146" height="108" rx="14" fill="#f0eedf" stroke="#171918" stroke-width="1.5" />
        <circle cx="68" cy="172" r="5" fill="#bd431f" />
        <text x="80" y="176" font-size="13.5" font-weight="700" fill="#171918">Web Admin</text>
        <text x="64" y="200" font-size="12" fill="#171918" fill-opacity="0.8">React · Roles RBAC</text>
        <text x="64" y="220" font-size="12" fill="#171918" fill-opacity="0.8">Check-in y socios</text>

        <rect x="234" y="146" width="148" height="108" rx="14" fill="#171918" />
        <text x="250" y="178" font-size="14" font-weight="700" fill="#f0eedf">NestJS API</text>
        <text x="250" y="202" font-size="12" fill="#dfee97">Auth JWT · Roles</text>
        <text x="250" y="222" font-size="12" fill="#f0eedf" fill-opacity="0.82">Asistencia y cuotas</text>

        <rect x="422" y="88" width="170" height="92" rx="14" fill="#bd431f" />
        <text x="438" y="118" font-size="14" font-weight="700" fill="#f7f5ea">MongoDB</text>
        <text x="438" y="139" font-size="12.5" font-weight="500" fill="#f7f5ea">Instancia local</text>
        <text x="438" y="159" font-size="11.5" fill="#f7f5ea" fill-opacity="0.92">2 gimnasios on-premise</text>

        <rect x="422" y="220" width="170" height="112" rx="14" fill="#171918" stroke="#bd431f" stroke-width="2" />
        <rect x="438" y="234" width="84" height="20" rx="10" fill="#dfee97" />
        <text x="480" y="248" text-anchor="middle" font-size="10.5" font-weight="700" fill="#171918">OPERACIÓN</text>
        <text x="438" y="276" font-size="14" font-weight="700" fill="#f0eedf">Control Morosidad</text>
        <text x="438" y="298" font-size="11.5" font-weight="500" fill="#e46f48">Métricas y reemplazo</text>
        <text x="438" y="314" font-size="11.5" font-weight="500" fill="#e46f48">de registro en papel</text>

        <path d="M 194 200 L 228 200" fill="none" stroke="#171918" stroke-width="2.2" marker-end="url(#arrow-gogym-dark)" />
        <path d="M 382 182 L 402 182 L 402 134 L 416 134" fill="none" stroke="#bd431f" stroke-width="2.2" marker-end="url(#arrow-gogym-copper)" />
        <path d="M 382 218 L 402 218 L 402 276 L 416 276" fill="none" stroke="#171918" stroke-width="2.2" marker-end="url(#arrow-gogym-dark)" />
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 640 400" role="img" aria-label="${safeLabel}" font-family="'DM Sans', system-ui, sans-serif">
      <defs>
        <marker id="arrow-fabric-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#171918" />
        </marker>
        <marker id="arrow-fabric-copper" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#bd431f" />
        </marker>
      </defs>
      <rect width="640" height="400" fill="#f0eedf" />
      <rect x="24" y="24" width="592" height="352" rx="20" fill="#f7f5ea" stroke="#171918" stroke-opacity="0.16" stroke-width="1.5" />

      <rect x="42" y="42" width="276" height="28" rx="14" fill="#171918" />
      <text x="180" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dfee97">MICROSOFT FABRIC · LAKEHOUSE MEDALLÓN</text>

      <rect x="42" y="106" width="94" height="122" rx="12" fill="#f0eedf" stroke="#171918" stroke-width="1.5" />
      <text x="89" y="148" text-anchor="middle" font-size="13.5" font-weight="700" fill="#171918">SQL</text>
      <text x="89" y="166" text-anchor="middle" font-size="13.5" font-weight="700" fill="#171918">Server</text>
      <text x="89" y="196" text-anchor="middle" font-size="11" fill="#171918" fill-opacity="0.78">Origen OLTP</text>

      <rect x="158" y="106" width="96" height="122" rx="12" fill="#171918" />
      <text x="206" y="148" text-anchor="middle" font-size="13.5" font-weight="700" fill="#f0eedf">Data</text>
      <text x="206" y="166" text-anchor="middle" font-size="13.5" font-weight="700" fill="#f0eedf">Gateway</text>
      <text x="206" y="196" text-anchor="middle" font-size="11" fill="#dfee97">On-Premises</text>

      <rect x="272" y="88" width="326" height="156" rx="16" fill="#f0eedf" stroke="#171918" stroke-opacity="0.22" stroke-dasharray="5 4" />

      <rect x="284" y="106" width="90" height="122" rx="12" fill="#f7f5ea" stroke="#171918" stroke-width="1.5" />
      <text x="329" y="152" text-anchor="middle" font-size="13.5" font-weight="700" fill="#171918">Landing</text>
      <text x="329" y="176" text-anchor="middle" font-size="11" fill="#171918" fill-opacity="0.78">Ingesta</text>
      <text x="329" y="192" text-anchor="middle" font-size="11" fill="#171918" fill-opacity="0.78">dinámica</text>

      <rect x="390" y="106" width="90" height="122" rx="12" fill="#bd431f" />
      <text x="435" y="152" text-anchor="middle" font-size="13.5" font-weight="700" fill="#f7f5ea">Bronze</text>
      <text x="435" y="176" text-anchor="middle" font-size="11" fill="#f7f5ea" fill-opacity="0.92">Raw</text>
      <text x="435" y="192" text-anchor="middle" font-size="11" fill="#f7f5ea" fill-opacity="0.92">histórico</text>

      <rect x="496" y="106" width="90" height="122" rx="12" fill="#dfee97" stroke="#171918" stroke-width="1.5" />
      <text x="541" y="152" text-anchor="middle" font-size="13.5" font-weight="700" fill="#171918">Silver</text>
      <text x="541" y="176" text-anchor="middle" font-size="11" fill="#171918">SQL curado</text>
      <text x="541" y="192" text-anchor="middle" font-size="11" fill="#171918">Power BI</text>

      <path d="M 136 167 L 152 167" fill="none" stroke="#171918" stroke-width="2" marker-end="url(#arrow-fabric-dark)" />
      <path d="M 254 167 L 278 167" fill="none" stroke="#bd431f" stroke-width="2" marker-end="url(#arrow-fabric-copper)" />
      <path d="M 374 167 L 384 167" fill="none" stroke="#171918" stroke-width="2" marker-end="url(#arrow-fabric-dark)" />
      <path d="M 480 167 L 490 167" fill="none" stroke="#171918" stroke-width="2" marker-end="url(#arrow-fabric-dark)" />

      <path d="M 329 228 L 329 278 M 435 228 L 435 278 M 541 228 L 541 278" fill="none" stroke="#bd431f" stroke-width="1.6" stroke-dasharray="4 3" />

      <rect x="42" y="278" width="556" height="68" rx="14" fill="#171918" />
      <circle cx="70" cy="312" r="7" fill="#e46f48" />
      <text x="90" y="308" font-size="14.5" font-weight="700" fill="#f0eedf">Metadatos / Watermark Audit</text>
      <text x="90" y="328" font-size="12" fill="#dfee97">Control incremental · Trazabilidad lote / timestamp · Reintentos determinísticos</text>
    </svg>
  `;
}

function applyTheme(nextTheme) {
  theme = nextTheme === 'dark' ? 'dark' : 'light';
  if (theme === 'dark') {
    document.documentElement.dataset.theme = 'dark';
  } else {
    delete document.documentElement.dataset.theme;
  }

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'dark' ? '#141513' : '#f0eedf');
  }

  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    const t = COPY[lang];
    toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    toggle.setAttribute('aria-label', theme === 'dark' ? t.themeToLight : t.themeToDark);
  }

  try {
    localStorage.setItem('kg-theme', theme);
  } catch (e) {}
}

function renderProjectFilters() {
  const t = COPY[lang];
  const filtersEl = document.getElementById('projectFilters');
  if (!filtersEl) return;

  filtersEl.setAttribute('aria-label', t.filterLabel);
  filtersEl.innerHTML = t.projectFilters
    .map(
      (f) => `
        <button
          type="button"
          class="filter-pill"
          data-filter="${f.id}"
          aria-pressed="${String(activeProjectFilter === f.id)}"
        >${f.label}</button>
      `
    )
    .join('');
}

function renderProjectsList() {
  const t = COPY[lang];
  const listEl = document.getElementById('projectsList');
  if (!listEl) return;

  const filtered = PROJECTS.filter(
    (proj) => activeProjectFilter === 'all' || proj.categories.includes(activeProjectFilter)
  );

  listEl.innerHTML = filtered
    .map((proj) => {
      const mediaHtml = proj.image
        ? `<img src="${proj.image}" alt="${escapeHtml(proj.name)} — ${escapeHtml(t.shotAlt)}" loading="lazy" />`
        : renderProjectPlate(proj.plate, proj.name, t.plateAlt);

      const demoHtml = proj.demo
        ? `<a href="${proj.demo}" target="_blank" rel="noopener noreferrer">${t.demo}</a>`
        : '';

      const caseStudyHtml = proj.caseStudy
        ? `<button type="button" class="proj-case-btn" data-case-study="${proj.id}">${t.caseStudyBtn}</button>`
        : '';

      const repoHtml = proj.repo
        ? `<a href="${proj.repo}" target="_blank" rel="noopener noreferrer">${t.repo}</a>`
        : '';

      let marketplaceHtml = '';
      if (proj.marketplace) {
        marketplaceHtml = `<a href="${proj.marketplace}" target="_blank" rel="noopener noreferrer">${t.marketplaceBtn}</a>`;
      } else if (proj.marketplace === '') {
        marketplaceHtml = `<span class="proj-badge">${t.marketplaceBadge}</span>`;
      }

      const openVsxHtml = proj.openVsx
        ? `<a href="${proj.openVsx}" target="_blank" rel="noopener noreferrer">${t.openVsxBtn}</a>`
        : '';

      const accessHtml = proj.accessNote
        ? `<span class="proj-private">${proj.accessNote[lang]}</span>`
        : '';

      return `
        <article class="proj-card">
          <figure class="proj-media">${mediaHtml}</figure>
          <div class="proj-body">
            <span class="proj-meta">${proj.context[lang]}</span>
            <h3 class="proj-title">${proj.name}</h3>
            <p class="proj-impact">${proj.impact[lang]}</p>
            <p class="proj-desc">${proj.description[lang]}</p>
            <p class="proj-key"><strong>${t.keyDecision}</strong>${proj.key[lang]}</p>
            <ul class="proj-stack">${proj.stack.map((tech) => `<li>${tech}</li>`).join('')}</ul>
            <div class="proj-links">${demoHtml}${caseStudyHtml}${repoHtml}${marketplaceHtml}${openVsxHtml}${accessHtml}</div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderStack() {
  const t = COPY[lang];
  const gridEl = document.getElementById('stackGrid');
  if (!gridEl) return;

  gridEl.innerHTML = STACK.map(
    (cat) => `
      <article class="stack-card ${cat.tier === 'ecosystem' ? 'is-ecosystem' : ''}">
        <span class="stack-tier">${t.stackTierLabels[cat.tier]}</span>
        <h3>${cat.label[lang]}</h3>
        <ul class="stack-card-list">
          ${cat.items.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </article>
    `
  ).join('');
}

function openCaseStudy(projectId, shouldShowModal = true) {
  const modal = document.getElementById('caseModal');
  const kickerEl = document.getElementById('caseModalKicker');
  const titleEl = document.getElementById('caseModalTitle');
  const closeBtn = document.getElementById('caseModalClose');
  const bodyEl = document.getElementById('caseModalBody');
  if (!modal || !kickerEl || !titleEl || !bodyEl) return;

  const proj = PROJECTS.find((item) => item.id === projectId);
  if (!proj || !proj.caseStudy) return;

  const t = COPY[lang];
  const cs = proj.caseStudy[lang];
  activeCaseStudyId = projectId;

  kickerEl.textContent = proj.context[lang];
  titleEl.textContent = proj.name;
  if (closeBtn) closeBtn.setAttribute('aria-label', t.modalCloseLabel);

  bodyEl.innerHTML = `
    <p class="proj-impact">${proj.impact[lang]}</p>
    <div class="case-modal-grid">
      <section class="case-modal-block">
        <h3>${t.modalProblemTitle}</h3>
        <p>${cs.problem}</p>
      </section>
      <section class="case-modal-block">
        <h3>${t.modalArchTitle}</h3>
        <ol>${cs.architectureSteps.map((step) => `<li>${step}</li>`).join('')}</ol>
      </section>
      <section class="case-modal-block">
        <h3>${t.modalDecisionsTitle}</h3>
        <ul>${cs.decisions.map((decision) => `<li>${decision}</li>`).join('')}</ul>
      </section>
      <section class="case-modal-block">
        <h3>${t.modalOutcomeTitle}</h3>
        <p>${cs.outcome}</p>
      </section>
    </div>
    <ul class="case-modal-stack">${proj.stack.map((tech) => `<li>${tech}</li>`).join('')}</ul>
  `;

  if (shouldShowModal && !modal.open) {
    modal.showModal();
  }
}

function renderPage() {
  const t = COPY[lang];
  document.documentElement.lang = lang;
  document.title = t.pageTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', t.pageDescription);

  const skip = document.getElementById('skipLink');
  if (skip) skip.textContent = t.skip;

  const nav = document.getElementById('nav');
  if (nav) {
    nav.setAttribute('aria-label', t.navLabel);
    nav.innerHTML = t.nav.map((label, idx) => `<a href="#${SECTION_IDS[idx]}">${label}</a>`).join('');
  }

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });

  document.querySelectorAll('[data-cv-link]').forEach((link) => {
    link.textContent = t.cv;
    link.setAttribute('href', t.cvFile);
    link.setAttribute('download', t.cvDownloadName);
  });

  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.setAttribute('aria-label', theme === 'dark' ? t.themeToLight : t.themeToDark);
  }

  const heroEyebrow = document.getElementById('heroEyebrow');
  if (heroEyebrow) heroEyebrow.textContent = t.heroEyebrow;

  const heroTitle = document.getElementById('heroTitle');
  if (heroTitle) heroTitle.innerHTML = t.heroTitle;

  const heroBio = document.getElementById('heroBio');
  if (heroBio) heroBio.textContent = t.heroBio;

  const heroAvailability = document.getElementById('heroAvailability');
  if (heroAvailability) heroAvailability.textContent = t.heroAvailability;

  const heroPrimary = document.getElementById('heroPrimary');
  if (heroPrimary) heroPrimary.textContent = t.heroPrimary;

  const heroSecondary = document.getElementById('heroSecondary');
  if (heroSecondary) heroSecondary.textContent = t.heroSecondary;

  const actionBtn = document.getElementById('action');
  if (actionBtn) actionBtn.textContent = t.heroAction;

  const responseEl = document.getElementById('response');
  if (responseEl && responseEl.textContent.trim()) {
    responseEl.textContent = lang === 'en' ? 'Hi. You have my full attention.' : 'Hola. Ya tienes toda mi atención.';
  }

  const visual = document.getElementById('visual');
  if (visual) visual.setAttribute('aria-label', t.visualLabel);

  const proofBar = document.getElementById('proofBar');
  if (proofBar) proofBar.setAttribute('aria-label', t.proofLabel);

  const proofGrid = document.getElementById('proofGrid');
  if (proofGrid) {
    proofGrid.innerHTML = t.proofStats
      .map(
        (stat) => `
          <li class="proof-item">
            <strong>${stat.value}</strong>
            <span>${stat.label}</span>
          </li>
        `
      )
      .join('');
  }

  document.getElementById('aboutTitle').textContent = t.aboutTitle;
  document.getElementById('aboutProse').textContent = t.aboutProse;
  document.getElementById('nowHeading').textContent = t.nowHeading;
  document.getElementById('nowList').innerHTML = t.nowItems.map((item) => `<li>${item}</li>`).join('');

  document.getElementById('valueTitle').textContent = t.valueTitle;
  document.getElementById('valueLead').textContent = t.valueLead;
  document.getElementById('valueList').innerHTML = t.values
    .map(
      ([heading, body], idx) => `
      <li class="value-item">
        <span class="value-num" aria-hidden="true">${String(idx + 1).padStart(2, '0')}</span>
        <div>
          <h3>${heading}</h3>
          <p>${body}</p>
        </div>
      </li>
    `
    )
    .join('');

  document.getElementById('projectsTitle').textContent = t.projectsTitle;
  document.getElementById('projectsLead').textContent = t.projectsLead;
  renderProjectFilters();
  renderProjectsList();

  document.getElementById('expTitle').textContent = t.expTitle;
  document.getElementById('timeline').innerHTML = `
    <h3>${t.jobTitle}</h3>
    <p class="timeline-when">${t.jobWhen}</p>
    <ul>${t.jobItems.map((item) => `<li>${item}</li>`).join('')}</ul>
  `;

  document.getElementById('stackTitle').textContent = t.stackTitle;
  document.getElementById('stackLead').textContent = t.stackLead;
  renderStack();

  document.getElementById('eduTitle').textContent = t.eduTitle;
  document.getElementById('certsGrid').innerHTML = `
    <article class="cert-card">
      <span class="cert-label">${t.certOfficial}</span>
      <h3>${t.certAwsTitle}</h3>
      <p>${t.certAwsDesc}</p>
      <a class="cert-verify" href="${PROFILE.credly}" target="_blank" rel="noopener noreferrer">${t.certVerify}</a>
    </article>
    <article class="cert-card is-prep">
      <span class="cert-label">${t.certPrepLabel}</span>
      <h3>${t.certDpTitle}</h3>
      <p>${t.certDpDesc}</p>
    </article>
    <article class="cert-card is-completed">
      <span class="cert-label">${t.certGoogleLabel}</span>
      <h3>${t.certGoogleTitle}</h3>
      <p>${t.certGoogleDesc}</p>
    </article>
  `;

  document.getElementById('eduList').innerHTML = t.edu
    .map(
      ([when, title, detail, tag]) => `
      <article class="edu-row">
        <div class="edu-meta">
          <time>${when}</time>
          ${tag ? `<span class="edu-tag">${tag}</span>` : ''}
        </div>
        <div>
          <h3>${title}</h3>
          ${detail ? `<p>${detail}</p>` : ''}
        </div>
      </article>
    `
    )
    .join('');

  document.getElementById('contactTitle').textContent = t.contactTitle;
  document.getElementById('contactLead').textContent = t.contactLead;
  document.getElementById('copyEmail').textContent = t.copyBtn;
  document.getElementById('labelName').textContent = t.formName;
  document.getElementById('labelEmail').textContent = t.formEmail;
  document.getElementById('labelMessage').textContent = t.formMessage;
  document.getElementById('formSubmit').textContent = t.formSubmit;
  document.getElementById('footerCopy').textContent = t.footerCopy;

  const caseModal = document.getElementById('caseModal');
  if (caseModal && caseModal.open && activeCaseStudyId) {
    openCaseStudy(activeCaseStudyId, false);
  }
}

function bindEvents() {
  const header = document.getElementById('siteHeader');
  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  const caseModal = document.getElementById('caseModal');
  if (caseModal) {
    caseModal.addEventListener('click', (event) => {
      if (event.target === caseModal) {
        caseModal.close();
      }
    });
    caseModal.addEventListener('close', () => {
      activeCaseStudyId = null;
    });
  }

  document.addEventListener('click', (event) => {
    const langBtn = event.target.closest('[data-lang]');
    if (langBtn) {
      const nextLang = langBtn.dataset.lang;
      if (nextLang === 'es' || nextLang === 'en') {
        lang = nextLang;
        try {
          localStorage.setItem('kg-lang', lang);
        } catch (e) {}
        renderPage();
      }
      return;
    }

    const themeBtn = event.target.closest('#themeToggle');
    if (themeBtn) {
      applyTheme(theme === 'dark' ? 'light' : 'dark');
      return;
    }

    const filterBtn = event.target.closest('[data-filter]');
    if (filterBtn) {
      const nextFilter = filterBtn.dataset.filter;
      if (nextFilter && nextFilter !== activeProjectFilter) {
        activeProjectFilter = nextFilter;
        renderProjectFilters();
        renderProjectsList();
      }
      return;
    }

    const caseBtn = event.target.closest('[data-case-study]');
    if (caseBtn) {
      openCaseStudy(caseBtn.dataset.caseStudy, true);
      return;
    }

    const closeBtn = event.target.closest('#caseModalClose');
    if (closeBtn && caseModal && caseModal.open) {
      caseModal.close();
      return;
    }

    const copyBtn = event.target.closest('#copyEmail');
    if (copyBtn) {
      const feedback = document.getElementById('copyFeedback');
      const fallbackCopy = () => {
        const helper = document.createElement('textarea');
        helper.value = PROFILE.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        try {
          document.execCommand('copy');
        } catch (e) {}
        helper.remove();
      };

      (navigator.clipboard ? navigator.clipboard.writeText(PROFILE.email) : Promise.reject()).catch(fallbackCopy);
      if (feedback) {
        feedback.textContent = COPY[lang].copyOk;
        window.setTimeout(() => {
          feedback.textContent = '';
        }, 2400);
      }
    }
  });

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const t = COPY[lang];
      const feedback = document.getElementById('formFeedback');
      const submitBtn = document.getElementById('formSubmit');

      if (feedback) feedback.textContent = t.formWait;
      if (submitBtn) submitBtn.disabled = true;

      try {
        const response = await fetch(PROFILE.formspree, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });

        if (response.ok) {
          if (feedback) feedback.textContent = t.formOk;
          form.reset();
        } else if (feedback) {
          feedback.textContent = t.formErr;
        }
      } catch (e) {
        if (feedback) feedback.textContent = t.formErr;
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
}

function init() {
  applyTheme(theme);
  renderPage();
  bindEvents();
  mountScene('tilo');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}

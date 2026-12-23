# Katherine Lujan Gomez — Portfolio

Portfolio profesional bilingüe (**ES / EN**) de **Katherine Lujan Gomez** (**Full-Stack & Applied AI Engineer** · `TypeScript · React · Next.js · NestJS · Python · FastAPI · Google Gemini · AWS CLF-C02`), migrado a **Next.js (App Router)** con **TypeScript estricto**, **Tailwind CSS v4** y escena interactiva 3D de **Tilo** en **Three.js**.

---

## Arquitectura y Fuente Única de Verdad

- **Fuente única de datos:** [`src/data/portfolio.data.ts`](./src/data/portfolio.data.ts) tipa todo el perfil profesional, certificaciones, formación, matriz de habilidades y los 6 casos de estudio unificados (`GitSOS`, `EvenGo`, `GoGYM`, `CodeScribe AI`, `Medora` y `PresupuestApp`), sincronizados con [`PORTFOLIO_MASTER_CONTENT.md`](./PORTFOLIO_MASTER_CONTENT.md).
- **Soporte bilingüe ES / EN:** [`src/lib/locale.ts`](./src/lib/locale.ts) y [`src/data/i18n.ts`](./src/data/i18n.ts) sincronizan el idioma en `localStorage` (`kg-lang`), traducen toda la interfaz y casos de estudio sin *hydration mismatch* y enlazan automáticamente al CV correspondiente (`ES` / `EN`).
- **Copy alineado LinkedIn & CV:** [`LINKEDIN_AND_CV_COPY.md`](./LINKEDIN_AND_CV_COPY.md).
- **Auditoría de empleabilidad:** [`TA_PORTFOLIO_AUDIT.md`](./TA_PORTFOLIO_AUDIT.md).
- **Estética Tilo (Light / Dark):** Tokens CSS en [`src/app/globals.css`](./src/app/globals.css) con soporte de tema claro (`#f0eedf`) y oscuro (`#141513`), tipografías locales servidas mediante `next/font/google` (`Manrope` y `DM Sans`) y degradación limpia a ilustración SVG si WebGL no está disponible o está activo `prefers-reduced-motion`.
- **Páginas estáticas generadas en build:**
  - `/` (`src/app/page.tsx`): Hero con propuesta de valor en 15 segundos, indicadores verificables, explorador interactivo de proyectos con filtros por categoría y tecnología, matriz de habilidades, certificaciones, formación y contacto.
  - `/projects/[slug]` (`src/app/projects/[slug]/page.tsx`): Casos de estudio detallados generados estáticamente para los 6 proyectos (`gitsos`, `evengo`, `gogym`, `codescribe-ai`, `medora`, `presupuestapp`).

---

## Estructura de Carpetas

```text
c:\proyectos\Portfolio\
├── PORTFOLIO_MASTER_CONTENT.md     # Documento editorial maestro sincronizado
├── TA_PORTFOLIO_AUDIT.md           # Auditoría crítica de Talent Acquisition
├── LINKEDIN_AND_CV_COPY.md         # Copy ATS-friendly para LinkedIn y CV (ES / EN)
├── next.config.ts                  # Configuración Next.js (AVIF/WebP)
├── tsconfig.json                   # TypeScript strict + alias @/*
├── postcss.config.mjs              # Tailwind CSS v4 PostCSS plugin
├── eslint.config.mjs               # ESLint flat config (next/core-web-vitals + typescript)
├── public/
│   ├── favicon.svg
│   ├── cv/                         # CVs descargables ES y EN
│   └── images/                     # og-cover.png (portada al compartir)
└── src/
    ├── lib/
    │   └── locale.ts               # Store bilingüe ES/EN con useSyncExternalStore
    ├── data/
    │   ├── portfolio.data.ts       # Única fuente de verdad tipada (ES)
    │   └── i18n.ts                 # UI_COPY (ES/EN) + traducciones tipadas (EN)
    ├── components/
    │   ├── layout/                 # Navbar, LanguageSwitch, ThemeToggle, Footer
    │   ├── home/                   # HomeContent (cliente bilingüe)
    │   ├── hero/                   # TiloStage (Three.js + fallback SVG)
    │   ├── projects/               # ProjectsExplorer, ProjectDetailContent y diagramas interactivos
    │   ├── contact/                # ContactSection (copia rápida + Formspree)
    │   └── icons/                  # BrandIcons (GitHub, LinkedIn)
    └── app/
        ├── globals.css             # Tokens Tilo + @theme inline Tailwind v4
        ├── layout.tsx              # SEO Metadata, OG, JSON-LD, anti-FOUC (tema + idioma)
        ├── page.tsx                # Home (Server Component)
        ├── not-found.tsx           # 404 bilingüe
        └── projects/[slug]/page.tsx# Caso de estudio dinámico estático (SSG)
```

---

## Scripts Disponibles

```bash
npm install
npm run dev        # Servidor de desarrollo Next.js
npm run typecheck  # Validación TypeScript estricta (tsc --noEmit)
npm run lint       # ESLint (Core Web Vitals + TypeScript)
npm run build      # Compilación de producción y generación estática
npm run start      # Servidor de producción local
```

## Despliegue estático en Amplify

La app usa hosting estático. `npm run build` exporta `out/`; el archivo `amplify.yml` prueba y publica esa carpeta. Para validar localmente, ejecutá `node tests/check-static-export.mjs` después del build. No apuntar Amplify a `dist/` (salida de la versión anterior en Vite).

Los seis casos muestran diagramas ES/EN sin capturas de demo. CodeScribe usa su recorrido original y los demás usan `ProjectArchitecture` con datos de `src/data/project-architecture.ts`. Todos usan la misma paleta, controles opcionales y una vista vertical en pantallas chicas.

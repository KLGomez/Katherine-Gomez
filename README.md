# Katherine Lujan Gomez — Portfolio

Portfolio profesional de **Katherine Lujan Gomez** (**Full-Stack & Applied AI Engineer** · `TypeScript · React · Next.js · NestJS · Python · FastAPI · Google Gemini · AWS CLF-C02`), migrado a **Next.js (App Router)** con **TypeScript estricto**, **Tailwind CSS v4** y escena interactiva 3D de **Tilo** en **Three.js**.

---

## Arquitectura y Fuente Única de Verdad

- **Fuente única de datos:** [`src/data/portfolio.data.ts`](./src/data/portfolio.data.ts) tipa todo el perfil profesional, certificaciones, formación, matriz de habilidades y los 5 casos de estudio unificados (`GitSOS`, `EvenGo`, `GoGYM`, `CodeScribe AI` y `Medora`), sincronizados con [`PORTFOLIO_MASTER_CONTENT.md`](./PORTFOLIO_MASTER_CONTENT.md).
- **Auditoría de empleabilidad:** [`TA_PORTFOLIO_AUDIT.md`](./TA_PORTFOLIO_AUDIT.md).
- **Estética Tilo (Light / Dark):** Tokens CSS en [`src/app/globals.css`](./src/app/globals.css) con soporte de tema claro (`#f0eedf`) y oscuro (`#141513`), tipografías locales servidas mediante `next/font/google` (`Manrope` y `DM Sans`) y degradación limpia a ilustración SVG si WebGL no está disponible o está activo `prefers-reduced-motion`.
- **Páginas estáticas generadas en build:**
  - `/` (`src/app/page.tsx`): Hero con propuesta de valor en 15 segundos, indicadores verificables, explorador interactivo de proyectos con filtros por categoría y tecnología, matriz de habilidades, certificaciones, formación y contacto.
  - `/projects/[slug]` (`src/app/projects/[slug]/page.tsx`): Casos de estudio detallados generados estáticamente para los 5 proyectos (`gitsos`, `evengo`, `gogym`, `codescribe-ai`, `medora`).

---

## Estructura de Carpetas

```text
c:\proyectos\Portfolio\
├── PORTFOLIO_MASTER_CONTENT.md     # Documento editorial maestro sincronizado
├── TA_PORTFOLIO_AUDIT.md           # Auditoría crítica de Talent Acquisition
├── next.config.ts                  # Configuración Next.js (AVIF/WebP)
├── tsconfig.json                   # TypeScript strict + alias @/*
├── postcss.config.mjs              # Tailwind CSS v4 PostCSS plugin
├── eslint.config.mjs               # ESLint flat config (next/core-web-vitals + typescript)
├── public/
│   ├── favicon.svg
│   ├── cv/                         # CVs descargables ES y EN
│   └── images/                     # gitsos.jpg, evengo.jpg, gogym.jpg, og-cover.png
└── src/
    ├── data/
    │   └── portfolio.data.ts       # Única fuente de verdad tipada
    ├── components/
    │   ├── layout/                 # Navbar, ThemeToggle, Footer
    │   ├── hero/                   # TiloStage (Three.js + fallback SVG)
    │   ├── projects/               # ProjectsExplorer (filtros + cards), ProjectPlate
    │   └── contact/                # ContactSection (copia rápida + Formspree)
    └── app/
        ├── globals.css             # Tokens Tilo + @theme inline Tailwind v4
        ├── layout.tsx              # SEO Metadata, OG, JSON-LD, anti-FOUC
        ├── page.tsx                # Home
        ├── not-found.tsx           # 404
        └── projects/[slug]/page.tsx# Caso de estudio dinámico estático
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

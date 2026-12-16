# Arquitectura del Portfolio — Katherine Lujan Gomez

Este documento explica cómo está diseñado, tipado y conectado el portfolio profesional de **Katherine Lujan Gomez** (*Full-Stack & Applied AI Engineer*), construido con **Next.js 16 (App Router)**, **React 19**, **TypeScript estricto** y **Tailwind CSS v4**.

---

## 1. Mapa General (Big Picture)

### ¿Qué problema resuelve?
Presenta el posicionamiento profesional (**Full-Stack & Applied AI Engineer · TypeScript · Python · AWS CLF-C02**), métricas verificables (`proofStats`), 5 casos de estudio técnicos profundos en rutas estáticas dedicadas (`/projects/[slug]`), matriz de habilidades por dominio, certificaciones, formación académica y canales de contacto directo, manteniendo la identidad visual **Tilo** (tema claro crema/cobre y oscuro obsidiana/lima) y una escena 3D interactiva en WebGL con degradación limpia a SVG.

### Actores, entradas, decisiones y salidas
- **Fuente única de verdad (`src/data/portfolio.data.ts`) e i18n (`src/data/i18n.ts`, `src/lib/locale.ts`):** centralizan `profileData`/`profileDataEn`, `projectsData`/`projectsDataEn`, `UI_COPY` (`ES`/`EN`), `PROJECT_CATEGORIES`, `ALL_PROJECT_TAGS` y los helpers `getProjectBySlug` e `isValidExternalUrl`.
- **Capa Server Components / SSG (`src/app/`):** `RootLayout`, `HomePage`, `ProjectDetailPage` (pre-renderizado en build time con `generateStaticParams` y `generateMetadata`).
- **Capa Client Components (`'use client'`):** encapsula estado interactivo, idioma (`LanguageSwitch`, `HomeContent`, `ProjectDetailContent`, `NotFoundPage`), tema (`ThemeToggle`), Three.js (`TiloStage`), filtros (`ProjectsExplorer`) y contacto (`ContactSection`).
- **Estáticos (`public/`):** `favicon.svg`, `images/og-cover.png`, diagramas SVG localizados renderizados por `ProjectPlate` y CVs (`cv/CV_Katherine_Gomez.pdf` y `cv/CV_Katherine_Gomez_en.pdf`).
- **Salidas externas:** envío `POST` a **Formspree** (`profileData.contact.formspree`) con campo honeypot `_gotcha` y enlaces verificados (GitHub, LinkedIn, Credly, WhatsApp, demos y VS Code Marketplace).

### Diagrama 1 — Arquitectura General y Flujo de Datos

```mermaid
flowchart TD
    DATA["src/data/portfolio.data.ts\n(Única fuente de verdad tipada:\nprofileData, projectsData, helpers)"]

    subgraph SSG["Capa Server Components (Next.js App Router)"]
        LAYOUT["src/app/layout.tsx\n(RootLayout: Fuentes Google, Metadata/OG,\nJSON-LD Person, Script Anti-FOUC)"]
        HOME["src/app/page.tsx\n(HomePage: Hero, Proof Bar, Stack y Pilares,\nSobre mí, Certificaciones, Educación)"]
        SLUG["src/app/projects/[slug]/page.tsx\n(generateStaticParams + generateMetadata\n+ Caso de Estudio completo)"]
        NF["src/app/not-found.tsx\n(404 personalizado)"]
        FOOTER["src/components/layout/Footer.tsx\n(Enlaces, CVs ES/EN)"]
        PLATE["src/components/projects/ProjectPlate.tsx\n(Placas SVG: codescribe-ai, medora)"]
    end

    subgraph CLIENT["Capa Client Components ('use client')"]
        NAV["src/components/layout/Navbar.tsx\n(Navegación sticky + Menú móvil)"]
        THEME["src/components/layout/ThemeToggle.tsx\n(useSyncExternalStore + localStorage)"]
        TILO["src/components/hero/TiloStage.tsx\n(Three.js WebGL lazy + fallback SVG)"]
        EXP["src/components/projects/ProjectsExplorer.tsx\n(Filtros por categoría/tag + Cards)"]
        CONTACT["src/components/contact/ContactSection.tsx\n(Copiar email + POST Formspree)"]
    end

    PUB["public/\n(favicon.svg, images/*.jpg, og-cover.png, cv/*.pdf)"]
    EXT["Servicios Externos\n(Formspree, Credly, GitHub, LinkedIn, WhatsApp)"]

    DATA --> LAYOUT
    DATA --> HOME
    DATA --> SLUG
    DATA --> FOOTER
    DATA --> NAV
    DATA --> EXP
    DATA --> CONTACT

    LAYOUT --> NAV
    LAYOUT --> HOME
    LAYOUT --> SLUG
    LAYOUT --> NF
    LAYOUT --> FOOTER

    NAV --> THEME
    HOME --> TILO
    HOME --> EXP
    HOME --> CONTACT
    EXP --> PLATE
    SLUG --> PLATE

    PUB --> LAYOUT
    PUB --> EXP
    PUB --> SLUG
    PUB --> FOOTER
    CONTACT --> EXT
```

---

## 2. Recorrido por Capas y Archivos (en orden lógico de ejecución)

### Capa 1: Configuración y Compilación
- **`package.json`:** define Next.js `^16.1.6`, React `^19.2.4`, Three.js `^0.186.0`, `lucide-react`, Tailwind CSS `^4.1.18` (`@tailwindcss/postcss`) y TypeScript `^5.8.2`. Scripts: `dev`, `build`, `start`, `lint` (`eslint .`) y `typecheck` (`tsc --noEmit`).
- **`tsconfig.json`:** activa `strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitReturns: true`, `noUnusedLocals: true`, `noUnusedParameters: true` y alias `@/* -> ./src/*`, excluyendo `archive` y `docs`.
- **`next.config.ts`:** habilita formatos modernos `['image/avif', 'image/webp']` para `next/image`.
- **`postcss.config.mjs` & `eslint.config.mjs`:** configuran `@tailwindcss/postcss` y la configuración flat de ESLint (`eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`).

### Capa 2: Única Fuente de Verdad Tipada
- **`src/data/portfolio.data.ts`:**
  - Define interfaces estrictas para perfil (`ProfileData`, `TechnicalPillar`, `SkillCategory`, `CertificationItem`, `EducationItem`) y proyectos (`ProjectData`, `ProjectMetadata`, `ProjectCardPreview`, `ProjectCaseStudy`, `ProjectPendingChecklist`).
  - Exporta `profileData` y `projectsData` con 5 proyectos unificados (`gitsos`, `evengo`, `gogym`, `codescribe-ai`, `medora`).
  - Provee `PROJECT_CATEGORIES`, `ALL_PROJECT_TAGS`, `getFeaturedProjects()`, `getProjectBySlug(slug)` e `isValidExternalUrl(url)`, que filtra placeholders `[COMPLETAR MANUALMENTE]` para evitar enlaces rotos en producción.

### Capa 3: Sistema de Diseño Tilo, Layout Global y Anti-FOUC
- **`src/app/globals.css`:**
  - Importa `@import "tailwindcss";` y declara `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));`.
  - Define tokens CSS en `:root` (claro: `--bg: #f0eedf`, `--surface: #f7f5ea`, `--ink: #171918`, `--copper: #bd431f`, `--lime: #dfee97`) y `html[data-theme="dark"]` (oscuro: `--bg: #141513`, `--surface: #1d1f1b`, `--ink: #f0eedf`, `--copper: #e46f48`, `--focus-ring: #dfee97`).
  - Mapea todos los tokens y las variables de fuentes (`--font-display` -> `--font-manrope`, `--font-body` -> `--font-dm-sans`) dentro de `@theme inline`.
- **`src/app/layout.tsx`:**
  - Carga `Manrope` y `DM_Sans` con `next/font/google` (`display: 'swap'`).
  - Configura `metadataBase` con `process.env.NEXT_PUBLIC_SITE_URL ?? 'https://katherine-gomez-portfolio.vercel.app'`, metadatos Open Graph / Twitter y `PERSON_JSON_LD` (`@type: 'Person'`).
  - Coloca `suppressHydrationWarning` en `<html>` e inyecta `<Script id="theme-init" strategy="beforeInteractive">` para leer `localStorage.getItem('kg-theme')` y aplicar `data-theme="dark"` + `<meta name="theme-color">` antes de la hidratación.
  - Renderiza el enlace de accesibilidad *"Saltar al contenido principal"*, `<Navbar />`, `<main id="main-content">` y `<Footer />`.

### Capa 4: Rutas Server-Side y Generación Estática (SSG)
- **`src/app/page.tsx` (`HomePage`):** Server Component que compone Hero (con `<TiloStage />`), Proof Bar, Proyectos (con `<ProjectsExplorer projects={projectsData} />`), Stack & Arquitectura (`technicalPillars` + `skillMatrix`), Sobre mí (`bio`, `languages`, `certifications`, `education`) y Contacto (`<ContactSection />`).
- **`src/app/projects/[slug]/page.tsx` (`ProjectDetailPage`):**
  - `generateStaticParams()` pre-genera en build time las 5 rutas `/projects/[slug]`.
  - `generateMetadata()` construye título, descripción y Open Graph dinámicos por proyecto.
  - Valida enlaces con `isValidExternalUrl()`, muestra `next/image` si existe `cardPreview.imageUrl` o `<ProjectPlate />` como diagrama editorial, y renderiza las 5 secciones del caso de estudio más navegación anterior/siguiente. Si el `slug` no existe, invoca `notFound()` hacia **`src/app/not-found.tsx`**.

### Capa 5: Client Components Interactivos
- **`src/components/layout/Navbar.tsx`:** barra sticky con `menuOpen` para navegación móvil y descarga directa del CV.
- **`src/components/layout/ThemeToggle.tsx`:** usa `useSyncExternalStore` (`getServerSnapshot` devuelve `'light'`; `getThemeSnapshot` lee `document.documentElement.dataset.theme`), escucha el evento custom `'kg-theme-change'` y `'storage'` para sincronizar múltiples pestañas, y persiste `'kg-theme'` en `localStorage`.
- **`src/components/hero/TiloStage.tsx`:** renderiza inmediatamente la ilustración SVG estática de Tilo; dentro de `useEffect` importa dinámicamente `three`, `RoundedBoxGeometry` y `RoomEnvironment`, arma el modelo procedural PBR con iluminación de 4 fuentes, controla `ResizeObserver`, `IntersectionObserver`, `visibilitychange`, `prefers-reduced-motion`, puntero/teclado y `webglcontextlost`, y oculta el SVG recién cuando `renderer.render()` completa el primer frame (`setWebglReady(true)`).
- **`src/components/projects/ProjectsExplorer.tsx`:** filtra en memoria (`useMemo`) por `selectedCategory` y `selectedTag`, con `aria-live="polite"` y tarjetas uniformes enlazadas a `/projects/[slug]`.
- **`src/components/contact/ContactSection.tsx`:** copia el correo con `navigator.clipboard.writeText` (fallback a `textarea` + `execCommand('copy')`) y envía el formulario vía `fetch` `POST` a Formspree con campo honeypot `_gotcha`.

---

## 3. Diagrama 2 — Sistema de Diseño Tilo, Anti-FOUC y Escena 3D

```mermaid
sequenceDiagram
    autonumber
    actor User as Usuario / Navegador
    participant Layout as layout.tsx (beforeInteractive)
    participant CSS as globals.css (@theme inline)
    participant LS as localStorage (kg-theme)
    participant Toggle as ThemeToggle.tsx
    participant Tilo as TiloStage.tsx

    Note over Layout,CSS: Fase 1 - Antes de la hidratación (Anti-FOUC)
    Layout->>LS: Lee kg-theme
    alt kg-theme === dark
        Layout->>CSS: Aplica data-theme=dark y meta theme-color #141513
    else Claro por defecto
        Layout->>CSS: Mantiene :root crema #f0eedf y cobre #bd431f
    end
    CSS-->>User: Pinta tokens CSS (--bg, --surface, --ink, --copper, --lime)

    Note over Toggle,Tilo: Fase 2 - Hidratación React 19
    Toggle->>Toggle: getServerSnapshot light -> getThemeSnapshot lee dataset.theme
    Tilo-->>User: Renderiza SVG estático inicial de Tilo (webglReady = false)
    Tilo->>Tilo: useEffect importa three, RoundedBoxGeometry y RoomEnvironment
    alt WebGLRenderer disponible
        Tilo->>Tilo: Configura escena PBR, luces, ResizeObserver e IntersectionObserver
        Tilo->>User: Renderiza primer frame y setWebglReady(true) oculta SVG
    else Sin WebGL / Error / webglcontextlost
        Tilo-->>User: Conserva SVG estático sin errores visuales
    end

    Note over User,Toggle: Fase 3 - Interacción en Runtime
    User->>Toggle: Click en botón de tema
    Toggle->>LS: Guarda kg-theme (dark o light)
    Toggle->>CSS: Actualiza html[data-theme] y meta theme-color
    Toggle->>Toggle: Dispara evento kg-theme-change via useSyncExternalStore
```

---

## 4. Conceptos Clave y Trampas Comunes Evitadas

1. **Única fuente de verdad tipada y filtrado de placeholders (`src/data/portfolio.data.ts`):**
   - **Qué hace:** centraliza todo el catálogo bajo TypeScript estricto (`noUncheckedIndexedAccess: true`) y filtra URLs con `[COMPLETAR MANUALMENTE]` mediante `isValidExternalUrl()`.
   - **Qué pasaría si se hiciera mal:** renderizar un placeholder directamente en `href` produciría enlaces rotos (`404` relativos) en producción y degradaría SEO/accesibilidad.

2. **Anti-FOUC + `useSyncExternalStore` sin hydration mismatch (`layout.tsx`, `ThemeToggle.tsx`):**
   - **Qué hace:** `beforeInteractive` aplica `data-theme="dark"` antes de pintar el primer píxel, `suppressHydrationWarning` evita advertencias por ese atributo en `<html>`, y `ThemeToggle` sincroniza el estado externo del DOM mediante `useSyncExternalStore`.
   - **Qué pasaría si se hiciera mal:** leer `localStorage` dentro de `useState` inicial rompería SSR por diferencia entre servidor y cliente; actualizarlo en `useEffect` provocaría parpadeo crema -> oscuro y warnings de React 19.

3. **Frontera Server vs. Client Components y SSG (`page.tsx`, `projects/[slug]/page.tsx`):**
   - **Qué hace:** mantiene páginas y placas SVG como Server Components y genera las 5 páginas de casos de estudio en build time con `generateStaticParams()`.
   - **Qué pasaría si se hiciera mal:** marcar todo el árbol como `'use client'` enviaría innecesariamente datos completos de los 5 casos de estudio al bundle JS de la home y perdería SEO/metadata granular por ruta.

4. **Carga perezosa de Three.js y degradación limpia a SVG (`TiloStage.tsx`):**
   - **Qué hace:** importa `three` bajo demanda dentro de `useEffect`, limita el *delta time* (`Math.min(rawDt, 0.05)`), pausa el loop fuera de viewport o en `document.hidden`, libera geometrías/materiales/texturas/`PMREMGenerator` al desmontar y mantiene visible el SVG si falla WebGL o ocurre `webglcontextlost`.
   - **Qué pasaría si se hiciera mal:** importar Three.js en nivel superior aumentaría el bundle inicial y podría fallar en SSR; un loop continuo sin `IntersectionObserver` ni `dispose()` drenaría batería y filtraría memoria GPU.

5. **Tokens CSS v4 con `@custom-variant dark` y `@theme inline` (`globals.css`):**
   - **Qué hace:** conecta las variables de tema claro/oscuro directamente con utilidades de Tailwind v4 (`bg-surface`, `text-copper-ink`, `border-line`) y fuentes `next/font/google`.
   - **Qué pasaría si se hiciera mal:** usar `dark:` por `prefers-color-scheme` ignoraría el toggle manual `kg-theme` del usuario.

---

## 5. Desarrollo Local y Despliegue en Vercel

### Variables de entorno
- `NEXT_PUBLIC_SITE_URL` *(opcional en local, recomendada en Vercel)*: URL base canónica usada en `metadataBase` y `openGraph.url` dentro de `src/app/layout.tsx` (por defecto `https://katherine-gomez-portfolio.vercel.app`).

### Comandos de verificación
```bash
npm install
npm run dev         # Servidor de desarrollo Next.js
npm run typecheck   # Validación TypeScript estricta (tsc --noEmit)
npm run lint        # ESLint (core-web-vitals + typescript)
npm run build       # Build de producción + SSG de / y /projects/[slug]
```

---

## 6. Chequeo de Aprendizaje (Opcional)

1. En `src/components/layout/ThemeToggle.tsx`, ¿por qué `getServerSnapshot()` devuelve siempre `'light'` en lugar de leer `localStorage`, y qué papel cumple el script `beforeInteractive` de `src/app/layout.tsx` para que el usuario no vea un flash claro al recargar en modo oscuro?
2. Si agregás un sexto proyecto en `src/data/portfolio.data.ts` sin definir `cardPreview.imageUrl`, ¿qué componente se renderiza en su lugar y qué deberías agregar en `src/components/projects/ProjectPlate.tsx` para que no muestre el diagrama de Medora?
3. ¿Qué ocurre en producción si dejás `liveUrl: '[COMPLETAR MANUALMENTE]'` en `projectsData` y por qué `isValidExternalUrl()` evita enlaces rotos?

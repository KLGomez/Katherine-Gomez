# Arquitectura del Portfolio — Katherine Lujan Gomez

Este documento explica cómo está diseñado y conectado el código del portfolio de **Katherine Lujan Gomez** (*AI & Data Engineer*), siguiendo un recorrido lógico desde el punto de entrada HTML hasta la capa de datos, el motor interactivo 3D y el empaquetado estático.

---

## 1. Mapa General (Big Picture)

### ¿Qué problema resuelve?
El proyecto presenta el posicionamiento profesional (**AI & Data Engineer · Python · SQL · AWS · Microsoft Fabric · LLMs & Agents**), métricas de impacto, casos técnicos de arquitectura, experiencia, stack y canales de contacto de **Katherine Lujan Gomez** (disponibilidad presencial/híbrida en CABA/AMBA y remoto LATAM) en una interfaz bilingüe (**ES / EN**), con tema claro/oscuro persistente, accesibilidad nativa y una escena 3D interactiva (**Tilo**) que degrada sin pérdida de información si el dispositivo no soporta WebGL.

### Actores, entradas, decisiones y salidas
- **Usuario / Navegador:** interactúa con el selector de idioma (`[data-lang]`), el botón de tema (`#themeToggle`), los filtros de proyectos (`#projectFilters`), los botones de Case Study (`[data-case-study]` -> `<dialog id="caseModal">`), el saludo a Tilo (`#action`), el cursor o teclado sobre la escena 3D (`#visual`), la descarga de CV localizado (`[data-cv-link]`) y el formulario de contacto (`#contactForm`).
- **Almacenamiento local (`localStorage`):** persiste `kg-theme` (`'light' | 'dark'`) y `kg-lang` (`'es' | 'en'`).
- **Capa de datos (`src/data/content.js`):** centraliza metadatos de página, textos bilingües, métricas de impacto, 6 proyectos curados (con `caseStudy` en 3 de ellos) y 4 bloques de stack diferenciados por `tier`.
- **Orquestador (`src/main.js`):** administra el estado de runtime (`lang`, `theme`, `activeProjectFilter`, `activeCaseStudyId`), sincroniza `<title>` y `<meta name="description">`, renderiza placas SVG cuando falta captura JPG y controla la apertura/cierre de `<dialog id="caseModal">`.
- **Motor 3D (`src/scene/scenes.js`):** decide si monta WebGL (`Three.js`) o conserva la ilustración SVG estática (`.fallback-art`) y pausa automáticamente el render según visibilidad y `prefers-reduced-motion`.
- **Salida externa:** envío asíncrono `POST` a **Formspree** (`PROFILE.formspree`) y enlaces externos verificables (Credly, GitHub, LinkedIn, WhatsApp y demos).

### Diagrama 1 — Arquitectura de Módulos

```mermaid
flowchart TD
    HTML["index.html\n(Shell semántico, SEO/OG, JSON-LD, Anti-FOUC, SVG Fallback, dialog#caseModal)"] --> MAIN["src/main.js\n(Estado: lang, theme, activeProjectFilter, activeCaseStudyId)"]
    MAIN --> CSS["src/styles/main.css\n(Design Tokens Light/Dark, Proof Bar, Filtros, Stack Grid, Modal)"]
    MAIN --> FONTS["@fontsource/manrope & dm-sans\n(Tipografías locales bundled)"]
    MAIN --> DATA["src/data/content.js\n(PROFILE, COPY es/en, PROJECTS con caseStudy, STACK con tier)"]
    MAIN --> SCENES["src/scene/scenes.js\n(mountScene: WebGLRenderer + Loop rAF)"]
    SCENES --> THREE["three + Addons\n(RoundedBoxGeometry, RoomEnvironment)"]
    SCENES -. "si kind === 'mimo' | 'kiro'" .-> CHARS["src/scene/characters.js\n(buildCharacter)"]
    HTML --> PUB["public/\n(favicon.svg, images/og-cover.png, images/*.jpg, cv/*.pdf)"]
    MAIN --> PUB
    DATA --> PUB
    MAIN --> EXT["Servicios Externos\n(Formspree POST, Credly, GitHub, LinkedIn, WhatsApp)"]
```

---

## 2. Recorrido por Capas y Archivos (en orden lógico de ejecución)

### Paso 1: `index.html` — Shell Semántico, SEO/OG, Anti-FOUC y `<dialog>`
1. **Metadatos SEO, Open Graph y JSON-LD:**
   - Define título y descripción enfocados en **AI & Data Engineer**, etiquetas `og:*` y `twitter:card="summary_large_image"` apuntando a `./images/og-cover.png` (`1200×630`).
   - Incluye un bloque JSON-LD (`@type: "Person"`) enriquecido con `jobTitle: "AI & Data Engineer"`, `address` (`Buenos Aires`, `CABA / AMBA`, `AR`), 11 competencias técnicas en `knowsAbout` (`AI Engineering`, `LLM Agents`, `LLM FinOps`, `LangChain`, `Data Engineering`, `Microsoft Fabric`, `Medallion Architecture`, `Python`, `SQL`, `FastAPI`, `AWS`) y perfiles en `sameAs` (LinkedIn, GitHub y Credly).
2. **Script inline en `<head>` (antes del primer pintado):** lee `localStorage` (`kg-theme`, `kg-lang`) y `navigator.language`. Si corresponde modo oscuro, aplica `document.documentElement.dataset.theme = 'dark'` y actualiza `<meta name="theme-color">` a `#141513` antes de cargar CSS o JS modular.
   - **Por qué:** evita el parpadeo visual (*Flash of Unstyled Content* / *Flash of Wrong Theme*) al recargar en modo oscuro.
3. **Estructura semántica y secciones clave:**
   - **Hero (`.hero.tilo`):** incluye `.hero-eyebrow` (`#heroEyebrow`), título principal (`#heroTitle`), bio (`#heroBio`), indicador `.hero-availability` (`#heroAvailability`), CTAs de conversión (`.hero-actions` con `#heroPrimary` y `#heroSecondary`), enlaces directos (`.hero-links`) y el escenario 3D `#visual` con `.stage-footer` debajo (`#action` y `#response` con `aria-live="polite"`).
   - **Barra de métricas (`.proof-bar` / `#proofGrid`):** 4 indicadores de impacto renderizados inicialmente en HTML e hidratados dinámicamente por idioma.
   - **Secciones de contenido:** `#about` (con `#nowBlock`), `#value` (`#valueList`), `#projects` (`#projectFilters` y `#projectsList`), `#exp` (`#timeline`), `#stack` (`#stackGrid`), `#edu` (`#certsGrid` y `#eduList`) y `#contact` (`#contactForm` con honeypot `.hp-field` `name="_gotcha"`).
   - **Modal de arquitectura:** `<dialog class="case-modal" id="caseModal" aria-labelledby="caseModalTitle">` al final del `<body>` con cabecera (`#caseModalKicker`, `#caseModalTitle`, `#caseModalClose`) y cuerpo dinámico (`#caseModalBody`).

### Paso 2: `src/styles/main.css` — Design Tokens, Grids y Modal
1. **Variables CSS (`:root` y `html[data-theme='dark']`):** centralizan fondo (`--bg`), superficies (`--surface`, `--surface-alt`), contraste (`--ink`, `--mute`), acentos cobre/lima (`--copper`, `--copper-ink`, `--lime`) y foco (`--focus-ring`).
2. **Componentes incorporados en la actualización:**
   - **Hero y disponibilidad:** `.hero-eyebrow` en píldora, `.hero-availability` con punto indicador `::before` (cobre en light, lima en dark), `.cta-primary` / `.cta-secondary` y `.stage-footer` bajo `#visual`.
   - **Proof bar (`.proof-grid`):** 4 columnas en desktop, 2 columnas bajo `980px` y 1 columna bajo `480px`.
   - **Filtros y tarjetas de proyecto:** `.filter-pill` con estado `[aria-pressed='true']`, `.proj-impact` resaltado con mezcla de `--lime`, `.proj-case-btn` para abrir Case Studies y badges `.proj-badge` / `.proj-private`.
   - **Stack simultáneo (`.stack-grid`):** grilla de 2 columnas visible sin tabs ocultos; las tarjetas con clase `.is-ecosystem` aplican fondo base y borde discontinuo para distinguir visualmente el ecosistema en formación del núcleo productivo (`core`).
   - **Certificaciones (`.certs-grid`):** grilla de 3 columnas en desktop (1 columna en `<= 980px`) con variantes `.is-prep` (borde discontinuo) e `.is-completed`.
   - **Modal nativo (`.case-modal`):** utiliza `::backdrop` con desenfoque, `.case-modal-card` desplazable (`max-height: min(88svh, 860px)`) y grilla interna `.case-modal-grid` de 2 columnas.
3. **Acoplamiento con WebGL y accesibilidad:** `.fallback-art` permanece visible hasta que `.hero` recibe `.webgl-ready`; bajo `@media (prefers-reduced-motion: reduce)` se desactiva `scroll-behavior: smooth` y se reducen transiciones/animaciones a `0.01ms`.

### Paso 3: `src/data/content.js` — Fuente Única de Verdad (Datos e i18n)
Separa por completo el contenido editorial de la lógica de interfaz mediante cuatro constantes exportadas:
- `PROFILE`: URLs canónicas (`email`, `linkedin`, `github`, `whatsapp`, `formspree`, `credly`).
- `COPY`: diccionario simétrico `{ es, en }` con `pageTitle`, `pageDescription`, etiquetas de navegación y accesibilidad, hero (`heroEyebrow`, `heroAvailability`, CTAs), `proofStats` (4 métricas), `projectFilters` (`all`, `ai`, `data`, `clients`), etiquetas del modal de Case Study, `stackTierLabels` (`core` y `ecosystem`), 3 certificaciones (`certAws*`, `certDp*`, `certGoogle*`), experiencia, educación y rutas de CV (`./cv/CV_Katherine_Gomez.pdf` vs `./cv/CV_Katherine_Gomez_en.pdf`).
- `PROJECTS`: arreglo de 6 proyectos curados con `categories`, `impact`, `description`, `key`, `stack`, enlaces (`demo`, `repo`, `marketplace`, `openVsx`, `accessNote`), placa de arquitectura SVG (`plate`) y opcionalmente `caseStudy`:
  1. `medora` (**Medora & CORA AI** — `['ai', 'clients']`, placa `'medora'`, `caseStudy`).
  2. `fabric-adventureworks` (**Data Pipeline en Microsoft Fabric — AdventureWorks2022** — `['data']`, placa `'fabric'`, `caseStudy`).
  3. `codescribe` (**CodeScribe AI** — `['ai']`, placa `'codescribe'`, `caseStudy`).
  4. `evengo` (**EvenGo** — `['ai', 'data']`, placa `'evengo'`).
  5. `gitsos` (**GitSOS** — `['ai']`, placa `'gitsos'`, enlaces a `VS Code Marketplace` y `Open VSX`).
  6. `gogym` (**GoGYM** — `['clients', 'data']`, placa `'gogym'`).
- `STACK`: 4 categorías visibles simultáneamente:
  - `tier: 'core'`: `ai-llms`, `data-cloud`, `engineering`.
  - `tier: 'ecosystem'`: `ecosystem`.

### Paso 4: `src/main.js` — Orquestador de Estado, DOM y Eventos
Al cargarse el módulo, importa las fuentes locales (`@fontsource/manrope` y `@fontsource/dm-sans`), `./styles/main.css`, `mountScene` y los datos de `./data/content.js`. Mantiene cuatro variables de estado (`lang`, `theme`, `activeProjectFilter = 'all'`, `activeCaseStudyId = null`) y ejecuta `init()` al estar listo el DOM:
1. `applyTheme(theme)`: sincroniza `document.documentElement.dataset.theme`, `<meta name="theme-color">`, `aria-pressed`/`aria-label` de `#themeToggle` y persiste `kg-theme` en `localStorage`.
2. `renderPage()`:
   - Actualiza `document.documentElement.lang`, `document.title` (`t.pageTitle`) y `meta[name="description"]` (`t.pageDescription`).
   - Hidrata navegación, enlaces `[data-cv-link]`, Hero (`#heroEyebrow`, `#heroTitle`, `#heroBio`, `#heroAvailability`, `#heroPrimary`, `#heroSecondary`, `#action`, `#response` si estaba activo), `#proofGrid`, `#about`, `#valueList`, `#timeline`, `#certsGrid` (3 tarjetas) y `#eduList`.
   - Llama a `renderProjectFilters()`, `renderProjectsList()` (renderizando las placas de arquitectura SVG mediante `renderProjectPlate(proj.plate, proj.name, t.plateAlt)` para los 6 proyectos, o `<img>` si algún proyecto define `image`) y `renderStack()` (renderizando los 4 bloques de `STACK` en `#stackGrid` con su badge de `tier`).
   - Si `#caseModal` está abierto (`caseModal.open && activeCaseStudyId`), vuelve a invocar `openCaseStudy(activeCaseStudyId, false)` para traducir el Case Study sin cerrar ni reabrir el diálogo.
3. `bindEvents()`:
   - **Scroll del header:** listener `passive: true` que alterna `.is-scrolled` en `#siteHeader`.
   - **Cierre del modal `<dialog>`:** escucha `click` sobre el backdrop (`event.target === caseModal`) para llamar a `caseModal.close()`, y `close` para limpiar `activeCaseStudyId = null`.
   - **Delegación global de `click`:** resuelve cambio de idioma (`[data-lang]`), cambio de tema (`#themeToggle`), selección de filtro (`[data-filter]`), apertura de Case Study (`[data-case-study]` -> `openCaseStudy(..., true)`), cierre por botón (`#caseModalClose`) y copia de correo (`#copyEmail` con `navigator.clipboard.writeText` y fallback a `textarea` + `document.execCommand('copy')`).
   - **Envío de `#contactForm`:** intercepta `submit`, deshabilita `#formSubmit`, envía `FormData` vía `fetch` a `PROFILE.formspree` con `Accept: 'application/json'`, informa el resultado en `#formFeedback` y rehabilita el botón en `finally`.
4. `mountScene('tilo')`: inicia la escena 3D en `#visual`.

### Paso 5: `src/scene/scenes.js` y `src/scene/characters.js` — Escena WebGL / Three.js
- `mountScene(kind, portraitPath)` en `src/scene/scenes.js` encapsula todo el ciclo de vida 3D:
  - **Creación segura del renderer:** envuelve `new THREE.WebGLRenderer(...)` en `try/catch`; si falla, deja visible el SVG `.fallback-art` y registra el estado en `#metrics` (`.sr-only`).
  - **Iluminación y materiales PBR:** usa `RoomEnvironment` procesado con `PMREMGenerator` para reflejos ambientales sobre cerámica y cobre, sumado a `HemisphereLight` y 3 `DirectionalLight` (key, fill, rim), `ACESFilmicToneMapping` y DPR acotado (`1.25` en móviles `<700px`, `1.75` en escritorio).
  - **Registro de recursos (`geometries`, `materials`, `textures`):** cada malla creada con `mesh(g, m, ...)` registra sus recursos para garantizar su liberación en `dispose()`.
  - **Modularidad de personajes (`src/scene/characters.js`):** aunque el portfolio invoca `mountScene('tilo')`, el motor mantiene `buildCharacter(kind, { mesh, mat, group })` para construir personajes alternativos (`'mimo'` o `'kiro'`).
  - **Interacción y accesibilidad:** seguimiento de mirada por puntero (`pointermove` / `pointerdown`) o teclado (`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home` para centrar) y saludo (`sayHi = 2`) mediante `#action` con respuesta bilingüe en `#response`.

### Paso 6: `vite.config.js`, `public/` y `archive/`
- `public/` almacena estáticos servidos sin hash (`favicon.svg`, `images/og-cover.png`, `images/*.jpg`, `cv/*.pdf`) para mantener rutas relativas portables con `base: './'`.
- `archive/legacy-portfolio.html` resguarda la versión HTML monolítica previa a la modularización con Vite y Three.js (movida desde la raíz para mantener limpio el directorio principal).

---

## 3. Diagramas de Flujo Clave

### Diagrama 2 — Ciclo de Vida WebGL/Three.js de Tilo

```mermaid
flowchart TD
    START["mountScene('tilo')"] --> TRY{"¿WebGLRenderer disponible?"}
    TRY -- "Error / Sin soporte" --> FALLBACK["Conserva SVG estático (.fallback-art)\nActualiza #metrics"]
    TRY -- "OK" --> SETUP["Configura Renderer (DPR <= 1.75, ACESFilmic)\nRoomEnvironment + PMREM + 4 Luces\nGeometría procedural de Tilo + Sombra"]
    SETUP --> BIND["Registra Observadores y Eventos:\nResizeObserver, IntersectionObserver,\nvisibilitychange, prefers-reduced-motion,\npointermove/down/leave, keydown (Arrows/Home),\n#action click, webglcontextlost, pagehide"]
    BIND --> WAKE["wake() solicita requestAnimationFrame(render)"]
    WAKE --> GUARD{"¿disposed || !visible || document.hidden?"}
    GUARD -- "Sí" --> STOP["Detiene loop rAF (raf = 0)"]
    GUARD -- "No" --> UPDATE{"¿paused (prefers-reduced-motion)?"}
    UPDATE -- "No" --> ANIM["Actualiza elapsed, lerp(smooth, pointer),\nrotación cabeza, parpadeo, flotación y sayHi"]
    UPDATE -- "Sí" --> RENDER["renderer.render(scene, camera)\nhero.classList.add('webgl-ready')"]
    ANIM --> RENDER
    RENDER --> NEXT{"¿Activo o transición pendiente?"}
    NEXT -- "Sí" --> WAKE
    NEXT -- "No" --> IDLE["Espera próximo wake() por evento"]
    BIND -- "webglcontextlost" --> LOST["Remueve .webgl-ready -> vuelve SVG estático\ndisposed = true"]
    BIND -- "pagehide / HMR dispose" --> DISPOSE["dispose(): cancelAnimationFrame,\ndesconecta observers/listeners,\nlibera geometries, materials, textures, renderer"]
```

### Diagrama 3 — Flujo de i18n, Tema, Filtros, Case Study y Contacto

```mermaid
sequenceDiagram
    autonumber
    actor User as Usuario / Navegador
    participant Head as index.html (Script Head)
    participant LS as localStorage
    participant Main as src/main.js
    participant Data as src/data/content.js
    participant DOM as DOM y dialog#caseModal
    participant Form as Formspree API

    Note over Head,DOM: Fase 1 — Antes del First Paint (Anti-FOUC)
    Head->>LS: Lee 'kg-theme' y 'kg-lang' (o navigator.language)
    Head->>DOM: Aplica data-theme="dark", meta theme-color y html[lang]

    Note over Main,DOM: Fase 2 — Hidratación Inicial (init)
    Main->>Main: applyTheme(theme)
    Main->>Data: Lee COPY[lang], PROJECTS, STACK, PROFILE
    Main->>DOM: renderPage() hidrata title, meta description, proofGrid, filtros, placas SVG, stackGrid y certsGrid
    Main->>DOM: bindEvents() y mountScene('tilo')

    Note over User,Form: Fase 3 — Interacciones en Runtime
    User->>Main: Click en selector de idioma [data-lang]
    Main->>LS: Guarda 'kg-lang'
    Main->>DOM: renderPage() actualiza title, meta description, UI, CV y caseModal si está abierto

    User->>Main: Click en botón themeToggle
    Main->>LS: Guarda 'kg-theme'
    Main->>DOM: applyTheme() cambia dataset.theme y aria-pressed

    User->>Main: Click en filtro [data-filter]
    Main->>DOM: Actualiza activeProjectFilter, renderProjectFilters() y renderProjectsList()

    User->>Main: Click en [data-case-study]
    Main->>DOM: openCaseStudy() hidrata caseModalBody y llama modal.showModal()

    User->>Main: Envío de formulario contactForm
    Main->>Form: fetch POST FormData (+ _gotcha honeypot)
    Form-->>Main: HTTP 200 / Error
    Main->>DOM: Actualiza formFeedback (aria-live="polite")
```

---

## 4. Conceptos Clave y Trampas Comunes Evitadas

1. **Script Anti-FOUC síncrono y sincronización SEO bilingüe (`index.html`, `src/main.js`)**
   - **Qué hace:** lee `kg-theme` y `kg-lang` en `<head>` antes del primer render y, luego, `renderPage()` actualiza `document.documentElement.lang`, `document.title` y `meta[name="description"]` cada vez que cambia el idioma.
   - **Qué pasaría si se hiciera mal:** aplicar el tema tras `DOMContentLoaded` generaría un destello crema brillante antes de pasar a oscuro; y omitir la actualización dinámica de `title` y `meta[name="description"]` dejaría la pestaña del navegador y la descripción del documento desfasadas respecto al idioma seleccionado.

2. **Placas SVG editoriales y `<dialog>` nativo con estado re-hidratable (`src/main.js`, `index.html`)**
   - **Qué hace:** para proyectos confidenciales o de arquitectura (`medora`, `fabric-adventureworks`, `codescribe`), `renderProjectPlate()` genera diagramas SVG en línea y `openCaseStudy(projectId, shouldShowModal)` puebla `<dialog id="caseModal">`. Además, `renderPage()` detecta si `caseModal.open && activeCaseStudyId` para traducir el contenido del modal sin reabrirlo si el usuario cambia de idioma.
   - **Qué pasaría si se hiciera mal:** usar un modal custom con `<div>` perdería el manejo nativo de foco, tecla `Escape`, capa *top-layer* y `::backdrop` del navegador; además, llamar a `modal.showModal()` sobre un `<dialog>` ya abierto lanzaría `InvalidStateError` en el navegador.

3. **Suavizado exponencial independiente de FPS y *Delta Time* acotado (`src/scene/scenes.js`)**
   - **Qué hace:** calcula `dt = Math.min(rawDt, 0.05)` y aplica `damping = 1 - Math.exp(-dt * 6)` en `smooth.lerp(pointer, damping)`.
   - **Qué pasaría si se hiciera mal:** usar un factor fijo como `lerp(pointer, 0.1)` haría que la cabeza de Tilo se mueva al doble de velocidad en pantallas de 120 Hz frente a 60 Hz, y sin el tope de `0.05s`, volver de otra pestaña causaría un salto brusco.

4. **Ciclo de vida WebGL consciente de batería, visibilidad y memoria GPU (`src/scene/scenes.js`)**
   - **Qué hace:** pausa el loop `requestAnimationFrame` cuando `.hero` sale del viewport (`IntersectionObserver`) o la pestaña se oculta (`visibilitychange`), limita `PixelRatio` (`1.25` en móviles, `1.75` en desktop) y libera `geometries`, `materials`, `textures`, `PMREMGenerator` y `renderer` en `dispose()`, además de escuchar `webglcontextlost` para restaurar `.fallback-art`.
   - **Qué pasaría si se hiciera mal:** un loop 3D continuo consumiría GPU y batería mientras se leen las secciones inferiores o en otra pestaña, y las recargas HMR o navegación *bfcache* dejarían buffers WebGL huérfanos.

5. **Separación de datos vs. vista y saneamiento HTML en SVG (`src/data/content.js`, `src/main.js`)**
   - **Qué hace:** centraliza todo el copy bilingüe, métricas de `proofStats`, proyectos y `STACK` en `content.js`, y pasa las etiquetas dinámicas por `escapeHtml()` antes de interpolar atributos `aria-label` o `alt` en plantillas HTML/SVG.
   - **Qué pasaría si se hiciera mal:** duplicar archivos HTML por idioma multiplicaría desincronizaciones en CVs, certificaciones o métricas; y no escapar atributos dinámicos abriría la puerta a atributos rotos si algún título incluye comillas o caracteres especiales.

---

## 5. Chequeo de Aprendizaje (Opcional)

1. **Pregunta de estado y `<dialog>`:** En `src/main.js`, ¿por qué `openCaseStudy(activeCaseStudyId, false)` recibe `false` como segundo argumento cuando es invocado desde `renderPage()`, y qué excepción lanzaría el navegador si se omitiera la comprobación `!modal.open` antes de llamar a `modal.showModal()`?
2. **Pregunta de renderizado condicional:** Si agregás una captura real para `Medora & CORA AI` en `public/images/medora.jpg` y completás `image: './images/medora.jpg'` en `src/data/content.js`, ¿deja de funcionar el botón **Ver arquitectura** (`<dialog id="caseModal">`) o sigue apareciendo? ¿Qué propiedad en `PROJECTS` controla cada uno?
3. **Mini-reto de arquitectura:** ¿Cómo verifica el portfolio que el navegador del visitante realmente logró dibujar Tilo en WebGL antes de ocultar el `<svg class="fallback-art">` del HTML inicial? (Pista: mirá la línea 113 de `src/scene/scenes.js` y la línea 550 de `src/styles/main.css`.)

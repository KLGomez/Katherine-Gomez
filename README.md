# Katherine Lujan Gomez — Portfolio

Portfolio profesional bilingüe (**ES / EN**) de **Katherine Lujan Gomez** (**AI & Data Engineer** · `Python · SQL · AWS · Microsoft Fabric · LLMs & Agents`), orientado a sistemas de datos e IA aplicada en producción, pipelines ETL/Lakehouse y entregas end-to-end para clientes reales (disponibilidad presencial/híbrida en **Buenos Aires — CABA / AMBA** y **remoto LATAM**).

El sitio está construido como una aplicación web estática ligera con **Vite**, **JavaScript modular (ESM)**, **CSS con design tokens** y una escena interactiva 3D en **Three.js** protagonizada por **Tilo**.

---

## Estética Tilo

La identidad visual del portfolio gira en torno a **Tilo**, un personaje procedural en 3D con acabados físicos de **cerámica crema**, detalles en **cobre metálico** y visor oscuro con ojos en **lima luminiscente**:

- **Paleta Light (predeterminada):** fondo crema cálido (`#f0eedf`), superficies marfil (`#f7f5ea`), tinta grafito (`#171918`), acento cobre (`#bd431f` / `#9a3416`) y acento lima (`#dfee97`).
- **Paleta Dark:** fondo obsidiana (`#141513`), superficies carbón (`#1d1f1b`), texto crema (`#f0eedf`) y cobre iluminado (`#e46f48`).
- **Tipografías locales:** `Manrope` (títulos / display) y `DM Sans` (cuerpo), empaquetadas mediante `@fontsource` sin depender de CDNs externos en tiempo de ejecución.
- **Resiliencia visual:** si WebGL no está disponible, se pierde el contexto gráfico o el usuario prefiere movimiento reducido (`prefers-reduced-motion`), la escena conserva o degrada limpiamente hacia una ilustración SVG vectorial equivalente (`.fallback-art`).

---

## Capacidades principales de la interfaz

- **Posicionamiento y conversión en Hero:** encabezado con `.hero-eyebrow`, propuesta de valor enfocada en sistemas de datos e IA en producción, indicador de disponibilidad `.hero-availability` (`CABA / AMBA · Presencial / Híbrido · Remoto LATAM`), CTAs principales (`#heroPrimary` -> `#projects`, `#heroSecondary` -> `#contact`) y acción secundaria `#action` bajo la escena de Tilo (`.stage-footer`).
- **Barra de indicadores de impacto (`.proof-bar` / `#proofGrid`):** 4 métricas destacadas (`1.5+ años`, `2×` consultas por cuota en LLM FinOps, `AWS CLF-C02` / preparación `DP-700`, y extensión `GitSOS` publicada en VS Code Marketplace).
- **Proyectos curados, filtros y Case Studies técnicos:**
  - Filtros interactivos por enfoque (`#projectFilters`: `all`, `ai`, `data`, `clients`).
  - 6 proyectos curados: **Medora & CORA AI**, **Data Pipeline en Microsoft Fabric — AdventureWorks2022**, **CodeScribe AI**, **EvenGo**, **GitSOS** y **GoGYM**, cada uno con métrica de impacto (`impact`) y decisión clave (`keyDecision`).
  - Placas de arquitectura SVG generadas en `renderProjectPlate()` para los 6 proyectos curados (`medora`, `fabric`, `codescribe`, `evengo`, `gitsos`, `gogym`) y modal nativo `<dialog id="caseModal">` con detalle técnico (problema, flujo de arquitectura, decisiones/FinOps y resultado operativo).
- **Stack visible de un vistazo (`#stackGrid`):** 4 categorías simultáneas sin pestañas ocultas, diferenciadas visualmente en núcleo productivo (`tier: 'core'`) y ecosistema en formación (`tier: 'ecosystem'`).
- **Certificaciones y educación (`#certsGrid`):** 3 tarjetas de certificación (**AWS Certified Cloud Practitioner CLF-C02** con enlace verificable a Credly, **Microsoft Certified: Fabric Data Engineer Associate DP-700** en preparación y **Google – Generative AI Leader** completada) más historial académico y cursos.
- **SEO, Open Graph y bilingüismo completo:** metadatos Open Graph y Twitter `summary_large_image` apuntando a `./images/og-cover.png` (`1200×630`), marcado estructurado JSON-LD (`@type: "Person"`) y actualización dinámica de `document.title`, `meta[name="description"]`, CV descargable (`ES` / `EN`) y modal abierto al cambiar de idioma.

---

## Estructura de carpetas

```text
c:\proyectos\Portfolio\
├── index.html                                # Shell semántico, SEO/OG/JSON-LD, anti-FOUC, SVG fallback y dialog#caseModal
├── package.json                              # Dependencias (three, @fontsource/*, vite) y scripts npm
├── vite.config.js                            # Configuración de build estático portable (base: './', outDir: 'dist')
├── README.md                                 # Documentación general, instalación y despliegue
├── docs/
│   └── ARCHITECTURE.md                       # Arquitectura técnica, flujo de datos y diagramas Mermaid
├── archive/
│   └── legacy-portfolio.html                 # Respaldo histórico monolítico previo a la modularización con Vite
├── public/
│   ├── favicon.svg                           # Ícono SVG inspirado en el visor de Tilo
│   ├── cv/
│   │   ├── CV_Katherine_Gomez.pdf            # CV en español
│   │   └── CV_Katherine_Gomez_en.pdf         # CV en inglés
│   └── images/
│       ├── og-cover.png                      # Portada Open Graph / Twitter Card (1200×630)
│       ├── evengo.jpg                        # Captura real de EvenGo
│       ├── gitsos.jpg                        # Captura real de GitSOS
│       └── gogym.jpg                         # Captura real de GoGYM
└── src/
    ├── main.js                               # Orquestador de estado (idioma, tema, filtros, modal), DOM, clipboard y Formspree
    ├── data/
    │   └── content.js                        # Fuente única de verdad: PROFILE, COPY (es/en), PROJECTS y STACK
    ├── styles/
    │   └── main.css                          # Design tokens light/dark, grillas responsive, filtros, modal y accesibilidad
    └── scene/
        ├── scenes.js                         # Ciclo de vida WebGL/Three.js de Tilo, iluminación, eventos y dispose()
        └── characters.js                     # Constructor modular de personajes procedurales alternativos (mimo / kiro)
```

---

## Requisitos previos e instalación

- **Node.js** (v18 o superior recomendado) y **npm**.
- No requiere variables de entorno (`.env`); el endpoint de envío del formulario de contacto está definido en `PROFILE.formspree` dentro de [`src/data/content.js`](./src/data/content.js).

Instalación de dependencias:

```bash
npm install
```

---

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo local de Vite con recarga en caliente (HMR). |
| `npm run build` | Genera el bundle optimizado para producción en la carpeta `dist/`. |
| `npm run preview` | Levanta un servidor local para previsualizar el contenido generado en `dist/`. |

---

## Despliegue estático

La configuración de [`vite.config.js`](./vite.config.js) define:

```js
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096
  }
});
```

Al utilizar `base: './'`, todas las rutas de scripts, estilos, fuentes y recursos en `public/` (`./cv/*.pdf`, `./images/*.jpg`, `./images/og-cover.png`, `./favicon.svg`) se resuelven de forma relativa. Esto permite publicar directamente el contenido de `dist/` en cualquier hosting estático sin ajustes de subruta:

- **Vercel / Netlify / Cloudflare Pages:** build command `npm run build`, output directory `dist`.
- **GitHub Pages / AWS S3 + CloudFront:** subir el contenido de `dist/` manteniendo la estructura de carpetas.

---

## Documentación técnica

Para comprender la arquitectura de módulos, los flujos de filtrado y Case Studies, el ciclo de vida WebGL/Three.js de Tilo y la estrategia de SEO/i18n/tema, consultá [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).

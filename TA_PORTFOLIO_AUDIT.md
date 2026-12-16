# Auditoría Crítica de Empleabilidad del Portfolio (`TA_PORTFOLIO_AUDIT.md`)

> **Perspectiva de evaluación:** Senior Tech Talent Acquisition Partner & Hiring Manager (Software Engineering, Full-Stack, Cloud e IA Aplicada — LATAM y remoto global).
> **Base documental auditada:** [`PORTFOLIO_MASTER_CONTENT.md`](./PORTFOLIO_MASTER_CONTENT.md), [`portfolio.data.ts`](./portfolio.data.ts), [`index.html`](./index.html), [`src/data/content.js`](./src/data/content.js), [`src/main.js`](./src/main.js), [`README.md`](./README.md) y los activos verificados en `public/`.

---

## 1. Scorecard de Empleabilidad (Diagnóstico Inicial)

| Dimensión | Puntaje | Justificación directa |
| :--- | :---: | :--- |
| **Claridad de Posicionamiento (Rol objetivo)** | **5.5 / 10** | Existe un choque frontal entre el sitio live (`AI & Data Engineer` con Microsoft Fabric DP-700 y SQL en `src/data/content.js`) y el nuevo contenido maestro (`Full-Stack & AI Engineer` en TypeScript/NestJS/FastAPI/MongoDB). Además, `contactLead` pide **4 roles distintos a la vez** (*Junior AI, Forward-Deployed AI, Data Engineer o Full-Stack*), lo que diluye el foco frente a un recruiter. |
| **Atractivo del Portafolio de Proyectos** | **8.0 / 10** | La densidad técnica real de los repositorios (LangGraph Map-Reduce, FinOps de 5 niveles, idempotencia, concurrencia atómica en MongoDB, webhooks Svix, extensión VS Code con 32 tests) está muy por encima del promedio junior/mid. El problema no es la ingeniería detrás del código, sino la repetición del patrón *"app + chatbot Gemini SSE"* y la ausencia total de bases SQL en `portfolio.data.ts`. |
| **Evidencia de Ejecución / Salida a Producción** | **4.5 / 10** | En `portfolio.data.ts`, **4 de 5 proyectos** figuran con `liveUrl: "[COMPLETAR MANUALMENTE]"` y sus implementaciones más fuertes siguen en ramas secundarias (`release/ola-0-1`, `feat/initial-api`, `feat/api-integration`, `develop`) sin mergear a `main`. Para colmo, el único proyecto con producción web + publicación real en VS Code Marketplace (**GitSOS**) fue relegado al puesto `#5` con `featured: false`. |
| **Narrativa Orientada a Negocio e Impacto** | **6.5 / 10** | Los casos de estudio explican bien los problemas operativos (rebotes de turnos, overbooking, cobros duplicados, costos de LLM), pero casi **no hay métricas cuantitativas de resultado** en `PORTFOLIO_MASTER_CONTENT.md` (más allá de conteos de tests) y `src/data/content.js` afirma despliegues o herramientas que contradicen la auditoría de los repositorios. |
| **Fricción de Contacto y Conversión** | **6.5 / 10** | La interfaz live actual (`index.html` + `src/data/content.js`) convierte bien (`7.5 / 10`: CV ES/EN en header y footer, email copiable, WhatsApp, LinkedIn, GitHub, Formspree y Credly). En cambio, `portfolio.data.ts` (`3.5 / 10`) omite todos los campos de contacto, CV, experiencia y certificaciones, y en `index.html` el `og:image` relativo rompe previews al compartir por LinkedIn/WhatsApp. |

**Puntaje Global Ponderado:** **6.2 / 10** — *Ingeniería técnica de nivel Mid/Senior-early en el código fuente, pero empaquetada con contradicciones de identidad, baja prueba pública en vivo y fricciones evitables en el primer filtro de Talent Acquisition.*

---

## 2. Test de los 15 Segundos y Análisis de Posicionamiento

### Qué entiende un recruiter hoy al abrir la web
1. **En el sitio live actual (`index.html` / `src/data/content.js`):** Lee que sos **AI & Data Engineer** (*Python · SQL · AWS · Microsoft Fabric DP-700*), ve una mascota 3D simpática, proyectos supuestamente privados de clientes reales (`Medora` y `GoGYM`), un caso estándar de `AdventureWorks2022`, y al final descubre que pedís trabajo como **4 roles diferentes** y que tu única experiencia formal listada es freelance desde julio de 2025.
2. **Al leer el nuevo contenido maestro (`PORTFOLIO_MASTER_CONTENT.md` / `portfolio.data.ts`):** Lee que sos **Full-Stack & AI Engineer** fuerte en `TypeScript` (`NestJS`, `Next.js`, `React`, `Astro`), `Python` (`FastAPI`, `LangGraph`), `MongoDB` y `Redis` —pero **desaparecieron** `SQL`, `AWS CLF-C02`, `Microsoft Fabric` y tu experiencia freelance/educación, mientras 4 de los 5 proyectos no tienen link vivo.
3. **Veredicto del segundo 15:** Un recruiter técnico concluye: *"Tiene capacidad técnica muy seria, pero todavía no definió si quiere trabajar de Data Engineer, Backend, Full-Stack o AI Engineer, y si abro los repos no veo un link vivo claro ni `main` actualizada."*

### Riesgo de dispersión vs. especialización
La combinación actual de **Frontend (`React`, `Next.js`, `Astro`) + Backend (`NestJS`, `FastAPI`) + NoSQL/Colas (`MongoDB`, `Redis`, `BullMQ`) + Datos/BI (`Microsoft Fabric`, `SQL Server`, `Spark`, `Power BI`) + Cloud (`AWS`, `Vercel`, `Docker`) + IA (`LangGraph`, `Google Gemini`, `Groq`) + VS Code Extensions** cruza la línea entre *"versatilidad T-shaped"* y **dispersión de junior ambicioso**.

En selección técnica para mercado LATAM y remoto global, los Hiring Managers filtran por **profundidad demostrable en un rol núcleo**. Si ponés en el mismo nivel `NestJS + Next.js` y `Microsoft Fabric + Spark + Airflow`, ninguno termina de validar seniority específico.

* **Eje narrativo principal recomendado:** **Full-Stack & Applied AI Engineer (`TypeScript / Node.js / NestJS` + `Python / FastAPI` + `React / Next.js`)**. Es exactamente lo que tus 5 repositorios reales prueban con código de alto nivel, tests y arquitectura verificable.
* **Ejes secundarios que potencian (no compiten con) ese núcleo:**
  1. **Backend Resiliente & Seguridad Aplicativa** (concurrencia atómica, idempotencia, `OAuth 2.0`, `AES-256-GCM`, `CSP`, `Docker`).
  2. **LLM Engineering & FinOps** (`LangGraph`, `Google Gemini`, `Groq`, failover multi-LLM, reducción de tokens, streaming `SSE`).
* **Cómo encajar `AWS` y `Data / Fabric` sin dispersarte:** Mantené tu certificación real (`AWS CLF-C02`) en una línea de credenciales y dejá `Microsoft Fabric / DP-700` como **formación complementaria en Datos/Cloud** (o en un perfil separado si aplicás a búsquedas puras de Data Engineer), pero **no** compitas en el mismo Hero contra un pipeline sin código público (`AdventureWorks2022`) cuando tu fortaleza real hoy es construir software full-stack con IA integrada.

### Alineación con búsquedas del mercado (Keywords & ATS)

* **Los 3 títulos de puesto para los que este portfolio es más competitivo hoy:**
  1. **Full-Stack Engineer (TypeScript / Node.js / React / Next.js) con experiencia en IA** — *Fit más alto*. Tus proyectos `CodeScribe AI`, `GoGYM` y `Medora` cubren exactamente este stack.
  2. **AI Product Engineer / Applied AI Engineer (LLM Systems & Python/TypeScript)** — *Fit muy alto* para startups de producto y equipos *Forward-Deployed AI* que buscan alguien que conecte el LLM (`LangGraph`, `Google Gemini`, `Vercel AI SDK`, `SSE`, `FinOps`) con una API y una UI reales.
  3. **Backend Engineer (NestJS / FastAPI / MongoDB / Redis)** — *Fit sólido* por patrones avanzados (`BullMQ`, transacciones, `Idempotency-Key`, auditoría inmutable, `OAuth 2.0`), aunque penalizado hoy en ATS por falta de SQL relacional en código.

* **Keywords de alto valor en recruiting ausentes o subrepresentadas en `portfolio.data.ts`:**
  * **Bases de datos relacionales (`PostgreSQL`, `SQL`):** Es el filtro #1 en ATS para Backend y Full-Stack. Tener 5 proyectos y **0 uso de PostgreSQL/SQL** en el stack verificado levanta objeción inmediata.
  * **Cloud AWS concreto en `portfolio.data.ts`:** `AWS CLF-C02` (en `src/data/content.js`) no figura en `portfolio.data.ts`, y solo aparece `AWS S3` por Presigned URLs en Medora.
  * **Conceptos de arquitectura buscados por ATS y Tech Leads:** `System Design`, `Microservices`, `Event-Driven Architecture`, `Rate Limiting`, `RBAC`, `Idempotency`, `CI/CD`, `Observability` / `Structured Logging`, `Multi-tenancy`.
  * **Nivel de inglés visible (`English B1+ / Technical Fluency`):** Clave para roles remotos globales; hoy está enterrado en la última fila de educación en `src/data/content.js` y ausente en `portfolio.data.ts`.

---

## 3. Auditoría Crítica Proyecto por Proyecto (Curaduría)

### Detección de redundancias y solapamientos
1. **Saturación del patrón "Web + Asistente Gemini en Streaming SSE":** **4 de 5 proyectos** (`CodeScribe AI`, `Medora`, `EvenGo` y `GitSOS`) giran en torno a un chat/asistente con `Google Gemini` por `SSE`. Visto desde afuera, un Hiring Manager puede sentir que replicaste la misma fórmula en distintos rubros.
   * *Recomendación:* Diferenciar explícitamente **el patrón de IA de cada uno** en el título/tagline (sin cambiar los hechos): **CodeScribe AI** = *Grafo Map-Reduce multi-agente en LangGraph + colas BullMQ*; **Medora** = *Copiloto clínico en solo lectura conectado a expedientes + automatización multicanal*; **EvenGo** = *Agente con Tool-Calling + Failover multi-LLM y FinOps*; **GitSOS** = *DevTool híbrido (Web + Extensión VS Code publicada)*.
2. **Repetición de molde arquitectónico en Backend (`NestJS + MongoDB + React/Next.js`):** `CodeScribe AI`, `Medora` y `GoGYM` usan los tres `NestJS + MongoDB + React/Next.js`. Si un recruiter abre tus 3 primeros proyectos del Home y ve el mismo stack base repetido 3 veces, asumirá que solo sabés trabajar con `NestJS + MongoDB`.
   * *Recomendación:* No fusionarlos (son dominios completamente distintos), pero **intercalarlos** con `GitSOS` (Astro + VS Code Extension) y `EvenGo` (Vite PWA + Vercel Serverless + Recharts) en el Home para proyectar amplitud real de runtime y tooling desde el primer scroll.
3. **Caso huérfano en `src/data/content.js` (`Data Pipeline en Microsoft Fabric — AdventureWorks2022`):** Ocupa el puesto `#2` en el sitio actual sin `repo`, sin `demo` y basado en un dataset de ejemplo estándar (`AdventureWorks2022`). Frente a proyectos propios complejos como `CodeScribe AI` o `EvenGo`, resta credibilidad en la grilla principal.
   * *Recomendación:* Moverlo fuera de las tarjetas principales (a una sub-sección de *Arquitecturas de Datos / Formación DP-700* o publicarlo con un repo real en GitHub con scripts SQL/notebooks + capturas de Fabric antes de mostrarlo como proyecto estrella).

### Orden y jerarquía en el Home
El orden actual de `portfolio.data.ts` (`#1 CodeScribe AI`, `#2 Medora`, `#3 GoGYM`, `#4 EvenGo`, `#5 GitSOS`) es **técnicamente lógico por complejidad**, pero **comercialmente subóptimo para conversión en 15 segundos**:
* Pone en `#1` y `#2` dos proyectos con `liveUrl: "[COMPLETAR MANUALMENTE]"` y en `#5` (`featured: false`) al **único proyecto 100 % en producción + publicado en un Marketplace oficial (`GitSOS`)**.
* Además, en `src/data/content.js`, `EvenGo` ya tiene URL viva (`https://even-go.vercel.app/`) y `GoGYM` tiene demo viva (`https://somosgogym.netlify.app/login`).

**Orden recomendado inmediato (mientras desplegás CodeScribe AI y Medora):**
1. **`#1 GitSOS`** (*Destacado*) — Prueba inmediata de producción (`https://git-sos.vercel.app/` + VS Code Marketplace `klgomez.gitsos` + 32 tests Vitest). Rompe la barrera de confianza en 5 segundos.
2. **`#2 EvenGo`** (*Destacado*) — Demo interactiva rápida + 140 tests + Oxlint 0 errores + enfoque claro en **LLM FinOps** y failover `Gemini → Groq`.
3. **`#3 GoGYM`** (*Destacado*) — Demuestra rigor backend transaccional (`NestJS`, concurrencia atómica, `Idempotency-Key`, rotación JWT, E2E con `mongodb-memory-server`) + demo navegable en Netlify.
4. **`#4 CodeScribe AI`** (*Destacado*) — El techo arquitectónico más alto del portfolio (`LangGraph Map-Reduce`, `BullMQ`, `Redis fail-closed`, 235+ tests). Debe subir a `#1` **apenas despliegues su modo `/demo` de costo `$0` y hagas merge a `main`**.
5. **`#5 Medora`** (*Secundario / En endurecimiento hasta resolver seguridad y deploy*) — Técnicamente muy rico, pero hoy tiene secretos fallback en repo público, bypass de firma `Svix`, IDOR pendiente y tests scaffold; exponerlo arriba hoy ante un Tech Lead curioso es arriesgado.

### Fortaleza y debilidad de cada proyecto

#### `#1 CodeScribe AI`
* **Qué compra un recruiter / Tech Lead:** Orquestación real de IA en producción (`LangGraph` Map-Reduce con `Send()`), colas asíncronas (`BullMQ` + `Redis` *fail-closed*), defensa explícita en 4 capas contra *Prompt Injection/XSS* y **235+ tests automatizados** en 3 repositorios. Señal inmediata de pensamiento *Systems-level*.
* **Qué objeción o duda levanta:** Sin `liveUrl` (ni siquiera el modo `/demo` estático que ya existe en código!), sin repo umbrella publicado y con el código bueno escondido en la rama `release/ola-0-1` mientras `main` está desactualizada.

#### `#2 Medora`
* **Qué compra un recruiter / Tech Lead:** Arquitectura políglota realista orientada a negocio (agenda `SSE`, `.ics` RFC 5545 + `Svix` + fallback automático WhatsApp/Web Push, subida directa a `Cloudflare R2`/`AWS S3` sin pasar por servidor, `CORA AI` en solo lectura y adaptabilidad `Docker` + `Vercel Serverless`).
* **Qué objeción o duda levanta:** **Es el proyecto con mayor riesgo reputacional si un Tech Lead audita el código hoy.** `src/data/content.js` afirma *"Cliente real · Producción · 0 turnos superpuestos · Código privado"* y *"LangChain + AWS S3"*, pero los repositorios están en GitHub con secretos fallback hardcodeados (`INTERNAL_SERVICE_KEY`, `JWT_SECRET`, `'password123'`), `langchain` instalado sin usarse, tests scaffold `"Hello World!"` en NestJS y sin `liveUrl`.

#### `#3 GoGYM`
* **Qué compra un recruiter / Tech Lead:** Madurez sólida en ingeniería backend: control atómico anti-overbooking probado con `Promise.all` en `mongodb-memory-server`, rotación de `refresh_token` con *reuse detection* + *single-flight* en cliente, pagos inmutables en centavos con `Idempotency-Key` y auditoría transversal con redacción de secretos.
* **Qué objeción o duda levanta:** Sus ramas más avanzadas (`feat/initial-api` y `feat/api-integration`) no están en `main`; en `route.js` existe una vulnerabilidad obvia de proxy (`gogym_session === 'admin'`); en `src/data/content.js` el link de demo apunta a la landing (`go-gym-langing.vercel.app`) en vez de la app demo (`somosgogym.netlify.app/login`); y el flujo de caja/auditoría aún no tiene pantallas en frontend.

#### `#4 EvenGo`
* **Qué compra un recruiter / Tech Lead:** Ingeniería **LLM FinOps** medible y testeada (`trimForLLM`, *short-circuit* a 0 tokens, *sliding window*, failover `Gemini → Groq → estático`), integración de datos reales del GCBA, **140 tests en Vitest** y **0 warnings en Oxlint** en CI.
* **Qué objeción o duda levanta:** `main` congelada desde agosto de 2026 (todo el valor está en `develop`); `/api/chat` tiene `Access-Control-Allow-Origin: *` sin rate-limiting (un recruiter técnico sabe que eso expone tu cuota); hay un bug real en el dashboard donde eventos `'Gratuito'` se cuentan como pagos; y no tiene base de datos persistente.

#### `#5 GitSOS`
* **Qué compra un recruiter / Tech Lead:** **Producto terminado y en la calle.** Web en vivo (`https://git-sos.vercel.app/`), extensión gratuita publicada y verificable en Visual Studio Marketplace (`klgomez.gitsos`), diseño defensivo multi-shell y 32 tests unitarios automatizando seguridad (`CSP` + `nonce`, anti-XSS, anti-command-injection) y contraste (`--vscode-*`).
* **Qué objeción o duda levanta:** Contraste fuerte entre la calidad de la extensión y la parte web (0 tests en web, `any` en `chat.ts`, `v1.0.0-beta` hardcodeado y sin rate-limiting en `/api/chat`); además `src/data/content.js` muestra un link a Open VSX que aún no está publicado.

---

## 4. Red Flags y Fricciones de Conversión

1. **Contradicciones fácticas graves entre el sitio live (`src/data/content.js`) y el código real auditado:**
   * En `src/data/content.js`, **Medora** figura como *"Código privado · Desplegado en 1 consultorio · 0 turnos superpuestos"* usando `LangChain` y **GoGYM** como *"Desplegado on-premise en 2 gimnasios"* enlazando a `GoGYM-Project` y `go-gym-langing.vercel.app`. Sin embargo, la auditoría del código muestra repositorios en GitHub (`Medora-back`, `GoGYM-back`, `GoGYM-front`), `langchain` sin importar en `cora-service`, `liveUrl` pendiente, auto-seeding demo y código clave aún en ramas feature. Si un Hiring Manager abre el repo desde tu portfolio y detecta que la historia comercial no coincide con el código o los commits, **se destruye la confianza en toda la entrevista**.
2. **Cuatro de cinco proyectos sin prueba ejecutable (`liveUrl: "[COMPLETAR MANUALMENTE]"`) y ramas ocultas en GitHub:**
   * Un recruiter no clona 3 repositorios Docker para ver cómo funciona una app: dedica 30 segundos a hacer clic en *Live Demo*. Hoy `CodeScribe AI` (que incluso tiene un modo `/demo` sin costo de tokens), `Medora`, y la app full-stack de `GoGYM` no tienen enlace activo en `portfolio.data.ts`, y en `CodeScribe AI`, `GoGYM`, `EvenGo` y `GitSOS` el mejor código vive en `release/ola-0-1`, `feat/*`, `develop` o `chore/post-publicacion` en lugar de `main`.
3. **Capturas reales ignoradas y `og:image` roto en redes:**
   * Ya existen `public/images/evengo.jpg`, `gitsos.jpg` y `gogym.jpg`, pero `src/data/content.js` tiene `image: ''` en todos los proyectos, mostrando únicamente diagramas SVG planos en las tarjetas. Sumado a `<meta property="og:image" content="./images/og-cover.png" />` (ruta relativa en `index.html`), compartir tu portfolio por LinkedIn o WhatsApp no renderiza la tarjeta visual.
4. **Crisis de posicionamiento y efecto "todólogo" en el CTA:**
   * `index.html` vende `AI & Data Engineer`, `PORTFOLIO_MASTER_CONTENT.md` vende `Full-Stack & AI Engineer`, y `contactLead` pide simultáneamente *Junior AI Engineer, Forward-Deployed AI, Data Engineer o Full-Stack*. Pedir 4 roles distintos en el último bloque antes del formulario hace que ni el recruiter de Data ni el de Full-Stack te perciban como especialista.
5. **Bloqueadores de seguridad visibles en repositorios públicos (`Medora`, `GoGYM`, `EvenGo`, `GitSOS`):**
   * Un Tech Lead que inspecciona tus repos antes de llamarte a entrevista va a encontrar `JWT_SECRET` y `INTERNAL_SERVICE_KEY` con defaults hardcodeados (`Medora`), bypass de cookie no-`HttpOnly` `gogym_session === 'admin'` (`GoGYM/route.js`), `CORS *` + `allow_credentials=True` (`cora-service`), endpoints de chat IA públicos sin rate-limiting (`EvenGo`, `GitSOS`) y `webhooks` sin `req.rawBody` (`Medora`). Dejar esto en repos públicos sin corregir o al menos documentar como deuda en progreso baja la evaluación de seniority.
6. **Ausencia total de bases de datos relacionales (`SQL` / `PostgreSQL`) en `portfolio.data.ts`:**
   * Aunque `src/data/content.js` menciona `SQL (SQL Server, PostgreSQL, MySQL)`, **los 5 proyectos unificados en `portfolio.data.ts` usan exclusivamente `MongoDB`** (o son stateless). Para roles Full-Stack y Backend en LATAM/remoto, no mostrar al menos un proyecto o módulo con modelado relacional, migraciones y SQL en código es una fricción seria en filtros técnicos.
7. **Brecha de conversión en `portfolio.data.ts` y enlaces rotos:**
   * `portfolio.data.ts` no exporta datos de contacto, URL de CV (`ES`/`EN`), LinkedIn, GitHub, experiencia laboral, certificaciones (`AWS CLF-C02`), disponibilidad ni nivel de inglés. Además, en `README.md` de `Medora` y `CodeScribe AI` hay links locales `file:///c:/proyectos/...` rotos para GitHub, `EvenGo` enlaza a un `LICENSE` inexistente, y `GitSOS` en `src/data/content.js` apunta a un enlace de Open VSX todavía no publicado.

---

## 5. Reescritura de Alto Impacto (Antes vs. Después)

### 1. Headline y Subtítulo del Hero

* **Antes (`PORTFOLIO_MASTER_CONTENT.md`):**
  > **Headline:** Full-Stack & AI Engineer que diseña y lleva a producción sistemas distribuidos, APIs resilientes y aplicaciones con IA aplicada bajo control real de seguridad y costos.
  > **Subtítulo:** Especialista en arquitecturas políglotas (TypeScript / Node.js / NestJS y Python / FastAPI) sobre MongoDB y Redis, integrando agentes con Google Gemini y LangGraph, colas asíncronas y streaming SSE. Experiencia construyendo soluciones end-to-end desde el modelado de datos y el endurecimiento de seguridad hasta el frontend en React / Next.js / Astro y herramientas para desarrolladores.
  *(Diagnóstico: Demasiado largo, 100 % técnico-descriptivo y con formato de currículum en vez de gancho de Hero).*

* **Después — Variante A (Full-Stack & Product Engineering):**
  > **Headline:** Construyo aplicaciones Full-Stack y copilotos de IA listos para producción, con foco en seguridad, concurrencia y experiencia de usuario.
  > **Subtítulo:**
  > Full-Stack Engineer (**TypeScript · React / Next.js · NestJS · Python / FastAPI**).
  > Arquitectura modular, APIs resilientes en **MongoDB/Redis** y sistemas con **LLMs** diseñados con control real de costos (**FinOps**).

* **Después — Variante B (Full-Stack & AI/Cloud Systems):**
  > **Headline:** Diseño sistemas distribuidos y plataformas con IA aplicada que resuelven cuellos de botella operativos de punta a punta.
  > **Subtítulo:**
  > **Software & Applied AI Engineer** | **NestJS · FastAPI · LangGraph · Google Gemini · Docker**.
  > De colas asíncronas y streaming **SSE** a interfaces reactivas y extensiones publicadas en **VS Code Marketplace**.

---

### 2. Bio / Sobre Mí Optimizada

* **Antes (`PORTFOLIO_MASTER_CONTENT.md`):**
  > Diseño y construyo productos de software completos de punta a punta: desde APIs REST modulares, sistemas basados en colas y almacenamiento documental hasta interfaces web reactivas y extensiones nativas para editores de código. Mi trabajo combina rigor de ingeniería backend —consistencia transaccional, concurrencia atómica, idempotencia, autenticación endurecida y observabilidad— con experiencia práctica integrando LLMs en flujos productivos reales mediante *tool-calling*, grafos Map-Reduce en **LangGraph**, streaming **Server-Sent Events (SSE)** y estrategias **LLM FinOps** para operar dentro de presupuestos acotados.
  >
  > En cada proyecto priorizo resolver problemas operativos concretos evitando complejidad innecesaria y código frágil: trato las entradas externas y salidas de modelos generativos como superficie no confiable, automatizo invariantes críticas con suites de pruebas (**Vitest**, **Jest**, **Pytest**) y documento decisiones técnicas y *trade-offs* con claridad. Busco integrarme a equipos de ingeniería donde pueda aportar criterio arquitectónico y ejecución sólida en backend, desarrollo full-stack e IA aplicada.

* **Después (Directa, magnética y orientada a producto/equipo):**
  > Soy desarrolladora Full-Stack e IA Aplicada (**TypeScript/NestJS**, **Python/FastAPI**, **React/Next.js**) enfocada en construir software confiable que resiste uso real: APIs con control atómico de concurrencia, cobros idempotentes, colas asíncronas en **BullMQ/Redis** y sistemas conversacionales con **Google Gemini** y **LangGraph** diseñados bajo presupuesto (**LLM FinOps**).
  >
  > No me quedo en prototipos felices: blindo fronteras críticas (*OAuth 2.0*, cifrado *AES-256-GCM*, *CSP* y defensa anti-prompt-injection), respaldo las reglas de negocio con suites automatizadas en **Vitest/Jest/Pytest** y ya publiqué herramientas en producción como la extensión **GitSOS** en VS Code Marketplace. Busco sumarme a un equipo de producto donde aportar desde la primera semana en arquitectura backend, integración full-stack y features con IA.

---

### 3. Mejora de los 2 Taglines y Resúmenes Más Débiles de `portfolio.data.ts`

#### Proyecto A: `CodeScribe AI`
* **Antes:**
  * *Tagline (99 chars):* `Microservicios NestJS, BullMQ y LangGraph/Gemini que documentan repositorios GitHub en tiempo real.`
  * *Resumen (228 chars):* `Plataforma distribuida que analiza repositorios públicos de GitHub para generar arquitectura y diagramas Mermaid. Combina colas BullMQ, streaming SSE autenticado, defensa anti-XSS en 4 capas y grafo Map-Reduce con Google Gemini.`
  * *(Por qué es débil: Arranca enumerando herramientas ("Microservicios NestJS, BullMQ...") en lugar del problema que resuelve y suena igual a los otros proyectos de IA).*
* **Después:**
  * *Tagline (89 chars ≤ 110):* `Convierte repositorios GitHub en arquitectura y diagramas Mermaid con LangGraph y Gemini.`
  * *Resumen (233 chars ≤ 240):* `Análisis asíncrono de repositorios con NestJS, BullMQ y LangGraph (Map-Reduce) sobre Google Gemini. Genera documentación arquitectónica y diagramas Mermaid con streaming SSE, defensa anti-XSS en 4 capas y cuotas fail-closed en Redis.`

#### Proyecto B: `GoGYM`
* **Antes:**
  * *Tagline (94 chars):* `Gestión de socios, cupos atómicos sin overbooking, cobros idempotentes y check-in QR AI-ready.`
  * *Resumen (232 chars):* `Plataforma Next.js y NestJS sobre MongoDB Replica Set para digitalizar gimnasios. Incluye control atómico de cupos, rotación de refresh tokens, cobros en efectivo inmutables, terminal QR y 10 endpoints analíticos preparados para IA.`
  * *(Por qué es débil: Mezcla jerga interna ("AI-ready", "10 endpoints analíticos") con lenguaje de negocio y pierde fuerza al mencionar funcionalidades no visibles aún en el frontend).*
* **Después:**
  * *Tagline (95 chars ≤ 110):* `Gestión operativa de gimnasios: cupos atómicos sin overbooking, caja idempotente y check-in QR.`
  * *Resumen (227 chars ≤ 240):* `Plataforma Next.js y NestJS sobre MongoDB Replica Set para operar socios, clases y caja. Implementa reservas atómicas concurrentes, rotación de refresh tokens, pagos inmutables con Idempotency-Key y terminal QR con carnets PDF.`

---

## 6. Plan de Optimización Priorizado y Simulación de Entrevista

### A. Hoja de Ruta Accionable

#### Quick Wins (Menos de 2 horas)
1. **Mergear las ramas reales a `main` en todos los repositorios** (`CodeScribeAI` `release/ola-0-1` → `main`, `GoGYM-API` `feat/initial-api` → `main`, `GoGYM-Project` `feat/api-integration` → `main`, `EvenGo` `develop` → `main`, `GitSOS` `chore/post-publicacion` → `main`). Ningún recruiter revisa ramas secundarias.
2. **Unificar URLs y eliminar contradicciones en `src/data/content.js`:**
   * Enlazar `GoGYM` a `https://somosgogym.netlify.app/login` (en vez de la landing) y corregir su repo (`GoGYM-back` / `GoGYM-front`).
   * Quitar el link de Open VSX en `GitSOS` hasta publicarlo (o activar la publicación).
   * Agregar los links de GitHub reales de `CodeScribe AI` (y explicar claramente cuáles repos son públicos vs privados).
   * Activar las capturas ya existentes (`evengo.jpg`, `gitsos.jpg`, `gogym.jpg`) en las tarjetas del sitio actual en lugar de `image: ''`.
3. **Corregir links locales rotos y metadata SEO:**
   * Reemplazar `file:///c:/proyectos/...` por rutas relativas `./...` en los `README.md` de `Medora` y `CodeScribe AI`.
   * Cambiar `og:image` y `twitter:image` en `index.html` a URL absoluta del dominio final (`https://<tu-dominio>/images/og-cover.png`).
4. **Enfocar el CTA final (`contactLead`):** Dejar de pedir 4 puestos distintos; elegir máximo 2 títulos coherentes (ej. *Full-Stack Engineer & Applied AI Engineer*).

#### Mejoras de Alto Impacto (1 semana)
1. **Desplegar `/demo` de `CodeScribe AI` y reordenar el Home:** Publicar el frontend estático de `CodeScribe AI` apuntando al modo `/demo` curado (costo `$0/mes` de LLM), reordenar el portfolio colocando arriba **proyectos 100 % verificables en vivo** (`GitSOS`, `EvenGo`, `CodeScribe AI`, `GoGYM`), y grabar **3 GIFs o videos Loom de 30–45 segundos** mostrando flujo real de cada sistema.
2. **Cerrar los 4 blockers de seguridad en repos públicos antes de mandar CVs masivamente:**
   * `GoGYM`: reparar `route.js` (no confiar en cookie `gogym_session`) y mover `KIOSK_API_KEY` a `.required()` en prod.
   * `Medora`: eliminar defaults de `JWT_SECRET`, `INTERNAL_SERVICE_KEY` y `'password123'`, validar `req.rawBody` en `Svix` y restringir `CORS` en `cora-service`.
   * `EvenGo` y `GitSOS`: restringir `CORS` y añadir rate-limiting en `/api/chat`.
3. **Completar `portfolio.data.ts` como fuente única del nuevo sitio:** Agregar al tipo `ProfileData` las propiedades de conversión (`email`, `linkedin`, `github`, `cvEsUrl`, `cvEnUrl`, `availability`, `englishLevel`, `certifications`, `experienceSummary`) y reemplazar la data actual desincronizada en `src/data/content.js`.
4. **Alinear historia real de clientes y formación:** Asegurar que tu CV, LinkedIn y `src/data/content.js` cuenten exactamente lo mismo que el código público de GitHub (qué está desplegado en clientes reales, qué es MVP/demo y qué stack usó cada versión).

#### Posicionamiento Estratégico (Mediano plazo)
1. **Romper el sesgo "solo MongoDB" (vital para ATS Backend/Full-Stack):** Sumar al menos un módulo productivo o proyecto concreto con **PostgreSQL** (migraciones, transacciones ACID, joins/CTEs, Prisma o SQLAlchemy) o publicar un repositorio real y verificable de ingeniería de datos (`SQL` + `Python`) si querés sostener el perfil híbrido Data/AWS.
2. **Escudos verdes de CI/CD en los 5 repositorios:** Configurar `GitHub Actions` también en `Medora`, `GoGYM` y `GitSOS` web corriendo lint + tests + build en cada push (hoy solo `CodeScribe AI` y `EvenGo` muestran CI verde).
3. **Métricas verificables y benchmarks reproducibles:** Documentar en cada `README.md` 2–3 métricas reales y reproducibles (ej. tamaño de bundle `.vsix`, tiempo de ejecución de las 32/140/235+ pruebas, reducción exacta de caracteres/tokens por `trimForLLM()` medida sobre un payload real, o descargas en VS Code Marketplace).
4. **Preparación para remoto global:** Subir la versión en inglés de toda la nueva data (`portfolio.data.ts`) con foco en **System Design** y practicar entrevistas técnicas en inglés (el B1+ actual limita vacantes globales en USD).

---

### B. Preguntas Filtro de Talent Acquisition (Preparación)

#### 1. *"En tu web actual decís 'AI & Data Engineer con Microsoft Fabric y SQL', pero tus repos muestran sobre todo 'NestJS, React, Next.js, MongoDB y chatbots con Gemini'. ¿Qué rol estás buscando realmente y dónde está tu experiencia fuerte?"*
* **Qué evalúa el recruiter:** Coherencia profesional, autoconocimiento y riesgo de que te aburras o no rindas si te contratan para un rol específico.
* **Estrategia de respuesta recomendada:** No digas *"hago de todo"*. Asumí un eje primario claro según la vacante: *"Mi núcleo en código verificable es Full-Stack e IA Aplicada con TypeScript (NestJS, React/Next.js) y Python (FastAPI), construyendo sistemas con colas, seguridad aplicativa y LLMs. Además tengo base certificada en AWS (CLF-C02) y formación en ingeniería de datos con SQL/Fabric, que uso como complemento para diseñar mejor la capa de datos y métricas de los productos que construyo."*

#### 2. *"Veo que 4 de tus 5 proyectos tienen asistentes con Gemini y varios usan NestJS + MongoDB. ¿No son variaciones de la misma plantilla? ¿Qué problema distinto resuelve cada uno?"*
* **Qué evalúa el Hiring Manager:** Si copiaste boilerplate de tutoriales o si dominás distintos patrones arquitectónicos según el problema.
* **Estrategia de respuesta recomendada:** Diferenciá por **patrón de ingeniería**, no por industria: *"Comparten base tecnológica porque la elegí deliberadamente para iterar rápido, pero resuelven problemas arquitectónicos distintos: en CodeScribe AI resolví procesamiento pesado asíncrono con BullMQ, Map-Reduce en LangGraph y defensa contra XSS/prompt injection; en GoGYM resolví concurrencia atómica en reservas y cobros idempotentes en transacciones MongoDB; en EvenGo resolví FinOps de tokens y failover multi-LLM en serverless; y en GitSOS llevé una guía interactiva a una extensión offline de VS Code con validación anti-command-injection."*

#### 3. *"En tu portfolio mencionás implementaciones en clientes reales (Medora en un consultorio, GoGYM en dos gimnasios), pero en GitHub los repos están en ramas de desarrollo, con auto-seed y algunos sin URL en producción. ¿Qué estuvo realmente en producción y qué es proyecto de portfolio?"*
* **Qué evalúa el recruiter / Tech Lead:** Honestidad técnica absoluta (cualquier exageración aquí te descalifica automáticamente).
* **Estrategia de respuesta recomendada:** Sé 100 % transparente y diferenciá etapas sin ponerte a la defensiva: *"GitSOS está en producción pública abierta hoy en Vercel y publicado en VS Code Marketplace; GoGYM tiene una versión demo desplegada en Netlify y su evolución completa NestJS + Next.js en rama de integración; y proyectos como Medora y CodeScribe AI muestran su arquitectura completa y pruebas en código abierto en etapa pre-producción / MVP avanzado mientras termino el endurecimiento de seguridad y despliegue cloud. Lo que figura en mis repos es exactamente el estado del código que te puedo mostrar corriendo hoy."* (Y asegurate antes de la entrevista de alinear `src/data/content.js` con esta realidad exacta).

#### 4. *"Todos tus proyectos principales usan MongoDB y no veo PostgreSQL en ninguno de los 5 repositorios. En nuestro equipo trabajamos fuerte con SQL relacional; ¿cómo manejás transacciones, integridad de datos y consultas complejas?"*
* **Qué evalúa el Hiring Manager:** Si elegiste MongoDB por comodidad de tutorial o si entendés el modelo relacional, ACID y modelado de datos.
* **Estrategia de respuesta recomendada:** Validá con hechos de tu propio código sin sobreactuar: *"Elegí MongoDB en estos proyectos por agilidad con esquemas documentales y soporte de Replica Set, pero apliqué disciplina estricta de integridad: en GoGYM implementé transacciones multi-documento, montos en centavos enteros, índices compuestos únicos para evitar overbooking y colecciones append-only para pagos y auditoría; y en agregaciones ($facet, $lookup) evité N+1. También trabajé con SQL Server en mi formación de datos y entiendo cuándo un modelo financiero o multi-tenant justifica ir directo a PostgreSQL."*

#### 5. *"En tu portfolio hablás mucho de seguridad, FinOps y testing, pero en tus repos públicos hay secretos por defecto hardcodeados, endpoints de chat sin rate-limiting y ramas sin mergear a `main`. ¿Qué criterio usás para decidir cuándo un código está listo para producción?"*
* **Qué evalúa el Tech Lead:** Madurez ingenieril real (*production readiness*), capacidad de autocrítica y si entendés la diferencia entre *"funciona en local"* y *"es seguro en producción"*.
* **Estrategia de respuesta recomendada:** Convertí la objeción en demostración de criterio Staff-level: *"Justamente mantuve esos repos en ramas de desarrollo/pre-staging y documenté esas brechas en auditoría porque no considero que estén listos para tráfico productivo real hasta cerrarlas: por ejemplo, en GoGYM tengo pendiente cerrar el trust de cookie en el BFF de check-in y hacer atómico el claim de idempotencia; en Medora pasar req.rawBody en Svix y quitar fallbacks de desarrollo; y en EvenGo/GitSOS agregar rate-limiting en Edge antes de abrir `/api/chat`. A diferencia de un MVP, mi checklist de salida a producción exige fail-closed en secretos y cuotas, CI verde y merge limpio a `main`."*

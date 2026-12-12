export const PROFILE = {
  name: 'Katherine Lujan Gomez',
  email: 'katherinelujangomez@gmail.com',
  linkedin: 'https://www.linkedin.com/in/katherinelujangomez/',
  github: 'https://github.com/KLGomez',
  whatsapp: 'https://wa.me/541138726478',
  formspree: 'https://formspree.io/f/xovaoyvn',
  credly: 'https://www.credly.com/badges/b8255d84-9540-4350-ad6d-7059c958eeca/public_url'
};

export const COPY = {
  es: {
    pageTitle: 'Katherine Lujan Gomez · AI & Data Engineer | Python · SQL · AWS · LLMs',
    pageDescription:
      'AI & Data Engineer con entregas end-to-end en producción: agentes LLM con LangChain/Gemini (FinOps), pipelines ETL y arquitectura Medallón en Microsoft Fabric, plataformas en AWS y despliegues on-premise en Argentina y remoto LATAM.',
    skip: 'Saltar al contenido principal',
    navLabel: 'Navegación principal',
    nav: ['Sobre mí', 'En qué ayudo', 'Proyectos', 'Experiencia', 'Stack', 'Educación', 'Contacto'],
    cv: 'Descargar CV',
    cvFile: './cv/CV_Katherine_Gomez.pdf',
    cvDownloadName: 'CV_Katherine_Gomez.pdf',
    themeToDark: 'Cambiar a modo oscuro',
    themeToLight: 'Cambiar a modo claro',
    heroEyebrow: 'AI & Data Engineer · Python · SQL · AWS · LLMs & Agents',
    heroTitle: 'Sistemas de Datos e IA<br><em>en producción.</em>',
    heroBio:
      'Diseño, construyo y despliego agentes con LLMs, pipelines de datos y plataformas en la nube u on-premise para clientes reales. Certificada en AWS (CLF-C02) y preparando Microsoft Fabric (DP-700).',
    heroAvailability: 'Buenos Aires (CABA / AMBA) · Presencial / Híbrido · Remoto LATAM',
    heroPrimary: 'Ver proyectos',
    heroSecondary: 'Hablemos',
    heroAction: 'Saludar a Tilo',
    visualLabel:
      'Escena interactiva 3D de Tilo. Usa el cursor o las flechas del teclado para mover la mirada y la tecla Inicio para centrar.',
    proofLabel: 'Indicadores clave de impacto',
    proofStats: [
      { value: '1.5+ años', label: 'entregas end-to-end para PyMEs en producción' },
      { value: '2×', label: 'consultas al agente por cuota de tokens (LLM FinOps)' },
      { value: 'AWS CLF-C02', label: 'certificada (Credly) · preparando Microsoft DP-700' },
      { value: 'VS Code', label: 'extensión GitSOS publicada en Marketplace' }
    ],
    aboutTitle: 'Sobre mí',
    aboutProse:
      'Trabajo de punta a punta con clientes reales: relevamiento de requerimientos, estimación de tiempos, diseño de arquitectura, desarrollo, despliegue en la nube u on-premise y soporte. Mi foco une Ingeniería de Datos e IA aplicada con criterio de costos (FinOps). Busco sumarme a un equipo de producto o consultoría técnica donde aportar desde el día uno en plataformas de datos, copilotos y flujos de trabajo con LLMs.',
    nowHeading: 'Ahora mismo…',
    nowItems: [
      'preparando la certificación Microsoft Fabric Data Engineer (DP-700),',
      'completando la Tecnicatura Universitaria en Programación en UNaB (19/24 materias)',
      'y proyectando la Licenciatura en Ciencia de Datos (2027 · 6/30 materias por equivalencia).'
    ],
    valueTitle: 'En qué puedo ayudar',
    valueLead: 'Cuatro frentes técnicos respaldados por entregas reales.',
    values: [
      [
        'Agentes y copilotos con LLMs',
        'Microservicios y asistentes con LangChain y Gemini API (CORA, CodeScribe AI, GitSOS), con foco en FinOps y optimización de tokens.'
      ],
      [
        'Ingeniería de Datos y ETL',
        'Arquitectura Medallón sobre Lakehouses en Microsoft Fabric, cargas incrementales auditadas, Python, SQL y pipelines hacia reportes ejecutivos.'
      ],
      [
        'Entrega end-to-end con clientes',
        'Relevamiento directo, estimación, implementación y despliegue tanto en la nube como on-premise para resolver cuellos de botella operativos.'
      ],
      [
        'Cloud en AWS y Full-Stack',
        'Plataformas completas en Python/FastAPI, NestJS y React con almacenamiento en AWS S3, autenticación JWT/RBAC y CI/CD en GitHub Actions.'
      ]
    ],
    projectsTitle: 'Proyectos',
    projectsLead: 'Casos en producción, arquitectura de datos y productos de IA construidos de punta a punta.',
    filterLabel: 'Filtrar proyectos por enfoque',
    projectFilters: [
      { id: 'all', label: 'Todos' },
      { id: 'ai', label: 'AI & LLMs' },
      { id: 'data', label: 'Data & Cloud' },
      { id: 'clients', label: 'Clientes reales' }
    ],
    demo: 'Demo en vivo',
    repo: 'Repositorio',
    marketplaceBtn: 'VS Code Marketplace',
    openVsxBtn: 'Open VSX',
    marketplaceBadge: 'Publicada en VS Code Marketplace',
    caseStudyBtn: 'Ver arquitectura',
    keyDecision: 'Decisión clave',
    shotAlt: 'captura de la aplicación',
    plateAlt: 'diagrama de arquitectura del proyecto',
    modalCloseLabel: 'Cerrar detalle de arquitectura',
    modalProblemTitle: 'Problema y contexto',
    modalArchTitle: 'Flujo de arquitectura',
    modalDecisionsTitle: 'Decisiones técnicas y FinOps',
    modalOutcomeTitle: 'Resultado operativo',
    expTitle: 'Experiencia',
    jobTitle: 'Software & AI/Data Developer',
    jobWhen: 'Freelance · Julio 2025 – Actualidad',
    jobItems: [
      'Medora & CORA AI: diseñé el microservicio clínico CORA (LangChain, FastAPI) y la plataforma de gestión con expedientes en AWS S3 y recordatorios automáticos; implementada en 1 consultorio, eliminando turnos superpuestos.',
      'GoGYM: desarrollé el sistema integral con autenticación JWT, control de roles (administrador y socio), asistencia y vencimientos; desplegado on-premise en 2 gimnasios, mejorando el control de morosidad.',
      'ETL y datos comerciales: implementé procesos de extracción, transformación y exportación hacia Excel para decisiones comerciales.',
      'E-commerce (Tienda Nube): administré y normalicé catálogos de productos y datos comerciales asegurando integridad y actualización.'
    ],
    stackTitle: 'Stack',
    stackLead: 'Tecnologías organizadas por núcleo productivo y ecosistema en formación.',
    stackTierLabels: {
      core: 'Producción / Core',
      ecosystem: 'Ecosistema y formación'
    },
    eduTitle: 'Educación y certificaciones',
    certOfficial: 'Certificación oficial',
    certAwsTitle: 'AWS Certified Cloud Practitioner (CLF-C02)',
    certAwsDesc:
      'Junio 2026 · Arquitectura cloud, seguridad en AWS (IAM), S3, EC2, RDS, Lambda, servicios analíticos y optimización de costos.',
    certVerify: 'Verificar en Credly',
    certPrepLabel: 'En preparación',
    certDpTitle: 'Microsoft Certified: Fabric Data Engineer Associate (DP-700)',
    certDpDesc: 'En preparación · Lakehouses, pipelines de carga incremental y soluciones de datos en Microsoft Fabric.',
    certGoogleLabel: 'Ruta completada',
    certGoogleTitle: 'Google – Generative AI Leader',
    certGoogleDesc: 'Completado · Fundamentos estratégicos, arquitectura y adopción de IA generativa en entornos productivos.',
    edu: [
      [
        '2023 – Actualidad',
        'Tecnicatura Universitaria en Programación',
        'Universidad Nacional Guillermo Brown · 19 de 24 materias aprobadas.',
        'Carrera en curso'
      ],
      [
        'Inicio 2027',
        'Licenciatura en Ciencia de Datos',
        'Universidad Nacional Guillermo Brown · 6 de 30 materias aprobadas por equivalencia.',
        'Próximo paso'
      ],
      [
        'Noviembre 2025 · 30 hs',
        'Data Engineer (Big Data, Spark & Hadoop)',
        'Educación IT · Ciclo del dato (ETL), HDFS, YARN, Spark (RDD, DataFrames, ML), Hive, SQL/NoSQL, Parquet, Docker y Airflow.',
        'Curso'
      ],
      [
        'Feb – Nov 2025 · 395 hs',
        'Desarrollo Full Stack',
        'Fundación Pescar y Banco Nación · Front-end (React, Next.js, Astro), back-end (Node.js), SQL/NoSQL, Docker, APIs de IA y trabajo colaborativo.',
        'Curso'
      ],
      ['Idiomas', 'Español (nativo) · Inglés B1+ (lectura técnica fluida; práctica conversacional en curso)', '', '']
    ],
    contactTitle: 'Hablemos',
    contactLead: 'Disponible para posiciones Junior AI Engineer, Forward-Deployed AI, Data Engineer o Full-Stack en CABA/AMBA y remoto LATAM.',
    copyBtn: 'Copiar correo',
    copyOk: '¡Correo copiado!',
    formName: 'Nombre',
    formEmail: 'Correo',
    formMessage: 'Mensaje',
    formSubmit: 'Enviar mensaje',
    formWait: 'Enviando…',
    formOk: '¡Gracias! Recibí tu mensaje y respondo a la brevedad.',
    formErr: 'No se pudo enviar. Escribe a katherinelujangomez@gmail.com',
    footerCopy: '© 2026 Katherine Lujan Gomez · Buenos Aires, AR · CABA / AMBA & Remoto LATAM'
  },
  en: {
    pageTitle: 'Katherine Lujan Gomez · AI & Data Engineer | Python · SQL · AWS · LLMs',
    pageDescription:
      'AI & Data Engineer delivering end-to-end production systems: LLM agents with LangChain/Gemini (FinOps), ETL & Medallion Lakehouse pipelines in Microsoft Fabric, AWS platforms and on-premise deployments.',
    skip: 'Skip to main content',
    navLabel: 'Main navigation',
    nav: ['About', 'How I help', 'Projects', 'Experience', 'Stack', 'Education', 'Contact'],
    cv: 'Download CV',
    cvFile: './cv/CV_Katherine_Gomez_en.pdf',
    cvDownloadName: 'CV_Katherine_Gomez_en.pdf',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    heroEyebrow: 'AI & Data Engineer · Python · SQL · AWS · LLMs & Agents',
    heroTitle: 'Data &amp; AI Systems<br><em>built to ship.</em>',
    heroBio:
      'I design, build and deploy LLM-powered agents, data pipelines and cloud/on-premise platforms for real clients. AWS Certified (CLF-C02) and preparing for Microsoft Fabric (DP-700).',
    heroAvailability: 'Buenos Aires (CABA / AMBA) · On-site / Hybrid · Remote LATAM',
    heroPrimary: 'View projects',
    heroSecondary: 'Let’s talk',
    heroAction: 'Say hi to Tilo',
    visualLabel:
      'Interactive 3D scene of Tilo. Use your pointer or arrow keys to look around, and Home to reset.',
    proofLabel: 'Key impact indicators',
    proofStats: [
      { value: '1.5+ yrs', label: 'end-to-end SMB production deliveries' },
      { value: '2×', label: 'agent queries per token quota (LLM FinOps)' },
      { value: 'AWS CLF-C02', label: 'certified (Credly) · preparing Microsoft DP-700' },
      { value: 'VS Code', label: 'GitSOS extension published on Marketplace' }
    ],
    aboutTitle: 'About me',
    aboutProse:
      'I work end to end with real clients: requirements gathering, time estimation, architecture design, engineering, cloud or on-premise deployment and ongoing support. My focus bridges Data Engineering and applied AI with strict token cost control (FinOps). I am looking to join an engineering or forward-deployed AI team where I can contribute from day one across data pipelines, copilots and LLM workflows.',
    nowHeading: 'Right now…',
    nowItems: [
      'preparing for the Microsoft Certified: Fabric Data Engineer Associate (DP-700) exam,',
      'completing the University Technical Degree in Programming at UNaB (19/24 courses)',
      'and advancing toward the B.S. in Data Science (starting 2027 · 6/30 courses credited).'
    ],
    valueTitle: 'How I can help',
    valueLead: 'Four technical pillars backed by shipped systems.',
    values: [
      [
        'LLM Agents & Copilots',
        'Microservices and assistants with LangChain and Gemini API (CORA, CodeScribe AI, GitSOS), engineered with FinOps token discipline.'
      ],
      [
        'Data Engineering & ETL',
        'Medallion Lakehouse architecture in Microsoft Fabric, audited incremental loads, Python, SQL and executive reporting workflows.'
      ],
      [
        'Forward-Deployed Delivery',
        'Direct client discovery, scoping, implementation and cloud or on-premise rollout to eliminate manual operational bottlenecks.'
      ],
      [
        'AWS Cloud & Full-Stack',
        'End-to-end apps in Python/FastAPI, NestJS and React backed by AWS S3 storage, JWT/RBAC auth and GitHub Actions CI/CD.'
      ]
    ],
    projectsTitle: 'Projects',
    projectsLead: 'Production client deliveries, data engineering pipelines and AI products built end to end.',
    filterLabel: 'Filter projects by focus',
    projectFilters: [
      { id: 'all', label: 'All' },
      { id: 'ai', label: 'AI & LLMs' },
      { id: 'data', label: 'Data & Cloud' },
      { id: 'clients', label: 'Real clients' }
    ],
    demo: 'Live demo',
    repo: 'Repository',
    marketplaceBtn: 'VS Code Marketplace',
    openVsxBtn: 'Open VSX',
    marketplaceBadge: 'Published on VS Code Marketplace',
    caseStudyBtn: 'View architecture',
    keyDecision: 'Key decision',
    shotAlt: 'application screenshot',
    plateAlt: 'project architecture diagram',
    modalCloseLabel: 'Close architecture detail',
    modalProblemTitle: 'Problem & context',
    modalArchTitle: 'Architecture flow',
    modalDecisionsTitle: 'Engineering & FinOps decisions',
    modalOutcomeTitle: 'Operational outcome',
    expTitle: 'Experience',
    jobTitle: 'Software & AI/Data Developer',
    jobWhen: 'Freelance · July 2025 – Present',
    jobItems: [
      'Medora & CORA AI: designed the CORA clinical AI microservice (LangChain, FastAPI) and the practice management platform with AWS S3 records and automated reminders; deployed in 1 clinic, eliminating double-booked appointments.',
      'GoGYM: built an end-to-end management platform with JWT auth, role-based access (admin & member), attendance and expiration tracking; deployed on-premise across 2 gyms, improving overdue payment control.',
      'ETL & commercial data: implemented extraction, transformation and Excel export workflows to support commercial decision-making.',
      'E-commerce (Tienda Nube): standardized product catalogs and business datasets, ensuring data integrity and freshness.'
    ],
    stackTitle: 'Stack',
    stackLead: 'All tools visible at a glance, separated by production core and ecosystem.',
    stackTierLabels: {
      core: 'Production / Core',
      ecosystem: 'Ecosystem & Training'
    },
    eduTitle: 'Education & certifications',
    certOfficial: 'Official certification',
    certAwsTitle: 'AWS Certified Cloud Practitioner (CLF-C02)',
    certAwsDesc:
      'June 2026 · Cloud architecture, AWS security (IAM), S3, EC2, RDS, Lambda, analytics services and cost optimization.',
    certVerify: 'Verify on Credly',
    certPrepLabel: 'In progress',
    certDpTitle: 'Microsoft Certified: Fabric Data Engineer Associate (DP-700)',
    certDpDesc: 'Preparing for exam · Lakehouses, incremental pipelines and data engineering on Microsoft Fabric.',
    certGoogleLabel: 'Path completed',
    certGoogleTitle: 'Google – Generative AI Leader',
    certGoogleDesc: 'Completed · Strategic foundations, architecture and adoption of generative AI in production.',
    edu: [
      [
        '2023 – Present',
        'University Technical Degree in Programming',
        'Universidad Nacional Guillermo Brown · 19 of 24 courses completed.',
        'In progress'
      ],
      [
        'Starting 2027',
        'B.S. in Data Science',
        'Universidad Nacional Guillermo Brown · 6 of 30 courses credited by equivalency.',
        'Next step'
      ],
      [
        'November 2025 · 30 hrs',
        'Data Engineer (Big Data, Spark & Hadoop)',
        'Educación IT · Data lifecycle (ETL), HDFS, YARN, Spark (RDD, DataFrames, ML), Hive, SQL/NoSQL, Parquet, Docker and Airflow.',
        'Course'
      ],
      [
        'Feb – Nov 2025 · 395 hrs',
        'Full Stack Development',
        'Fundación Pescar & Banco Nación · Front end (React, Next.js, Astro), back end (Node.js), SQL/NoSQL, Docker, AI APIs and teamwork.',
        'Course'
      ],
      ['Languages', 'Spanish (native) · English B1+ (fluent technical reading; active conversation training)', '', '']
    ],
    contactTitle: 'Let’s talk',
    contactLead: 'Open to Junior AI Engineer, Forward-Deployed AI, Data Engineer or Full-Stack roles (CABA/AMBA & Remote LATAM).',
    copyBtn: 'Copy email',
    copyOk: 'Email copied!',
    formName: 'Name',
    formEmail: 'Email',
    formMessage: 'Message',
    formSubmit: 'Send message',
    formWait: 'Sending…',
    formOk: 'Thanks! I received your message and will reply soon.',
    formErr: 'Could not send. Write to me at katherinelujangomez@gmail.com',
    footerCopy: '© 2026 Katherine Lujan Gomez · Buenos Aires, AR · CABA / AMBA & Remote LATAM'
  }
};

export const PROJECTS = [
  {
    id: 'medora',
    name: 'Medora & CORA AI',
    categories: ['ai', 'clients'],
    plate: 'medora',
    image: '',
    context: { es: 'Cliente real · Producción', en: 'Real client · Production' },
    impact: {
      es: '0 turnos superpuestos · Desplegado en 1 consultorio',
      en: '0 double-bookings · Deployed in 1 medical clinic'
    },
    description: {
      es: 'Plataforma integral de gestión para consultorios médicos con expedientes clínicos almacenados en AWS S3 y recordatorios automáticos. Incluye CORA, un microservicio de copiloto clínico con IA (LangChain y FastAPI) que asiste al médico durante la consulta.',
      en: 'End-to-end medical practice management platform with clinical records stored in AWS S3 and automated appointment reminders. Includes CORA, an AI clinical copilot microservice (LangChain & FastAPI) assisting physicians in real time.'
    },
    key: {
      es: 'Aislamiento del copiloto clínico CORA como microservicio independiente en Python/FastAPI + LangChain, desacoplado de la gestión de expedientes en AWS S3.',
      en: 'Decoupled CORA clinical copilot as an independent Python/FastAPI + LangChain microservice, separated from clinical file storage on AWS S3.'
    },
    stack: ['Python', 'FastAPI', 'LangChain', 'AWS S3', 'NestJS', 'PWA'],
    demo: '',
    repo: '',
    accessNote: {
      es: 'Código privado · Entrega a cliente',
      en: 'Private codebase · Client delivery'
    },
    caseStudy: {
      es: {
        problem:
          'El consultorio administraba turnos y antecedentes clínicos de forma fragmentada, generando superposiciones de agenda y demoras durante la consulta presencial.',
        architectureSteps: [
          'PWA clínica para recepción y médicos con control de agenda y recordatorios automáticos.',
          'Backend transaccional en NestJS encargado de permisos, turnos y trazabilidad.',
          'Almacenamiento seguro de expedientes y adjuntos médicos en AWS S3.',
          'Microservicio independiente CORA (Python + FastAPI + LangChain) para asistencia contextual al profesional en tiempo real.'
        ],
        decisions: [
          'Separar CORA en FastAPI evita acoplar los tiempos de inferencia LLM al ciclo transaccional de turnos.',
          'Guardar archivos clínicos en AWS S3 reduce carga sobre la base de datos y simplifica respaldos.',
          'Validaciones estrictas de disponibilidad en agenda previenen reservas simultáneas.'
        ],
        outcome:
          'Desplegado en producción en un consultorio real, reportando la eliminación completa de turnos superpuestos y acceso centralizado a expedientes.'
      },
      en: {
        problem:
          'The clinic tracked appointments and medical records across fragmented tools, causing double-bookings and slower in-consultation workflows.',
        architectureSteps: [
          'Clinical PWA for front desk and physicians with scheduling controls and automated reminders.',
          'NestJS transactional API managing permissions, appointments and operational state.',
          'Clinical files and attachments persisted in AWS S3.',
          'Independent CORA microservice (Python + FastAPI + LangChain) providing real-time contextual assistance.'
        ],
        decisions: [
          'Isolating CORA in FastAPI decouples LLM latency from core scheduling transactions.',
          'Offloading clinical records to AWS S3 keeps the operational database lean and scalable.',
          'Transactional slot locking prevents concurrent double-bookings.'
        ],
        outcome:
          'Deployed in production at a real medical clinic, eliminating double-booked appointments and centralizing patient records.'
      }
    }
  },
  {
    id: 'fabric-adventureworks',
    name: 'Data Pipeline en Microsoft Fabric — AdventureWorks2022',
    categories: ['data'],
    plate: 'fabric',
    image: '',
    context: { es: 'Ingeniería de Datos · Lakehouse', en: 'Data Engineering · Lakehouse' },
    impact: {
      es: 'Arquitectura Medallón (Landing · Bronze · Silver) + carga incremental auditada',
      en: 'Medallion Architecture (Landing · Bronze · Silver) + audited incremental load'
    },
    description: {
      es: 'Pipeline end-to-end sobre Microsoft Fabric que ingesta datos desde SQL Server vía Data Gateway hacia Lakehouses estructurados por capas (Landing, Bronze y Silver), con parametrización dinámica, transformación en SQL y trazabilidad mediante metadatos de auditoría.',
      en: 'End-to-end Microsoft Fabric pipeline ingesting SQL Server data via Data Gateway into layered Lakehouses (Landing, Bronze and Silver), featuring dynamic incremental loading, SQL transformations and audit metadata lineage.'
    },
    key: {
      es: 'Pipelines dinámicos basados en metadatos y carga incremental por watermark, asegurando trazabilidad fila a fila entre SQL Server y Silver.',
      en: 'Metadata-driven dynamic pipelines with watermark incremental loading, preserving end-to-end auditability from SQL Server to Silver.'
    },
    stack: ['Microsoft Fabric', 'SQL Server', 'Python', 'SQL', 'Lakehouse', 'Data Gateway'],
    demo: '',
    repo: '',
    accessNote: {
      es: 'Arquitectura y caso técnico documentados',
      en: 'Documented architecture case'
    },
    caseStudy: {
      es: {
        problem:
          'Ingestar tablas transaccionales de AdventureWorks2022 desde SQL Server sin reprocesar cargas completas en cada ejecución ni perder control sobre fallos o reprocesamientos.',
        architectureSteps: [
          'Origen relacional en SQL Server conectado de forma segura mediante On-Premises Data Gateway.',
          'Capa Landing/Bronze en Fabric Lakehouse con ingesta parametrizada dinámica de tablas.',
          'Control de carga incremental mediante tabla de watermarks y metadatos de auditoría (timestamp, lote, estado).',
          'Capa Silver curada mediante transformaciones SQL listas para modelado analítico en Power BI.'
        ],
        decisions: [
          'Desacoplar configuración de entidades en metadatos para incorporar nuevas tablas sin duplicar pipelines.',
          'Separar Bronze (crudo histórico) de Silver (limpio y tipado) siguiendo el estándar Medallón evaluado en DP-700.',
          'Registrar métricas de ejecución en tablas de auditoría para detectar registros faltantes o reintentos.'
        ],
        outcome:
          'Arquitectura reproducible de ingeniería de datos alineada con los estándares de Microsoft Fabric Data Engineer (DP-700).'
      },
      en: {
        problem:
          'Ingesting transactional AdventureWorks2022 tables from SQL Server without full-table reloads or losing execution traceability across runs.',
        architectureSteps: [
          'Relational SQL Server source connected securely through an On-Premises Data Gateway.',
          'Landing/Bronze Fabric Lakehouse layer driven by parameterized ingestion pipelines.',
          'Incremental load tracking via watermark state and audit metadata tables (batch ID, timestamp, status).',
          'Curated Silver layer built with SQL transformations ready for Power BI semantic modeling.'
        ],
        decisions: [
          'Metadata-driven table registry avoids duplicating pipeline definitions as new entities are onboarded.',
          'Strict Bronze (raw) vs. Silver (cleansed/conformed) separation aligned with DP-700 Lakehouse patterns.',
          'Execution audit logging enables deterministic retries and data quality checks.'
        ],
        outcome:
          'Reproducible Lakehouse ingestion pattern directly aligned with Microsoft Fabric Data Engineer (DP-700) workflows.'
      }
    }
  },
  {
    id: 'codescribe',
    name: 'CodeScribe AI',
    categories: ['ai'],
    plate: 'codescribe',
    image: '',
    context: { es: 'Plataforma B2B · IA aplicada', en: 'B2B Platform · Applied AI' },
    impact: {
      es: 'Auditoría automatizada + diagramas Mermaid + OAuth GitHub y Notion',
      en: 'Automated code audits + Mermaid diagrams + GitHub & Notion OAuth'
    },
    description: {
      es: 'Plataforma B2B de auditoría de código, ingeniería inversa y documentación técnica automatizada con IA. Combina filtrado inteligente de archivos, generación de diagramas de arquitectura en Mermaid e integración OAuth con GitHub y Notion.',
      en: 'B2B platform for AI-powered code auditing, reverse engineering and automated technical documentation. Combines smart file filtering, interactive Mermaid architecture diagrams and GitHub/Notion OAuth.'
    },
    key: {
      es: 'Filtrado previo inteligente de archivos antes de invocar al modelo para reducir ruido de contexto, latencia y consumo innecesario de tokens.',
      en: 'Smart pre-inference file filtering before hitting the LLM to cut context noise, latency and unnecessary token consumption.'
    },
    stack: ['Python', 'FastAPI', 'LangChain', 'Gemini API', 'NestJS', 'React'],
    demo: '',
    repo: '',
    accessNote: {
      es: 'Código privado · Plataforma B2B',
      en: 'Private codebase · B2B platform'
    },
    caseStudy: {
      es: {
        problem:
          'Documentar repositorios completos con LLMs de forma ingenua dispara costos de tokens, supera ventanas de contexto y produce diagramas inconsistentes.',
        architectureSteps: [
          'Autenticación OAuth con GitHub (lectura de repositorios) y Notion (exportación de documentación).',
          'Orquestación backend con NestJS y motor de análisis en Python/FastAPI + LangChain.',
          'Pipeline de filtrado inteligente que descarta binarios, lockfiles y artefactos antes del prompt.',
          'Generación de documentación estructurada y diagramas Mermaid interactivos en React.'
        ],
        decisions: [
          'Pre-filtrar el árbol de archivos determinísticamente en código ahorra tokens antes de llamar a Gemini API.',
          'Separar el servicio de análisis IA (FastAPI) de la API B2B (NestJS) facilita escalar el procesamiento.',
          'Exportación directa a Notion transforma la auditoría en documentación viva para el equipo.'
        ],
        outcome:
          'Flujo automatizado de ingeniería inversa que convierte repositorios en mapas arquitectónicos y documentación exportable en minutos.'
      },
      en: {
        problem:
          'Sending entire repositories naively to an LLM spikes token costs, overflows context windows and yields noisy architecture docs.',
        architectureSteps: [
          'OAuth integrations with GitHub (repository ingestion) and Notion (documentation publishing).',
          'B2B API layer in NestJS paired with an AI analysis service in Python/FastAPI + LangChain.',
          'Deterministic file-filtering pass that strips lockfiles, binaries and build noise prior to inference.',
          'Structured documentation output and interactive Mermaid diagrams rendered in React.'
        ],
        decisions: [
          'Deterministic pre-filtering cuts token spend and boosts signal-to-noise ratio before Gemini API calls.',
          'Splitting FastAPI AI workers from NestJS B2B endpoints keeps API orchestration clean.',
          'One-click Notion sync embeds documentation into existing team workflows.'
        ],
        outcome:
          'Automated reverse-engineering workflow turning raw repositories into readable architecture maps and living docs.'
      }
    }
  },
  {
    id: 'evengo',
    name: 'EvenGo',
    categories: ['ai', 'data'],
    plate: '',
    image: './images/evengo.jpg',
    context: { es: 'IA + ETL + FinOps', en: 'AI + ETL + FinOps' },
    impact: {
      es: '2× consultas por cuota de tokens (~2 → 4+) · CI/CD con Vitest',
      en: '2× queries per token quota (~2 → 4+) · CI/CD with Vitest'
    },
    description: {
      es: 'PWA de eventos en Buenos Aires alimentada con un ETL sobre Datos Abiertos del GCBA. Integra un agente que recomienda planes según el clima y exporta a iCalendar, optimizando costos de API mediante data trimming (FinOps) y CI/CD en GitHub Actions.',
      en: 'Buenos Aires events PWA powered by an ETL over GCBA Open Data. Features a weather-aware recommendation agent with iCalendar export, FinOps data trimming to optimize token spend, and automated CI/CD in GitHub Actions.'
    },
    key: {
      es: 'Data trimming (FinOps) sobre el payload enviado a Gemini API, duplicando la cantidad de consultas posibles por cuota de tokens (de ~2 a más de 4).',
      en: 'Payload data trimming (FinOps) before Gemini API inference, doubling available agent queries per token quota (from ~2 to 4+).'
    },
    stack: ['Gemini API', 'Vercel Serverless', 'React', 'Vitest', 'GitHub Actions', 'ETL'],
    demo: 'https://even-go.vercel.app/',
    repo: 'https://github.com/KLGomez/EvenGo'
  },
  {
    id: 'gitsos',
    name: 'GitSOS',
    categories: ['ai'],
    plate: '',
    image: './images/gitsos.jpg',
    context: { es: 'Asistente Dev · VS Code Extension', en: 'Dev Assistant · VS Code Extension' },
    impact: {
      es: 'Publicada como extensión gratuita en VS Code Marketplace · Streaming',
      en: 'Published as a free VS Code Marketplace extension · Streaming'
    },
    description: {
      es: 'Guía interactiva y asistente conversacional con respuestas en streaming para diagnosticar errores de consola y resolver conflictos de merge en Git paso a paso. Publicada también como extensión gratuita para Visual Studio Code.',
      en: 'Interactive guide and streaming conversational assistant built to diagnose console errors and resolve Git merge conflicts step by step. Also published as a free Visual Studio Code extension.'
    },
    key: {
      es: 'Streaming progresivo de respuestas con Gemini API sobre Astro + React para diagnóstico inmediato sin bloquear al desarrollador.',
      en: 'Progressive streaming responses with Gemini API on Astro + React for immediate developer troubleshooting.'
    },
    stack: ['Gemini API', 'Astro', 'React', 'Tailwind CSS', 'Streaming', 'VS Code Extension'],
    demo: 'https://git-sos.vercel.app/',
    repo: 'https://github.com/KLGomez/GitSOS',
    marketplace: 'https://marketplace.visualstudio.com/items?itemName=klgomez.gitsos',
    openVsx: 'https://open-vsx.org/extension/klgomez/gitsos'
  },
  {
    id: 'gogym',
    name: 'GoGYM',
    categories: ['clients', 'data'],
    plate: '',
    image: './images/gogym.jpg',
    context: { es: 'Cliente real · On-premise', en: 'Real client · On-premise' },
    impact: {
      es: 'Desplegado on-premise en 2 gimnasios · Mejor control de morosidad',
      en: 'Deployed on-premise across 2 gyms · Better overdue tracking'
    },
    description: {
      es: 'Sistema integral de gestión para gimnasios con autenticación JWT, control de roles (administrador y socio), registro de asistencia, vencimientos de membresías y métricas operativas en reemplazo del registro en papel.',
      en: 'End-to-end gym management platform with JWT authentication, role-based access (admin and member), attendance tracking, membership expiration alerts and operational metrics replacing paper logs.'
    },
    key: {
      es: 'Arquitectura preparada para despliegue on-premise confiable con control de roles JWT y métricas accionables de cobranza y asistencia.',
      en: 'Architecture built for reliable on-premise operation with JWT role isolation and actionable billing and attendance metrics.'
    },
    stack: ['NestJS', 'React', 'MongoDB', 'JWT', 'RBAC'],
    demo: 'https://go-gym-langing.vercel.app/',
    repo: 'https://github.com/KLGomez/GoGYM-Project'
  }
];

export const STACK = [
  {
    id: 'ai-llms',
    tier: 'core',
    label: {
      es: 'IA, Agentes & LLMs',
      en: 'AI, Agents & LLMs'
    },
    items: [
      'LangChain',
      'LangGraph',
      'Gemini / OpenAI / Anthropic APIs',
      'LLM FinOps (Data Trimming)',
      'Vertex AI',
      'n8n'
    ]
  },
  {
    id: 'data-cloud',
    tier: 'core',
    label: {
      es: 'Data Engineering & Cloud',
      en: 'Data Engineering & Cloud'
    },
    items: [
      'Python',
      'SQL (SQL Server, PostgreSQL, MySQL)',
      'AWS (S3, EC2, RDS, Lambda, IAM)',
      'Microsoft Fabric (DP-700 prep)',
      'ETL & Arquitectura Medallón',
      'Pandas & NumPy',
      'Power BI',
      'Docker'
    ]
  },
  {
    id: 'engineering',
    tier: 'core',
    label: {
      es: 'Ingeniería Backend & Full-Stack',
      en: 'Backend & Full-Stack Engineering'
    },
    items: [
      'FastAPI',
      'Node.js & NestJS',
      'TypeScript & JavaScript',
      'React / Next.js / Astro',
      'Git & GitHub Actions (CI/CD)',
      'Vitest',
      'MongoDB'
    ]
  },
  {
    id: 'ecosystem',
    tier: 'ecosystem',
    label: {
      es: 'Ecosistema de Datos & Flujos IA',
      en: 'Data Ecosystem & AI Workflows'
    },
    items: [
      'Apache Spark',
      'Apache Airflow',
      'AI Coding Tools (Claude Code, Codex, Antigravity)',
      'Jira / Trello'
    ]
  }
];

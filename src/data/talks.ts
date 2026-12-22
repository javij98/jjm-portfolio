import type { Locale } from "../i18n/content";

export interface TalkAgendaItem {
  block: string;
  title: string;
  summary: string;
}

export interface TalkDemoItem {
  title: string;
  summary: string;
  evidence?: string;
}

export interface TalkVisualItem {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface LocalizedTalk {
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  overview: string[];
  event: {
    dateLabel: string;
    shortDate: string;
    audience: string;
    format: string;
    duration: string;
    sessionNote: string;
    deliveryLanguageNote: string;
  };
  highlights: string[];
  agenda: TalkAgendaItem[];
  demos: TalkDemoItem[];
  visuals: TalkVisualItem[];
  topics: string[];
}

export interface TalkResources {
  /** Enlace externo o ruta a la presentación interactiva (p. ej. slides.javierjimenez.dev/...). */
  slidesUrl?: string;
  /** Enlace de descarga directa de las diapositivas en PDF. */
  downloadUrl?: string;
  /** Enlace al repositorio público de demos si está publicado. */
  repoUrl?: string;
}

export interface Talk {
  slug: string;
  /** Permite controlar qué charlas se publican en la web. */
  published: boolean;
  /** Permite elegir qué charlas se destacan en la portada. */
  featured: boolean;
  date: string;
  slidesCount: number;
  durationMinutes: number;
  deliveredLanguage: Locale;
  cover: {
    src: string;
    width: number;
    height: number;
  };
  resources?: TalkResources;
  content: Record<Locale, LocalizedTalk>;
}

export const TALKS: Talk[] = [
  {
    slug: "cultura-devops",
    published: true,
    featured: true,
    date: "2026-12-14",
    slidesCount: 26,
    durationMinutes: 120,
    deliveredLanguage: "es",
    cover: {
      src: "/images/talks/cultura-devops-cover.webp",
      width: 1280,
      height: 720,
    },
    content: {
      es: {
        category: "DevOps y entrega continua",
        title: "Cultura DevOps",
        subtitle: "De «en mi máquina funciona» a entregar software fiable en equipo.",
        summary:
          "Recorrido práctico por la cultura DevOps, cómo colaboran Desarrollo y Sistemas, qué ocurre dentro de un pipeline moderno de CI/CD y cómo encajan Agile y Scrum en equipos reales.",
        overview: [
          "Impartida como primera sesión de una jornada técnica doble para alumnado de FP Superior de Desarrollo de Aplicaciones Multiplataforma (DAM) y Administración de Sistemas (ASIR). El objetivo fue desmitificar DevOps más allá de las herramientas y mostrar por qué la cultura, la automatización y la calidad medible cambian la forma de entregar software.",
          "La sesión combinó conceptos claros sin barreras innecesarias con un pipeline CI/CD real en directo, conectando pruebas automáticas, puertas de calidad, seguridad Shift-Left, contenedores y despliegues con Helm en Kubernetes.",
        ],
        event: {
          dateLabel: "14 de diciembre de 2026",
          shortDate: "Dic 2026",
          audience: "FP Superior · DAM y Sistemas IT (ASIR)",
          format: "Ponencia técnica + demo en directo",
          duration: "2 horas",
          sessionNote: "2 grupos consecutivos · 26 diapositivas",
          deliveryLanguageNote: "Impartida en español",
        },
        highlights: [
          "Cómo nace DevOps para derribar el muro entre Desarrollo y Operaciones a través del marco CALMS.",
          "Diferencias reales entre Integración Continua, Entrega Continua y Despliegue Continuo.",
          "Puertas de calidad, seguridad Shift-Left (OWASP, SonarQube, Trivy) y cultura blameless ante incidentes.",
          "Cómo se combinan Agile, Scrum y DevOps en el día a día y qué valoran los equipos en perfiles junior.",
        ],
        agenda: [
          {
            block: "Bloque 01",
            title: "Cultura DevOps y marco CALMS",
            summary:
              "El muro de la confusión entre Dev y Ops, los cinco pilares de CALMS, el ciclo continuo de ocho fases y el mapa actual de herramientas.",
          },
          {
            block: "Bloque 02",
            title: "CI/CD, calidad y seguridad",
            summary:
              "Integración Continua frente a Entrega y Despliegue, contenedores, Kubernetes e IaC sin jerga innecesaria, pipeline real hasta Harbor, Quality Gate con SonarQube, despliegue con Helm y DevSecOps.",
          },
          {
            block: "Bloque 03",
            title: "Equipo, Agile y Scrum en la práctica",
            summary:
              "Silos frente a equipos transversales, Waterfall frente a entregas iterativas y cómo funcionan los roles y ceremonias de Scrum.",
          },
          {
            block: "Bloque 04",
            title: "Perfiles junior y puente hacia la IA",
            summary:
              "Hábitos concretos que valoran las empresas en perfiles DAM y ASIR, turno abierto de preguntas y transición a la sesión sobre agentes de IA.",
          },
        ],
        demos: [
          {
            title: "Mini-CI · Stage View (pipeline en directo de 7 etapas)",
            summary:
              "Aplicación web ligera en Python construida para la ponencia que ejecuta un flujo CI/CD paso a paso: Checkout, ruff y pytest reales, chequeo OWASP, Quality Gate de SonarQube, build Docker y Trivy, publicación en Harbor y despliegue Helm.",
            evidence:
              "En directo se provocó un fallo real en el código para ver cómo el pipeline frena el cambio antes de producción, se corrigió y se mostró la aprobación manual propia de Entrega Continua.",
          },
        ],
        visuals: [
          {
            src: "/images/talks/cultura-devops-loop.webp",
            width: 1280,
            height: 720,
            alt: "Diagrama del ciclo continuo de DevOps con las fases Plan, Code, Build, Test, Release, Deploy, Operate y Monitor con feedback continuo",
            caption: "Ciclo continuo de DevOps: del código a operación y vuelta con feedback medible.",
          },
          {
            src: "/images/talks/cultura-devops-pipeline.webp",
            width: 1280,
            height: 720,
            alt: "Diagrama de pipeline CI con seis pasos desde Git Push hasta subir a Harbor pasando por compilación, tests, OWASP, SonarQube y Docker con escáner",
            caption: "Puertas automáticas de calidad y seguridad antes de empaquetar y publicar en Harbor.",
          },
        ],
        topics: ["DevOps", "CALMS", "CI/CD", "Docker", "Kubernetes", "Helm", "Harbor", "SonarQube", "DevSecOps", "Agile & Scrum"],
      },
      en: {
        category: "DevOps & continuous delivery",
        title: "DevOps Culture",
        subtitle: "From \"it works on my machine\" to shipping reliable software as a team.",
        summary:
          "A practical walkthrough of DevOps culture, how Development and Operations collaborate, what happens inside a modern CI/CD pipeline, and how Agile and Scrum fit real engineering teams.",
        overview: [
          "Delivered as the first half of a double technical session for Higher Vocational Training cohorts in Multiplatform Application Development (DAM) and IT Systems Administration (ASIR). The goal was to explain DevOps beyond buzzwords and show how culture, automation and measurable quality reshape software delivery.",
          "The session paired clear visual models with a live CI/CD pipeline demo connecting automated tests, quality gates, Shift-Left security, containers and Helm deployments to Kubernetes.",
        ],
        event: {
          dateLabel: "December 14, 2026",
          shortDate: "Dec 2026",
          audience: "Higher Vocational Training · Software Dev (DAM) & IT Systems (ASIR)",
          format: "Technical talk + live demo",
          duration: "2 hours",
          sessionNote: "2 consecutive cohorts · 26 slides",
          deliveryLanguageNote: "Delivered in Spanish",
        },
        highlights: [
          "Why DevOps emerged to close the wall between Development and Operations through the CALMS framework.",
          "Clear distinctions between Continuous Integration, Continuous Delivery and Continuous Deployment.",
          "Automated quality gates, Shift-Left security (OWASP, SonarQube, Trivy) and blameless incident reviews.",
          "How Agile, Scrum and DevOps reinforce each other and what teams look for in junior engineers.",
        ],
        agenda: [
          {
            block: "Block 01",
            title: "DevOps culture and CALMS",
            summary:
              "The wall of confusion between Dev and Ops, the five CALMS pillars, the continuous eight-stage loop and the current engineering tooling landscape.",
          },
          {
            block: "Block 02",
            title: "CI/CD, quality and security",
            summary:
              "CI vs Continuous Delivery vs Continuous Deployment, containers, Kubernetes and IaC explained plainly, a real build pipeline to Harbor, SonarQube Quality Gate, Helm rollout and DevSecOps.",
          },
          {
            block: "Block 03",
            title: "Teamwork, Agile and Scrum in practice",
            summary:
              "Silos versus shared ownership, Waterfall versus short iterative cycles, and how Scrum roles and ceremonies connect to delivery.",
          },
          {
            block: "Block 04",
            title: "Junior engineering habits and bridge to AI",
            summary:
              "Practical habits hiring teams value in junior developers and sysadmins, Q&A and transition to the follow-up session on AI agents.",
          },
        ],
        demos: [
          {
            title: "Mini-CI · Stage View (live 7-stage pipeline)",
            summary:
              "A lightweight Python web runner built for the talk to execute a realistic CI/CD sequence live: Checkout, real ruff and pytest runs, OWASP dependency scan, SonarQube Quality Gate, Docker + Trivy, Harbor push and Helm deploy.",
            evidence:
              "A controlled failure was introduced live to show the pipeline stopping a broken change before release, then fixed and advanced past the manual Continuous Delivery approval gate.",
          },
        ],
        visuals: [
          {
            src: "/images/talks/cultura-devops-loop.webp",
            width: 1280,
            height: 720,
            alt: "Diagram from the original Spanish slides showing the continuous DevOps loop from Plan, Code, Build and Test to Release, Deploy, Operate and Monitor",
            caption: "Continuous DevOps loop connecting delivery and operations through ongoing feedback.",
          },
          {
            src: "/images/talks/cultura-devops-pipeline.webp",
            width: 1280,
            height: 720,
            alt: "Diagram from the original Spanish slides showing a six-step CI pipeline from Git Push to Harbor through build, tests, OWASP, SonarQube and Docker scanning",
            caption: "Automated quality and security gates stopping broken changes before publishing to Harbor.",
          },
        ],
        topics: ["DevOps", "CALMS", "CI/CD", "Docker", "Kubernetes", "Helm", "Harbor", "SonarQube", "DevSecOps", "Agile & Scrum"],
      },
    },
  },
  {
    slug: "agentes-ia-harness-engineering",
    published: true,
    featured: true,
    date: "2026-12-14",
    slidesCount: 26,
    durationMinutes: 120,
    deliveredLanguage: "es",
    cover: {
      src: "/images/talks/agentes-ia-harness-cover.webp",
      width: 1280,
      height: 720,
    },
    content: {
      es: {
        category: "IA aplicada y Harness Engineering",
        title: "Agentes de IA y Harness Engineering",
        subtitle:
          "De copiar y pegar en el navegador a diseñar entornos con memoria, especificaciones y sensores donde la IA trabaja contigo.",
        summary:
          "Sesión práctica sobre qué diferencia un chat web de un agente local, por qué fallan los LLMs sin contexto ni verificación y cómo el diseño del harness transforma la fiabilidad con demos reproducibles.",
        overview: [
          "Segunda ponencia de la jornada para los mismos grupos de FP Superior (DAM y ASIR), centrada en bajar los agentes de IA a ingeniería concreta. Partiendo de experimentos personales y demos reproducibles, muestra por qué el mismo modelo produce resultados muy distintos según el entorno que construimos a su alrededor.",
          "Conecta directamente con la charla de Cultura DevOps: los mismos fundamentos que ayudan a un equipo humano —especificaciones claras, tests automáticos, linters, memoria trazable y frenos de seguridad— son exactamente los sensores que necesita un agente para no improvisar.",
        ],
        event: {
          dateLabel: "14 de diciembre de 2026",
          shortDate: "Dic 2026",
          audience: "FP Superior · DAM y Sistemas IT (ASIR)",
          format: "Ponencia técnica + demos en directo",
          duration: "2 horas",
          sessionNote: "2 grupos consecutivos · 26 diapositivas",
          deliveryLanguageNote: "Impartida en español",
        },
        highlights: [
          "Anatomía práctica de un agente: Agente = Modelo (cerebro) + Harness (ojos, manos, memoria y frenos).",
          "Los cuatro límites reales de los LLMs y el fenómeno del Context Rot a partir de ~40 % de la ventana de contexto.",
          "Por qué la programación agéntica con especificaciones Markdown y TDD (Rojo → Verde → Refactor) no es vibe coding.",
          "Inner vs Outer Harness, orquestación con ventanas limpias y límites operacionales obligatorios antes de tocar producción.",
        ],
        agenda: [
          {
            block: "Bloque 01",
            title: "Del navegador al agente local y sus piezas",
            summary:
              "Diferencia entre chatear y delegar en un agente local, fórmula Cerebro + Cuerpo, tokens, caché, compactación y las seis piezas básicas del harness (reglas, MCP, skills, permisos, memoria externa y verificadores).",
          },
          {
            block: "Bloque 02",
            title: "Límites reales de los LLMs y Context Rot",
            summary:
              "Amnesia entre sesiones, alucinaciones sin verificación en disco y por qué conviene compactar o reiniciar en limpio antes de degradar la ventana de contexto.",
          },
          {
            block: "Bloque 03",
            title: "Especificaciones, programación agéntica y TDD",
            summary:
              "Prompt de tres líneas frente a especificación en Markdown con casos límite (UTC, cruce de medianoche, fail-fast) y TDD como semáforo que obliga al agente a verificarse.",
          },
          {
            block: "Bloque 04",
            title: "Harness Engineering en disco y evidencia",
            summary:
              "Inner vs Outer Harness, referencias públicas de LangChain y Vercel, y anatomía de un repositorio preparado con AGENTS.md, specs/, feature_list.json, progress/, init.sh y verify.sh.",
          },
          {
            block: "Bloque 05",
            title: "Orquestación, Hermes Agent y fundamentos",
            summary:
              "Patrón Orquestador + Workers con contextos aislados, demo en entorno sanitizado con Hermes Agent y por qué los fundamentos técnicos multiplican el valor del perfil humano.",
          },
        ],
        demos: [
          {
            title: "Demo 1 · El límite del navegador sobre ops-check",
            summary:
              "Se lanza el mismo problema de ventanas de mantenimiento sobre una herramienta CLI en Python desde un chat web convencional, evidenciando que sin ver el repositorio ni ejecutar pruebas el modelo se bloquea o inventa nombres de campos.",
          },
          {
            title: "Demo 2A vs 2B · Mismo Codex CLI, sin y con Outer Harness",
            summary:
              "Dos ejecuciones controladas sobre la misma base de código (ops-check) evaluadas con un juez externo de 9 tests de contrato ocultos: primero solo con un prompt de 3 líneas y después con AGENTS.md, especificación Markdown, TDD y scripts/verify.sh.",
            evidence:
              "Ensayo medido de la demo: sin harness pasó 5/9 (ocultó servicios sanos, silenció datos corruptos y dejó 0 tests); con harness pasó 9/9, escribió 21 tests en verde con ruff limpio y usó un 35 % menos de tokens de razonamiento (3.771 frente a 5.841).",
          },
          {
            title: "Demo 3 · Hermes Agent sanitizado y freno operacional",
            summary:
              "En un workspace de demostración completamente sanitizado, una sesión nueva recupera el estado de un caso desde ficheros en disco y detiene en seco una orden ambigua de despliegue en producción.",
            evidence:
              "El agente se niega a ejecutar kubectl apply o git push ante una autorización genérica, explica el impacto y propone primero validación de solo lectura (--dry-run=client).",
          },
        ],
        visuals: [
          {
            src: "/images/talks/agentes-ia-harness-anatomy.webp",
            width: 1280,
            height: 720,
            alt: "Diagrama conceptual de Cerebro LLM conectado mediante Tool Calls y Observaciones con Cuerpo Harness compuesto por ojos, manos, memoria y frenos",
            caption: "Anatomía de un agente: el modelo razona, pero el harness aporta ojos, manos, memoria y frenos.",
          },
          {
            src: "/images/talks/agentes-ia-harness-demo.webp",
            width: 1280,
            height: 720,
            alt: "Comparativa visual de la demo en directo usando el mismo modelo y repositorio sin Outer Harness frente a con AGENTS.md, specs, TDD y sensores ruff y pytest",
            caption: "Planteamiento de la demo comparativa: mismo modelo y repositorio, cambiando únicamente el Outer Harness.",
          },
        ],
        topics: ["AI Agents", "Harness Engineering", "Context Engineering", "TDD", "Codex CLI", "MCP", "Hermes Agent", "Python", "Safety Guardrails"],
      },
      en: {
        category: "Applied AI & Harness Engineering",
        title: "AI Agents and Harness Engineering",
        subtitle:
          "From copy-pasting in the browser to designing environments with memory, specs and sensors where AI works alongside you.",
        summary:
          "A hands-on session on what separates web chat from a local coding agent, why LLMs fail without context or verification, and how harness design improves reliability through reproducible demos.",
        overview: [
          "Delivered as the second session of the day for the same Higher Vocational Training cohorts (DAM and ASIR), focused on grounding AI agents in concrete software engineering practice. Built from personal experimentation and reproducible local demos, it illustrates why the exact same model behaves very differently depending on the environment around it.",
          "It connects directly back to the DevOps Culture talk: the same engineering foundations that help human teams—clear specs, automated tests, linters, traceable state and operational guardrails—are the exact sensors an agent needs to stop guessing.",
        ],
        event: {
          dateLabel: "December 14, 2026",
          shortDate: "Dec 2026",
          audience: "Higher Vocational Training · Software Dev (DAM) & IT Systems (ASIR)",
          format: "Technical talk + live demos",
          duration: "2 hours",
          sessionNote: "2 consecutive cohorts · 26 slides",
          deliveryLanguageNote: "Delivered in Spanish",
        },
        highlights: [
          "Practical agent anatomy: Agent = Model (brain) + Harness (eyes, hands, persistent memory and guardrails).",
          "Four real LLM constraints and Context Rot once a conversation grows past ~40% of the context window.",
          "Why agentic engineering with Markdown specs and TDD (Red → Green → Refactor) is fundamentally different from vibe coding.",
          "Inner vs Outer Harness, clean-context orchestration and mandatory safety boundaries before any external action.",
        ],
        agenda: [
          {
            block: "Block 01",
            title: "From browser chat to a local agent",
            summary:
              "Chatting versus working with a local agent, Brain + Body anatomy, tokens, prompt caching, compaction and the six core harness pieces (rules, MCP, skills, permissions, external memory and verifiers).",
          },
          {
            block: "Block 02",
            title: "Real LLM limits and Context Rot",
            summary:
              "Amnesia across sessions, hallucinations without filesystem verification and why compacting or starting fresh beats stretching a noisy context window.",
          },
          {
            block: "Block 03",
            title: "Specs, agentic engineering and TDD",
            summary:
              "A vague three-line prompt versus a Markdown spec covering edge cases (UTC, midnight wrap-around, fail-fast) and TDD as the feedback loop guiding the agent.",
          },
          {
            block: "Block 04",
            title: "Harness Engineering on disk and empirical context",
            summary:
              "Inner vs Outer Harness, public findings from LangChain and Vercel, and repository layout using AGENTS.md, specs/, feature_list.json, progress/, init.sh and verify.sh.",
          },
          {
            block: "Block 05",
            title: "Orchestration, Hermes Agent and engineering fundamentals",
            summary:
              "Orchestrator + Workers with isolated context windows, a sanitized Hermes Agent demo and why core engineering fundamentals remain the real multiplier.",
          },
        ],
        demos: [
          {
            title: "Demo 1 · Browser limits on ops-check",
            summary:
              "The same maintenance-window bug on a Python CLI tool is pasted into a standard browser chat, showing how without repository access or test execution the model either hits a wall or invents fields.",
          },
          {
            title: "Demo 2A vs 2B · Same Codex CLI, without and with an Outer Harness",
            summary:
              "Two controlled runs on the same codebase (ops-check) graded by a hidden external suite of 9 contract tests: first with only a 3-line prompt, then with AGENTS.md, a Markdown spec, TDD and scripts/verify.sh.",
            evidence:
              "Measured demo rehearsal: without a harness it scored 5/9 (masking healthy services, swallowing malformed windows and writing 0 tests); with the harness it scored 9/9, added 21 passing tests with clean ruff checks and used 35% fewer reasoning tokens (3,771 vs 5,841).",
          },
          {
            title: "Demo 3 · Sanitized Hermes Agent and operational safety brake",
            summary:
              "Inside an isolated sanitized demo workspace, a fresh session recovers case state from disk files and blocks a vague request to push and deploy straight to production.",
            evidence:
              "The harness refuses to run kubectl apply or git push on a generic instruction, explains the risk and proposes read-only validation (--dry-run=client) pending explicit approval.",
          },
        ],
        visuals: [
          {
            src: "/images/talks/agentes-ia-harness-anatomy.webp",
            width: 1280,
            height: 720,
            alt: "Diagram from the original Spanish slides showing the LLM Brain connected via Tool Calls and Observations to the Harness Body made of eyes, hands, memory and guardrails",
            caption: "Agent anatomy: the model reasons, while the harness provides eyes, hands, memory and safety brakes.",
          },
          {
            src: "/images/talks/agentes-ia-harness-demo.webp",
            width: 1280,
            height: 720,
            alt: "Diagram from the original Spanish slides comparing the live demo with the same model and repository without an Outer Harness versus with AGENTS.md, specs, TDD and ruff/pytest sensors",
            caption: "Live demo setup: identical model and repository, changing only the Outer Harness.",
          },
        ],
        topics: ["AI Agents", "Harness Engineering", "Context Engineering", "TDD", "Codex CLI", "MCP", "Hermes Agent", "Python", "Safety Guardrails"],
      },
    },
  },
];

export function getPublishedTalks(): Talk[] {
  return TALKS.filter((talk) => talk.published);
}

export function getFeaturedTalks(limit?: number): Talk[] {
  const featured = TALKS.filter((talk) => talk.published && talk.featured);
  return typeof limit === "number" ? featured.slice(0, limit) : featured;
}

export function getRelatedTalks(currentSlug: string, limit: number): { items: Talk[]; hasMore: boolean } {
  const others = getPublishedTalks()
    .filter((talk) => talk.slug !== currentSlug)
    .sort((a, b) => b.date.localeCompare(a.date));
  return {
    items: others.slice(0, limit),
    hasMore: others.length > limit,
  };
}

export const TALKS_COPY = {
  es: {
    pageTitle: "Charlas",
    pageDescription:
      "Ponencias técnicas y sesiones prácticas con demos en directo sobre cultura DevOps, CI/CD, Kubernetes y agentes de IA.",
    eyebrow: "Divulgación técnica",
    homeTitle: "Charlas",
    homeDescription:
      "Imparto charlas técnicas prácticas con demos en directo sobre cultura DevOps, CI/CD, Kubernetes y trabajo con agentes de IA, pensadas para centros formativos, comunidades y equipos de ingeniería.",
    pageHeading: "Charlas y ponencias",
    pageIntro:
      "Además de mi trabajo diario en DevOps, imparto charlas técnicas prácticas: explico cultura DevOps, CI/CD, contenedores y trabajo con agentes de IA con arquitectura clara y demos ejecutables en directo.",
    speakingProfileEyebrow: "Enfoque como ponente",
    speakingProfileTitle: "Sesiones prácticas, visuales y sin relleno",
    speakingProfileText:
      "Adapto cada ponencia al nivel del público —desde ciclos formativos y universidad hasta equipos de ingeniería— combinando fundamentos sólidos con ejemplos ejecutables en directo.",
    speakingFormatsLabel: "Cómo son las sesiones",
    speakingFormats: [
      "Ponencias y talleres técnicos (1–2 h)",
      "Demos en directo y repositorios reproducibles",
      "FP Superior, universidad, comunidades y equipos",
    ],
    speakingTopicsLabel: "Temáticas habituales",
    speakingTopics: [
      "Cultura DevOps y CI/CD",
      "Contenedores, Kubernetes y Helm",
      "Calidad, observabilidad y automatización",
      "Agentes de IA y Harness Engineering",
    ],
    sessionsHeading: "Charlas destacadas",
    viewDetailsLabel: "Ver ficha de la charla",
    viewAllLabel: "Ver todas las charlas",
    inviteShortLabel: "¿Buscas una charla técnica?",
    slidesHubLabel: "Diapositivas y PDFs en slides.javierjimenez.dev",
    slidesHubAction: "Ir a slides.javierjimenez.dev",
    slidesHubShort: "Diapositivas",
    backToTalksLabel: "Volver a charlas",
    eventDetailsLabel: "Datos de la sesión",
    dateLabel: "Fecha",
    audienceLabel: "Audiencia",
    formatLabel: "Formato",
    durationLabel: "Duración",
    languageLabel: "Idioma",
    slidesCountLabel: "Presentación",
    overviewHeading: "Contexto y enfoque",
    highlightsHeading: "Ideas clave",
    agendaHeading: "Recorrido de la sesión",
    demosHeading: "Demos en directo",
    visualsHeading: "Extractos visuales de la presentación",
    visualsNote: "Diagramas originales incluidos en las diapositivas de la sesión.",
    topicsHeading: "Temas tratados",
    resourcesHeading: "Materiales",
    slidesAction: "Ver presentación",
    downloadAction: "Ver PDF",
    repoAction: "Ver repositorio de demos",
    moreTalksHeading: "Otras charlas",
    ctaEyebrow: "Ponencias y talleres",
    ctaTitle: "¿Buscas una charla técnica para tu centro, comunidad o equipo?",
    ctaText:
      "Si te encaja alguna de estas temáticas —o necesitas adaptar una sesión práctica de DevOps, CI/CD o trabajo con agentes de IA a tu audiencia— escríbeme y lo vemos.",
    ctaPrimary: "Proponer una charla",
    ctaSecondary: "Ir a contacto",
    ctaMailSubject: "Propuesta de charla técnica",
    cvHeading: "Charlas y ponencias",
    cvDescription:
      "Imparto charlas técnicas con demos en directo sobre cultura DevOps, CI/CD, Kubernetes y agentes de IA para centros formativos, comunidades y equipos técnicos.",
    cvLinkLabel: "Ver todas las charlas",
  },
  en: {
    pageTitle: "Talks",
    pageDescription:
      "Technical talks and hands-on sessions with live demos covering DevOps culture, CI/CD, Kubernetes and AI agents.",
    eyebrow: "Technical speaking",
    homeTitle: "Talks",
    homeDescription:
      "I deliver practical technical talks with live demos on DevOps culture, CI/CD, Kubernetes and working with AI agents, tailored for vocational programs, communities and engineering teams.",
    pageHeading: "Talks & speaking",
    pageIntro:
      "Alongside my day-to-day DevOps work, I deliver practical technical talks covering DevOps culture, CI/CD, containers and working with AI agents—combining clear architecture with runnable live demos.",
    speakingProfileEyebrow: "Speaking approach",
    speakingProfileTitle: "Practical, visual sessions with live demos",
    speakingProfileText:
      "I tailor each talk to the audience—from vocational programs and universities to engineering teams—combining solid fundamentals with runnable live examples.",
    speakingFormatsLabel: "Session format",
    speakingFormats: [
      "Technical talks & workshops (1–2 h)",
      "Live demos & reproducible examples",
      "Vocational schools, universities, communities & teams",
    ],
    speakingTopicsLabel: "Core topics",
    speakingTopics: [
      "DevOps culture & CI/CD",
      "Containers, Kubernetes & Helm",
      "Quality, observability & automation",
      "AI Agents & Harness Engineering",
    ],
    sessionsHeading: "Selected talks",
    viewDetailsLabel: "View talk details",
    viewAllLabel: "View all talks",
    inviteShortLabel: "Looking for a technical talk?",
    slidesHubLabel: "Slides & PDFs on slides.javierjimenez.dev",
    slidesHubAction: "Open slides.javierjimenez.dev",
    slidesHubShort: "Slides",
    backToTalksLabel: "Back to talks",
    eventDetailsLabel: "Session details",
    dateLabel: "Date",
    audienceLabel: "Audience",
    formatLabel: "Format",
    durationLabel: "Duration",
    languageLabel: "Language",
    slidesCountLabel: "Deck",
    overviewHeading: "Context & focus",
    highlightsHeading: "Key takeaways",
    agendaHeading: "Session outline",
    demosHeading: "Live demos",
    visualsHeading: "Selected slide visuals",
    visualsNote: "Original diagrams from the slide deck (delivered in Spanish).",
    topicsHeading: "Topics covered",
    resourcesHeading: "Resources",
    slidesAction: "View presentation",
    downloadAction: "View PDF",
    repoAction: "View demo repository",
    moreTalksHeading: "More talks",
    ctaEyebrow: "Talks & workshops",
    ctaTitle: "Looking for a technical talk for your school, community or team?",
    ctaText:
      "If any of these topics fits your audience—or you want to tailor a practical session on DevOps, CI/CD or working with AI agents—feel free to reach out.",
    ctaPrimary: "Request a talk",
    ctaSecondary: "Go to contact",
    ctaMailSubject: "Technical talk inquiry",
    cvHeading: "Speaking & talks",
    cvDescription:
      "I deliver practical technical talks with live demos on DevOps culture, CI/CD, Kubernetes and AI agents for vocational programs, communities and engineering teams.",
    cvLinkLabel: "View all talks",
  },
} as const;

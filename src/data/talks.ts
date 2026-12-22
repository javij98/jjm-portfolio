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
          "Empezamos por ese clásico «en mi máquina funciona» que todos hemos vivido y vamos tirando del hilo: cómo nació DevOps para acercar a Desarrollo y Sistemas, qué ocurre de verdad cuando haces un git push en un pipeline moderno y cómo encajan Agile y Scrum en un equipo que entrega software sin miedo.",
        overview: [
          "Esta charla nació para quitarle el aura misteriosa a la palabra «DevOps» delante de alumnado de FP Superior (DAM y ASIR). En lugar de empezar soltando una lista interminable de herramientas, arrancamos por un problema que cualquiera reconoce al instante: el muro entre quien escribe el código y quien tiene que mantenerlo vivo en producción.",
          "A partir de ahí vamos adentrándonos paso a paso: primero entendemos la cultura (CALMS) y el ciclo completo, después abrimos el capó de un pipeline real de CI/CD con contenedores, pruebas, calidad, seguridad y Kubernetes, y lo bajamos a tierra con una demo en directo donde rompemos código a propósito para ver cómo la automatización frena el fallo antes de producción. Cerramos hablando de trabajar en equipo con Agile y Scrum y de cómo seguir aprendiendo sin agobiarse al dar el salto al mundo laboral.",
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
          "We start from the classic \"it works on my machine\" moment everyone knows and pull the thread from there: how DevOps brings Development and Operations together, what actually happens after a git push in a modern pipeline, and how Agile and Scrum help teams ship without fear.",
        overview: [
          "This talk was built to take the mystery out of the word \"DevOps\" for Higher Vocational Training students in Software Development (DAM) and IT Systems (ASIR). Instead of opening with a wall of buzzwords and tool logos, we start with a frustration everyone immediately recognizes: the gap between writing code and keeping it alive in production.",
          "From there we build up step by step—first the culture (CALMS) and the full delivery loop, then opening the hood of a real CI/CD pipeline with containers, tests, quality gates, security and Kubernetes, and finally running a live demo where we break code on purpose to watch automation catch it before release. We wrap up with Agile, Scrum and practical ideas for staying curious and growing as a junior engineer.",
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
          "Todos hemos probado a pedirle código a una IA en el navegador, pero ¿qué pasa cuando entra de verdad en tu repositorio? Vamos descubriendo paso a paso cómo funciona un agente por dentro, por qué a veces se pierde y cómo diseñar un entorno con memoria, tests y frenos para pasar de improvisar a construir en serio.",
        overview: [
          "Esta segunda sesión de la jornada con los mismos grupos de DAM y ASIR nació directamente de mis propias pruebas cacharreando con agentes de IA en proyectos personales. Arrancamos con una pregunta muy cotidiana —¿en qué se diferencia chatear con una IA en la web de trabajar con un agente local?— y vamos abriendo la caja negra pieza a pieza para entender qué hay realmente detrás.",
          "Sin humo ni promesas vacías, nos metemos en los límites reales de los LLMs (amnesia, alucinaciones y Context Rot) y vemos en directo qué cambia cuando pasas de un prompt suelto a rodear al modelo de especificaciones claras, TDD y verificadores en disco. Es la continuación natural de Cultura DevOps: descubres que aprender buenas bases de ingeniería no queda obsoleto con la IA, sino que multiplica las ganas —y la capacidad— de crear cosas increíbles.",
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
          "Everyone has tried asking a browser chat for code, but what happens when AI actually steps inside your repository? We explore step by step how an agent works under the hood, why it sometimes goes off track, and how memory, tests and guardrails turn guesswork into real engineering.",
        overview: [
          "This follow-up session with the same DAM and ASIR cohorts grew straight out of my own hands-on tinkering with AI agents on personal projects. We kick off with an everyday question—what really separates chatting with AI in a browser from working alongside a local agent?—and open the black box piece by piece.",
          "Skipping the hype, we dig into real LLM constraints (amnesia, hallucinations and Context Rot) and compare live what happens when you move from a loose prompt to clear specs, TDD and real checks on disk. It picks up right where DevOps Culture leaves off: discovering that strong engineering fundamentals don't get replaced by AI—they amplify what you can learn and build.",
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
    eyebrow: "Divulgación y comunidad",
    homeTitle: "Charlas",
    homeDescription:
      "Disfruto muchísimo compartiendo lo que aprendo. Doy charlas cercanas y muy visuales sobre DevOps, CI/CD, Kubernetes y agentes de IA: empezamos por problemas reales, vamos profundizando paso a paso y lo vemos todo funcionando en directo para despertar curiosidad y ganas de probar cosas nuevas.",
    pageHeading: "Charlas y ponencias",
    pageIntro:
      "Me encanta compartir lo que voy aprendiendo en el día a día y hacer accesibles temas que desde fuera pueden intimidar un poco. En cada charla empezamos por el «por qué», vamos conectando ideas paso a paso con ejemplos visuales y terminamos viendo cómo funciona todo en directo en la terminal. La meta es sencilla: pasarlo bien aprendiendo y salir con ganas de cacharrear.",
    speakingProfileEyebrow: "Por qué doy charlas",
    speakingProfileTitle: "Aprender juntos, entender el porqué y ver las cosas funcionar",
    speakingProfileText:
      "Cuando te asomas a una tecnología nueva, lo que más ayuda no es que te suelten una lista fría de herramientas, sino que alguien te cuente cómo encajan de verdad. Por eso planteo cada charla como un viaje: arrancamos desde un problema que cualquiera reconoce, vamos profundizando poco a poco sin dejar a nadie atrás y lo bajamos a tierra con demos en directo donde incluso rompemos cosas adrede para ver qué pasa.",
    speakingFormatsLabel: "Qué te vas a encontrar",
    speakingFormats: [
      "Charlas cercanas y muy visuales (1–2 h) con espacio para preguntar y debatir",
      "Demos reales en directo donde se ve el código, los fallos y cómo se arreglan",
      "Sesiones adaptadas a FP, universidad, comunidades o equipos con ganas de aprender",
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
    ctaEyebrow: "¿Montamos una sesión?",
    ctaTitle: "¿Te apetece llevar una de estas charlas a tu centro, comunidad o equipo?",
    ctaText:
      "Si estás organizando una jornada en tu instituto, universidad, comunidad o equipo y te gustaría una sesión cercana sobre DevOps, CI/CD o trabajo con agentes de IA con demos en directo, escríbeme y le damos forma juntos.",
    ctaPrimary: "Proponer una charla",
    ctaSecondary: "Ir a contacto",
    ctaMailSubject: "Propuesta de charla técnica",
    cvHeading: "Charlas y ponencias",
    cvDescription:
      "Me encanta compartir lo que aprendo: doy charlas cercanas y prácticas con demos en directo sobre cultura DevOps, CI/CD, Kubernetes y agentes de IA para estudiantes, comunidades y equipos.",
    cvLinkLabel: "Ver todas las charlas",
  },
  en: {
    pageTitle: "Talks",
    pageDescription:
      "Technical talks and hands-on sessions with live demos covering DevOps culture, CI/CD, Kubernetes and AI agents.",
    eyebrow: "Speaking & community",
    homeTitle: "Talks",
    homeDescription:
      "I genuinely enjoy sharing what I learn. I give approachable, visual talks on DevOps, CI/CD, Kubernetes and AI agents—starting from everyday problems, digging in step by step and running everything live to spark curiosity and make you want to try it yourself.",
    pageHeading: "Talks & speaking",
    pageIntro:
      "I love sharing what I pick up in my day-to-day work and making topics that can look intimidating from the outside feel approachable. Every talk starts with the \"why\", connects the dots step by step with clear visuals, and ends with everything running live in the terminal—so you leave energized to explore and build on your own.",
    speakingProfileEyebrow: "Why I give talks",
    speakingProfileTitle: "Learning together, understanding the why and seeing it work live",
    speakingProfileText:
      "When you're stepping into a new topic, a dry list of tools rarely helps—what clicks is seeing how the pieces actually fit together. That's why I shape each session like a journey: we start from a problem anyone can relate to, go deeper layer by layer without losing anyone, and ground it all in live demos where we even break things on purpose to watch what happens.",
    speakingFormatsLabel: "What to expect",
    speakingFormats: [
      "Friendly, visual sessions (1–2 h) with room for questions and conversation",
      "Real live demos showing the code, real failures and how to fix them",
      "Tailored for vocational schools, universities, communities or curious teams",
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
    ctaEyebrow: "Let's plan a session",
    ctaTitle: "Want to bring one of these talks to your school, community or team?",
    ctaText:
      "If you're putting together an event for students, a local community or an engineering team and want an approachable session on DevOps, CI/CD or working with AI agents with live demos, drop me a note and let's shape it together.",
    ctaPrimary: "Request a talk",
    ctaSecondary: "Go to contact",
    ctaMailSubject: "Technical talk inquiry",
    cvHeading: "Speaking & talks",
    cvDescription:
      "I love sharing what I learn: I give approachable, hands-on technical talks with live demos on DevOps culture, CI/CD, Kubernetes and AI agents for students, communities and teams.",
    cvLinkLabel: "View all talks",
  },
} as const;

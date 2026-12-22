# Portfolio de Javier Jiménez Molina

Portfolio bilingüe (`ES` / `EN`) de Javier Jiménez Molina, DevOps Engineer con experiencia en CI/CD, Kubernetes, contenedores, Linux y automatización. La web presenta su trayectoria profesional, sus proyectos personales documentados, su actividad como ponente técnico y su evolución hacia Platform y Cloud Engineering.

- **Portfolio oficial:** [javierjimenez.dev](https://javierjimenez.dev) (origen canónico definido en `src/config/url.mjs` para Astro, metadatos, `sitemap.xml`, `robots.txt` y exportaciones Markdown).
- **Portal público de presentaciones y PDFs:** [slides.javierjimenez.dev](https://slides.javierjimenez.dev) (configurado en `src/config/site.ts` mediante `SLIDES_HUB_URL`, desplegado desde el repositorio privado `javij98/talks`).

## Desarrollo local

```sh
npm ci
npm run dev
```

Rutas principales por idioma (`/es` y `/en`; la raíz redirige según el idioma del navegador con español como alternativa):

- `/{lang}`: portada con resumen profesional, proyectos destacados, vista previa de charlas (`#talks`) y contacto (`#contact`).
- `/{lang}/cv` y `/{lang}/cv/compact`: CV completo y vista compacta; comparten resumen, selector de vista, bloque de charlas (`#talks` / `#compact-talks`) e índice contextual `En esta página` / `On this page`.
- `/{lang}/projects`: catálogo completo y filtrable de proyectos personales.
- `/{lang}/talks` y `/{lang}/talks/{slug}`: página de divulgación y ponencias, con enfoque como ponente, temáticas habituales, fichas detalladas por charla (metadatos del evento, contexto, temario, demos en directo, capturas seleccionadas y otras charlas) y llamada a la acción para propuestas de charlas.
- `/{lang}/blog` y `/{lang}/blog/{slug}`: blog estático bilingüe.
- `/{lang}/llm` y `/{lang}/cv/llm`: vistas de lectura Markdown para agentes y LLMs.

Compilación y verificación local:

```sh
npx tsc --noEmit
npm run build
npm run preview
```

Para las pruebas de interfaz con Playwright, instala Chromium con `npx playwright install chromium`, arranca el servidor de preview y, en otra terminal, ejecuta:

```sh
PORTFOLIO_URL=http://127.0.0.1:4321 node --test --test-concurrency=2 tests/*.mjs
```

Ajusta `PORTFOLIO_URL` al puerto real del servidor en ejecución.

## Estructura

- `src/i18n/content.ts`: contenido, navegación y etiquetas en español e inglés.
- `src/config/site.ts`: flags centrales (`BLOG_ENABLED`, `TALKS_ENABLED`), enlace al portal de diapositivas (`SLIDES_HUB_URL`) y límites de vista previa (`HOME_PROJECT_PREVIEW_LIMIT`, `HOME_TALKS_PREVIEW_LIMIT`, `RELATED_TALKS_LIMIT`, `WORK_EXAMPLE_PREVIEW_LIMIT`).
- `src/config/url.mjs`: dominio canónico compartido por Astro, metadatos, sitemap y `robots.txt`.
- `src/data/talks.ts`: catálogo tipado bilingüe de charlas, metadatos de evento, temario, demos, capturas y textos compartidos de la sección `/talks`.
- `src/data/blog.ts`: entradas estáticas bilingües del blog.
- `src/data/cv-details.ts` y `src/lib/markdown.ts`: datos compartidos del CV y generador de exportaciones Markdown y `llms.txt`.
- `src/components/sections/`: secciones Astro de la web, incluida `TalksPreview.astro` (reutilizada en portada y en `/{lang}/talks`), galería de proyectos, experiencia, franja de tecnologías y contacto.
- `src/pages/[lang]/talks.astro` y `src/pages/[lang]/talks/[slug].astro`: listado y fichas individuales de charlas.
- `src/components/CommandMenu.tsx` y `src/lib/site-search.ts`: buscador rápido (`Cmd+K` / `Ctrl+K`) con búsqueda de páginas, proyectos, charlas y acceso directo a presentaciones y PDFs.
- `src/components/CvContents.astro`, `src/components/ModePicker.astro` y `src/components/MarkdownView.astro`: índice lateral/móvil del CV, selector `Human / LLM` y lector Markdown.
- `src/layouts/Layout.astro`: cabecera, navegación móvil, pie de página y metadatos SEO compartidos.
- `public/images/talks/<slug>/`: portadas y capturas optimizadas de las presentaciones mostradas en las fichas.
- `docs/PROFILE_CONTEXT.md` y `docs/WEBSITE_GOALS.md`: fuentes de verdad para trayectoria, proyectos, charlas y posicionamiento profesional.
- `AGENTS.md`: reglas de proyecto para futuras modificaciones.

No se deben añadir métricas, tecnologías, certificaciones ni afirmaciones profesionales sin una fuente verificable. Todo cambio de contenido debe mantenerse sincronizado en español e inglés.

## Charlas y relación con `slides` / `presenter`

La actividad de ponencias se divide en tres superficies complementarias para mantener este repositorio ligero y separar el contenido editorial de las presentaciones compiladas:

| Superficie | Dominio | Repositorio | Función |
| --- | --- | --- | --- |
| **Portfolio y fichas** | `javierjimenez.dev/{es,en}/talks` | `jjm-portfolio` (público) | Presentación editorial bilingüe, enfoque como ponente, ficha detallada por charla, integración en Home, CV, Contacto, `Cmd+K` y Markdown/LLM. |
| **Slides públicas** | `slides.javierjimenez.dev` | `javij98/talks` (privado) | Diapositivas interactivas Slidev **sin notas de ponente**, vista PDF estática en navegador con descarga y buscador inteligente en vivo. |
| **Panel de ponente** | `presenter.javierjimenez.dev` | `javij98/talks` (privado) | Mismo hub compilado con `SLIDES_HUB_MODE=presenter`, notas privadas, modo `/presenter` sincronizado y protegido por autenticación antes de caché (`slides-hub/proxy.js`). |

Decisiones clave en `jjm-portfolio`:

- **Sin binarios pesados en este repo:** las compilaciones de Slidev y los PDFs viven y se despliegan desde `javij98/talks`; aquí solo se alojan las capturas ligeras en `public/images/talks/` y los enlaces centralizados a `SLIDES_HUB_URL`.
- **Etiquetas legibles e iconos:** todos los botones y enlaces visibles usan acciones claras (*Ver presentaciones*, *Ver presentaciones y PDFs*, *Presentaciones*) con iconos SVG sutiles en lugar de exponer URLs literales.
- **Visibilidad centralizada:** cambiar `TALKS_ENABLED` a `false` en `src/config/site.ts` oculta la sección en portada, navegación, pie, CV, `Cmd+K`, rutas `/{lang}/talks*`, sitemap y salidas Markdown/LLM. Lo mismo aplica a `BLOG_ENABLED` para el blog.
- **Cómo añadir una charla nueva en el portfolio:**
  1. Añade la portada y capturas optimizadas en `public/images/talks/<slug>/`.
  2. Registra la nueva entrada bilingüe (`ES` y `EN`) en `src/data/talks.ts` con `published: true` (el listado de portada y el bloque dinámico *Otras charlas* en cada ficha se actualizan automáticamente respetando `HOME_TALKS_PREVIEW_LIMIT` y `RELATED_TALKS_LIMIT`).
  3. Actualiza `docs/PROFILE_CONTEXT.md` si aporta nuevo contexto factual.
  4. Ejecuta `npx tsc --noEmit`, `npm run build` y `tests/talks.mjs` + `tests/llm-mode.mjs` + `tests/cv-contents.mjs`.

## Modo LLM y exportaciones Markdown

El selector `Human / LLM` de la cabecera es contextual: desde la portada abre `/{lang}/llm` con el portfolio completo; desde el CV abre `/{lang}/cv/llm` con el perfil profesional sin artículos del blog. Ambas vistas muestran la sintaxis Markdown original y permiten copiar o descargar el archivo sin alterarlo.

Archivos estáticos generados y accesibles sin JavaScript:

- `/es/index.md` y `/en/index.md`: portfolio completo por idioma (incluye experiencia, proyectos, casos de trabajo, competencias, formación, charlas, contacto y artículos).
- `/{lang}/cv.md`: perfil profesional sin blog (incluye bloque de charlas), compartido por `/cv` y `/cv/compact`.
- `/{lang}/projects.md`: proyectos personales completos.
- `/{lang}/talks/index.md` y `/{lang}/talks/{slug}.md`: índice y fichas individuales de charlas en Markdown, cuando `TALKS_ENABLED` está activo.
- `/{lang}/blog/index.md` y `/{lang}/blog/{slug}.md`: artículos completos, cuando `BLOG_ENABLED` está activo.
- `/llms.txt`: índice de lectura siguiendo la especificación [llms.txt](https://llmstxt.org/).
- `/llms-full.txt`: exportación completa en inglés equivalente a `/en/index.md`.

Las páginas visuales enlazan su alternativa Markdown mediante `<link rel="alternate" type="text/markdown">` y `vercel.json` fija los `Content-Type` en producción.

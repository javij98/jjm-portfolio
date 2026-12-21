# Javier Jiménez Molina — Professional Context

## Target profile

Primary role:
DevOps Engineer

Long-term direction:
Platform Engineering / Cloud Engineering

Javier should be presented as an engineer with a software development background
who progressively specialized in DevOps, CI/CD, Kubernetes, automation,
observability and production environments.

Do not present him as a RevOps professional.

---

## Professional summary

DevOps Engineer with more than 4 years of technical experience and a strong
software development background.

Experienced in:
- CI/CD automation
- Kubernetes environments
- Containerized applications
- Production troubleshooting
- Jenkins Shared Libraries
- Docker
- Helm
- Linux
- Observability
- Developer Experience

His previous Full-Stack experience gives him knowledge of both development and
operations.

---

## Current professional experience

### Krimda — DevOps Engineer
2025 - Present

Main responsibilities:
- Jenkins CI/CD pipelines
- Jenkins Shared Libraries and Groovy
- Kubernetes administration and troubleshooting
- Docker and Helm
- Kubernetes resource optimization
- Bash/scripting automation
- JFrog Artifactory
- Bitbucket / Git
- Grafana
- Prometheus
- Graylog
- Keycloak
- SonarQube
- Production troubleshooting
- Deployment standardization

Relevant achievement:
Development of automation tooling to audit Kubernetes resource usage and help
optimize cluster resources.

---

## Previous professional experience

### Capgemini — Software / DevOps Engineer
2021 - 2025

Career evolved from Full-Stack development toward DevOps and automation.

Software development:
- Java
- Spring Boot
- React
- Node.js
- JavaScript / TypeScript
- REST APIs

DevOps / operations:
- Jenkins
- GitHub Actions
- Docker
- Kubernetes
- Helm
- Rancher
- Lens
- OVHCloud

Relevant achievement:
CI/CD improvements reduced deployment times by more than 80%.

---

## Core technical skills

Strong:
- Docker
- Bash / Shell scripting
- Git / Bitbucket
- Linux

Very good:
- Kubernetes
- Jenkins / CI/CD
- Helm
- Prometheus
- Grafana
- Graylog
- Keycloak
- Artifactory
- SonarQube
- Rancher
- REST APIs / Webhooks

Working knowledge:
- Python
- AWS
- Terraform

AWS and Terraform should NOT be presented as expert-level technologies.

---

## Career direction

Javier wants to evolve towards Platform and Cloud Engineering.

Areas he wants to develop further:
- Platform architecture
- Cloud platforms
- Infrastructure as Code
- Technical ownership
- Automation
- Reliability
- Security
- Standardization

---

## Education

Bachelor's Degree in Telematics Engineering
Universidad Politécnica de Cartagena
2017 - 2021

---

## Training

- Agile Software Development — University of Minnesota
- Continuous Delivery & DevOps — University of Minnesota
- Docker Advanced — Pluralsight
- Linux Advanced — Pluralsight
- DevOps: The Big Picture — Pluralsight
- Oracle PL/SQL Advanced — Oracle
- IT Service Management Specific Practices — Pluralsight
- Confluence: Getting Started — Pluralsight

---

## Personal projects

### MoneyFlow

Personal finance application with web and mobile versions.

Architecture:
- Web application
- React Native mobile application
- Shared core package / monorepo
- Supabase backend

Technologies:
- React
- React Native
- TypeScript
- Vite
- Supabase
- PostgreSQL
- Supabase Edge Functions
- Recharts
- Google Gemini API

Main functionality:
- Accounts
- Expenses and income
- Transfers
- Recurring transactions
- Dashboards
- Financial analytics
- Authentication
- AI-assisted transaction entry using natural language

---

### Self-hosted Knowledge Platform

Self-hosted Outline-based documentation and knowledge platform.

Technologies / infrastructure:
- Linux
- Docker
- PostgreSQL
- Redis
- Reverse proxy
- Git
- CI/CD

Includes custom development and platform extensions.

---

### Print Studio

Custom document formatting and print/export extension integrated into the
self-hosted documentation platform.

Focus:
- Application customization
- Web development
- Containerized deployment
- CI/CD

---

### Personal Portfolio

Current repository.

Technologies:
- Astro
- React
- Tailwind CSS
- TypeScript / JavaScript
- Vercel

Website:
https://javierjimenez.dev

---

### Services Site

Bilingual technology services landing page.

Technologies:
- Astro
- TypeScript
- CSS
- i18n
- SEO
- Vercel

Features:
- Spanish / English
- reusable component architecture
- OpenGraph
- canonical URLs
- hreflang
- sitemap
- robots.txt
- environment configuration

---

## Personality / soft skills

Professional personality to communicate:
- Curious
- Enjoys learning
- Likes solving technical problems
- Enjoys experimenting with new technologies
- Collaborative
- Values teamwork
- Continuous improvement mindset

Possible personal motto:

"Driven by curiosity, continuous learning, and the belief that great things are built together."

---

## Personal interests

- CrossFit
- Climbing
- Padel
- Tennis
- Travel
- Outdoor activities
- Technology experimentation

---

## Public-safe work examples (reviewed from private work inventory)

These are anonymized summaries only. The source inventory remains private and must not
be copied into this repository or published. Do not add client names, internal service
names, ticket identifiers, hostnames, secrets, private links or cluster details.

- CI/CD configuration pre-validation: designed and debugged exact-commit
  classification in Jenkins Shared Libraries, with fail-closed behavior and local
  tests across several technology generators. One Jenkins run was observed. This
  is not evidence of general rollout or measured time savings. Javier subsequently
  confirmed that this work skips builds for configuration-only changes such as
  `values.yaml` and `application.properties`. Javier clarified that his typical
  4–5 weekly changes were per developer and per microservice, with 10–15 minutes
  per build. The environment covers approximately 10 projects with 10
  microservices each. Counting one stream of 4–5 changes per microservice across
  those approximately 100 services gives 4,000–7,500 build minutes (about 67–125
  hours) potentially avoided per week, or 13–25 hours per working day over five
  days. This is aggregate CI agent execution time across projects, excluding
  deployments, not personal working hours or a measured production result.
  Developer count is unknown and must not be used as an additional multiplier.
- Helm OCI chart and telemetry: identified an invalid HPA specification during
  dry-run and prepared chart/telemetry changes locally. Do not claim the chart
  was published or deployed to production.
- Kubernetes memory incident analysis: correlated out-of-memory restarts with
  requests and limits, and proposed adjustments. No measured post-change
  improvement is documented.
- Further work recorded in the private inventory includes webhook/API
  integrations, test coverage diagnosis and documentation. Only publish
  additional inventory-derived examples after their status and confidentiality
  are checked.

Additional anonymized work examples confirmed directly by Javier on 2026-09-30:

- Developed a complete Python workflow using shared Jenkins pipelines and
  Shared Libraries. Python is the application technology supported by the
  workflow; the shared library uses Groovy.
- Automated Bitbucket Pull Request alerts through Bitbucket webhooks to Jenkins,
  followed by notifications to Slack, email and Microsoft Teams.
- Resolved Jenkins build/deployment pipeline incidents and Docker container
  incidents in Kubernetes.
- Configured Grafana alerts for HTTP 500 errors with Prometheus as the metrics
  source and notifications to Slack channels.

These confirmations support publishing the work and its qualitative benefit,
but do not establish additional adoption figures, response times or savings.
The resource-auditing tooling and Capgemini CI/CD improvement described above
can also be used as additional real cases without inventing achievements.

The inventory-reviewed examples show engineering approach, not measured business
metrics. The documented deployment-time reduction of more than 80% comes from
the Capgemini experience above; attribute it only to that case, not to the
configuration-only pipeline or other work examples.

## AI automation and harness engineering (developing)

Personal experimentation with an agent work environment (Hermes Agent) covers
persistent context, profiles, skills, task journals, tool integrations, checks and
operational safety boundaries. A separate local journal mirror used manifests,
hashes, collision checks and repeatable tests.

Javier is learning to combine LLMs with APIs, webhooks and MCP tools. Tools he is exploring include Hermes Agent, Codex, Gemini and OpenCode. Present these as developing skills, not as expert-level or proven production use. In
professional work, APIs and webhooks support platform automation; personal
LLM/MCP experiments are separate from that work. Do not imply production
deployment of an agent platform, authorship of an MCP server or measured gains
without independent evidence.

Public positioning: "I am developing practical skills in AI automation and
harness engineering: context design, tool use, validation and safe integration."

---

## Technical speaking & talks

Javier also delivers practical technical talks with live demos:

- **Cultura DevOps** (14 December 2026 · Higher Vocational Training, DAM & IT Systems / ASIR · 2 hours · delivered in Spanish): DevOps culture and CALMS, CI vs Continuous Delivery vs Continuous Deployment, containers/Kubernetes/IaC, CI/CD pipelines (Harbor, SonarQube Quality Gate, Helm), DevSecOps/blameless culture, Agile/Scrum and a live 7-stage Python pipeline demo (`Mini-CI · Stage View`).
- **Agentes de IA y Harness Engineering** (14 December 2026 · Higher Vocational Training, DAM & IT Systems / ASIR · 2 hours · delivered in Spanish): browser chat vs local agents, Brain (LLM) + Body (Harness) anatomy, Context Rot, Markdown specs and TDD, Inner vs Outer Harness, clean-context orchestration and live reproducible demos (`ops-check` with and without an Outer Harness, and a sanitized Hermes Agent operational safety-brake demo). Present this talk accurately as practical experimentation and engineering demos rather than enterprise production deployment of an agent platform.

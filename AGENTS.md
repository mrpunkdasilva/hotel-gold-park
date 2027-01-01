# Hotel Gold Park — Solo-Founder Workspace Rules

Scaffolded via `fulgur new project` on `2027-01-01` and updated for the Hotel Gold Park Product Trilogy (`hotel-gold-park`).

## 1. Project & Revenue Snapshot

- **Client / Product**: **Hotel Gold Park** — Gold Park Hotel Ltda. - ME (`hotel-gold-park`, CNPJ `42.896.201/0001-69`, Av. Itararé, 26 – Parque Paulista / Vila Bela, Franco da Rocha - SP)
- **Primary Business Goal / KPI**: Increase direct WhatsApp reservations (`+55 11 98147-3600`) to reduce 15–20% OTA commissions, capture B2B van/crew corporate quotes, and raise Google Reviews rating (~3.9 -> 4.2+) via post-checkout triage.
- **Approved Ticket (BRL)**: `R$ 1,500–3,500` MVP band (standard Opala band: `R$ 500–6,000`; exact milestone values `[to confirm]` in `spec/business/revenue-and-offers.md`)
- **Operating Model**: 1 solo founder orchestrating 5 named Opala Consultoria squads (`.agents/skills/`) + **Fulgur** CLI/MCP (`fulgur mcp`)
- **Lifecycle Stage**: MVP (Products 1–3 implemented; QA, handoff & go-live readiness)

## 2. Official Named Squad Roster (Opala Consultoria)

> **Rule:** Every squad MUST be named after a **game, movie, or cartoon/anime**, and every newly hired or instantiated agent MUST receive a dedicated character name from a **fantasy or sci-fi book** and be registered in `spec/scrum/squads.md` (and `.agents/skills/opala-squads/SKILL.md`) before starting work.

| Squad (Game / Movie / Cartoon) | Lead Agent (Fantasy / Sci-Fi Book) | Role / Focus | Label GitHub |
| :--- | :--- | :--- | :--- |
| **Squad Mass Effect** (*Mass Effect*) | **Elend Venture** (*Mistborn*) | Product Owner, Architecture, UX & Copy | `squad:1-produto-arq` |
| **Squad Zelda** (*The Legend of Zelda*) | **Kvothe** (*The Name of the Wind*) | Link-in-Bio & Landing Page (`web/`, `@opalacorp/ametista`) | `squad:2-linkbio-landing` |
| **Squad Matrix** (*Matrix*) | **Paul Atreides** (*Dune*) | Full System (`api/` + `/admin`, Backend & DBA) | `squad:3-sistema-completo` |
| **Squad Ghost in the Shell** (*Ghost in the Shell*) | **Yennefer de Vengerberg** (*The Witcher*) | QA, AppSec/LGPD & DevOps/CI | `squad:4-qa-sec-infra` |
| **Squad Avatar** (*Avatar: The Last Airbender*) | **Bilbo Bolseiro** (*The Hobbit*) | Technical Writing, Runbooks & DevRel | `squad:5-documentacao` |

## 3. Verified Stack & Automation Commands

Confirmed against `web/package.json`, `api/package.json`, and `docker-compose.yml`.

| Front | Directory | Framework / Stack | Dev / Build / Lint / Test Commands |
| :--- | :--- | :--- | :--- |
| Web / Frontend | `web/` | Next.js 15 (`^15.3.0`), React 19, TypeScript, Tailwind CSS v4, `@opalacorp/ametista`, Zod, Vitest, `axe-core`, Playwright | `npm --prefix web run dev` / `build` / `start` / `lint` / `typecheck` / `test` / `test:a11y` / `test:e2e` |
| Mobile | `mobile/` | Not active in MVP (scaffold placeholder `mobile/tests/README.md` only) | — |
| API / Backend | `api/` (embedded in `web/src/app/api/v1/[...segments]/route.ts`) | TypeScript (`type: "module"`), Zod, Clean Architecture (`rooms`, `reservations`, `corporate-quotes`, `reviews`), Node HTTP (`api/src/server.ts`), Vitest | `npm --prefix api test` / `npm --prefix api run test:watch` / `npm --prefix api run typecheck` |
| Database / Infra | `docker-compose.yml` | PostgreSQL 16 (`postgres:16-alpine`) + Phase 2 schema (`api/src/shared/infra/db/schema.sql`); MVP runs with in-memory repositories | `docker compose up -d postgres` |

Quick commands (run inside `projects/hotel-gold-park/`):
- `make status` — Sprint task progress & blocker count.
- `make check-ametista` — Automated Ametista-only, zero raw `<div>`, and no `index.tsx` gate for `web/`.
- `make check-secrets` — Scan for `.env` leaks and hardcoded token patterns.
- `make test-web` — Run Vitest suite in `web/` (`unit`, `component`, `integration`, `a11y`).
- `make test-api` — Run Vitest suite in `api/` (`unit`, `integration`, `contract`).
- `make test-a11y` — Run automated `axe-core` accessibility tests in `web/`.
- `make test-e2e` — Run Playwright smoke & a11y E2E tests in `web/` (Desktop Chrome + Pixel 5).
- `make test-all` — Run `make test-web` and `make test-api`.
- `make new-feature NAME=<feature>` — Scaffold a Duo-style MVVM feature (Ametista-only).
- `make new-api NAME=<resource>` — Scaffold a Clean Architecture API module.
- `make new-sprint` — Create next numbered `sprint-XX.md` and `retro-XX.md`.
- `make new-adr TITLE="<title>"` — Create next numbered ADR in `spec/architecture/`.
- `make case-study` — Generate dated case-study & 4-channel content draft.
- `make graphify` — Build/refresh the local **Graphify** knowledge graph (`graphify-out/`).
- `make graphify-update` — Incrementally refresh `graphify-out/` after code or doc changes.
- `make pr-check` — Run all automated pre-PR gates (`check-ametista` + `check-secrets`).

## 4. Specification Map

- `spec/00-dossie.md` & `spec/4p-software.md` — Verified client discovery dossier and 4P software framing.
- `spec/business/revenue-and-offers.md` — MVP deal, billing milestones, Phase 2 upsell queue, recurring retainer.
- `spec/growth/authority-and-case-study.md` — Post-launch case study, LGPD publication gate, 1-to-4 content queue.
- `spec/scrum/squads.md` — Official named 5-squad roster and GitHub labels.
- `spec/scrum/backlog.md` — ROI-prioritized backlog (`US-01`..`US-08`, `NF-01`..`NF-05`).
- `spec/scrum/sprints/` & `spec/scrum/retros/` — Sprint execution and retrospectives.
- `spec/architecture/001-product-trilogy-and-stack.md` — ADR-001 (Product 1 `/bio`, Product 2 `/`, Product 3 `/admin` + `api/`).
- `spec/api-contract.md` — Canonical `v1` REST API contract for `api/` and `/admin`.
- `spec/design/ametista-hospitality-audit.md` — Ametista Hospitality component mapping and escalated gaps.
- `spec/copy/hotel-gold-park-copy.md` — Verified Brazilian Portuguese copy deck.
- `spec/qa/` — `AGENTS.md`, `testing-strategy.md`, `release-checklist.md`, `test-plan.md`.
- `spec/security/lgpd-checklist.md` — LGPD data-minimization and privacy verification checklist.
- `spec/docs/client-handoff.md` — Practical operational guide (PT-BR) for Hotel Gold Park reception & management.

## 5. Non-Negotiable Rules for AI Agents

1. **Speed to cash without sloppiness**: keep MVP laser-focused. Park every non-essential idea in `spec/business/revenue-and-offers.md` (Phase 2 upsells) instead of building free scope creep.
2. **STRICT AMETISTA-ONLY RULE FOR `web/`**: follow `../../docs/Writerside/topics/scrum/ametista-governance.md`. Use **exclusively** `@opalacorp/ametista`. If anything is missing, **STOP**, warn the user, and output a ready-to-send message for the Ametista team.
3. **Contract-first execution**: align `spec/api-contract.md` before coding `backend-dev`, `frontend-dev`, and `mobile-dev` in parallel.
4. **Build in public safely**: never fabricate metrics or expose client PII/secrets. Gate all public assets via `spec/growth/authority-and-case-study.md`.
5. **Code overrides stale specs**: record discrepancies explicitly instead of silently rewriting history.
6. **Secrets & LGPD hygiene**: never commit `.env`, `.env.local`, API keys, tokens, or credentials. Never collect CPF, RG, or credit card numbers in public MVP flows.
7. **Named agents (Fantasy / Sci-Fi)**: always assign and document a character name from a fantasy or sci-fi book in `spec/scrum/squads.md` whenever hiring or instantiating a new squad agent.
8. **Graphify-first codebase queries**: when `graphify-out/graph.json` exists, query it first (`/graphify query "..."`) for architecture and file relationship questions. Keep `graphify-out/` ignored in `.gitignore` unless explicitly versioned for the client.
9. **System-only `README.md`**: never put client legal names, CNPJ, addresses, or phone numbers in `README.md` — keep `README.md` strictly as a technical explanation of the system and its products.

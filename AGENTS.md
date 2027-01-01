# <Project Name> — Solo-Founder Workspace Rules

Scaffolded via `fulgur new project` on `YYYY-MM-DD`. Replace any remaining `[to confirm]` placeholder before Sprint 01 starts.

## 1. Project & Revenue Snapshot

- **Client / Product**: `<Project Name>` (`<client-slug>`)
- **Primary Business Goal / KPI**: `__PRIMARY_GOAL__`
- **Approved Ticket (BRL)**: `__TICKET_BRL__` (standard band: R$ 500–6,000)
- **Operating Model**: 1 solo founder orchestrating 16 specialized AI roles (`.agents/skills/`) + **Fulgur** CLI/MCP (`fulgur mcp`)
- **Lifecycle Stage**: Discovery | MVP | Evolution | Retainer

## 2. Verified Stack & Automation Commands

Confirm against real manifests (`package.json`, `pubspec.yaml`, `docker-compose.yml`). Never guess.

| Front | Directory | Framework / Stack | Dev / Build / Lint / Test Commands |
| :--- | :--- | :--- | :--- |
| Web / Frontend | `web/` | `__WEB_STACK__` | `[to confirm]` |
| Mobile | `mobile/` | `__MOBILE_STACK__` | `[to confirm]` |
| API / Backend | `api/` (or `web/`) | `__API_STACK__` | `[to confirm]` |
| Database / Infra | — | [to confirm] | `[to confirm]` |

Quick commands (run inside `projects/<client-slug>/`):
- `make status` — Sprint task progress & blocker count.
- `make check-ametista` — Automated Ametista-only, zero raw `<div>`, and no `index.tsx` gate for `web/`.
- `make check-secrets` — Scan for `.env` leaks and hardcoded token patterns.
- `make test-web` — Run Vitest suite in `web/` (`unit`, `component`, `integration`, `a11y`).
- `make test-api` — Run Vitest suite in `api/` (`unit`, `integration`, `contract`).
- `make test-a11y` — Run automated `axe-core` accessibility tests in `web/`.
- `make test-e2e` — Run Playwright smoke E2E tests in `web/` (Desktop Chrome + Pixel 5).
- `make test-all` — Run available `web/` and `api/` test suites.
- `make new-feature NAME=<feature>` — Scaffold a Duo-style MVVM feature (Ametista-only).
- `make new-api NAME=<resource>` — Scaffold a Clean Architecture API module.
- `make new-sprint` — Create next numbered `sprint-XX.md` and `retro-XX.md`.
- `make new-adr TITLE="<title>"` — Create next numbered ADR in `spec/architecture/`.
- `make case-study` — Generate dated case-study & 4-channel content draft.
- `make graphify` — Build/refresh the local **Graphify** knowledge graph (`graphify-out/`).
- `make graphify-update` — Incrementally refresh `graphify-out/` after code or doc changes.
- `make pr-check` — Run all automated pre-PR gates (`check-ametista` + `check-secrets`).

## 3. Specification Map

- `spec/business/revenue-and-offers.md` — MVP deal, billing milestones, Phase 2 upsell queue, recurring retainer.
- `spec/growth/authority-and-case-study.md` — Post-launch case study, LGPD publication gate, 1-to-4 content queue.
- `spec/scrum/backlog.md` — ROI-prioritized backlog (`US-XX`, `NF-XX`, revenue tier, content hook).
- `spec/scrum/sprints/` — Active Sprint execution, ship-to-cash & publish-to-influence checklists.
- `spec/scrum/retros/` — Lessons learned & reusable compounding assets.
- `spec/architecture/` — ADRs (`adr-XXX-*.md`), `api-contract.md`, and `frontend-and-api-architecture.md` (MVVM + Clean Architecture standard).
- `spec/design/` — User flows, state matrices, accessibility, and Ametista component map (`web/`).
- `spec/qa/` — `AGENTS.md`, `testing-strategy.md`, `release-checklist.md`, test plans, and `BUG-XX` reports.
- `spec/marketing/` — Voice guide, landing page copy decks, CTAs, and UI microcopy.
- `spec/docs/` — Writerside technical documentation template (Elara Scribe: `Writerside/topics/`, `api/`, `ds.tree`, `cfg/`).

## 4. Non-Negotiable Rules for AI Agents

1. **Speed to cash without sloppiness**: keep MVP laser-focused. Park every non-essential idea in `spec/business/revenue-and-offers.md` (Phase 2 upsells) instead of building free scope creep.
2. **STRICT AMETISTA-ONLY RULE FOR `web/`**: follow `../../docs/Writerside/topics/scrum/ametista-governance.md`. Use **exclusively** `@opalacorp/ametista`. If anything is missing, **STOP**, warn the user, and output a ready-to-send message for the Ametista team.
3. **Contract-first execution**: align `spec/architecture/api-contract.md` before coding `backend-dev`, `frontend-dev`, and `mobile-dev` in parallel.
4. **Build in public safely**: never fabricate metrics or expose client PII/secrets. Gate all public assets via `spec/growth/authority-and-case-study.md`.
5. **Code overrides stale specs**: record discrepancies explicitly instead of silently rewriting history.
6. **Secrets & LGPD hygiene**: never commit `.env`, API keys, tokens, or credentials.
7. **Graphify-first codebase queries**: when `graphify-out/graph.json` exists, query it first (`/graphify query "..."`) for architecture and file relationship questions. Keep `graphify-out/` ignored in `.gitignore` unless explicitly versioned for the client.

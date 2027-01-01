# Hotel Gold Park

Digital product trilogy for **Gold Park Hotel Ltda. - ME** (CNPJ `42.896.201/0001-69`, `Av. Itararé, 26 – Parque Paulista / Vila Bela, Franco da Rocha - SP`), built to convert OTA-dependent bookings into direct WhatsApp reservations (`+55 11 98147-3600`), streamline B2B van/crew quotes, protect Google Reviews reputation, and support front desk operations.

## Product Trilogy

| Product | Routes / Service | Purpose |
| :--- | :--- | :--- |
| **Product 1 — Link-in-Bio** | `/bio` | Mobile-first hub for Instagram (`@hotelgoldpark`) and local search with 24h reception status, 1-tap WhatsApp booking, Google Maps route, corporate quote link, and review shortcut. |
| **Product 2 — Direct Booking Portal** | `/`, `/corporativo`, `/avaliar`, `/privacidade` | Direct booking landing page with Double/Triple room showcase and Pre-Reservation Simulator (`/`), B2B team & van parking quote intake (`/corporativo`), post-checkout review triage (`/avaliar`: 4–5★ to Google Reviews, 1–3★ to private management feedback), and LGPD notice (`/privacidade`). |
| **Product 3 — Hotel Management System** | `/admin` + `api/` | Token-protected staff dashboard (`Recepção & Reservas`, `Cotações B2B`, `Governança & Folio`, `Reputação`) powered by a Clean Architecture TypeScript API (`rooms`, `reservations`, `corporate-quotes`, `reviews`) and a Phase 2 PostgreSQL schema. |

## Architecture & Tech Stack

- **Frontend (`web/`)**: Next.js 15 (`^15.3.0`, App Router), React 19, TypeScript, Tailwind CSS v4, Zod, and `@opalacorp/ametista` (`file:../../ametista`). Follows an MVVM page structure (`page.tsx` -> `use-*-page.hook.tsx` -> `*.view.tsx`) with strict Ametista-only enforcement (zero raw `<div>` elements, zero `index.tsx` barrels).
- **Backend (`api/`)**: Clean Architecture TypeScript modules (`rooms`, `reservations`, `corporate-quotes`, `reviews`) with Zod boundary validation, explicit DTO mappers, and a pure HTTP router (`api/src/router.ts`).
  - **Embedded Next.js bridge**: `web/src/app/api/v1/[...segments]/route.ts` and `web/src/app/api/health/route.ts` call `dispatchApiRequest` directly so all 3 products deploy together on Next.js.
  - **Standalone HTTP server**: `api/src/server.ts` wraps the same `dispatchApiRequest` router on `PORT` (default `3001`).
  - **API contract**: documented in [spec/api-contract.md](spec/api-contract.md).
- **Database (`docker-compose.yml`)**: PostgreSQL 16 (`postgres:16-alpine`) with the Phase 2 LGPD-minimized schema at `api/src/shared/infra/db/schema.sql`. MVP runtime uses in-memory repositories in `api/` (`web/src/lib/server/hotel-api-singleton.ts`) until PostgreSQL persistence is enabled.
- **Testing & Quality**: Vitest (`unit`, `component`, `integration`, `contract`), `axe-core` accessibility checks, Playwright E2E (`Desktop Chrome` + `Pixel 5` mobile), and `fulgur` policy checks (`check-ametista`, `check-secrets`).

## Prerequisites

- **Node.js** 22+ (matches `.github/workflows/ci.yaml`) and `npm`
- **Make** (`gnu make`)
- **Docker / Docker Compose** (optional, for local PostgreSQL 16 via `docker-compose.yml`)
- **`fulgur`** CLI on `PATH` (for `make status`, `make check-ametista`, and `make check-secrets`)

## Getting Started

1. Copy the environment template and adjust local values (never commit `.env` or `.env.local`):

```bash
cp .env.example .env.local
```

2. Install dependencies for `web/` and `api/`:

```bash
npm --prefix web install
npm --prefix api install
```

3. (Optional) Start local PostgreSQL 16 with the Phase 2 schema auto-loaded:

```bash
docker compose up -d postgres
```

4. Run the web application in development mode (`http://localhost:3000`):

```bash
npm --prefix web run dev
```

## Available Commands

### Makefile Targets (run from `projects/hotel-gold-park/`)

| Command | Description |
| :--- | :--- |
| `make help` | List all available Makefile targets |
| `make status` | Show sprint progress and blocker count via `fulgur` |
| `make check-ametista` | Audit `web/` for `@opalacorp/ametista`-only compliance (zero raw `<div>`, no `index.tsx`) |
| `make check-secrets` | Scan project for `.env` leaks and hardcoded token patterns |
| `make test-web` | Run Vitest suite in `web/` (`unit`, `component`, `integration`, `a11y`) |
| `make test-api` | Run Vitest suite in `api/` (`unit`, `integration`, `contract`) |
| `make test-a11y` | Run `axe-core` accessibility tests in `web/tests/a11y` |
| `make test-e2e` | Run Playwright E2E specs (`web/e2e/smoke.spec.ts`, `web/e2e/a11y-perf.spec.ts`) |
| `make test-all` | Run both `make test-web` and `make test-api` |
| `make pr-check` | Run pre-PR automated checks (`check-ametista` + `check-secrets`) |
| `make graphify` | Print command to build the local Graphify knowledge graph (`graphify-out/`) |
| `make graphify-update` | Print command to incrementally refresh `graphify-out/` |

### `npm` Scripts (`web/` and `api/`)

| Workspace | Command | Description |
| :--- | :--- | :--- |
| `web/` | `npm --prefix web run dev` | Start Next.js development server |
| `web/` | `npm --prefix web run build` | Build Next.js production bundle (required before Playwright `npm run start`) |
| `web/` | `npm --prefix web run start` | Start Next.js production server |
| `web/` | `npm --prefix web run lint` | Run `next lint` |
| `web/` | `npm --prefix web run typecheck` | Run `tsc --noEmit` |
| `web/` | `npm --prefix web test` | Run Vitest tests in `web/` |
| `web/` | `npm --prefix web run test:a11y` | Run Vitest `axe-core` tests (`tests/a11y`) |
| `web/` | `npm --prefix web run test:e2e` | Run Playwright E2E suite |
| `api/` | `npm --prefix api test` | Run Vitest tests in `api/` |
| `api/` | `npm --prefix api run test:watch` | Run Vitest in watch mode in `api/` |
| `api/` | `npm --prefix api run typecheck` | Run `tsc --noEmit` in `api/` |

### Running Playwright E2E Tests

`web/playwright.config.ts` starts `npm run start` on `E2E_PORT` (default `3000`) and executes `web/e2e/smoke.spec.ts` and `web/e2e/a11y-perf.spec.ts` across `chromium` (Desktop Chrome) and `mobile-chrome` (Pixel 5):

```bash
npm --prefix web run build
make test-e2e
```

## Project Structure

```text
projects/hotel-gold-park/
├── web/                              # Next.js 15 App Router + @opalacorp/ametista
│   ├── src/app/
│   │   ├── page.tsx                  # Product 2: Direct booking landing & simulator (/)
│   │   ├── bio/                      # Product 1: Link-in-Bio (/bio)
│   │   ├── corporativo/              # Product 2: B2B & van parking quotes (/corporativo)
│   │   ├── avaliar/                  # Product 2: Post-checkout review triage (/avaliar)
│   │   ├── privacidade/              # Product 2: LGPD privacy notice (/privacidade)
│   │   ├── admin/                    # Product 3: Hotel management panel (/admin)
│   │   └── api/                      # Next.js Route Handlers bridging api/src/router.ts
│   ├── e2e/                          # Playwright smoke & axe-core E2E specs
│   └── tests/                        # Vitest unit, component, integration & a11y tests
├── api/                              # Clean Architecture REST API & PostgreSQL schema
│   ├── src/modules/                  # rooms, reservations, corporate-quotes, reviews
│   ├── src/shared/infra/db/schema.sql# Phase 2 PostgreSQL schema
│   ├── src/router.ts                 # Pure HTTP request dispatcher
│   ├── src/server.ts                 # Standalone Node HTTP entrypoint
│   └── tests/                        # Vitest unit, integration & contract tests
├── mobile/                           # Inactive scaffold placeholder (no mobile app in MVP)
├── spec/
│   ├── api-contract.md               # v1 REST contract for /api/v1/*
│   ├── architecture/                 # ADR-001 & engineering blueprints
│   ├── docs/client-handoff.md        # PT-BR operational guide for Hotel Gold Park staff
│   ├── growth/                       # Authority & case study clearance gate
│   ├── qa/                           # Testing strategy & release checklist
│   └── scrum/                        # Backlog, sprints, retros & squads
├── docker-compose.yml                # Local PostgreSQL 16 service
├── .env.example                      # Safe environment variable template
├── Makefile                          # Automation & quality gates
└── AGENTS.md                         # Workspace rules & conventions
```

## Security & Operational Docs

- **API Contract**: [spec/api-contract.md](spec/api-contract.md)
- **Client Operational Handoff (PT-BR)**: [spec/docs/client-handoff.md](spec/docs/client-handoff.md)
- **LGPD & Case Study Clearance**: [spec/security/lgpd-checklist.md](spec/security/lgpd-checklist.md), [spec/growth/authority-and-case-study.md](spec/growth/authority-and-case-study.md)
- **Pre-PR Gate**: Run `make pr-check` (`check-ametista` + `check-secrets`) before every pull request; never commit `.env`, `.env.local`, or real tokens.

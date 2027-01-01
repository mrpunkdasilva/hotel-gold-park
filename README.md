# Project Template (`_template`)

Reusable multi-front starter template for web, mobile, API, and specification-driven projects. It provides a standard folder layout, architecture conventions, test harnesses, automation targets, and documentation structure ready to be copied or scaffolded into a new project.

## What is included

| Path | Description |
| --- | --- |
| `web/` | Frontend workspace with Vitest (`unit`, `component`, `integration`, `a11y`), Playwright E2E specs (`e2e/`), and `AGENTS.md` |
| `mobile/` | Mobile workspace with test scaffolding (`tests/`) and `AGENTS.md` |
| `api/` | Backend/API workspace with Vitest (`unit`, `integration`, `contract`) and `AGENTS.md` |
| `spec/` | Project specs: `architecture/`, `business/`, `design/`, `docs/` (Writerside), `growth/`, `marketing/`, `qa/`, and `scrum/` |
| `.github/` | Standard repository automation and workflow templates |
| `.env.example` | Environment variable template |
| `Makefile` | Local automation shortcuts for status checks, scaffolding, tests, and quality gates |
| `AGENTS.md` | Workspace conventions, command matrix, and non-negotiable rules |

## Architecture

- **Web (`web/`)**: MVVM feature structure built exclusively on `@opalacorp/ametista` components and tokens.
- **API (`api/`)**: Clean Architecture modules, contract-first design aligned with `spec/architecture/api-contract.md`.
- **Mobile (`mobile/`)**: Dedicated client workspace decoupled from the API via documented contracts.
- **Docs (`spec/`)**: Single source of truth for ADRs (`spec/architecture/`), backlog and sprints (`spec/scrum/`), QA checklists (`spec/qa/`), and technical docs (`spec/docs/Writerside/`).

## Technologies & tooling

- **Frontend / Design System**: TypeScript, React / Next.js (configured per project), `@opalacorp/ametista`
- **Testing**: Vitest (`unit`, `component`, `integration`, `contract`), `axe-core` (accessibility), Playwright (E2E smoke tests for Desktop Chrome and Pixel 5)
- **Automation**: `Makefile` + `fulgur` CLI

## Prerequisites

- **Node.js** 20+ and `npm`
- **Make** (`gnu make`)
- **`fulgur`** CLI on `PATH` (for scaffolding, Ametista audits, secret scans, and sprint helpers)

## How to use

1. Scaffold a new project from this template (or copy `_template/` into `projects/<slug>/`):

```bash
fulgur new project --slug <client-slug> --name "<Project Name>"
```

2. Replace all placeholder values (`<Project Name>`, `<client-slug>`, `__WEB_STACK__`, `__API_STACK__`, `__MOBILE_STACK__`, `[to confirm]`) in `AGENTS.md`, `Makefile`, and `spec/`.

3. Copy the environment template and configure local values:

```bash
cp .env.example .env.local
```

4. Install dependencies inside each active front (`web/`, `api/`, `mobile/`) once its manifest (`package.json`, `pubspec.yaml`, etc.) is initialized.

## Running checks, tests & scaffolding

All commands below run from the root of the project directory:

| Command | Description |
| --- | --- |
| `make help` | List all available Makefile targets |
| `make status` | Show sprint progress and blocker count |
| `make check-ametista` | Audit `web/` for Ametista-only compliance |
| `make check-secrets` | Scan for `.env` leaks and hardcoded token patterns |
| `make test-web` | Run Vitest suites in `web/` |
| `make test-api` | Run Vitest suites in `api/` |
| `make test-a11y` | Run automated `axe-core` accessibility tests in `web/` |
| `make test-e2e` | Run Playwright smoke E2E tests in `web/` |
| `make test-all` | Run available `web/` and `api/` test suites |
| `make new-feature NAME=<name>` | Scaffold an MVVM feature in `web/` |
| `make new-api NAME=<name>` | Scaffold a Clean Architecture API module |
| `make new-sprint` | Create the next numbered sprint and retro files |
| `make new-adr TITLE="<title>"` | Create the next numbered ADR in `spec/architecture/` |
| `make case-study` | Generate a dated case-study draft |
| `make graphify` | Show command to generate the local **Graphify** knowledge graph (`graphify-out/`) |
| `make graphify-update` | Show command to incrementally refresh `graphify-out/` |
| `make pr-check` | Run pre-PR automated checks (`check-ametista` + `check-secrets`) |

## Security & hygiene

- Never commit `.env`, `.env.local`, API keys, tokens, or real credentials.
- Keep generated `graphify-out/` artifacts in `.gitignore` unless the team explicitly decides to version them.
- Run `make pr-check` before opening a pull request.

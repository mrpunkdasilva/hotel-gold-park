# Local Development Setup — Template

> **How to use**: Replace every `[to confirm]` entry with verified commands from `package.json`, `pubspec.yaml`, or `docker-compose.yml`. Never guess commands.

## 1. Prerequisites

- Node.js `22` (or `[to confirm]` exact version)
- Package manager: `npm` (or `[to confirm]`)
- Docker / local database: `[to confirm]`
- Mobile SDK (if applicable): `[to confirm]`

## 2. Environment Variables

1. Copy `.env.example` to `.env.local` (never commit `.env*` files).
2. Document every required variable **without** real secrets:

| Variable | Front | Purpose | Required |
| :--- | :--- | :--- | :---: |
| `[VAR_NAME]` | `web/` / `api/` | `[purpose]` | Yes / No |

## 3. Running Locally

```bash
# Install dependencies
[to confirm — e.g. npm --prefix web install]

# Start dev server
[to confirm — e.g. npm --prefix web run dev]

# Run automated template checks
make pr-check
```

## 4. Common Commands

- `make status` — Sprint progress and blocker count.
- `make check-ametista` — Verify Ametista-only policy, zero raw `<div>`, and no `index.tsx`.
- `make check-secrets` — Scan for leaked `.env` files and token patterns.
- `make test-all` — Run available `web/` and `api/` test suites.

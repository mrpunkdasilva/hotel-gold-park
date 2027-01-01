# QA Agent — Local Rules (`spec/qa/`)

Follow the global QA skill at `../../../../.agents/skills/qa-engineer/SKILL.md` (relative to `projects/<client-slug>/spec/qa/`) and this project's test docs:

- [testing-strategy.md](./testing-strategy.md) — Vitest (`unit`, `component`, `integration`, `contract`, `a11y`), Playwright (`smoke`, `a11y-perf`), and mobile test pyramid.
- [release-checklist.md](./release-checklist.md) — mandatory pre-launch, conversion, LGPD, SEO, and cash/growth handoff checklist.

## Mandatory Pre-Sign-Off Gates (Run From Project Root)

1. `make check-ametista` — blocks competing UI libs; flags raw `<div>`, local `components/ui/`, and stray `index.tsx` in `web/`.
2. `make check-secrets` — blocks hardcoded credentials/tokens and flags local `.env` files.
3. `make test-all` — runs available `web/` and `api/` test suites (`make test-a11y` and `make test-e2e` before release).
4. **Mobile** (when `mobile/` exists): follow `../../mobile/tests/README.md` (`flutter analyze && flutter test` or `npm test`).

## Escalation Rule

Any missing `@opalacorp/ametista` component/variant/token blocks DoD: stop sign-off, warn the user explicitly, and generate the request message from `docs/Writerside/topics/scrum/ametista-governance.md`.

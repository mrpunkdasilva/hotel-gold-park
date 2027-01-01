# Testing Strategy

Canonical testing pyramid for Opala Consultoria projects across `web/`, `api/`, and `mobile/`.

## 1. Testing Pyramid

| Layer | Location | Tool / Runner | Purpose |
| :--- | :--- | :--- | :--- |
| **Web Unit** | `web/tests/unit/*.test.ts` | Vitest (`jsdom`) | Hooks, utils, formatters, validators, pure helpers |
| **Web Component** | `web/tests/component/*.test.tsx` | Vitest + React Testing Library | Ametista-composed views & components (`loading`, `empty`, `error`, `success`) |
| **Web Integration** | `web/tests/integration/*.test.ts` | Vitest | Route Handlers & API client integration |
| **Web Accessibility** | `web/tests/a11y/*.test.tsx` | Vitest + `axe-core` | Zero serious/critical WCAG violations on views/pages |
| **Web E2E Smoke** | `web/e2e/smoke.spec.ts` | Playwright (Desktop Chrome + Pixel 5) | Primary conversion & user journeys without console errors |
| **Web E2E A11y & Perf** | `web/e2e/a11y-perf.spec.ts` | Playwright + `@axe-core/playwright` | Live-browser accessibility and load budget checks |
| **API Unit** | `api/tests/unit/*.test.ts` | Vitest (`node`) | Domain strategies, mappers, pure use-case services |
| **API Integration** | `api/tests/integration/*.test.ts` | Vitest (`node`) | Controllers, auth guards, DB queries, error envelopes |
| **API Contract** | `api/tests/contract/*.test.ts` | Vitest (`node`) | Explicit DTO allowlists matching `spec/architecture/api-contract.md` |
| **Mobile** | `mobile/test/` or `mobile/tests/` | Flutter Test or Jest + RNTL | Unit, widget/component, offline/permission states, integration |

## 2. Standard `package.json` Scripts

For `web/`:

```json
{
  "scripts": {
    "test": "vitest run",
    "test:unit": "vitest run tests/unit",
    "test:component": "vitest run tests/component",
    "test:integration": "vitest run tests/integration",
    "test:a11y": "vitest run tests/a11y",
    "test:e2e": "playwright test e2e/smoke.spec.ts",
    "test:perf": "playwright test e2e/a11y-perf.spec.ts"
  }
}
```

For separate `api/`:

```json
{
  "scripts": {
    "test": "vitest run",
    "test:unit": "vitest run tests/unit",
    "test:integration": "vitest run tests/integration",
    "test:contract": "vitest run tests/contract"
  }
}
```

## 3. Non-Negotiable Quality Rules

1. Every new `US-XX` adds at least one automated test at the lowest meaningful layer.
2. Serious or critical `axe-core` violations block **Definition of Done (DoD)**.
3. Every API endpoint has a contract test proving no raw DB rows, internal fields, or PII leak.
4. All `web/` component tests verify real `@opalacorp/ametista` composition (zero forbidden UI libs).
5. Never skip or silence a failing test (`|| true`, `.skip`) to make CI green.
6. Bug fixes (`BUG-XX`) must include a regression test covering the failure case when practical.

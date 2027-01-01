# Testing Strategy — <Project Name>

Modeled after `biotratos/web`'s proven testing pyramid and extended across `web/`, `api/`, and `mobile/`.

## 1. Testing Pyramid

| Layer | Location | Runner / Tool | Purpose |
| :--- | :--- | :--- | :--- |
| **Web Unit** | `web/tests/unit/*.test.ts` | Vitest (`jsdom`) | Hooks, utils, formatters, validators, pure helpers |
| **Web Component** | `web/tests/component/*.test.tsx` | Vitest + React Testing Library | Ametista-composed views & components (`loading`, `empty`, `error`, `success`) |
| **Web Integration** | `web/tests/integration/*.test.ts` | Vitest | Fullstack Route Handlers & API client integration |
| **Web Accessibility** | `web/tests/a11y/*.test.tsx` | Vitest + `axe-core` | Zero serious/critical WCAG violations on views/pages |
| **Web E2E Smoke** | `web/e2e/smoke.spec.ts` | Playwright (Desktop Chrome + Pixel 5) | Primary conversion & user journeys without console errors |
| **Web E2E A11y & Perf** | `web/e2e/a11y-perf.spec.ts` | Playwright + `@axe-core/playwright` | Live-browser accessibility + load budget checks |
| **API Unit** | `api/tests/unit/*.test.ts` | Vitest (`node`) | Domain strategies, mappers, pure use-case services |
| **API Integration** | `api/tests/integration/*.test.ts` | Vitest (`node`) | Controllers, auth guards, DB queries, error envelopes |
| **API Contract** | `api/tests/contract/*.test.ts` | Vitest (`node`) | Explicit DTO allowlists matching `spec/architecture/api-contract.md` |
| **Mobile** | `mobile/test/` or `mobile/tests/` | Flutter Test or Jest + RNTL | Unit, widget/component, offline/permission states, integration |

## 2. Recommended `web/package.json` Scripts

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

## 3. Recommended `api/package.json` Scripts (When Separate `api/` Exists)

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

## 4. Non-Negotiable Quality Rules

- Every new `US-XX` adds at least one automated test at the lowest meaningful layer.
- Serious or critical `axe-core` violations block Definition of Done (DoD).
- Every API endpoint must have a contract assertion proving no raw DB rows or PII leak.
- All `web/` component tests verify real `@opalacorp/ametista` composition (zero forbidden UI libs).

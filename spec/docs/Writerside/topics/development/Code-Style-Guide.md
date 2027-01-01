# Code Style Guide

Canonical coding rules across all Opala Consultoria projects (`web/`, `api/`, `mobile/`).

## 1. File & Directory Naming

- Use **`kebab-case`** for all directories and files.
- Use **explicit file names** — never create `index.tsx` for components, views, or hooks.
- Use **named exports** everywhere except where the framework requires a default export (e.g., Next.js `page.tsx`, `layout.tsx`, `loading.tsx`).
- Group Next.js routes with parentheses: `(public)/`, `(auth)/`, `(protected)/`.

| Artifact | Pattern | Example |
| :--- | :--- | :--- |
| Layout component | `components/layout/<name>/<name>.component.tsx` | `page-header/page-header.component.tsx` |
| Shared feature component | `components/features/<name>/<name>.component.tsx` | `booking-card/booking-card.component.tsx` |
| Route component | `<page>/components/<name>/<name>.component.tsx` | `profile-card/profile-card.component.tsx` |
| Page view (pure UI) | `<page>/views/<name>/<name>.view.tsx` | `profile-view/profile-view.view.tsx` |
| Hook / ViewModel | `hooks/use-<name>/use-<name>.hook.ts(x)` | `use-profile-page/use-profile-page.hook.tsx` |
| Static data / presets | `<page>/data/<name>/<name>.data.ts` | `banner-presets/banner-presets.data.ts` |
| Local utilities | `<page>/utils/<name>/<name>.utils.ts` | `color-utils/color-utils.utils.ts` |
| Feature types | `<page>/types/<page>.types.ts` | `profile.types.ts` |
| API DTO | `domain/dto/<resource>-{request,response}.dto.ts` | `user-request.dto.ts` |
| API validation strategy | `domain/strategies/<resource>.strategy.ts` | `update-profile.strategy.ts` |
| API controller | `application/controllers/<resource>.controller.ts` | `user.controller.ts` |
| API use-case service | `application/use-cases/<resource>.service.ts` | `user.service.ts` |
| API mapper | `infra/mappers/<resource>.mapper.ts` | `user.mapper.ts` |
| API repository | `infra/repositories/<resource>.repository.ts` | `user.repository.ts` |

## 2. Frontend Rules (`web/`) — MVVM + Ametista-Only

1. **Ametista-only UI**: import UI components, layout primitives, sections, themes, and providers exclusively from `@opalacorp/ametista` (and `@opalacorp/ametista/styles.css`). Do not install competing UI kits (MUI, Chakra, Ant, standalone Radix, copy-pasted shadcn).
2. **Zero raw `<div>`**: use Ametista semantic primitives (`Box`, `Stack`, `Inline`, `Grid`, `Container`, `Spacer`, `Main`, `Region`, `Article`, `Aside`, `Nav`, `LandmarkHeader`, `LandmarkFooter`, `Heading`, `Text`, `Span`, `List`, `VisuallyHidden`).
3. **Missing component protocol**: if `@opalacorp/ametista` lacks a required component, variant, or token, **STOP** implementing that UI piece, warn the project owner, and send the structured Ametista gap request. Never build a silent workaround.
4. **Thin controllers**: `page.tsx` only calls the orchestrator hook (`use<Page>Page()`) and switches on `result.view`.
5. **Pure views**: `*.view.tsx` renders UI only — zero `fetch` calls and zero complex business logic.
6. **Discriminated unions**: define `ViewKey` and exact props per view in `<page>.types.ts` for compile-time safety.

## 3. Backend Rules (`api/`) — Clean Architecture

Keep layer direction strict:

```text
route.ts -> controller.ts -> service.ts -> repository.ts -> DB Model
                |                 |
                v                 v
          strategies/         mapper.ts (explicit DTO allowlist)
```

- **Controllers** handle auth checks, strategy validation, and HTTP status mapping.
- **Services** contain pure business logic and never depend on HTTP request/response objects.
- **Mappers** project DB models into explicit DTO allowlists so internal IDs or PII never leak.
- **Repositories** contain persistence queries only.
- **Standard envelopes**:
  - Success: `{ "data": T }`
  - Error: `{ "error": { "code": "STRING", "message": "Human readable", "details": [] } }`

## 4. Accessibility & i18n

- Maintain proper landmark hierarchy (`LandmarkHeader`, `Main`, `Nav`, `LandmarkFooter`) and one `h1` per view.
- Provide accessible labels for every interactive control and icon-only button.
- Ensure keyboard navigation, visible focus states, and live-region announcements for async errors/status.
- Use one `camelCase` i18n namespace per feature and ICU plural syntax with `{param}` interpolation (never concatenate translated strings).

## 5. TypeScript & Code Quality

- Prefer explicit types on public boundaries (DTOs, props, hook return values).
- Avoid `any`; use `unknown` and narrow with type guards or validation strategies.
- Keep comments and docstrings in English, explaining *why* rather than restating *what*.
- Never leave `console.log`, commented-out code, or hardcoded secrets in committed files.

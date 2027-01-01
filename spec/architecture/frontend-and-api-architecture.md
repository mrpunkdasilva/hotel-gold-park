# Frontend (MVVM + Ametista) & API (Clean Architecture) Standard

Canonical code architecture for Opala Consultoria projects, inspired by `duo-app` and strictly powered by `@opalacorp/ametista` on `web/`.

## 1. Non-Negotiable Naming Rules

- **kebab-case** for all directories and files.
- **Explicit file names — NEVER use `index.tsx` for components, views, or hooks.**
- Route groups use parentheses on Next.js: `(auth)/`, `(protected)/`, `(public)/`.
- Named exports everywhere except framework-required default exports (e.g., Next.js `page.tsx`, `layout.tsx`, `loading.tsx`).

| Artifact | Directory & File Pattern | Example |
| :--- | :--- | :--- |
| Reusable layout component | `components/layout/<name>/<name>.component.tsx` | `page-header/page-header.component.tsx` |
| Shared feature component | `components/features/<name>/<name>.component.tsx` | `booking-card/booking-card.component.tsx` |
| Route-scoped component | `<page>/components/<name>/<name>.component.tsx` | `profile-card/profile-card.component.tsx` |
| Page view (pure UI) | `<page>/views/<name>/<name>.view.tsx` | `profile-view/profile-view.view.tsx` |
| Hook / ViewModel | `hooks/use-<name>/use-<name>.hook.ts(x)` | `use-profile-page/use-profile-page.hook.tsx` |
| Static data / presets | `<page>/data/<name>/<name>.data.ts` | `banner-presets/banner-presets.data.ts` |
| Local utils | `<page>/utils/<name>/<name>.utils.ts` | `color-utils/color-utils.utils.ts` |
| Feature types | `<page>/types/<page>.types.ts` | `profile.types.ts` |
| API DTOs | `domain/dto/<resource>-{request,response}.dto.ts` | `user-request.dto.ts` |
| API validation strategies | `domain/strategies/<resource>.strategy.ts` | `update-profile.strategy.ts` |
| API controller | `application/controllers/<resource>.controller.ts` | `user.controller.ts` |
| API service / use-case | `application/use-cases/<resource>.service.ts` | `user.service.ts` |
| API mapper | `infra/mappers/<resource>.mapper.ts` | `user.mapper.ts` |
| API repository | `infra/repositories/<resource>.repository.ts` | `user.repository.ts` |

## 2. Frontend Architecture (`web/`) — MVVM + Discriminated Union

```text
src/
├── app/
│   ├── (public)/ or (auth)/
│   ├── (protected)/
│   │   └── <page>/
│   │       ├── page.tsx                              # Thin Controller (switch on result.view)
│   │       ├── loading.tsx                           # Renders matching loading view
│   │       ├── types/<page>.types.ts                 # ViewKey + discriminated union props
│   │       ├── hooks/
│   │       │   ├── use-<page>-page/use-<page>-page.hook.tsx   # Orchestrator ({ view, props })
│   │       │   ├── use-<page>/use-<page>.hook.ts              # ViewModel (state + actions)
│   │       │   └── use-<page>-form/use-<page>-form.hook.ts    # Form ViewModel (if needed)
│   │       ├── views/<view-name>/<view-name>.view.tsx         # Pure UI, zero fetch/business logic
│   │       ├── components/<comp>/<comp>.component.tsx         # Route-scoped components
│   │       ├── data/<data-name>/<data-name>.data.ts
│   │       └── utils/<util-name>/<util-name>.utils.ts
│   ├── layout.tsx
│   ├── providers.tsx                                 # AmetistaProvider / ThemeProvider / ToastProvider
│   └── globals.css
├── components/
│   ├── layout/<name>/<name>.component.tsx            # Shared layout wrappers (using Ametista)
│   └── features/<name>/<name>.component.tsx          # Cross-page domain components (using Ametista)
├── hooks/                                            # Shared global hooks
├── i18n/                                             # camelCase namespaces + ICU plurals
├── lib/                                              # Shared utilities (auth, logger, env, fetcher)
├── types/                                            # Global types
└── tests/                                            # Tests mirroring src/ (unit, integration, a11y)
```

> **CRITICAL DIFFERENCE FROM `duo-app`**: Do **NOT** create `src/components/ui/` locally. Every UI primitive, layout wrapper, component, domain block, and section MUST come exclusively from `@opalacorp/ametista` (`docs/Writerside/topics/scrum/ametista-governance.md`).

### MVVM Rules

1. **Controller (`page.tsx`)**: zero business logic; calls `use<Page>Page()` and switches cleanly on `result.view`.
2. **Discriminated union (`<page>.types.ts`)**: binds each `ViewKey` to its exact props interface for compile-time safety.
3. **Orchestrator hook (`use-<page>-page.hook.tsx`)**: composes session, i18n, and ViewModel hooks; returns `{ view, props }`.
4. **ViewModel (`use-<page>.hook.ts`)**: manages state, async fetching, error handling, and actions.
5. **View (`*.view.tsx`)**: pure presentation using `@opalacorp/ametista` components and semantic primitives—zero `fetch` calls or complex state.
6. **Loading (`loading.tsx`)**: renders the feature's matching loading view/skeleton from Ametista.

### ZERO Raw `<div>` Rule (Use `@opalacorp/ametista` Semantic Primitives)

Raw `<div>` elements are **forbidden** in `page.tsx`, `views/*.view.tsx`, and `components/**/*.component.tsx`.

Use verified primitives exported by `projects/ametista/src/primitives/index.ts`:
- **Layout**: `Box`, `Stack`, `Inline`, `Grid`, `Container`, `Spacer`, `ResponsiveLayout`
- **Landmarks**: `Main`, `Region`, `Article`, `Aside`, `Nav`, `LandmarkHeader`, `LandmarkFooter`
- **Typography & Lists**: `Heading`, `Text`, `Span`, `List`, `OrderedList`, `ListItem`, `DescriptionList`, `DescriptionTerm`, `DescriptionDetails`, `Time`
- **Accessibility**: `VisuallyHidden`

If a layout primitive or component you need is missing in `@opalacorp/ametista`, **STOP**, warn the user, and send the Ametista team request message (`docs/Writerside/topics/scrum/ametista-governance.md`).

## 3. Accessibility & i18n Standards

- **Accessibility (mandatory on every component/view)**:
  - Proper landmark hierarchy (`LandmarkHeader`, `Main`, `Nav`, `LandmarkFooter`).
  - Logical heading order (one `h1` per view, no skipped levels).
  - Accessible names/labels for every interactive element and icon-only control.
  - `VisuallyHidden` text for screen-reader context where visual cues aren't enough.
  - Keyboard navigation and visible focus rings; live region announcements for async status/errors.
  - Include accessibility assertions (e.g., `axe` / role-based RTL queries) in component/view tests.
- **i18n**:
  - One camelCase namespace per feature (`profile`, `placeForm`, `auth.login`, `common`, `nav`).
  - Use ICU plural syntax for counts and `{param}` interpolation—never concatenate translated strings.

## 4. API Architecture (`api/` or `src/app/api/`) — Clean Architecture

```text
api/<resource>/
├── route.ts                                          # HTTP entry point (Next.js) or module entry (NestJS)
├── application/
│   ├── controllers/<resource>.controller.ts          # Auth check, Strategy validation, HTTP mapping
│   └── use-cases/<resource>.service.ts               # Pure business logic
├── domain/
│   ├── dto/<resource>-request.dto.ts
│   ├── dto/<resource>-response.dto.ts
│   ├── types/<resource>.types.ts
│   └── strategies/
│       ├── validation.strategy.ts                    # ValidationStrategy<T> contract
│       └── <resource>.strategy.ts                    # Endpoint-specific validators
└── infra/
    ├── mappers/<resource>.mapper.ts                  # DB Model -> Domain DTO (explicit allowlist)
    └── repositories/<resource>.repository.ts         # Persistence queries only
```

### Flow

```text
route.ts -> controller.ts -> service.ts -> repository.ts -> DB Model
                |                 |
                v                 v
          strategies/         mapper.ts (explicit DTO projection for LGPD)
```

### Standard Response Shape

Align every endpoint with `spec/architecture/api-contract.md`:
- Success: `{ data: T }`
- Error: `{ error: { code: string, message: string, details?: unknown[] } }`

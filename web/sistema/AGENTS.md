# Web / Frontend — Local Rules (MVVM + Explicit Naming + STRICT AMETISTA-ONLY)

- **Framework**: [e.g., Next.js / React + Vite / Astro — to confirm]
- **UI Library (MANDATORY)**: `@opalacorp/ametista` (`projects/ametista`, v0.1.1+ — React 19 + Tailwind CSS v4)
- **Architecture Blueprint**: `../spec/architecture/frontend-and-api-architecture.md`
- **Commands**: `[dev / build / typecheck / lint / test — to confirm]`

## HARD RULE 1: Use ONLY `@opalacorp/ametista`

Read `../../docs/Writerside/topics/scrum/ametista-governance.md` (relative to `projects/<client-slug>/`).

1. **EVERY UI component, layout/semantic primitive, section, domain block, provider, hook, and design token in `web/` MUST come exclusively from `@opalacorp/ametista`** (and `@opalacorp/ametista/styles.css`).
2. **Do NOT create a local `src/components/ui/` directory**, install competing UI libraries (standalone shadcn copy-pastes, MUI, Chakra, Ant Design, standalone Radix/Headless wrappers, etc.), or add off-token CSS hacks.
3. **When something does NOT exist in Ametista**:
   - **STOP** implementing that UI piece immediately.
   - **Verify** `/home/mrpunkdasilva/opalacorp/opala-consultoria/projects/ametista/src/` (`index.ts`, `primitives/`, `components/`, `domains/`, `sections/`, `providers/`, `theme/`).
   - **Warn the user explicitly** about the exact gap, affected story (`US-XX`), and closest checked export.
   - **Draft a ready-to-send message for the Ametista team** using `docs/Writerside/topics/scrum/ametista-governance.md`.
   - **Mark the task `BLOCKED: Ametista gap`** in `spec/scrum/sprints/sprint-XX.md`.

## HARD RULE 2: Duo-Style Architecture (MVVM + Explicit Files + Zero Raw `<div>`)

- **kebab-case** everywhere; **NEVER use `index.tsx`** for components, views, or hooks:
  - `<component-name>/<component-name>.component.tsx`
  - `<view-name>/<view-name>.view.tsx`
  - `use-<name>/use-<name>.hook.ts(x)`
  - `<data-name>/<data-name>.data.ts`
  - `<util-name>/<util-name>.utils.ts`
  - `<page>.types.ts` (discriminated union `{ view, props }`)
- **MVVM pages**: thin `page.tsx` controller -> `use-<page>-page.hook.tsx` orchestrator -> `use-<page>.hook.ts` ViewModel -> pure `*.view.tsx` + `loading.tsx`.
- **ZERO raw `<div>`** in `page.tsx`, `views/*.view.tsx`, and `components/**/*.component.tsx`. Use verified Ametista primitives (`Box`, `Stack`, `Inline`, `Grid`, `Container`, `Spacer`, `Main`, `Region`, `Article`, `Aside`, `Nav`, `LandmarkHeader`, `LandmarkFooter`, `Heading`, `Text`, `Span`, `VisuallyHidden`, etc.).

## Accessibility, i18n & Quality

- Enforce landmark hierarchy, single `h1` per view, labels, keyboard focus rings, live announcements, and `VisuallyHidden` helpers. Include a11y checks in tests.
- Organize i18n with camelCase feature namespaces and ICU plurals (`common`, `nav`, `<feature>`, `auth.login`).
- Cover `loading`, `empty`, `error`, `success`, and `disabled` states on every async view.
- Integrate APIs strictly per `../spec/architecture/api-contract.md`.
- Run `fulgur check ametista web` (or `make check-ametista`) before every PR/release.

# Wireframes, Screen States & Ametista Map — Template

> **How to use**: Fill this page during Product Design before Development starts (required by DoR). For `web/`, map 100% of UI pieces exclusively to `@opalacorp/ametista`.

## 1. Prototype & Design References

- **Figma / Prototype link**: `[to confirm]`
- **Primary user flows**: `[to confirm — e.g., Discovery -> Booking -> WhatsApp confirmation]`

## 2. Screen State Matrix

Document every required async and edge state for each key screen:

| Screen / View | `default` | `loading` | `empty` | `error` | `success` | `disabled` / `offline` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `[Screen Name]` | `[to confirm]` | Ametista skeleton | Empty state + CTA | Safe inline error + retry | Confirmation feedback | `[to confirm]` |

## 3. `@opalacorp/ametista` Component Map (`web/`)

Verify every import against `projects/ametista/src/index.ts`:

| UI Piece | Exact `@opalacorp/ametista` Export | Verified? | Notes / Gap |
| :--- | :--- | :---: | :--- |
| Page layout | `LandmarkHeader`, `Main`, `Container`, `Stack` | `[to confirm]` | Zero raw `<div>` |
| Primary CTA | `Button` | `[to confirm]` | — |
| `[Add piece]` | `[ExportName]` | `[to confirm]` | If missing, trigger Ametista Gap Escalation |

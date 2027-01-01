# Software Requirements — Template

> **How to use**: Summarize the agreed MVP requirements for **<Project Name>** (`<client-slug>`). Keep the living Sprint backlog in `spec/scrum/backlog.md` and mirror approved baseline stories and non-functional requirements here.

## 1. Functional Requirements (User Stories — `US-XX`)

Every story must tie to a measurable business goal and use testable **`Given / When / Then`** acceptance criteria:

| ID | Story Title | Priority | Revenue Tier | Acceptance Criteria Summary |
| :--- | :--- | :---: | :---: | :--- |
| `US-01` | `[to confirm]` | `P1` | `MVP-Cash` | Given `[context]`, when `[action]`, then `[expected outcome]`. |
| `US-02` | `[to confirm]` | `P1` | `MVP-Cash` | Given `[context]`, when `[action]`, then `[expected outcome]`. |

## 2. Non-Functional Requirements (`NF-XX`)

Mandatory baseline categories for every Opala Consultoria project:

| ID | Category | Requirement | Verification Method |
| :--- | :--- | :--- | :--- |
| `NF-01` | **LGPD & Privacy** | Minimal data collection, explicit DTO allowlists, privacy notice/opt-out | API contract test + security checklist |
| `NF-02` | **Accessibility (WCAG)** | Zero serious/critical `axe-core` violations, keyboard nav, proper landmarks & labels | `make test-a11y` + Playwright a11y |
| `NF-03` | **Security** | Server-side auth (`401`/`403`), input validation, zero leaked secrets | `make check-secrets` + integration tests |
| `NF-04` | **Performance** | `[to confirm — e.g., mobile LCP < 2.5s on primary landing/flow]` | Playwright perf + Lighthouse |
| `NF-05` | **Ametista-Only UI (`web/`)** | 100% `@opalacorp/ametista`, zero raw `<div>`, zero `index.tsx` | `make check-ametista` |

## 3. Out of Scope (Parked for Phase 2)

List explicitly deferred items here and track them as `UP-XX` in `spec/business/revenue-and-offers.md`:
- `[to confirm]`

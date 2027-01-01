# Development Process (DoR, DoD & Delivery Flow)

Opala Consultoria runs a lean Scrum + solo-founder leverage model designed to ship high-quality MVPs quickly inside the standard ticket band (`R$ 500–6,000`).

## 1. End-to-End Delivery Flow

```text
[Backlog] -> [Refinement (DoR)] -> [Ready] -> [In Progress]
    -> [In Review — Architect] -> [QA Validation] -> [PO Acceptance (DoD)] -> [Done]
```

Side lane: **`[Blocked / Ametista Gap]`** for any item waiting on `@opalacorp/ametista` or `[to confirm]` client input.

## 2. Definition of Ready (DoR)

A user story (`US-XX`) may enter a Sprint only when:

- [ ] **Outcome-linked**: clear business goal tied to a measurable indicator.
- [ ] **MVP-scoped**: fits the agreed MVP phase; extras are parked as Phase 2 upsells (`UP-XX`).
- [ ] **Testable acceptance criteria**: written in `Given / When / Then` (happy path + key failures).
- [ ] **Architecture ready**: API contracts, auth model, and schema changes documented in `spec/architecture/` (or marked N/A).
- [ ] **Design & Ametista audit ready (`web/`)**: all UI pieces mapped to `@opalacorp/ametista`; gaps escalated early.
- [ ] **Copy ready**: key labels, CTAs, empty states, and errors drafted in `spec/marketing/` (or marked N/A).
- [ ] **Non-functional requirements (`NF-XX`) attached**: LGPD, accessibility, security, and performance explicit.
- [ ] **Right-sized**: fits comfortably inside one Sprint.
- [ ] **Evidence check**: zero unresolved `[to confirm]` blockers hidden inside scope.

## 3. Definition of Done (DoD)

A user story (`US-XX`) is **Done** only when:

- [ ] **Code & standards**: follows root, project, and front `AGENTS.md` rules.
- [ ] **Ametista compliance (`web/`)**: exclusively `@opalacorp/ametista`, zero raw `<div>`, zero duplicate UI primitives.
- [ ] **Static checks clean**: build, typecheck, and lint pass with zero new errors.
- [ ] **Automated tests passing**: unit, component, integration, contract, a11y, or E2E tests added/updated and green.
- [ ] **QA sign-off**: every `Given / When / Then` criterion verified; zero open `blocker` or `high` bugs.
- [ ] **Copy & localization**: accurate, concise, grammatically correct, no unverified claims.
- [ ] **Accessibility & LGPD**: keyboard nav, labels, focus states, contrast, minimal data collection verified.
- [ ] **Documentation synced**: API contracts, ADRs, `.env.example`, and `spec/` docs updated in the same PR.
- [ ] **Secrets hygiene**: zero `.env`, API keys, tokens, or credentials committed.
- [ ] **Demo-ready**: ready for acceptance during Sprint Review.

## 4. Ametista Gap Escalation Protocol

When a required UI component, variant, prop, domain block, or token is missing in `@opalacorp/ametista`:

1. **STOP** implementing that UI piece — do not create a custom clone or competing library import.
2. Double-check `projects/ametista/src/index.ts`, `src/components/`, `src/domains/`, `src/sections/`, and `src/theme/`.
3. Warn the user explicitly naming the project, story (`US-XX`), missing item, and closest existing component checked.
4. Draft a ready-to-send request for the Ametista team.
5. Mark the card as `BLOCKED: Ametista gap` in the current Sprint file or backlog.

Temporary exceptions require explicit written authorization and an ADR with a clear removal condition.

## 5. Automation CLI & MCP (`fulgur`)

Preferred tooling is the **Fulgur** Go CLI (`projects/fulgur/`, installed via `go install .`) and its built-in stdio MCP server (`fulgur mcp`, configured in `opencode.json`).

| Goal | `fulgur` CLI | MCP Tool |
| :--- | :--- | :--- |
| Interactive 5-tab TUI | `fulgur` or `fulgur tui` | *(interactive TUI)* |
| Deep project stack & Git dossier | `fulgur inspect <slug>` | `opala_inspect_project` |
| New project from template | `fulgur new project --slug <slug> --name "<Name>"` | `opala_new_project` |
| MVVM feature scaffold | `fulgur new feature --target "projects/<slug>/web/src/app/(protected)" --name <name>` | `opala_new_feature` |
| Clean Architecture API module | `fulgur new api --target projects/<slug>/web/src/app/api --name <resource>` | `opala_new_api_module` |
| Next Sprint + Retro | `fulgur new sprint --project projects/<slug> --goal "<goal>" --days 7` | `opala_new_sprint` |
| Next numbered ADR | `fulgur new adr --project projects/<slug> --title "<Title>" --story US-01` | `opala_new_adr` |
| LGPD-gated case study | `fulgur new case-study --project projects/<slug>` | `opala_new_case_study` |
| Backfill missing specs | `fulgur new specs --project <slug>` | `opala_bootstrap_specs` |
| Ametista & naming audit | `fulgur check ametista <slug>` | `opala_check_ametista` |
| Secrets scan | `fulgur check secrets <slug>` | `opala_check_secrets` |
| Spec, Writerside XML & Git doctor | `fulgur check doctor <slug>` | `opala_check_doctor` |
| Fleet-wide multi-gate matrix | `fulgur check fleet` | `opala_fleet_audit` |
| GitHub labels bootstrap | `fulgur github labels --repo <owner>/<repo>` | `opala_setup_github_labels` |
| Sprint status dashboard | `fulgur status` | `opala_sprint_status` |

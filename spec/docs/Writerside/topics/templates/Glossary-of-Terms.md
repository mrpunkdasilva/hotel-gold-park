# Glossary of Terms

Official terminology shared across Opala Consultoria business, product, and engineering documentation.

| Term | Definition |
| :--- | :--- |
| **Ametista (`@opalacorp/ametista`)** | Official UI design system, primitive set, sections, and theme package mandatory for all Opala `web/` projects. |
| **Ametista Gap Escalation** | Mandatory stop-and-escalate protocol triggered whenever a required UI component, variant, or token does not exist in `@opalacorp/ametista`. |
| **Clean Architecture** | Standard backend folder separation (`route -> controller -> service -> repository` + `strategies` + `mapper`). |
| **DoD (Definition of Done)** | Mandatory quality, test, accessibility, LGPD, and documentation checklist required before closing a story. |
| **DoR (Definition of Ready)** | Mandatory readiness gate before a `US-XX` can enter a Sprint. |
| **ICP** | Ideal Customer Profile — local business profile that Opala Consultoria serves best. |
| **LGPD** | Lei Geral de Proteção de Dados — Brazilian data privacy law enforced via data minimization, explicit DTO allowlists, and opt-out rules. |
| **Matriz 0–6** | Commercial prioritization matrix (`5–6 = P1`, `3–4 = P2`, `0–2 = P3`) that defines queue order (`GO` / `NURTURE` / `NO-GO`). |
| **MVVM** | Frontend pattern used in `web/`: thin controller (`page.tsx`), orchestrator/ViewModel hooks (`use-*.hook.ts`), discriminated union types, and pure UI views (`*.view.tsx`). |
| **`NF-XX`** | Non-functional requirement ID (accessibility, LGPD, performance, security). |
| **`US-XX`** | User Story ID prioritized in `spec/scrum/backlog.md`. |
| **`UP-XX`** | Phase 2 upsell opportunity parked in `spec/business/revenue-and-offers.md` to avoid MVP scope creep. |
| **`BUG-XX`** | Reproducible defect report tracked in `spec/qa/` and GitHub Issues. |
| **Ticket** | Agreed project value in BRL inside the standard band (`R$ 500–6,000`), stored as a raw number in data contracts. |
| **`[to confirm]`** | Explicit evidence marker for any unverified claim, missing client input, or pending technical choice. |

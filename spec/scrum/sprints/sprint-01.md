# Sprint 01 — Hotel Gold Park (`hotel-gold-park`)

- **Dates**: 2027-01-01 to 2027-01-14 (2-week MVP Sprint)
- **Sprint Goal**: Ship Product 1 (Link-in-Bio `/bio`) and Product 2 (Direct Booking Landing Page `/`, `/corporativo`, `/avaliar`, `/privacidade`) strictly using `@opalacorp/ametista`, passing all QA, a11y, LGPD, and CI gates, while preparing the Product 3 (`api/` + `/admin`) contract.
- **Revenue Target**: Deliver MVP-Cash increment for client validation and milestone acceptance.
- **Carryover Retro Actions**: None (Sprint 01).

---

## Committed Stories (DoR Verified)

| ID | Story | Product | Squad | Tier | Status | Ametista Audit (`web/`) | Owner |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `US-01` | Link-in-Bio (`/bio`) | Product 1 | Squad 2 | `MVP-Cash` | To Do | Verified (composable) | `frontend-dev` |
| `US-02` | Direct Booking Landing Page (`/`) | Product 2 | Squad 2 | `MVP-Cash` | To Do | Verified (`MapEmbed` gap noted) | `frontend-dev`, `seo-analytics` |
| `US-03` | Direct Pre-Reservation Simulator (`/`) | Product 2 | Squad 2 | `MVP-Cash` | To Do | Verified (composable) | `frontend-dev` |
| `US-04` | Corporate & Group Quote (`/corporativo`) | Product 2 | Squad 2 | `MVP-Cash` | To Do | Verified (composable) | `frontend-dev` |
| `US-05` | Post-Check-Out Review Triage (`/avaliar`) | Product 2 | Squad 2 + 3 | `MVP-Cash` | To Do | Verified (composable) | `frontend-dev`, `backend-dev` |
| `US-08` | QA, LGPD, A11y, E2E & CI/CD Release Gate | All | Squad 4 | `MVP-Cash` | To Do | Verified (`make pr-check`) | `qa-engineer`, `cybersec-engineer`, `devops-sre` |

> **Note on Product 3 (`US-06`, `US-07`):** Squad 3 prepares `spec/architecture/api-contract.md` and database schema design in Sprint 01 as foundational alignment; full `api/` + `/admin` implementation is scheduled for Sprint 02 (`Upsell-P2`) once MVP-Cash is shipped.

---

## Task Breakdown by Squad

### Squad 1 — Produto, Arquitetura, Design & Copy (`squad:1-produto-arq`)
- [x] `product-owner` / `scrum-master`: Populate `spec/scrum/backlog.md` and `spec/scrum/sprints/sprint-01.md` across all 4 squads (`US-01`..`US-08`).
- [x] `architect`: Author `spec/architecture/001-product-trilogy-and-stack.md` (ADR-001).
- [x] `product-design`: Complete `spec/design/ametista-hospitality-audit.md` mapping `@opalacorp/ametista` exports and documenting gaps.
- [x] `marketing-copy`: Deliver `spec/copy/hotel-gold-park-copy.md` in Brazilian Portuguese (`/bio`, `/`, `/corporativo`, `/avaliar`).

### Squad 2 — Link-in-Bio & Landing Page (`squad:2-linkbio-landing`)
- [ ] `frontend-dev`: Scaffold `web/` Next.js App Router with `@opalacorp/ametista` provider and theme tokens.
- [ ] `frontend-dev`: Build `/bio` (`US-01`) with `ProfileCard`/`Card`, `Button`, `Badge`, `Divider`, `QrDisplay`, and WhatsApp CTA (`+55 11 98147-3600`).
- [ ] `frontend-dev`: Build `/` (`US-02`, `US-03`) with `Hero`, `FeatureGrid`, `AccommodationCard` (Duplo & Triplo), Pre-Reservation Simulator (`DateRangePicker`, `StepperInput`, `PhoneInput`, `CopyButton`), Location card (`Av. Itararé, 26`), `FAQSection`, and `Footer`.
- [ ] `frontend-dev`: Build `/corporativo` (`US-04`) and `/avaliar` (`US-05`) + `/privacidade` (`NF-01`).
- [ ] `seo-analytics`: Configure `Hotel` / `LocalBusiness` JSON-LD, Open Graph metadata, `sitemap.xml`, `robots.txt`, and Vercel Analytics events.

### Squad 3 — Sistema Completo (`squad:3-sistema-completo`)
- [ ] `backend-dev`: Implement lightweight Route Handler `POST /api/reviews/private` in `web/` (or `api/` bridge) with Zod validation for `US-05` (`<= 3` stars private feedback).
- [ ] `data-dba` / `backend-dev`: Finalize `spec/architecture/api-contract.md` and PostgreSQL schema draft for Product 3 (`US-06`, `US-07` — rooms, reservations, corporate quotes, reviews).

### Squad 4 — Qualidade, Segurança & Infra (`squad:4-qa-sec-infra`)
- [ ] `qa-engineer`: Write Vitest unit tests (date validation, nights calculation, WhatsApp message formatter), component tests, `axe-core` a11y tests, and Playwright `360px` smoke E2E tests (`US-08`).
- [ ] `cybersec-engineer`: Audit LGPD compliance (`/privacidade`, zero sensitive PII storage in MVP), input sanitization, and run `make check-secrets`.
- [ ] `devops-sre`: Configure GitHub Actions CI (`make pr-check`, lint, typecheck, tests) and Vercel preview/production deployment pipeline.

---

## Ship-to-Cash Gate

- [ ] `make pr-check` (`check-ametista.sh` + `check-secrets`) passes with zero violations.
- [ ] `make test-web` and `make test-a11y` pass with zero `axe-core` critical/serious issues.
- [ ] `make test-e2e` passes on Desktop Chrome and Pixel 5 (`360px` mobile viewport).
- [ ] `spec/qa/release-checklist.md` completed for Product 1 (`/bio`) and Product 2 (`/`).
- [ ] Client demo presented via WhatsApp/call and milestone status updated in `spec/business/revenue-and-offers.md`.

## Publish-to-Influence Gate

- [ ] One reusable asset, ADR insight, or before/after screenshot noted in `spec/growth/authority-and-case-study.md`.
- [ ] Client publication clearance / anonymization confirmed before posting.

---

## Blockers, Ametista Gaps & `[to confirm]` Items

| ID | Type | Description | Escalated To / Action | Status |
| :--- | :--- | :--- | :--- | :--- |
| `G-01` | Ametista Gap | No dedicated `MapEmbed` component in `@opalacorp/ametista` for single-location Google Maps embed (`MapListingView` uses coordinate pins). | Use `Card` + Google Maps `Button`/`Link` in MVP; log enhancement request for Ametista team. | Open |
| `G-02` | Ametista Gap | `BookingCalculatorCard` / `BookingCheckoutFlow` assume online Pix/card checkout rather than WhatsApp pre-reservation handoff. | Compose simulator using Ametista form/date/copy primitives (`DateRangePicker`, `StepperInput`, `CopyButton`); log WhatsApp-handoff mode for Ametista. | Open |
| `C-01` | `[to confirm]` | Confirm operational decision-maker on WhatsApp `(11) 98147-3600` (Josiel vs. 24h front desk). | Validate on discovery call. | Open |
| `C-02` | `[to confirm]` | Confirm official room photos, base nightly rates (if to be displayed), and DNS registrar access for `hotelgoldpark.com.br`. | Validate on discovery call; keep copy price-agnostic until confirmed. | Open |
| `C-03` | `[to confirm]` | Confirm whether hotel currently uses a PMS (e.g., Hospedin/Cloudbeds) and B2B NF-e/boleto policy. | Validate on discovery call before Product 3 (`US-06`/`US-07`). | Open |

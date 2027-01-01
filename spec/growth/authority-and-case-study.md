# Authority & Case Study Engine — Hotel Gold Park

> Purpose: turn every shipped project into compounding reputation, inbound leads, and technical influence—without leaking client secrets or fabricating metrics.

## 1. Publication & LGPD Clearance Gate

Do **NOT** publish names, screenshots, URLs, or metrics until one box is checked:

- [ ] **Named case study approved** by client in writing (`[to confirm]`).
- [x] **Anonymized case study** (sector + region type only; zero client brand, PII, or private URLs until client sign-off).
- [ ] **Internal-only** (do not publish externally).

## 2. Case Study Draft (Fill Immediately After Launch)

- **Headline (Outcome + Context)**: How a regional commercial hotel can replace OTA commission dependence with a 3-tier digital product trilogy (Link-in-Bio, Direct Booking Landing Page + B2B Quotes, and Front Desk Operations Panel) built strictly on `@opalacorp/ametista`.
- **Before (Pain)**: `[fact]` Reliance on Booking/OTAs (commission per night), manual telephone quotes for corporate teams with vans, and Google rating ~3.9 without post-checkout review triage.
- **Constraints**: R$ 1,500–3,500 MVP ticket band, strict LGPD data minimization (no CPF/card storage in MVP), mobile-first `360px` layout, zero custom UI components outside `@opalacorp/ametista`.
- **Solution & Stack**:
  - Web: Next.js 15 App Router + TypeScript + `@opalacorp/ametista` (`ProfileCard`, `QuickActions`, `Hero`, `AccommodationCard`, `BookingCalculatorCard`, `HotelFrontDeskPanel`, `HousekeepingBoard`, `GuestFolioCard`)
  - API: Clean Architecture TypeScript + Zod + Vitest (`rooms`, `reservations`, `corporate-quotes`, `reviews`) + PostgreSQL Phase 2 schema (`api/src/shared/infra/db/schema.sql`)
  - Why `@opalacorp/ametista` accelerated delivery: Hospitality domain sections (`HotelFrontDeskPanel`, `HousekeepingBoard`, `GuestFolioCard`, `AccommodationCard`) eliminated custom table/card boilerplate.
- **Measured Results (After Launch)**:
  - Primary KPI (Direct WhatsApp reservations vs. OTA): `[to confirm after go-live]`
  - Automated quality gates: `make pr-check` (0 failures), `api` 28/28 tests, `web` 14/14 unit/component/integration/a11y tests.
- **Key Technical Trade-off / Lesson**: Pairing a zero-friction WhatsApp handoff with an API-backed `/admin` portal lets a small hotel capture leads immediately on Day 1 while keeping the path open to full PMS/PostgreSQL operation in Phase 2.

## 3. Content Repurposing Queue (1 Ship -> 4 Assets)

| Asset | Channel | Angle / Hook | Draft Status | Target Date |
| :--- | :--- | :--- | :--- | :--- |
| Post 01 | LinkedIn | Why local hotels lose 15–20% margin to OTAs and how a WhatsApp direct simulator fixes it | Draft ready | 2027-01-05 |
| Thread 01 | X / Threads | Building 3 hospitality products in 1 workspace with `@opalacorp/ametista` Hospitality domain | Backlog | 2027-01-07 |
| Article 01 | Dev.to / Blog | Clean Architecture + Ametista-only MVVM for multi-product local SaaS | Backlog | 2027-01-10 |
| Short 01 | Reels / Shorts / Demo | 45s mobile walkthrough: Link-in-Bio -> Direct Simulator -> Admin Front Desk | Backlog | 2027-01-12 |

## 4. Reusable Asset Check (Compound Leverage)

What did we build here that makes the **next** Opala project faster or more profitable?

- [x] Component/section gaps escalated to `@opalacorp/ametista` (`spec/design/ametista-hospitality-audit.md`: `MapEmbed`, `BookingCalculatorCard` WhatsApp-handoff mode).
- [x] Reusable `dispatchApiRequest` pure router + Next.js `[...segments]` Route Handler bridge.
- [x] Reusable Vitest `force-single-react` plugin configuration for monorepo `file:` Ametista links.

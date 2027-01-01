# Product Backlog — Hotel Gold Park (`hotel-gold-park`)

> **Client:** Gold Park Hotel Ltda. - ME (CNPJ `42.896.201/0001-69`) — Av. Itararé, 26, Parque Paulista / Vila Bela, Franco da Rocha - SP
> **Product Trilogy:** (1) Link-in-Bio (`/bio`), (2) Direct Booking Landing Page (`/` + `/corporativo` + `/avaliar` + `/privacidade`), (3) Complete Hotel Management System (`api/` + `/admin`)
> **Prioritization Rule:** Strictly by **Time-to-Cash & Margin** (`MVP-Cash` first), then **Expansion / Systemization** (`Upsell-P2`, `Retainer`).
> **DoR/DoD Reference:** `../../docs/Writerside/topics/scrum/dor-dod.md`

---

## Priority Matrix

| ID | Story | Product | Squad | Tier | Priority | Value (1–5) | Effort (1–5) | Ametista (`web/`) | Content Hook | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `US-01` | Link-in-Bio (`/bio`) for Instagram & WhatsApp traffic | Product 1 (Link-in-Bio) | Squad 2 | `MVP-Cash` | P1 | 5 | 1 | Verified (composable) | Yes | Done |
| `US-02` | Direct Booking Landing Page (`/`) with rooms, amenities & local SEO | Product 2 (Landing Page) | Squad 2 | `MVP-Cash` | P1 | 5 | 3 | Verified (with `MapEmbed` gap) | Yes | Done |
| `US-03` | Direct Pre-Reservation Simulator (`/`) with WhatsApp handoff (`+55 11 98147-3600`) | Product 2 (Landing Page) | Squad 2 | `MVP-Cash` | P1 | 5 | 2 | Verified (composable) | Yes | Done |
| `US-04` | Corporate & Group Quote Module (`/corporativo`) for teams, vans & NF-e | Product 2 (Landing Page) | Squad 2 | `MVP-Cash` | P1 | 5 | 2 | Verified (composable) | Yes | Done |
| `US-05` | Post-Check-Out Review Triage (`/avaliar`) separating Google 4–5★ vs. private feedback | Product 2 (Landing Page) | Squad 2 + 3 | `MVP-Cash` | P1 | 4 | 2 | Verified (composable) | Yes | Done |
| `US-06` | Backend REST API (`api/`) & Database Schema for leads, quotes, reviews & rooms | Product 3 (Sistema Completo) | Squad 3 | `Upsell-P2` | P2 | 4 | 4 | N/A | No | Done (MVP + Schema) |
| `US-07` | Hotel Admin & Front Desk Panel (`/admin`) using Ametista Hospitality domain | Product 3 (Sistema Completo) | Squad 3 | `Upsell-P2` | P2 | 4 | 4 | Verified (`hospitality` sections) | No | Done |
| `US-08` | Quality, LGPD Compliance, A11y, E2E & Vercel CI/CD Release Gate | All Products | Squad 4 | `MVP-Cash` | P1 | 5 | 2 | Verified (`make pr-check`) | No | Done |

---

## Non-Functional Requirements (`NF-XX`)

- **`NF-01` (LGPD & Data Minimization):** HTTPS mandatory; no CPF or credit card stored in MVP (`Product 1 & 2`); explicit privacy notice on `/privacidade` and consent microcopy on forms; private feedback in `/avaliar` stored securely without exposing guest PII publicly.
- **`NF-02` (Accessibility — WCAG AA):** Contrast ratio >= 4.5:1, semantic landmarks, keyboard navigation, visible focus states, explicit `<label>` on all inputs, `alt` attributes on all room/hotel images, validated via `axe-core` (`make test-a11y`).
- **`NF-03` (Performance & Local SEO):** Mobile-first layout tested at `360px` viewport; LCP < 2.5s on 4G; WebP images; Schema.org `Hotel` / `LocalBusiness` JSON-LD with verified NAP (`Hotel Gold Park`, `Av. Itararé, 26 - Franco da Rocha/SP`, `+55 11 98147-3600`), `sitemap.xml`, and `robots.txt`.
- **`NF-04` (Ametista-Only Web UI):** `web/` must exclusively use `@opalacorp/ametista` components, primitives, sections, and tokens — zero raw `<div>` elements (`make check-ametista`).
- **`NF-05` (Security & Secrets Hygiene):** Zero hardcoded credentials or `.env` leaks (`make check-secrets`); input validation with Zod on client and server; rate-limiting/honeypot protection on `/avaliar` and `/corporativo` submission endpoints.

---

## User Stories (`US-XX`)

### US-01 — Link-in-Bio (`/bio`) for Instagram & WhatsApp Traffic
- **Status**: Ready
- **Squad**: Squad 2 (`squad:2-linkbio-landing`)
- **Priority / Revenue Tier**: P1 | `MVP-Cash`
- **Business Goal / Indicator**: Capture mobile traffic from `@hotelgoldpark` Instagram bio and route visitors directly to WhatsApp booking, corporate quotes, Google Maps directions, or review flow in 1 tap.
- **Story**: As a mobile visitor coming from Instagram or Google, I want a fast Link-in-Bio page with clear primary actions, so that I can book directly via WhatsApp, request a corporate quote, or get directions to the hotel in one tap.
- **Out of Scope**: Custom link-shortener analytics dashboard (covered in Product 3 / Vercel Analytics).
- **Acceptance Criteria**:
  - Given a mobile user at `360px` viewport visiting `/bio`, when the page loads, then the hotel identity (`Hotel Gold Park`, Franco da Rocha/SP, 24h reception) and primary CTAs render above the fold without horizontal overflow.
  - Given the user taps "Reservar Direto pelo WhatsApp", when triggered, then it opens `https://wa.me/5511981473600` with a pre-filled Portuguese greeting.
  - Given the user taps "Como Chegar (Av. Itararé, 26)", when triggered, then it opens Google Maps directions for `Av. Itararé, 26, Franco da Rocha - SP`.
- **Ametista Audit (`web/`)**: Verified — composable with `Stack`, `Card`, `ProfileCard`, `Button`, `Badge`, `Divider`, `QrDisplay`, `CopyButton`.
- **Dependencies**: `spec/copy/hotel-gold-park-copy.md`, `spec/design/ametista-hospitality-audit.md`
- **Linked NFs**: `NF-01`, `NF-02`, `NF-03`, `NF-04`
- **Authority / Content Hook**: Before/after mobile conversion flow for local hospitality using Ametista Design System.

### US-02 — Direct Booking Landing Page (`/`) with Rooms, Amenities & Local SEO
- **Status**: Ready
- **Squad**: Squad 2 (`squad:2-linkbio-landing`)
- **Priority / Revenue Tier**: P1 | `MVP-Cash`
- **Business Goal / Indicator**: G1 — Increase direct reservations vs. OTA (Booking.com) commissions by presenting verified hotel differentials (24h reception, free breakfast, free parking for vans, Duplo/Triplo rooms).
- **Story**: As a business traveler or family guest, I want to see the hotel's real rooms (Duplo and Triplo), included amenities, and exact location in Franco da Rocha, so that I trust booking directly instead of paying OTA fees.
- **Out of Scope**: Real-time room inventory calendar and online credit card checkout (parked in Product 3 / Phase 2).
- **Acceptance Criteria**:
  - Given a visitor on `/`, when scrolling through the page, then they see Hero, Differentials (Recepção 24h, Café da manhã incluso, Estacionamento gratuito amplo, Wi-Fi), Accommodations (Quarto Duplo, Quarto Triplo), Location/Map, FAQ, and Footer.
  - Given an automated SEO check, when inspecting `<head>` and JSON-LD, then valid `Hotel` / `LocalBusiness` structured data with NAP (`Av. Itararé, 26`, `+55 11 98147-3600`) is present.
  - Given no room prices are confirmed yet in `00-dossie.md`, when rendering room cards, then copy states direct-rate advantage without inventing unverified nightly prices.
- **Ametista Audit (`web/`)**: Verified with 1 non-blocking gap (`MapEmbed` wrapper missing in Ametista; fallback uses `Card` + external Google Maps link `Button` until Ametista ships `MapEmbed`).
- **Dependencies**: `spec/copy/hotel-gold-park-copy.md`, `spec/design/ametista-hospitality-audit.md`
- **Linked NFs**: `NF-02`, `NF-03`, `NF-04`
- **Authority / Content Hook**: Local SEO + direct-booking positioning for regional hotels.

### US-03 — Direct Pre-Reservation Simulator (`/`) with WhatsApp Handoff
- **Status**: Ready
- **Squad**: Squad 2 (`squad:2-linkbio-landing`)
- **Priority / Revenue Tier**: P1 | `MVP-Cash`
- **Business Goal / Indicator**: G1 — Convert visitors into structured WhatsApp pre-reservation messages in < 60 seconds.
- **Story**: As a guest on my phone, I want to select check-in/check-out dates, number of guests, and room type (Duplo/Triplo), so that I can send a complete direct reservation request via WhatsApp without typing everything from scratch.
- **Out of Scope**: Instant payment gateway or automatic PMS booking confirmation.
- **Acceptance Criteria**:
  - Given the simulator form, when check-out date is equal to or earlier than check-in date, then submission is blocked and a clear Portuguese validation message is shown.
  - Given missing guest name or phone number, when submitting, then Zod validation highlights the required fields inline.
  - Given valid inputs, when the user submits, then the app opens `https://wa.me/5511981473600?text=...` with the formatted summary (dates, nights count, room type, guest count, name, phone, notes) AND displays a fallback `CopyButton` with the exact text.
- **Ametista Audit (`web/`)**: Verified — composable with `Card`, `DateRangePicker`, `StepperInput`, `Select`, `Input`, `PhoneInput`, `Textarea`, `Button`, `CopyButton`, `Callout`. (Gap noted for Ametista `BookingCalculatorCard` WhatsApp-handoff mode).
- **Dependencies**: `spec/architecture/001-product-trilogy-and-stack.md`, `spec/copy/hotel-gold-park-copy.md`
- **Linked NFs**: `NF-01`, `NF-02`, `NF-04`, `NF-05`
- **Authority / Content Hook**: Zero-backend WhatsApp booking simulator UX.

### US-04 — Corporate & Group Quote Module (`/corporativo`)
- **Status**: Ready
- **Squad**: Squad 2 (`squad:2-linkbio-landing`)
- **Priority / Revenue Tier**: P1 | `MVP-Cash`
- **Business Goal / Indicator**: G2 — Reduce reception response time and capture high-value B2B recurring stays (work crews, technicians, representatives with vans).
- **Story**: As a corporate travel manager, I want to submit a quick quote request with company name, room count, stay period, van parking need, and billing preference, so that I receive a tailored group rate without waiting on hold.
- **Out of Scope**: Automated corporate contract PDF generation or credit-limit approval.
- **Acceptance Criteria**:
  - Given a corporate manager on `/corporativo`, when filling company name, contact name, phone, room quantity (>= 1), check-in/check-out dates, and optional flags (van parking, NF-e inquiry), then the form validates all fields via Zod.
  - Given valid submission, when confirmed, then it opens `wa.me/5511981473600` with a structured B2B quote message and provides a `CopyButton` fallback.
- **Ametista Audit (`web/`)**: Verified — composable with `Form`, `FormSection`, `Input`, `PhoneInput`, `StepperInput`, `DateRangePicker`, `Checkbox`, `Textarea`, `Button`, `SummaryCard`, `Callout`.
- **Dependencies**: `spec/copy/hotel-gold-park-copy.md`
- **Linked NFs**: `NF-01`, `NF-02`, `NF-04`, `NF-05`
- **Authority / Content Hook**: B2B hospitality lead-capture funnel for regional cities.

### US-05 — Post-Check-Out Review Triage (`/avaliar`)
- **Status**: Ready
- **Squad**: Squad 2 + Squad 3 (`squad:2-linkbio-landing`, `squad:3-sistema-completo`)
- **Priority / Revenue Tier**: P1 | `MVP-Cash`
- **Business Goal / Indicator**: G3 — Lift Google Reviews rating from ~3.9 to 4.2+ by routing satisfied guests to Google and capturing dissatisfied feedback privately.
- **Story**: As the hotel manager/receptionist, I want to send guests a short post-check-out link where 4–5 star ratings lead to Google Reviews and 1–3 star ratings open a private improvement form, so that we grow positive public reviews and resolve issues internally.
- **Out of Scope**: Automated WhatsApp broadcast scheduler (manual link sharing by reception in Product 1/2).
- **Acceptance Criteria**:
  - Given a guest on `/avaliar`, when selecting 4 or 5 stars, then a confirmation card appears with a direct CTA button to the hotel's Google Reviews page.
  - Given a guest selecting 1, 2, or 3 stars, when selected, then a private feedback form (`Textarea` + optional contact `Input`) appears; submitting sends the payload to `POST /api/reviews/private` (or Route Handler) and shows a respectful thank-you `ResultBanner`.
  - Given an invalid or empty private feedback submission on <= 3 stars, when submitting, then inline validation prevents empty submission.
- **Ametista Audit (`web/`)**: Verified — composable with `Card`, `Rating`, `Textarea`, `Input`, `Button`, `ResultBanner`, `Callout`, `Stack`.
- **Dependencies**: `spec/architecture/api-contract.md`, `spec/copy/hotel-gold-park-copy.md`
- **Linked NFs**: `NF-01`, `NF-02`, `NF-04`, `NF-05`
- **Authority / Content Hook**: Ethical review-triage pattern for local service businesses.

### US-06 — Backend REST API (`api/`) & Database Schema for Hotel Operations
- **Status**: Draft
- **Squad**: Squad 3 (`squad:3-sistema-completo`)
- **Priority / Revenue Tier**: P2 | `Upsell-P2`
- **Business Goal / Indicator**: Systemize leads, corporate quotes, private reviews, room inventory, and guest check-in/out records in a persistent PostgreSQL database.
- **Story**: As the hotel operator, I want a structured backend API storing rooms, reservations, corporate quotes, and private reviews, so that the reception team does not rely on scattered spreadsheets or lost WhatsApp chats.
- **Out of Scope**: Two-way Booking.com XML/OTA channel manager sync (Phase 3).
- **Acceptance Criteria**:
  - Given the `api/` service, when `POST /api/quotes` or `POST /api/reviews/private` is called, then payloads are validated with Zod, persisted in PostgreSQL, and return documented JSON responses matching `spec/architecture/api-contract.md`.
  - Given authenticated admin requests to `/api/admin/rooms` and `/api/admin/movements`, when executed, then CRUD operations enforce role-based auth and return clean HTTP status codes.
- **Ametista Audit (`web/`)**: N/A (Backend `api/`).
- **Dependencies**: `spec/architecture/001-product-trilogy-and-stack.md`, `spec/architecture/api-contract.md`
- **Linked NFs**: `NF-01`, `NF-05`
- **Authority / Content Hook**: None

### US-07 — Hotel Admin & Front Desk Panel (`/admin`)
- **Status**: Draft
- **Squad**: Squad 3 (`squad:3-sistema-completo`)
- **Priority / Revenue Tier**: P2 | `Upsell-P2`
- **Business Goal / Indicator**: Centralize daily front desk operations (room status, check-ins/outs, housekeeping, guest folios, corporate leads) in one Ametista-powered dashboard.
- **Story**: As a receptionist or manager, I want an admin dashboard showing room occupancy, housekeeping status, daily arrivals/departures, and incoming quotes, so that I can run the 24h front desk efficiently.
- **Out of Scope**: Fiscal NF-e emission integration with SEFAZ.
- **Acceptance Criteria**:
  - Given an authenticated staff user at `/admin`, when viewing the dashboard, then `HotelFrontDeskPanel`, `HousekeepingBoard`, `GuestFolioCard`, and `KpiGrid` render live data from `api/`.
  - Given a room status change (e.g., `dirty` -> `available`), when updated, then the change persists via `PATCH /api/admin/rooms/:id` and updates the UI optimistically with error rollback.
- **Ametista Audit (`web/`)**: Verified — `@opalacorp/ametista` provides `HotelFrontDeskPanel`, `HousekeepingBoard`, `GuestFolioCard`, `HostUnitBoard`, `DashboardHeader`, `DataTable`, `KpiGrid`.
- **Dependencies**: `US-06`, `spec/design/ametista-hospitality-audit.md`
- **Linked NFs**: `NF-01`, `NF-02`, `NF-04`, `NF-05`
- **Authority / Content Hook**: Building a full hotel PMS UI with `@opalacorp/ametista` hospitality sections.

### US-08 — Quality, LGPD Compliance, A11y, E2E & Vercel CI/CD Release Gate
- **Status**: Ready
- **Squad**: Squad 4 (`squad:4-qa-sec-infra`)
- **Priority / Revenue Tier**: P1 | `MVP-Cash`
- **Business Goal / Indicator**: Ensure zero-defect production launches with automated Ametista-only enforcement, secret scanning, accessibility verification, and fast mobile performance.
- **Story**: As the delivery team, I want automated CI checks, Vitest unit/component tests, axe-core a11y checks, and Playwright 360px smoke E2E tests, so that every release to `hotelgoldpark.com.br` is safe, accessible, and fast.
- **Out of Scope**: Load testing beyond standard Vercel serverless/CDN traffic.
- **Acceptance Criteria**:
  - Given any PR in `web/` or `api/`, when CI runs, then `make pr-check` (`check-ametista` + `check-secrets`), typecheck, lint, Vitest, `axe-core` a11y, and Playwright mobile (`360px`) smoke tests pass.
  - Given the `/privacidade` route, when inspected, then it clearly explains LGPD data minimization, WhatsApp contact consent, and contact channel for data deletion requests.
- **Ametista Audit (`web/`)**: Verified (`make check-ametista` enforced).
- **Dependencies**: `US-01`..`US-05`
- **Linked NFs**: `NF-01`, `NF-02`, `NF-03`, `NF-04`, `NF-05`
- **Authority / Content Hook**: None

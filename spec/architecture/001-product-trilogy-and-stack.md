# ADR-001: Product Trilogy Architecture & Technology Stack — Hotel Gold Park

- **Status:** Accepted
- **Date:** 2027-01-01
- **Owner:** Architect (`architect`), Squad 1
- **Client:** Gold Park Hotel Ltda. - ME (CNPJ `42.896.201/0001-69`) — Av. Itararé, 26, Parque Paulista / Vila Bela, Franco da Rocha - SP

---

## 1. Context

Based on [00-dossie.md](file:///home/mrpunkdasilva/opalacorp/opala-consultoria/projects/hotel-gold-park/spec/00-dossie.md) and [4p-software.md](file:///home/mrpunkdasilva/opalacorp/opala-consultoria/projects/hotel-gold-park/spec/4p-software.md), Hotel Gold Park is a commercial hotel in Franco da Rocha/SP with 24h reception, free breakfast, free private parking (supporting vans/crews), and Double/Triple rooms. Its primary commercial bottlenecks are:
1. Dependency on OTAs (Booking.com, Kayak/Trivago) charging ~15–20% commissions per night.
2. Manual phone-based friction for corporate/group quotes (`(11) 4443-7020`).
3. Unmanaged post-stay reputation (~3.9/5 Google, ~6.5/10 Booking) with no structured review triage.

To deliver immediate ROI (`MVP-Cash`) while preserving a clean upgrade path to full hotel operations (`Upsell-P2`), the solution is structured as a **Product Trilogy**.

---

## 2. Decision: The Product Trilogy

### Product 1 — Link-in-Bio (`/bio`)
- **Purpose:** High-speed mobile hub for Instagram (`@hotelgoldpark`) and local search traffic.
- **Scope:** Verified hotel identity, 24h reception status, 1-tap WhatsApp direct booking (`https://wa.me/5511981473600`), corporate quote shortcut (`/corporativo`), Google Maps directions (`Av. Itararé, 26 - Franco da Rocha/SP`), and review link (`/avaliar`).
- **Architecture:** Static/SSR route inside `web/` (`src/app/bio/page.tsx`) using `@opalacorp/ametista` primitives and components. Zero database dependency.

### Product 2 — Direct Booking Landing Page (`/`, `/corporativo`, `/avaliar`, `/privacidade`)
- **Purpose:** Convert leisure travelers and corporate buyers into direct WhatsApp leads and route post-check-out satisfaction.
- **Routes:**
  - `/`: Hero, verified amenities (24h reception, included breakfast, free van parking, Wi-Fi), Double & Triple room showcase, Direct Pre-Reservation Simulator (generates formatted WhatsApp message + `CopyButton` fallback), Franco da Rocha location/landmarks, FAQ, Footer.
  - `/corporativo`: B2B group quote form (company name, contact, phone, room count, dates, van/light-truck parking need, NF-e inquiry) -> formatted WhatsApp handoff + `CopyButton` fallback.
  - `/avaliar`: Post-check-out satisfaction triage (1–5 stars). Ratings `>= 4` present a direct CTA to Google Reviews; ratings `<= 3` open a private management feedback form submitted to `POST /api/reviews/private`.
  - `/privacidade`: Concise LGPD privacy notice explaining data minimization and WhatsApp contact consent.
- **Architecture:** Next.js App Router (`web/`) with Zod client/server validation, Vercel Analytics, Schema.org `Hotel`/`LocalBusiness` JSON-LD, and a lightweight Route Handler (`POST /api/reviews/private`) for private feedback persistence/notification.

### Product 3 — Complete Hotel Management System (`api/` + `/admin`)
- **Purpose:** Phase 2 (`Upsell-P2`) operational system replacing spreadsheets/ad-hoc WhatsApp tracking once MVP-Cash ROI is validated.
- **Scope:**
  - `api/`: Clean Architecture REST API (Node.js/TypeScript + Zod + PostgreSQL + Drizzle or Prisma) managing rooms, reservations, corporate quotes, private reviews, daily check-in/check-out movements, housekeeping tasks, and guest folios.
  - `/admin`: Protected staff dashboard in `web/` built with `@opalacorp/ametista` hospitality operational sections (`HotelFrontDeskPanel`, `HousekeepingBoard`, `GuestFolioCard`, `HostUnitBoard`, `DashboardHeader`, `DataTable`, `KpiGrid`).

---

## 3. Technology Stack

| Layer | Product 1 & 2 (`MVP-Cash`) | Product 3 (`Upsell-P2`) | Rationale |
| :--- | :--- | :--- | :--- |
| **Web UI (`web/`)** | Next.js (App Router), TypeScript, `@opalacorp/ametista` (strictly enforced) | Same `web/` app + `/admin` route group | Single codebase, zero raw `<div>` policy (`make check-ametista`), 360px mobile-first |
| **Validation** | Zod (client forms + Route Handler) | Shared Zod schemas across `web/` and `api/` | Contract-first validation, type safety |
| **Backend / API** | Next.js Route Handler (`POST /api/reviews/private`) | Dedicated `api/` service (Clean Architecture, REST JSON) | Zero-cost serverless MVP; clean separation when PMS features activate |
| **Database** | None for `/bio`, `/`, `/corporativo`; lightweight storage/webhook for `/avaliar` | PostgreSQL (Neon/Supabase) + Drizzle/Prisma | Zero DB ops overhead in Sprint 01; relational integrity for Product 3 |
| **Integrations** | `wa.me/5511981473600` deep link + clipboard fallback; Google Reviews URL; Google Maps URL | Optional PMS/iCal sync (pending `[to confirm]` discovery) | Immediate reception adoption with zero API licensing cost |
| **Hosting & CI** | Vercel (CDN + SSL) + GitHub Actions (`make pr-check`, Vitest, `axe-core`, Playwright) | Vercel (`web/`) + Managed Node/Serverless (`api/`) | >= 99.9% uptime, < 2.5s LCP on 4G, preview deploys per PR |

---

## 4. LGPD & Security Boundaries

1. **Data Minimization (Product 1 & 2):** Never collect CPF, RG, or credit card numbers on `/bio`, `/`, `/corporativo`, or `/avaliar`. Collect only name, phone/WhatsApp, stay dates, and optional company name.
2. **Explicit Consent:** Forms include clear Portuguese microcopy stating that submitting opens WhatsApp or sends private feedback to hotel management, linked to `/privacidade`.
3. **Secrets & Bot Protection:** Zero credentials in client bundles (`make check-secrets`); honeypot/rate-limit on `POST /api/reviews/private`.
4. **Authentication (Product 3):** `/admin` routes and `api/admin/*` endpoints will require authenticated staff sessions before any guest folio or quote data is exposed.

---

## 5. Consequences & Evolution Path

- **Positive:** Ships revenue-generating `/bio` and `/` in Sprint 01 with R$ 0/month infrastructure cost while sharing the exact `@opalacorp/ametista` design system that powers `/admin` in Product 3.
- **Trade-offs:** Without a database in Product 1/2, quote and pre-reservation volume is tracked via analytics click events and reception WhatsApp logs until Product 3 (`US-06`/`US-07`) is activated.
- **Pending Confirmations (`[to confirm]`):** DNS access for `hotelgoldpark.com.br`, existing PMS usage (e.g., Hospedin), and official Google Reviews direct link.

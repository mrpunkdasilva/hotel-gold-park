# Ametista Hospitality Audit — Hotel Gold Park (`web/`)

- **Date:** 2027-01-01
- **Auditor:** Product Design (`product-design`), Squad 1
- **Source Inspected:**
  - `projects/ametista/src/index.ts`
  - `projects/ametista/src/domains/hospitality/hospitality.domain.tsx`
  - `projects/ametista/src/sections/hospitality/index.ts`
  - `projects/ametista/src/sections/heroes/index.ts`, `headers/index.ts`, `footers/index.ts`, `marketing/index.ts`
- **Policy:** `../../docs/Writerside/topics/scrum/ametista-governance.md` — **Strict `@opalacorp/ametista` only** in `web/` (zero raw `<div>` elements; zero custom unapproved UI libraries).

---

## 1. Verified `@opalacorp/ametista` Inventory

### Primitives (`src/primitives`)
`Box`, `Grid`, `Heading`, `Inline`, `Region`, `Stack`, `Text`, `List`, `ListItem`, `Article`, `Span`, `DescriptionList`, `DescriptionTerm`, `DescriptionDetails`

### Hospitality Sections (`src/sections/hospitality/index.ts`)
| Export | Capabilities Verified | Target Product |
| :--- | :--- | :--- |
| `AccommodationCard` | Image carousel, badges, rating, guest/bed/bath capacity, rate selector integration | Product 2 (`/`), Product 3 |
| `RoomRateSelector` | Room unit options (`RoomUnitOption`) & rate plans (`RoomRateOption`) | Product 2 (`/`), Product 3 |
| `BookingCalculatorCard` | Nightly + weekend rate calculation, seasonal label, addons, reserve callback | Product 2 (`/` — adapted or composed) |
| `BookingCheckoutFlow` | Multi-step checkout, companion guests, Pix/card payment, voucher | Product 3 (Phase 2 online payment) |
| `MyBookingsPanel` | Guest booking history, date/guest modification, cancellation | Product 3 (Guest Portal) |
| `StaySearchBar` | Destination, dates, guest counts, stay category filter chips | Product 3 (Multi-property only) |
| `MapListingView` | Split map + listing cards using relative `{ x, y }` coordinates | Product 3 (Multi-property only) |
| `HostUnitBoard` | Unit status (`available`, `occupied`, `cleaning`), date blocking, iCal sync badge, daily movements | Product 3 (`/admin`) |
| `HotelFrontDeskPanel` | Front desk room grid (`available`, `occupied`, `dirty`, `maintenance`, `reserved`), key cards, movements | Product 3 (`/admin`) |
| `HousekeepingBoard` | Housekeeping room status, task checklist, priority, linen restock tracking | Product 3 (`/admin`) |
| `GuestFolioCard` | Guest charges (`FolioChargeItem`), payment methods (`FolioPaymentMethod`), BRL formatting | Product 3 (`/admin`) |

### Layout, Marketing & Core Components (`src/index.ts`)
- **Sections:** `Header`, `AnnouncementBar`, `SubHeader`, `DashboardHeader`, `Hero`, `Footer`, `FeatureGrid`, `FAQSection`, `CTABanner`, `StatsSection`, `ComparisonTable`, `PricingSection`
- **Forms & Inputs:** `Form`, `FormSection`, `Field`, `Input`, `PhoneInput`, `DateRangePicker`, `DatePicker`, `StepperInput`, `Select`, `Checkbox`, `Switch`, `RadioGroup`, `Textarea`
- **Feedback, Display & Actions:** `Card`, `ProfileCard`, `SummaryCard`, `Button`, `Badge`, `Rating`, `Callout`, `Alert`, `ResultBanner`, `Banner`, `CopyButton`, `ShareSheet`, `QrDisplay`, `ImageGallery`, `Carousel`, `Divider`, `Tabs`, `DataTable`, `KpiGrid`, `SkipLink`, `BackToTop`, `FloatingActionButton`

---

## 2. Screen-by-Screen Mapping

### Product 1 — Link-in-Bio (`/bio`)
| UI Block | Exact Ametista Exports | Notes |
| :--- | :--- | :--- |
| Page shell & vertical rhythm | `Region`, `Stack`, `Box` | Max-width mobile container (`max-w-md mx-auto`), tested at `360px` |
| Hotel identity header | `ProfileCard` or `Card` + `Heading` + `Text` + `Badge` | Shows "Hotel Gold Park", "Recepção 24h", "Franco da Rocha - SP" |
| Action links (WhatsApp, Corporate, Map, Site, Review) | `Button` (full-width primary/secondary variants) + `Divider` | Zero raw `<div>`s; clear focus rings & WCAG AA contrast |
| Share / QR helper | `QrDisplay`, `CopyButton` | Optional quick-share for reception desk or WhatsApp number copy |

### Product 2 — Landing Page (`/`, `/corporativo`, `/avaliar`, `/privacidade`)
| Route / Section | Exact Ametista Exports | Notes |
| :--- | :--- | :--- |
| Top bar & navigation | `AnnouncementBar`, `Header` | Highlights direct booking advantage & 24h WhatsApp |
| Hero (`/`) | `Hero` (`HeroTitle`, `HeroContent`, `HeroMedia`, `HeroChecklist`, `HeroStats`) | Direct-booking value prop + WhatsApp CTA |
| Hotel differentials | `FeatureGrid` | Recepção 24h, Café da manhã incluso, Estacionamento amplo (vans), Wi-Fi gratuito |
| Accommodations (`/`) | `AccommodationCard`, `ImageGallery` / `Carousel`, `Badge` | Quarto Duplo & Quarto Triplo (no invented nightly prices) |
| Direct Pre-Reservation Simulator (`/`) | `Card`, `Form`, `DateRangePicker`, `StepperInput`, `Select`, `Input`, `PhoneInput`, `Textarea`, `Button`, `CopyButton`, `Callout` | Generates `wa.me/5511981473600` deep link + copyable fallback |
| Location & nearby landmarks (`/`) | `Card`, `DescriptionList`, `Button` (Google Maps external link) | See Gap `G-01` below for embedded map |
| FAQ & Footer (`/`) | `FAQSection`, `CTABanner`, `Footer` | NAP: Av. Itararé, 26 - Franco da Rocha/SP · `+55 11 98147-3600` · `(11) 4443-7020` |
| Corporate Quote (`/corporativo`) | `SubHeader`, `Form`, `FormSection`, `Input`, `PhoneInput`, `StepperInput`, `DateRangePicker`, `Checkbox`, `Textarea`, `SummaryCard`, `Button`, `CopyButton` | Captures company, room count, van parking, NF-e inquiry -> WhatsApp |
| Review Triage (`/avaliar`) | `Card`, `Stack`, `Heading`, `Text`, `Rating`, `Textarea`, `Input`, `Button`, `ResultBanner`, `Callout` | `>= 4` stars -> Google Reviews CTA; `<= 3` stars -> private feedback form |
| Privacy (`/privacidade`) | `Region`, `Stack`, `Heading`, `Text`, `List`, `ListItem`, `Callout` | LGPD notice |

### Product 3 — Admin & Front Desk (`/admin`)
| Module | Exact Ametista Exports | Notes |
| :--- | :--- | :--- |
| Admin Shell & KPIs | `DashboardHeader`, `KpiGrid`, `Tabs` | Daily occupancy, pending corporate quotes, review average |
| Front Desk Operations | `HotelFrontDeskPanel`, `HostUnitBoard` | Room status (`available`, `occupied`, `dirty`, `maintenance`, `reserved`) & arrivals/departures |
| Housekeeping & Folios | `HousekeepingBoard`, `GuestFolioCard` | Cleaning tasks, linen restock, guest folio charges |
| Quotes & Private Reviews | `DataTable`, `Badge`, `ModalSheet`, `Drawer` | Manage `/corporativo` leads and `/avaliar` internal feedback |

---

## 3. Documented `@opalacorp/ametista` Gaps

| Gap ID | Severity | Description | Workaround in `web/` (Ametista-Only) |
| :--- | :--- | :--- | :--- |
| `G-01` | Medium (Non-blocking) | **No `MapEmbed` component**: `@opalacorp/ametista` has `MapListingView` (coordinate-based multi-property pin view) but no single-address Google Maps embed component (`<iframe>` wrapper). Raw `<iframe>` in `web/` without an Ametista wrapper risks violating strict Ametista-only UI rules. | Use `Card` + `DescriptionList` (address, landmarks) + `Button` linking directly to Google Maps (`Av. Itararé, 26, Franco da Rocha - SP`). Request `MapEmbed` from Ametista team. |
| `G-02` | Low (Non-blocking) | **`BookingCalculatorCard` assumes online pricing/payment**: It requires `nightlyRate` and triggers an online checkout flow rather than a price-optional WhatsApp pre-reservation handoff. | Compose the simulator using Ametista form/date/copy components (`DateRangePicker`, `StepperInput`, `Select`, `PhoneInput`, `CopyButton`, `Button`). |
| `G-03` | Low (Non-blocking) | **No dedicated `LinkInBio` or `ReviewTriage` section**: Both flows are cleanly composable from existing Ametista primitives (`ProfileCard`, `Rating`, `ResultBanner`, `Card`, `Button`). | Compose in `web/` feature views using strictly Ametista components. |

---

## 4. Ready-to-Send Request Message for the Ametista Team

> **To:** `@opalacorp/ametista` maintainers
> **Project:** `hotel-gold-park` (Hospitality)
> **Request:**
> 1. **New component `MapEmbed`** (or `LocationMapCard`): Accessible, responsive wrapper for embedding a single-location map (Google Maps / OpenStreetMap) with fallback address card and directions CTA, so single-property hospitality sites do not need raw `<iframe>` tags in `web/`.
> 2. **Enhancement to `BookingCalculatorCard` (`mode="whatsapp-quote"`)**: Allow optional/hidden nightly rate (when rates vary by date/quote) and a built-in WhatsApp summary handoff + `CopyButton` fallback.
>
> *Note: Neither item blocks Sprint 01 MVP delivery — `web/` will use the Ametista-only workarounds documented in `G-01` and `G-02` until these enhancements land.*

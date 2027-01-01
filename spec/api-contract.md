# API Contract — Hotel Gold Park (`api/`)

- **Version**: `v1`
- **Base URL**: `/api/v1` (or `http://localhost:3001/v1` when running standalone)
- **Auth Scheme**:
  - **Public**: Guest & B2B intake endpoints (`GET /rooms`, `POST /reservations`, `POST /corporate-quotes`, `POST /reviews`)
  - **Admin**: Protected `/admin` management endpoints require `x-admin-token: <ADMIN_API_TOKEN>` or `Authorization: Bearer <ADMIN_API_TOKEN>`
- **Owner**: Squad 3 (`api/`) — consumed by `web/` (public portal + `/admin` panel)

---

## Standard Envelopes

### Success (`200`, `201`)

```json
{
  "data": {}
}
```

### Error (`400`, `401`, `404`, `409`, `422`, `500`)

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable message safe to display or map in UI.",
    "details": [
      { "field": "checkOut", "message": "Must be after checkIn." }
    ]
  }
}
```

---

## Endpoints

### 1. Health

| Method | Path | Auth | Success | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/health` | Public | `200 { "data": { "status": "ok" } }` | Liveness check |

---

### 2. Rooms (`api/src/modules/rooms/`)

Categories: `DOUBLE` (max 2 guests), `TRIPLE` (max 3 guests).
Statuses: `AVAILABLE`, `OCCUPIED`, `MAINTENANCE`.
Direct booking rate (`directRateBrl`) applies a 10% direct-booking advantage over `baseRateBrl`.

| Method | Path | Auth | Request Body / Query | Success | Error Codes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/v1/rooms` | Public | Query: `category?`, `status?` | `200 { data: RoomResponseDto[] }` | `400` |
| `GET` | `/v1/rooms/:id` | Public | — | `200 { data: RoomResponseDto }` | `404` |
| `POST` | `/v1/rooms` | Admin | `{ code, name, category, baseRateBrl, status?, amenities?, internalNotes? }` | `201 { data: RoomResponseDto }` | `400`, `401`, `409` |
| `PATCH` | `/v1/rooms/:id` | Admin | `{ name?, baseRateBrl?, status?, amenities?, internalNotes? }` | `200 { data: RoomResponseDto }` | `400`, `401`, `404` |

`RoomResponseDto` (explicit allowlist — `internalNotes` is never exposed):
```json
{
  "id": "room-double-101",
  "code": "101",
  "name": "Quarto Duplo Standard",
  "category": "DOUBLE",
  "maxGuests": 2,
  "baseRateBrl": 220,
  "directRateBrl": 198,
  "status": "AVAILABLE",
  "amenities": ["Air conditioning", "Flat-screen TV", "Private bathroom", "Free Wi-Fi", "Continental breakfast included"],
  "updatedAt": "2027-05-01T12:00:00.000Z"
}
```

---

### 3. Direct Pre-Reservations (`api/src/modules/reservations/`)

Domain rules:
- `checkIn` and `checkOut` must be valid `YYYY-MM-DD` calendar dates; `checkIn >= today`; `checkOut > checkIn` (`nights >= 1`).
- `guestCount` must be within room category capacity (`DOUBLE <= 2`, `TRIPLE <= 3`).
- Requires at least one `AVAILABLE` room in the requested category (`409 CONFLICT` otherwise).
- Calculates `nights`, `nightlyRateBrl`, `estimatedTotalBrl`, and formats `whatsappMessage` + `whatsappUrl`.
- Status lifecycle: `PENDING -> CONFIRMED -> CHECKED_IN -> CHECKED_OUT` (or `CANCELLED` from `PENDING`/`CONFIRMED`).

| Method | Path | Auth | Request Body / Query | Success | Error Codes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/v1/reservations` | Public | `{ roomCategory, checkIn, checkOut, guestCount, guestName, guestPhone, notes? }` | `201 { data: ReservationResponseDto }` | `400`, `409`, `422` |
| `GET` | `/v1/reservations` | Admin | Query: `status?`, `roomCategory?` | `200 { data: ReservationResponseDto[] }` | `400`, `401` |
| `GET` | `/v1/reservations/:id` | Admin | — | `200 { data: ReservationResponseDto }` | `401`, `404` |
| `PATCH` | `/v1/reservations/:id/status` | Admin | `{ status }` | `200 { data: ReservationResponseDto }` | `400`, `401`, `404`, `409` |

---

### 4. Corporate Quotes (`api/src/modules/corporate-quotes/`)

Domain rules:
- B2B intake: `companyName`, `contactName`, `contactPhone`, `contactEmail?`, `roomCount` (1–50), `roomCategory` (`DOUBLE` | `TRIPLE` | `MIXED`), `checkIn`, `checkOut`, `needsVanParking`, `vanCount?` (defaults to `1` when `needsVanParking` is `true`, must be `0`/omitted when `false`), `needsNfe`, `notes?`.
- Calculates `nights`, `estimatedBaseTotalBrl`, and formats `whatsappMessage` + `whatsappUrl`.
- Statuses: `NEW`, `QUOTED`, `APPROVED`, `DECLINED`.

| Method | Path | Auth | Request Body / Query | Success | Error Codes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/v1/corporate-quotes` | Public | `{ companyName, contactName, contactPhone, contactEmail?, roomCount, roomCategory, checkIn, checkOut, needsVanParking, vanCount?, needsNfe, notes? }` | `201 { data: CorporateQuoteResponseDto }` | `400`, `422` |
| `GET` | `/v1/corporate-quotes` | Admin | Query: `status?`, `needsNfe?`, `needsVanParking?` | `200 { data: CorporateQuoteResponseDto[] }` | `400`, `401` |
| `GET` | `/v1/corporate-quotes/:id` | Admin | — | `200 { data: CorporateQuoteResponseDto }` | `401`, `404` |
| `PATCH` | `/v1/corporate-quotes/:id` | Admin | `{ status?, quotedTotalBrl? }` | `200 { data: CorporateQuoteResponseDto }` | `400`, `401`, `404` |

---

### 5. Post-Checkout Reviews (`api/src/modules/reviews/`)

Domain rules (assisted review triage):
- `rating` must be an integer `1..5`.
- `rating >= 4`: `triage = "GOOGLE_REDIRECT"`, `status = "PUBLISHED_TO_GOOGLE"`, returns `googleReviewUrl`.
- `rating <= 3`: `triage = "INTERNAL_FEEDBACK"`, `status = "PENDING_MANAGEMENT"`, `googleReviewUrl` is omitted.
- Only `INTERNAL_FEEDBACK` reviews can be resolved via `PATCH /v1/reviews/:id/resolve`.

| Method | Path | Auth | Request Body / Query | Success | Error Codes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/v1/reviews` | Public | `{ rating, reservationId?, guestName?, comment? }` | `201 { data: ReviewResponseDto }` | `400` |
| `GET` | `/v1/reviews` | Admin | Query: `triage?`, `status?` | `200 { data: ReviewResponseDto[] }` | `400`, `401` |
| `PATCH` | `/v1/reviews/:id/resolve` | Admin | `{ resolutionNote? }` | `200 { data: ReviewResponseDto }` | `400`, `401`, `404`, `409` |

---

## How `/admin` (Sistema Completo) Consumes This API

The `/admin` dashboard in `web/` authenticates with `x-admin-token` (or `Authorization: Bearer <token>`) and consumes:

1. **Room & Rate Management (`/admin/quartos`)**:
   - Calls `GET /v1/rooms` to render room inventory, base rates, and direct-booking rates.
   - Calls `PATCH /v1/rooms/:id` to toggle room status (`AVAILABLE` / `OCCUPIED` / `MAINTENANCE`) or adjust `baseRateBrl`.
   - Calls `POST /v1/rooms` to register additional rooms.
2. **Reservation Desk (`/admin/reservas`)**:
   - Calls `GET /v1/reservations?status=PENDING` to list incoming direct pre-reservations.
   - Calls `PATCH /v1/reservations/:id/status` to advance guests through `CONFIRMED` -> `CHECKED_IN` -> `CHECKED_OUT` (or `CANCELLED`).
3. **Corporate B2B Pipeline (`/admin/corporativo`)**:
   - Calls `GET /v1/corporate-quotes?status=NEW` (and filters by `needsVanParking=true` or `needsNfe=true`).
   - Calls `PATCH /v1/corporate-quotes/:id` to set `quotedTotalBrl` and update status to `QUOTED` / `APPROVED` / `DECLINED`.
4. **Reputation & Internal Feedback (`/admin/avaliacoes`)**:
   - Calls `GET /v1/reviews?triage=INTERNAL_FEEDBACK&status=PENDING_MANAGEMENT` to surface dissatisfied guests privately before public escalation.
   - Calls `PATCH /v1/reviews/:id/resolve` after management follow-up.

---

## LGPD & Security Notes

- **Data minimization**: Public intake never collects CPF, RG, or credit card numbers.
- **Explicit DTO projection**: All responses pass through module mappers (`infra/mappers/*.mapper.ts`), stripping internal-only fields (e.g. `internalNotes`).
- **Admin boundary**: Every `/admin` read/write endpoint enforces `requireAdminAuth` and never trusts client-supplied ownership IDs.

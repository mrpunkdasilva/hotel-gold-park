# API Design Guidelines

Canonical REST API conventions across all Opala Consultoria projects.

## 1. General Principles

- **RESTful resources**: use plural nouns in `kebab-case` (`/api/v1/bookings`, `/api/v1/customers/{customerId}/orders`), never verbs (`/getBookings`).
- **JSON & UTF-8**: send and return `application/json` with `camelCase` property names.
- **UTC ISO 8601 dates**: format all timestamps as `YYYY-MM-DDTHH:mm:ss.sssZ`.
- **BRL money values**: pass raw numbers (or integer cents when explicitly documented in `api-contract.md`); never parse formatted `"R$ 1.200,00"` strings as domain data.
- **HTTPS only**: expose production endpoints exclusively over TLS.

## 2. HTTP Methods & Status Codes

| Method | Purpose | Idempotent | Success Status |
| :--- | :--- | :---: | :--- |
| `GET` | Read a collection or single item | Yes | `200 OK` |
| `POST` | Create a new resource | No | `201 Created` |
| `PUT` | Full replacement | Yes | `200 OK` or `204 No Content` |
| `PATCH` | Partial update | No | `200 OK` or `204 No Content` |
| `DELETE` | Remove a resource | Yes | `204 No Content` |

Common error statuses:
- `400 Bad Request` — malformed JSON or validation error (`VALIDATION_ERROR`).
- `401 Unauthorized` — missing, expired, or invalid authentication.
- `403 Forbidden` — authenticated caller lacks permission or tenant ownership.
- `404 Not Found` — resource does not exist (or hidden for tenant isolation).
- `409 Conflict` — duplicate unique field or invalid state transition.
- `429 Too Many Requests` — rate limit exceeded.
- `500 Internal Server Error` — unexpected server error (never expose stack traces).

## 3. Standard Response Envelopes

Every endpoint must align with `spec/architecture/api-contract.md`:

Success (single item):

```json
{
  "data": {
    "id": "bk_01",
    "status": "confirmed"
  }
}
```

Success (paginated list):

```json
{
  "data": [],
  "meta": {
    "page": 1,
    "pageSize": 20,
    "total": 0
  }
}
```

Error:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "One or more fields are invalid.",
    "details": [
      { "field": "email", "reason": "Must be a valid email address" }
    ]
  }
}
```

## 4. Security, Validation & DTO Allowlists

- Validate every request payload and query parameter at the controller boundary using domain validation strategies (`domain/strategies/`).
- Enforce authentication and ownership/tenant checks on the server before invoking use-cases.
- Map persistence entities through explicit DTO **allowlists** (`infra/mappers/`) so internal fields and sensitive PII never leak in responses.

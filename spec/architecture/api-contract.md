# API Contract — <Project Name>

- **Version**: `v1`
- **Base URL**: `[to confirm]`
- **Auth Scheme**: `Bearer JWT` | `Session Cookie` | `Public` | `[to confirm]`
- **Owner**: `architect` (changes require updating `backend-dev`, `frontend-dev`, and `mobile-dev`)

## Standard Error Envelope

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable message safe to display or map in UI.",
    "details": []
  }
}
```

## Endpoints

| Method | Path | Auth | Request Body / Query | Success Response | Error Codes | Linked Story |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/health` | Public | — | `200 { "status": "ok" }` | — | — |
| `POST` | `/v1/resource` | [to confirm] | `{ ... }` | `201 { ... }` | `400`, `401`, `422` | `US-01` |

## LGPD & Security Notes

- Return explicit DTO fields only (never raw database records).
- Apply rate limiting on public write endpoints.
- Document webhook signature verification if external integrations exist.

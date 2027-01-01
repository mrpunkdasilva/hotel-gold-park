# Logging Best Practices

Consistent, safe logging rules for Opala Consultoria applications.

## 1. Core Principles

- **Structured logs**: emit JSON or key-value fields (`level`, `event`, `requestId`, `route`, `durationMs`, `statusCode`) rather than loose strings in backend code.
- **No `console.log` in production code**: use a shared logger utility in `lib/logger` and remove ad-hoc debug statements before opening a PR.
- **Actionable context**: include enough metadata to diagnose failures without attaching entire request bodies or database rows.

## 2. Log Levels

| Level | When to Use | Example |
| :--- | :--- | :--- |
| `error` | Unexpected failure requiring investigation | Unhandled exception, failed DB transaction, external API 5xx |
| `warn` | Recoverable issue or suspicious event | Rate limit hit, retry triggered, fallback value used |
| `info` | Important lifecycle or business events | Server started, booking created, payment webhook processed |
| `debug` | Local/dev diagnostics only (disabled in prod) | Parsed query filters, cache hit/miss detail |

## 3. Never Log Sensitive Data (LGPD & Security)

Strictly forbidden in any log output:
- Passwords, password hashes, reset tokens, JWTs, API keys, or session cookies.
- Full CPF/CNPJ, credit card numbers, banking credentials, or private addresses.
- Full raw request bodies containing personal data (PII).
- Stack traces returned to end users (log server-side only; return safe error envelopes to clients).

## 4. Client-Safe Error Envelopes

Map internal exceptions to the standard error shape:

```json
{
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "Unable to complete your request right now."
  }
}
```

Include a correlation/request ID in both the server log and the response header or error details so bugs can be traced cleanly without leaking internals.

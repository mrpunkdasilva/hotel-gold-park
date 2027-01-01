# Monitoring & Observability — Template

> **How to use**: Document where logs, metrics, uptime alerts, and analytics live for **<Project Name>** before going live. Never put real tokens or private keys here.

## 1. Telemetry & Alerts

| Signal | Tool / Provider | Alert Target | Notes |
| :--- | :--- | :--- | :--- |
| Application Logs | `[to confirm — e.g., Vercel Logs / Cloudflare Logs]` | `[to confirm]` | Follow `Logging-Best-Practices.md` (zero PII) |
| Error Tracking | `[to confirm — e.g., Sentry / N/A]` | `[to confirm]` | Capture unhandled 5xx and client crashes |
| Uptime / Healthcheck | `[to confirm — e.g., /api/health]` | `[to confirm]` | Monitor primary landing & API route |
| Conversion Analytics | `[to confirm — client-approved only]` | — | Respect LGPD consent |

## 2. Incident Response Basics

1. Confirm impact using healthcheck and recent deploy timestamp.
2. Inspect structured server logs by `requestId` / `statusCode`.
3. Roll back immediately via `Deployment-Guide.md` if a bad release broke core flows.
4. Log a `BUG-XX` report with root cause and regression test after recovery.

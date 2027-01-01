# Deployment Guide — Template

> **How to use**: Fill in the real hosting provider, environments, secrets, and rollback steps before the first production launch. Never store real tokens or credentials here.

## 1. Environments

| Environment | URL | Branch / Trigger | Purpose |
| :--- | :--- | :--- | :--- |
| Local | `http://localhost:3000` `[to confirm]` | Local dev | Development & debugging |
| Preview / Staging | `[to confirm]` | Pull Request | QA & client walkthrough |
| Production | `[to confirm]` | `main` (manual or automated) | Live client traffic |

## 2. Pre-Deploy Checklist

Before promoting to production, complete every item in `spec/qa/release-checklist.md`:
- [ ] `ci.yaml` is green (checks, lint, typecheck, test, build).
- [ ] `make check-ametista` and `make check-secrets` pass.
- [ ] Production secrets are configured in the hosting platform (not in git).
- [ ] Database migrations tested and reversible (if applicable).

## 3. Deploy Procedure

Document the exact steps or provider integration (e.g., Vercel, Cloudflare Workers, container host):

```text
[to confirm — step-by-step deploy command or dashboard flow]
```

## 4. Rollback Procedure

- **Fast rollback**: `[to confirm — e.g., promote previous deploy URL or redeploy previous git tag]`
- **Database rollback** (if applicable): `[to confirm]`
- **Post-rollback verification**: check primary conversion flow, error logs, and HTTP status codes.

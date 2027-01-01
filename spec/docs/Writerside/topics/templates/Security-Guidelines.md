# Security & LGPD Guidelines

Baseline security and privacy rules mandatory across every Opala Consultoria project.

## 1. Secrets Hygiene

- **Never commit `.env` files**, API keys, tokens, private keys, or database URLs.
- Maintain a clean `.env.example` documenting required variable names with placeholder values only.
- Run `fulgur check secrets` (or `make check-secrets`) before every PR and release.
- Store runtime secrets in the hosting platform or GitHub Environment Secrets — never hardcoded in source or docs.

## 2. Authentication & Authorization

- Protect every private API route server-side; never rely on hiding UI elements as access control.
- Return `401 Unauthorized` for missing/invalid sessions and `403 Forbidden` for insufficient permissions.
- Validate ownership/tenant scope on every read, update, and delete operation.

## 3. Input Validation & Output Safety

- Validate and sanitize every external input at the controller boundary using explicit strategies/schemas.
- Use parameterized queries / ORM query builders — never interpolate raw user input into SQL or shell commands.
- Project database models through explicit DTO **allowlists** in `infra/mappers/` so internal fields and PII never leak.
- Never return stack traces, SQL errors, or internal infrastructure details to clients.

## 4. LGPD & Data Minimization

- Collect only the personal data strictly required for the business goal.
- Provide clear privacy notice, consent, and opt-out mechanisms wherever personal data is collected.
- Do not include real client PII in tests, seeds, screenshots, public case studies, or documentation.
- Respect `nao-contatar` / opt-out flags immediately in CRM and outreach workflows.

## 5. Pre-Release Security Checklist

- [ ] `make check-secrets` passes with zero leaks.
- [ ] All protected endpoints verified to reject unauthenticated/unauthorized calls (`401`/`403`).
- [ ] Server-side validation confirmed on all mutating endpoints.
- [ ] Production secrets configured in hosting platform, not in git.
- [ ] Public case studies and screenshots cleared for LGPD/anonymization.

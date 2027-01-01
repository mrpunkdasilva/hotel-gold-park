# Production Release Checklist — <Project Name>

Run this gate before presenting the MVP for final acceptance, invoicing, or public launch.

## 1. Automated Quality & Policy Gates

- [ ] `make check-ametista` passes with **0 failures** (if `web/` exists).
- [ ] Build, typecheck, and lint pass across all active fronts (`web/`, `mobile/`, `api/`).
- [ ] Automated unit/integration/E2E tests pass.
- [ ] No `.env`, API keys, tokens, or debug logs committed (`git diff` checked).

## 2. Core User Flow & Conversion Verification

- [ ] Primary conversion action tested end-to-end (form, WhatsApp CTA, checkout, booking, etc.).
- [ ] All async states verified: `loading`, `empty`, `error`, `success`, and `offline` (mobile).
- [ ] Mobile viewport (360–390px) and desktop viewport (1280px+) inspected with zero broken layout.
- [ ] All links, redirects, and error pages (`404`, `500`) verified.

## 3. Security, Privacy & LGPD

- [ ] Protected API endpoints reject unauthenticated and unauthorized calls (`401`/`403`).
- [ ] Inputs validated on server; errors never leak stack traces or internal IDs.
- [ ] Privacy notice / consent / opt-out links present where personal data is collected.
- [ ] Production secrets configured in hosting platform (not hardcoded).

## 4. Performance, SEO & Observability

- [ ] Public routes have `<title>`, meta description, canonical URL, Open Graph tags, and `robots.txt`/`sitemap.xml` (where applicable).
- [ ] Core assets optimized (images compressed, lazy-loaded below the fold).
- [ ] Conversion tracking / basic analytics verified (if approved by client).
- [ ] Rollback procedure documented (`git tag` / previous deploy URL).

## 5. Cash & Growth Handoff

- [ ] Client walkthrough completed and acceptance recorded (`spec/business/revenue-and-offers.md`).
- [ ] Final milestone invoice triggered / Phase 2 upsell date scheduled.
- [ ] Post-launch case study clearance asked (`spec/growth/authority-and-case-study.md`).

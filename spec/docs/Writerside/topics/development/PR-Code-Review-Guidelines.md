# Pull Request & Code Review Guidelines

Every merge to `main` passes through **automated checks**, **Architect Code Review**, **QA Validation**, and **Product Owner DoD acceptance**.

## 1. Opening a Pull Request (Author Checklist)

Before moving a card to `In Review (Architect)`:

- [ ] Branch follows the naming convention (`feat/us-NN-slug`, `fix/bug-NN-slug`, `docs/slug`).
- [ ] PR description uses `.github/PULL_REQUEST_TEMPLATE.md` and links the issue (`Closes #<number>`).
- [ ] Local gates pass: `make pr-check` (`check-ametista` + `check-secrets`), lint, typecheck, tests, and build.
- [ ] Scope matches the linked `US-XX` or `BUG-XX` (no unrelated changes or silent scope creep).
- [ ] Specs, API contracts, ADRs, and `.env.example` are updated in the same PR when affected.
- [ ] Zero secrets, debug logs, or unverified claims added.

## 2. Code Review Focus Areas (Architect Gate)

The reviewer checks every PR against these priorities:

1. **Architecture & Layering**:
   - `web/`: MVVM separation (`page.tsx` thin controller, `*.view.tsx` pure UI, ViewModel hook, discriminated union types).
   - `api/`: Clean Architecture (`route -> controller -> service -> repository`), validation strategies, explicit DTO mapper allowlists.
2. **Ametista-Only Compliance (`web/`)**:
   - Exclusively `@opalacorp/ametista` imports.
   - Zero raw `<div>` elements, zero `index.tsx` files, zero competing UI libraries.
   - Missing component gaps trigger the escalation protocol instead of custom workarounds.
3. **Contract Alignment**:
   - Request/response payloads, status codes, and error envelopes match `spec/architecture/api-contract.md`.
4. **Security & LGPD**:
   - Auth checks enforced server-side.
   - Input validated on server; errors never leak stack traces or internal IDs.
   - Explicit DTO projection prevents PII or raw DB row leaks.
5. **Accessibility & i18n**:
   - Proper landmarks, heading order, labels, keyboard navigation, focus states, and ICU plurals.
6. **Tests & Maintainability**:
   - At least one automated test at the lowest meaningful layer for every new `US-XX`.
   - Clear naming, minimal duplication, and readable diffs.

## 3. Severity Tags for Review Comments

Prefix review findings with severity so the author knows what blocks merge:

| Severity | Meaning | Action |
| :--- | :--- | :--- |
| **`[blocker]`** | Security flaw, PII leak, Ametista violation, broken contract, or failing acceptance criterion | Must fix before approval |
| **`[high]`** | Missing validation, bad layer coupling, missing key test, or serious a11y issue | Must fix before approval |
| **`[medium]`** | Maintainability issue, minor edge case, or unclear naming | Fix now or log follow-up task |
| **`[nit]`** | Optional style or phrasing suggestion | Author's choice |

## 4. Submitting Reviews via `gh` CLI

```bash
# Comment with structured findings
gh pr review <pr-number> --comment --body-file <review.md>

# Approve (advances card to QA Validation)
gh pr review <pr-number> --approve

# Request changes (returns card to In Progress)
gh pr review <pr-number> --request-changes --body-file <review.md>
```

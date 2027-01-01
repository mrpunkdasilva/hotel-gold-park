# Contributing Guide

How to contribute code, tests, and documentation to Opala Consultoria repositories cleanly.

## 1. Before You Start

1. Read the project `AGENTS.md`, [Code-Style-Guide.md](Code-Style-Guide.md), and [Development-Process.md](Development-Process.md).
2. Pick a card in the **`Ready`** column (DoR verified) on the GitHub Project v2 board.
3. Verify the API contract (`spec/architecture/api-contract.md`) and Ametista component map (`spec/design/`) before writing code.

## 2. Branch & Commit Workflow

1. Create a branch from `main`:
   - `feat/us-<NN>-<slug>`
   - `fix/bug-<NN>-<slug>`
   - `docs/<slug>`
   - `chore/<slug>`
2. Write atomic, English conventional commits (`feat(web): ...`, `fix(api): ...`, `test(web): ...`).
3. Keep all code, comments, file names, and commit messages in English.

## 3. Pre-PR Verification

Run locally before opening a Pull Request:

```bash
make pr-check
make test-all
```

Confirm:
- Zero `@opalacorp/ametista` violations, zero raw `<div>`, zero `index.tsx` in `web/`.
- Zero leaked `.env` files, tokens, or client PII.
- Specs, ADRs, and `.env.example` updated if behavior or configuration changed.

## 4. Pull Request & Review

1. Open a PR using `.github/PULL_REQUEST_TEMPLATE.md` and link the issue (`Closes #<number>`).
2. Address every `[blocker]` and `[high]` finding from the Architect review.
3. Wait for CI (`ci.yaml`), Architect approval, QA `APPROVED` verdict, and PO DoD sign-off before merging.

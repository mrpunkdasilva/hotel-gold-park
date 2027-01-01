# Git Branching Strategy & Commit Rules

Opala Consultoria uses a lightweight **trunk-based / short-lived branch** workflow integrated with **GitHub Issues** and **GitHub Projects v2**.

## 1. Branch Naming

Never commit directly to `main`. Create a short-lived branch from an up-to-date `main` using these prefixes:

| Prefix | Use For | Example |
| :--- | :--- | :--- |
| `feat/us-<NN>-<slug>` | User stories and feature tasks | `feat/us-01-booking-calendar` |
| `fix/bug-<NN>-<slug>` | Bug fixes tied to `BUG-XX` | `fix/bug-03-mobile-nav-overflow` |
| `docs/<slug>` | Specs, ADRs, case studies, Writerside docs | `docs/update-api-contract` |
| `chore/<slug>` | Tooling, deps, CI/CD, config updates | `chore/bump-vitest-config` |

Rules:
- Keep branch names lowercase in `kebab-case`.
- Keep branches small and focused on one story or bug so review stays fast.
- Delete branches after merge.

## 2. Commit Messages (Conventional Commits in English)

All commit messages are written in **English** using the format:

```text
<type>(<scope>): <imperative summary>
```

Common types:
- `feat`: new user-facing feature or API endpoint
- `fix`: bug fix
- `docs`: documentation, spec, or ADR changes
- `test`: adding or updating tests
- `refactor`: behavior-preserving code restructure
- `chore`: build, CI, dependencies, or tooling

Examples:
- `feat(web): add US-01 booking confirmation view`
- `fix(api): enforce auth guard on booking cancel endpoint`
- `docs(spec): document booking cancellation ADR`
- `test(web): add axe-core check for booking form`

Never commit:
- `.env` files, API keys, tokens, or credentials
- Generated build artifacts unless explicitly required by the repo
- Unrelated formatting changes mixed into a feature commit

## 3. End-to-End Board Flow

```text
Backlog -> Refinement (DoR) -> Ready -> In Progress -> In Review (Architect) -> QA Validation -> PO Acceptance (DoD) -> Done
```

- Side lane: **`Blocked / Ametista Gap`** for cards waiting on `@opalacorp/ametista` or `[to confirm]` client input.
- Every branch/PR should link to its GitHub Issue using `Closes #<issue-number>`.

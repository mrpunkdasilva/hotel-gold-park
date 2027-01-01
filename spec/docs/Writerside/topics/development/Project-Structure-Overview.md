# Project Structure Overview — Template

> **How to use**: Update this tree whenever you add or remove major fronts (`web/`, `mobile/`, `api/`) so new contributors know where everything lives.

```text
<client-slug>/
├── .github/
│   ├── ISSUE_TEMPLATE/        # user-story, task, bug-report templates
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/
│       ├── ci.yaml            # Repo checks + web/api lint, typecheck, test, build
│       └── build-docs.yaml    # Writerside build, check & GitHub Pages deploy
├── web/                       # __WEB_STACK__ (MVVM + @opalacorp/ametista)
├── mobile/                    # __MOBILE_STACK__
├── api/                       # __API_STACK__ (Clean Architecture)
├── spec/
│   ├── architecture/          # ADRs, api-contract.md, MVVM/Clean Architecture guide
│   ├── business/              # MVP scope, milestones, upsells, retainer
│   ├── design/                # User flows, state matrices, Ametista component map
│   ├── docs/                  # This Writerside documentation instance
│   ├── growth/                # Case study & LGPD publication gate
│   ├── marketing/             # Voice guide, copy decks, microcopy
│   ├── qa/                    # Testing strategy, release checklist, bug reports
│   └── scrum/                 # Backlog, sprints, retrospectives
├── AGENTS.md                  # Workspace rules for AI agents & developers
└── Makefile                   # Local automation shortcuts (make status, pr-check, etc.)
```

## Notes for This Project

- Explain any extra directories (e.g., `infra/`, `scripts/`, `docker-compose.yml`).
- Reference `spec/architecture/frontend-and-api-architecture.md` for naming and folder rules inside `web/` and `api/`.

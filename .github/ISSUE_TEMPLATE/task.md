---
name: Role Task
about: Executable subtask for Backend, Frontend, Mobile, QA, Design, or Copy
title: "[role] "
labels: ["type:task"]
---

## Parent Story
- Related US: `#<issue-number>` (`US-XX`)
- Role / Area: `backend` | `frontend` | `mobile` | `qa` | `design` | `copy`

## Scope
- 

## Verification & Handoff
- [ ] Follows `AGENTS.md` and `spec/architecture/frontend-and-api-architecture.md`
- [ ] For `web/`: `@opalacorp/ametista`-only, zero raw `<div>`, no `index.tsx`
- [ ] `make pr-check` and relevant automated tests pass
- [ ] PR opened linking `Closes #<this-issue>` and moved to **In Review (Architect)**

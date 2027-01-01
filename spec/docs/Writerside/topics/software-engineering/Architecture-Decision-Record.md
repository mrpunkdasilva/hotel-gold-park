# Architecture Decision Records (ADRs)

An **ADR** records a significant architectural or technical decision, its context, the alternatives considered, and its consequences.

## When to Create an ADR

Create an ADR whenever you decide or change:
- Core stack, framework, database, hosting, or authentication strategy.
- Data modeling, caching, multi-tenancy, or LGPD retention boundaries.
- API versioning, external integrations, or error handling contracts.
- Any explicitly approved temporary exception to `@opalacorp/ametista` (must include a removal condition pointing to the future Ametista release).

## How to Create One

Run from inside `projects/<client-slug>/`:

```bash
make new-adr TITLE="Use PostgreSQL for Booking Persistence" STORY=US-01
```

This creates the next numbered file under `spec/architecture/adr-XXX-<slug>.md`. Institutional decisions for Opala Consultoria live under `docs/Writerside/topics/decisoes/`.

## Standard ADR Template

```markdown
# ADR-XXX: <Concise Decision Title>

- **Date**: YYYY-MM-DD
- **Status**: Proposed | Accepted | Superseded by ADR-YYY
- **Related Story**: US-XX

## Context
What problem, constraint, or business requirement forces a decision now?
Distinguish `[fact]`, `[hypothesis]`, and `[to confirm]`.

## Decision
What exact choice are we making?

## Alternatives Considered
1. Option A — pros / cons
2. Option B — pros / cons

## Consequences
- Positive impacts
- Trade-offs / risks
- Removal or revisit condition (mandatory for temporary exceptions)
```

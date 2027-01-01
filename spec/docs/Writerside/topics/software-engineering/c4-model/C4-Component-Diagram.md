# C4 Level 3 — Component Diagram (Template)

> **When to fill**: Optional for simple MVPs; recommended when `api/` or `web/` has multiple interacting modules, webhooks, or background jobs.

## What Must Be Here

Map the main internal modules following Opala's **Clean Architecture** (`route -> controller -> service -> repository` + `strategies` + `mapper`) and **MVVM** (`page -> orchestrator/ViewModel hook -> view`).

```mermaid
flowchart LR
    Route["route.ts"] --> Controller["controller.ts"]
    Controller --> Strategy["validation.strategy.ts"]
    Controller --> Service["service.ts (Use Case)"]
    Service --> Repo["repository.ts"]
    Service --> Mapper["mapper.ts (DTO Allowlist)"]
```

## Key Components

| Component | Layer | Responsibility |
| :--- | :---: | :--- |
| `[ResourceController]` | Application | Auth check, validation strategy, HTTP mapping |
| `[ResourceService]` | Application | Pure business logic |
| `[ResourceRepository]` | Infra | Database queries only |
| `[ResourceMapper]` | Infra | Explicit DTO projection (LGPD-safe) |

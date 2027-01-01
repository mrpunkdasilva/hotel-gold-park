# C4 Level 2 — Container Diagram (Template)

> **What must be here**: Show the deployable runtime containers of **<Project Name>** (`web/`, `mobile/`, `api/`, database, external providers) and the protocols between them. Remove unused containers.

```mermaid
flowchart TD
    User["User (Browser / Mobile)"] --> Web["Web App (__WEB_STACK__)"]
    User -.-> Mobile["Mobile App (__MOBILE_STACK__)"]
    Web --> API["API (__API_STACK__)"]
    Mobile -.-> API
    API --> DB[("Database ([to confirm])")]
```

## Container Inventory

| Container | Technology | Responsibility |
| :--- | :--- | :--- |
| `web/` | `__WEB_STACK__` | Public/protected UI composed exclusively with `@opalacorp/ametista` |
| `mobile/` | `__MOBILE_STACK__` | Remove if not applicable |
| `api/` | `__API_STACK__` | Business rules, auth, validation, DTO projection |
| Database | `[to confirm]` | Persistent storage (`IA-Database-Design.md`) |

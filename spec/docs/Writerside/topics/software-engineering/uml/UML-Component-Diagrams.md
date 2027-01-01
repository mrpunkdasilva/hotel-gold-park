# UML Component Diagram — Template

> **When to fill**: Optional (often covered by [C4-Component-Diagram.md](C4-Component-Diagram.md)). Use to clarify package/module boundaries across `web/`, `api/`, `mobile/`, and `@opalacorp/ametista`.

```mermaid
flowchart LR
    Web["web/ (MVVM)"] --> Ametista["@opalacorp/ametista"]
    Web --> API["api/ (Clean Architecture)"]
    API --> DB[("Database")]
```

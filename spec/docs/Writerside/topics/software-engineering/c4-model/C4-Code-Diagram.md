# C4 Level 4 — Code Diagram (Template)

> **When to fill**: Optional. Only document this level for complex, non-obvious domain logic (e.g., pricing engine, state machine, custom scheduling conflict resolver). Prefer linking directly to real code files because code overrides stale diagrams.

## Module Reference

- **Target file(s)**: `[to confirm — e.g., api/src/bookings/application/use-cases/booking.service.ts]`
- **Why this diagram exists**: `[to confirm — explain the complex invariant]`

```mermaid
classDiagram
    class ValidationStrategy {
        <<interface>>
        +validate(input) Result
    }
    class ResourceService {
        +execute(dto) ResponseDto
    }
    ResourceService --> ValidationStrategy
```

# UML Sequence Diagram — Template

> **What must be here**: Document time-ordered interactions for critical flows (authentication, checkout, booking creation, webhook processing, error recovery).

```mermaid
sequenceDiagram
    participant U as User
    participant W as Web (MVVM)
    participant A as API (Controller/Service)
    participant D as Database

    U->>W: Submit form
    W->>A: POST /api/v1/resource
    A->>D: Persist validated entity
    D-->>A: Saved row
    A-->>W: 201 { data: ResourceDto }
    W-->>U: Render success view
```

## Failure & Edge Cases to Document

- Validation error (`400 VALIDATION_ERROR`)
- Unauthenticated (`401`) / Unauthorized (`403`)
- External provider timeout or retry behavior

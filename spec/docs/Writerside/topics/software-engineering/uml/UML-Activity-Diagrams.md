# UML Activity Diagram — Template

> **When to fill**: Use when a business rule has multiple decision branches, approvals, or retries (e.g., lead qualification, order approval, cancellation window).

```mermaid
flowchart TD
    Start(["Start"]) --> Validate{"Input valid?"}
    Validate -- "No" --> Err["Return 400 VALIDATION_ERROR"]
    Validate -- "Yes" --> Process["Execute Use Case"]
    Process --> Done(["End (201 Created)"])
```

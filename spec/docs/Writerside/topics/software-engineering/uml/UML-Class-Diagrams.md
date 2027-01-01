# UML Class Diagram — Template

> **When to fill**: Optional for simple CRUD MVPs. Use when domain entities have strict invariants, value objects, or state transitions.

```mermaid
classDiagram
    class ResourceEntity {
        +string id
        +string status
        +Date createdAt
    }
    class ResourceResponseDto {
        +string id
        +string status
    }
    ResourceEntity ..> ResourceResponseDto : mapped via allowlist
```

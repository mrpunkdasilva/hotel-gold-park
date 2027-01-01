# C4 Level 1 — System Context Diagram (Template)

> **What must be here**: Show who uses **<Project Name>** (end customers, client staff/admins) and which external systems it talks to (e.g., WhatsApp, payment gateway, email provider, auth provider).

```mermaid
flowchart LR
    Customer["End Customer"] --> System["<Project Name> System"]
    Admin["Client Staff / Admin"] --> System
    System --> External["External Service (e.g., WhatsApp / Payment / Email)"]
```

## Actors & External Dependencies

| Actor / System | Type | Interaction |
| :--- | :---: | :--- |
| `[End Customer]` | Person | `[to confirm]` |
| `[Client Admin]` | Person | `[to confirm]` |
| `[External API]` | System | `[to confirm]` |

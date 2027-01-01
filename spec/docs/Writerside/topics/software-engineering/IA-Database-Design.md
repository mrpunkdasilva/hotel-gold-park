# Database Design — Template

> **How to use**: Document the database engine, entities, relationships, indexes, migrations, and LGPD retention rules for **<Project Name>**. Mark `N/A` if the MVP has no persistence layer.

## 1. Database Engine & Hosting

- **Engine**: `[to confirm — e.g., PostgreSQL / MongoDB / SQLite / N/A]`
- **ORM / Query Layer**: `[to confirm — e.g., Prisma / Drizzle / Mongoose]`
- **Related ADR**: `[to confirm — e.g., spec/architecture/adr-001-database.md]`

## 2. Entity-Relationship Diagram (ERD)

Replace with the real entities and relationships:

```mermaid
erDiagram
    CUSTOMER ||--o{ BOOKING : places
    CUSTOMER {
        string id PK
        string name
        string phone
        datetime createdAt
    }
    BOOKING {
        string id PK
        string customerId FK
        datetime scheduledAt
        string status
    }
```

## 3. Tables / Collections & Indexes

| Entity | Primary Key | Key Indexes / Unique Constraints | Notes |
| :--- | :--- | :--- | :--- |
| `[entity]` | `id` | `[to confirm — e.g., idx_customer_scheduled_at]` | `[to confirm]` |

## 4. LGPD & Data Retention Policy

- **Personal data stored**: `[to confirm — list minimal fields only]`
- **Retention & deletion rule**: `[to confirm — how user deletion / opt-out works]`
- **DTO allowlist rule**: every query response is projected through `infra/mappers/<resource>.mapper.ts` so raw rows never leave the API.

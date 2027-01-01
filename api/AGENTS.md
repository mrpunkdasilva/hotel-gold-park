# API / Backend — Local Rules (Clean Architecture)

Use this directory when the backend runs separately from `web/` (e.g., NestJS, Fastify, Express). If the project is fullstack inside `web/` (e.g., Next.js Route Handlers), apply this exact folder layout inside `web/src/app/api/<resource>/`.

- **Framework / Runtime**: [e.g., NestJS / Node.js / TypeScript — to confirm]
- **Database / ORM**: [e.g., PostgreSQL + Prisma / Drizzle / Mongoose — to confirm]
- **Architecture Blueprint**: `../spec/architecture/frontend-and-api-architecture.md`
- **Commands**: `[dev / build / typecheck / lint / test / migrate — to confirm]`

## Clean Architecture Module Layout

```text
<resource>/
├── route.ts (or controller entry)
├── application/
│   ├── controllers/<resource>.controller.ts
│   └── use-cases/<resource>.service.ts
├── domain/
│   ├── dto/<resource>-{request,response}.dto.ts
│   ├── types/<resource>.types.ts
│   └── strategies/<resource>.strategy.ts
└── infra/
    ├── mappers/<resource>.mapper.ts
    └── repositories/<resource>.repository.ts
```

## Engineering Conventions

- Flow strictly: `entry -> controller -> service -> repository` (plus `strategies/` for validation and `mapper.ts` for explicit DTO allowlists).
- Honor exact contracts in `../spec/architecture/api-contract.md` (routes, HTTP status codes, `{ data }` / `{ error: { code, message, details? } }`).
- Validate every external input at the boundary via strategies/DTOs/schemas.
- Enforce auth and authorization checks on every protected route; never trust client-supplied ownership IDs.
- Apply LGPD minimization (never return raw DB records or `password` fields) and parameterized queries only.
- Keep migrations reversible, update `.env.example`, and never commit secrets.
- Maintain unit and integration tests for services, strategies, auth guards, and error paths.

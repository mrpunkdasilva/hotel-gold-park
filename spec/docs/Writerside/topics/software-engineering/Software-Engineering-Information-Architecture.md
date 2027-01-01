# Information Architecture — Template

> **How to use**: Document how screens, navigation, and persisted data are organized for **<Project Name>**. Keep detailed design artifacts synced with `spec/design/`.

## What Must Be Documented in This Section

1. **Navigation & Sitemap**: primary user routes (`(public)/`, `(auth)/`, `(protected)/`) and role-based access boundaries.
2. **Wireframes, State Matrix & Ametista Mapping**: see [IA-Wireframes-Prototypes.md](IA-Wireframes-Prototypes.md).
3. **Database & Data Model**: see [IA-Database-Design.md](IA-Database-Design.md).

## Route Map

| Route | Group | Auth Required | Primary Goal / Story |
| :--- | :--- | :---: | :--- |
| `/` | `(public)` | No | `[to confirm — e.g., Landing page / primary CTA]` (`US-01`) |
| `/[route]` | `(protected)` | Yes | `[to confirm]` (`US-02`) |

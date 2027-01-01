# Used Technologies — Template

> **How to use**: Keep this table aligned with real manifests (`package.json`, `pubspec.yaml`, `docker-compose.yml`). Record *why* each major dependency was chosen in an ADR under `spec/architecture/`.

| Layer | Technology | Version | Purpose / Notes |
| :--- | :--- | :--- | :--- |
| Web / Frontend | `__WEB_STACK__` | `[to confirm]` | Strictly `@opalacorp/ametista` for UI |
| Mobile | `__MOBILE_STACK__` | `[to confirm]` | Remove row if not applicable |
| API / Backend | `__API_STACK__` | `[to confirm]` | Clean Architecture layout |
| Database | `[to confirm]` | `[to confirm]` | Link ADR |
| Auth | `[to confirm]` | `[to confirm]` | Link ADR |
| Testing | Vitest, RTL, `axe-core`, Playwright | `[to confirm]` | See `Testing-Strategy.md` |
| Hosting / Deploy | `[to confirm]` | — | Document rollback in `Deployment-Guide.md` |
| Documentation | JetBrains Writerside | — | Built via `.github/workflows/build-docs.yaml` |

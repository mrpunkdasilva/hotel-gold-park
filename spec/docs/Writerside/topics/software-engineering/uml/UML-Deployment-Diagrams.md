# UML Deployment Diagram — Template

> **What must be here**: Show how **<Project Name>** is deployed in production (DNS/CDN, web host, API runtime, database host, external services) before launch. Align with `Deployment-Guide.md`.

```mermaid
flowchart TD
    Client["User Browser / Mobile"] --> CDN["Edge / Hosting ([to confirm])"]
    CDN --> WebNode["Web Runtime (__WEB_STACK__)"]
    WebNode --> APINode["API Runtime (__API_STACK__)"]
    APINode --> DBNode[("Managed Database ([to confirm])")]
```

## Runtime Notes

- **Region**: `[to confirm — e.g., gru1 / South America]`
- **Secrets management**: `[to confirm — hosting environment variables]`
- **Rollback target**: `[to confirm — previous deploy / git tag]`

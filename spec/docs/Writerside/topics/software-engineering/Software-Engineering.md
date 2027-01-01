# Software Engineering Standards

This section captures the engineering artifacts used to plan, architect, and evolve Opala Consultoria products without unnecessary bureaucracy.

## What Is Mandatory vs. Optional for an MVP

To keep speed-to-cash high inside the standard MVP ticket band (`R$ 500–6,000`), apply artifacts proportionally:

| Artifact | MVP Requirement | Where It Lives |
| :--- | :---: | :--- |
| **Requirements (`US-XX`, `NF-XX`)** | Mandatory | `spec/scrum/backlog.md` + `Software-Engineering-Requirements.md` |
| **Architecture Decision Records (ADRs)** | Mandatory for key trade-offs | `spec/architecture/adr-XXX-*.md` + `Architecture-Decision-Record.md` |
| **Wireframes, State Matrix & Ametista Map** | Mandatory for `web/` | `spec/design/` + `IA-Wireframes-Prototypes.md` |
| **Database Design** | Mandatory when persistence exists | `IA-Database-Design.md` |
| **API Contract (`api-contract.md` + `openapi.yaml`)** | Mandatory when API exists | `spec/architecture/api-contract.md` + `api/openapi.yaml` |
| **C4 System Context & Container** | Recommended | `c4-model/` |
| **C4 Component/Code & UML Diagrams** | As needed for complex domains | `c4-model/` & `uml/` |

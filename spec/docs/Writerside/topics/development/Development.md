# Development Standards

This section defines how code is structured, written, reviewed, tested, and shipped across every Opala Consultoria project.

## Section Map

- **Project Structure & Setup**: [Project-Structure-Overview.md](Project-Structure-Overview.md) and [Local-Development-Setup.md](Local-Development-Setup.md)
- **Delivery Process**: [Development-Process.md](Development-Process.md) (DoR, DoD, Ametista Gap Escalation) and [Daily-Standups.md](Daily-Standups.md)
- **Git & Review**: [Git-Branching-Strategy.md](Git-Branching-Strategy.md) and [PR-Code-Review-Guidelines.md](PR-Code-Review-Guidelines.md)
- **Code Quality & Architecture**: [Code-Style-Guide.md](Code-Style-Guide.md) (MVVM + `@opalacorp/ametista`, Clean Architecture, a11y, i18n)
- **Testing**: [Testing-Strategy.md](Testing-Strategy.md) and [How-to-Write-a-Unit-Test.md](How-to-Write-a-Unit-Test.md)
- **Automation & Operations**: [CI-CD-Pipeline-Explained.md](CI-CD-Pipeline-Explained.md) and [Logging-Best-Practices.md](Logging-Best-Practices.md)

## Quick Local Gate Before Any PR

```bash
make pr-check    # Runs check-ametista + check-secrets
make test-all    # Runs available web/ and api/ automated tests
make status      # Prints current Sprint progress and blocker count
```

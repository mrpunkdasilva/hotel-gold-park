# Solo-Dev Automation Makefile — <Project Name>
# Run from inside projects/<client-slug>/ (requires `fulgur` on PATH)

FULGUR ?= fulgur

.PHONY: help status check-ametista check-secrets test-web test-api test-a11y test-e2e test-all new-feature new-api new-sprint new-adr case-study graphify graphify-update pr-check

help:
	@echo "Available targets:"
	@echo "  make status          Show Sprint & backlog status for this project"
	@echo "  make check-ametista  Enforce Ametista-only, zero <div>, and no index.tsx on web/"
	@echo "  make check-secrets   Scan project for .env leaks & hardcoded token patterns"
	@echo "  make test-web        Run Vitest suite in web/ (unit, component, integration, a11y)"
	@echo "  make test-api        Run Vitest suite in api/ (unit, integration, contract)"
	@echo "  make test-a11y       Run accessibility tests in web/"
	@echo "  make test-e2e        Run Playwright smoke E2E tests in web/"
	@echo "  make test-all        Run available unit/component/integration/a11y suites"
	@echo "  make new-feature     Scaffold MVVM feature (NAME=booking-history [TARGET=web/src/app/(protected)])"
	@echo "  make new-api         Scaffold Clean Architecture API module (NAME=booking [TARGET=web/src/app/api])"
	@echo "  make new-sprint      Create next sprint-XX.md and retro-XX.md ([GOAL=\"...\"] [DAYS=7])"
	@echo "  make new-adr         Create next numbered ADR (TITLE=\"Use PostgreSQL\" [STORY=US-01])"
	@echo "  make case-study      Generate dated case-study & 4-channel content draft"
	@echo "  make graphify        Build Graphify knowledge graph (graphify-out/)"
	@echo "  make graphify-update Incrementally update Graphify graph (graphify-out/)"
	@echo "  make pr-check        Run all automated local gates before PR/release"

status:
	@$(FULGUR) status "$(CURDIR)"

check-ametista:
	@if [ -d "web" ]; then \
		$(FULGUR) check ametista "web"; \
	else \
		echo "No web/ directory in this project; skipping Ametista check."; \
	fi

check-secrets:
	@$(FULGUR) check secrets "$(CURDIR)"

test-web:
	@if [ -f "web/package.json" ]; then \
		npm --prefix web test; \
	else \
		echo "No web/package.json yet; skipping web tests."; \
	fi

test-api:
	@if [ -f "api/package.json" ]; then \
		npm --prefix api test; \
	else \
		echo "No api/package.json yet; skipping api tests."; \
	fi

test-a11y:
	@if [ -f "web/package.json" ]; then \
		npm --prefix web run test:a11y; \
	else \
		echo "No web/package.json yet; skipping a11y tests."; \
	fi

test-e2e:
	@if [ -f "web/package.json" ]; then \
		npm --prefix web run test:e2e; \
	else \
		echo "No web/package.json yet; skipping E2E tests."; \
	fi

test-all: test-web test-api

new-feature:
	@if [ -z "$(NAME)" ]; then echo "Usage: make new-feature NAME=booking-history [TARGET=web/src/app/(protected)]"; exit 1; fi
	@$(FULGUR) new feature --target "$(or $(TARGET),web/src/app/(protected))" --name "$(NAME)"

new-api:
	@if [ -z "$(NAME)" ]; then echo "Usage: make new-api NAME=booking [TARGET=web/src/app/api] [MODE=next|generic]"; exit 1; fi
	@$(FULGUR) new api --target "$(or $(TARGET),web/src/app/api)" --name "$(NAME)" --mode "$(or $(MODE),next)"

new-sprint:
	@$(FULGUR) new sprint --project "$(CURDIR)" --goal "$(or $(GOAL),[Single sentence tied to client value])" --days "$(or $(DAYS),7)"

new-adr:
	@if [ -z "$(TITLE)" ]; then echo "Usage: make new-adr TITLE=\"Decision Title\" [STORY=US-01]"; exit 1; fi
	@$(FULGUR) new adr --project "$(CURDIR)" --title "$(TITLE)" --story "$(or $(STORY),[to confirm])"

case-study:
	@$(FULGUR) new case-study --project "$(CURDIR)"

graphify:
	@echo "Run '/graphify .' in your AI agent to generate graphify-out/ (HTML, JSON, GRAPH_REPORT.md)."

graphify-update:
	@echo "Run '/graphify . --update' in your AI agent to incrementally refresh graphify-out/."

pr-check: check-ametista check-secrets
	@echo "Automated template checks completed. Now run front-specific build/lint/test commands."

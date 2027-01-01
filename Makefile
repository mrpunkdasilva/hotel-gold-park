# Solo-Dev Automation Makefile — Hotel Gold Park
# Run from inside projects/hotel-gold-park/ (requires `fulgur` on PATH)

FULGUR ?= fulgur
WEB_FRONTS := web/linkbio web/landing web/sistema

.PHONY: help status check-ametista check-secrets test-web test-api test-a11y test-e2e test-all build-web new-feature new-api new-sprint new-adr case-study graphify graphify-update pr-check

help:
	@echo "Available targets:"
	@echo "  make status          Show Sprint & backlog status for this project"
	@echo "  make check-ametista  Enforce Ametista-only, zero <div>, and no index.tsx on all 3 web solutions"
	@echo "  make check-secrets   Scan project for .env leaks & hardcoded token patterns"
	@echo "  make test-web        Run Vitest suites across web/linkbio, web/landing, and web/sistema"
	@echo "  make test-api        Run Vitest suite in api/ (unit, integration, contract)"
	@echo "  make test-a11y       Run accessibility tests in web/sistema"
	@echo "  make test-e2e        Run Playwright smoke E2E tests in web/sistema"
	@echo "  make build-web       Build web/linkbio (Astro), web/landing (Astro), and web/sistema (Next.js)"
	@echo "  make test-all        Run available web and api test suites"
	@echo "  make pr-check        Run all automated local gates before PR/release"

status:
	@$(FULGUR) status "$(CURDIR)"

check-ametista:
	@for dir in $(WEB_FRONTS); do \
		if [ -d "$$dir" ]; then \
			$(FULGUR) check ametista "$$dir"; \
		fi; \
	done

check-secrets:
	@$(FULGUR) check secrets "$(CURDIR)"

test-web:
	@for dir in $(WEB_FRONTS); do \
		if [ -f "$$dir/package.json" ]; then \
			ASTRO_TELEMETRY_DISABLED=1 npm --prefix "$$dir" test; \
		fi; \
	done

build-web:
	@for dir in $(WEB_FRONTS); do \
		if [ -f "$$dir/package.json" ]; then \
			ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp npm --prefix "$$dir" run build; \
		fi; \
	done

test-api:
	@if [ -f "api/package.json" ]; then \
		npm --prefix api test; \
	else \
		echo "No api/package.json yet; skipping api tests."; \
	fi

test-a11y:
	@if [ -f "web/sistema/package.json" ]; then \
		npm --prefix web/sistema run test:a11y; \
	fi

test-e2e:
	@if [ -f "web/sistema/package.json" ]; then \
		npm --prefix web/sistema run test:e2e; \
	fi

test-all: test-web test-api

new-feature:
	@if [ -z "$(NAME)" ]; then echo "Usage: make new-feature NAME=booking-history [TARGET=web/sistema/src/app]"; exit 1; fi
	@$(FULGUR) new feature --target "$(or $(TARGET),web/sistema/src/app)" --name "$(NAME)"

new-api:
	@if [ -z "$(NAME)" ]; then echo "Usage: make new-api NAME=booking [TARGET=api/src/modules] [MODE=generic]"; exit 1; fi
	@$(FULGUR) new api --target "$(or $(TARGET),api/src/modules)" --name "$(NAME)" --mode "$(or $(MODE),generic)"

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
	@echo "Automated template checks completed across web/linkbio, web/landing, and web/sistema."

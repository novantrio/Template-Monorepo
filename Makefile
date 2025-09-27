# Enterprise Monorepo Makefile
# Ports and service names (override via environment if needed)
FRONTEND_PORT ?= 4300
BACKEND_PORT  ?= 8081
DB_SERVICE    ?= db

.PHONY: help install db-up db-down db-logs db-restart backend-dev backend-build backend-test frontend-dev frontend-build frontend-test dev build test ci

help:
	@echo "Usage:"
	@echo "  make install            - Install workspace dependencies (pnpm)"
	@echo "  make db-up              - Start MySQL via docker compose"
	@echo "  make db-down            - Stop all docker compose services"
	@echo "  make db-logs            - Tail logs of the MySQL service"
	@echo "  make db-restart         - Restart MySQL service"
	@echo "  make backend-dev        - Run Spring Boot backend (port $(BACKEND_PORT))"
	@echo "  make backend-dev-mamp   - Run backend with MAMP MySQL (port 8889) and Flyway disabled"
	@echo "  make backend-build      - Build backend with Gradle"
	@echo "  make backend-test       - Run backend tests"
	@echo "  make frontend-dev       - Run Angular app (uses frontend/.env if present) on port $(FRONTEND_PORT)"
	@echo "  make frontend-build     - Build Angular app (local config uses frontend/.env)"
	@echo "  make frontend-test      - Test Angular app"
	@echo "  make dev                - Run both frontend and backend concurrently"
	@echo "  make build              - Build both projects"
	@echo "  make test               - Test both projects"
	@echo "  make ci                 - CI target: install, build, and test"

install:
	pnpm install

db-up:
	docker compose up -d $(DB_SERVICE)

db-down:
	docker compose down

db-logs:
	docker compose logs -f $(DB_SERVICE)

db-restart:
	docker compose restart $(DB_SERVICE)

backend-dev:
	cd backend && ./gradlew bootRun

backend-dev-mamp:
	cd backend && export JAVA_HOME=/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home && export PATH="$$JAVA_HOME/bin:$$PATH" && FLYWAY_ENABLED=false JPA_DDL_AUTO=update JWT_SECRET="change-me-please-32-byte-minimum-key-012345" DB_HOST=127.0.0.1 DB_PORT=8889 DB_NAME=starter_db DB_USERNAME=root DB_PASSWORD=root SERVER_PORT=$(BACKEND_PORT) CORS_ORIGINS=http://localhost:$(FRONTEND_PORT) ./gradlew bootRun

backend-build:
	cd backend && ./gradlew build

backend-test:
	cd backend && ./gradlew test

frontend-dev:
	node frontend/scripts/env-to-ts.mjs && pnpm nx serve app --configuration=local --port $(FRONTEND_PORT) --proxy-config=frontend/proxy.conf.json

frontend-build:
	node frontend/scripts/env-to-ts.mjs && pnpm nx build app --configuration=local

frontend-test:
	pnpm nx test app

dev:
	pnpm run dev

build:
	pnpm run build

test:
	pnpm run test

ci: install build test
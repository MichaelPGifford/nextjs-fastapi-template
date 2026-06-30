.PHONY: install dev api test lint typecheck

install:
	npm install
	cd services/api && pip install -e ".[dev]"

dev:
	npm run dev

api:
	uvicorn app.main:app --reload --app-dir services/api

test:
	cd services/api && pytest

lint:
	npm run lint
	cd services/api && ruff check .

typecheck:
	npm run typecheck
	cd services/api && mypy app

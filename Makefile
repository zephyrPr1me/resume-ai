.PHONY: setup run dev backend frontend

setup:
	uv sync
	npm --prefix frontend ci

run: dev

dev:
	$(MAKE) --jobs=2 backend frontend

backend:
	uv run --project . --directory backend uvicorn app.main:app --reload

frontend:
	npm --prefix frontend run dev

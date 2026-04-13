.PHONY: lint format typecheck test run

lint:
	ruff check .

format:
	ruff format .

typecheck:
	mypy app

test:
	pytest

run:
	uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

migrate-up:
	alembic upgrade head

migrate-down:
	alembic downgrade -1

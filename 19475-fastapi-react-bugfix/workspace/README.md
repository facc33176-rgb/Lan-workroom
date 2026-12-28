# Stockroom

Small inventory tool: FastAPI + SQLModel (SQLite) backend, React + Vite frontend.
All data is fictional demo data (`backend/app/seed_data.json`, loaded on first start).

## Run

    ./start.sh            # API http://localhost:8000 (docs at /docs), UI http://localhost:5173

Or by hand:

    cd backend && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
    .venv/bin/python -m uvicorn app.main:app --port 8000
    cd frontend && npm ci && npx vite

`INVENTORY_DB` picks the database (default `sqlite:///./inventory.db`; `sqlite://` = in memory).

## Tests

    cd backend && .venv/bin/python -m pytest -q
    cd frontend && npx vitest run

## Layout

    backend/app/main.py              app + startup (create tables, seed)
    backend/app/db.py                engine, session dependency
    backend/app/models.py            Item, StockLog tables
    backend/app/schemas.py           request/response models (ItemCreate, ItemUpdate, ...)
    backend/app/services/inventory.py  business logic (list/create/update/adjust/logs)
    backend/app/routers/             HTTP routes: /api/items, /api/logs
    frontend/src/api/client.js       fetch wrapper
    frontend/src/hooks/useItems.js   list state, search, save, stock adjust
    frontend/src/components/         table, edit dialog (+ editDiff.js), search, activity log

## API

    GET    /api/items?q=&category=&page=&page_size=
    POST   /api/items
    GET    /api/items/{id}
    PATCH  /api/items/{id}        partial update (see TASK)
    POST   /api/items/{id}/adjust {delta, reason}
    GET    /api/logs?item_id=&limit=

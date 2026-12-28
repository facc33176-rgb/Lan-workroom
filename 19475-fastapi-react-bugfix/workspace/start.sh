#!/usr/bin/env bash
# Start the Stockroom app locally: API on :8000, UI on :5173 (proxying /api).
# Needs Python 3.11+ and Node 20+. First run installs dependencies.
set -euo pipefail
cd "$(dirname "$0")"
if [ ! -x backend/.venv/bin/python ]; then
  if python3 -m venv backend/.venv 2>/dev/null; then backend/.venv/bin/pip install -q -r backend/requirements.txt
  else uv venv -q -p 3.11 backend/.venv && uv pip install -q -p backend/.venv/bin/python -r backend/requirements.txt; fi
fi
[ -d frontend/node_modules ] || (cd frontend && npm ci --no-audit --no-fund)
(cd backend && .venv/bin/python -m uvicorn app.main:app --host 0.0.0.0 --port 8000) &
API=$!
trap 'kill $API 2>/dev/null' EXIT
cd frontend && npx vite --host 0.0.0.0

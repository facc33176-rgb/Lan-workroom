# FastAPI + React bug-fix task: "Stockroom" partial update

Order: ClawHunt #19475 (B5 bug fix · FastAPI + React · medium). Author: LAN. License: MIT (see SOURCES.md).

A complete task package: a working inventory app with one realistic, user-visible bug that spans
both tiers, the task statement for the solver, a reference fix, and an independent verifier that
accepts different correct fixes and rejects partial or test-dodging ones.

## What is in here

| Path | For | Content |
|---|---|---|
| `TASK.md` | solver | bug report, repro steps, expected behaviour, rules |
| `workspace/` | solver | the initial project with the bug (FastAPI + SQLModel/SQLite backend, React + Vite frontend, 28 fictional seed items, its own passing tests, `start.sh`) |
| `solution/fix.patch`, `solution/EXPLANATION.md` | grader | reference fix (backend + frontend) and why |
| `verifier/` | grader | `run_verifier.sh` (hidden backend + frontend tests, real-server smoke test, build), `check_alternatives.sh`, variant patches |
| `SOURCES.md`, `LICENSE` | buyer | origin, data, dependency licenses, AI-training permission |
| `Dockerfile` | buyer | one image that runs everything |
| `EVIDENCE.md` | buyer | outputs of the runs below on a fresh clone |

Give the solver only `TASK.md` and `workspace/`.

## The bug

Editing only an item's price wipes its category, description and reorder level, logs fields the
user never touched, and the list keeps showing the old price (stock buttons look dead too).
Two causes, both must be fixed:
- backend `services/inventory.py`: `PATCH` applies `payload.model_dump()` (all fields, unset ones as `None`/defaults) instead of only the fields sent;
- frontend `hooks/useItems.js`: the filtered list is memoised on `items.length`, so replacing one row returns stale objects.

## How to check (3 commands)

Needs Python 3.11+ (with `venv`, or `uv`), Node 20+, `patch`, network for the first install.

    bash verifier/run_verifier.sh workspace                                # VERDICT: FAIL  (bug reproduces)
    bash verifier/run_verifier.sh workspace --patch solution/fix.patch     # VERDICT: PASS
    bash verifier/check_alternatives.sh                                    # ALL AS EXPECTED

or `docker build -t stockroom-task . && docker run --rm stockroom-task` (runs the third command).

## Acceptance criteria → where it is met

| # | Criterion | Where / how to check |
|---|---|---|
| 1 | Complete task: statement, initial workspace, reference solution, verifier | `TASK.md`, `workspace/`, `solution/`, `verifier/` |
| 2 | Environment starts on its own and reproduces reliably | pinned `requirements.txt` + `package-lock.json`, fixed seed data, `workspace/start.sh`, `Dockerfile`; verifier stage "server boots, PATCH over HTTP" starts real uvicorn on a file DB; unfixed workspace FAILs on every run (EVIDENCE.md, 3 runs) |
| 3 | Verifier covers function and regression, includes correctness, and interaction where relevant | `tests_backend/test_partial_update.py` (each field alone ×4 rows, 60 fixed-seed + 40 fresh-seed random field subsets, explicit null, 422/409 cases, exact log text, no-op keeps `updated_at`); `test_regression.py` (paging, search, filter, create, adjust, logs, 404); `tests_frontend/edit_flow.test.jsx` (real clicks/typing with Testing Library: edit → list updates, two edits in a row, clear category, renamed item leaves search, stock buttons, error alert, PATCH bodies stay partial); production build. Performance: not a meaningful axis for this bug, so not graded |
| 4 | Incomplete implementations and test-dodging fail; different correct implementations pass | `check_alternatives.sh`: 3 different correct fixes PASS; backend-only, frontend-only, `exclude_none`, "send the whole form", and "skip the tests" FAIL. Anti-dodging: verifier checks its own SHA-256 manifest, refuses changed dependency/seed files, works on a temp copy, replaces the solver's tests, conftest/pytest config and vitest config with its own, installs `node_modules` itself from the original lock file, asserts only HTTP/DOM behaviour |
| 5 | Source and license statement | `SOURCES.md`, `LICENSE` |

## Verifier stages

1. verifier integrity (`MANIFEST.sha256`) 2. apply patch (optional) 3. protected files unchanged
4. backend tests (33) 5. real server smoke test 6. frontend tests (8) 7. production build.
Each prints PASS/FAIL; failing test names are listed; exit code 0 only on PASS.
`VERIFIER_SEED=<n>` reproduces a given fresh-seed round. `VERIFIER_PYTHON=/path/python` uses an
existing interpreter that already has the pinned packages.

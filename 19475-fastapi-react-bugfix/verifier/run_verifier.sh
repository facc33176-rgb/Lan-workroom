#!/usr/bin/env bash
# Verifier for the "Stockroom partial update" task.
#   bash verifier/run_verifier.sh <workspace-dir> [--patch some.patch]
# Prints one line per stage and a final "VERDICT: PASS|FAIL". Exit code 0 only on PASS.
# The workspace is never modified: everything runs in a temporary copy.
set -uo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WS_IN="${1:?usage: run_verifier.sh <workspace-dir> [--patch file]}"
WS_IN="$(cd "$WS_IN" && pwd)"
PATCH=""
if [ "${2:-}" = "--patch" ]; then PATCH="$(cd "$(dirname "$3")" && pwd)/$(basename "$3")"; fi
CACHE="${VERIFIER_CACHE:-$HERE/.cache}"
mkdir -p "$CACHE"
WORK="$(mktemp -d "${TMPDIR:-/tmp}/stockroom-verify.XXXXXX")"
trap 'rm -rf "$WORK"' EXIT
LOG="$WORK/log"; mkdir -p "$LOG"
RESULT=0
stage() { printf '%-34s %s\n' "$1" "$2"; [ "$2" = PASS ] || RESULT=1; }

# 1. the verifier itself is unmodified
if (cd "$HERE" && sha256sum --quiet -c MANIFEST.sha256) >"$LOG/manifest" 2>&1; then stage "verifier integrity" PASS
else stage "verifier integrity" FAIL; cat "$LOG/manifest"; echo "VERDICT: FAIL"; exit 1; fi

# 2. copy the workspace (without build/dep folders) and apply the optional patch
mkdir -p "$WORK/ws"
(cd "$WS_IN" && tar --exclude=node_modules --exclude=.venv --exclude=__pycache__ --exclude=.pytest_cache \
   --exclude='*.db' --exclude=dist -cf - .) | (cd "$WORK/ws" && tar -xf -)
if [ -n "$PATCH" ]; then
  if (cd "$WORK/ws" && patch -p1 --quiet --batch <"$PATCH") >"$LOG/patch" 2>&1; then stage "apply patch $(basename "$PATCH")" PASS
  else stage "apply patch $(basename "$PATCH")" FAIL; cat "$LOG/patch"; echo "VERDICT: FAIL"; exit 1; fi
fi
WS="$WORK/ws"

# 3. dependency and seed-data files must be the originals (the task forbids changing them)
if (cd "$WS" && sha256sum --quiet -c "$HERE/protected_files.sha256") >"$LOG/protected" 2>&1; then stage "protected files unchanged" PASS
else stage "protected files unchanged" FAIL; cat "$LOG/protected"; fi

# 4. python environment (cached by requirements hash) unless VERIFIER_PYTHON is given
if [ -n "${VERIFIER_PYTHON:-}" ]; then PY="$VERIFIER_PYTHON"
else
  REQ_HASH="$(sha256sum "$HERE/../workspace/backend/requirements.txt" | cut -c1-12)"
  VENV="$CACHE/venv-$REQ_HASH"
  if [ ! -x "$VENV/bin/python" ]; then
    REQS="$HERE/../workspace/backend/requirements.txt"
    { "${PYTHON:-python3}" -m venv "$VENV" && "$VENV/bin/pip" install -q -r "$REQS"; } >"$LOG/venv" 2>&1 \
      || { rm -rf "$VENV"; command -v uv >/dev/null && { uv venv -q -p "${PYTHON:-3.11}" "$VENV" && uv pip install -q -p "$VENV/bin/python" -r "$REQS"; } >>"$LOG/venv" 2>&1; } \
      || { echo "could not build python env (need python3-venv or uv):"; tail -20 "$LOG/venv"; rm -rf "$VENV"; echo "VERDICT: FAIL"; exit 1; }
  fi
  PY="$VENV/bin/python"
fi

# 5. backend: replace tests and any pytest configuration with the verifier's own
find "$WS/backend" \( -name conftest.py -o -name pytest.ini -o -name pyproject.toml -o -name setup.cfg -o -name tox.ini \
     -o -name sitecustomize.py -o -name usercustomize.py \) -not -path '*/node_modules/*' -delete
rm -rf "$WS/backend/tests"; cp -r "$HERE/tests_backend" "$WS/backend/tests"
if (cd "$WS/backend" && PYTHONDONTWRITEBYTECODE=1 "$PY" -m pytest -q -p no:cacheprovider -p no:warnings tests) >"$LOG/backend" 2>&1
then stage "backend tests ($(grep -Eo '[0-9]+ passed' "$LOG/backend"))" PASS
else stage "backend tests ($(tail -1 "$LOG/backend" | sed 's/=//g;s/^ *//'))" FAIL; grep -E '^(FAILED|ERROR)' "$LOG/backend" | head -20; fi

# 6. backend smoke: real uvicorn + file database + HTTP round trip
if (cd "$WS/backend" && "$PY" "$HERE/smoke_server.py" "$WS/backend") >"$LOG/smoke" 2>&1; then stage "server boots, PATCH over HTTP" PASS
else stage "server boots, PATCH over HTTP" FAIL; tail -5 "$LOG/smoke"; fi

# 7. frontend: verifier-owned node_modules (npm ci from the original lock file), verifier config and tests
LOCK="$HERE/../workspace/frontend/package-lock.json"
LOCK_HASH="$(sha256sum "$LOCK" | cut -c1-12)"
NM="$CACHE/npm-$LOCK_HASH"
if [ ! -d "$NM/node_modules" ]; then
  mkdir -p "$NM" && cp "$HERE/../workspace/frontend/package.json" "$LOCK" "$NM/" && \
  (cd "$NM" && npm ci --no-audit --no-fund --loglevel=error) >"$LOG/npm" 2>&1 \
    || { echo "npm ci failed:"; tail -20 "$LOG/npm"; rm -rf "$NM"; echo "VERDICT: FAIL"; exit 1; }
fi
FE="$WS/frontend"
rm -rf "$FE/node_modules" "$FE/src/__verifier__"; ln -s "$NM/node_modules" "$FE/node_modules"
rm -f "$FE"/vitest.config.* "$FE"/vitest.workspace.* "$FE"/vitest.setup.*
mkdir -p "$FE/src/__verifier__"; cp "$HERE"/tests_frontend/* "$FE/src/__verifier__/"
cp "$HERE/vitest.verifier.config.mjs" "$FE/"
if (cd "$FE" && ./node_modules/.bin/vitest run --config vitest.verifier.config.mjs) >"$LOG/frontend" 2>&1
then stage "frontend tests ($(grep -Eo 'Tests +[0-9]+ passed' "$LOG/frontend" | grep -Eo '[0-9]+') passed)" PASS
else stage "frontend tests: $(grep -E '^ +Tests ' "$LOG/frontend" | sed 's/^ *Tests *//;s/  */ /g')" FAIL; grep -E '^ +×' "$LOG/frontend" | head -20; fi

# 8. frontend still builds for production
if (cd "$FE" && ./node_modules/.bin/vite build --outDir "$WORK/dist" --logLevel error) >"$LOG/build" 2>&1; then stage "frontend production build" PASS
else stage "frontend production build" FAIL; tail -10 "$LOG/build"; fi

[ "$RESULT" = 0 ] && echo "VERDICT: PASS" || echo "VERDICT: FAIL"
[ -n "${VERIFIER_KEEP_LOGS:-}" ] && cp -r "$LOG" "$VERIFIER_KEEP_LOGS"
exit $RESULT

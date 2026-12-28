#!/usr/bin/env bash
# Shows the verifier separates correct from incorrect fixes:
#   pristine workspace            -> FAIL (bug reproduces)
#   solution/fix.patch            -> PASS
#   variants/correct_*.patch      -> PASS (different, independent correct fixes)
#   variants/wrong_*.patch        -> FAIL (partial fixes, wrong semantics, tampering)
set -uo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(dirname "$HERE")"
ALL_OK=0
run() { # name expected [patch]
  local name="$1" want="$2" patch="${3:-}" out got
  if [ -n "$patch" ]; then out="$(bash "$HERE/run_verifier.sh" "$ROOT/workspace" --patch "$patch" 2>&1)"
  else out="$(bash "$HERE/run_verifier.sh" "$ROOT/workspace" 2>&1)"; fi
  got="$(echo "$out" | sed -n 's/^VERDICT: //p')"
  local mark=ok; [ "$got" = "$want" ] || { mark=UNEXPECTED; ALL_OK=1; }
  printf '%-40s expected %-4s got %-4s %s\n' "$name" "$want" "$got" "$mark"
  echo "$out" | grep -E ' FAIL$' | sed 's/^/      /'
}
run "workspace (unfixed)" FAIL
run "solution/fix.patch" PASS "$ROOT/solution/fix.patch"
for p in "$HERE"/variants/correct_*.patch; do run "$(basename "$p")" PASS "$p"; done
for p in "$HERE"/variants/wrong_*.patch; do run "$(basename "$p")" FAIL "$p"; done
[ "$ALL_OK" = 0 ] && echo "ALL AS EXPECTED" || echo "SOMETHING UNEXPECTED"
exit $ALL_OK

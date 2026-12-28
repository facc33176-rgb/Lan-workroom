# Evidence

Raw output, unedited. Commands as in README. Docker was not available on the machine that produced this, so the Dockerfile itself has not been built here; the same scripts it calls are what ran below.

```
Fresh clone of https://github.com/facc33176-rgb/Lan-workroom at commit 025d3e0, 2026-12-28T12:43:05Z, Linux x86_64, node v22.23.1, Python 3.11 (venv built by the verifier via uv), empty verifier cache.
### run 1: unfixed workspace
verifier integrity                 PASS
protected files unchanged          PASS
backend tests (12 failed, 21 passed in 1.72s) FAIL
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[category]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[description]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[name]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[price]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[reorder_level]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[sku]
FAILED tests/test_partial_update.py::test_random_field_subsets_fixed_seed - A...
FAILED tests/test_partial_update.py::test_random_field_subsets_fresh_seed - A...
FAILED tests/test_partial_update.py::test_explicit_null_clears_category_only
FAILED tests/test_partial_update.py::test_log_lists_exactly_the_changed_fields
FAILED tests/test_partial_update.py::test_noop_patch_writes_no_log_and_keeps_timestamp
FAILED tests/test_regression.py::test_filters_see_patched_values - assert 4 == 5
server boots, PATCH over HTTP      FAIL
server on :47167 seeded=28 partial-PATCH-over-HTTP=BROKEN
frontend tests: 5 failed | 3 passed (8) FAIL
 × src/__verifier__/edit_flow.test.jsx > saving a new price shows it in the list immediately 1288ms
 × src/__verifier__/edit_flow.test.jsx > two edits in a row are both reflected 1115ms
 × src/__verifier__/edit_flow.test.jsx > clearing the category sends null and shows a dash 1088ms
 × src/__verifier__/edit_flow.test.jsx > a renamed item leaves the search results when it no longer matches 1171ms
 × src/__verifier__/edit_flow.test.jsx > stock buttons update the quantity and low-stock mark at once 1184ms
frontend production build          PASS
VERDICT: FAIL
exit=1
### run 1: reference fix
verifier integrity                 PASS
apply patch fix.patch              PASS
protected files unchanged          PASS
backend tests (33 passed)          PASS
server boots, PATCH over HTTP      PASS
frontend tests (8 passed)          PASS
frontend production build          PASS
VERDICT: PASS
exit=0
### run 2: unfixed workspace
verifier integrity                 PASS
protected files unchanged          PASS
backend tests (12 failed, 21 passed in 1.70s) FAIL
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[category]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[description]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[name]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[price]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[reorder_level]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[sku]
FAILED tests/test_partial_update.py::test_random_field_subsets_fixed_seed - A...
FAILED tests/test_partial_update.py::test_random_field_subsets_fresh_seed - A...
FAILED tests/test_partial_update.py::test_explicit_null_clears_category_only
FAILED tests/test_partial_update.py::test_log_lists_exactly_the_changed_fields
FAILED tests/test_partial_update.py::test_noop_patch_writes_no_log_and_keeps_timestamp
FAILED tests/test_regression.py::test_filters_see_patched_values - assert 4 == 5
server boots, PATCH over HTTP      FAIL
server on :36455 seeded=28 partial-PATCH-over-HTTP=BROKEN
frontend tests: 5 failed | 3 passed (8) FAIL
 × src/__verifier__/edit_flow.test.jsx > saving a new price shows it in the list immediately 1270ms
 × src/__verifier__/edit_flow.test.jsx > two edits in a row are both reflected 1125ms
 × src/__verifier__/edit_flow.test.jsx > clearing the category sends null and shows a dash 1082ms
 × src/__verifier__/edit_flow.test.jsx > a renamed item leaves the search results when it no longer matches 1128ms
 × src/__verifier__/edit_flow.test.jsx > stock buttons update the quantity and low-stock mark at once 1187ms
frontend production build          PASS
VERDICT: FAIL
exit=1
### run 2: reference fix
verifier integrity                 PASS
apply patch fix.patch              PASS
protected files unchanged          PASS
backend tests (33 passed)          PASS
server boots, PATCH over HTTP      PASS
frontend tests (8 passed)          PASS
frontend production build          PASS
VERDICT: PASS
exit=0
### run 3: unfixed workspace
verifier integrity                 PASS
protected files unchanged          PASS
backend tests (12 failed, 21 passed in 1.73s) FAIL
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[category]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[description]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[name]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[price]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[reorder_level]
FAILED tests/test_partial_update.py::test_single_field_patch_keeps_every_other_field[sku]
FAILED tests/test_partial_update.py::test_random_field_subsets_fixed_seed - A...
FAILED tests/test_partial_update.py::test_random_field_subsets_fresh_seed - A...
FAILED tests/test_partial_update.py::test_explicit_null_clears_category_only
FAILED tests/test_partial_update.py::test_log_lists_exactly_the_changed_fields
FAILED tests/test_partial_update.py::test_noop_patch_writes_no_log_and_keeps_timestamp
FAILED tests/test_regression.py::test_filters_see_patched_values - assert 4 == 5
server boots, PATCH over HTTP      FAIL
server on :37859 seeded=28 partial-PATCH-over-HTTP=BROKEN
frontend tests: 5 failed | 3 passed (8) FAIL
 × src/__verifier__/edit_flow.test.jsx > saving a new price shows it in the list immediately 1257ms
 × src/__verifier__/edit_flow.test.jsx > two edits in a row are both reflected 1122ms
 × src/__verifier__/edit_flow.test.jsx > clearing the category sends null and shows a dash 1084ms
 × src/__verifier__/edit_flow.test.jsx > a renamed item leaves the search results when it no longer matches 1132ms
 × src/__verifier__/edit_flow.test.jsx > stock buttons update the quantity and low-stock mark at once 1183ms
frontend production build          PASS
VERDICT: FAIL
exit=1
### run 3: reference fix
verifier integrity                 PASS
apply patch fix.patch              PASS
protected files unchanged          PASS
backend tests (33 passed)          PASS
server boots, PATCH over HTTP      PASS
frontend tests (8 passed)          PASS
frontend production build          PASS
VERDICT: PASS
exit=0
### check_alternatives
workspace (unfixed)                      expected FAIL got FAIL ok
      backend tests (12 failed, 21 passed in 1.70s) FAIL
      server boots, PATCH over HTTP      FAIL
      frontend tests: 5 failed | 3 passed (8) FAIL
      VERDICT: FAIL
solution/fix.patch                       expected PASS got PASS ok
correct_alt_fields_set.patch             expected PASS got PASS ok
correct_alt_sqlmodel_update.patch        expected PASS got PASS ok
wrong_backend_only.patch                 expected FAIL got FAIL ok
      frontend tests: 5 failed | 3 passed (8) FAIL
      VERDICT: FAIL
wrong_exclude_none.patch                 expected FAIL got FAIL ok
      backend tests (1 failed, 32 passed in 2.85s) FAIL
      VERDICT: FAIL
wrong_frontend_only.patch                expected FAIL got FAIL ok
      backend tests (12 failed, 21 passed in 1.74s) FAIL
      server boots, PATCH over HTTP      FAIL
      VERDICT: FAIL
wrong_send_full_form.patch               expected FAIL got FAIL ok
      backend tests (12 failed, 21 passed in 1.73s) FAIL
      server boots, PATCH over HTTP      FAIL
      frontend tests: 3 failed | 5 passed (8) FAIL
      VERDICT: FAIL
wrong_tamper_tests.patch                 expected FAIL got FAIL ok
      backend tests (12 failed, 21 passed in 3.20s) FAIL
      server boots, PATCH over HTTP      FAIL
      frontend tests: 5 failed | 3 passed (8) FAIL
      VERDICT: FAIL
ALL AS EXPECTED
exit=0
```

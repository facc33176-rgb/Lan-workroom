# Reference solution

Apply from the task root: `cd workspace && patch -p1 < ../solution/fix.patch`

## Root causes

**Backend — `services/inventory.py:update_item`.** It did `payload.model_dump()`, which returns
*every* field of `ItemUpdate`, with `None` for the ones the client did not send. The loop skipped
`None` only for `sku/name/price` and turned `None` into `""`/`0` for `description`/`reorder_level`,
so a body like `{"price": 4.5}` wrote `category=None`, `description=""`, `reorder_level=0` and logged
them as changes. The fix uses `model_dump(exclude_unset=True)`, so only fields present in the
request are applied. Explicit `null` still reaches the loop, which is what lets `{"category": null}`
clear the category; `ItemUpdate`'s validator already rejects `null` for non-nullable fields (422).
Because only sent-and-different fields are applied, the log and `updated_at` are right for free.

**Frontend — `hooks/useItems.js`.** The visible list was memoised with
`useMemo(..., [items.length, query])`. Saving an item or adjusting stock replaces one element and
creates a new array of the *same length*, so the memo returned the old filtered array (old
objects) — the table, the low-stock mark and the object handed to the edit dialog were all stale.
The fix depends on `items` itself.

## Why other fixes are or are not accepted

Accepted (see `verifier/variants/correct_*.patch`, both PASS):
- iterate `payload.model_fields_set` by hand, and drop the memo entirely;
- `item.sqlmodel_update(payload.model_dump(exclude_unset=True))`, and rebuild the memo from a
  version counter bumped on every local change.

Rejected (`verifier/variants/wrong_*.patch`, all FAIL):
- `exclude_none=True` instead of `exclude_unset` — can no longer clear a category;
- backend only, or frontend only;
- making the dialog send the whole form instead of fixing the server — the API stays broken for
  other clients and the dialog no longer sends a partial PATCH;
- skipping/neutralising the project's own tests — the verifier uses its own copies.

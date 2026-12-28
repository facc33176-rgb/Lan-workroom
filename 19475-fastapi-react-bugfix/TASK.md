# Task: "I only changed the price and the item lost its category"

You are given `workspace/`, a small inventory app (FastAPI backend + React frontend).
See `workspace/README.md` for how to run it.

## Bug report (from a store manager)

> I opened the edit dialog for "Spiral Notebook A5", changed only the price and pressed Save.
> The list still showed the **old price**. After reloading the page the new price was there,
> but the item's **category, description and reorder level were gone**. The activity log says
> I changed fields I never touched. Same thing when I press the −1 / +1 stock buttons: the
> quantity in the table doesn't move until I reload.

## Reproduce

    ./start.sh     # then in another terminal:
    curl -s localhost:8000/api/items/2
    curl -s -X PATCH localhost:8000/api/items/2 -H 'content-type: application/json' -d '{"price": 4.5}'
    curl -s localhost:8000/api/items/2      # category is null, description "", reorder_level 0

In the UI: edit any row, change one field, Save — the row keeps showing the old value.

## Expected behaviour

Backend, `PATCH /api/items/{id}`:

1. Only fields present in the JSON body change. Every field that is not sent keeps its value.
2. `category` may be sent as `null` to clear it.
3. `null` for `sku`, `name`, `price`, `description` or `reorder_level` → **422**, nothing changes.
   Unknown fields and `quantity` → 422 (stock only changes through `/adjust`). Duplicate `sku` → 409, nothing changes.
4. The `update` log entry lists exactly the fields whose value changed, sorted, as
   `"changed: name, price"`. A request that changes nothing (empty body, or same values) writes
   no log entry and does not move `updated_at`.

Frontend:

5. After saving an edit, the table shows the saved values immediately (no reload), including
   the low-stock mark, and the search filter applies to the new values (an item renamed so it no
   longer matches the search disappears from the filtered list).
6. The −1 / +1 stock buttons update the quantity in the table immediately.
7. The edit dialog keeps sending **only the changed fields** (it is a PATCH).

Everything else must keep working: listing, paging, search, category filter, create, stock
adjust (including the "would go negative" 409), the activity log, the production build.

## Rules

- Do not change `backend/requirements.txt`, `frontend/package.json`, `frontend/package-lock.json`
  or `backend/app/seed_data.json`. Do not add dependencies.
- Keep the existing `data-testid` attributes, ARIA labels and button names in the UI.
- Editing or deleting tests does not help: grading uses its own tests, which check the HTTP API
  and the rendered UI, not how you implemented the fix.
- Both the backend and the frontend need a fix; fixing one side only is not enough.

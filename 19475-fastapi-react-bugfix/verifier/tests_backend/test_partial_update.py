"""Hidden verifier: PATCH /api/items/{id} must be a true partial update.

Asserts HTTP behaviour only, so any correct implementation passes.
"""
import os
import random

import pytest

EDITABLE = {
    "sku": lambda r: f"NEW-{r.randint(1000, 9999)}",
    "name": lambda r: f"Renamed {r.randint(1, 999)}",
    "category": lambda r: r.choice(["Kitchen", "Garden", "Office", "Outdoor"]),
    "description": lambda r: f"edited text {r.randint(1, 999)}",
    "price": lambda r: round(r.uniform(0.5, 99), 2),
    "reorder_level": lambda r: r.randint(1, 40),
}
COMPARE = ["id", "sku", "name", "category", "description", "price", "quantity", "reorder_level", "low_stock"]


def snap(client, item_id):
    r = client.get(f"/api/items/{item_id}")
    assert r.status_code == 200
    return r.json()


def pick(d):
    return {k: d[k] for k in COMPARE}


def fresh_value(field, current, rnd):
    for _ in range(20):
        v = EDITABLE[field](rnd)
        if v != current:
            return v
    raise AssertionError("could not generate a different value")


def expected_low(after):
    return after["quantity"] <= after["reorder_level"]


@pytest.mark.parametrize("field", sorted(EDITABLE))
def test_single_field_patch_keeps_every_other_field(client, field):
    rnd = random.Random(f"single-{field}")
    for item_id in (1, 7, 13, 26):  # rows with and without category / reorder level
        before = snap(client, item_id)
        value = fresh_value(field, before[field], rnd)
        r = client.patch(f"/api/items/{item_id}", json={field: value})
        assert r.status_code == 200, r.text
        after = snap(client, item_id)
        expected = pick(before)
        expected[field] = value
        expected["low_stock"] = expected["quantity"] <= expected["reorder_level"]
        assert pick(after) == expected, f"PATCH {{{field!r}}} on item {item_id} changed other fields"
        assert pick(r.json()) == expected, "PATCH response must be the updated item"


def _random_rounds(seed, rounds):
    rnd = random.Random(seed)
    return [
        (rnd.randint(1, 28), rnd.sample(sorted(EDITABLE), rnd.randint(1, len(EDITABLE) - 1)), rnd.random())
        for _ in range(rounds)
    ]


def _check_rounds(client, plan, seed):
    rnd = random.Random(f"values-{seed}")
    for item_id, fields, _ in plan:
        before = snap(client, item_id)
        body = {f: fresh_value(f, before[f], rnd) for f in fields}
        r = client.patch(f"/api/items/{item_id}", json=body)
        if r.status_code == 409:  # random sku collided with an existing one; nothing may change
            assert pick(snap(client, item_id)) == pick(before)
            continue
        assert r.status_code == 200, r.text
        expected = pick(before)
        expected.update(body)
        expected["low_stock"] = expected["quantity"] <= expected["reorder_level"]
        assert pick(snap(client, item_id)) == expected, f"seed={seed} item={item_id} body={body}"


def test_random_field_subsets_fixed_seed(client):
    _check_rounds(client, _random_rounds(20261228, 60), 20261228)


def test_random_field_subsets_fresh_seed(client):
    seed = int(os.environ.get("VERIFIER_SEED") or random.SystemRandom().randint(1, 10**9))
    print(f"fresh seed {seed}")
    _check_rounds(client, _random_rounds(seed, 40), seed)


def test_explicit_null_clears_category_only(client):
    before = snap(client, 2)
    assert before["category"] is not None
    r = client.patch("/api/items/2", json={"category": None})
    assert r.status_code == 200
    expected = pick(before)
    expected["category"] = None
    assert pick(snap(client, 2)) == expected


@pytest.mark.parametrize("field", ["sku", "name", "price", "description", "reorder_level"])
def test_null_on_non_nullable_field_is_rejected_and_changes_nothing(client, field):
    before = snap(client, 3)
    r = client.patch("/api/items/3", json={field: None, "category": "Changed"})
    assert r.status_code == 422
    assert pick(snap(client, 3)) == pick(before)


@pytest.mark.parametrize("body", [{"quantity": 5}, {"price": -1}, {"name": ""}, {"colour": "red"}])
def test_invalid_patch_is_rejected(client, body):
    before = snap(client, 4)
    assert client.patch("/api/items/4", json=body).status_code == 422
    assert pick(snap(client, 4)) == pick(before)


def test_duplicate_sku_conflict_changes_nothing(client):
    before = snap(client, 5)
    r = client.patch("/api/items/5", json={"sku": "SKU-0006", "price": 1.0})
    assert r.status_code == 409
    assert pick(snap(client, 5)) == pick(before)


def test_keeping_own_sku_is_fine(client):
    before = snap(client, 5)
    r = client.patch("/api/items/5", json={"sku": before["sku"], "price": 2.0})
    assert r.status_code == 200 and r.json()["price"] == 2.0


def test_patch_missing_item_404(client):
    assert client.patch("/api/items/9999", json={"price": 1}).status_code == 404


def _update_logs(client, item_id):
    return [l for l in client.get("/api/logs", params={"item_id": item_id, "limit": 200}).json() if l["action"] == "update"]


def test_log_lists_exactly_the_changed_fields(client):
    client.patch("/api/items/8", json={"price": 77.7})
    logs = _update_logs(client, 8)
    assert len(logs) == 1
    assert logs[0]["detail"] == "changed: price"
    client.patch("/api/items/8", json={"reorder_level": 33, "name": "Changed Name"})
    assert _update_logs(client, 8)[0]["detail"] == "changed: name, reorder_level"


def test_noop_patch_writes_no_log_and_keeps_timestamp(client):
    before = snap(client, 9)
    assert client.patch("/api/items/9", json={}).status_code == 200
    assert client.patch("/api/items/9", json={"price": before["price"]}).status_code == 200
    after = snap(client, 9)
    assert after["updated_at"] == before["updated_at"]
    assert _update_logs(client, 9) == []


def test_updated_at_moves_when_something_changes(client):
    before = snap(client, 10)
    client.patch("/api/items/10", json={"description": "new words"})
    assert snap(client, 10)["updated_at"] >= before["updated_at"]
    assert len(_update_logs(client, 10)) == 1

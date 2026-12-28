"""Existing project tests. They describe behaviour that already works."""


def test_health(client):
    assert client.get("/api/health").json() == {"ok": True}


def test_seeded_list_paginates(client):
    r = client.get("/api/items", params={"page": 2, "page_size": 10}).json()
    assert r["total"] == 28
    assert [i["sku"] for i in r["items"]][0] == "SKU-0011"


def test_create_and_duplicate_sku(client):
    body = {"sku": "NEW-1", "name": "Thing", "price": 3.5}
    r = client.post("/api/items", json=body)
    assert r.status_code == 201 and r.json()["quantity"] == 0
    assert client.post("/api/items", json=body).status_code == 409


def test_adjust_stock_and_log(client):
    r = client.post("/api/items/1/adjust", json={"delta": -1, "reason": "sold"})
    assert r.status_code == 200
    logs = client.get("/api/logs", params={"item_id": 1}).json()
    assert logs[0]["action"] == "adjust"


def test_patch_name(client):
    r = client.patch("/api/items/2", json={"name": "Renamed"})
    assert r.status_code == 200 and r.json()["name"] == "Renamed"

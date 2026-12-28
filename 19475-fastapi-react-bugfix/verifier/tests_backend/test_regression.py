"""Hidden verifier: behaviour that worked before the fix must keep working."""


def test_health(client):
    assert client.get("/api/health").json() == {"ok": True}


def test_list_pagination_and_total(client):
    p1 = client.get("/api/items", params={"page": 1, "page_size": 10}).json()
    p3 = client.get("/api/items", params={"page": 3, "page_size": 10}).json()
    assert p1["total"] == 28 and len(p1["items"]) == 10 and len(p3["items"]) == 8
    assert [i["id"] for i in p1["items"]] == list(range(1, 11))


def test_search_and_category_filter(client):
    r = client.get("/api/items", params={"q": "GLOVES"}).json()
    assert [i["name"] for i in r["items"]] == ["Garden Gloves M"]
    r = client.get("/api/items", params={"q": "sku-001"}).json()
    assert r["total"] == 10
    r = client.get("/api/items", params={"category": "Tools"}).json()
    assert r["total"] == 5 and all(i["category"] == "Tools" for i in r["items"])


def test_filters_see_patched_values(client):
    client.patch("/api/items/1", json={"name": "Zebra Pen"})
    assert client.get("/api/items", params={"q": "zebra"}).json()["total"] == 1
    assert client.get("/api/items", params={"category": "Stationery"}).json()["total"] == 5


def test_create_validation_and_conflict(client):
    ok = client.post("/api/items", json={"sku": "N-1", "name": "New", "price": 2, "category": "Toys"})
    assert ok.status_code == 201
    body = ok.json()
    assert body["quantity"] == 0 and body["description"] == "" and body["low_stock"] is True
    assert client.post("/api/items", json={"sku": "N-1", "name": "Again", "price": 2}).status_code == 409
    assert client.post("/api/items", json={"sku": "N-2", "name": "Bad", "price": -2}).status_code == 422
    assert client.get("/api/items").json()["total"] == 29


def test_adjust_stock(client):
    before = client.get("/api/items/1").json()
    r = client.post("/api/items/1/adjust", json={"delta": 5, "reason": "restock"})
    assert r.status_code == 200 and r.json()["quantity"] == before["quantity"] + 5
    r = client.post("/api/items/1/adjust", json={"delta": -(before["quantity"] + 6), "reason": "oops"})
    assert r.status_code == 409
    assert client.get("/api/items/1").json()["quantity"] == before["quantity"] + 5
    assert client.post("/api/items/999/adjust", json={"delta": 1, "reason": "x"}).status_code == 404


def test_adjust_then_patch_keeps_quantity(client):
    client.post("/api/items/6/adjust", json={"delta": 7, "reason": "restock"})
    q = client.get("/api/items/6").json()["quantity"]
    client.patch("/api/items/6", json={"price": 5.55})
    assert client.get("/api/items/6").json()["quantity"] == q


def test_logs_order_and_filter(client):
    client.post("/api/items/2/adjust", json={"delta": 1, "reason": "a"})
    client.patch("/api/items/2", json={"price": 9.0})
    logs = client.get("/api/logs", params={"item_id": 2}).json()
    assert [l["action"] for l in logs[:3]] == ["update", "adjust", "create"]
    assert all(l["item_id"] == 2 for l in logs)


def test_get_missing_404(client):
    assert client.get("/api/items/12345").status_code == 404

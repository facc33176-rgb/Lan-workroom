"""Start the real backend with uvicorn on a free port and talk to it over HTTP.

Proves the environment boots from a file database and that a partial PATCH
round-trips through the real server (not only through TestClient).
"""
import json, os, socket, subprocess, sys, tempfile, time, urllib.request

backend = sys.argv[1]
with socket.socket() as s:
    s.bind(("127.0.0.1", 0))
    port = s.getsockname()[1]
db = os.path.join(tempfile.mkdtemp(prefix="smoke-"), "inventory.db")
env = dict(os.environ, INVENTORY_DB=f"sqlite:///{db}")
proc = subprocess.Popen(
    [sys.executable, "-m", "uvicorn", "app.main:app", "--port", str(port), "--log-level", "warning"],
    cwd=backend, env=env,
)
base = f"http://127.0.0.1:{port}"


def call(method, path, body=None):
    req = urllib.request.Request(base + path, method=method, data=json.dumps(body).encode() if body is not None else None,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=5) as r:
        return json.loads(r.read())


ok = False
try:
    for _ in range(100):
        try:
            if call("GET", "/api/health") == {"ok": True}:
                break
        except Exception:
            time.sleep(0.1)
    else:
        raise SystemExit("server did not start")
    before = call("GET", "/api/items/3")
    after = call("PATCH", "/api/items/3", {"price": 1.23})
    again = call("GET", "/api/items/3")
    keep = ["sku", "name", "category", "description", "quantity", "reorder_level"]
    ok = after["price"] == 1.23 and all(before[k] == again[k] for k in keep) and again["price"] == 1.23
    print(f"server on :{port} seeded={call('GET', '/api/items')['total']} partial-PATCH-over-HTTP={'ok' if ok else 'BROKEN'}")
finally:
    proc.terminate()
    proc.wait(timeout=10)
sys.exit(0 if ok else 1)

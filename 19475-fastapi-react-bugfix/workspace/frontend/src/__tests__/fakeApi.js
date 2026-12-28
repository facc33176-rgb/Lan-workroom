// In-memory stand-in for the FastAPI backend, installed as global.fetch in tests.
// It implements the documented API contract (partial PATCH, adjust, logs).
export function makeItems() {
  return [
    { id: 1, sku: 'SKU-0001', name: 'Gel Pen Blue', category: 'Stationery', description: 'pen', price: 1.5, quantity: 40, reorder_level: 10 },
    { id: 2, sku: 'SKU-0002', name: 'Spiral Notebook A5', category: 'Stationery', description: 'notebook', price: 3.25, quantity: 12, reorder_level: 5 },
    { id: 3, sku: 'SKU-0003', name: 'Watering Can 5L', category: 'Garden', description: 'can', price: 14, quantity: 3, reorder_level: 5 },
    { id: 4, sku: 'SKU-0004', name: 'Tape Measure 5m', category: 'Tools', description: 'tape', price: 7.8, quantity: 0, reorder_level: 0 },
  ]
}

function read(it) {
  return { ...it, low_stock: it.quantity <= it.reorder_level, updated_at: '2026-01-01T00:00:00Z' }
}

export function installFakeApi(items = makeItems()) {
  const db = new Map(items.map((it) => [it.id, { ...it }]))
  const logs = []
  const calls = []
  const json = (status, body) =>
    Promise.resolve({ ok: status < 300, status, statusText: String(status), json: () => Promise.resolve(body) })

  globalThis.fetch = (url, opts = {}) => {
    const method = opts.method || 'GET'
    const body = opts.body ? JSON.parse(opts.body) : undefined
    calls.push({ method, url, body })
    const path = url.split('?')[0]
    let m
    if (method === 'GET' && path === '/api/items') {
      const rows = [...db.values()].sort((a, b) => a.id - b.id).map(read)
      return json(200, { items: rows, total: rows.length, page: 1, page_size: 100 })
    }
    if (method === 'GET' && path === '/api/logs') return json(200, [...logs].reverse())
    if ((m = path.match(/^\/api\/items\/(\d+)$/)) && method === 'PATCH') {
      const it = db.get(Number(m[1]))
      if (!it) return json(404, { detail: 'item not found' })
      Object.assign(it, body)
      logs.push({ id: logs.length + 1, item_id: it.id, action: 'update', detail: 'changed: ' + Object.keys(body).join(', ') })
      return json(200, read(it))
    }
    if ((m = path.match(/^\/api\/items\/(\d+)\/adjust$/)) && method === 'POST') {
      const it = db.get(Number(m[1]))
      if (it.quantity + body.delta < 0) return json(409, { detail: 'stock would go negative' })
      it.quantity += body.delta
      logs.push({ id: logs.length + 1, item_id: it.id, action: 'adjust', detail: String(body.delta) })
      return json(200, read(it))
    }
    return json(404, { detail: 'no route' })
  }
  return { db, calls }
}

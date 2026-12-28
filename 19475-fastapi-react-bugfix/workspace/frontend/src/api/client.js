// Thin wrapper over the FastAPI backend. All functions throw on non-2xx.
const BASE = '/api'

async function request(path, options = {}) {
  const res = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    let detail = res.statusText
    try {
      const body = await res.json()
      detail = typeof body.detail === 'string' ? body.detail : JSON.stringify(body.detail)
    } catch {
      /* keep statusText */
    }
    throw new Error(`${res.status}: ${detail}`)
  }
  return res.json()
}

export function listItems({ page = 1, pageSize = 100 } = {}) {
  return request(`/items?page=${page}&page_size=${pageSize}`)
}

export function updateItem(id, patch) {
  return request(`/items/${id}`, { method: 'PATCH', body: JSON.stringify(patch) })
}

export function adjustStock(id, delta, reason) {
  return request(`/items/${id}/adjust`, { method: 'POST', body: JSON.stringify({ delta, reason }) })
}

export function listLogs(limit = 10) {
  return request(`/logs?limit=${limit}`)
}

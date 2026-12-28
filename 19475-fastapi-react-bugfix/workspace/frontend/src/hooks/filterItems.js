// Client-side search used by the list. Matches name or SKU, case-insensitive,
// and keeps the server order (by id).
export function filterItems(items, query) {
  const q = query.trim().toLowerCase()
  if (!q) return items
  return items.filter(
    (it) => it.name.toLowerCase().includes(q) || it.sku.toLowerCase().includes(q),
  )
}

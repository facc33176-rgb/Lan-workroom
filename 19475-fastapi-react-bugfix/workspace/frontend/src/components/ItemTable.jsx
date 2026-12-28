function money(n) {
  return n.toFixed(2)
}

export default function ItemTable({ items, onEdit, onAdjust }) {
  if (items.length === 0) return <p data-testid="empty">No items.</p>
  return (
    <table>
      <thead>
        <tr>
          <th>SKU</th>
          <th>Name</th>
          <th>Category</th>
          <th>Price</th>
          <th>Qty</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {items.map((it) => (
          <tr key={it.id} data-testid={`item-row-${it.id}`}>
            <td>{it.sku}</td>
            <td data-testid={`name-${it.id}`}>{it.name}</td>
            <td data-testid={`category-${it.id}`}>{it.category ?? '—'}</td>
            <td data-testid={`price-${it.id}`}>{money(it.price)}</td>
            <td data-testid={`qty-${it.id}`} className={it.low_stock ? 'low' : undefined}>
              {it.quantity}
            </td>
            <td>
              <button onClick={() => onEdit(it)} aria-label={`edit ${it.sku}`}>
                Edit
              </button>{' '}
              <button onClick={() => onAdjust(it, -1)} aria-label={`sell one ${it.sku}`}>
                −1
              </button>{' '}
              <button onClick={() => onAdjust(it, 1)} aria-label={`restock one ${it.sku}`}>
                +1
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

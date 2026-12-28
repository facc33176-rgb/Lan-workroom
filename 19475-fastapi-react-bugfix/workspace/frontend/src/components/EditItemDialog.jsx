import { useState } from 'react'
import { buildPatch } from './editDiff.js'

export default function EditItemDialog({ item, onSave, onClose }) {
  const [form, setForm] = useState({
    name: item.name,
    category: item.category ?? '',
    description: item.description,
    price: String(item.price),
    reorder_level: String(item.reorder_level),
  })
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  async function submit(e) {
    e.preventDefault()
    const patch = buildPatch(item, form)
    if (Object.keys(patch).length === 0) return onClose()
    setSaving(true)
    try {
      await onSave(item.id, patch)
      onClose()
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <div className="dialog" role="dialog" aria-label={`edit ${item.sku}`}>
      <form onSubmit={submit}>
        <h3>Edit {item.sku}</h3>
        <label>
          Name <input aria-label="name" value={form.name} onChange={set('name')} />
        </label>
        <label>
          Category <input aria-label="category" value={form.category} onChange={set('category')} />
        </label>
        <label>
          Price{' '}
          <input aria-label="price" type="number" step="0.01" min="0" value={form.price} onChange={set('price')} />
        </label>
        <label>
          Reorder level{' '}
          <input
            aria-label="reorder level"
            type="number"
            min="0"
            value={form.reorder_level}
            onChange={set('reorder_level')}
          />
        </label>
        <label>
          Description <textarea aria-label="description" value={form.description} onChange={set('description')} />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <div>
          <button type="submit" disabled={saving}>
            Save
          </button>{' '}
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

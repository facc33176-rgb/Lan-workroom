import { useCallback, useEffect, useMemo, useState } from 'react'
import * as api from '../api/client.js'
import { filterItems } from './filterItems.js'

export function useItems() {
  const [items, setItems] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [logVersion, setLogVersion] = useState(0)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const page = await api.listItems()
      setItems(page.items)
      setError(null)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  // Filtering 100 rows on every keystroke showed up in the profiler, so it is memoised.
  const visible = useMemo(() => filterItems(items, query), [items.length, query])

  const replaceItem = useCallback((updated) => {
    setItems((prev) => prev.map((it) => (it.id === updated.id ? updated : it)))
    setLogVersion((v) => v + 1)
  }, [])

  const saveItem = useCallback(
    async (id, patch) => {
      const updated = await api.updateItem(id, patch)
      replaceItem(updated)
      return updated
    },
    [replaceItem],
  )

  const adjust = useCallback(
    async (id, delta, reason) => {
      const updated = await api.adjustStock(id, delta, reason)
      replaceItem(updated)
      return updated
    },
    [replaceItem],
  )

  return { items, visible, query, setQuery, loading, error, saveItem, adjust, reload: load, logVersion }
}

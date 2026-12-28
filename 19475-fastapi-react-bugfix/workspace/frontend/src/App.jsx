import { useState } from 'react'
import { useItems } from './hooks/useItems.js'
import SearchBar from './components/SearchBar.jsx'
import ItemTable from './components/ItemTable.jsx'
import EditItemDialog from './components/EditItemDialog.jsx'
import LogPanel from './components/LogPanel.jsx'

export default function App() {
  const { visible, query, setQuery, loading, error, saveItem, adjust, logVersion } = useItems()
  const [editing, setEditing] = useState(null)
  const [notice, setNotice] = useState(null)

  async function onAdjust(item, delta) {
    try {
      await adjust(item.id, delta, delta < 0 ? 'sold' : 'restock')
      setNotice(null)
    } catch (e) {
      setNotice(e.message)
    }
  }

  return (
    <main>
      <h1>Stockroom</h1>
      <SearchBar value={query} onChange={setQuery} />
      {notice && <p className="error" role="alert">{notice}</p>}
      {error && <p className="error">Could not load items: {error}</p>}
      {loading ? <p>Loading…</p> : <ItemTable items={visible} onEdit={setEditing} onAdjust={onAdjust} />}
      {editing && <EditItemDialog item={editing} onSave={saveItem} onClose={() => setEditing(null)} />}
      <LogPanel version={logVersion} />
    </main>
  )
}

import { useEffect, useState } from 'react'
import { listLogs } from '../api/client.js'

export default function LogPanel({ version }) {
  const [logs, setLogs] = useState([])
  useEffect(() => {
    let alive = true
    listLogs(8)
      .then((rows) => alive && setLogs(rows))
      .catch(() => alive && setLogs([]))
    return () => {
      alive = false
    }
  }, [version])
  return (
    <section className="logs">
      <h4>Recent activity</h4>
      <ul data-testid="logs">
        {logs.map((l) => (
          <li key={l.id}>
            #{l.item_id} {l.action}: {l.detail}
          </li>
        ))}
      </ul>
    </section>
  )
}

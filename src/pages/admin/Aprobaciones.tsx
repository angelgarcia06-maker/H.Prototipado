import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRightIcon } from '../../components/Icons'
import { useAppStore } from '../../store'
import type { EstadoSolicitud } from '../../types'
import { formatCurrency, formatDate } from '../../utils'

const ESTADOS: Array<'Todos' | EstadoSolicitud> = ['Todos', 'Pendiente', 'Aprobado', 'Rechazado']

function statusClass(estado: string) {
  return `status-badge status-${estado.toLowerCase()}`
}

export default function Aprobaciones() {
  const navigate = useNavigate()
  const { state } = useAppStore()
  const [estado, setEstado] = useState<'Todos' | EstadoSolicitud>('Pendiente')

  const filtered = useMemo(() => {
    const items = state.solicitudes.filter((s) => estado === 'Todos' || s.estado === estado)
    return items.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
  }, [state.solicitudes, estado])

  return (
    <div>
      <h1 className="page-title">Aprobaciones</h1>

      <div className="filters" aria-label="Filtros">
        {ESTADOS.map((e) => (
          <button
            key={e}
            type="button"
            className={`filter-chip ${estado === e ? 'active' : ''}`}
            onClick={() => setEstado(e)}
          >
            {e}
          </button>
        ))}
      </div>

      <div className="request-list">
        {filtered.length === 0 && <div className="empty-state"><p>No hay solicitudes para este filtro.</p></div>}
        {filtered.map((s) => (
          <button key={s.id} type="button" className="request-card request-card-btn" onClick={() => navigate(`/admin/aprobaciones/${s.id}`)}>
            <div className="request-main">
              <div className="request-top">
                <span className="request-category">{s.userName}</span>
                <span className={statusClass(s.estado)}>{s.estado}</span>
              </div>
              <p className="request-meta">{s.categoria} · {formatDate(s.fecha)}</p>
              <p className="request-meta">{s.motivo}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span className="request-amount">{formatCurrency(s.monto)}</span>
              <ChevronRightIcon className="request-chevron" />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

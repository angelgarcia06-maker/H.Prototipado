import { useMemo, useState } from 'react'
import { useAppStore } from '../../store'
import type { EstadoSolicitud } from '../../types'
import { dayKey, formatCurrency, formatDate, formatDayGroup } from '../../utils'

const ESTADOS: EstadoSolicitud[] = ['Pendiente', 'Aprobado', 'Rechazado']

function statusClass(estado: string) {
  return `status-badge status-${estado.toLowerCase()}`
}

export default function MisSolicitudes() {
  const { currentUser, state, categorias } = useAppStore()
  const [categoria, setCategoria] = useState('Todas')
  const [estado, setEstado] = useState<'Todos' | EstadoSolicitud>('Todos')
  const [orden, setOrden] = useState<'recientes' | 'antiguas'>('recientes')

  const mySolicitudes = useMemo(
    () => state.solicitudes.filter((s) => s.userId === currentUser?.id),
    [state.solicitudes, currentUser?.id],
  )

  const filtered = useMemo(() => {
    const items = mySolicitudes.filter((s) => {
      if (categoria !== 'Todas' && s.categoria !== categoria) return false
      if (estado !== 'Todos' && s.estado !== estado) return false
      return true
    })
    items.sort((a, b) => {
      const diff = new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
      return orden === 'recientes' ? diff : -diff
    })
    return items
  }, [mySolicitudes, categoria, estado, orden])

  const groups = useMemo(() => {
    const map = new Map<string, { label: string; items: typeof filtered }>()
    for (const item of filtered) {
      const key = dayKey(item.fecha)
      const existing = map.get(key)
      if (existing) existing.items.push(item)
      else map.set(key, { label: formatDayGroup(item.fecha), items: [item] })
    }
    return Array.from(map.values())
  }, [filtered])

  const hasFilters = categoria !== 'Todas' || estado !== 'Todos' || orden !== 'recientes'

  return (
    <div>
      <h1 className="page-title">Mis Solicitudes</h1>

      <div className="filters" aria-label="Filtros">
        <button
          type="button"
          className={`filter-chip ${!hasFilters ? 'active' : ''}`}
          onClick={() => { setCategoria('Todas'); setEstado('Todos'); setOrden('recientes') }}
        >
          Todos
        </button>

        <label className={`filter-chip ${categoria !== 'Todas' ? 'active' : ''}`}>
          <span>Categoría</span>
          <select className="filter-select" aria-label="Filtrar por categoría" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            <option value="Todas">Todas</option>
            {categorias.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>

        <label className={`filter-chip ${estado !== 'Todos' ? 'active' : ''}`}>
          <span>Estado</span>
          <select className="filter-select" aria-label="Filtrar por estado" value={estado} onChange={(e) => setEstado(e.target.value as 'Todos' | EstadoSolicitud)}>
            <option value="Todos">Todos</option>
            {ESTADOS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>

        <label className={`filter-chip ${orden !== 'recientes' ? 'active' : ''}`}>
          <span>Fecha</span>
          <select className="filter-select" aria-label="Ordenar por fecha" value={orden} onChange={(e) => setOrden(e.target.value as 'recientes' | 'antiguas')}>
            <option value="recientes">Más recientes</option>
            <option value="antiguas">Más antiguas</option>
          </select>
        </label>
      </div>

      {groups.length === 0 ? (
        <div className="empty-state">
          <p>No hay solicitudes para los filtros seleccionados.</p>
        </div>
      ) : (
        groups.map((group) => (
          <section key={group.label} className="day-group" aria-label={group.label}>
            <h2 className="day-title">{group.label}</h2>
            {group.items.map((s) => (
              <article key={s.id} className="history-card">
                <div className="history-top">
                  <div>
                    <p className="history-cat">{s.categoria}</p>
                    <p className="history-motivo">{s.motivo}</p>
                  </div>
                  <span className="history-amount">{formatCurrency(s.monto)}</span>
                </div>
                <div className="history-bottom">
                  <span>{formatDate(s.fecha)}</span>
                  <span className={statusClass(s.estado)}>{s.estado}</span>
                </div>
                {s.estado === 'Rechazado' && s.motivoRechazo && (
                  <div className="rejection-reason" role="note">
                    <strong>Motivo de rechazo:</strong> {s.motivoRechazo}
                  </div>
                )}
              </article>
            ))}
          </section>
        ))
      )}
    </div>
  )
}

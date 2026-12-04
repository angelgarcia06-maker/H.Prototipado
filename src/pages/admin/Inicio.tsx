import { useNavigate } from 'react-router-dom'
import { ChevronRightIcon } from '../../components/Icons'
import { useAppStore } from '../../store'
import { formatCurrency } from '../../utils'

function statusClass(estado: string) {
  return `status-badge status-${estado.toLowerCase()}`
}

export default function AdminInicio() {
  const navigate = useNavigate()
  const { currentUser, state } = useAppStore()
  const firstName = currentUser?.name.split(/\s+/)[0] ?? 'Admin'

  const pendientes = state.solicitudes.filter((s) => s.estado === 'Pendiente')
  const aprobadas = state.solicitudes.filter((s) => s.estado === 'Aprobado')
  const totalAprobado = aprobadas.reduce((sum, s) => sum + s.monto, 0)
  const recientes = [...state.solicitudes].sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()).slice(0, 4)

  return (
    <div>
      <section className="greeting">
        <h1>Hola, {firstName}</h1>
        <p>Panel de administración de CajaChica</p>
      </section>

      <section className="summary-grid" aria-label="Resumen">
        <article className="summary-card">
          <p className="summary-label">Pendientes</p>
          <p className="summary-value">{pendientes.length}</p>
        </article>
        <article className="summary-card">
          <p className="summary-label">Total aprobado</p>
          <p className="summary-value expense">{formatCurrency(totalAprobado)}</p>
        </article>
      </section>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Solicitudes recientes</h2>
          <button type="button" className="link-btn" onClick={() => navigate('/admin/aprobaciones')}>
            Ver aprobaciones
          </button>
        </div>

        <div className="request-list">
          {recientes.map((s) => (
            <button key={s.id} type="button" className="request-card request-card-btn" onClick={() => navigate(`/admin/aprobaciones/${s.id}`)}>
              <div className="request-main">
                <div className="request-top">
                  <span className="request-category">{s.userName}</span>
                  <span className={statusClass(s.estado)}>{s.estado}</span>
                </div>
                <p className="request-meta">{s.categoria} · {s.motivo}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span className="request-amount">{formatCurrency(s.monto)}</span>
                <ChevronRightIcon className="request-chevron" />
              </div>
            </button>
          ))}
          {recientes.length === 0 && <div className="empty-state"><p>No hay solicitudes.</p></div>}
        </div>
      </section>
    </div>
  )
}

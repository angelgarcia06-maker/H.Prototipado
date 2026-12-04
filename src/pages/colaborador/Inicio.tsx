import { useNavigate } from 'react-router-dom'
import { ChevronRightIcon } from '../../components/Icons'
import { useAppStore } from '../../store'
import { formatCurrency } from '../../utils'

function statusClass(estado: string) {
  return `status-badge status-${estado.toLowerCase()}`
}

export default function Inicio() {
  const navigate = useNavigate()
  const { currentUser, state } = useAppStore()

  const mySolicitudes = state.solicitudes.filter((s) => s.userId === currentUser?.id)
  const recientes = [...mySolicitudes]
    .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
    .slice(0, 3)

  const gastosMes = mySolicitudes
    .filter((s) => s.estado === 'Aprobado')
    .reduce((sum, s) => sum + s.monto, 0)
  const saldo = Math.max(0, 450 - gastosMes)

  const firstName = currentUser?.name.split(/\s+/)[0] ?? 'Usuario'

  return (
    <div>
      <section className="greeting">
        <h1>Hola, {firstName}</h1>
        <p>Bienvenido de vuelta a CajaChica</p>
      </section>

      <section className="summary-grid" aria-label="Resumen">
        <article className="summary-card">
          <p className="summary-label">Saldo disponible</p>
          <p className="summary-value">{formatCurrency(saldo)}</p>
        </article>
        <article className="summary-card">
          <p className="summary-label">Gastos del mes</p>
          <p className="summary-value expense">{formatCurrency(gastosMes)}</p>
        </article>
      </section>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Solicitudes recientes</h2>
          <button type="button" className="link-btn" onClick={() => navigate('/mis-solicitudes')}>
            Todos mis gastos
          </button>
        </div>

        <div className="request-list">
          {recientes.map((s) => (
            <article key={s.id} className="request-card">
              <div className="request-main">
                <div className="request-top">
                  <span className="request-category">{s.categoria}</span>
                  <span className={statusClass(s.estado)}>{s.estado}</span>
                </div>
                <p className="request-meta">{s.motivo}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span className="request-amount">{formatCurrency(s.monto)}</span>
                <ChevronRightIcon className="request-chevron" />
              </div>
            </article>
          ))}
          {recientes.length === 0 && (
            <div className="empty-state"><p>No hay solicitudes recientes.</p></div>
          )}
        </div>
      </section>
    </div>
  )
}

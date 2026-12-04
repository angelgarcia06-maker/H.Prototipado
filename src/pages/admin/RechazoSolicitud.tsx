import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeftIcon } from '../../components/Icons'
import { useAppStore } from '../../store'
import { formatCurrency } from '../../utils'

export default function RechazoSolicitud() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { state, rejectSolicitud } = useAppStore()
  const solicitud = state.solicitudes.find((s) => s.id === id)
  const [motivo, setMotivo] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!solicitud) {
    return (
      <div>
        <button type="button" className="back-btn" onClick={() => navigate('/admin/aprobaciones')}><ChevronLeftIcon /> Volver</button>
        <div className="empty-state"><p>Solicitud no encontrada.</p></div>
      </div>
    )
  }

  const handleReject = async () => {
    const reason = motivo.trim()
    if (!reason) { setError('Ingresa un motivo de rechazo.'); return }
    setError('')
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 300))
    const result = rejectSolicitud(solicitud.id, reason)
    setSubmitting(false)
    if (!result.ok) { setError(result.error); return }
    navigate(`/admin/aprobaciones/${solicitud.id}`, { replace: true })
  }

  return (
    <div>
      <button type="button" className="back-btn" onClick={() => navigate(`/admin/aprobaciones/${solicitud.id}`)}>
        <ChevronLeftIcon /> Volver al detalle
      </button>

      <h1 className="page-title">Rechazo con motivo</h1>

      <section className="detail-card">
        <div className="detail-row"><span className="detail-label">Colaborador</span><span className="detail-value">{solicitud.userName}</span></div>
        <div className="detail-row"><span className="detail-label">Categoría</span><span className="detail-value">{solicitud.categoria}</span></div>
        <div className="detail-row"><span className="detail-label">Monto</span><span className="detail-value detail-amount">{formatCurrency(solicitud.monto)}</span></div>
        <div className="detail-row detail-row-block"><span className="detail-label">Descripción</span><p className="detail-value">{solicitud.motivo}</p></div>
      </section>

      {solicitud.estado !== 'Pendiente' ? (
        <div className="form-feedback" role="status">Esta solicitud ya fue procesada: {solicitud.estado}.</div>
      ) : (
        <section className="form-card">
          <div className="field">
            <label htmlFor="motivo-rechazo-page">Motivo de rechazo</label>
            <textarea
              id="motivo-rechazo-page"
              className={`textarea ${error ? 'error' : ''}`}
              value={motivo}
              onChange={(e) => { setMotivo(e.target.value); if (error) setError('') }}
              placeholder="Describe el motivo del rechazo"
              aria-invalid={!!error}
              aria-describedby={error ? 'motivo-rechazo-page-error' : undefined}
            />
            {error && <p className="error-msg" id="motivo-rechazo-page-error" role="alert">{error}</p>}
          </div>
          <div className="sheet-actions">
            <button type="button" className="btn-secondary" disabled={submitting} onClick={() => navigate(`/admin/aprobaciones/${solicitud.id}`)}>Cancelar</button>
            <button type="button" className="btn-reject-solid" disabled={submitting} onClick={handleReject}>
              {submitting ? 'Rechazando…' : 'Confirmar rechazo'}
            </button>
          </div>
        </section>
      )}
    </div>
  )
}

import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeftIcon } from '../../components/Icons'
import { useAppStore } from '../../store'
import { formatCurrency, formatDate } from '../../utils'

function statusClass(estado: string) {
  return `status-badge status-${estado.toLowerCase()}`
}

export default function DetalleSolicitud() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { state, approveSolicitud, rejectSolicitud } = useAppStore()
  const solicitud = state.solicitudes.find((s) => s.id === id)

  const [rejectOpen, setRejectOpen] = useState(false)
  const [motivo, setMotivo] = useState('')
  const [motivoError, setMotivoError] = useState('')
  const [feedback, setFeedback] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!solicitud) {
    return (
      <div>
        <button type="button" className="back-btn" onClick={() => navigate('/admin/aprobaciones')}>
          <ChevronLeftIcon /> Volver
        </button>
        <div className="empty-state"><p>Solicitud no encontrada.</p></div>
      </div>
    )
  }

  const handleApprove = async () => {
    setFeedback('')
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 300))
    const result = approveSolicitud(solicitud.id)
    setSubmitting(false)
    if (!result.ok) { setFeedback(result.error); return }
    setFeedback('Solicitud aprobada correctamente.')
  }

  const handleReject = async () => {
    const reason = motivo.trim()
    if (!reason) { setMotivoError('Ingresa un motivo de rechazo.'); return }
    setMotivoError('')
    setFeedback('')
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 300))
    const result = rejectSolicitud(solicitud.id, reason)
    setSubmitting(false)
    if (!result.ok) { setFeedback(result.error); return }
    setRejectOpen(false)
    setMotivo('')
    setFeedback('Solicitud rechazada correctamente.')
  }

  return (
    <div>
      <button type="button" className="back-btn" onClick={() => navigate('/admin/aprobaciones')}>
        <ChevronLeftIcon /> Volver
      </button>

      <h1 className="page-title">Detalle de solicitud</h1>

      {feedback && <div className="form-success" role="status">{feedback}</div>}

      <section className="detail-card">
        <div className="detail-row">
          <span className="detail-label">Colaborador</span>
          <span className="detail-value">{solicitud.userName}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">CategorÃ­a</span>
          <span className="detail-value">{solicitud.categoria}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Monto</span>
          <span className="detail-value detail-amount">{formatCurrency(solicitud.monto)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Fecha</span>
          <span className="detail-value">{formatDate(solicitud.fecha)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Estado</span>
          <span className={statusClass(solicitud.estado)}>{solicitud.estado}</span>
        </div>
        <div className="detail-row detail-row-block">
          <span className="detail-label">DescripciÃ³n / Motivo</span>
          <p className="detail-value">{solicitud.motivo}</p>
        </div>
        <div className="detail-row detail-row-block">
          <span className="detail-label">Sustento</span>
          <p className="detail-value">{solicitud.sustentoNombre}</p>
        </div>
        {solicitud.motivoRechazo && (
          <div className="detail-row detail-row-block">
            <span className="detail-label">Motivo de rechazo</span>
            <p className="detail-value rejection-text">{solicitud.motivoRechazo}</p>
          </div>
        )}
        {solicitud.decisionBy && (
          <div className="detail-row">
            <span className="detail-label">DecisiÃ³n por</span>
            <span className="detail-value">{solicitud.decisionBy}</span>
          </div>
        )}
      </section>

      {solicitud.estado === 'Pendiente' && (
        <div className="detail-actions">
          <button type="button" className="btn-approve" disabled={submitting} onClick={handleApprove}>
            {submitting && !rejectOpen ? 'Procesandoâ€¦' : 'Aprobar'}
          </button>
          <button type="button" className="btn-reject" disabled={submitting} onClick={() => navigate(`/admin/aprobaciones/${solicitud.id}/rechazo`)}>
            Rechazar
          </button>
        </div>
      )}

      {rejectOpen && solicitud.estado === 'Pendiente' && (
        <div className="sheet-overlay" role="dialog" aria-modal="true" aria-label="Rechazar solicitud">
          <div className="sheet">
            <div className="sheet-handle" aria-hidden="true" />
            <div className="sheet-body sheet-body-left">
              <h2 className="sheet-title">Rechazo con motivo</h2>
              <p className="sheet-text" style={{ marginBottom: 16 }}>Indica el motivo por el cual se rechaza la solicitud de {solicitud.userName}.</p>
              <div className="field">
                <label htmlFor="motivo-rechazo">Motivo de rechazo</label>
                <textarea
                  id="motivo-rechazo"
                  className={`textarea ${motivoError ? 'error' : ''}`}
                  value={motivo}
                  onChange={(e) => { setMotivo(e.target.value); if (motivoError) setMotivoError('') }}
                  placeholder="Describe el motivo del rechazo"
                  aria-invalid={!!motivoError}
                  aria-describedby={motivoError ? 'motivo-rechazo-error' : undefined}
                />
                {motivoError && <p className="error-msg" id="motivo-rechazo-error" role="alert">{motivoError}</p>}
              </div>
              <div className="sheet-actions">
                <button type="button" className="btn-secondary" disabled={submitting} onClick={() => { setRejectOpen(false); setMotivoError('') }}>Cancelar</button>
                <button type="button" className="btn-reject-solid" disabled={submitting} onClick={handleReject}>
                  {submitting ? 'Rechazandoâ€¦' : 'Confirmar rechazo'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}


import { useState, type FormEvent } from 'react'
import { useAppStore } from '../../store'
import { formatCurrency } from '../../utils'

interface CajaForm { nombre: string; responsable: string; saldo: string; estado: 'Activa' | 'Cerrada' }
const emptyForm: CajaForm = { nombre: '', responsable: '', saldo: '', estado: 'Activa' }

export default function Cajas() {
  const { state, addCaja, updateCaja } = useAppStore()
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<CajaForm>(emptyForm)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [feedback, setFeedback] = useState('')
  const [confirm, setConfirm] = useState('')

  const openNew = () => { setEditingId(null); setForm(emptyForm); setErrors({}); setConfirm(''); setOpen(true) }
  const openEdit = (id: string) => {
    const c = state.cajas.find((x) => x.id === id)
    if (!c) return
    setEditingId(id)
    setForm({ nombre: c.nombre, responsable: c.responsable, saldo: c.saldo.toFixed(2), estado: c.estado })
    setErrors({})
    setConfirm('')
    setOpen(true)
  }

  const validate = () => {
    const next: Record<string, string> = {}
    if (!form.nombre.trim()) next.nombre = 'Ingresa el nombre de la caja.'
    if (!form.responsable.trim()) next.responsable = 'Ingresa el responsable.'
    const saldo = Number(form.saldo.replace(',', '.'))
    if (!form.saldo.trim() || !Number.isFinite(saldo) || saldo < 0) next.saldo = 'Ingresa un saldo válido.'
    return next
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setConfirm('')
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return
    const saldo = Number(form.saldo.replace(',', '.'))
    const result = editingId
      ? updateCaja(editingId, { nombre: form.nombre, responsable: form.responsable, saldo, estado: form.estado })
      : addCaja({ nombre: form.nombre, responsable: form.responsable, saldo })
    if (!result.ok) { setErrors({ general: result.error }); return }
    setOpen(false)
    setFeedback(editingId ? 'Caja actualizada correctamente.' : 'Caja creada correctamente.')
    setTimeout(() => setFeedback(''), 2500)
  }

  return (
    <div>
      <div className="section-header">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Cajas</h1>
        <button type="button" className="link-btn" onClick={openNew}>Nueva caja</button>
      </div>
      <p className="page-subtitle">Administra las cajas chicas y sus responsables. (Función inferida del módulo Cajas en Figma; verificar con diseño.)</p>

      {feedback && <div className="form-success" role="status">{feedback}</div>}

      <div className="request-list">
        {state.cajas.map((c) => (
          <button key={c.id} type="button" className="request-card request-card-btn" onClick={() => openEdit(c.id)}>
            <div className="request-main">
              <div className="request-top">
                <span className="request-category">{c.nombre}</span>
                <span className={`status-badge ${c.estado === 'Activa' ? 'status-aprobado' : 'status-rechazado'}`}>{c.estado}</span>
              </div>
              <p className="request-meta">Responsable: {c.responsable}</p>
            </div>
            <span className="request-amount">{formatCurrency(c.saldo)}</span>
          </button>
        ))}
        {state.cajas.length === 0 && <div className="empty-state"><p>No hay cajas registradas.</p></div>}
      </div>

      {open && (
        <div className="sheet-overlay" role="dialog" aria-modal="true" aria-label={editingId ? 'Editar caja' : 'Nueva caja'}>
          <div className="sheet">
            <div className="sheet-handle" aria-hidden="true" />
            <div className="sheet-body sheet-body-left">
              <h2 className="sheet-title">{editingId ? 'Editar caja' : 'Nueva caja'}</h2>
              {errors.general && <div className="form-feedback" role="alert">{errors.general}</div>}
              {confirm && <div className="form-success" role="status">{confirm}</div>}
              <form onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="caja-nombre">Nombre</label>
                  <input id="caja-nombre" className={`input ${errors.nombre ? 'error' : ''}`} value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
                  {errors.nombre && <p className="error-msg" role="alert">{errors.nombre}</p>}
                </div>
                <div className="field">
                  <label htmlFor="caja-resp">Responsable</label>
                  <input id="caja-resp" className={`input ${errors.responsable ? 'error' : ''}`} value={form.responsable} onChange={(e) => setForm({ ...form, responsable: e.target.value })} />
                  {errors.responsable && <p className="error-msg" role="alert">{errors.responsable}</p>}
                </div>
                <div className="field">
                  <label htmlFor="caja-saldo">Saldo (S/)</label>
                  <input id="caja-saldo" className={`input ${errors.saldo ? 'error' : ''}`} inputMode="decimal" value={form.saldo} onChange={(e) => setForm({ ...form, saldo: e.target.value })} />
                  {errors.saldo && <p className="error-msg" role="alert">{errors.saldo}</p>}
                </div>
                {editingId && (
                  <div className="field">
                    <label htmlFor="caja-estado">Estado</label>
                    <select id="caja-estado" className="select" value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value as 'Activa' | 'Cerrada' })}>
                      <option value="Activa">Activa</option>
                      <option value="Cerrada">Cerrada</option>
                    </select>
                  </div>
                )}
                <div className="sheet-actions">
                  <button type="button" className="btn-secondary" onClick={() => setOpen(false)}>Cancelar</button>
                  <button type="submit" className="submit-btn" style={{ width: 'auto', flex: 1 }}>Guardar</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

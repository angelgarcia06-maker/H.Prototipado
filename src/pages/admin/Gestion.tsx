import { useState, type FormEvent } from 'react'
import { useAppStore } from '../../store'

interface GestionForm { tipo: 'Categoria' | 'Area'; nombre: string; descripcion: string; activa: boolean }
const emptyForm: GestionForm = { tipo: 'Categoria', nombre: '', descripcion: '', activa: true }

export default function Gestion() {
  const { state, addGestion, updateGestion } = useAppStore()
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<GestionForm>(emptyForm)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [feedback, setFeedback] = useState('')
  const [filter, setFilter] = useState<'Todos' | 'Categoria' | 'Area'>('Todos')

  const filtered = state.gestion.filter((g) => filter === 'Todos' || g.tipo === filter)

  const openNew = () => { setEditingId(null); setForm(emptyForm); setErrors({}); setOpen(true) }
  const openEdit = (id: string) => {
    const g = state.gestion.find((x) => x.id === id)
    if (!g) return
    setEditingId(id)
    setForm({ tipo: g.tipo, nombre: g.nombre, descripcion: g.descripcion, activa: g.activa })
    setErrors({})
    setOpen(true)
  }

  const validate = () => {
    const next: Record<string, string> = {}
    if (!form.nombre.trim()) next.nombre = 'Ingresa un nombre.'
    if (!form.descripcion.trim()) next.descripcion = 'Ingresa una descripción.'
    return next
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return
    const result = editingId
      ? updateGestion(editingId, { nombre: form.nombre, descripcion: form.descripcion, activa: form.activa })
      : addGestion({ tipo: form.tipo, nombre: form.nombre, descripcion: form.descripcion })
    if (!result.ok) { setErrors({ general: result.error }); return }
    setOpen(false)
    setFeedback(editingId ? 'Elemento actualizado correctamente.' : 'Elemento creado correctamente.')
    setTimeout(() => setFeedback(''), 2500)
  }

  return (
    <div>
      <div className="section-header">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Gestión</h1>
        <button type="button" className="link-btn" onClick={openNew}>Nuevo</button>
      </div>
      <p className="page-subtitle">Administra categorías y áreas del sistema. (Función inferida del módulo Gestión en Figma; verificar con diseño.)</p>

      {feedback && <div className="form-success" role="status">{feedback}</div>}

      <div className="filters" aria-label="Filtros">
        {(['Todos', 'Categoria', 'Area'] as const).map((f) => (
          <button key={f} type="button" className={`filter-chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f === 'Categoria' ? 'Categorías' : f === 'Area' ? 'Áreas' : 'Todos'}
          </button>
        ))}
      </div>

      <div className="request-list">
        {filtered.map((g) => (
          <button key={g.id} type="button" className="request-card request-card-btn" onClick={() => openEdit(g.id)}>
            <div className="request-main">
              <div className="request-top">
                <span className="request-category">{g.nombre}</span>
                <span className={`status-badge ${g.activa ? 'status-aprobado' : 'status-rechazado'}`}>{g.activa ? 'Activa' : 'Inactiva'}</span>
              </div>
              <p className="request-meta">{g.tipo} · {g.descripcion}</p>
            </div>
          </button>
        ))}
        {filtered.length === 0 && <div className="empty-state"><p>No hay elementos de gestión.</p></div>}
      </div>

      {open && (
        <div className="sheet-overlay" role="dialog" aria-modal="true" aria-label={editingId ? 'Editar elemento' : 'Nuevo elemento'}>
          <div className="sheet">
            <div className="sheet-handle" aria-hidden="true" />
            <div className="sheet-body sheet-body-left">
              <h2 className="sheet-title">{editingId ? 'Editar elemento' : 'Nuevo elemento'}</h2>
              {errors.general && <div className="form-feedback" role="alert">{errors.general}</div>}
              <form onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="g-tipo">Tipo</label>
                  <select id="g-tipo" className="select" value={form.tipo} disabled={!!editingId} onChange={(e) => setForm({ ...form, tipo: e.target.value as 'Categoria' | 'Area' })}>
                    <option value="Categoria">Categoría</option>
                    <option value="Area">Área</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="g-nombre">Nombre</label>
                  <input id="g-nombre" className={`input ${errors.nombre ? 'error' : ''}`} value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
                  {errors.nombre && <p className="error-msg" role="alert">{errors.nombre}</p>}
                </div>
                <div className="field">
                  <label htmlFor="g-desc">Descripción</label>
                  <textarea id="g-desc" className={`textarea ${errors.descripcion ? 'error' : ''}`} value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
                  {errors.descripcion && <p className="error-msg" role="alert">{errors.descripcion}</p>}
                </div>
                {editingId && (
                  <div className="field">
                    <label className="check-row">
                      <input type="checkbox" checked={form.activa} onChange={(e) => setForm({ ...form, activa: e.target.checked })} />
                      <span>Elemento activo</span>
                    </label>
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

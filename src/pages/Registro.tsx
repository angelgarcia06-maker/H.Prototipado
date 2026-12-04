import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAppStore } from '../store'

interface Errors { name?: string; email?: string; password?: string; confirm?: string; general?: string }

export default function Registro() {
  const { register } = useAppStore()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  const validate = (): Errors => {
    const next: Errors = {}
    if (!name.trim()) next.name = 'Ingresa tu nombre.'
    if (!email.trim()) next.email = 'Ingresa tu correo.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Ingresa un correo válido.'
    if (!password) next.password = 'Ingresa una contraseña.'
    else if (password.length < 6) next.password = 'La contraseña debe tener al menos 6 caracteres.'
    if (confirm !== password) next.confirm = 'Las contraseñas no coinciden.'
    return next
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSubmitting(true)
    setTimeout(() => {
      const result = register({ name, email, password })
      setSubmitting(false)
      if (!result.ok) {
        setErrors({ general: result.error })
        return
      }
      setDone(true)
      setTimeout(() => navigate('/login'), 900)
    }, 300)
  }

  return (
    <div className="auth-screen">
      <div className="auth-hero">
        <div className="auth-brand">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span className="brand-name">CajaChica</span>
        </div>
        <h1 className="auth-title">Crear cuenta</h1>
        <p className="auth-subtitle">Regístrate como colaborador para enviar solicitudes.</p>
      </div>

      <form className="form-card auth-card" onSubmit={handleSubmit} noValidate>
        {errors.general && <div className="form-feedback" role="alert">{errors.general}</div>}
        {done && <div className="form-success" role="status">Cuenta creada correctamente. Redirigiendo al inicio de sesión…</div>}

        <div className="field">
          <label htmlFor="reg-name">Nombre completo</label>
          <input id="reg-name" className={`input ${errors.name ? 'error' : ''}`} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} />
          {errors.name && <p className="error-msg" role="alert">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="reg-email">Correo</label>
          <input id="reg-email" className={`input ${errors.email ? 'error' : ''}`} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} />
          {errors.email && <p className="error-msg" role="alert">{errors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor="reg-password">Contraseña</label>
          <input id="reg-password" className={`input ${errors.password ? 'error' : ''}`} type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={!!errors.password} />
          {errors.password && <p className="error-msg" role="alert">{errors.password}</p>}
        </div>

        <div className="field">
          <label htmlFor="reg-confirm">Confirmar contraseña</label>
          <input id="reg-confirm" className={`input ${errors.confirm ? 'error' : ''}`} type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} aria-invalid={!!errors.confirm} />
          {errors.confirm && <p className="error-msg" role="alert">{errors.confirm}</p>}
        </div>

        <button type="submit" className="submit-btn" disabled={submitting || done}>
          {submitting ? 'Creando cuenta…' : 'Registrarse'}
        </button>

        <p className="auth-switch">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </form>
    </div>
  )
}

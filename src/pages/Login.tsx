import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAppStore } from '../store'

export default function Login() {
  const { login } = useAppStore()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password) {
      setError('Ingresa tu correo y contraseña.')
      return
    }
    setSubmitting(true)
    // Small delay for UX consistency
    setTimeout(() => {
      const result = login(email, password)
      setSubmitting(false)
      if (!result.ok) {
        setError(result.error)
        return
      }
      navigate('/')
    }, 300)
  }

  return (
    <div className="auth-screen">
      <div className="auth-hero">
        <div className="auth-brand">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span className="brand-name">CajaChica</span>
        </div>
        <h1 className="auth-title">Iniciar sesión</h1>
        <p className="auth-subtitle">Gestiona tus solicitudes de gastos de forma simple.</p>
      </div>

      <form className="form-card auth-card" onSubmit={handleSubmit} noValidate>
        {error && <div className="form-feedback" role="alert">{error}</div>}

        <div className="field">
          <label htmlFor="login-email">Correo</label>
          <input
            id="login-email"
            className="input"
            type="email"
            autoComplete="email"
            placeholder="correo@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="login-password">Contraseña</label>
          <input
            id="login-password"
            className="input"
            type="password"
            autoComplete="current-password"
            placeholder="Tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="submit-btn" disabled={submitting}>
          {submitting ? 'Ingresando…' : 'Ingresar'}
        </button>

        <p className="auth-switch">
          ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
        </p>
      </form>

      <div className="demo-accounts" aria-label="Cuentas de demostración">
        <p className="demo-accounts-title">Cuentas demo</p>
        <p><strong>Colaborador:</strong> colaborador@cajachica.pe / colab123</p>
        <p><strong>Administrador:</strong> admin@cajachica.pe / admin123</p>
      </div>
    </div>
  )
}

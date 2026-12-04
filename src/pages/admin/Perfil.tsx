import { useNavigate } from 'react-router-dom'
import { LogOutIcon } from '../../components/Icons'
import { useAppStore } from '../../store'

export default function AdminPerfil() {
  const { currentUser, logout } = useAppStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (!currentUser) return null

  return (
    <div>
      <h1 className="page-title">Perfil</h1>

      <section className="profile-card">
        <div className="profile-avatar admin" aria-hidden="true">{currentUser.initials}</div>
        <h2 className="profile-name">{currentUser.name}</h2>
        <p className="profile-email">{currentUser.email}</p>
        <span className="role-pill admin">Administrador</span>
      </section>

      <section className="profile-section">
        <div className="profile-row">
          <span className="profile-row-label">Rol</span>
          <span className="profile-row-value">Administrador</span>
        </div>
        <div className="profile-row">
          <span className="profile-row-label">Correo</span>
          <span className="profile-row-value">{currentUser.email}</span>
        </div>
      </section>

      <button type="button" className="logout-btn" onClick={handleLogout}>
        <LogOutIcon />
        <span>Cerrar sesión</span>
      </button>
    </div>
  )
}

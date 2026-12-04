import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { BellIcon, HomeIcon, ListIcon, PlusCircleIcon } from './Icons'
import { useAppStore } from '../store'

const navItems = [
  { to: '/', label: 'Inicio', icon: HomeIcon },
  { to: '/solicitar', label: 'Solicitar', icon: PlusCircleIcon },
  { to: '/mis-solicitudes', label: 'Mis Solicitudes', icon: ListIcon },
]

export default function CollaboratorLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const { currentUser, state } = useAppStore()
  const unread = state.notifications.filter((n) => n.userId === currentUser?.id && !n.read).length

  const titles: Record<string, string> = {
    '/': 'Inicio',
    '/solicitar': 'Nueva Solicitud',
    '/mis-solicitudes': 'Mis Solicitudes',
    '/notificaciones': 'Notificaciones',
    '/perfil': 'Perfil',
  }
  const title = titles[location.pathname] ?? 'CajaChica'

  return (
    <div className="screen">
      <header className="app-header">
        <div className="brand" aria-label="CajaChica">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span className="brand-name">CajaChica</span>
        </div>
        <div className="header-actions">
          <button type="button" className="icon-btn notif-btn" aria-label="Notificaciones" onClick={() => navigate('/notificaciones')}>
            <BellIcon />
            {unread > 0 && <span className="notif-dot" aria-label={`${unread} sin leer`} />}
          </button>
          <button type="button" className="avatar" aria-label={`Perfil de ${currentUser?.name ?? ''}`} onClick={() => navigate('/perfil')}>
            {currentUser?.initials ?? 'U'}
          </button>
        </div>
      </header>

      <main className="screen-content" aria-label={title}>
        <Outlet />
      </main>

      <nav className="bottom-nav" aria-label="Navegación principal">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon size={24} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

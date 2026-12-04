import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { BellIcon, BoxIcon, CheckSquareIcon, HomeIcon, SettingsIcon } from './Icons'
import { useAppStore } from '../store'

const navItems = [
  { to: '/admin', label: 'Inicio', icon: HomeIcon, end: true },
  { to: '/admin/aprobaciones', label: 'Aprobaciones', icon: CheckSquareIcon, end: false },
  { to: '/admin/cajas', label: 'Cajas', icon: BoxIcon, end: false },
  { to: '/admin/gestion', label: 'Gestión', icon: SettingsIcon, end: false },
]

export default function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const { currentUser, state } = useAppStore()
  const unread = state.notifications.filter((n) => n.userId === currentUser?.id && !n.read).length

  const titles: Record<string, string> = {
    '/admin': 'Inicio',
    '/admin/aprobaciones': 'Aprobaciones',
    '/admin/cajas': 'Cajas',
    '/admin/gestion': 'Gestión',
    '/admin/notificaciones': 'Notificaciones',
    '/admin/perfil': 'Perfil',
  }
  const title = location.pathname.startsWith('/admin/aprobaciones/') ? 'Detalle de solicitud' : (titles[location.pathname] ?? 'CajaChica')

  return (
    <div className="screen">
      <header className="app-header">
        <div className="brand" aria-label="CajaChica">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span className="brand-name">CajaChica</span>
        </div>
        <div className="header-actions">
          <button type="button" className="icon-btn notif-btn" aria-label="Notificaciones" onClick={() => navigate('/admin/notificaciones')}>
            <BellIcon />
            {unread > 0 && <span className="notif-dot" aria-label={`${unread} sin leer`} />}
          </button>
          <button type="button" className="avatar" aria-label={`Perfil de ${currentUser?.name ?? ''}`} onClick={() => navigate('/admin/perfil')}>
            {currentUser?.initials ?? 'A'}
          </button>
        </div>
      </header>

      <main className="screen-content" aria-label={title}>
        <Outlet />
      </main>

      <nav className="bottom-nav bottom-nav-4" aria-label="Navegación principal">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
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

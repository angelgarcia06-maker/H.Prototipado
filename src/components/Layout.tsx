import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { BellIcon, HomeIcon, ListIcon, PlusCircleIcon } from './Icons'

const navItems = [
  { to: '/', label: 'Inicio', icon: HomeIcon },
  { to: '/solicitar', label: 'Solicitar', icon: PlusCircleIcon },
  { to: '/mis-solicitudes', label: 'Mis Solicitudes', icon: ListIcon },
]

export default function Layout() {
  const location = useLocation()
  const titles: Record<string, string> = {
    '/': 'Inicio',
    '/solicitar': 'Nueva Solicitud',
    '/mis-solicitudes': 'Mis Solicitudes',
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
          <button type="button" className="icon-btn" aria-label="Notificaciones">
            <BellIcon />
          </button>
          <div className="avatar" aria-label="Perfil de Irving Salazar">IS</div>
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

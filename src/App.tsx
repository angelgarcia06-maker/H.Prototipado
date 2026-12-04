import { Navigate, Route, Routes } from 'react-router-dom'
import { useAppStore } from './store'
import CollaboratorLayout from './components/CollaboratorLayout'
import AdminLayout from './components/AdminLayout'
import Login from './pages/Login'
import Registro from './pages/Registro'
import ColabInicio from './pages/colaborador/Inicio'
import NuevaSolicitud from './pages/colaborador/NuevaSolicitud'
import MisSolicitudes from './pages/colaborador/MisSolicitudes'
import ColabNotificaciones from './pages/colaborador/Notificaciones'
import ColabPerfil from './pages/colaborador/Perfil'
import AdminInicio from './pages/admin/Inicio'
import Aprobaciones from './pages/admin/Aprobaciones'
import DetalleSolicitud from './pages/admin/DetalleSolicitud'
import RechazoSolicitud from './pages/admin/RechazoSolicitud'
import Cajas from './pages/admin/Cajas'
import Gestion from './pages/admin/Gestion'
import AdminNotificaciones from './pages/admin/Notificaciones'
import AdminPerfil from './pages/admin/Perfil'
import './styles/app.css'

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAppStore()
  if (!currentUser) return <Navigate to="/login" replace />
  return <>{children}</>
}

function RequireRole({ role, children }: { role: 'colaborador' | 'administrador'; children: React.ReactNode }) {
  const { currentUser } = useAppStore()
  if (!currentUser) return <Navigate to="/login" replace />
  if (currentUser.role !== role) {
    return <Navigate to={currentUser.role === 'administrador' ? '/admin' : '/'} replace />
  }
  return <>{children}</>
}

function PublicOnly({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAppStore()
  if (!currentUser) return <>{children}</>
  return <Navigate to={currentUser.role === 'administrador' ? '/admin' : '/'} replace />
}

export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
        <Route path="/registro" element={<PublicOnly><Registro /></PublicOnly>} />

        <Route
          element={
            <RequireRole role="colaborador">
              <CollaboratorLayout />
            </RequireRole>
          }
        >
          <Route path="/" element={<ColabInicio />} />
          <Route path="/solicitar" element={<NuevaSolicitud />} />
          <Route path="/mis-solicitudes" element={<MisSolicitudes />} />
          <Route path="/notificaciones" element={<ColabNotificaciones />} />
          <Route path="/perfil" element={<ColabPerfil />} />
        </Route>

        <Route
          path="/admin"
          element={
            <RequireRole role="administrador">
              <AdminLayout />
            </RequireRole>
          }
        >
          <Route index element={<AdminInicio />} />
          <Route path="aprobaciones" element={<Aprobaciones />} />
          <Route path="aprobaciones/:id" element={<DetalleSolicitud />} />
          <Route path="aprobaciones/:id/rechazo" element={<RechazoSolicitud />} />
          <Route path="cajas" element={<Cajas />} />
          <Route path="gestion" element={<Gestion />} />
          <Route path="notificaciones" element={<AdminNotificaciones />} />
          <Route path="perfil" element={<AdminPerfil />} />
        </Route>

        <Route path="*" element={<RequireAuth><RoleRedirect /></RequireAuth>} />
      </Routes>
    </div>
  )
}

function RoleRedirect() {
  const { currentUser } = useAppStore()
  if (!currentUser) return <Navigate to="/login" replace />
  return <Navigate to={currentUser.role === 'administrador' ? '/admin' : '/'} replace />
}



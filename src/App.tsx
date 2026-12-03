import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Inicio from './pages/Inicio'
import NuevaSolicitud from './pages/NuevaSolicitud'
import MisSolicitudes from './pages/MisSolicitudes'
import { useSolicitudes } from './hooks/useSolicitudes'
import './styles/app.css'

export default function App() {
  const { solicitudes, addSolicitud } = useSolicitudes()

  return (
    <div className="app-shell">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio solicitudes={solicitudes} />} />
          <Route path="/solicitar" element={<NuevaSolicitud onAdd={addSolicitud} />} />
          <Route path="/mis-solicitudes" element={<MisSolicitudes solicitudes={solicitudes} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </div>
  )
}

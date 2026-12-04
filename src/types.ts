export type Role = 'colaborador' | 'administrador'

export type EstadoSolicitud = 'Pendiente' | 'Aprobado' | 'Rechazado'

export interface User {
  id: string
  name: string
  email: string
  password: string
  role: Role
  initials: string
}

export interface Session {
  userId: string
}

export interface Solicitud {
  id: string
  userId: string
  userName: string
  categoria: string
  monto: number
  motivo: string
  sustentoNombre: string
  estado: EstadoSolicitud
  fecha: string // ISO string
  decisionFecha?: string
  decisionBy?: string
  motivoRechazo?: string
}

export interface SolicitudFormData {
  categoria: string
  monto: string
  motivo: string
  sustento: File | null
  sustentoNombre: string
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  date: string
  read: boolean
  solicitudId?: string
  type: 'info' | 'approved' | 'rejected' | 'pending'
}

export interface Caja {
  id: string
  nombre: string
  responsable: string
  saldo: number
  estado: 'Activa' | 'Cerrada'
  fecha: string
}

export interface GestionItem {
  id: string
  tipo: 'Categoria' | 'Area'
  nombre: string
  descripcion: string
  activa: boolean
  fecha: string
}

export interface AppState {
  users: User[]
  session: Session | null
  solicitudes: Solicitud[]
  notifications: Notification[]
  cajas: Caja[]
  gestion: GestionItem[]
}

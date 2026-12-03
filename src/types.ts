export type EstadoSolicitud = 'Pendiente' | 'Aprobado' | 'Rechazado'

export interface Solicitud {
  id: string
  categoria: string
  monto: number
  motivo: string
  sustentoNombre: string
  estado: EstadoSolicitud
  fecha: string // ISO string
}

export interface SolicitudFormData {
  categoria: string
  monto: string
  motivo: string
  sustento: File | null
  sustentoNombre: string
}

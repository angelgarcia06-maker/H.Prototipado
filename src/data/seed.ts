import type { Solicitud } from '../types'

export const SEED_SOLICITUDES: Solicitud[] = [
  {
    id: 'seed-1',
    categoria: 'Alimentación',
    monto: 45.0,
    motivo: 'Almuerzo con cliente',
    sustentoNombre: 'boleta-almuerzo.pdf',
    estado: 'Aprobado',
    fecha: '2026-04-30T12:30:00.000Z',
  },
  {
    id: 'seed-2',
    categoria: 'Transporte',
    monto: 25.5,
    motivo: 'Taxi a reunión',
    sustentoNombre: 'recibo-taxi.jpg',
    estado: 'Pendiente',
    fecha: '2026-04-30T09:15:00.000Z',
  },
  {
    id: 'seed-3',
    categoria: 'Materiales',
    monto: 79.5,
    motivo: 'Compra de útiles de oficina',
    sustentoNombre: 'factura-utiles.pdf',
    estado: 'Rechazado',
    fecha: '2026-04-29T16:45:00.000Z',
  },
]

export const CATEGORIAS = ['Alimentación', 'Transporte', 'Materiales', 'Servicios', 'Otros']

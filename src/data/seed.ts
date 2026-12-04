import type { AppState, Caja, GestionItem, Notification, Solicitud, User } from '../types'

export const DEMO_USERS: User[] = [
  {
    id: 'user-colab',
    name: 'Irving Salazar',
    email: 'colaborador@cajachica.pe',
    password: 'colab123',
    role: 'colaborador',
    initials: 'IS',
  },
  {
    id: 'user-admin',
    name: 'Ana Torres',
    email: 'admin@cajachica.pe',
    password: 'admin123',
    role: 'administrador',
    initials: 'AT',
  },
]

export const SEED_SOLICITUDES: Solicitud[] = [
  {
    id: 'seed-1',
    userId: 'user-colab',
    userName: 'Irving Salazar',
    categoria: 'Alimentación',
    monto: 45.0,
    motivo: 'Almuerzo con cliente',
    sustentoNombre: 'boleta-almuerzo.pdf',
    estado: 'Aprobado',
    fecha: '2026-04-30T12:30:00.000Z',
    decisionFecha: '2026-04-30T14:00:00.000Z',
    decisionBy: 'Ana Torres',
  },
  {
    id: 'seed-2',
    userId: 'user-colab',
    userName: 'Irving Salazar',
    categoria: 'Transporte',
    monto: 25.5,
    motivo: 'Taxi a reunión',
    sustentoNombre: 'recibo-taxi.jpg',
    estado: 'Pendiente',
    fecha: '2026-04-30T09:15:00.000Z',
  },
  {
    id: 'seed-3',
    userId: 'user-colab',
    userName: 'Irving Salazar',
    categoria: 'Materiales',
    monto: 79.5,
    motivo: 'Compra de útiles de oficina',
    sustentoNombre: 'factura-utiles.pdf',
    estado: 'Rechazado',
    fecha: '2026-04-29T16:45:00.000Z',
    decisionFecha: '2026-04-29T18:00:00.000Z',
    decisionBy: 'Ana Torres',
    motivoRechazo: 'Falta detalle en la factura adjunta.',
  },
]

export const SEED_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    userId: 'user-colab',
    title: 'Solicitud aprobada',
    message: 'Tu solicitud de Alimentación por S/ 45.00 fue aprobada.',
    date: '2026-04-30T14:00:00.000Z',
    read: false,
    solicitudId: 'seed-1',
    type: 'approved',
  },
  {
    id: 'n2',
    userId: 'user-colab',
    title: 'Solicitud rechazada',
    message: 'Tu solicitud de Materiales por S/ 79.50 fue rechazada. Motivo: Falta detalle en la factura adjunta.',
    date: '2026-04-29T18:00:00.000Z',
    read: true,
    solicitudId: 'seed-3',
    type: 'rejected',
  },
  {
    id: 'n3',
    userId: 'user-admin',
    title: 'Nueva solicitud pendiente',
    message: 'Irving Salazar envió una solicitud de Transporte por S/ 25.50.',
    date: '2026-04-30T09:15:00.000Z',
    read: false,
    solicitudId: 'seed-2',
    type: 'pending',
  },
]

export const SEED_CAJAS: Caja[] = [
  {
    id: 'caja-1',
    nombre: 'Caja Chica - Oficina Central',
    responsable: 'Ana Torres',
    saldo: 450,
    estado: 'Activa',
    fecha: '2026-04-01T08:00:00.000Z',
  },
  {
    id: 'caja-2',
    nombre: 'Caja Chica - Operaciones',
    responsable: 'Carlos Ruiz',
    saldo: 200,
    estado: 'Activa',
    fecha: '2026-04-15T08:00:00.000Z',
  },
]

export const SEED_GESTION: GestionItem[] = [
  { id: 'g-1', tipo: 'Categoria', nombre: 'Alimentación', descripcion: 'Gastos de comida y refrigerios', activa: true, fecha: '2026-04-01T08:00:00.000Z' },
  { id: 'g-2', tipo: 'Categoria', nombre: 'Transporte', descripcion: 'Movilidad y traslados', activa: true, fecha: '2026-04-01T08:00:00.000Z' },
  { id: 'g-3', tipo: 'Area', nombre: 'Administración', descripcion: 'Área administrativa', activa: true, fecha: '2026-04-01T08:00:00.000Z' },
]

export const INITIAL_STATE: AppState = {
  users: DEMO_USERS,
  session: null,
  solicitudes: SEED_SOLICITUDES,
  notifications: SEED_NOTIFICATIONS,
  cajas: SEED_CAJAS,
  gestion: SEED_GESTION,
}

export const CATEGORIAS = ['Alimentación', 'Transporte', 'Materiales', 'Servicios', 'Otros']

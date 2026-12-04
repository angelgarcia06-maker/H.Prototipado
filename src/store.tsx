import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { CATEGORIAS, INITIAL_STATE } from './data/seed'
import type { AppState, Caja, GestionItem, Notification, Role, Session, Solicitud, User } from './types'

const STORAGE_KEY = 'cajachica_app_v2'

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return INITIAL_STATE
    const parsed = JSON.parse(raw) as Partial<AppState>
    if (!parsed || typeof parsed !== 'object') return INITIAL_STATE
    // Merge with seed structure to be resilient to shape changes
    return {
      users: Array.isArray(parsed.users) && parsed.users.length > 0 ? (parsed.users as User[]) : INITIAL_STATE.users,
      session: parsed.session && typeof parsed.session === 'object' ? (parsed.session as Session) : null,
      solicitudes: Array.isArray(parsed.solicitudes) ? (parsed.solicitudes as Solicitud[]) : INITIAL_STATE.solicitudes,
      notifications: Array.isArray(parsed.notifications) ? (parsed.notifications as Notification[]) : INITIAL_STATE.notifications,
      cajas: Array.isArray(parsed.cajas) ? (parsed.cajas as Caja[]) : INITIAL_STATE.cajas,
      gestion: Array.isArray(parsed.gestion) ? (parsed.gestion as GestionItem[]) : INITIAL_STATE.gestion,
    }
  } catch {
    return INITIAL_STATE
  }
}

function saveState(state: AppState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

function uid(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

interface StoreContextValue {
  state: AppState
  currentUser: User | null
  login: (email: string, password: string) => { ok: true } | { ok: false; error: string }
  logout: () => void
  register: (data: { name: string; email: string; password: string }) => { ok: true } | { ok: false; error: string }
  addSolicitud: (data: { categoria: string; monto: number; motivo: string; sustentoNombre: string }) => { ok: true; solicitud: Solicitud } | { ok: false; error: string }
  approveSolicitud: (id: string) => { ok: true } | { ok: false; error: string }
  rejectSolicitud: (id: string, motivo: string) => { ok: true } | { ok: false; error: string }
  markNotificationRead: (id: string) => void
  markAllNotificationsRead: (userId: string) => void
  addCaja: (data: { nombre: string; responsable: string; saldo: number }) => { ok: true } | { ok: false; error: string }
  updateCaja: (id: string, data: { nombre: string; responsable: string; saldo: number; estado: 'Activa' | 'Cerrada' }) => { ok: true } | { ok: false; error: string }
  addGestion: (data: { tipo: 'Categoria' | 'Area'; nombre: string; descripcion: string }) => { ok: true } | { ok: false; error: string }
  updateGestion: (id: string, data: { nombre: string; descripcion: string; activa: boolean }) => { ok: true } | { ok: false; error: string }
  categorias: string[]
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState)

  useEffect(() => {
    saveState(state)
  }, [state])

  const currentUser = useMemo(() => {
    if (!state.session) return null
    return state.users.find((u) => u.id === state.session?.userId) ?? null
  }, [state.session, state.users])

  const login = useCallback((email: string, password: string) => {
    const normalized = email.trim().toLowerCase()
    const user = state.users.find((u) => u.email.toLowerCase() === normalized && u.password === password)
    if (!user) return { ok: false as const, error: 'Correo o contraseÃ±a incorrectos.' }
    setState((prev) => ({ ...prev, session: { userId: user.id } }))
    return { ok: true as const }
  }, [state.users])

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, session: null }))
  }, [])

  const register = useCallback((data: { name: string; email: string; password: string }) => {
    const name = data.name.trim()
    const email = data.email.trim().toLowerCase()
    const password = data.password
    if (!name) return { ok: false as const, error: 'Ingresa tu nombre.' }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false as const, error: 'Ingresa un correo vÃ¡lido.' }
    if (password.length < 6) return { ok: false as const, error: 'La contraseÃ±a debe tener al menos 6 caracteres.' }
    const exists = state.users.some((u) => u.email.toLowerCase() === email)
    if (exists) return { ok: false as const, error: 'Este correo ya estÃ¡ registrado.' }

    const initials = name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? '')
      .join('') || 'U'
    const user: User = { id: uid('user'), name, email, password, role: 'colaborador', initials }
    setState((prev) => {
      const next = { ...prev, users: [...prev.users, user] }
      // Persist immediately to confirm save before reporting success
      saveState(next)
      return next
    })
    return { ok: true as const }
  }, [state.users])

  const addSolicitud = useCallback((data: { categoria: string; monto: number; motivo: string; sustentoNombre: string }) => {
    const user = state.users.find((u) => u.id === state.session?.userId)
    if (!user) return { ok: false as const, error: 'SesiÃ³n no vÃ¡lida.' }
    const solicitud: Solicitud = {
      id: uid('sol'),
      userId: user.id,
      userName: user.name,
      categoria: data.categoria,
      monto: data.monto,
      motivo: data.motivo,
      sustentoNombre: data.sustentoNombre,
      estado: 'Pendiente',
      fecha: new Date().toISOString(),
    }
    const adminNotifs: Notification[] = state.users
      .filter((u) => u.role === 'administrador')
      .map((admin) => ({
        id: uid('n'),
        userId: admin.id,
        title: 'Nueva solicitud pendiente',
        message: `${user.name} enviÃ³ una solicitud de ${solicitud.categoria} por S/ ${solicitud.monto.toFixed(2)}.`,
        date: solicitud.fecha,
        read: false,
        solicitudId: solicitud.id,
        type: 'pending' as const,
      }))
    setState((prev) => ({ ...prev, solicitudes: [solicitud, ...prev.solicitudes], notifications: [...adminNotifs, ...prev.notifications] }))
    return { ok: true as const, solicitud }
  }, [state.users, state.session])

  const approveSolicitud = useCallback((id: string) => {
    const admin = state.users.find((u) => u.id === state.session?.userId)
    if (!admin || admin.role !== 'administrador') return { ok: false as const, error: 'No autorizado.' }
    const target = state.solicitudes.find((s) => s.id === id)
    if (!target) return { ok: false as const, error: 'Solicitud no encontrada.' }
    if (target.estado !== 'Pendiente') return { ok: false as const, error: 'La solicitud ya fue procesada.' }
    const now = new Date().toISOString()
    const notif: Notification = {
      id: uid('n'),
      userId: target.userId,
      title: 'Solicitud aprobada',
      message: `Tu solicitud de ${target.categoria} por S/ ${target.monto.toFixed(2)} fue aprobada.`,
      date: now,
      read: false,
      solicitudId: target.id,
      type: 'approved',
    }
    setState((prev) => ({
      ...prev,
      solicitudes: prev.solicitudes.map((s) => s.id === id ? { ...s, estado: 'Aprobado', decisionFecha: now, decisionBy: admin.name, motivoRechazo: undefined } : s),
      notifications: [notif, ...prev.notifications],
    }))
    return { ok: true as const }
  }, [state.users, state.session, state.solicitudes])

  const rejectSolicitud = useCallback((id: string, motivo: string) => {
    const admin = state.users.find((u) => u.id === state.session?.userId)
    if (!admin || admin.role !== 'administrador') return { ok: false as const, error: 'No autorizado.' }
    const reason = motivo.trim()
    if (!reason) return { ok: false as const, error: 'Ingresa un motivo de rechazo.' }
    const target = state.solicitudes.find((s) => s.id === id)
    if (!target) return { ok: false as const, error: 'Solicitud no encontrada.' }
    if (target.estado !== 'Pendiente') return { ok: false as const, error: 'La solicitud ya fue procesada.' }
    const now = new Date().toISOString()
    const notif: Notification = {
      id: uid('n'),
      userId: target.userId,
      title: 'Solicitud rechazada',
      message: `Tu solicitud de ${target.categoria} por S/ ${target.monto.toFixed(2)} fue rechazada. Motivo: ${reason}`,
      date: now,
      read: false,
      solicitudId: target.id,
      type: 'rejected',
    }
    setState((prev) => ({
      ...prev,
      solicitudes: prev.solicitudes.map((s) => s.id === id ? { ...s, estado: 'Rechazado', decisionFecha: now, decisionBy: admin.name, motivoRechazo: reason } : s),
      notifications: [notif, ...prev.notifications],
    }))
    return { ok: true as const }
  }, [state.users, state.session, state.solicitudes])

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({ ...prev, notifications: prev.notifications.map((n) => n.id === id ? { ...n, read: true } : n) }))
  }, [])

  const markAllNotificationsRead = useCallback((userId: string) => {
    setState((prev) => ({ ...prev, notifications: prev.notifications.map((n) => n.userId === userId ? { ...n, read: true } : n) }))
  }, [])

  const addCaja = useCallback((data: { nombre: string; responsable: string; saldo: number }) => {
    const nombre = data.nombre.trim()
    const responsable = data.responsable.trim()
    if (!nombre) return { ok: false as const, error: 'Ingresa el nombre de la caja.' }
    if (!responsable) return { ok: false as const, error: 'Ingresa el responsable.' }
    if (!Number.isFinite(data.saldo) || data.saldo < 0) return { ok: false as const, error: 'Ingresa un saldo vÃ¡lido.' }
    const caja: Caja = { id: uid('caja'), nombre, responsable, saldo: data.saldo, estado: 'Activa', fecha: new Date().toISOString() }
    setState((prev) => ({ ...prev, cajas: [caja, ...prev.cajas] }))
    return { ok: true as const }
  }, [])

  const updateCaja = useCallback((id: string, data: { nombre: string; responsable: string; saldo: number; estado: 'Activa' | 'Cerrada' }) => {
    const nombre = data.nombre.trim()
    const responsable = data.responsable.trim()
    if (!nombre) return { ok: false as const, error: 'Ingresa el nombre de la caja.' }
    if (!responsable) return { ok: false as const, error: 'Ingresa el responsable.' }
    if (!Number.isFinite(data.saldo) || data.saldo < 0) return { ok: false as const, error: 'Ingresa un saldo vÃ¡lido.' }
    setState((prev) => ({ ...prev, cajas: prev.cajas.map((c) => c.id === id ? { ...c, nombre, responsable, saldo: data.saldo, estado: data.estado } : c) }))
    return { ok: true as const }
  }, [])

  const addGestion = useCallback((data: { tipo: 'Categoria' | 'Area'; nombre: string; descripcion: string }) => {
    const nombre = data.nombre.trim()
    const descripcion = data.descripcion.trim()
    if (!nombre) return { ok: false as const, error: 'Ingresa un nombre.' }
    if (!descripcion) return { ok: false as const, error: 'Ingresa una descripciÃ³n.' }
    const item: GestionItem = { id: uid('g'), tipo: data.tipo, nombre, descripcion, activa: true, fecha: new Date().toISOString() }
    setState((prev) => ({ ...prev, gestion: [item, ...prev.gestion] }))
    return { ok: true as const }
  }, [])

  const updateGestion = useCallback((id: string, data: { nombre: string; descripcion: string; activa: boolean }) => {
    const nombre = data.nombre.trim()
    const descripcion = data.descripcion.trim()
    if (!nombre) return { ok: false as const, error: 'Ingresa un nombre.' }
    if (!descripcion) return { ok: false as const, error: 'Ingresa una descripciÃ³n.' }
    setState((prev) => ({ ...prev, gestion: prev.gestion.map((g) => g.id === id ? { ...g, nombre, descripcion, activa: data.activa } : g) }))
    return { ok: true as const }
  }, [])

  const categorias = useMemo(() => {
    const fromGestion = state.gestion.filter((g) => g.tipo === 'Categoria' && g.activa).map((g) => g.nombre)
    const merged = Array.from(new Set([...CATEGORIAS, ...fromGestion]))
    return merged
  }, [state.gestion])

  const value = useMemo<StoreContextValue>(() => ({
    state, currentUser, login, logout, register, addSolicitud, approveSolicitud, rejectSolicitud,
    markNotificationRead, markAllNotificationsRead, addCaja, updateCaja, addGestion, updateGestion, categorias,
  }), [state, currentUser, login, logout, register, addSolicitud, approveSolicitud, rejectSolicitud, markNotificationRead, markAllNotificationsRead, addCaja, updateCaja, addGestion, updateGestion, categorias])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useAppStore must be used within AppStoreProvider')
  return ctx
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCurrentRole(): Role | null {
  const { currentUser } = useAppStore()
  return currentUser?.role ?? null
}


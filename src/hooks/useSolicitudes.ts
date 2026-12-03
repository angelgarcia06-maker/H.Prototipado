import { useCallback, useEffect, useState } from 'react'
import { SEED_SOLICITUDES } from '../data/seed'
import type { Solicitud } from '../types'

const STORAGE_KEY = 'cajachica_solicitudes'

function loadSolicitudes(): Solicitud[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return SEED_SOLICITUDES
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return SEED_SOLICITUDES
    return parsed as Solicitud[]
  } catch {
    return SEED_SOLICITUDES
  }
}

export function useSolicitudes() {
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>(loadSolicitudes)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(solicitudes))
  }, [solicitudes])

  const addSolicitud = useCallback((solicitud: Solicitud) => {
    setSolicitudes((prev) => [solicitud, ...prev])
  }, [])

  return { solicitudes, addSolicitud }
}

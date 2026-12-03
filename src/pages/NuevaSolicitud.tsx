import { useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircleIcon, FileIcon, UploadIcon, XIcon } from '../components/Icons'
import { CATEGORIAS } from '../data/seed'
import type { Solicitud } from '../types'
import { formatCurrency } from '../utils'

interface Props {
  onAdd: (solicitud: Solicitud) => void
}

interface FormErrors {
  categoria?: string
  monto?: string
  motivo?: string
  sustento?: string
}

function parseMonto(raw: string): number | null {
  const normalized = raw.trim().replace(',', '.')
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null
  const value = Number(normalized)
  if (!Number.isFinite(value) || value <= 0) return null
  return value
}

export default function NuevaSolicitud({ onAdd }: Props) {
  const navigate = useNavigate()
  const [categoria, setCategoria] = useState('')
  const [monto, setMonto] = useState('')
  const [motivo, setMotivo] = useState('')
  const [sustento, setSustento] = useState<File | null>(null)
  const [sustentoNombre, setSustentoNombre] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [sending, setSending] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [confirmedAmount, setConfirmedAmount] = useState<number | null>(null)

  const categoriaRef = useRef<HTMLSelectElement>(null)
  const montoRef = useRef<HTMLInputElement>(null)
  const motivoRef = useRef<HTMLTextAreaElement>(null)
  const sustentoRef = useRef<HTMLInputElement>(null)
  const sendingRef = useRef(false)

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!categoria) next.categoria = 'Selecciona una categoría.'
    const parsed = parseMonto(monto)
    if (!monto.trim()) next.monto = 'Ingresa un monto.'
    else if (parsed === null) next.monto = 'Ingresa un monto positivo con hasta 2 decimales.'
    if (!motivo.trim()) next.motivo = 'Ingresa una descripción o motivo.'
    if (!sustento) next.sustento = 'Adjunta una foto o sustento.'
    return next
  }

  const focusFirstError = (next: FormErrors) => {
    if (next.categoria) { categoriaRef.current?.focus(); return }
    if (next.monto) { montoRef.current?.focus(); return }
    if (next.motivo) { motivoRef.current?.focus(); return }
    if (next.sustento) { sustentoRef.current?.focus() }
  }

  const clearFieldError = (field: keyof FormErrors) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const onFileChange = (file: File | null) => {
    setSustento(file)
    setSustentoNombre(file?.name ?? '')
    clearFieldError('sustento')
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitError('')
    if (sendingRef.current) return

    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      focusFirstError(next)
      return
    }

    const parsedAmount = parseMonto(monto)
    if (parsedAmount === null || !sustento) return

    sendingRef.current = true
    setSending(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 900))
      const solicitud: Solicitud = {
        id: `sol-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        categoria,
        monto: parsedAmount,
        motivo: motivo.trim(),
        sustentoNombre: sustento.name,
        estado: 'Pendiente',
        fecha: new Date().toISOString(),
      }
      onAdd(solicitud)
      setConfirmedAmount(parsedAmount)
    } catch {
      setSubmitError('No se pudo guardar la solicitud. Inténtalo nuevamente.')
    } finally {
      sendingRef.current = false
      setSending(false)
    }
  }

  return (
    <div>
      <h1 className="page-title">Nueva solicitud</h1>

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        {submitError && <div className="form-feedback" role="alert">{submitError}</div>}

        <div className="field">
          <label htmlFor="categoria">Categoría</label>
          <select
            id="categoria"
            ref={categoriaRef}
            className={`select ${errors.categoria ? 'error' : ''}`}
            value={categoria}
            disabled={sending}
            aria-invalid={!!errors.categoria}
            aria-describedby={errors.categoria ? 'categoria-error' : undefined}
            onChange={(e) => { setCategoria(e.target.value); clearFieldError('categoria') }}
          >
            <option value="">Selecciona una categoría</option>
            {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.categoria && <p className="error-msg" id="categoria-error" role="alert">{errors.categoria}</p>}
        </div>

        <div className="field">
          <label htmlFor="monto">Monto en soles</label>
          <div className="amount-input-wrap">
            <span className="amount-prefix">S/</span>
            <input
              id="monto"
              ref={montoRef}
              className={`input amount-input ${errors.monto ? 'error' : ''}`}
              inputMode="decimal"
              placeholder="0.00"
              value={monto}
              disabled={sending}
              aria-invalid={!!errors.monto}
              aria-describedby={errors.monto ? 'monto-error' : undefined}
              onChange={(e) => { setMonto(e.target.value); clearFieldError('monto') }}
            />
          </div>
          {errors.monto && <p className="error-msg" id="monto-error" role="alert">{errors.monto}</p>}
        </div>

        <div className="field">
          <label htmlFor="motivo">Descripción / Motivo</label>
          <textarea
            id="motivo"
            ref={motivoRef}
            className={`textarea ${errors.motivo ? 'error' : ''}`}
            placeholder="Describe el motivo del gasto"
            value={motivo}
            disabled={sending}
            aria-invalid={!!errors.motivo}
            aria-describedby={errors.motivo ? 'motivo-error' : undefined}
            onChange={(e) => { setMotivo(e.target.value); clearFieldError('motivo') }}
          />
          {errors.motivo && <p className="error-msg" id="motivo-error" role="alert">{errors.motivo}</p>}
        </div>

        <div className="field">
          <span className="field-label" id="sustento-label">Foto / Sustento</span>
          <div className={`file-input ${errors.sustento ? 'error' : ''}`}>
            <input
              ref={sustentoRef}
              id="sustento"
              type="file"
              accept="image/*,.pdf"
              disabled={sending}
              aria-labelledby="sustento-label"
              aria-invalid={!!errors.sustento}
              aria-describedby={errors.sustento ? 'sustento-error' : undefined}
              onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
            />
            <label htmlFor="sustento" className="file-trigger">
              <UploadIcon />
              <span>{sustentoNombre ? 'Cambiar archivo' : 'Adjuntar imagen o PDF'}</span>
            </label>
          </div>
          {sustentoNombre && (
            <div className="file-selected">
              <div className="file-name">
                <FileIcon />
                <span>{sustentoNombre}</span>
              </div>
              <button
                type="button"
                className="remove-file"
                aria-label="Quitar archivo"
                disabled={sending}
                onClick={() => { onFileChange(null); if (sustentoRef.current) sustentoRef.current.value = '' }}
              >
                <XIcon />
              </button>
            </div>
          )}
          {errors.sustento && <p className="error-msg" id="sustento-error" role="alert">{errors.sustento}</p>}
        </div>

        <button type="submit" className="submit-btn" disabled={sending}>
          {sending ? <><span className="spinner" aria-hidden="true" />Enviando…</> : 'Enviar Solicitud'}
        </button>
      </form>

      {confirmedAmount !== null && (
        <div className="sheet-overlay" role="dialog" aria-modal="true" aria-label="Solicitud enviada">
          <div className="sheet">
            <div className="sheet-handle" aria-hidden="true" />
            <div className="sheet-body">
              <div className="sheet-icon"><CheckCircleIcon /></div>
              <h2 className="sheet-title">Solicitud enviada</h2>
              <p className="sheet-text">Tu solicitud fue registrada por</p>
              <p className="sheet-amount">{formatCurrency(confirmedAmount)}</p>
              <button type="button" className="sheet-btn" onClick={() => navigate('/mis-solicitudes')}>
                Ver Mis Solicitud
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

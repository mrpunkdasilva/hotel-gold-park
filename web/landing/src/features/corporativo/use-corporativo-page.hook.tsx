'use client'

import { useMemo, useState, type FormEvent } from 'react'
import { buildCorporateQuoteWhatsAppUrl } from '@/lib/hotel-data'

export interface CorporativoViewModel {
  companyName: string
  contactName: string
  contactPhone: string
  checkIn: string
  roomsCount: number
  nightsCount: number
  needsVanParking: boolean
  needsInvoice: boolean
  notes: string
  isSubmitting: boolean
  formError: string | null
  submittedPreview: { url: string; message: string; protocolId?: string } | null
  setCompanyName: (value: string) => void
  setContactName: (value: string) => void
  setContactPhone: (value: string) => void
  setCheckIn: (value: string | undefined) => void
  setRoomsCount: (value: number) => void
  setNightsCount: (value: number) => void
  setNeedsVanParking: (value: boolean) => void
  setNeedsInvoice: (value: boolean) => void
  setNotes: (value: string) => void
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void
}

function getTomorrowIso(): string {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().slice(0, 10)
}

function addDaysIso(startIso: string, days: number): string {
  const date = new Date(`${startIso}T00:00:00.000Z`)
  date.setUTCDate(date.getUTCDate() + Math.max(1, days))
  return date.toISOString().slice(0, 10)
}

/** ViewModel hook for B2B Corporate & Van Quote page (/corporativo). */
export function useCorporativoPage(): CorporativoViewModel {
  const defaultCheckIn = useMemo(() => getTomorrowIso(), [])
  const [companyName, setCompanyName] = useState('')
  const [contactName, setContactName] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [checkIn, setCheckInState] = useState(defaultCheckIn)
  const [roomsCount, setRoomsCount] = useState(2)
  const [nightsCount, setNightsCount] = useState(3)
  const [needsVanParking, setNeedsVanParking] = useState(true)
  const [needsInvoice, setNeedsInvoice] = useState(true)
  const [notes, setNotes] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [submittedPreview, setSubmittedPreview] = useState<{
    url: string
    message: string
    protocolId?: string
  } | null>(null)

  const setCheckIn = (value: string | undefined) => {
    setCheckInState(value ?? '')
    setFormError(null)
    setSubmittedPreview(null)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!companyName.trim()) {
      setFormError('Informe o nome da empresa ou equipe.')
      return
    }
    if (!contactName.trim()) {
      setFormError('Informe o nome do responsável pela cotação.')
      return
    }
    if (!contactPhone.trim()) {
      setFormError('Informe o telefone ou WhatsApp para envio do orçamento.')
      return
    }
    if (!checkIn) {
      setFormError('Selecione a data prevista de chegada.')
      return
    }

    const result = buildCorporateQuoteWhatsAppUrl({
      companyName,
      contactName,
      contactPhone,
      checkIn,
      roomsCount,
      nightsCount,
      needsVanParking,
      needsInvoice,
      notes,
    })

    setFormError(null)
    setSubmittedPreview(result)

    if (typeof window !== 'undefined') {
      window.open(result.url, '_blank', 'noopener,noreferrer')
    }

    setIsSubmitting(true)
    void fetch('/api/v1/corporate-quotes', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        companyName: companyName.trim(),
        contactName: contactName.trim(),
        contactPhone: contactPhone.trim(),
        roomCount: roomsCount,
        roomCategory: 'MIXED',
        checkIn,
        checkOut: addDaysIso(checkIn, nightsCount),
        needsVanParking,
        vanCount: needsVanParking ? 1 : 0,
        needsNfe: needsInvoice,
        notes: notes.trim() || undefined,
      }),
    })
      .then(async (res) => {
        if (!res.ok) return
        const payload = (await res.json()) as { data?: { id?: string } }
        if (payload.data?.id) {
          setSubmittedPreview((prev) => (prev ? { ...prev, protocolId: payload.data?.id } : prev))
        }
      })
      .catch(() => {
        // Keep WhatsApp handoff resilient
      })
      .finally(() => {
        setIsSubmitting(false)
      })
  }

  return {
    companyName,
    contactName,
    contactPhone,
    checkIn,
    roomsCount,
    nightsCount,
    needsVanParking,
    needsInvoice,
    notes,
    isSubmitting,
    formError,
    submittedPreview,
    setCompanyName,
    setContactName,
    setContactPhone,
    setCheckIn,
    setRoomsCount,
    setNightsCount,
    setNeedsVanParking,
    setNeedsInvoice,
    setNotes,
    handleSubmit,
  }
}

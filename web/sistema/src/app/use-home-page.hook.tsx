'use client'

import { useMemo, useState, type FormEvent } from 'react'
import {
  buildDirectBookingWhatsAppUrl,
  calculateNights,
  type RoomCategory,
} from '@/lib/hotel-data'

export interface HomePageViewModel {
  checkIn: string
  checkOut: string
  roomType: RoomCategory
  guests: number
  guestName: string
  guestPhone: string
  notes: string
  nights: number
  isSubmitting: boolean
  formError: string | null
  submittedPreview: { url: string; message: string; protocolId?: string } | null
  setCheckIn: (value: string | undefined) => void
  setCheckOut: (value: string | undefined) => void
  setRoomType: (value: RoomCategory) => void
  setGuests: (value: number) => void
  setGuestName: (value: string) => void
  setGuestPhone: (value: string) => void
  setNotes: (value: string) => void
  selectRoomAndScroll: (room: RoomCategory) => void
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void
}

function getDefaultDates(): { checkIn: string; checkOut: string } {
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(today.getDate() + 1)
  const dayAfter = new Date(today)
  dayAfter.setDate(today.getDate() + 3)

  return {
    checkIn: tomorrow.toISOString().slice(0, 10),
    checkOut: dayAfter.toISOString().slice(0, 10),
  }
}

/** ViewModel hook for Produto 2 — Landing Page & Direct Booking Simulator (/). */
export function useHomePage(): HomePageViewModel {
  const defaults = useMemo(() => getDefaultDates(), [])
  const [checkIn, setCheckInState] = useState<string>(defaults.checkIn)
  const [checkOut, setCheckOutState] = useState<string>(defaults.checkOut)
  const [roomType, setRoomType] = useState<RoomCategory>('duplo')
  const [guests, setGuests] = useState<number>(2)
  const [guestName, setGuestName] = useState<string>('')
  const [guestPhone, setGuestPhone] = useState<string>('')
  const [notes, setNotes] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [submittedPreview, setSubmittedPreview] = useState<{
    url: string
    message: string
    protocolId?: string
  } | null>(null)

  const nights = useMemo(() => calculateNights(checkIn, checkOut), [checkIn, checkOut])

  const setCheckIn = (value: string | undefined) => {
    setCheckInState(value ?? '')
    setFormError(null)
    setSubmittedPreview(null)
  }

  const setCheckOut = (value: string | undefined) => {
    setCheckOutState(value ?? '')
    setFormError(null)
    setSubmittedPreview(null)
  }

  const selectRoomAndScroll = (room: RoomCategory) => {
    setRoomType(room)
    setGuests(room === 'triplo' ? 3 : 2)
    setFormError(null)
    setSubmittedPreview(null)
    if (typeof document !== 'undefined') {
      document.getElementById('simulador')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!checkIn || !checkOut || nights <= 0) {
      setFormError('Selecione uma data de check-out posterior à data de check-in.')
      return
    }
    if (!guestName.trim()) {
      setFormError('Informe seu nome completo para enviar a pré-reserva.')
      return
    }
    if (!guestPhone.trim()) {
      setFormError('Informe seu telefone ou WhatsApp para retorno da recepção.')
      return
    }

    const result = buildDirectBookingWhatsAppUrl({
      checkIn,
      checkOut,
      roomType,
      guests,
      guestName,
      guestPhone,
      notes,
    })

    setFormError(null)
    setSubmittedPreview(result)

    if (typeof window !== 'undefined') {
      window.open(result.url, '_blank', 'noopener,noreferrer')
    }

    // Persist pre-reservation into Sistema Completo (/api/v1/reservations)
    setIsSubmitting(true)
    void fetch('/api/v1/reservations', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        roomCategory: roomType === 'triplo' ? 'TRIPLE' : 'DOUBLE',
        checkIn,
        checkOut,
        guestCount: guests,
        guestName: guestName.trim(),
        guestPhone: guestPhone.trim(),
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
        // Keep WhatsApp handoff resilient even if network request fails
      })
      .finally(() => {
        setIsSubmitting(false)
      })
  }

  return {
    checkIn,
    checkOut,
    roomType,
    guests,
    guestName,
    guestPhone,
    notes,
    nights,
    isSubmitting,
    formError,
    submittedPreview,
    setCheckIn,
    setCheckOut,
    setRoomType,
    setGuests,
    setGuestName,
    setGuestPhone,
    setNotes,
    selectRoomAndScroll,
    handleSubmit,
  }
}

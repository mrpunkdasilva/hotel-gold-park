'use client'

import { useState, type FormEvent } from 'react'
import { HOTEL_INFO } from '@/lib/hotel-data'

export interface AvaliarViewModel {
  rating: number
  guestName: string
  roomOrDate: string
  feedback: string
  feedbackError: string | null
  feedbackSubmitted: boolean
  isPositive: boolean
  isNegative: boolean
  googleReviewsUrl: string
  setRating: (value: number) => void
  setGuestName: (value: string) => void
  setRoomOrDate: (value: string) => void
  setFeedback: (value: string) => void
  handleInternalSubmit: (event: FormEvent<HTMLFormElement>) => void
}

/** ViewModel hook for Assisted Post-Checkout Review Triage (/avaliar). */
export function useAvaliarPage(): AvaliarViewModel {
  const [rating, setRatingState] = useState<number>(0)
  const [guestName, setGuestName] = useState<string>('')
  const [roomOrDate, setRoomOrDate] = useState<string>('')
  const [feedback, setFeedback] = useState<string>('')
  const [feedbackError, setFeedbackError] = useState<string | null>(null)
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false)

  const setRating = (value: number) => {
    setRatingState(value)
    setFeedbackError(null)
    setFeedbackSubmitted(false)

    if (value >= 4) {
      void fetch('/api/v1/reviews', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          rating: value,
        }),
      }).catch(() => {
        // Non-blocking metrics recording
      })
    }
  }

  const isPositive = rating >= 4
  const isNegative = rating > 0 && rating <= 3

  const handleInternalSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!feedback.trim()) {
      setFeedbackError('Por favor, conte o que podemos melhorar em sua próxima estadia.')
      return
    }

    setFeedbackError(null)
    setFeedbackSubmitted(true)

    const commentText = roomOrDate.trim()
      ? `[${roomOrDate.trim()}] ${feedback.trim()}`
      : feedback.trim()

    void fetch('/api/v1/reviews', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        rating,
        guestName: guestName.trim() || undefined,
        comment: commentText,
      }),
    }).catch(() => {
      // Keep UI confirmation resilient
    })
  }

  return {
    rating,
    guestName,
    roomOrDate,
    feedback,
    feedbackError,
    feedbackSubmitted,
    isPositive,
    isNegative,
    googleReviewsUrl: HOTEL_INFO.googleReviewsUrl,
    setRating,
    setGuestName,
    setRoomOrDate,
    setFeedback,
    handleInternalSubmit,
  }
}

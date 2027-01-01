'use client'

import { useCallback, useState, type FormEvent } from 'react'
import type {
  FrontDeskMovement,
  HotelRoom,
  HotelRoomStatus,
  HousekeepingRoom,
  HousekeepingStatus,
} from '@opalacorp/ametista'

export interface ApiRoomDto {
  id: string
  code: string
  name: string
  category: 'DOUBLE' | 'TRIPLE'
  maxGuests: number
  baseRateBrl: number
  directRateBrl: number
  status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE'
  amenities: string[]
  updatedAt: string
}

export interface ApiReservationDto {
  id: string
  roomCategory: 'DOUBLE' | 'TRIPLE'
  checkIn: string
  checkOut: string
  nights: number
  guestCount: number
  guestName: string
  guestPhone: string
  notes?: string
  nightlyRateBrl: number
  estimatedTotalBrl: number
  status: 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED'
  whatsappUrl: string
  createdAt: string
}

export interface ApiCorporateQuoteDto {
  id: string
  companyName: string
  contactName: string
  contactPhone: string
  roomCount: number
  roomCategory: 'DOUBLE' | 'TRIPLE' | 'MIXED'
  checkIn: string
  checkOut: string
  nights: number
  needsVanParking: boolean
  vanCount: number
  needsNfe: boolean
  notes?: string
  estimatedBaseTotalBrl: number
  quotedTotalBrl?: number
  status: 'NEW' | 'QUOTED' | 'APPROVED' | 'DECLINED'
  whatsappUrl: string
  createdAt: string
}

export interface ApiReviewDto {
  id: string
  rating: number
  guestName?: string
  comment?: string
  triage: 'GOOGLE_REDIRECT' | 'INTERNAL_FEEDBACK'
  status: 'PUBLISHED_TO_GOOGLE' | 'PENDING_MANAGEMENT' | 'RESOLVED'
  resolutionNote?: string
  createdAt: string
}

export interface AdminViewModel {
  tokenInput: string
  isAuthenticated: boolean
  isLoading: boolean
  authError: string | null
  actionFeedback: string | null
  activeTab: string
  rooms: ApiRoomDto[]
  newRoomCode: string
  newRoomName: string
  newRoomCategory: 'DOUBLE' | 'TRIPLE'
  newRoomRate: number
  frontDeskRooms: HotelRoom[]
  movements: FrontDeskMovement[]
  housekeepingRooms: HousekeepingRoom[]
  reservations: ApiReservationDto[]
  quotes: ApiCorporateQuoteDto[]
  reviews: ApiReviewDto[]
  setTokenInput: (value: string) => void
  setActiveTab: (value: string) => void
  handleLogin: (event: FormEvent<HTMLFormElement>) => void
  handleLogout: () => void
  refreshAll: () => Promise<void>
  handleRoomStatusChange: (roomId: string, status: ApiRoomDto['status']) => Promise<void>
  setNewRoomCode: (value: string) => void
  setNewRoomName: (value: string) => void
  setNewRoomCategory: (value: 'DOUBLE' | 'TRIPLE') => void
  setNewRoomRate: (value: number) => void
  handleCreateRoom: (event: FormEvent<HTMLFormElement>) => Promise<void>
  handleReservationStatus: (
    reservationId: string,
    status: ApiReservationDto['status'],
  ) => Promise<void>
  handleQuoteStatus: (
    quoteId: string,
    status: ApiCorporateQuoteDto['status'],
    quotedTotalBrl?: number,
  ) => Promise<void>
  handleResolveReview: (reviewId: string) => Promise<void>
  handleHousekeepingTaskToggle: (roomId: string, taskId: string, completed: boolean) => void
  handleHousekeepingLinenRestock: (roomId: string, itemId: string, restocked: boolean) => void
  handleHousekeepingStatusChange: (roomId: string, status: HousekeepingStatus) => void
}

const INITIAL_HOUSEKEEPING: HousekeepingRoom[] = [
  {
    id: 'hk-101',
    roomNumber: '101',
    floor: 1,
    status: 'clean',
    priority: 'normal',
    nextCheckInTime: '14:00',
    assignedTo: 'Equipe Manhã',
    checklist: [
      { id: 't1', label: 'Troca completa de enxoval e fronhas', completed: true },
      { id: 't2', label: 'Higienização de banheiro e box', completed: true },
      { id: 't3', label: 'Conferência de ar-condicionado e TV', completed: true },
    ],
    linenRestock: [
      { id: 'l1', item: 'Toalhas de banho', quantity: 2, restocked: true },
      { id: 'l2', item: 'Lençol casal', quantity: 1, restocked: true },
    ],
  },
  {
    id: 'hk-102',
    roomNumber: '102',
    floor: 1,
    status: 'dirty',
    priority: 'urgent',
    nextCheckInTime: '13:30',
    assignedTo: 'Camareira Turno A',
    checklist: [
      { id: 't1', label: 'Troca completa de enxoval e fronhas', completed: false },
      { id: 't2', label: 'Higienização de banheiro e conferência de chuveiro', completed: false },
      { id: 't3', label: 'Reposição de amenidades', completed: false },
    ],
    linenRestock: [
      { id: 'l1', item: 'Toalhas de banho', quantity: 2, restocked: false },
      { id: 'l2', item: 'Tapete de banheiro', quantity: 1, restocked: false },
    ],
  },
]

function mapApiRoomToFrontDesk(room: ApiRoomDto): HotelRoom {
  const statusMap: Record<ApiRoomDto['status'], HotelRoomStatus> = {
    AVAILABLE: 'available',
    OCCUPIED: 'occupied',
    MAINTENANCE: 'maintenance',
  }

  return {
    id: room.id,
    number: room.code,
    floor: room.code.startsWith('2') ? 2 : 1,
    wing: room.category === 'TRIPLE' ? 'Ala Triplo' : 'Ala Duplo',
    category: room.name,
    status: statusMap[room.status],
    maintenanceReason:
      room.status === 'MAINTENANCE' ? 'Bloqueado via painel administrativo' : undefined,
  }
}

/** ViewModel hook for Produto 3 — Sistema Completo Admin Dashboard (/admin). */
export function useAdminPage(): AdminViewModel {
  const [tokenInput, setTokenInput] = useState('')
  const [activeToken, setActiveToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [authError, setAuthError] = useState<string | null>(null)
  const [actionFeedback, setActionFeedback] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('front-desk')

  const [rooms, setRooms] = useState<ApiRoomDto[]>([])
  const [newRoomCode, setNewRoomCode] = useState('')
  const [newRoomName, setNewRoomName] = useState('')
  const [newRoomCategory, setNewRoomCategory] = useState<'DOUBLE' | 'TRIPLE'>('DOUBLE')
  const [newRoomRate, setNewRoomRate] = useState(230)
  const [reservations, setReservations] = useState<ApiReservationDto[]>([])
  const [quotes, setQuotes] = useState<ApiCorporateQuoteDto[]>([])
  const [reviews, setReviews] = useState<ApiReviewDto[]>([])
  const [housekeepingRooms, setHousekeepingRooms] =
    useState<HousekeepingRoom[]>(INITIAL_HOUSEKEEPING)

  const fetchDashboardData = useCallback(async (token: string) => {
    setIsLoading(true)
    setAuthError(null)
    try {
      const headers = { 'x-admin-token': token }
      const [roomsRes, resRes, quotesRes, reviewsRes] = await Promise.all([
        fetch('/api/v1/rooms'),
        fetch('/api/v1/reservations', { headers }),
        fetch('/api/v1/corporate-quotes', { headers }),
        fetch('/api/v1/reviews', { headers }),
      ])

      if (resRes.status === 401 || quotesRes.status === 401 || reviewsRes.status === 401) {
        setAuthError('Token administrativo inválido ou não autorizado.')
        setActiveToken(null)
        return
      }

      const [roomsJson, resJson, quotesJson, reviewsJson] = await Promise.all([
        roomsRes.json() as Promise<{ data?: ApiRoomDto[] }>,
        resRes.json() as Promise<{ data?: ApiReservationDto[] }>,
        quotesRes.json() as Promise<{ data?: ApiCorporateQuoteDto[] }>,
        reviewsRes.json() as Promise<{ data?: ApiReviewDto[] }>,
      ])

      setRooms(roomsJson.data ?? [])
      setReservations(resJson.data ?? [])
      setQuotes(quotesJson.data ?? [])
      setReviews(reviewsJson.data ?? [])
      setActiveToken(token)
    } catch {
      setAuthError('Não foi possível conectar à API do Hotel Gold Park.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = tokenInput.trim()
    if (!trimmed) {
      setAuthError('Informe o token administrativo para acessar o painel.')
      return
    }
    void fetchDashboardData(trimmed)
  }

  const handleLogout = () => {
    setActiveToken(null)
    setTokenInput('')
    setActionFeedback(null)
    setAuthError(null)
  }

  const refreshAll = async () => {
    if (!activeToken) return
    await fetchDashboardData(activeToken)
  }

  const handleRoomStatusChange = async (roomId: string, status: ApiRoomDto['status']) => {
    if (!activeToken) return
    const res = await fetch(`/api/v1/rooms/${encodeURIComponent(roomId)}`, {
      method: 'PATCH',
      headers: {
        'content-type': 'application/json',
        'x-admin-token': activeToken,
      },
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      setActionFeedback(`Quarto atualizado para ${status}.`)
      await fetchDashboardData(activeToken)
    }
  }

  const handleCreateRoom = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!activeToken) return
    if (!newRoomCode.trim() || !newRoomName.trim()) {
      setActionFeedback('Informe código e nome do quarto para cadastrar.')
      return
    }
    const res = await fetch('/api/v1/rooms', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-admin-token': activeToken,
      },
      body: JSON.stringify({
        code: newRoomCode.trim(),
        name: newRoomName.trim(),
        category: newRoomCategory,
        baseRateBrl: newRoomRate,
      }),
    })
    if (res.ok) {
      setActionFeedback(`Quarto ${newRoomCode.trim()} cadastrado com sucesso.`)
      setNewRoomCode('')
      setNewRoomName('')
      await fetchDashboardData(activeToken)
    } else {
      const err = (await res.json()) as { error?: { message?: string } }
      setActionFeedback(err.error?.message ?? 'Erro ao cadastrar quarto.')
    }
  }

  const handleReservationStatus = async (
    reservationId: string,
    status: ApiReservationDto['status'],
  ) => {
    if (!activeToken) return
    const res = await fetch(
      `/api/v1/reservations/${encodeURIComponent(reservationId)}/status`,
      {
        method: 'PATCH',
        headers: {
          'content-type': 'application/json',
          'x-admin-token': activeToken,
        },
        body: JSON.stringify({ status }),
      },
    )
    if (res.ok) {
      setActionFeedback(`Pré-reserva atualizada para ${status}.`)
      await fetchDashboardData(activeToken)
    } else {
      const err = (await res.json()) as { error?: { message?: string } }
      setActionFeedback(err.error?.message ?? 'Transição de status inválida.')
    }
  }

  const handleQuoteStatus = async (
    quoteId: string,
    status: ApiCorporateQuoteDto['status'],
    quotedTotalBrl?: number,
  ) => {
    if (!activeToken) return
    const res = await fetch(`/api/v1/corporate-quotes/${encodeURIComponent(quoteId)}`, {
      method: 'PATCH',
      headers: {
        'content-type': 'application/json',
        'x-admin-token': activeToken,
      },
      body: JSON.stringify({ status, quotedTotalBrl }),
    })
    if (res.ok) {
      setActionFeedback(`Cotação corporativa atualizada para ${status}.`)
      await fetchDashboardData(activeToken)
    }
  }

  const handleResolveReview = async (reviewId: string) => {
    if (!activeToken) return
    const res = await fetch(`/api/v1/reviews/${encodeURIComponent(reviewId)}/resolve`, {
      method: 'PATCH',
      headers: {
        'content-type': 'application/json',
        'x-admin-token': activeToken,
      },
      body: JSON.stringify({
        resolutionNote: 'Tratado pela gerência via painel administrativo.',
      }),
    })
    if (res.ok) {
      setActionFeedback('Feedback interno marcado como resolvido.')
      await fetchDashboardData(activeToken)
    }
  }

  const handleHousekeepingTaskToggle = (roomId: string, taskId: string, completed: boolean) => {
    setHousekeepingRooms((prev) =>
      prev.map((room) =>
        room.id === roomId
          ? {
              ...room,
              checklist: room.checklist.map((task) =>
                task.id === taskId ? { ...task, completed } : task,
              ),
            }
          : room,
      ),
    )
  }

  const handleHousekeepingLinenRestock = (roomId: string, itemId: string, restocked: boolean) => {
    setHousekeepingRooms((prev) =>
      prev.map((room) =>
        room.id === roomId
          ? {
              ...room,
              linenRestock: room.linenRestock.map((item) =>
                item.id === itemId ? { ...item, restocked } : item,
              ),
            }
          : room,
      ),
    )
  }

  const handleHousekeepingStatusChange = (roomId: string, status: HousekeepingStatus) => {
    setHousekeepingRooms((prev) =>
      prev.map((room) => (room.id === roomId ? { ...room, status } : room)),
    )
  }

  const frontDeskRooms: HotelRoom[] = rooms.map(mapApiRoomToFrontDesk)
  const movements: FrontDeskMovement[] = reservations
    .filter((r) => r.status === 'PENDING' || r.status === 'CONFIRMED' || r.status === 'CHECKED_IN')
    .slice(0, 6)
    .map((r, index) => ({
      id: r.id,
      type: r.status === 'CHECKED_IN' ? 'check-out' : 'check-in',
      roomId: rooms[index]?.id ?? 'room-double-101',
      roomNumber: r.roomCategory === 'TRIPLE' ? '201' : '101',
      guestName: r.guestName,
      time: r.status === 'CHECKED_IN' ? '12:00' : '14:00',
      reservationCode: r.id.slice(0, 8).toUpperCase(),
      completed: false,
    }))

  return {
    tokenInput,
    isAuthenticated: Boolean(activeToken),
    isLoading,
    authError,
    actionFeedback,
    activeTab,
    rooms,
    newRoomCode,
    newRoomName,
    newRoomCategory,
    newRoomRate,
    frontDeskRooms,
    movements,
    housekeepingRooms,
    reservations,
    quotes,
    reviews,
    setTokenInput,
    setActiveTab,
    handleLogin,
    handleLogout,
    refreshAll,
    handleRoomStatusChange,
    setNewRoomCode,
    setNewRoomName,
    setNewRoomCategory,
    setNewRoomRate,
    handleCreateRoom,
    handleReservationStatus,
    handleQuoteStatus,
    handleResolveReview,
    handleHousekeepingTaskToggle,
    handleHousekeepingLinenRestock,
    handleHousekeepingStatusChange,
  }
}

import type { AccommodationCardProps, FeatureGridItem } from '@opalacorp/ametista'

export const HOTEL_INFO = {
  name: 'Hotel Gold Park',
  legalName: 'Gold Park Hotel Ltda. - ME',
  cnpj: '42.896.201/0001-69',
  address: 'Av. Itararé, 26 – Parque Paulista / Vila Bela, Franco da Rocha - SP',
  cep: '07842-000',
  whatsappNumber: '5511981473600',
  whatsappDisplay: '(11) 98147-3600',
  phoneDisplay: '(11) 4443-7020',
  instagramHandle: '@hotelgoldpark',
  instagramUrl: 'https://instagram.com/hotelgoldpark',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Itarare,+26,+Franco+da+Rocha+-+SP',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Hotel+Gold+Park+Franco+da+Rocha',
} as const

export type RoomCategory = 'duplo' | 'triplo'

export interface DirectBookingParams {
  checkIn: string
  checkOut: string
  roomType: RoomCategory
  guests: number
  guestName: string
  guestPhone: string
  notes?: string
}

export interface CorporateQuoteParams {
  companyName: string
  contactName: string
  contactPhone: string
  checkIn: string
  roomsCount: number
  nightsCount: number
  needsVanParking: boolean
  needsInvoice: boolean
  notes?: string
}

/**
 * Calculates the number of nights between two ISO date strings (YYYY-MM-DD).
 * Returns 0 when dates are invalid or check-out is not after check-in.
 */
export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0
  const start = new Date(`${checkIn}T12:00:00`)
  const end = new Date(`${checkOut}T12:00:00`)
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0
  const diffMs = end.getTime() - start.getTime()
  if (diffMs <= 0) return 0
  return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

/** Formats YYYY-MM-DD into DD/MM/YYYY for WhatsApp messages. */
export function formatBrazilianDate(isoDate: string): string {
  const parts = isoDate.split('-')
  if (parts.length !== 3) return isoDate
  const [year, month, day] = parts
  return `${day}/${month}/${year}`
}

/** Builds a WhatsApp deep link and formatted text for direct room reservation. */
export function buildDirectBookingWhatsAppUrl(params: DirectBookingParams): {
  url: string
  message: string
} {
  const nights = calculateNights(params.checkIn, params.checkOut)
  const roomLabel = params.roomType === 'triplo' ? 'Triplo' : 'Duplo'
  const lines = [
    'Olá, Hotel Gold Park! Gostaria de solicitar uma RESERVA DIRETA:',
    `- Check-in: ${formatBrazilianDate(params.checkIn)} | Check-out: ${formatBrazilianDate(params.checkOut)} (${nights} ${nights === 1 ? 'diária' : 'diárias'})`,
    `- Quarto: ${roomLabel} (${params.guests} ${params.guests === 1 ? 'hóspede' : 'hóspedes'})`,
    `- Nome: ${params.guestName.trim()}`,
    `- Telefone: ${params.guestPhone.trim()}`,
  ]
  if (params.notes?.trim()) {
    lines.push(`- Observação: ${params.notes.trim()}`)
  }

  const message = lines.join('\n')
  const url = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`
  return { url, message }
}

/** Builds a WhatsApp deep link and formatted text for corporate/group quotes. */
export function buildCorporateQuoteWhatsAppUrl(params: CorporateQuoteParams): {
  url: string
  message: string
} {
  const lines = [
    'Olá, Hotel Gold Park! Gostaria de solicitar uma COTAÇÃO CORPORATIVA:',
    `- Empresa: ${params.companyName.trim()}`,
    `- Responsável: ${params.contactName.trim()}`,
    `- Telefone/WhatsApp: ${params.contactPhone.trim()}`,
    `- Chegada prevista: ${formatBrazilianDate(params.checkIn)}`,
    `- Quartos: ${params.roomsCount} | Diárias estimadas: ${params.nightsCount}`,
    `- Vaga para van/caminhão leve: ${params.needsVanParking ? 'Sim' : 'Não'}`,
    `- Solicita NF-e / faturamento: ${params.needsInvoice ? 'Sim' : 'Não'}`,
  ]
  if (params.notes?.trim()) {
    lines.push(`- Observação: ${params.notes.trim()}`)
  }

  const message = lines.join('\n')
  const url = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`
  return { url, message }
}

export const ROOM_CATALOG: readonly (Omit<AccommodationCardProps, 'onSelectAccommodation'> & {
  id: RoomCategory
})[] = [
  {
    id: 'duplo',
    title: 'Quarto Duplo — Conforto & Negócios',
    location: 'Franco da Rocha, SP • Tarifa Direta',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80',
        alt: 'Quarto Duplo do Hotel Gold Park com cama de casal ou duas camas, ar-condicionado e TV',
      },
    ],
    badges: [
      { label: 'Café da manhã incluso', tone: 'success' },
      { label: 'Reserva Direta', tone: 'primary' },
    ],
    rating: 4.1,
    reviewCount: 120,
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    nightlyRate: 220,
    nights: 1,
    amenities: {
      'remote-work': ['Wi-Fi gratuito', 'Bancada de apoio', 'Tomadas próximas à cama'],
      safety: ['Recepção 24 horas', 'Estacionamento privativo gratuito'],
    },
    pointsOfInterest: [
      { name: 'Parque Municipal Benedito Bueno de Morais', distance: '5 min de carro' },
      { name: 'Parque Estadual do Juquery', distance: '10 min de carro' },
      { name: 'Estação Franco da Rocha (CPTM Linha 7-Rubi)', distance: '7 min de carro' },
    ],
  },
  {
    id: 'triplo',
    title: 'Quarto Triplo — Famílias & Equipes',
    location: 'Franco da Rocha, SP • Tarifa Direta',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80',
        alt: 'Quarto Triplo do Hotel Gold Park ideal para famílias e equipes corporativas',
      },
    ],
    badges: [
      { label: 'Ideal para equipes', tone: 'primary' },
      { label: 'Estacionamento amplo', tone: 'success' },
    ],
    rating: 4.0,
    reviewCount: 84,
    guests: 3,
    bedrooms: 1,
    bathrooms: 1,
    nightlyRate: 290,
    nights: 1,
    amenities: {
      'remote-work': ['Wi-Fi gratuito', 'TV tela plana', 'Ar-condicionado'],
      safety: ['Recepção 24 horas', 'Vagas para vans e utilitários'],
    },
    pointsOfInterest: [
      { name: 'Parque Municipal Benedito Bueno de Morais', distance: '5 min de carro' },
      { name: 'Parque Estadual do Juquery', distance: '10 min de carro' },
      { name: 'Centro de Franco da Rocha', distance: '6 min de carro' },
    ],
  },
]

export const HOTEL_DIFFERENTIALS_DATA: readonly Omit<FeatureGridItem, 'icon'>[] = [
  {
    id: 'breakfast',
    title: 'Café da Manhã Incluso',
    description:
      'Café da manhã continental servido diariamente na diária, ideal para quem sai cedo para trabalhar ou viajar.',
  },
  {
    id: 'reception-24h',
    title: 'Recepção 24 Horas',
    description:
      'Atendimento presencial a qualquer hora do dia ou da noite para check-in flexível e suporte completo.',
  },
  {
    id: 'van-parking',
    title: 'Estacionamento para Vans',
    description:
      'Estacionamento privativo gratuito e amplo, preparado para carros, vans e veículos de equipes técnicas.',
  },
  {
    id: 'comfort',
    title: 'Ar-Condicionado & Wi-Fi',
    description:
      'Quartos Duplos e Triplos com banheiro privativo, TV de tela plana, ar-condicionado e Wi-Fi gratuito.',
  },
]

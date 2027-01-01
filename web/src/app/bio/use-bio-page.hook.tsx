'use client'

import { Badge, type QuickActionsItem } from '@opalacorp/ametista'
import { Building2, Camera, MapPin, MessageCircle, Star } from 'lucide-react'
import { HOTEL_INFO } from '@/lib/hotel-data'

export interface BioViewModel {
  whatsappDirectUrl: string
  quickLinks: readonly QuickActionsItem[]
}

/** ViewModel hook for Produto 1 — Link-in-Bio (/bio). */
export function useBioPage(): BioViewModel {
  const whatsappDirectUrl = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá, Hotel Gold Park! Vim pelo link da bio e gostaria de solicitar uma reserva direta.',
  )}`

  const quickLinks: readonly QuickActionsItem[] = [
    {
      id: 'whatsapp-reserva',
      label: 'Reserva Direta no WhatsApp',
      description: 'Garanta tarifa direta sem comissão de aplicativos • (11) 98147-3600',
      icon: <MessageCircle aria-hidden="true" className="size-5" />,
      badge: <Badge tone="primary">Tarifa Direta</Badge>,
      href: whatsappDirectUrl,
      target: '_blank',
      tone: 'primary',
    },
    {
      id: 'cotacao-empresas',
      label: 'Cotação Empresas & Vans',
      description: 'Orçamento rápido para equipes, múltiplas diárias, vaga de van e NF-e',
      icon: <Building2 aria-hidden="true" className="size-5" />,
      href: '/corporativo',
      tone: 'neutral',
    },
    {
      id: 'como-chegar',
      label: 'Como Chegar — Av. Itararé, 26',
      description: 'Parque Paulista / Vila Bela, Franco da Rocha - SP (abrir no Google Maps)',
      icon: <MapPin aria-hidden="true" className="size-5" />,
      href: HOTEL_INFO.mapsUrl,
      target: '_blank',
      tone: 'neutral',
    },
    {
      id: 'avaliar-estadia',
      label: 'Avaliar Estadia',
      description: 'Conte como foi sua experiência no Hotel Gold Park em menos de 1 minuto',
      icon: <Star aria-hidden="true" className="size-5" />,
      href: '/avaliar',
      tone: 'neutral',
    },
    {
      id: 'instagram',
      label: `Instagram ${HOTEL_INFO.instagramHandle}`,
      description: 'Acompanhe novidades, quartos e dicas de Franco da Rocha',
      icon: <Camera aria-hidden="true" className="size-5" />,
      href: HOTEL_INFO.instagramUrl,
      target: '_blank',
      tone: 'neutral',
    },
  ]

  return {
    whatsappDirectUrl,
    quickLinks,
  }
}

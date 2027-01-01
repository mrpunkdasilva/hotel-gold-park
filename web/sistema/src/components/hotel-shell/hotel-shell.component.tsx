'use client'

import type { ReactNode } from 'react'
import {
  AnnouncementBar,
  Box,
  Footer,
  Header,
  Img,
  Inline,
  Link,
  Nav,
  Span,
} from '@opalacorp/ametista'
import { MessageCircle } from 'lucide-react'
import { HOTEL_INFO } from '@/lib/hotel-data'

export interface HotelShellProps {
  children: ReactNode
  hideAnnouncement?: boolean
}

const NAV_LINKS = [
  { label: 'Quartos', href: '/#quartos' },
  { label: 'Simulador', href: '/#simulador' },
  { label: 'Corporativo & Vans', href: '/corporativo' },
  { label: 'Link-in-Bio', href: '/bio' },
  { label: 'Avaliar Estadia', href: '/avaliar' },
  { label: 'Painel Admin', href: '/admin' },
] as const

/**
 * Shared semantic shell (Header + Footer) built exclusively with @opalacorp/ametista.
 */
export function HotelShell({ children, hideAnnouncement = false }: HotelShellProps) {
  const directWhatsappHref = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá, Hotel Gold Park! Gostaria de consultar disponibilidade e tarifa direta.',
  )}`

  return (
    <Box className="flex min-h-screen flex-col bg-am-background text-am-foreground">
      <Header
        sticky
        variant="surface"
        announcement={
          hideAnnouncement ? undefined : (
            <AnnouncementBar tone="primary">
              Reserve direto pelo WhatsApp sem taxas de intermediários • Recepção 24h
            </AnnouncementBar>
          )
        }
        brand={
          <Link
            href="/"
            underline="none"
            variant="inherit"
            className="inline-flex items-center gap-2.5 font-bold tracking-tight"
          >
            <Img
              src="/images/logo-gold-park.png"
              alt={HOTEL_INFO.name}
              className="size-9 shrink-0 rounded-am-sm object-cover"
            />
            <Span className="text-base sm:text-lg">{HOTEL_INFO.name}</Span>
          </Link>
        }
        navigation={
          <Nav aria-label="Navegação principal">
            <Inline space={5} align="center">
              {NAV_LINKS.map((item) => (
                <Link key={item.href} href={item.href} variant="subtle" underline="hover" size="sm">
                  {item.label}
                </Link>
              ))}
            </Inline>
          </Nav>
        }
        mobileMenuTitle="Menu Hotel Gold Park"
        mobileMenuItems={NAV_LINKS.map((item) => ({
          id: item.href,
          label: item.label,
          href: item.href,
        }))}
        actions={
          <Link
            href={directWhatsappHref}
            external
            showExternalIcon={false}
            underline="none"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-am-md bg-am-primary px-3 py-1.5 text-xs font-semibold text-am-primary-fg hover:bg-am-primary-hover sm:text-sm"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            <Span>WhatsApp</Span>
          </Link>
        }
      />

      <Box className="flex-1">{children}</Box>

      <Footer
        variant="muted"
        brand={
          <Inline space={2} align="center">
            <Img
              src="/images/logo-gold-park.png"
              alt={HOTEL_INFO.name}
              className="size-8 shrink-0 rounded-am-sm object-cover"
            />
            <Span className="text-base font-bold text-am-foreground">{HOTEL_INFO.name}</Span>
          </Inline>
        }
        description={`${HOTEL_INFO.address} • CEP ${HOTEL_INFO.cep} • Recepção 24h • Fixo: ${HOTEL_INFO.phoneDisplay}`}
        columns={[
          {
            title: 'Reserva & Atendimento',
            links: [
              { label: 'Simular Reserva Direta', href: '/#simulador' },
              { label: 'Cotação Empresas & Vans', href: '/corporativo' },
              { label: 'Avaliar Estadia', href: '/avaliar' },
              { label: 'Link-in-Bio', href: '/bio' },
              { label: 'Painel Admin', href: '/admin' },
              { label: 'Política de Privacidade', href: '/privacidade' },
            ],
          },
          {
            title: 'Canais Oficiais',
            links: [
              { label: `WhatsApp ${HOTEL_INFO.whatsappDisplay}`, href: directWhatsappHref, external: true },
              { label: `Instagram ${HOTEL_INFO.instagramHandle}`, href: HOTEL_INFO.instagramUrl, external: true },
              { label: 'Ver no Google Maps', href: HOTEL_INFO.mapsUrl, external: true },
            ],
          },
        ]}
        copyright={`${HOTEL_INFO.legalName} — CNPJ ${HOTEL_INFO.cnpj}`}
      />
    </Box>
  )
}

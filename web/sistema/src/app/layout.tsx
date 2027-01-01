import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { AppProviders } from '@/components/app-providers/app-providers.component'
import { HOTEL_INFO } from '@/lib/hotel-data'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hotel Gold Park | Hotel em Franco da Rocha SP — Reserva Direta',
  description:
    'Hotel Gold Park em Franco da Rocha, SP. Quartos Duplos e Triplos com café da manhã incluso, recepção 24h e estacionamento gratuito para carros e vans. Reserve direto pelo WhatsApp.',
  icons: {
    icon: '/images/logo-gold-park.png',
    apple: '/images/logo-gold-park.png',
  },
  openGraph: {
    title: 'Hotel Gold Park | Hotel em Franco da Rocha SP',
    description:
      'Tarifa direta sem comissão de intermediários. Café da manhã incluso, recepção 24h e estacionamento amplo para vans na Av. Itararé, 26.',
    locale: 'pt_BR',
    type: 'website',
  },
}

const HOTEL_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: HOTEL_INFO.name,
  legalName: HOTEL_INFO.legalName,
  telephone: '+55-11-98147-3600',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Av. Itararé, 26 – Parque Paulista / Vila Bela',
    addressLocality: 'Franco da Rocha',
    addressRegion: 'SP',
    postalCode: HOTEL_INFO.cep,
    addressCountry: 'BR',
  },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Café da manhã incluso', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Recepção 24 horas', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Estacionamento gratuito para vans', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Wi-Fi gratuito', value: true },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(HOTEL_JSON_LD) }}
        />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}

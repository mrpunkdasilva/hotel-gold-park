'use client'

import {
  Box,
  Container,
  Heading,
  Inline,
  Link,
  Main,
  ProfileCard,
  QuickActions,
  Stack,
  Text,
} from '@opalacorp/ametista'
import { ArrowLeft } from 'lucide-react'
import { HOTEL_INFO } from '@/lib/hotel-data'
import type { BioViewModel } from './use-bio-page.hook'

export interface BioViewProps {
  viewModel: BioViewModel
}

/** Pure presentational view for Produto 1 — Link-in-Bio (/bio). */
export function BioView({ viewModel }: BioViewProps) {
  return (
    <Box className="min-h-screen bg-am-surface-muted py-8 text-am-foreground sm:py-12">
      <Main>
        <Container maxWidth="sm">
          <Stack space={6}>
            <Stack space={2} align="center" className="text-center">
              <Heading level={1} className="text-2xl font-bold tracking-tight text-am-foreground">
                {HOTEL_INFO.name}
              </Heading>
              <Text variant="body-small" color="muted">
                Acesso rápido para reservas diretas, equipes corporativas e localização em Franco da
                Rocha - SP
              </Text>
            </Stack>

            <ProfileCard
              name={HOTEL_INFO.name}
              subtitle="Hospedagem Comercial & Familiar • Franco da Rocha, SP"
              initials="GP"
              verified
              verifiedLabel="Hotel verificado"
              badge="Recepção 24h"
              status="online"
              statusLabel="Atendimento 24 horas"
              location="Av. Itararé, 26 – Parque Paulista / Vila Bela"
              bio="Quartos Duplos e Triplos com café da manhã incluso, ar-condicionado, Wi-Fi gratuito e estacionamento amplo para carros e vans."
              highlights={[
                'Café da manhã incluso',
                'Estacionamento para vans',
                'Recepção 24h',
                'Wi-Fi gratuito',
              ]}
              metrics={[
                { label: 'WhatsApp', value: HOTEL_INFO.whatsappDisplay },
                { label: 'Telefone Fixo', value: HOTEL_INFO.phoneDisplay },
                { label: 'Localização', value: 'Franco da Rocha' },
              ]}
              headingLevel="h2"
              variant="elevated"
            />

            <QuickActions
              title="Links rápidos"
              headingLevel="h2"
              layout="row"
              columns={2}
              items={viewModel.quickLinks}
            />

            <Inline justify="center" className="pt-2">
              <Link
                href="/"
                variant="subtle"
                underline="hover"
                size="sm"
                startIcon={<ArrowLeft aria-hidden="true" className="size-4" />}
              >
                Ir para o site completo e simulador de diárias
              </Link>
            </Inline>
          </Stack>
        </Container>
      </Main>
    </Box>
  )
}

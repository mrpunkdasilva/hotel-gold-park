'use client'

import {
  AccommodationCard,
  Alert,
  Badge,
  BookingCalculatorCard,
  Button,
  Card,
  Container,
  CopyButton,
  CTABanner,
  DatePicker,
  FeatureGrid,
  Form,
  Grid,
  Heading,
  Hero,
  Inline,
  Input,
  Link,
  Main,
  NumberInput,
  Region,
  Select,
  Span,
  Stack,
  Text,
  Textarea,
} from '@opalacorp/ametista'
import { Car, Clock, Coffee, MapPin, MessageCircle, Wifi } from 'lucide-react'
import { HotelShell } from '@/components/hotel-shell/hotel-shell.component'
import {
  HOTEL_DIFFERENTIALS_DATA,
  HOTEL_INFO,
  ROOM_CATALOG,
  type RoomCategory,
} from '@/lib/hotel-data'
import type { HomePageViewModel } from './use-home-page.hook'

export interface HomeViewProps {
  viewModel: HomePageViewModel
}

const DIFFERENTIAL_ICONS = {
  breakfast: <Coffee aria-hidden="true" className="size-5" />,
  'reception-24h': <Clock aria-hidden="true" className="size-5" />,
  'van-parking': <Car aria-hidden="true" className="size-5" />,
  comfort: <Wifi aria-hidden="true" className="size-5" />,
} as const

/** Pure presentational view for Produto 2 — Landing Page (/). */
export function HomeView({ viewModel }: HomeViewProps) {
  const differentialItems = HOTEL_DIFFERENTIALS_DATA.map((item) => ({
    ...item,
    icon: DIFFERENTIAL_ICONS[item.id as keyof typeof DIFFERENTIAL_ICONS],
  }))

  return (
    <HotelShell>
      <Main>
        <Hero layout="split" surface="gradient" spacing="default">
          <Hero.Content>
            <Hero.Eyebrow>Franco da Rocha • SP • Recepção 24 horas</Hero.Eyebrow>
            <Hero.Title as="h1">
              Hotel Gold Park: conforto e tarifa direta sem taxas de aplicativos
            </Hero.Title>
            <Hero.Description>
              Hospedagem prática na Av. Itararé, 26 para viajantes a trabalho, famílias e equipes
              corporativas. Reserve direto pelo WhatsApp em menos de 1 minuto.
            </Hero.Description>
            <Hero.Checklist
              items={[
                'Café da manhã continental incluso na diária',
                'Recepção 24 horas com atendimento direto',
                'Estacionamento privativo gratuito para carros e vans',
              ]}
            />
            <Hero.Actions>
              <Link
                href="#simulador"
                underline="none"
                className="inline-flex h-12 items-center justify-center rounded-am-md bg-am-primary px-6 text-base font-semibold text-am-primary-fg hover:bg-am-primary-hover"
              >
                Simular Reserva Direta
              </Link>
              <Link
                href="/corporativo"
                underline="none"
                className="inline-flex h-12 items-center justify-center rounded-am-md border border-am-border bg-am-secondary px-6 text-base font-semibold text-am-secondary-fg hover:bg-am-secondary-hover"
              >
                Cotação Empresas &amp; Vans
              </Link>
            </Hero.Actions>
          </Hero.Content>

          <Hero.Media>
            <BookingCalculatorCard
              title="Exemplo de Tarifa Direta — Quarto Duplo"
              nights={viewModel.nights > 0 ? viewModel.nights : 2}
              nightlyRate={220}
              seasonalLabel="Reserva Direta (sem comissão OTA)"
              addons={[]}
              reserveLabel="Simular minha estadia"
              onReserve={() => viewModel.selectRoomAndScroll('duplo')}
            />
          </Hero.Media>
        </Hero>

        <Region id="quartos" aria-label="Quartos disponíveis" className="py-12">
          <Container>
            <Stack space={8}>
              <Stack space={2} className="max-w-2xl">
                <Span className="text-xs font-semibold tracking-wider text-am-primary uppercase">
                  Acomodações
                </Span>
                <Heading level={2} className="text-3xl font-bold tracking-tight text-am-foreground">
                  Quartos Duplo e Triplo
                </Heading>
                <Text color="muted">
                  Todos os quartos contam com ar-condicionado, TV de tela plana, banheiro privativo,
                  Wi-Fi gratuito e café da manhã incluso.
                </Text>
              </Stack>

              <Grid columns={{ mobile: 1, tablet: 2 }} space={6}>
                {ROOM_CATALOG.map((room) => (
                  <AccommodationCard
                    key={room.id}
                    title={room.title}
                    location={room.location}
                    images={room.images}
                    badges={room.badges}
                    rating={room.rating}
                    reviewCount={room.reviewCount}
                    guests={room.guests}
                    bedrooms={room.bedrooms}
                    bathrooms={room.bathrooms}
                    nightlyRate={room.nightlyRate}
                    nights={viewModel.nights > 0 ? viewModel.nights : 1}
                    amenities={room.amenities}
                    pointsOfInterest={room.pointsOfInterest}
                    onSelectAccommodation={() => viewModel.selectRoomAndScroll(room.id)}
                  />
                ))}
              </Grid>
            </Stack>
          </Container>
        </Region>

        <FeatureGrid
          eyebrow="Diferenciais"
          title="Estrutura completa para sua estadia em Franco da Rocha"
          description="Pensado para quem busca descanso tranquilo, acesso rápido e atendimento 24 horas."
          columns={4}
          items={differentialItems}
          className="bg-am-surface-muted"
        />

        <Region id="simulador" aria-label="Simulador de Pré-Reserva Direta" className="py-12">
          <Container maxWidth="md">
            <Card variant="elevated" className="p-6 sm:p-8">
              <Stack space={6}>
                <Stack space={2}>
                  <Inline space={2} align="center">
                    <Badge tone="primary">Sem taxa de intermediação</Badge>
                    <Badge tone="success">Resposta rápida no WhatsApp</Badge>
                  </Inline>
                  <Heading level={2} className="text-2xl font-bold text-am-foreground sm:text-3xl">
                    Simulador de Pré-Reserva Direta
                  </Heading>
                  <Text color="muted">
                    Preencha as datas e seus dados para gerar o resumo pronto no WhatsApp do Hotel
                    Gold Park ({HOTEL_INFO.whatsappDisplay}).
                  </Text>
                </Stack>

                <Form onSubmit={viewModel.handleSubmit} spacing="md">
                  <Grid columns={{ mobile: 1, tablet: 2 }} space={4}>
                    <DatePicker
                      label="Data de Check-in"
                      required
                      value={viewModel.checkIn}
                      onChange={viewModel.setCheckIn}
                    />
                    <DatePicker
                      label="Data de Check-out"
                      required
                      value={viewModel.checkOut}
                      onChange={viewModel.setCheckOut}
                    />
                  </Grid>

                  <Grid columns={{ mobile: 1, tablet: 2 }} space={4}>
                    <Select
                      label="Tipo de Quarto"
                      required
                      value={viewModel.roomType}
                      onValueChange={(value) => {
                        if (value === 'duplo' || value === 'triplo') {
                          viewModel.setRoomType(value as RoomCategory)
                        }
                      }}
                      options={[
                        { label: 'Quarto Duplo (até 2 hóspedes)', value: 'duplo' },
                        { label: 'Quarto Triplo (até 3 hóspedes)', value: 'triplo' },
                      ]}
                    />
                    <NumberInput
                      label="Número de Hóspedes"
                      min={1}
                      max={3}
                      value={viewModel.guests}
                      onChange={(val) => viewModel.setGuests(val ?? 1)}
                    />
                  </Grid>

                  <Grid columns={{ mobile: 1, tablet: 2 }} space={4}>
                    <Input
                      label="Nome Completo"
                      placeholder="Ex.: Carlos Silva"
                      required
                      value={viewModel.guestName}
                      onChange={(e) => viewModel.setGuestName(e.target.value)}
                    />
                    <Input
                      label="Telefone / WhatsApp"
                      type="tel"
                      placeholder="(11) 99999-0000"
                      required
                      value={viewModel.guestPhone}
                      onChange={(e) => viewModel.setGuestPhone(e.target.value)}
                    />
                  </Grid>

                  <Textarea
                    label="Observações (opcional)"
                    placeholder="Ex.: Chegada prevista após 20h, precisa de vaga para van no estacionamento."
                    rows={3}
                    value={viewModel.notes}
                    onChange={(e) => viewModel.setNotes(e.target.value)}
                  />

                  {viewModel.nights > 0 ? (
                    <Alert tone="info" title="Resumo da estadia">
                      {viewModel.nights} {viewModel.nights === 1 ? 'diária selecionada' : 'diárias selecionadas'} •
                      Quarto {viewModel.roomType === 'triplo' ? 'Triplo' : 'Duplo'} • Café da manhã e
                      estacionamento inclusos.
                    </Alert>
                  ) : null}

                  {viewModel.formError ? (
                    <Alert tone="danger" title="Verifique os dados informados">
                      {viewModel.formError}
                    </Alert>
                  ) : null}

                  <Inline space={3} align="center">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      startIcon={<MessageCircle aria-hidden="true" className="size-5" />}
                    >
                      Enviar Pré-Reserva no WhatsApp
                    </Button>
                    {viewModel.submittedPreview ? (
                      <CopyButton
                        value={viewModel.submittedPreview.message}
                        label="Copiar resumo"
                        copiedLabel="Resumo copiado"
                        variant="secondary"
                        size="md"
                      />
                    ) : null}
                  </Inline>

                  {viewModel.submittedPreview ? (
                    <Alert tone="success" title="Resumo pronto para envio">
                      Caso o WhatsApp não tenha aberto automaticamente,{' '}
                      <Link href={viewModel.submittedPreview.url} external>
                        clique aqui para abrir no WhatsApp
                      </Link>{' '}
                      ou use o botão &ldquo;Copiar resumo&rdquo;.
                    </Alert>
                  ) : null}
                </Form>
              </Stack>
            </Card>
          </Container>
        </Region>

        <Region
          id="localizacao"
          aria-label="Localização e pontos próximos"
          className="bg-am-surface-muted py-12"
        >
          <Container>
            <Card variant="elevated" className="p-6 sm:p-8">
              <Grid columns={{ mobile: 1, desktop: 2 }} space={8} className="items-center">
                <Stack space={4}>
                  <Inline space={2} align="center">
                    <MapPin aria-hidden="true" className="size-5 text-am-primary" />
                    <Span className="text-xs font-semibold tracking-wider text-am-primary uppercase">
                      Localização Estratégica
                    </Span>
                  </Inline>
                  <Heading level={2} className="text-2xl font-bold text-am-foreground">
                    Av. Itararé, 26 — Franco da Rocha, SP
                  </Heading>
                  <Text color="muted">
                    Localizado no Parque Paulista / Vila Bela (CEP {HOTEL_INFO.cep}), com acesso
                    fácil ao centro, Estação Franco da Rocha (CPTM Linha 7-Rubi), Parque Municipal
                    Benedito Bueno de Morais e Parque Estadual do Juquery.
                  </Text>
                  <Inline space={3}>
                    <Link
                      href={HOTEL_INFO.mapsUrl}
                      external
                      underline="none"
                      className="inline-flex h-10 items-center justify-center rounded-am-md bg-am-primary px-4 text-sm font-semibold text-am-primary-fg hover:bg-am-primary-hover"
                    >
                      Abrir rota no Google Maps
                    </Link>
                    <Link
                      href="/corporativo"
                      underline="none"
                      className="inline-flex h-10 items-center justify-center rounded-am-md border border-am-border bg-am-secondary px-4 text-sm font-semibold text-am-secondary-fg hover:bg-am-secondary-hover"
                    >
                      Cotação Empresas &amp; Vans
                    </Link>
                  </Inline>
                </Stack>

                <Stack space={3} className="rounded-am-lg border border-am-border bg-am-surface-muted p-6">
                  <Heading level={3} className="text-base font-semibold text-am-foreground">
                    Informações de Contato
                  </Heading>
                  <Text variant="body-small">
                    WhatsApp Reservas: {HOTEL_INFO.whatsappDisplay}
                  </Text>
                  <Text variant="body-small">Telefone Fixo: {HOTEL_INFO.phoneDisplay}</Text>
                  <Text variant="body-small">Funcionamento: Recepção 24 horas</Text>
                  <Text variant="body-small">Instagram: {HOTEL_INFO.instagramHandle}</Text>
                </Stack>
              </Grid>
            </Card>
          </Container>
        </Region>

        <CTABanner
          title="Precisa hospedar sua equipe ou empresa?"
          description="Solicite uma cotação corporativa com múltiplos quartos, vaga para van e faturamento."
          variant="primary"
          align="split"
          primaryAction={
            <Link
              href="/corporativo"
              underline="none"
              className="inline-flex h-11 items-center justify-center rounded-am-md bg-am-background px-5 text-sm font-semibold text-am-foreground hover:opacity-90"
            >
              Cotação Corporativa
            </Link>
          }
          secondaryAction={
            <Link
              href="/avaliar"
              underline="none"
              className="inline-flex h-11 items-center justify-center rounded-am-md border border-current px-5 text-sm font-semibold text-inherit hover:opacity-90"
            >
              Avaliar Estadia
            </Link>
          }
        />
      </Main>
    </HotelShell>
  )
}

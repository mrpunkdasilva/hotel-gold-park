'use client'

import {
  Alert,
  Badge,
  Button,
  Card,
  Container,
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
  EmptyState,
  Form,
  Grid,
  GuestFolioCard,
  Heading,
  HotelFrontDeskPanel,
  HousekeepingBoard,
  Inline,
  Input,
  Link,
  Main,
  NumberInput,
  Region,
  Select,
  Stack,
  Tabs,
  Text,
  type TabItem,
} from '@opalacorp/ametista'
import { Lock, LogOut, RefreshCw } from 'lucide-react'
import { HotelShell } from '@/components/hotel-shell/hotel-shell.component'
import { HOTEL_INFO } from '@/lib/hotel-data'
import type { AdminViewModel } from './use-admin-page.hook'

export interface AdminViewProps {
  viewModel: AdminViewModel
}

function formatBrl(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

/** Pure presentational view for Produto 3 — Sistema Completo (/admin). */
export function AdminView({ viewModel }: AdminViewProps) {
  const tabs: TabItem[] = [
    {
      value: 'front-desk',
      label: `Recepção & Reservas (${viewModel.reservations.length})`,
      content: (
        <Stack space={6}>
          <HotelFrontDeskPanel
            hotelName={HOTEL_INFO.name}
            rooms={viewModel.frontDeskRooms}
            movements={viewModel.movements}
            onCheckIn={(roomId) => {
              void viewModel.handleRoomStatusChange(roomId, 'OCCUPIED')
            }}
            onCheckOut={(roomId) => {
              void viewModel.handleRoomStatusChange(roomId, 'AVAILABLE')
            }}
            onToggleMaintenance={(roomId, blocked) => {
              void viewModel.handleRoomStatusChange(roomId, blocked ? 'MAINTENANCE' : 'AVAILABLE')
            }}
          />

          <Card variant="outlined" className="p-5">
            <Stack space={4}>
              <Heading level={2} className="text-lg font-bold text-am-foreground">
                Cadastrar Novo Quarto
              </Heading>
              <Form
                onSubmit={(e) => {
                  void viewModel.handleCreateRoom(e)
                }}
                spacing="md"
              >
                <Grid columns={{ mobile: 1, tablet: 2, desktop: 4 }} space={4}>
                  <Input
                    label="Número / Código"
                    placeholder="Ex.: 203"
                    required
                    value={viewModel.newRoomCode}
                    onChange={(e) => viewModel.setNewRoomCode(e.target.value)}
                  />
                  <Input
                    label="Nome da Unidade"
                    placeholder="Ex.: Quarto Duplo Superior"
                    required
                    value={viewModel.newRoomName}
                    onChange={(e) => viewModel.setNewRoomName(e.target.value)}
                  />
                  <Select
                    label="Categoria"
                    value={viewModel.newRoomCategory}
                    onValueChange={(value) => {
                      if (value === 'DOUBLE' || value === 'TRIPLE') {
                        viewModel.setNewRoomCategory(value)
                      }
                    }}
                    options={[
                      { label: 'Duplo (até 2 hósp.)', value: 'DOUBLE' },
                      { label: 'Triplo (até 3 hósp.)', value: 'TRIPLE' },
                    ]}
                  />
                  <NumberInput
                    label="Tarifa Base (R$)"
                    min={50}
                    max={2000}
                    value={viewModel.newRoomRate}
                    onChange={(val) => viewModel.setNewRoomRate(val ?? 220)}
                  />
                </Grid>
                <Inline>
                  <Button type="submit" size="sm" variant="primary">
                    Adicionar Quarto
                  </Button>
                </Inline>
              </Form>
            </Stack>
          </Card>

          <Stack space={4}>
            <Heading level={2} className="text-xl font-bold text-am-foreground">
              Pré-Reservas Diretas (Site &amp; WhatsApp)
            </Heading>

            {viewModel.reservations.length === 0 ? (
              <EmptyState
                title="Nenhuma pré-reserva registrada"
                description="As solicitações enviadas no simulador da página inicial aparecem aqui."
              />
            ) : (
              <Grid columns={{ mobile: 1, tablet: 2 }} space={4}>
                {viewModel.reservations.map((reservation) => (
                  <Card key={reservation.id} variant="outlined" className="p-5">
                    <Stack space={3}>
                      <Inline justify="between" align="center">
                        <Heading level={3} className="text-base font-semibold text-am-foreground">
                          {reservation.guestName}
                        </Heading>
                        <Badge
                          tone={
                            reservation.status === 'CONFIRMED' || reservation.status === 'CHECKED_IN'
                              ? 'success'
                              : reservation.status === 'CANCELLED'
                                ? 'danger'
                                : 'primary'
                          }
                        >
                          {reservation.status}
                        </Badge>
                      </Inline>

                      <DescriptionList>
                        <Inline justify="between">
                          <DescriptionTerm>Categoria</DescriptionTerm>
                          <DescriptionDetails>
                            {reservation.roomCategory === 'TRIPLE' ? 'Triplo' : 'Duplo'} (
                            {reservation.guestCount} hósp.)
                          </DescriptionDetails>
                        </Inline>
                        <Inline justify="between">
                          <DescriptionTerm>Período</DescriptionTerm>
                          <DescriptionDetails>
                            {reservation.checkIn} até {reservation.checkOut} ({reservation.nights}{' '}
                            diárias)
                          </DescriptionDetails>
                        </Inline>
                        <Inline justify="between">
                          <DescriptionTerm>WhatsApp</DescriptionTerm>
                          <DescriptionDetails>{reservation.guestPhone}</DescriptionDetails>
                        </Inline>
                        <Inline justify="between">
                          <DescriptionTerm>Estimativa Direta</DescriptionTerm>
                          <DescriptionDetails>
                            {formatBrl(reservation.estimatedTotalBrl)}
                          </DescriptionDetails>
                        </Inline>
                      </DescriptionList>

                      {reservation.notes ? (
                        <Text variant="body-small" color="muted">
                          Obs.: {reservation.notes}
                        </Text>
                      ) : null}

                      <Inline space={2}>
                        {reservation.status === 'PENDING' ? (
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() => {
                              void viewModel.handleReservationStatus(reservation.id, 'CONFIRMED')
                            }}
                          >
                            Confirmar
                          </Button>
                        ) : null}
                        {reservation.status === 'CONFIRMED' ? (
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() => {
                              void viewModel.handleReservationStatus(reservation.id, 'CHECKED_IN')
                            }}
                          >
                            Fazer Check-in
                          </Button>
                        ) : null}
                        {reservation.status === 'CHECKED_IN' ? (
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => {
                              void viewModel.handleReservationStatus(reservation.id, 'CHECKED_OUT')
                            }}
                          >
                            Fazer Check-out
                          </Button>
                        ) : null}
                        {reservation.status === 'PENDING' || reservation.status === 'CONFIRMED' ? (
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => {
                              void viewModel.handleReservationStatus(reservation.id, 'CANCELLED')
                            }}
                          >
                            Cancelar
                          </Button>
                        ) : null}
                        <Link href={reservation.whatsappUrl} external size="sm">
                          Abrir WhatsApp
                        </Link>
                      </Inline>
                    </Stack>
                  </Card>
                ))}
              </Grid>
            )}
          </Stack>
        </Stack>
      ),
    },
    {
      value: 'corporate',
      label: `Cotações B2B (${viewModel.quotes.length})`,
      content: (
        <Stack space={4}>
          <Heading level={2} className="text-xl font-bold text-am-foreground">
            Pipeline de Cotações Corporativas &amp; Vans
          </Heading>
          {viewModel.quotes.length === 0 ? (
            <EmptyState
              title="Nenhuma cotação corporativa"
              description="Solicitações enviadas em /corporativo aparecem aqui."
            />
          ) : (
            <Grid columns={{ mobile: 1, tablet: 2 }} space={4}>
              {viewModel.quotes.map((quote) => (
                <Card key={quote.id} variant="outlined" className="p-5">
                  <Stack space={3}>
                    <Inline justify="between" align="center">
                      <Heading level={3} className="text-base font-semibold text-am-foreground">
                        {quote.companyName}
                      </Heading>
                      <Badge
                        tone={
                          quote.status === 'APPROVED'
                            ? 'success'
                            : quote.status === 'DECLINED'
                              ? 'danger'
                              : 'primary'
                        }
                      >
                        {quote.status}
                      </Badge>
                    </Inline>

                    <Inline space={2}>
                      {quote.needsVanParking ? (
                        <Badge tone="success">Vaga Van ({quote.vanCount})</Badge>
                      ) : null}
                      {quote.needsNfe ? <Badge tone="neutral">Requer NF-e</Badge> : null}
                    </Inline>

                    <DescriptionList>
                      <Inline justify="between">
                        <DescriptionTerm>Contato</DescriptionTerm>
                        <DescriptionDetails>
                          {quote.contactName} • {quote.contactPhone}
                        </DescriptionDetails>
                      </Inline>
                      <Inline justify="between">
                        <DescriptionTerm>Demanda</DescriptionTerm>
                        <DescriptionDetails>
                          {quote.roomCount} quartos • {quote.nights} diárias ({quote.checkIn})
                        </DescriptionDetails>
                      </Inline>
                      <Inline justify="between">
                        <DescriptionTerm>Base Estimada</DescriptionTerm>
                        <DescriptionDetails>
                          {formatBrl(quote.quotedTotalBrl ?? quote.estimatedBaseTotalBrl)}
                        </DescriptionDetails>
                      </Inline>
                    </DescriptionList>

                    <Inline space={2}>
                      {quote.status === 'NEW' ? (
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => {
                            void viewModel.handleQuoteStatus(
                              quote.id,
                              'QUOTED',
                              quote.estimatedBaseTotalBrl,
                            )
                          }}
                        >
                          Marcar Orçado
                        </Button>
                      ) : null}
                      {quote.status === 'QUOTED' || quote.status === 'NEW' ? (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => {
                            void viewModel.handleQuoteStatus(quote.id, 'APPROVED')
                          }}
                        >
                          Aprovar Contrato
                        </Button>
                      ) : null}
                      <Link href={quote.whatsappUrl} external size="sm">
                        Responder no WhatsApp
                      </Link>
                    </Inline>
                  </Stack>
                </Card>
              ))}
            </Grid>
          )}
        </Stack>
      ),
    },
    {
      value: 'housekeeping-folio',
      label: 'Governança & Folio',
      content: (
        <Stack space={6}>
          <HousekeepingBoard
            rooms={viewModel.housekeepingRooms}
            onToggleTask={viewModel.handleHousekeepingTaskToggle}
            onRestockLinen={viewModel.handleHousekeepingLinenRestock}
            onStatusChange={viewModel.handleHousekeepingStatusChange}
          />
          <GuestFolioCard
            folioNumber="FOL-2027-0102"
            guestName="Carlos Eduardo Lima"
            roomNumber="102"
            checkInDate="2027-01-01"
            checkOutDate="2027-01-03"
            nights={2}
            nightlyRate={240}
            charges={[
              {
                id: 'chg-1',
                category: 'minibar',
                description: 'Água mineral + refrigerante',
                date: '2027-01-02',
                amount: 18,
                quantity: 2,
              },
            ]}
          />
        </Stack>
      ),
    },
    {
      value: 'reviews',
      label: `Reputação (${viewModel.reviews.length})`,
      content: (
        <Stack space={4}>
          <Heading level={2} className="text-xl font-bold text-am-foreground">
            Triagem de Avaliações Pós-Check-out
          </Heading>
          {viewModel.reviews.length === 0 ? (
            <EmptyState
              title="Sem avaliações registradas"
              description="As notas enviadas pelos hóspedes em /avaliar aparecem aqui."
            />
          ) : (
            <Grid columns={{ mobile: 1, tablet: 2 }} space={4}>
              {viewModel.reviews.map((review) => (
                <Card key={review.id} variant="outlined" className="p-5">
                  <Stack space={3}>
                    <Inline justify="between" align="center">
                      <Badge tone={review.rating >= 4 ? 'success' : 'warning'}>
                        Nota {review.rating}/5
                      </Badge>
                      <Badge tone={review.status === 'RESOLVED' ? 'success' : 'neutral'}>
                        {review.status}
                      </Badge>
                    </Inline>
                    <Text className="font-semibold text-am-foreground">
                      {review.guestName ?? 'Hóspede não identificado'}
                    </Text>
                    <Text variant="body-small" color="muted">
                      {review.comment ?? 'Direcionado automaticamente para avaliação no Google.'}
                    </Text>
                    {review.status === 'PENDING_MANAGEMENT' ? (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => {
                          void viewModel.handleResolveReview(review.id)
                        }}
                      >
                        Marcar como Resolvido
                      </Button>
                    ) : null}
                  </Stack>
                </Card>
              ))}
            </Grid>
          )}
        </Stack>
      ),
    },
  ]

  return (
    <HotelShell hideAnnouncement>
      <Main>
        <Region aria-label="Painel Administrativo Hotel Gold Park" className="py-8 sm:py-12">
          <Container>
            <Stack space={6}>
              <Inline justify="between" align="center" className="flex-wrap gap-4">
                <Stack space={1}>
                  <Inline space={2} align="center">
                    <Badge tone="primary">Produto 3 • Sistema Completo</Badge>
                    <Badge tone="neutral">Recepção &amp; Gestão</Badge>
                  </Inline>
                  <Heading level={1} className="text-2xl font-bold text-am-foreground sm:text-3xl">
                    Painel Administrativo — {HOTEL_INFO.name}
                  </Heading>
                </Stack>

                {viewModel.isAuthenticated ? (
                  <Inline space={2}>
                    <Button
                      size="sm"
                      variant="secondary"
                      startIcon={<RefreshCw aria-hidden="true" className="size-4" />}
                      onClick={() => {
                        void viewModel.refreshAll()
                      }}
                    >
                      Atualizar
                    </Button>
                    <Button
                      size="sm"
                      variant="tertiary"
                      startIcon={<LogOut aria-hidden="true" className="size-4" />}
                      onClick={viewModel.handleLogout}
                    >
                      Sair
                    </Button>
                  </Inline>
                ) : null}
              </Inline>

              {!viewModel.isAuthenticated ? (
                <Container maxWidth="sm">
                  <Card variant="elevated" className="p-6 sm:p-8">
                    <Stack space={4}>
                      <Inline space={2} align="center">
                        <Lock aria-hidden="true" className="size-5 text-am-primary" />
                        <Heading level={2} className="text-lg font-semibold text-am-foreground">
                          Acesso da Recepção e Gerência
                        </Heading>
                      </Inline>
                      <Text variant="body-small" color="muted">
                        Informe o token administrativo configurado em ADMIN_API_TOKEN para gerenciar
                        quartos, pré-reservas, cotações corporativas e feedbacks internos.
                      </Text>

                      <Form onSubmit={viewModel.handleLogin} spacing="md">
                        <Input
                          label="Token Administrativo"
                          type="password"
                          required
                          placeholder="Digite o token de acesso"
                          value={viewModel.tokenInput}
                          onChange={(e) => viewModel.setTokenInput(e.target.value)}
                        />

                        {viewModel.authError ? (
                          <Alert tone="danger" title="Acesso negado">
                            {viewModel.authError}
                          </Alert>
                        ) : null}

                        <Button type="submit" variant="primary" disabled={viewModel.isLoading}>
                          {viewModel.isLoading ? 'Validando...' : 'Entrar no Painel'}
                        </Button>
                      </Form>
                    </Stack>
                  </Card>
                </Container>
              ) : (
                <Stack space={4}>
                  {viewModel.actionFeedback ? (
                    <Alert tone="success" title="Operação registrada">
                      {viewModel.actionFeedback}
                    </Alert>
                  ) : null}

                  <Tabs
                    label="Módulos do painel administrativo"
                    items={tabs}
                    value={viewModel.activeTab}
                    onValueChange={viewModel.setActiveTab}
                  />
                </Stack>
              )}
            </Stack>
          </Container>
        </Region>
      </Main>
    </HotelShell>
  )
}

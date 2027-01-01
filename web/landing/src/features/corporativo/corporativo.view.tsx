'use client'

import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Container,
  CopyButton,
  DatePicker,
  Form,
  Grid,
  Heading,
  Inline,
  Input,
  Link,
  Main,
  NumberInput,
  Region,
  Stack,
  Text,
  Textarea,
} from '@opalacorp/ametista'
import { Building2, MessageCircle } from 'lucide-react'
import { HotelShell } from '@/components/hotel-shell/hotel-shell.component'
import { HOTEL_INFO } from '@/lib/hotel-data'
import type { CorporativoViewModel } from './use-corporativo-page.hook'

export interface CorporativoViewProps {
  viewModel: CorporativoViewModel
}

/** Pure presentational view for B2B Corporate & Van Quote (/corporativo). */
export function CorporativoView({ viewModel }: CorporativoViewProps) {
  return (
    <HotelShell>
      <Main>
        <Region aria-label="Cotação Corporativa e Equipes" className="py-10 sm:py-14">
          <Container maxWidth="md">
            <Stack space={8}>
              <Stack space={3}>
                <Inline space={2} align="center">
                  <Badge tone="primary">Atendimento B2B</Badge>
                  <Badge tone="success">Estacionamento para Vans</Badge>
                </Inline>
                <Heading level={1} className="text-3xl font-bold tracking-tight text-am-foreground">
                  Cotação Corporativa &amp; Equipes
                </Heading>
                <Text color="muted">
                  Solicite orçamento rápido para equipes técnicas, representantes e motoristas em
                  Franco da Rocha - SP. Recepção 24h, café da manhã incluso e estacionamento amplo.
                </Text>
              </Stack>

              <Card variant="elevated" className="p-6 sm:p-8">
                <Form onSubmit={viewModel.handleSubmit} spacing="md">
                  <Grid columns={{ mobile: 1, tablet: 2 }} space={4}>
                    <Input
                      label="Nome da Empresa"
                      placeholder="Ex.: Construtora Paulista Ltda."
                      required
                      value={viewModel.companyName}
                      onChange={(e) => viewModel.setCompanyName(e.target.value)}
                    />
                    <Input
                      label="Responsável pela Cotação"
                      placeholder="Ex.: Mariana Souza"
                      required
                      value={viewModel.contactName}
                      onChange={(e) => viewModel.setContactName(e.target.value)}
                    />
                  </Grid>

                  <Grid columns={{ mobile: 1, tablet: 2 }} space={4}>
                    <Input
                      label="Telefone / WhatsApp"
                      type="tel"
                      placeholder="(11) 99999-0000"
                      required
                      value={viewModel.contactPhone}
                      onChange={(e) => viewModel.setContactPhone(e.target.value)}
                    />
                    <DatePicker
                      label="Data Prevista de Chegada"
                      required
                      value={viewModel.checkIn}
                      onChange={viewModel.setCheckIn}
                    />
                  </Grid>

                  <Grid columns={{ mobile: 1, tablet: 2 }} space={4}>
                    <NumberInput
                      label="Quantidade de Quartos"
                      min={1}
                      max={30}
                      value={viewModel.roomsCount}
                      onChange={(val) => viewModel.setRoomsCount(val ?? 1)}
                    />
                    <NumberInput
                      label="Diárias Estimadas"
                      min={1}
                      max={90}
                      value={viewModel.nightsCount}
                      onChange={(val) => viewModel.setNightsCount(val ?? 1)}
                    />
                  </Grid>

                  <Stack space={2}>
                    <Checkbox
                      label="Precisa de vaga para van ou caminhão leve no estacionamento"
                      checked={viewModel.needsVanParking}
                      onChange={(e) => viewModel.setNeedsVanParking(e.target.checked)}
                    />
                    <Checkbox
                      label="Solicitar Nota Fiscal (NF-e) / condições de faturamento"
                      checked={viewModel.needsInvoice}
                      onChange={(e) => viewModel.setNeedsInvoice(e.target.checked)}
                    />
                  </Stack>

                  <Textarea
                    label="Detalhes adicionais (opcional)"
                    placeholder="Informe preferência por quartos Duplos/Triplos, horário de check-in ou necessidades da equipe."
                    rows={3}
                    value={viewModel.notes}
                    onChange={(e) => viewModel.setNotes(e.target.value)}
                  />

                  {viewModel.formError ? (
                    <Alert tone="danger" title="Campos obrigatórios">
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
                      Solicitar Cotação no WhatsApp
                    </Button>
                    {viewModel.submittedPreview ? (
                      <CopyButton
                        value={viewModel.submittedPreview.message}
                        label="Copiar cotação"
                        copiedLabel="Copiado"
                        variant="secondary"
                        size="md"
                      />
                    ) : null}
                  </Inline>

                  {viewModel.submittedPreview ? (
                    <Alert tone="success" title="Cotação pronta para envio">
                      Se o WhatsApp não abrir automaticamente,{' '}
                      <Link href={viewModel.submittedPreview.url} external>
                        clique aqui para enviar para {HOTEL_INFO.whatsappDisplay}
                      </Link>{' '}
                      ou copie o texto acima.
                    </Alert>
                  ) : null}
                </Form>
              </Card>

              <Inline space={3} align="center">
                <Building2 aria-hidden="true" className="size-4 text-am-muted" />
                <Text variant="body-small" color="muted">
                  Atendimento comercial também pelo telefone fixo {HOTEL_INFO.phoneDisplay} ou{' '}
                  <Link href="/" variant="primary">
                    voltar para a página inicial
                  </Link>
                  .
                </Text>
              </Inline>
            </Stack>
          </Container>
        </Region>
      </Main>
    </HotelShell>
  )
}

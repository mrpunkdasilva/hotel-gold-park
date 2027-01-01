'use client'

import {
  Alert,
  Badge,
  Button,
  Card,
  Container,
  Form,
  Heading,
  Inline,
  Input,
  Link,
  Main,
  Rating,
  Region,
  Stack,
  Text,
  Textarea,
} from '@opalacorp/ametista'
import { ExternalLink, MessageSquareHeart, Send } from 'lucide-react'
import { HotelShell } from '@/components/hotel-shell/hotel-shell.component'
import { HOTEL_INFO } from '@/lib/hotel-data'
import type { AvaliarViewModel } from './use-avaliar-page.hook'

export interface AvaliarViewProps {
  viewModel: AvaliarViewModel
}

/** Pure presentational view for Assisted Post-Checkout Review (/avaliar). */
export function AvaliarView({ viewModel }: AvaliarViewProps) {
  const internalWhatsappUrl = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Feedback interno pós-estadia (Nota ${viewModel.rating}/5):\nNome: ${
      viewModel.guestName.trim() || 'Não informado'
    }\nQuarto/Data: ${viewModel.roomOrDate.trim() || 'Não informado'}\nComentário: ${viewModel.feedback.trim()}`,
  )}`

  return (
    <HotelShell>
      <Main>
        <Region aria-label="Avaliação de estadia" className="py-10 sm:py-14">
          <Container maxWidth="sm">
            <Stack space={6}>
              <Stack space={3}>
                <Inline space={2} align="center">
                  <Badge tone="primary">Pós-Check-out</Badge>
                  <Badge tone="neutral">Leva menos de 1 minuto</Badge>
                </Inline>
                <Heading level={1} className="text-3xl font-bold tracking-tight text-am-foreground">
                  Como foi sua estadia no {HOTEL_INFO.name}?
                </Heading>
                <Text color="muted">
                  Sua opinião ajuda nossa equipe a melhorar continuamente o atendimento em Franco da
                  Rocha.
                </Text>
              </Stack>

              <Card variant="elevated" className="p-6 sm:p-8">
                <Stack space={6}>
                  <Rating
                    label="Selecione sua nota de 1 a 5 estrelas"
                    value={viewModel.rating}
                    onChange={viewModel.setRating}
                    max={5}
                  />

                  {viewModel.rating === 0 ? (
                    <Alert tone="info" title="Toque nas estrelas para avaliar">
                      Escolha de 1 a 5 estrelas para continuar.
                    </Alert>
                  ) : null}

                  {viewModel.isPositive ? (
                    <Stack space={4}>
                      <Alert tone="success" title="Ficamos muito felizes com sua avaliação!">
                        Que bom que você teve uma ótima experiência conosco. Você pode compartilhar
                        essa avaliação no Google para ajudar outros viajantes?
                      </Alert>
                      <Inline space={3} align="center">
                        <Link
                          href={viewModel.googleReviewsUrl}
                          external
                          showExternalIcon={false}
                          underline="none"
                          className="inline-flex h-11 items-center gap-2 rounded-am-md bg-am-primary px-5 text-sm font-semibold text-am-primary-fg hover:bg-am-primary-hover"
                        >
                          <ExternalLink aria-hidden="true" className="size-4" />
                          Avaliar no Google
                        </Link>
                        <Link href="/" variant="subtle" underline="hover" size="sm">
                          Voltar ao início
                        </Link>
                      </Inline>
                    </Stack>
                  ) : null}

                  {viewModel.isNegative ? (
                    <Stack space={4}>
                      <Alert
                        tone="warning"
                        title="Queremos ouvir você diretamente"
                      >
                        Sentimos muito que algo não tenha sido perfeito. Envie seu relato privado
                        direto para a gerência para que possamos corrigir rapidamente.
                      </Alert>

                      {viewModel.feedbackSubmitted ? (
                        <Stack space={3}>
                          <Alert tone="success" title="Feedback registrado para a gerência">
                            Obrigado por nos avisar. Nossa equipe analisará seu relato com
                            prioridade.
                          </Alert>
                          <Inline space={3}>
                            <Link
                              href={internalWhatsappUrl}
                              external
                              underline="none"
                              className="inline-flex h-10 items-center gap-2 rounded-am-md border border-am-border bg-am-secondary px-4 text-sm font-semibold text-am-secondary-fg hover:bg-am-secondary-hover"
                            >
                              <MessageSquareHeart aria-hidden="true" className="size-4" />
                              Falar com a gerência no WhatsApp
                            </Link>
                          </Inline>
                        </Stack>
                      ) : (
                        <Form onSubmit={viewModel.handleInternalSubmit} spacing="md">
                          <Input
                            label="Seu nome (opcional)"
                            placeholder="Ex.: João Pereira"
                            value={viewModel.guestName}
                            onChange={(e) => viewModel.setGuestName(e.target.value)}
                          />
                          <Input
                            label="Quarto ou data da estadia (opcional)"
                            placeholder="Ex.: Quarto Duplo • 15/05"
                            value={viewModel.roomOrDate}
                            onChange={(e) => viewModel.setRoomOrDate(e.target.value)}
                          />
                          <Textarea
                            label="O que podemos melhorar?"
                            placeholder="Conte o que aconteceu (manutenção, limpeza, atendimento, café da manhã)..."
                            required
                            rows={4}
                            value={viewModel.feedback}
                            onChange={(e) => viewModel.setFeedback(e.target.value)}
                            error={viewModel.feedbackError ?? undefined}
                          />
                          <Button
                            type="submit"
                            variant="primary"
                            size="md"
                            startIcon={<Send aria-hidden="true" className="size-4" />}
                          >
                            Enviar Feedback Interno
                          </Button>
                        </Form>
                      )}
                    </Stack>
                  ) : null}
                </Stack>
              </Card>
            </Stack>
          </Container>
        </Region>
      </Main>
    </HotelShell>
  )
}

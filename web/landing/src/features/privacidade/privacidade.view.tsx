'use client'

import {
  Badge,
  Card,
  Container,
  Heading,
  Inline,
  Link,
  Main,
  Region,
  Stack,
  Text,
} from '@opalacorp/ametista'
import { HotelShell } from '@/components/hotel-shell/hotel-shell.component'
import { HOTEL_INFO } from '@/lib/hotel-data'

/** LGPD Privacy Notice view built exclusively with @opalacorp/ametista. */
export function PrivacidadeView() {
  return (
    <HotelShell>
      <Main>
        <Region aria-label="Política de Privacidade" className="py-10 sm:py-14">
          <Container maxWidth="md">
            <Stack space={6}>
              <Stack space={3}>
                <Inline space={2}>
                  <Badge tone="primary">LGPD</Badge>
                  <Badge tone="neutral">Minimização de Dados</Badge>
                </Inline>
                <Heading level={1} className="text-3xl font-bold tracking-tight text-am-foreground">
                  Política de Privacidade — {HOTEL_INFO.name}
                </Heading>
                <Text color="muted">
                  Controlador: {HOTEL_INFO.legalName} (CNPJ {HOTEL_INFO.cnpj}), localizado na{' '}
                  {HOTEL_INFO.address}, Franco da Rocha - SP.
                </Text>
              </Stack>

              <Card variant="elevated" className="p-6 sm:p-8">
                <Stack space={4}>
                  <Heading level={2} className="text-lg font-semibold text-am-foreground">
                    1. Quais dados coletamos
                  </Heading>
                  <Text color="muted">
                    Coletamos apenas os dados estritamente necessários para responder à sua
                    solicitação de pré-reserva, cotação corporativa ou atendimento de pós-estadia:
                    nome, telefone/WhatsApp, empresa (quando aplicável), datas de hospedagem e
                    observações informadas voluntariamente. Não solicitamos CPF nem dados de cartão
                    de crédito neste portal.
                  </Text>

                  <Heading level={2} className="text-lg font-semibold text-am-foreground">
                    2. Finalidade e atendimento via WhatsApp
                  </Heading>
                  <Text color="muted">
                    As informações enviadas pelos formulários são utilizadas exclusivamente pela
                    recepção e gerência do {HOTEL_INFO.name} para confirmar disponibilidade,
                    enviar orçamentos e melhorar nossos serviços.
                  </Text>

                  <Heading level={2} className="text-lg font-semibold text-am-foreground">
                    3. Direitos do titular e exclusão
                  </Heading>
                  <Text color="muted">
                    Você pode solicitar acesso, correção ou exclusão de seus registros de contato a
                    qualquer momento pelo WhatsApp {HOTEL_INFO.whatsappDisplay} ou pelo telefone{' '}
                    {HOTEL_INFO.phoneDisplay}.
                  </Text>

                  <Inline space={3} className="pt-2">
                    <Link href="/" variant="primary">
                      Voltar ao início
                    </Link>
                  </Inline>
                </Stack>
              </Card>
            </Stack>
          </Container>
        </Region>
      </Main>
    </HotelShell>
  )
}

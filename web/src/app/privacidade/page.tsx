import type { Metadata } from 'next'
import { PrivacidadeView } from './privacidade.view'

export const metadata: Metadata = {
  title: 'Política de Privacidade (LGPD)',
  description:
    'Transparência e minimização de dados no atendimento digital do Hotel Gold Park em Franco da Rocha - SP.',
}

export default function PrivacidadePage() {
  return <PrivacidadeView />
}

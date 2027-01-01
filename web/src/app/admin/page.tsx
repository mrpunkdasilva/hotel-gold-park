import type { Metadata } from 'next'
import { AdminPageClient } from './admin.client'

export const metadata: Metadata = {
  title: 'Painel Administrativo — Sistema Completo',
  description:
    'Gestão de quartos, pré-reservas diretas, cotações corporativas B2B, governança, folio e avaliações do Hotel Gold Park.',
}

export default function AdminPage() {
  return <AdminPageClient />
}

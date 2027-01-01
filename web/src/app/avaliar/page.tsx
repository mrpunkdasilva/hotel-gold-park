'use client'

import { AvaliarView } from './avaliar.view'
import { useAvaliarPage } from './use-avaliar-page.hook'

export default function AvaliarPage() {
  const viewModel = useAvaliarPage()
  return <AvaliarView viewModel={viewModel} />
}

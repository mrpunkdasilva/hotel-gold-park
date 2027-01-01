import { AppProviders } from '@/components/app-providers/app-providers.component'
import { AvaliarView } from './avaliar.view'
import { useAvaliarPage } from './use-avaliar-page.hook'

export function AvaliarIsland() {
  const viewModel = useAvaliarPage()
  return (
    <AppProviders>
      <AvaliarView viewModel={viewModel} />
    </AppProviders>
  )
}

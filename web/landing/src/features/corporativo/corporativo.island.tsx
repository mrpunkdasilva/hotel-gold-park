import { AppProviders } from '@/components/app-providers/app-providers.component'
import { CorporativoView } from './corporativo.view'
import { useCorporativoPage } from './use-corporativo-page.hook'

export function CorporativoIsland() {
  const viewModel = useCorporativoPage()
  return (
    <AppProviders>
      <CorporativoView viewModel={viewModel} />
    </AppProviders>
  )
}

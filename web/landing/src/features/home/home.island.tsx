import { AppProviders } from '@/components/app-providers/app-providers.component'
import { HomeView } from './home.view'
import { useHomePage } from './use-home-page.hook'

export function HomeIsland() {
  const viewModel = useHomePage()
  return (
    <AppProviders>
      <HomeView viewModel={viewModel} />
    </AppProviders>
  )
}

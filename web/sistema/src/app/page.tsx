'use client'

import { HomeView } from './home.view'
import { useHomePage } from './use-home-page.hook'

export default function HomePage() {
  const viewModel = useHomePage()
  return <HomeView viewModel={viewModel} />
}

'use client'

import { CorporativoView } from './corporativo.view'
import { useCorporativoPage } from './use-corporativo-page.hook'

export default function CorporativoPage() {
  const viewModel = useCorporativoPage()
  return <CorporativoView viewModel={viewModel} />
}

'use client'

import { BioView } from './bio.view'
import { useBioPage } from './use-bio-page.hook'

export default function BioPage() {
  const viewModel = useBioPage()
  return <BioView viewModel={viewModel} />
}

'use client'

import type { ReactNode } from 'react'
import { AmetistaProvider } from '@opalacorp/ametista'

export interface AppProvidersProps {
  children: ReactNode
}

/** Root client provider wrapping the Next.js App Router tree with @opalacorp/ametista. */
export function AppProviders({ children }: AppProvidersProps) {
  return <AmetistaProvider locale="pt-BR">{children}</AmetistaProvider>
}

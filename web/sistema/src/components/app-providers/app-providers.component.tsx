'use client'

import type { ReactNode } from 'react'
import { AmetistaProvider, type ThemeTokens } from '@opalacorp/ametista'

const GOLD_PARK_TOKENS: ThemeTokens = {
  background: '#fbf9f5',
  surface: '#ffffff',
  surfaceMuted: '#f4efe6',
  surfaceSelected: '#f7efe2',
  surfaceSelectedFg: '#22252a',
  surfaceSelectedBorder: '#b89b78',
  foreground: '#22252a',
  muted: '#5f636b',
  border: '#e5ddd0',
  primary: '#c8102e',
  primaryHover: '#a80d26',
  primaryActive: '#8e0a20',
  primaryFg: '#ffffff',
  secondary: '#f3ece1',
  secondaryHover: '#e8dcc9',
  secondaryFg: '#7a6242',
  focus: '#b89b78',
}

export interface AppProvidersProps {
  children: ReactNode
}

/** Root client provider wrapping the Next.js App Router tree with @opalacorp/ametista Gold Park tokens. */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <AmetistaProvider locale="pt-BR" tokens={GOLD_PARK_TOKENS}>
      {children}
    </AmetistaProvider>
  )
}

'use client'

import { AdminView } from './admin.view'
import { useAdminPage } from './use-admin-page.hook'

/** Client shell connecting the Admin ViewModel hook to the pure presentational view. */
export function AdminPageClient() {
  const viewModel = useAdminPage()
  return <AdminView viewModel={viewModel} />
}

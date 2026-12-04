import { RouterProvider } from 'react-router/dom'
import { useDocumentPreferences } from '@/shared/hooks'
import { router } from './router'

export function App() {
  useDocumentPreferences()

  return <RouterProvider router={router} />
}

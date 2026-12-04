import { useEffect } from 'react'
import { useThemeStore } from '@/shared/store'

/** Mirrors the theme store onto <html data-theme>. (`lang` is set per route by RouteHead.) */
export function useDocumentPreferences() {
  const theme = useThemeStore((state) => state.theme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
}

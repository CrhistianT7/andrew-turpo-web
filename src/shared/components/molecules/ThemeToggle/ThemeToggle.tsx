import { Gamepad2 } from 'lucide-react'
import { commonMessages, useMessages } from '@/shared/i18n'
import { useThemeStore } from '@/shared/store'
import { IconButton } from '../../atoms'

/** Gamepad button that switches between the light and dark palettes. */
export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const t = useMessages(commonMessages)

  return (
    <IconButton label={theme === 'dark' ? t.header.lightTheme : t.header.darkTheme} onClick={toggleTheme}>
      <Gamepad2 size={18} strokeWidth={1.5} aria-hidden="true" />
    </IconButton>
  )
}

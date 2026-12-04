import { useEffect, useState, type MouseEvent } from 'react'
import { Menu, X } from 'lucide-react'
import { useLocation } from 'react-router'
import { NAV_ITEMS, SECTION_NUMBER } from '@/shared/config/navigation'
import { commonMessages, useMessages } from '@/shared/i18n'
import { cx } from '@/shared/lib/cx'
import { Container, IconButton, Logo } from '../../atoms'
import { LocaleToggle, NavItem, ThemeToggle } from '../../molecules'
import styles from './SiteHeader.module.css'

/** Must match the breakpoint where the menu button is hidden in SiteHeader.module.css. */
const DESKTOP_QUERY = '(min-width: 64rem)'
const NAV_ID = 'site-navigation'

export function SiteHeader() {
  const t = useMessages(commonMessages)
  const { pathname } = useLocation()
  const [isMenuOpen, setMenuOpen] = useState(false)
  const [lastPathname, setLastPathname] = useState(pathname)

  // Close the menu on any route change (including browser back/forward).
  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    setMenuOpen(false)
  }

  // While open: lock page scroll, close on Escape and when resizing to desktop.
  useEffect(() => {
    if (!isMenuOpen) return

    const desktop = window.matchMedia(DESKTOP_QUERY)
    const close = () => setMenuOpen(false)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    const onBreakpointChange = () => {
      if (desktop.matches) close()
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpointChange)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpointChange)
    }
  }, [isMenuOpen])

  // Clicking a link to the page you're already on doesn't change the route, so close explicitly.
  const closeOnLinkClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest('a')) setMenuOpen(false)
  }

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Logo label={t.header.home} className={styles.logo} onClick={() => setMenuOpen(false)} />

        <IconButton
          label={isMenuOpen ? t.header.closeMenu : t.header.openMenu}
          aria-expanded={isMenuOpen}
          aria-controls={NAV_ID}
          className={styles.menuButton}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
          )}
        </IconButton>

        <nav
          id={NAV_ID}
          aria-label={t.header.mainNav}
          className={cx(styles.nav, isMenuOpen && styles.navOpen)}
          onClick={closeOnLinkClick}
        >
          <ul className={styles.list}>
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <NavItem to={item.to} number={SECTION_NUMBER[item.key]} label={t.nav[item.key]} />
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <LocaleToggle />
          <ThemeToggle />
        </div>
      </Container>
    </header>
  )
}

import { NavLink } from 'react-router'
import { useLocalizePath } from '@/shared/i18n'
import { cx } from '@/shared/lib/cx'
import styles from './NavItem.module.css'

type NavItemProps = {
  /** Locale-agnostic path ("/work"). */
  to: string
  number: string
  label: string
}

/** Numbered navigation link ("01. Work"); stays active on nested routes. */
export function NavItem({ to, number, label }: NavItemProps) {
  const localizePath = useLocalizePath()

  return (
    <NavLink to={localizePath(to)} className={({ isActive }) => cx(styles.item, isActive && styles.active)}>
      <span className={styles.number}>{number}.</span>
      <span className={styles.label}>{label}</span>
    </NavLink>
  )
}

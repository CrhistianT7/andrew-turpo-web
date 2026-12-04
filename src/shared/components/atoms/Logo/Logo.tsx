import { ROUTES } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { AppLink } from '../AppLink/AppLink'
import styles from './Logo.module.css'

type LogoProps = {
  /** Accessible name for the home link. */
  label: string
  className?: string
  onClick?: () => void
}

/** Square "AT." badge linking to the home page. */
export function Logo({ label, className, onClick }: LogoProps) {
  return (
    <AppLink to={ROUTES.home} aria-label={label} className={cx(styles.logo, className)} onClick={onClick}>
      <span aria-hidden="true">
        AT<span className={styles.dot}>.</span>
      </span>
    </AppLink>
  )
}

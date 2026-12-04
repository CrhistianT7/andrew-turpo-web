import type { ButtonHTMLAttributes } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './IconButton.module.css'

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> & {
  /** Accessible name; also shown as a tooltip. */
  label: string
}

export function IconButton({ label, className, children, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button type={type} aria-label={label} title={label} className={cx(styles.button, className)} {...rest}>
      {children}
    </button>
  )
}

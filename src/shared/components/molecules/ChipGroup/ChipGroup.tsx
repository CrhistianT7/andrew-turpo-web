import { cx } from '@/shared/lib/cx'
import { Chip, type ChipSize } from '../../atoms'
import styles from './ChipGroup.module.css'

type ChipGroupProps = {
  items: readonly string[]
  size?: ChipSize
  /** Accessible name for the list, e.g. "Tech stack". */
  label?: string
  className?: string
}

export function ChipGroup({ items, size = 'sm', label, className }: ChipGroupProps) {
  return (
    <ul className={cx(styles.group, styles[size], className)} aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <Chip size={size}>{item}</Chip>
        </li>
      ))}
    </ul>
  )
}

import { cx } from '@/shared/lib/cx'
import type { CategoryFilterValue } from '../../../types'
import styles from './CategoryFilter.module.css'

type CategoryFilterProps = {
  label: string
  value: CategoryFilterValue
  options: ReadonlyArray<{ value: CategoryFilterValue; label: string }>
  onChange: (value: CategoryFilterValue) => void
}

/** Row of toggle buttons (ALL · WEB · MOBILE …). */
export function CategoryFilter({ label, value, options, onChange }: CategoryFilterProps) {
  return (
    <div role="group" aria-label={label} className={styles.filter}>
      {options.map((option) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            className={cx(styles.option, selected && styles.active)}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

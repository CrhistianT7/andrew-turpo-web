import type { ReactNode } from 'react'
import { Label, PixelSquare } from '../../atoms'
import styles from './SectionTitle.module.css'

type SectionTitleProps = {
  id?: string
  children: ReactNode
}

/** Small uppercase section heading with a green pixel ("SELECTED WORK ■"). */
export function SectionTitle({ id, children }: SectionTitleProps) {
  return (
    <h2 id={id} className={styles.title}>
      <Label size="sm" tone="foreground">
        {children}
      </Label>
      <PixelSquare />
    </h2>
  )
}

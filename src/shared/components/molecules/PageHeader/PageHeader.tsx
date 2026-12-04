import type { ReactNode } from 'react'
import { Heading, Label, Text } from '../../atoms'
import styles from './PageHeader.module.css'

type PageHeaderProps = {
  number: string
  title: string
  description?: string
  /** Optional element aligned to the right (e.g. a "View all" link). */
  aside?: ReactNode
}

/** Numbered page heading: "01." + title (+ description). */
export function PageHeader({ number, title, description, aside }: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <div>
        <Label as="p" className={styles.number}>
          {number}.
        </Label>
        <Heading level={1} size="xl">
          {title}
        </Heading>
        {description && (
          <Text size="lg" tone="muted" className={styles.description}>
            {description}
          </Text>
        )}
      </div>
      {aside && <div className={styles.aside}>{aside}</div>}
    </header>
  )
}

import { PixelSquare, Text } from '@/shared/components/atoms'
import { useMessages } from '@/shared/i18n'
import { aboutMessages } from '../../../i18n/messages'
import styles from './AboutIntro.module.css'

export function AboutIntro() {
  const t = useMessages(aboutMessages)

  return (
    <div className={styles.intro}>
      <Text size="lg" className={styles.lead}>
        {t.intro}
      </Text>
      <div className={styles.note}>
        <PixelSquare className={styles.bullet} />
        <Text size="sm" tone="muted">
          {t.note}
        </Text>
      </div>
    </div>
  )
}

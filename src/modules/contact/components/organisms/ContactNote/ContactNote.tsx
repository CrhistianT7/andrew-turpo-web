import { ButtonLink, Card, Text } from '@/shared/components/atoms'
import { SITE } from '@/shared/config/site'
import { useMessages } from '@/shared/i18n'
import { contactMessages } from '../../../i18n/messages'
import styles from './ContactNote.module.css'

export function ContactNote() {
  const t = useMessages(contactMessages)

  return (
    <Card className={styles.note}>
      <Text size="sm" tone="muted">
        {t.note}
      </Text>
      <ButtonLink to={`mailto:${SITE.email}`}>{t.sendEmail}</ButtonLink>
    </Card>
  )
}

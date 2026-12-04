import { Label } from '@/shared/components/atoms'
import { AvailabilityBadge } from '@/shared/components/molecules'
import { SITE } from '@/shared/config/site'
import { useLocalize, useMessages } from '@/shared/i18n'
import { contactMessages } from '../../../i18n/messages'
import styles from './ContactDetails.module.css'

export function ContactDetails() {
  const t = useMessages(contactMessages)
  const localize = useLocalize()

  return (
    <div className={styles.details}>
      <dl className={styles.list}>
        <div className={styles.row}>
          <dt>
            <Label>{t.email}</Label>
          </dt>
          <dd>
            <a href={`mailto:${SITE.email}`} className={styles.email}>
              {SITE.email}
            </a>
          </dd>
        </div>
        <div className={styles.row}>
          <dt>
            <Label>{t.location}</Label>
          </dt>
          <dd>
            {localize(SITE.location)} — {t.remote}
          </dd>
        </div>
      </dl>
      <AvailabilityBadge />
    </div>
  )
}

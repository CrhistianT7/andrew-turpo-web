import { PageHeader } from '@/shared/components/molecules'
import { PageContainer } from '@/shared/components/templates'
import { SECTION_NUMBER } from '@/shared/config/navigation'
import { useMessages } from '@/shared/i18n'
import { ContactDetails } from '../../components/organisms/ContactDetails/ContactDetails'
import { ContactNote } from '../../components/organisms/ContactNote/ContactNote'
import { contactMessages } from '../../i18n/messages'
import styles from './ContactPage.module.css'

export function ContactPage() {
  const t = useMessages(contactMessages)

  return (
    <PageContainer>
      <PageHeader number={SECTION_NUMBER.contact} title={t.title} />
      <div className={styles.columns}>
        <ContactDetails />
        <ContactNote />
      </div>
    </PageContainer>
  )
}

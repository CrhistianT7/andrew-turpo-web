import { ButtonLink, Heading, Label, Text } from '@/shared/components/atoms'
import { Hearts } from '@/shared/components/molecules'
import { PageContainer } from '@/shared/components/templates'
import { ROUTES } from '@/shared/config/routes'
import { commonMessages, useMessages } from '@/shared/i18n'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  const t = useMessages(commonMessages)

  return (
    <PageContainer className={styles.page}>
      <Hearts count={3} tone="muted" />
      <Label as="p" className={styles.code}>
        404
      </Label>
      <Heading level={1} size="xl">
        {t.notFound.title}
      </Heading>
      <Text tone="muted" className={styles.description}>
        {t.notFound.description}
      </Text>
      <ButtonLink to={ROUTES.home}>{t.notFound.cta}</ButtonLink>
    </PageContainer>
  )
}

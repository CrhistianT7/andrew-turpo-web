import { Crosshair, Mail, MapPin, UserRound } from 'lucide-react'
import { ButtonLink, Container, Heading, Label, Text } from '@/shared/components/atoms'
import { AvailabilityBadge, InfoItem } from '@/shared/components/molecules'
import { ROUTES } from '@/shared/config/routes'
import { SITE } from '@/shared/config/site'
import { useLocalize, useMessages } from '@/shared/i18n'
import { homeMessages } from '../../../i18n/messages'
import { PixelConsole } from '../../atoms/PixelConsole/PixelConsole'
import { ScrollIndicator } from '../../molecules/ScrollIndicator/ScrollIndicator'
import styles from './HeroSection.module.css'

export function HeroSection() {
  const t = useMessages(homeMessages)
  const localize = useLocalize()

  return (
    <Container as="section" aria-labelledby="hero-title" className={styles.hero}>
      <ScrollIndicator label={t.scrollDown} className={styles.scroll} />

      <div className={styles.art}>
        <PixelConsole title={t.consoleAlt} className={styles.console} />
      </div>

      <div className={styles.intro}>
        <Label as="p" tone="primary">
          {t.player}
        </Label>
        <Heading level={1} size="display" id="hero-title" className={styles.name}>
          {SITE.name}
        </Heading>
        <p className={styles.role}>{t.role}</p>
        <Text size="lg" tone="muted" className={styles.description}>
          {t.intro}
        </Text>
        <ButtonLink to={ROUTES.work}>{t.cta}</ButtonLink>
      </div>

      <div className={styles.details}>
        <ul className={styles.info}>
          <InfoItem icon={MapPin} label={t.info.location}>
            {localize(SITE.location)}
          </InfoItem>
          <InfoItem icon={Crosshair} label={t.info.focus}>
            {t.info.focusValue}
          </InfoItem>
          <InfoItem icon={UserRound} label={t.info.experience}>
            {t.info.experienceValue}
          </InfoItem>
          <InfoItem icon={Mail} label={t.info.email}>
            <a href={`mailto:${SITE.email}`} className={styles.email}>
              {SITE.email}
            </a>
          </InfoItem>
        </ul>
        <AvailabilityBadge />
      </div>
    </Container>
  )
}

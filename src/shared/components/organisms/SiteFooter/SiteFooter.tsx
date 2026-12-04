import { useLocation } from 'react-router'
import { ROUTES } from '@/shared/config/routes'
import { SITE } from '@/shared/config/site'
import { commonMessages, stripLocale, useMessages } from '@/shared/i18n'
import { ButtonLink, Container, Heading, Label, Text } from '../../atoms'
import { Hearts } from '../../molecules'
import styles from './SiteFooter.module.css'

const YEAR = new Date().getFullYear()

/** Dark contact call-to-action plus social links. */
export function SiteFooter() {
  const t = useMessages(commonMessages)
  const { pathname } = useLocation()
  // On the contact page itself the CTA opens the mail client instead of linking to the same page.
  const ctaTarget = stripLocale(pathname) === ROUTES.contact ? `mailto:${SITE.email}` : ROUTES.contact

  return (
    <footer className={styles.footer}>
      <Container className={styles.cta}>
        <Hearts count={3} />
        <Label as="p" tone="primary" className={styles.eyebrow}>
          {t.footer.eyebrow}
        </Label>
        <Heading level={2} size="lg" className={styles.title}>
          {t.footer.title}
        </Heading>
        <ButtonLink to={ctaTarget}>{t.footer.cta}</ButtonLink>
      </Container>

      <div className={styles.bar}>
        <Container className={styles.barInner}>
          <Text size="xs" tone="muted">
            © {YEAR} {SITE.name}
          </Text>
          <ul className={styles.socials} aria-label={t.footer.socials}>
            {SITE.socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" className={styles.social}>
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  )
}

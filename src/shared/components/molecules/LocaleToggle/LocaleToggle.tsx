import { Link, useLocation } from 'react-router'
import { commonMessages, LOCALES, localizePath, stripLocale, useLocale, useMessages } from '@/shared/i18n'
import { cx } from '@/shared/lib/cx'
import styles from './LocaleToggle.module.css'

/**
 * "EN / ES" switch. It's a real link to the same page in the other language
 * (/work ↔ /es/work), so crawlers can discover the translated pages.
 */
export function LocaleToggle() {
  const locale = useLocale()
  const { pathname } = useLocation()
  const t = useMessages(commonMessages)
  const nextLocale = locale === 'en' ? 'es' : 'en'
  const label = t.header.switchLanguage

  return (
    <Link
      to={localizePath(stripLocale(pathname), nextLocale)}
      hrefLang={nextLocale}
      lang={nextLocale}
      aria-label={label}
      title={label}
      className={styles.toggle}
    >
      {LOCALES.map((option, index) => (
        <span key={option} className={styles.group} aria-hidden="true">
          {index > 0 && <span className={styles.separator}>/</span>}
          <span className={cx(styles.option, option === locale && styles.active)}>{option}</span>
        </span>
      ))}
    </Link>
  )
}

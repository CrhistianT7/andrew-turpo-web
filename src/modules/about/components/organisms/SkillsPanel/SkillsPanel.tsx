import { Label } from '@/shared/components/atoms'
import { ChipGroup } from '@/shared/components/molecules'
import { useLocalize, useMessages } from '@/shared/i18n'
import { EXPERTISE, TECHNOLOGIES } from '../../../data/about'
import { aboutMessages } from '../../../i18n/messages'
import styles from './SkillsPanel.module.css'

/** Expertise list and technology chips. */
export function SkillsPanel() {
  const t = useMessages(aboutMessages)
  const localize = useLocalize()

  return (
    <div className={styles.panel}>
      <section aria-labelledby="expertise-title">
        <Label as="h2" tone="primary" id="expertise-title" className={styles.heading}>
          {t.expertise}
        </Label>
        <ul className={styles.expertise}>
          {EXPERTISE.map((item) => (
            <li key={item.en} className={styles.skill}>
              {localize(item)}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="technologies-title">
        <Label as="h2" tone="primary" id="technologies-title" className={styles.heading}>
          {t.technologies}
        </Label>
        <ChipGroup items={TECHNOLOGIES} size="md" />
      </section>
    </div>
  )
}

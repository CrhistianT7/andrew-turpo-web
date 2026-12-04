import { SECTION_NUMBER } from '@/shared/config/navigation'
import type { MetaResolver } from '@/shared/seo'
import { contactMessages } from './i18n/messages'

export const contactMeta: MetaResolver = ({ locale }) => {
  const t = contactMessages[locale]

  return {
    title: t.title,
    description: t.metaDescription,
    og: { eyebrow: `${SECTION_NUMBER.contact}. ${t.title}`, heading: t.title, description: t.note },
  }
}

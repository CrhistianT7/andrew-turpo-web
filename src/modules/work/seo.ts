import { SECTION_NUMBER } from '@/shared/config/navigation'
import type { MetaResolver } from '@/shared/seo'
import { notFoundMeta } from '@/modules/not-found'
import { workMessages } from './i18n/messages'
import { getProjectDetail } from './lib/projects'

export const workMeta: MetaResolver = ({ locale }) => {
  const t = workMessages[locale]

  return {
    title: t.title,
    description: t.metaDescription,
    og: { eyebrow: `${SECTION_NUMBER.work}. ${t.title}`, heading: t.title, description: t.metaDescription },
  }
}

export const projectMeta: MetaResolver = (context) => {
  const detail = getProjectDetail(context.params.slug ?? '')
  if (!detail) return notFoundMeta(context)

  const { project, number } = detail
  const t = workMessages[context.locale]

  return {
    title: project.name,
    description: project.summary[context.locale],
    og: {
      eyebrow: `${t.caseStudy} ${number}`,
      heading: project.name,
      description: project.tagline[context.locale],
    },
  }
}

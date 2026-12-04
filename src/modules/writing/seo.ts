import { SECTION_NUMBER } from '@/shared/config/navigation'
import { formatDate } from '@/shared/lib/format'
import { personJsonLd, type MetaResolver } from '@/shared/seo'
import { notFoundMeta } from '@/modules/not-found'
import { writingMessages } from './i18n/messages'
import { getArticleBySlug } from './lib/articles'

export const writingMeta: MetaResolver = ({ locale }) => {
  const t = writingMessages[locale]

  return {
    title: t.title,
    description: t.metaDescription,
    og: { eyebrow: `${SECTION_NUMBER.writing}. ${t.title}`, heading: t.title, description: t.metaDescription },
  }
}

export const articleMeta: MetaResolver = (context) => {
  const article = getArticleBySlug(context.params.slug ?? '')
  if (!article) return notFoundMeta(context)

  const { locale } = context
  const title = article.title[locale]
  const description = article.excerpt[locale]

  return {
    title,
    description,
    type: 'article',
    publishedTime: article.date,
    og: { eyebrow: formatDate(article.date, locale), heading: title, description },
    jsonLd: ({ url, image }) => ({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: title,
      description,
      datePublished: article.date,
      inLanguage: locale,
      url,
      image,
      author: personJsonLd(),
    }),
  }
}

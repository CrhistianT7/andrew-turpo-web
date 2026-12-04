import { SITE } from '@/shared/config/site'

/** schema.org Person describing the site owner. */
export function personJsonLd(): Record<string, unknown> {
  return {
    '@type': 'Person',
    name: SITE.name,
    url: SITE.url,
    email: `mailto:${SITE.email}`,
    jobTitle: 'Software Engineer',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Arequipa',
      addressCountry: 'PE',
    },
  }
}

export const ROUTES = {
  home: '/',
  work: '/work',
  project: (slug: string) => `/work/${slug}`,
  about: '/about',
  lab: '/lab',
  writing: '/writing',
  article: (slug: string) => `/writing/${slug}`,
  contact: '/contact',
} as const

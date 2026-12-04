import type { PageHead } from './head'

/** Client-side: replaces the previous page's SEO tags with the current ones. */
export function applyPageHead(head: PageHead) {
  document.title = head.title
  document.documentElement.lang = head.lang

  document.head.querySelectorAll('[data-seo]').forEach((element) => element.remove())

  for (const tag of head.tags) {
    const element = document.createElement(tag.tag)
    for (const [key, value] of Object.entries(tag.attrs)) element.setAttribute(key, value)
    if (tag.tag === 'script') element.textContent = tag.content
    element.setAttribute('data-seo', '')
    document.head.append(element)
  }
}

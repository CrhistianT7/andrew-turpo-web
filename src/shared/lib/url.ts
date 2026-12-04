/** True for links that must render a plain <a> instead of a router <Link>. */
export function isExternalUrl(to: string): boolean {
  return /^(https?:|mailto:|tel:)/.test(to)
}

/** True for links that should open in a new tab. */
export function opensInNewTab(to: string): boolean {
  return /^https?:/.test(to)
}

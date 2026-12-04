import type { Localized } from './types'

/**
 * Declares a message dictionary. The `en` shape is the source of truth and
 * TypeScript enforces that `es` has exactly the same keys.
 */
export function defineMessages<M>(messages: { en: M; es: NoInfer<M> }): Localized<M> {
  return messages
}

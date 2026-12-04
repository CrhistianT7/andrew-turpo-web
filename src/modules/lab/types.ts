import type { Localized } from '@/shared/i18n'

export type ExperimentStatus = 'wip' | 'shipped' | 'archived'

export type Experiment = {
  id: string
  status: ExperimentStatus
  title: Localized
  description: Localized
  /** Optional repo or demo URL. */
  href?: string
}

import type { ProjectEntry } from '../../../types'
import { ProjectRow } from '../../molecules/ProjectRow/ProjectRow'

/** Table-like list of every project on /work. */
export function ProjectList({ entries }: { entries: readonly ProjectEntry[] }) {
  return (
    <ul>
      {entries.map((entry) => (
        <li key={entry.project.slug}>
          <ProjectRow entry={entry} />
        </li>
      ))}
    </ul>
  )
}

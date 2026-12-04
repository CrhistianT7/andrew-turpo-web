// Public API of the work module. Other modules import only from here.
export { ProjectCard } from './components/organisms/ProjectCard/ProjectCard'
export { getFeaturedProjectEntries, getProjectSlugs } from './lib/projects'
export { ProjectDetailPage } from './pages/ProjectDetailPage/ProjectDetailPage'
export { WorkPage } from './pages/WorkPage/WorkPage'
export { projectMeta, workMeta } from './seo'
export type { Project, ProjectEntry } from './types'

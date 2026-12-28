import { Navigate, useParams } from 'react-router-dom'
import Shell from '../components/Shell'
import NotFoundView from './NotFoundView'
import OverviewView from './OverviewView'
import DirectionView from './DirectionView'
import WorkView from './WorkView'
import DecisionsView from './DecisionsView'
import HistoryView from './HistoryView'
import { useDemo } from '../store'
import { demoPath, getProject, isSection, sectionLabel } from '../lib'

/**
 * Picks the right section for /demo/p/:projectId/:section/:sub.
 *
 * Batch 1 (14 Dec 2026): five sections. Review now sits on each version's page
 * in Work, so an old /review address goes to Work instead of a separate page.
 */
export default function ProjectPage() {
  const { projectId = '', section, sub } = useParams()
  const { state } = useDemo()
  const project = getProject(state, projectId)
  if (!project) return <NotFoundView />
  if (section === 'review') return <Navigate replace to={demoPath.section(project.id, 'work')} />

  // Unknown sections fall back to the overview, as in the original.
  const key = isSection(section) ? section : 'overview'
  const title = `${project.name} · ${sectionLabel(key)} · Mysa`

  return (
    <Shell project={project} section={key} title={title}>
      {key === 'overview' && <OverviewView project={project} />}
      {key === 'direction' && <DirectionView project={project} />}
      {key === 'work' && <WorkView project={project} versionId={sub} />}
      {key === 'decisions' && <DecisionsView project={project} />}
      {key === 'history' && <HistoryView project={project} />}
    </Shell>
  )
}

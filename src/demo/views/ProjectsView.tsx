import { Link } from 'react-router-dom'
import Shell from '../components/Shell'
import PageHead from '../components/PageHead'
import EmptyState from '../components/EmptyState'
import StatusTag from '../components/StatusTag'
import { useDemo } from '../store'
import { STATUS, deliverablesOf, demoPath, personName, reviewState, shownVersion, versionLabel } from '../lib'

/** "Projects": the list of demo projects. */
export default function ProjectsView() {
  const { state, openProjectDialog } = useDemo()

  // Batch 1 (14 Dec 2026): project creation is back for the designer, writing
  // the approved data model (ProjectDialog). The /demo?new=1 link from the
  // marketing site is left for Batch 4.
  const newProject = state.viewAs === 'designer'
    ? <button type="button" className="btn btn--primary" onClick={openProjectDialog}>New project</button>
    : undefined

  return (
    <Shell title="Projects · Mysa">
      <PageHead eyebrow="Workspace" title="Projects" aside={newProject} />
      {!state.projects.length ? (
        <EmptyState
          title="No projects yet"
          text="Start with the brief in your client's own words. Everything else attaches to it."
          action={newProject}
        />
      ) : (
        <div className="project-list">
          {state.projects.map((p) => {
            // One tag per deliverable: its current version, or the latest the viewer can
            // see (Q3). With several deliverables each tag names its deliverable.
            const deliverables = deliverablesOf(state, p.id)
            const tags = deliverables.map((d) => ({ d, v: shownVersion(state, d.id, state.viewAs) }))
            return (
              <Link key={p.id} className="project-row" to={demoPath.section(p.id, 'overview')}>
                <div>
                  <p className="project-row__name">{p.name}</p>
                  <p className="project-row__meta">{personName(state, p.id, 'client')} · {p.type}</p>
                </div>
                <div className="project-row__tags">
                  {!tags.length && <StatusTag status="draft" label="No versions yet" />}
                  {tags.map(({ d, v }) => {
                    const prefix = tags.length > 1 ? `${d.name} ` : ''
                    if (!v) return <StatusTag key={d.id} status="draft" label={`${prefix}No versions yet`} />
                    const vs = reviewState(state, v.id)
                    return <StatusTag key={d.id} status={vs} label={`${prefix}${versionLabel(v)} · ${STATUS[vs].label}`} />
                  })}
                </div>
                <span className="project-row__open">Open <span aria-hidden="true">→</span></span>
              </Link>
            )
          })}
        </div>
      )}
    </Shell>
  )
}

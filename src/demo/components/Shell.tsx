import { useEffect, useRef, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDemo } from '../store'
import { SECTIONS, decisionStatus, decisionsOf, demoPath, feedbackStage, getDeliverable, personName, sectionLabel, versionById, type SectionKey } from '../lib'
import type { Project, Role } from '../types'

/**
 * The workspace frame: left rail, breadcrumb bar with the prototype
 * view switch, and the main content area. Same markup as the original.
 */
export default function Shell({ project, section, title, children }: {
  project?: Project
  section?: SectionKey
  title: string
  children: ReactNode
}) {
  const { state, update, reset } = useDemo()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const contentRef = useRef<HTMLElement>(null)

  useEffect(() => { document.title = title }, [title])

  // Move focus only when the page actually changes, not after every action.
  useEffect(() => {
    window.scrollTo(0, 0)
    contentRef.current?.focus({ preventScroll: true })
  }, [pathname])

  function setRole(role: Role) {
    // A viewing aid, not project activity, so no History event (Stage E rule).
    update((s) => { s.viewAs = role }, `Now viewing as the ${role}.`)
  }

  function resetDemo() {
    if (!window.confirm('Reset the demo? Projects and changes you made in this browser will be cleared.')) return
    reset()
    navigate(demoPath.projects())
  }

  // Counts are worked out by the lib.ts helpers, never stored.
  const openFeedback = project
    ? state.feedback.filter((f) =>
        getDeliverable(state, versionById(state, f.versionId)?.deliverableId)?.projectId === project.id &&
        feedbackStage(state, f.id) === 'received').length
    : 0
  const pendingDecisions = project ? decisionsOf(state, project.id).filter((d) => decisionStatus(state, d.id) === 'proposed').length : 0
  const onProjects = !project

  return (
    <>
      <a className="skip-link" href="#app-content">Skip to content</a>
      <div className="app">
        <aside className="rail" aria-label="Workspace navigation">
          <Link className="wordmark wordmark--rail" to="/" aria-label="Back to the Mysa site">
            mysa<span className="wordmark__dot" aria-hidden="true"></span>
          </Link>
          <nav className="rail__nav" aria-label="Project sections">
            <RailLink to={demoPath.projects()} label="All projects" active={onProjects} />
            {project && (
              <div className="rail__group">
                <div className="rail__project">
                  <p className="rail__label">Project</p>
                  <p className="rail__pname">{project.name}</p>
                  <p className="rail__pmeta">{personName(state, project.id, 'client')} · {project.type}</p>
                </div>
                {SECTIONS.map(([key, label]) => (
                  <RailLink
                    key={key}
                    to={demoPath.section(project.id, key)}
                    label={label}
                    active={section === key}
                    count={key === 'work' ? openFeedback : key === 'decisions' ? pendingDecisions : 0}
                  />
                ))}
              </div>
            )}
          </nav>
          <div className="rail__foot">
            <button type="button" className="rail__reset" onClick={resetDemo}>Reset demo data</button>
          </div>
        </aside>

        <div className="app__main">
          <header className="appbar">
            <nav className="appbar__crumbs" aria-label="Breadcrumb">
              {onProjects ? <span aria-current="page">Projects</span> : <Link to={demoPath.projects()}>Projects</Link>}
              {project && section && (
                <>
                  <span className="appbar__sep" aria-hidden="true">/</span>
                  <Link to={demoPath.section(project.id, 'overview')}>{project.name}</Link>
                  <span className="appbar__sep" aria-hidden="true">/</span>
                  <span aria-current="page">{sectionLabel(section)}</span>
                </>
              )}
            </nav>
            <div className="role-switch" role="group" aria-label="Prototype view">
              <span className="role-switch__label">Prototype view</span>
              {(['designer', 'client'] as Role[]).map((r) => (
                <button key={r} type="button" className="role-switch__btn" aria-pressed={state.viewAs === r} onClick={() => setRole(r)}>
                  {r === 'designer' ? 'Designer' : 'Client'}
                </button>
              ))}
            </div>
          </header>
          <main id="app-content" ref={contentRef} className="app__content" tabIndex={-1}>
            {children}
          </main>
        </div>
      </div>
    </>
  )
}

function RailLink({ to, label, active, count }: { to: string; label: string; active: boolean; count?: number }) {
  return (
    <Link className={`rail__link${active ? ' is-active' : ''}`} to={to} aria-current={active ? 'page' : undefined}>
      {label}
      {count ? <span className="rail__count">{count}</span> : null}
    </Link>
  )
}

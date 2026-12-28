import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import StatusTag from '../components/StatusTag'
import VersionSheet from '../components/VersionSheet'
import { useDemo } from '../store'
import {
  agreedAt, currentVersion, decisionStatus, decisionsOf, deliverablesOf, demoPath, directionOf, directionStatus, firstName, fmtDate,
  nextStep, pad, personName, reviewState, shownVersion, versionLabel, type StatusKey,
} from '../lib'
import type { Project } from '../types'

/**
 * Overview: the current work, the brief and how we got here.
 *
 * Batch 1 (14 Dec 2026):
 * - "Next" is back, worked out by `nextStep` for whoever is viewing (Task 7).
 * - Each deliverable shows its current version, or its latest with
 *   "No current version selected" (Q3). One deliverable keeps the large sheet;
 *   several are listed, each with its own status.
 */
export default function OverviewView({ project: p }: { project: Project }) {
  const { state } = useDemo()
  const clientName = personName(state, p.id, 'client')

  // Versions belong to deliverables. Each shows its current version, or the latest
  // the viewer can see (the client sees sent versions only).
  const deliverables = deliverablesOf(state, p.id)
  const v = deliverables.length === 1 ? shownVersion(state, deliverables[0].id, state.viewAs) : null
  const next = nextStep(state, p.id, state.viewAs)

  // The brief is the latest brief revision.
  const brief = state.briefRevisions
    .filter((b) => b.projectId === p.id)
    .reduce<{ num: number; text: string } | null>((best, b) => (!best || b.num > best.num ? b : best), null)

  const trail: { when: string; what: string; status: StatusKey; href: string }[] = []
  const direction = directionOf(state, p.id)
  if (direction) {
    const status = directionStatus(state, direction.id)
    trail.push({
      // No date until the direction is agreed.
      when: status === 'agreed' ? fmtDate(agreedAt(state, { kind: 'direction', id: direction.id })) : '',
      what: 'Creative direction', status, href: demoPath.section(p.id, 'direction'),
    })
  }
  decisionsOf(state, p.id).slice(-1).forEach((d) => {
    const status = decisionStatus(state, d.id)
    trail.push({
      // When it became Agreed; otherwise when it was proposed.
      when: fmtDate(status === 'agreed' ? agreedAt(state, { kind: 'decision', id: d.id }) : d.createdAt),
      what: `Decision ${pad(d.num)} · ${d.title}`, status, href: demoPath.section(p.id, 'decisions'),
    })
  })
  if (v) trail.push({ when: fmtDate(v.createdAt), what: `${versionLabel(v)} · ${v.title}`, status: reviewState(state, v.id), href: demoPath.section(p.id, 'work', v.id) })

  return (
    <>
      <PageHead eyebrow={p.type} title={p.name} sub={`${clientName}, client · ${personName(state, p.id, 'designer')}, designer`} />
      <div className="layout">
        <div className="stack">
          {v && <VersionSheet project={p} version={v} />}
          {v && !currentVersion(state, v.deliverableId) && <p className="meta">No current version selected</p>}
          {deliverables.length > 1 && (
            <section className="sheet" aria-labelledby="ov-deliverables">
              <h2 id="ov-deliverables" className="sheet__title">Deliverables</h2>
              <div className="trail">
                {deliverables.map((d) => {
                  const shown = shownVersion(state, d.id, state.viewAs)
                  const isCurrent = !!shown && currentVersion(state, d.id)?.id === shown.id
                  return (
                    <div key={d.id} className="trail__item">
                      <span className="meta">{d.name}</span>
                      {shown
                        ? <Link className="trail__what" to={demoPath.section(p.id, 'work', shown.id)}>{versionLabel(shown)} · {shown.title}</Link>
                        : <span className="muted">No versions yet</span>}
                      {shown && <StatusTag status={reviewState(state, shown.id)} />}
                      {shown && <span className="meta">{isCurrent ? 'Current' : 'No current version selected'}</span>}
                    </div>
                  )
                })}
              </div>
            </section>
          )}
          {!deliverables.length && <p className="muted">No deliverables yet.</p>}
        </div>
        <aside className="margin" aria-label="Project context">
          {next && (
            <div className="margin__block">
              <p className="label">Next</p>
              <p className="margin__text">{next.text}</p>
              <Link className="btn btn--secondary btn--small" to={demoPath.section(p.id, next.section, next.sub)}>Open</Link>
            </div>
          )}
          <div className="margin__block">
            <p className="label">The brief, in {firstName(clientName)}'s words</p>
            <p className="quote">“{brief?.text ?? ''}”</p>
          </div>
          <div className="margin__block">
            <p className="label">How we got here</p>
            <div className="trail">
              {trail.map((t) => (
                <div key={t.what} className="trail__item">
                  <span className="meta">{t.when}</span>
                  <Link className="trail__what" to={t.href}>{t.what}</Link>
                  <StatusTag status={t.status} />
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}

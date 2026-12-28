import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHead from '../components/PageHead'
import EmptyState from '../components/EmptyState'
import StatusTag from '../components/StatusTag'
import { useDemo } from '../store'
import {
  STATUS, activeRound, currentRevision, decisionStatus, decisionsOf, deliverablesOf, demoPath, firstName, fmtDate,
  getFeedback, latestVersion, memberByRole, memberName, nowISO, pad, personName, reviewState, revisionDeliverableIds,
  revisionSourceIds, roleLabel, roundCompletedAt, uid, versionById, versionLabel,
} from '../lib'
import type { Decision, Project, Role } from '../types'

/**
 * Decisions: what was agreed to change, newest first.
 *
 * Stage E4a (13 Dec 2026):
 * - Each card shows the decision's current revision. Status is worked out by
 *   `decisionStatus` from the active agreement round.
 * - Either person agrees, once per round. Agreeing never changes feedback.
 * - The designer starts one version per deliverable named in the current revision.
 * - Editing, Needs discussion and direction-changing decisions wait for Task 6.
 *
 * Stage E4b (14 Dec 2026): "New decision" and "Record a decision" are back, for
 * both people. A project with no deliverables can't take an ordinary decision,
 * so it shows a short note instead.
 */
export default function DecisionsView({ project: p }: { project: Project }) {
  const { state, openDecisionDialog } = useDemo()
  const decisions = decisionsOf(state, p.id)
  const canPropose = deliverablesOf(state, p.id).length > 0
  const noDeliverables = (
    <p className="meta">Decisions need at least one deliverable to affect, and this project has none yet. Decisions that only change the direction will come in a later stage.</p>
  )

  if (!decisions.length) {
    return (
      <>
        <PageHead eyebrow="Decisions" title="What we agreed to change" />
        <EmptyState
          title="No decisions yet"
          text="A decision records what changes, what stays and why. It usually starts from a piece of feedback on the work."
          action={canPropose
            ? <button type="button" className="btn btn--primary" onClick={() => openDecisionDialog(p.id, null)}>Record a decision</button>
            : noDeliverables}
        />
      </>
    )
  }

  return (
    <>
      <PageHead
        eyebrow="Decisions"
        title="What we agreed to change"
        aside={canPropose
          ? <button type="button" className="btn btn--primary" onClick={() => openDecisionDialog(p.id, null)}>New decision</button>
          : noDeliverables}
      />
      <div className="layout">
        <div className="stack">
          {decisions.slice().sort((a, b) => b.num - a.num).map((d) => <DecisionCard key={d.id} project={p} decision={d} />)}
        </div>
        <aside className="margin">
          <div className="margin__block">
            <p className="label">How decisions work</p>
            <p className="margin__text">Either person can propose. Both people agree. Once agreed, a decision is locked when work is made from it.</p>
          </div>
        </aside>
      </div>
    </>
  )
}

/**
 * The summary of a version made from a decision (D4, 18 Dec 2026), for example
 * "Made from Decision 03. Changes: Open the letter spacing. Stays: The colours; The crest."
 * Items are joined with "; " and an empty list is left out.
 */
function versionSummary(num: number, changes: string[], stays: string[]): string {
  const list = (items: string[]) => items.map((x) => x.trim().replace(/[.;]+$/, '')).filter(Boolean).join('; ')
  const parts = [`Made from Decision ${pad(num)}.`]
  if (list(changes)) parts.push(`Changes: ${list(changes)}.`)
  if (list(stays)) parts.push(`Stays: ${list(stays)}.`)
  return parts.join(' ')
}

function DecisionCard({ project: p, decision: d }: { project: Project; decision: Decision }) {
  const { state, update, toast } = useDemo()
  const navigate = useNavigate()
  // Synchronous locks. Several clicks before the next render each run with the
  // same screen state, so each would pass the screen's checks. A lock taken before
  // calling `update` lets only the first click through. (Since the Batch 1 store fix,
  // `update` copies the last saved state, so these locks also keep messages and
  // navigation to one per action.)
  // Keys: "round:member" for agreeing, "revision:deliverable" for versions.
  const busy = useRef(new Set<string>())
  // Card-wide version-start guard. While one version start is saving, no other
  // version start on this card may begin, for any deliverable, so two starts in
  // the same instant can't both pass the screen's checks. It holds the id of the
  // version being created.
  const startingVersion = useRef<string | null>(null)
  // Released once the new version is visible in the rendered state, which means
  // `update` has been reflected and the next copy will include it.
  useEffect(() => {
    if (startingVersion.current && state.versions.some((v) => v.id === startingVersion.current)) startingVersion.current = null
  }, [state.versions])
  const rev = currentRevision(state, 'decision', d.id)
  const status = decisionStatus(state, d.id)
  const agreed = status === 'agreed'
  const round = activeRound(state, { kind: 'decision', id: d.id })
  const revisionIds = new Set(state.decisionRevisions.filter((r) => r.decisionId === d.id).map((r) => r.id))
  const sources = rev ? revisionSourceIds(state, rev.id).map((id) => getFeedback(state, id)).filter((f) => !!f) : []
  // The deliverables the current revision names, in page order.
  const named = rev ? new Set(revisionDeliverableIds(state, rev.id)) : new Set<string>()
  const deliverables = deliverablesOf(state, p.id).filter((x) => named.has(x.id))
  const several = deliverables.length > 1

  /** This member's agreement in the active round, if any. */
  const agreementOf = (role: Role) => {
    const m = memberByRole(state, p.id, role)
    return round && m ? state.agreements.find((a) => a.roundId === round.id && a.memberId === m.id) ?? null : null
  }
  /** The version made from this decision for a deliverable, if any (at most one). */
  const producedFor = (deliverableId: string) =>
    state.versions.find((v) => v.deliverableId === deliverableId && v.madeFromDecisionRevisionId !== null && revisionIds.has(v.madeFromDecisionRevisionId)) ?? null

  function agreeDecision() {
    const member = memberByRole(state, p.id, state.viewAs)
    if (status !== 'proposed' || !round || !member || agreementOf(state.viewAs)) return
    const lock = `${round.id}:${member.id}`
    if (busy.current.has(lock)) return
    busy.current.add(lock)
    const other = state.viewAs === 'client' ? 'designer' : 'client'
    const both = !!agreementOf(other)
    // The success message is shown only if an agreement was actually recorded.
    let recorded = false
    const ok = update((s) => {
      const r = s.agreementRounds.find((x) => x.id === round.id)
      // Checked again on the copy being saved: the round must still be active,
      // and this member must not already have agreed in it.
      if (!r || r.voidedAt !== null) return
      if (s.agreements.some((a) => a.roundId === r.id && a.memberId === member.id)) return
      const at = nowISO()
      s.agreements.push({ id: uid('agr'), roundId: r.id, memberId: member.id, agreedAt: at })
      // History records the agreement once it is complete, as in the seed.
      if (roundCompletedAt(s, r) !== null) {
        s.events.push({
          id: uid('ev'), projectId: p.id, actorId: member.id, kind: 'round.agreed', subjectType: 'agreement_round',
          subjectId: r.id, summary: 'Agreed by both.', createdAt: at,
        })
      }
      recorded = true
    })
    if (ok && recorded) {
      // Kept locked: this member has now agreed in this round.
      toast(both ? `Decision ${pad(d.num)} agreed by both. The next version can be made from it.` : `Your agreement is recorded. Waiting for the ${other}.`)
    } else {
      busy.current.delete(lock)
    }
  }

  function startVersion(deliverableId: string) {
    if (state.viewAs !== 'designer') { toast('Only the designer starts a version.', 'error'); return }
    if (!agreed || !rev) { toast('A version can only be made from an agreed decision.', 'error'); return }
    if (!named.has(deliverableId)) return
    if (producedFor(deliverableId)) { toast('A version has already been made from this decision.', 'error'); return }
    const prev = latestVersion(state, deliverableId)
    const prevState = prev ? reviewState(state, prev.id) : null
    if (prevState === 'in_review' || prevState === 'draft') {
      toast('Finish reviewing the current version before starting a new one.', 'error'); return
    }
    const designer = memberByRole(state, p.id, 'designer')
    if (!designer) return
    // One attempt at a time per deliverable; another deliverable is unaffected.
    const lock = `${rev.id}:${deliverableId}`
    if (busy.current.has(lock)) return
    // Any other version start on this card still saving: wait for it to be reflected.
    if (startingVersion.current !== null) return
    // A new version is a new record. The previous version is copied, never edited.
    const num = prev ? prev.num + 1 : 1
    const id = uid('v')
    busy.current.add(lock)
    startingVersion.current = id
    // The success message and navigation happen only if a version was actually created.
    let created = false
    const ok = update((s) => {
      // At most one version per decision revision per deliverable.
      if (s.versions.some((v) => v.deliverableId === deliverableId && v.madeFromDecisionRevisionId !== null && revisionIds.has(v.madeFromDecisionRevisionId))) return
      const at = nowISO()
      // D4 (18 Dec 2026): an exact copy of the previous version's artwork. The decision
      // records its changes as text; the designer applies them by editing this draft.
      s.versions.push({
        id, deliverableId, num, title: d.title, summary: versionSummary(d.num, rev.changes, rev.stays),
        artwork: { ...(prev ? prev.artwork : {}) },
        madeFromDecisionRevisionId: rev.id, sentAt: null, createdAt: at,
      })
      s.events.push({
        id: uid('ev'), projectId: p.id, actorId: designer.id, kind: 'version.created', subjectType: 'version', subjectId: id,
        summary: `${d.title}, made from Decision ${pad(d.num)}.`, createdAt: at,
      })
      created = true
    })
    if (ok && created) {
      // Kept locked: a version now exists for this revision and deliverable.
      toast(`${versionLabel({ num })} created as a draft. ${prev ? versionLabel(prev) + ' stays in the history.' : ''}`)
      navigate(demoPath.section(p.id, 'work', id))
    } else {
      busy.current.delete(lock)
      startingVersion.current = null
    }
  }

  let next
  if (agreed) {
    const rows = deliverables.map((x) => {
      const produced = producedFor(x.id)
      // D3 and B1 (18 Dec 2026): the client sees the version only once it is sent.
      if (produced && (state.viewAs === 'designer' || produced.sentAt !== null)) {
        return <p key={x.id} className="meta">Produced {several ? `${x.name} ` : ''}<Link to={demoPath.section(p.id, 'work', produced.id)}>{versionLabel(produced)}</Link></p>
      }
      if (state.viewAs !== 'designer') return null
      const v = latestVersion(state, x.id)
      const vState = v ? reviewState(state, v.id) : null
      const blocked = vState === 'in_review' || vState === 'draft'
      return (
        <div key={x.id} className="actions">
          <button type="button" className="btn btn--light btn--small" onClick={() => startVersion(x.id)} aria-disabled={blocked ? 'true' : undefined}>
            Start {several ? `${x.name} ` : ''}{v ? 'V' + pad(v.num + 1) : 'V01'} from this decision
          </button>
          {blocked && v && vState && <span className="meta">{versionLabel(v)} is still {STATUS[vState].label.toLowerCase()}.</span>}
        </div>
      )
    })
    const waiting = state.viewAs !== 'designer' && deliverables.some((x) => !producedFor(x.id))
    next = <>{rows}{waiting && <p className="meta">{firstName(personName(state, p.id, 'designer'))} can now start the next version.</p>}</>
  } else if (status === 'proposed' && round) {
    const mine = !!agreementOf(state.viewAs)
    next = (
      <div className="actions">
        <button type="button" className="btn btn--primary btn--small" onClick={agreeDecision} disabled={mine}>
          {mine ? 'You have agreed' : 'Agree as ' + roleLabel(state.viewAs).toLowerCase()}
        </button>
        <span className="meta">Agreeing is about what changes. It does not approve any version.</span>
      </div>
    )
  }

  return (
    <article className={`${agreed ? 'record' : 'sheet'} decision`} aria-labelledby={`dec-${d.id}`}>
      <div className="decision__head"><p className="label" id={`dec-${d.id}`}>Decision {pad(d.num)} · {d.title}</p><StatusTag status={status} /></div>
      <p className="record__statement">{rev?.statement ?? ''}</p>
      <div className="cs">
        <div className="cs__col"><p className="label">What changes</p><ul>{(rev?.changes ?? []).map((c, i) => <li key={i}>{c}</li>)}</ul></div>
        <div className="cs__col"><p className="label">What stays</p><ul>{(rev?.stays ?? []).map((c, i) => <li key={i}>{c}</li>)}</ul></div>
      </div>
      <p className="why"><strong>Why.</strong> {rev?.why ?? ''}</p>
      {sources.length > 0 && (
        <p className="sources-line">
          From {sources.map((f, i) => {
            const v = versionById(state, f!.versionId)
            return (
              <span key={f!.id}>
                {i > 0 && ', '}{firstName(memberName(state, f!.authorId))}'s note on {f!.area.toLowerCase()}
                {v && <> in <Link to={demoPath.section(p.id, 'work', v.id)}>{versionLabel(v)}</Link></>}
              </span>
            )
          })}
        </p>
      )}
      <div className="agreement">
        {(['designer', 'client'] as Role[]).map((r) => {
          const a = agreementOf(r)
          return (
            <div key={r} className="agreement__row">
              <span className="agreement__who">{personName(state, p.id, r)} · {roleLabel(r)}</span>
              <span className="meta">{a ? 'Agreed ' + fmtDate(a.agreedAt) : 'Not yet agreed'}</span>
            </div>
          )
        })}
      </div>
      {next}
    </article>
  )
}

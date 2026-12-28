import { Fragment, useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import EmptyState from '../components/EmptyState'
import StatusTag from '../components/StatusTag'
import VersionSheet from '../components/VersionSheet'
import ReviewPanel from '../components/ReviewPanel'
import { useFormError } from '../components/useFormError'
import { useDemo } from '../store'
import {
  PIN_POSITIONS, approvedVersion, currentRevision, currentVersion, decisionOf, deliverablesOf, demoPath, directionAt, directionOf,
  canSetCurrent, directionStatus, feedbackOn, feedbackStage, firstName, fmtDate, getDecisionRevision, getDeliverable, getMember, isApprovedNotCurrent, latestVersion,
  memberByRole, memberName, nowISO, pad, reviewState, roleLabel, shownVersion, uid, versionById, versionLabel, versionsOf,
} from '../lib'
import type { Deliverable, Feedback, Project, Reply, Version } from '../types'

/**
 * Work & feedback: one version at a time, with the client's feedback pinned to it
 * and each item's replies beneath it.
 *
 * Stage E3a (11 Dec 2026):
 * - Versions belong to deliverables. A version always identifies its own
 *   deliverable, and tabs list only that deliverable's versions.
 * - The client never sees a draft. Nothing here changes `currentVersionId`.
 * - Hidden until their tasks: "Add version 01" (Task 4), the designer's note
 *   form (the designer replies instead).
 *
 * Stage E4c (14 Dec 2026): "Turn into a decision" is back, for both people, on
 * feedback that is Received or Responded. It only opens the proposal dialog with
 * the item ticked. The feedback record itself never changes.
 *
 * Batch 1 (14 Dec 2026):
 * - Each version's page holds its review panel (send, approve, request changes),
 *   moved unchanged from the old Review page (model conflict 11).
 * - The page opens on the deliverable's current version, or the latest one with
 *   "No current version selected" (Q3). Tabs and the margin mark Current,
 *   Latest and Approved, each worked out separately.
 * - The designer adds, renames and reorders deliverables, creates V01 once the
 *   direction is agreed, edits drafts, and sets a sent version as current (C1),
 *   with the "Set it as current?" prompt after an approval (Q7, R4).
 */
export default function WorkView({ project: p, versionId }: { project: Project; versionId?: string }) {
  const { state, update, toast, openDecisionDialog, openDeliverableDialog, openVersionDialog } = useDemo()
  const err = useFormError()
  const replyErr = useFormError()
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  // Batch 2a (B6): a synchronous lock for replies. Two submits in the same instant
  // run before the screen updates, so both would save. The lock holds the id of the
  // reply being saved and is released once that reply is on screen (or the save failed).
  const savingReply = useRef<string | null>(null)
  useEffect(() => {
    if (savingReply.current && state.replies.some((r) => r.id === savingReply.current)) savingReply.current = null
  }, [state.replies])
  const isClient = state.viewAs === 'client'
  const isDesigner = state.viewAs === 'designer'
  const head = (
    <PageHead
      eyebrow="Work & feedback" title="The work under discussion"
      aside={isDesigner
        ? <button type="button" className="btn btn--secondary" onClick={() => openDeliverableDialog(p.id, null)}>Add a deliverable</button>
        : undefined}
    />
  )
  const directionAgreed = (() => {
    const dir = directionOf(state, p.id)
    return dir ? directionStatus(state, dir.id) === 'agreed' : false
  })()

  // Versions the current role may see: the client sees sent versions only (Q10).
  const visible = (deliverableId: string): Version[] =>
    versionsOf(state, deliverableId).filter((x) => !isClient || x.sentAt !== null)
  const deliverables = deliverablesOf(state, p.id)
  const rows = deliverables.map((d) => ({ d, versions: visible(d.id) }))

  // Which version is shown. No deliverable is ever picked by list order, and no
  // other deliverable's version is used as a substitute.
  const requested = versionById(state, versionId)
  const requestedOk = !!requested && getDeliverable(state, requested.deliverableId)?.projectId === p.id &&
    (!isClient || requested.sentAt !== null)
  // With one deliverable and no version in the address: its current version, or
  // the latest the viewer can see (Q3). With several, nothing is guessed.
  const v: Version | null = requestedOk
    ? requested
    : deliverables.length === 1 ? shownVersion(state, deliverables[0].id, state.viewAs) : null

  /** The designer's first step for a deliverable with no versions. */
  const firstVersionAction = (d: Deliverable) => !isDesigner ? null : directionAgreed
    ? <button type="button" className="btn btn--primary btn--small" onClick={() => openVersionDialog(p.id, d.id, null)}>Create {d.name} V01</button>
    : <Link className="btn btn--secondary btn--small" to={demoPath.section(p.id, 'direction')}>Agree the direction first</Link>

  // The global empty state is only for no deliverables, or one deliverable with
  // nothing visible. With several deliverables, each keeps its own caption and
  // "No versions yet" line instead.
  if (deliverables.length <= 1 && !rows.some((r) => r.versions.length)) {
    const only = deliverables[0]
    const text = !deliverables.length
      ? isDesigner
        ? 'Add the first deliverable, such as a wordmark or signage. Each one gets its own versions, feedback and approval.'
        : 'The designer adds the deliverables. Each one gets its own versions, feedback and approval.'
      : directionAgreed
        ? `The direction is agreed. ${only.name} V01 will appear here, with feedback pinned to it.`
        : 'Work starts once the creative direction has been agreed by both of you.'
    const action = !isDesigner ? undefined : !deliverables.length
      ? <button type="button" className="btn btn--primary" onClick={() => openDeliverableDialog(p.id, null)}>Add a deliverable</button>
      : firstVersionAction(only) ?? undefined
    return (
      <>
        {head}
        <EmptyState title="No work yet" text={text} action={action} />
      </>
    )
  }

  const several = deliverables.length > 1
  const tabs = rows.map(({ d, versions }, index) => {
    const current = currentVersion(state, d.id)
    const latestApproved = approvedVersion(state, d.id)
    return (
      <div key={d.id} className="deliverable-row">
        <div className="deliverable-row__head">
          <p className="label">{d.name}</p>
          {isDesigner && (
            <div className="deliverable-row__tools">
              <button type="button" className="btn btn--secondary btn--small" onClick={() => openDeliverableDialog(p.id, d.id)}>Rename</button>
              {several && (
                <>
                  <button type="button" className="btn btn--secondary btn--small" onClick={() => move(d, -1)} disabled={index === 0} aria-label={`Move ${d.name} up`}>↑</button>
                  <button type="button" className="btn btn--secondary btn--small" onClick={() => move(d, 1)} disabled={index === rows.length - 1} aria-label={`Move ${d.name} down`}>↓</button>
                </>
              )}
            </div>
          )}
        </div>
        {versions.length ? (
          <nav className="vtabs" aria-label={`${d.name} versions`}>
            {versions.map((x) => (
              <Link key={x.id} className="vtab" to={demoPath.section(p.id, 'work', x.id)} aria-current={x.id === v?.id}>
                <span className="vtab__num">{versionLabel(x)}</span><StatusTag status={reviewState(state, x.id)} />
                {current?.id === x.id && <span className="vtab__mark">Current</span>}
                {/* D2 (18 Dec 2026): the most recent approval. Older approvals keep their own Approved tag. */}
                {latestApproved?.id === x.id && <span className="vtab__mark">Latest approved</span>}
              </Link>
            ))}
          </nav>
        ) : (
          <div className="deliverable-row__empty">
            <p className="muted">No versions yet</p>
            {firstVersionAction(d)}
          </div>
        )}
      </div>
    )
  })

  /** Reordering is presentational: it swaps two positions and adds no History line. */
  function move(d: Deliverable, step: -1 | 1) {
    if (!isDesigner) return
    const list = deliverablesOf(state, p.id)
    const other = list[list.findIndex((x) => x.id === d.id) + step]
    if (!other) return
    update((s) => {
      const a = s.deliverables.find((x) => x.id === d.id && x.projectId === p.id)
      const b = s.deliverables.find((x) => x.id === other.id && x.projectId === p.id)
      if (!a || !b) return
      const pos = a.position
      a.position = b.position
      b.position = pos
    })
  }

  // Several deliverables and no version in the address: tabs only, nothing guessed.
  if (!v) return <>{head}{tabs}</>

  const shown = v
  const notes = feedbackOn(state, shown.id)
  const pins = notes.map((f, i) => ({ n: i + 1, area: f.area }))
  const repliesTo = (f: Feedback): Reply[] =>
    state.replies.filter((r) => r.feedbackId === f.id).sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt))
  const based = decisionOf(state, shown.id)
  // "Made from" quotes the exact revision the version was made from (C5, kept from the Review page).
  const basedRevision = getDecisionRevision(state, shown.madeFromDecisionRevisionId)
  const shownDeliverable = getDeliverable(state, shown.deliverableId)!
  const current = currentVersion(state, shown.deliverableId)
  const hasCurrent = current !== null
  const isCurrent = current?.id === shown.id
  const isLatest = latestVersion(state, shown.deliverableId, { sentOnly: isClient })?.id === shown.id
  const isApproved = approvedVersion(state, shown.deliverableId)?.id === shown.id
  const label = `${shownDeliverable.name} ${versionLabel(shown)}`

  /**
   * The designer chooses which approved version is current (C1, Revision 9, owner
   * decision D1, 18 Dec 2026). Logged in History.
   */
  function setCurrent() {
    if (!isDesigner || !canSetCurrent(state, shown.id)) return
    let done = false
    const ok = update((s) => {
      // Checked again on the copy being saved.
      const designer = memberByRole(s, p.id, 'designer')
      const d = s.deliverables.find((x) => x.id === shown.deliverableId && x.projectId === p.id)
      const ver = versionById(s, shown.id)
      if (s.viewAs !== 'designer' || !designer || !d || !ver || ver.deliverableId !== d.id || !canSetCurrent(s, ver.id)) return
      const at = nowISO()
      d.currentVersionId = ver.id
      s.events.push({
        id: uid('ev'), projectId: p.id, actorId: designer.id, kind: 'version.set_current', subjectType: 'version', subjectId: ver.id,
        summary: `${d.name} ${versionLabel(ver)} set as current.`, createdAt: at,
      })
      done = true
    })
    if (ok && done) toast(`${label} is now the current version.`)
    else if (ok) toast('That version could not be set as current.', 'error')
  }
  const direction = directionOf(state, p.id)
  const revision = direction ? currentRevision(state, 'direction', direction.id) : null
  const currentWords = revision ? directionAt(state, revision.id)?.words ?? [] : []
  const me = memberByRole(state, p.id, state.viewAs)

  /** "Clara on monogram in V01": the existing History pattern. */
  const historyLead = (authorId: string, area: string) => `${firstName(memberName(state, authorId))} on ${area.toLowerCase()} in ${versionLabel(shown)}`

  function addNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    err.clear(form)
    // Feedback is the client's (Q4). Approved versions still take feedback (C3).
    if (!isClient || !me || shown.sentAt === null) return
    const textEl = form.elements.namedItem('text') as HTMLTextAreaElement
    if (textEl.value.trim().length < 3) return err.fail(form, 'Write a few words about what you notice.', textEl)
    const area = (form.elements.namedItem('area') as HTMLSelectElement).value
    const wordId = (form.elements.namedItem('link') as HTMLSelectElement).value || null
    const text = textEl.value.trim()
    const ok = update((s) => {
      const at = nowISO()
      const id = uid('f')
      s.feedback.push({ id, versionId: shown.id, authorId: me.id, area, text, directionWordId: wordId, onBehalfOf: null, createdAt: at })
      s.events.push({
        id: uid('ev'), projectId: p.id, actorId: me.id, kind: 'feedback.added', subjectType: 'feedback', subjectId: id,
        summary: `${historyLead(me.id, area)}: “${text}”`, createdAt: at,
      })
    }, `Note added to ${versionLabel(shown)}.`)
    if (ok) form.reset()
  }

  function addReply(event: FormEvent<HTMLFormElement>, f: Feedback) {
    event.preventDefault()
    const form = event.currentTarget
    replyErr.clear(form)
    if (!me) return
    const textEl = form.elements.namedItem('reply') as HTMLTextAreaElement
    if (textEl.value.trim().length < 3) return replyErr.fail(form, 'Write a few words before replying.', textEl)
    const text = textEl.value.trim()
    if (savingReply.current !== null) return
    const id = uid('r')
    savingReply.current = id
    // A reply sits on the feedback item. It never resolves it on its own.
    const ok = update((s) => {
      const at = nowISO()
      s.replies.push({ id, feedbackId: f.id, decisionId: null, authorId: me.id, text, createdAt: at })
      s.events.push({
        id: uid('ev'), projectId: p.id, actorId: me.id, kind: 'reply.added', subjectType: 'reply', subjectId: id,
        summary: `${historyLead(me.id, f.area)}: “${text}”`, createdAt: at,
      })
    }, `Reply added to ${versionLabel(shown)}.`)
    if (ok) setReplyingTo(null)
    else savingReply.current = null
  }

  const wordOf = (f: Feedback) => state.directionWords.find((w) => w.id === f.directionWordId)?.word ?? null

  return (
    <>
      {head}
      {tabs}
      <div className="layout">
        <div className="stack">
          <VersionSheet project={p} version={shown} pins={pins} />
          <ReviewPanel project={p} deliverable={shownDeliverable} version={shown} />
          <section className="sheet" aria-labelledby="fb-title">
            <div className="sheet__head"><h2 id="fb-title" className="sheet__title">Feedback on {versionLabel(shown)}</h2></div>
            {notes.length ? (
              <div className="feedback-list">
                {notes.map((f, i) => {
                  const stage = feedbackStage(state, f.id)
                  const word = wordOf(f)
                  const author = getMember(state, f.authorId)
                  return (
                    <Fragment key={f.id}>
                    <article className="feedback feedback__role--client">
                      <span className="pin">{i + 1}</span>
                      <div className="feedback__body">
                        <p className="feedback__meta">
                          <span>{firstName(memberName(state, f.authorId))} · {author ? roleLabel(author.role) : ''}</span><span>{f.area}</span><span>{fmtDate(f.createdAt)}</span>
                        </p>
                        <p className="feedback__text">“{f.text}”</p>
                        <div className="feedback__foot">
                          {stage && <StatusTag status={stage} />}
                          {word && <Link className="muted" to={demoPath.section(p.id, 'direction')}>Relates to {word}</Link>}
                          {me && replyingTo !== f.id && (
                            <button type="button" className="btn btn--secondary btn--small" onClick={() => setReplyingTo(f.id)}>Reply</button>
                          )}
                          {me && (stage === 'received' || stage === 'responded') && (
                            <button type="button" className="btn btn--secondary btn--small" onClick={() => openDecisionDialog(p.id, f.id)}>
                              Turn into a decision
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                    {repliesTo(f).map((r) => {
                      const ra = getMember(state, r.authorId)
                      return (
                        <article key={r.id} className="feedback feedback__role--designer">
                          <span className="pin pin--muted" aria-hidden="true"></span>
                          <div className="feedback__body">
                            <p className="feedback__meta">
                              <span>{firstName(memberName(state, r.authorId))} · {ra ? roleLabel(ra.role) : ''}</span><span>{f.area}</span><span>{fmtDate(r.createdAt)}</span>
                            </p>
                            <p className="feedback__text">{r.text}</p>
                          </div>
                        </article>
                      )
                    })}
                    {replyingTo === f.id && (
                      <form className="form" onSubmit={(e) => addReply(e, f)} noValidate>
                        <div className="field">
                          <label htmlFor={`reply-${f.id}`}>Your reply</label>
                          <textarea id={`reply-${f.id}`} name="reply" rows={2} maxLength={400} required></textarea>
                        </div>
                        {replyErr.box}
                        <div className="actions">
                          <button type="submit" className="btn btn--primary btn--small">Reply as {roleLabel(state.viewAs).toLowerCase()}</button>
                        </div>
                      </form>
                    )}
                    </Fragment>
                  )
                })}
              </div>
            ) : <p className="muted">No feedback on this version yet.</p>}
          </section>
        </div>
        <aside className="margin" aria-label="Version context">
          {isDesigner && shown.sentAt !== null && !isCurrent && isApprovedNotCurrent(state, shown.id) && (
            <div className="margin__block prompt" role="status">
              <p className="margin__text">{versionLabel(shown)} was approved. Set it as current?</p>
              <button type="button" className="btn btn--primary btn--small" onClick={setCurrent}>Set as current</button>
            </div>
          )}
          <div className="margin__block">
            <p className="label">About this version</p>
            <p className="margin__text">{shown.summary}</p>
            {based
              ? <p className="muted">Made from <Link to={demoPath.section(p.id, 'decisions')}>Decision {pad(based.num)}</Link>{basedRevision ? `: ${basedRevision.statement}` : ''}</p>
              : <p className="muted">First version, made from the agreed creative direction</p>}
            <p className="meta">Created {fmtDate(shown.createdAt)}</p>
            <p className="version-marks">
              {isCurrent && <span className="vtab__mark">Current</span>}
              {/* Batch 2a correction (18 Dec 2026): when the newest version is also the latest approved, only "Latest approved" is shown. */}
              {isLatest && !isApproved && <span className="vtab__mark">Latest</span>}
              {isApproved && <span className="vtab__mark">Latest approved</span>}
            </p>
            {!hasCurrent && <p className="meta">No current version selected</p>}
            {isDesigner && shown.sentAt === null && (
              <button type="button" className="btn btn--secondary btn--small" onClick={() => openVersionDialog(p.id, shown.deliverableId, shown.id)}>Edit draft</button>
            )}
            {isDesigner && canSetCurrent(state, shown.id) && !isApprovedNotCurrent(state, shown.id) && (
              <button type="button" className="btn btn--secondary btn--small" onClick={setCurrent}>Set as current</button>
            )}
          </div>
          <div className="margin__block">
            <p className="review-explain">Approval confirms this version as the finished work. It is separate from agreeing to a decision: an agreed decision says what to change, an approval accepts the result.</p>
          </div>
          {isClient && shown.sentAt !== null && (
            <div className="margin__block">
              <form className="form" onSubmit={addNote} noValidate>
                <p className="label">Add a note to {versionLabel(shown)}</p>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="fb-area">Where</label>
                    <select id="fb-area" name="area">{Object.keys(PIN_POSITIONS).map((a) => <option key={a}>{a}</option>)}</select>
                  </div>
                  <div className="field">
                    <label htmlFor="fb-link">Relates to (optional)</label>
                    <select id="fb-link" name="link">
                      <option value="">Nothing specific</option>
                      {currentWords.map((w) => <option key={w.id} value={w.id}>{w.word}</option>)}
                    </select>
                  </div>
                </div>
                <div className="field"><label htmlFor="fb-text">What are you noticing?</label><textarea id="fb-text" name="text" rows={3} maxLength={400} required></textarea></div>
                {err.box}
                <div className="actions"><button type="submit" className="btn btn--primary btn--small">Add note as {roleLabel(state.viewAs).toLowerCase()}</button></div>
              </form>
            </div>
          )}
        </aside>
      </div>
    </>
  )
}

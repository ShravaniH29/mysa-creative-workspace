import type { FormEvent } from 'react'
import StatusTag from './StatusTag'
import { useFormError } from './useFormError'
import { useDemo } from '../store'
import {
  firstName, fmtDate, isApprovedNotCurrent, memberByRole, memberName, nowISO, personName, reviewOutcomeOf, reviewState, uid,
  versionLabel,
} from '../lib'
import type { Deliverable, Project, Version } from '../types'

/**
 * A version's review panel: send it for review (designer), then approve it or
 * request changes (client). One review outcome per version; the approved
 * outcome is the approval record.
 *
 * Batch 1 (14 Dec 2026): moved here unchanged from the Review page's block
 * (`ReviewView.tsx`, Stage E3b), so review sits on each version's page in Work
 * (model conflict 11). The only change: the "Open the feedback" link pointed at
 * the same page, so the changes-requested panel now says the note is below.
 */
export default function ReviewPanel({ project: p, deliverable: d, version: v }: { project: Project; deliverable: Deliverable; version: Version }) {
  const { state, update, toast } = useDemo()
  const err = useFormError()
  const status = reviewState(state, v.id)
  const outcome = reviewOutcomeOf(state, v.id)
  const clientName = personName(state, p.id, 'client')

  function sendForReview() {
    if (state.viewAs !== 'designer') { toast('Only the designer sends work for review.', 'error'); return }
    const designer = memberByRole(state, p.id, 'designer')
    // A version is sent once: only a draft can be sent.
    if (!designer || v.sentAt !== null) return
    update((s) => {
      const at = nowISO()
      const ver = s.versions.find((x) => x.id === v.id)
      if (!ver || ver.sentAt !== null) return
      ver.sentAt = at
      s.events.push({
        id: uid('ev'), projectId: p.id, actorId: designer.id, kind: 'version.sent', subjectType: 'version', subjectId: v.id,
        summary: `Sent to ${clientName} for review.`, createdAt: at,
      })
    }, `${versionLabel(v)} sent to ${firstName(clientName)} for review.`)
  }

  function approve() {
    if (state.viewAs !== 'client') { toast('Only the client approves a version.', 'error'); return }
    const client = memberByRole(state, p.id, 'client')
    if (!client || status !== 'in_review' || outcome) { toast('Only a version in review can be approved.', 'error'); return }
    if (!window.confirm(`Approve ${versionLabel(v)} as the finished work?`)) return
    update((s) => {
      // At most one review outcome per version.
      if (s.reviewOutcomes.some((o) => o.versionId === v.id)) return
      const at = nowISO()
      const id = uid('ro')
      s.reviewOutcomes.push({ id, versionId: v.id, memberId: client.id, at, outcome: 'approved', noteFeedbackId: null })
      s.events.push({
        id: uid('ev'), projectId: p.id, actorId: client.id, kind: 'review.approved', subjectType: 'review_outcome', subjectId: id,
        summary: `${versionLabel(v)} approved by ${clientName}.`, createdAt: at,
      })
    }, `${versionLabel(v)} approved. The approval is recorded with today's date.`)
  }

  function requestChanges(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    err.clear(form)
    if (state.viewAs !== 'client') { toast('Only the client requests changes.', 'error'); return }
    const client = memberByRole(state, p.id, 'client')
    if (!client || status !== 'in_review' || outcome) return err.fail(form, 'Only a version in review can receive a change request.')
    const textEl = form.elements.namedItem('text') as HTMLTextAreaElement
    if (textEl.value.trim().length < 3) return err.fail(form, 'Say what still needs changing.', textEl)
    const text = textEl.value.trim()
    update((s) => {
      if (s.reviewOutcomes.some((o) => o.versionId === v.id)) return
      const at = nowISO()
      const feedbackId = uid('f')
      // The note is ordinary client feedback on this version; the outcome points to it.
      s.feedback.push({ id: feedbackId, versionId: v.id, authorId: client.id, area: 'General', text, directionWordId: null, onBehalfOf: null, createdAt: at })
      const outcomeId = uid('ro')
      s.reviewOutcomes.push({ id: outcomeId, versionId: v.id, memberId: client.id, at, outcome: 'changes_requested', noteFeedbackId: feedbackId })
      // Batch 2a (I1): the review's end is recorded on its own, then the note, in this one save.
      s.events.push({
        id: uid('ev'), projectId: p.id, actorId: client.id, kind: 'review.changes_requested', subjectType: 'review_outcome', subjectId: outcomeId,
        summary: `${firstName(memberName(state, client.id))} asked for changes to ${versionLabel(v)}.`, createdAt: at,
      })
      s.events.push({
        id: uid('ev'), projectId: p.id, actorId: client.id, kind: 'feedback.added', subjectType: 'feedback', subjectId: feedbackId,
        summary: `${firstName(memberName(state, client.id))} on general in ${versionLabel(v)}: “${text}”`, createdAt: at,
      })
    }, `Changes requested. Your note is attached to ${versionLabel(v)}, which stays as it was.`)
  }

  let panel
  if (status === 'approved' && outcome) {
    panel = (
      <section className="record record--approved" aria-label="Approval">
        <div className="decision__head"><p className="label">{versionLabel(v)} · Final</p><StatusTag status="approved" /></div>
        <p className="record__statement">{v.title} is approved.</p>
        <p className="meta">Approved by {memberName(state, outcome.memberId)} · Client · {fmtDate(outcome.at)}</p>
        {isApprovedNotCurrent(state, v.id) && <p className="meta">Approved · Not current</p>}
        <p className="meta">Earlier versions stay in the history, unchanged.</p>
      </section>
    )
  } else if (status === 'draft') {
    // Only the designer can reach a draft here; the client's list holds sent versions only.
    panel = (
      <section className="sheet">
        <p className="label">{versionLabel(v)} is a draft</p>
        <p style={{ margin: '10px 0 16px' }}>When it's ready, send it to {firstName(clientName)}. After that, the version is fixed and feedback attaches to it.</p>
        <button type="button" className="btn btn--primary" onClick={sendForReview}>Send {versionLabel(v)} for review</button>
      </section>
    )
  } else if (status === 'in_review') {
    panel = state.viewAs === 'client' ? (
      <section className="sheet" aria-labelledby={`rv-title-${d.id}`}>
        <h2 id={`rv-title-${d.id}`} className="sheet__title">Your review of {versionLabel(v)}</h2>
        <div className="actions" style={{ margin: '16px 0 24px' }}>
          <button type="button" className="btn btn--primary" onClick={approve}>Approve {versionLabel(v)}</button>
        </div>
        <form className="form" onSubmit={requestChanges} noValidate>
          <div className="field">
            <label htmlFor={`rc-text-${d.id}`}>Something still needs changing</label>
            <textarea id={`rc-text-${d.id}`} name="text" rows={3} maxLength={400} required placeholder="What still feels off?"></textarea>
            <p className="field__hint">Your note attaches to {versionLabel(v)}. The version itself is kept as it is.</p>
          </div>
          {err.box}
          <div className="actions"><button type="submit" className="btn btn--secondary">Request changes</button></div>
        </form>
      </section>
    ) : (
      <section className="sheet">
        <p className="label">{versionLabel(v)} · In review</p>
        <p style={{ marginTop: 10 }}>It's with {firstName(clientName)}. Switch the prototype view to Client to review it.</p>
      </section>
    )
  } else {
    panel = (
      <section className="sheet">
        <p className="label">{versionLabel(v)} · Changes requested</p>
        <p style={{ marginTop: 10 }}>{firstName(clientName)} asked for changes. The next step is a decision on what to change: the note is in the feedback below.</p>
      </section>
    )
  }

  return panel
}

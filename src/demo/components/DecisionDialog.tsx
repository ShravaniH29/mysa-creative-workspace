import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import DialogFrame from './DialogFrame'
import { useFormError } from './useFormError'
import { useDemo } from '../store'
import {
  deliverableOfFeedback, deliverablesOf, demoPath, feedbackStage, getDeliverable, getFeedback, getProject, memberByRole,
  lines, nextDecisionNum, nowISO, pad, uid, versionById, versionLabel,
} from '../lib'
import type { Deliverable, DemoState, Feedback, ProjectId } from '../types'

/**
 * "Record what you're deciding": proposes a decision (Stage E4b, 14 Dec 2026).
 *
 * - Either person proposes (Q11). Proposing records no agreement: both people
 *   agree afterwards on the Decisions page.
 * - Ordinary decisions only: at least one deliverable, no direction change, no
 *   concept. Direction-only and mixed decisions wait for Task 6.
 * - One save creates the decision, revision 1, its source and deliverable links,
 *   agreement round 1 and one History event. Feedback is never edited: its
 *   stage is worked out from these records.
 *
 * Stage E4c (14 Dec 2026):
 * - Each open is a new session (see `sessionKey`): nothing typed or ticked
 *   carries over from an earlier opening.
 * - Opened from a feedback item in Work, that item and its deliverable start
 *   ticked. A deliverable stays ticked while ticked feedback needs it, and
 *   nothing is ever ticked or unticked for the person.
 */
export default function DecisionDialog({ projectId, feedbackId }: { projectId: string; feedbackId: string | null }) {
  const { dialog } = useDemo()
  // A new key for every open, so React mounts a fresh dialog body each time.
  // Closing normally unmounts the dialog, but opening again without a close
  // (or a close and an open in the same instant) would otherwise keep the old body.
  return <DecisionDialogSession key={dialog ? sessionKey(dialog) : 0} projectId={projectId} feedbackId={feedbackId} />
}

/*
 * One number per dialog object. `openDecisionDialog` in the store creates a new
 * object on every call, so every open gets a new number, while re-renders of the
 * same open keep the same object and the same number. A WeakMap lets an old
 * object be forgotten once nothing refers to it.
 */
const sessions = new WeakMap<object, number>()
let lastSession = 0
function sessionKey(dialog: object): number {
  let n = sessions.get(dialog)
  if (n === undefined) {
    n = ++lastSession
    sessions.set(dialog, n)
  }
  return n
}

function DecisionDialogSession({ projectId, feedbackId }: { projectId: string; feedbackId: string | null }) {
  const { state, update, toast, closeDialog } = useDemo()
  const navigate = useNavigate()
  const err = useFormError()
  const titleRef = useRef<HTMLInputElement>(null)
  // Synchronous submit lock. `update` copies the state of the current render,
  // so two submits before the next render would each create a decision.
  const submitting = useRef(false)
  const p = getProject(state, projectId)
  // The choices as shown when the dialog opened. They stay on screen even if the
  // data changes, so a ticked item can't silently drop out of the submission:
  // the checks below refuse it instead. They are refreshed after a refusal.
  // Worked out once, when this session starts.
  const [start] = useState(() => startingChoices(state, projectId, feedbackId))
  const [candidates, setCandidates] = useState<Feedback[]>(start.candidates)
  const [deliverables, setDeliverables] = useState<Deliverable[]>(start.deliverables)
  // What is ticked. Only the person changes these, apart from removing ticks on
  // items that disappear after a refusal (the refusal message explains it).
  const [selectedSources, setSelectedSources] = useState<string[]>(start.sources)
  const [selectedAffects, setSelectedAffects] = useState<string[]>(start.affects)

  useEffect(() => { titleRef.current?.focus() }, [])
  if (!p) return null

  const several = deliverables.length > 1
  const num = nextDecisionNum(state, p.id)
  /** The deliverable a listed feedback item belongs to, through its version. */
  const ownerOf = (f: Feedback) => versionById(state, f.versionId)?.deliverableId ?? null
  // Deliverables that ticked feedback needs. A ticked one of these is held.
  const needed = new Set(candidates.filter((f) => selectedSources.includes(f.id)).map(ownerOf).filter((id) => id !== null))

  function toggleSource(id: string) {
    setSelectedSources((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }
  function toggleAffect(id: string) {
    const ticked = selectedAffects.includes(id)
    // Held: it can't be unticked while ticked feedback needs it.
    if (ticked && needed.has(id)) return
    setSelectedAffects((prev) => ticked ? prev.filter((x) => x !== id) : [...prev, id])
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!p) return
    const form = event.currentTarget
    err.clear(form)
    const empty = err.firstEmpty(form)
    if (empty) return err.fail(form, 'Fill in the title, the decision, what changes, what stays and why.', empty)

    const data = new FormData(form)
    const sources = selectedSources
    // With one deliverable, it is named automatically and the checklist is hidden.
    const affects = several ? selectedAffects : deliverables.map((x) => x.id)
    if (!affects.length) {
      return err.fail(form, 'Choose what this decision affects.', form.querySelector<HTMLElement>('input[name="affects"]'))
    }
    // Feedback that no longer exists is caught by the refusal check below.
    const outside = sources.find((id) => {
      const owner = deliverableOfFeedback(state, id)
      return owner !== null && !affects.includes(owner)
    })
    if (outside) {
      return err.fail(form, 'Each piece of feedback must belong to a deliverable this decision affects.',
        form.querySelector<HTMLElement>(`input[name="sources"][value="${outside}"]`))
    }

    const member = memberByRole(state, p.id, state.viewAs)
    if (!member) return
    if (submitting.current) return
    // The same checks run here and again inside the save (see `canPropose`).
    const refused = 'The feedback or deliverables changed since you opened this, so the decision wasn\'t saved. Check your choices and try again.'
    // Shows the refusal and refreshes the choices, so the person can correct them.
    const refuse = () => {
      err.fail(form, refused)
      const nextCandidates = eligibleSources(state, projectId)
      const nextDeliverables = deliverablesOf(state, projectId)
      setCandidates(nextCandidates)
      setDeliverables(nextDeliverables)
      // A tick can't stay on an item that is no longer shown.
      setSelectedSources((prev) => prev.filter((id) => nextCandidates.some((f) => f.id === id)))
      setSelectedAffects((prev) => prev.filter((id) => nextDeliverables.some((x) => x.id === id)))
    }
    if (!canPropose(state, projectId, member.id, sources, affects)) return refuse()
    submitting.current = true

    const title = String(data.get('title')).trim()
    const statement = String(data.get('statement')).trim()
    const changes = lines(String(data.get('changes')))
    const stays = lines(String(data.get('stays')))
    const why = String(data.get('why')).trim()

    // Set inside the save only when every record was created.
    let createdNum: number | null = null
    const ok = update((s) => {
      // Checked again on the copy being saved. Nothing is written unless all pass.
      if (!canPropose(s, projectId, member.id, sources, affects)) return

      const at = nowISO()
      const n = nextDecisionNum(s, projectId)
      const decisionId = uid('d')
      const revisionId = uid('drev')
      s.decisions.push({ id: decisionId, projectId, num: n, title, proposedBy: member.id, fromCallNoteId: null, createdAt: at })
      s.decisionRevisions.push({
        id: revisionId, decisionId, num: 1, statement, changes, stays, why,
        conceptId: null, changesDirection: false, authorId: member.id, createdAt: at,
      })
      sources.forEach((feedbackId) => s.revisionSources.push({ decisionRevisionId: revisionId, feedbackId }))
      affects.forEach((deliverableId) => s.revisionDeliverables.push({ decisionRevisionId: revisionId, deliverableId }))
      // Round 1 opens with no agreements: proposing is not agreeing.
      s.agreementRounds.push({
        id: uid('round'), num: 1, createdAt: at,
        directionId: null, directionRevisionId: null, decisionId, decisionRevisionId: revisionId,
        voidedAt: null, voidedReason: null, voidedBy: null,
      })
      s.events.push({
        id: uid('ev'), projectId, actorId: member.id, kind: 'decision.proposed', subjectType: 'decision',
        subjectId: decisionId, summary: `Proposed: ${title}.`, createdAt: at,
      })
      createdNum = n
    })

    if (ok && createdNum !== null) {
      // Kept locked: the dialog closes and unmounts.
      toast(`Decision ${pad(createdNum)} proposed. Both of you need to agree to it.`)
      closeDialog()
      navigate(demoPath.section(projectId, 'decisions'))
      return
    }
    submitting.current = false
    // A failed save already shows the store's error message. A refusal is explained here.
    if (ok) refuse()
  }

  return (
    <DialogFrame labelledBy="dlg-decision-title" onClose={closeDialog}>
      <form className="dialog__form" onSubmit={submit} noValidate>
        <header className="dialog__head">
          <p className="eyebrow">Decision {pad(num)}</p>
          <h2 id="dlg-decision-title" className="dialog__title">Record what you're deciding</h2>
        </header>
        <div className="field">
          <label htmlFor="d-title">Short title</label>
          <input ref={titleRef} id="d-title" name="title" type="text" required maxLength={60} autoComplete="off" />
        </div>
        <div className="field">
          <label htmlFor="d-statement">The decision</label>
          <textarea id="d-statement" name="statement" rows={2} required maxLength={240}></textarea>
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="d-changes">What changes</label>
            <textarea id="d-changes" name="changes" rows={3} required maxLength={400}></textarea>
            <p className="field__hint">One item per line.</p>
          </div>
          <div className="field">
            <label htmlFor="d-stays">What stays</label>
            <textarea id="d-stays" name="stays" rows={3} required maxLength={400}></textarea>
            <p className="field__hint">One item per line.</p>
          </div>
        </div>
        <div className="field">
          <label htmlFor="d-why">Why</label>
          <textarea id="d-why" name="why" rows={2} required maxLength={300}></textarea>
        </div>
        {several && (
          <fieldset className="field sources">
            <legend>Affects</legend>
            <div className="sources__list">
              {deliverables.map((x) => {
                const ticked = selectedAffects.includes(x.id)
                const held = ticked && needed.has(x.id)
                return (
                  <label key={x.id} className="check">
                    <input
                      type="checkbox" name="affects" value={x.id} checked={ticked} onChange={() => toggleAffect(x.id)}
                      aria-disabled={held ? 'true' : undefined} aria-describedby={held ? `held-${x.id}` : undefined}
                    />
                    <span>{x.name}{held && <> <span id={`held-${x.id}`} className="meta">Needed by the feedback you've ticked.</span></>}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>
        )}
        <fieldset className="field sources">
          <legend>Based on this feedback</legend>
          <div className="sources__list">
            {candidates.length ? candidates.map((f) => {
              const v = versionById(state, f.versionId)
              const deliverable = getDeliverable(state, v?.deliverableId)
              const ticked = selectedSources.includes(f.id)
              // Shown straight away, so a mismatch never looks valid. Nothing is ticked for the person.
              const missing = several && ticked && deliverable !== null && !selectedAffects.includes(deliverable.id)
              return (
                <label key={f.id} className="check">
                  <input
                    type="checkbox" name="sources" value={f.id} checked={ticked} onChange={() => toggleSource(f.id)}
                    aria-describedby={missing ? `missing-${f.id}` : undefined}
                  />
                  <span>
                    “{f.text}” <span className="meta">{f.area} · {several && deliverable ? `${deliverable.name} ` : ''}{v ? versionLabel(v) : ''}</span>
                    {missing && <> <span id={`missing-${f.id}`} className="meta">Also tick {deliverable.name} under Affects.</span></>}
                  </span>
                </label>
              )
            }) : <p className="muted">No feedback is waiting on a decision. You can still record a decision on its own.</p>}
          </div>
        </fieldset>
        {err.box}
        <footer className="dialog__foot">
          <button type="button" className="btn btn--secondary" onClick={closeDialog}>Cancel</button>
          <button type="submit" className="btn btn--primary">Propose decision</button>
        </footer>
      </form>
    </DialogFrame>
  )
}

/**
 * Whether this proposal can be saved against a given state: the project and
 * member exist, every named deliverable belongs to the project, and every
 * source is still eligible and belongs to a named deliverable.
 */
function canPropose(s: DemoState, projectId: ProjectId, memberId: string, sources: string[], affects: string[]): boolean {
  if (!getProject(s, projectId)) return false
  if (!s.members.some((m) => m.id === memberId && m.projectId === projectId)) return false
  if (!affects.length || !affects.every((id) => getDeliverable(s, id)?.projectId === projectId)) return false
  return sources.every((id) => isEligible(s, projectId, id) && affects.includes(deliverableOfFeedback(s, id) ?? ''))
}

/** Whether a feedback item can be a source now: it belongs to this project and is Received or Responded (Q1). */
function isEligible(s: DemoState, projectId: ProjectId, feedbackId: string): boolean {
  if (!getFeedback(s, feedbackId)) return false
  if (getDeliverable(s, deliverableOfFeedback(s, feedbackId))?.projectId !== projectId) return false
  const stage = feedbackStage(s, feedbackId)
  return stage === 'received' || stage === 'responded'
}

/**
 * What a new session starts with: the lists as they are now, and the ticks.
 * Opened from an eligible feedback item, that item is ticked, and with several
 * deliverables its deliverable too. Otherwise nothing is ticked.
 */
function startingChoices(s: DemoState, projectId: ProjectId, feedbackId: string | null) {
  const candidates = eligibleSources(s, projectId)
  const deliverables = deliverablesOf(s, projectId)
  const pre = feedbackId !== null && candidates.some((f) => f.id === feedbackId) ? feedbackId : null
  const owner = pre !== null ? deliverableOfFeedback(s, pre) : null
  return {
    candidates,
    deliverables,
    sources: pre !== null ? [pre] : [],
    affects: deliverables.length > 1 && owner !== null ? [owner] : [],
  }
}

/** The project's feedback that can be a source, in the order it was left. */
function eligibleSources(s: DemoState, projectId: ProjectId): Feedback[] {
  return s.feedback.filter((f) => isEligible(s, projectId, f.id))
}

import { useEffect, useRef, type FormEvent } from 'react'
import DialogFrame from './DialogFrame'
import { useFormError } from './useFormError'
import { sessionKey } from './sessionKey'
import { useDemo } from '../store'
import { deliverablesOf, getDeliverable, getProject, memberByRole, nowISO, uid } from '../lib'
import type { DemoState } from '../types'

/**
 * Add a deliverable, or rename one (Batch 1, 14 Dec 2026).
 *
 * Only the designer creates and renames deliverables (data model, section 10).
 * A deliverable starts with no versions and no current version (3.6). Names are
 * unique within a project, so History and the version labels stay unambiguous.
 * History: `deliverable.added` ("Added Signage.") or `deliverable.edited`
 * ("Renamed Signs to Signage."). Reordering is presentational and isn't here.
 */
export default function DeliverableDialog({ projectId, deliverableId }: { projectId: string; deliverableId: string | null }) {
  const { dialog } = useDemo()
  return <DeliverableDialogSession key={sessionKey(dialog)} projectId={projectId} deliverableId={deliverableId} />
}

function DeliverableDialogSession({ projectId, deliverableId }: { projectId: string; deliverableId: string | null }) {
  const { state, update, toast, closeDialog } = useDemo()
  const err = useFormError()
  const nameRef = useRef<HTMLInputElement>(null)
  const submitting = useRef(false)
  const p = getProject(state, projectId)
  const existing = deliverableId ? getDeliverable(state, deliverableId) : null

  useEffect(() => { nameRef.current?.focus() }, [])
  if (!p || (deliverableId && !existing)) return null

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    err.clear(form)
    const nameEl = form.elements.namedItem('name') as HTMLInputElement
    const name = nameEl.value.trim()
    const description = String((form.elements.namedItem('description') as HTMLTextAreaElement | null)?.value ?? '').trim()
    if (state.viewAs !== 'designer') return err.fail(form, 'The designer adds and renames deliverables.')
    if (!name) return err.fail(form, 'Give the deliverable a name.', nameEl)
    if (existing && name === existing.name) { closeDialog(); return }
    if (nameTaken(state, projectId, name, deliverableId)) return err.fail(form, 'This project already has a deliverable with that name.', nameEl)
    const refused = "Something changed, so nothing was saved. Try again."
    if (submitting.current) return
    submitting.current = true

    let done = false
    const ok = update((s) => {
      // Checked again on the copy being saved.
      const designer = memberByRole(s, projectId, 'designer')
      if (s.viewAs !== 'designer' || !designer || !getProject(s, projectId) || nameTaken(s, projectId, name, deliverableId)) return
      const at = nowISO()
      if (deliverableId) {
        const d = s.deliverables.find((x) => x.id === deliverableId && x.projectId === projectId)
        if (!d) return
        const old = d.name
        d.name = name
        s.events.push({
          id: uid('ev'), projectId, actorId: designer.id, kind: 'deliverable.edited', subjectType: 'deliverable', subjectId: d.id,
          summary: `Renamed ${old} to ${name}.`, createdAt: at,
        })
      } else {
        const id = uid('dl')
        const position = Math.max(0, ...deliverablesOf(s, projectId).map((x) => x.position)) + 1
        s.deliverables.push({ id, projectId, name, description, position, currentVersionId: null, createdAt: at })
        s.events.push({
          id: uid('ev'), projectId, actorId: designer.id, kind: 'deliverable.added', subjectType: 'deliverable', subjectId: id,
          summary: `Added ${name}.`, createdAt: at,
        })
      }
      done = true
    })
    if (ok && done) {
      toast(deliverableId ? `Renamed to ${name}.` : `${name} added.`)
      closeDialog()
      return
    }
    submitting.current = false
    if (ok) err.fail(form, refused)
  }

  return (
    <DialogFrame labelledBy="dlg-deliverable-title" onClose={closeDialog}>
      <form className="dialog__form" onSubmit={submit} noValidate>
        <header className="dialog__head">
          <p className="eyebrow">{p.name}</p>
          <h2 id="dlg-deliverable-title" className="dialog__title">{existing ? `Rename ${existing.name}` : 'Add a deliverable'}</h2>
        </header>
        <div className="field">
          <label htmlFor="dl-name">Name</label>
          <input ref={nameRef} id="dl-name" name="name" type="text" required maxLength={40} autoComplete="off" defaultValue={existing?.name ?? ''} placeholder="For example, Signage" />
        </div>
        {!existing && (
          <div className="field">
            <label htmlFor="dl-description">What it is (optional)</label>
            <textarea id="dl-description" name="description" rows={2} maxLength={120}></textarea>
          </div>
        )}
        {err.box}
        <footer className="dialog__foot">
          <button type="button" className="btn btn--secondary" onClick={closeDialog}>Cancel</button>
          <button type="submit" className="btn btn--primary">{existing ? 'Rename' : 'Add deliverable'}</button>
        </footer>
      </form>
    </DialogFrame>
  )
}

/** Whether another deliverable in the project already has this name (ignoring case). */
function nameTaken(s: DemoState, projectId: string, name: string, exceptId: string | null): boolean {
  return deliverablesOf(s, projectId).some((x) => x.id !== exceptId && x.name.toLowerCase() === name.toLowerCase())
}

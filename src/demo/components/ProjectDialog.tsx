import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import DialogFrame from './DialogFrame'
import { useFormError } from './useFormError'
import { sessionKey } from './sessionKey'
import { useDemo } from '../store'
import { briefWords, demoPath, isWordInBrief, nowISO, uid } from '../lib'
import type { DemoState } from '../types'

const TYPES = ['Brand identity', 'Packaging', 'Editorial', 'Website', 'Other']
const MAX_WORDS = 5

/**
 * "Start with the brief": creates a project (Batch 1, 14 Dec 2026).
 *
 * The designer creates it (data model, section 10). One save writes, together:
 * - the project and its two members, chosen from the demo's three fixed people
 *   (3.1); the designer and the client are different people (3.2)
 * - brief revision 1, the client's words, authored by the client member (3.3)
 * - the direction, direction revision 1 holding one to five words picked from
 *   the brief (`source: 'brief'`), and agreement round 1 on it (3.4, 3.12, 5.4)
 * - optionally a first deliverable (3.6)
 * - History: `project.created`, plus `deliverable.added` for a first deliverable
 * Every rule is checked before saving and again inside the save, so a refusal
 * or a failed save leaves nothing behind.
 */
export default function ProjectDialog() {
  const { dialog } = useDemo()
  return <ProjectDialogSession key={sessionKey(dialog)} />
}

function ProjectDialogSession() {
  const { state, update, toast, closeDialog } = useDemo()
  const navigate = useNavigate()
  const err = useFormError()
  const nameRef = useRef<HTMLInputElement>(null)
  const submitting = useRef(false)
  const people = state.people
  const [designerId, setDesignerId] = useState(() => people.find((x) => x.id === 'ravi')?.id ?? people[0]?.id ?? '')
  const [clientId, setClientId] = useState(() => people.find((x) => x.id !== designerId)?.id ?? '')
  const [brief, setBrief] = useState('')
  const [picked, setPicked] = useState<string[]>([])

  useEffect(() => { nameRef.current?.focus() }, [])

  // Words offered are the brief's own words. A picked word drops out of view if
  // the brief no longer contains it, and only words still in the brief are saved.
  const offered = briefWords(brief)
  const chosen = offered.filter((w) => picked.includes(w.toLowerCase()))

  function togglePick(word: string) {
    const key = word.toLowerCase()
    setPicked((prev) => prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key])
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    err.clear(form)
    if (state.viewAs !== 'designer') return err.fail(form, 'The designer creates the project.')
    const empty = err.firstEmpty(form)
    if (empty) return err.fail(form, "Fill in the project name and the client's brief.", empty)
    if (designerId === clientId) {
      return err.fail(form, 'The designer and the client must be different people.', form.querySelector<HTMLElement>('#p-client'))
    }
    if (!chosen.length) return err.fail(form, 'Pick at least one word from the brief.', form.querySelector<HTMLElement>('input[name="word"]'))
    if (chosen.length > MAX_WORDS) return err.fail(form, `Pick up to ${MAX_WORDS} words.`, form.querySelector<HTMLElement>('input[name="word"]:checked'))

    const data = new FormData(form)
    const input: ProjectInput = {
      name: String(data.get('name')).trim(),
      type: String(data.get('type')),
      designerId, clientId,
      brief: brief.trim(),
      words: chosen,
      deliverable: String(data.get('deliverable') ?? '').trim(),
    }
    const refused = "Something changed, so the project wasn't created. Check the form and try again."
    if (!canCreate(state, input)) return err.fail(form, refused)
    if (submitting.current) return
    submitting.current = true

    let createdId: string | null = null
    const ok = update((s) => {
      // Checked again on the copy being saved. Nothing is written unless all pass.
      if (!canCreate(s, input)) return
      createdId = createProject(s, input)
    })
    if (ok && createdId !== null) {
      toast(`${input.name} created. Agree the creative direction together to start the work.`)
      closeDialog()
      navigate(demoPath.section(createdId, 'direction'))
      return
    }
    submitting.current = false
    if (ok) err.fail(form, refused)
  }

  return (
    <DialogFrame labelledBy="dlg-project-title" onClose={closeDialog}>
      <form className="dialog__form" onSubmit={submit} noValidate>
        <header className="dialog__head">
          <p className="eyebrow">New project</p>
          <h2 id="dlg-project-title" className="dialog__title">Start with the brief</h2>
        </header>
        <div className="field-row">
          <div className="field">
            <label htmlFor="p-name">Project name</label>
            <input ref={nameRef} id="p-name" name="name" type="text" required maxLength={60} autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="p-type">Type of work</label>
            <select id="p-type" name="type">{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="p-designer">Designer</label>
            <select id="p-designer" value={designerId} onChange={(e) => setDesignerId(e.target.value)}>
              {people.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="p-client">Client</label>
            <select id="p-client" value={clientId} onChange={(e) => setClientId(e.target.value)}>
              {people.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="p-intent">The brief, in the client's words</label>
          <textarea id="p-intent" name="intent" rows={3} required maxLength={600} value={brief} onChange={(e) => setBrief(e.target.value)}></textarea>
          <p className="field__hint">Quote them. This stays as the original brief.</p>
        </div>
        <fieldset className="field sources">
          <legend>Words from the brief</legend>
          {offered.length ? (
            <div className="word-picks">
              {offered.map((w) => (
                <label key={w} className="check">
                  <input type="checkbox" name="word" value={w} checked={picked.includes(w.toLowerCase())} onChange={() => togglePick(w)} />
                  <span>{w}</span>
                </label>
              ))}
            </div>
          ) : <p className="muted">The brief's words appear here as you write it.</p>}
          <p className="field__hint">Pick one to five words the client used. They start the creative direction. {chosen.length} picked.</p>
        </fieldset>
        <div className="field">
          <label htmlFor="p-deliverable">First deliverable (optional)</label>
          <input id="p-deliverable" name="deliverable" type="text" maxLength={40} autoComplete="off" placeholder="For example, Wordmark" />
        </div>
        {err.box}
        <footer className="dialog__foot">
          <button type="button" className="btn btn--secondary" onClick={closeDialog}>Cancel</button>
          <button type="submit" className="btn btn--primary">Create project</button>
        </footer>
      </form>
    </DialogFrame>
  )
}

interface ProjectInput {
  name: string
  type: string
  designerId: string
  clientId: string
  brief: string
  words: string[]
  deliverable: string
}

/** Every rule a new project must meet, checked against a given state. */
function canCreate(s: DemoState, x: ProjectInput): boolean {
  if (s.viewAs !== 'designer' || !x.name || !x.brief || !TYPES.includes(x.type)) return false
  if (x.designerId === x.clientId) return false
  if (!s.people.some((p) => p.id === x.designerId) || !s.people.some((p) => p.id === x.clientId)) return false
  const keys = x.words.map((w) => w.toLowerCase())
  if (!keys.length || keys.length > MAX_WORDS || new Set(keys).size !== keys.length) return false
  return x.words.every((w) => isWordInBrief(w, x.brief)) && x.deliverable.length <= 40
}

/** Lowercase letters and digits joined by hyphens, for readable ids. */
const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'project'

/** Writes every record of a new project into `s` and returns the project id. */
function createProject(s: DemoState, x: ProjectInput): string {
  const at = nowISO()
  let id = slug(x.name)
  for (let n = 2; s.projects.some((p) => p.id === id); n++) id = `${slug(x.name)}-${n}`
  const designer = `${id}-${x.designerId}`
  const client = `${id}-${x.clientId}`
  const revision = `${id}-direction-r1`
  const clientName = s.people.find((p) => p.id === x.clientId)?.name ?? ''

  s.projects.push({ id, name: x.name, type: x.type, meetLink: null, archivedAt: null, createdAt: at })
  s.members.push(
    { id: designer, projectId: id, personId: x.designerId, role: 'designer', createdAt: at },
    { id: client, projectId: id, personId: x.clientId, role: 'client', createdAt: at },
  )
  s.briefRevisions.push({ id: `${id}-brief-1`, projectId: id, num: 1, text: x.brief, authorId: client, createdAt: at })
  s.directions.push({ id: `${id}-direction`, projectId: id, createdAt: at })
  s.directionRevisions.push({
    id: revision, directionId: `${id}-direction`, num: 1, briefRevisionId: `${id}-brief-1`, authorId: designer,
    summary: 'Started the direction from the brief.', fromDecisionRevisionId: null, createdAt: at,
  })
  x.words.forEach((word) => s.directionWords.push({
    id: `${id}-word-${slug(word)}`, directionId: `${id}-direction`, addedInRevision: revision, removedInRevision: null,
    word, source: 'brief', addedBy: designer, createdAt: at,
  }))
  s.agreementRounds.push({
    id: `${id}-direction-round-1`, num: 1, createdAt: at,
    directionId: `${id}-direction`, directionRevisionId: revision, decisionId: null, decisionRevisionId: null,
    voidedAt: null, voidedReason: null, voidedBy: null,
  })
  s.events.push({
    id: uid('ev'), projectId: id, actorId: designer, kind: 'project.created', subjectType: 'project', subjectId: id,
    summary: `${x.name} created, with ${clientName}'s brief.`, createdAt: at,
  })
  if (x.deliverable) {
    const deliverableId = uid('dl')
    s.deliverables.push({ id: deliverableId, projectId: id, name: x.deliverable, description: '', position: 1, currentVersionId: null, createdAt: at })
    s.events.push({
      id: uid('ev'), projectId: id, actorId: designer, kind: 'deliverable.added', subjectType: 'deliverable', subjectId: deliverableId,
      summary: `Added ${x.deliverable}.`, createdAt: at,
    })
  }
  return id
}

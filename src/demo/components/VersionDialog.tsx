import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import ArtFigure from './ArtFigure'
import DialogFrame from './DialogFrame'
import { useFormError } from './useFormError'
import { sessionKey } from './sessionKey'
import { useDemo } from '../store'
import { demoPath, directionOf, directionStatus, getDeliverable, getProject, memberByRole, nowISO, uid, versionById, versionsOf } from '../lib'
import type { Artwork, DemoState, Version } from '../types'

/** The settings a first version starts with: ArtFigure's own defaults. */
const START: Required<Artwork> = { bg: '#E9E5DC', fg: '#1D1A2B', accent: '#4434C8', track: 0, italic: false, rope: false, sub: '' }

/**
 * Create a deliverable's first version, or edit a draft (Batch 1, 14 Dec 2026).
 *
 * Only the designer creates and edits versions, and only a draft can be edited
 * (data model, section 10; a sent version is fixed). The artwork is the demo's
 * parametric wordmark: colours, letter spacing, italic, rope and subline
 * (owner decision 3: no image uploads in Phase 1).
 * - V01 needs an agreed creative direction (owner decision 7) and a deliverable
 *   with no versions. It isn't made from a decision (`madeFromDecisionRevisionId`
 *   null); every later version comes from an agreed decision (E4a).
 *   History: `version.created`, "Signage V01: Room signs."
 * - Editing a draft adds no History line: the model has no event for it, and the
 *   draft isn't shared yet (owner decision 3). Sending it records `version.sent`.
 */
export default function VersionDialog(props: { projectId: string; deliverableId: string; versionId: string | null }) {
  const { dialog } = useDemo()
  return <VersionDialogSession key={sessionKey(dialog)} {...props} />
}

function VersionDialogSession({ projectId, deliverableId, versionId }: { projectId: string; deliverableId: string; versionId: string | null }) {
  const { state, update, toast, closeDialog } = useDemo()
  const navigate = useNavigate()
  const err = useFormError()
  const titleRef = useRef<HTMLInputElement>(null)
  const submitting = useRef(false)
  const p = getProject(state, projectId)
  const d = getDeliverable(state, deliverableId)
  const draft = versionId ? versionById(state, versionId) : null
  const [title, setTitle] = useState(draft?.title ?? '')
  const [art, setArt] = useState<Required<Artwork>>(() => ({ ...START, ...(draft?.artwork ?? {}) }))

  useEffect(() => { titleRef.current?.focus() }, [])
  if (!p || !d || d.projectId !== projectId || (versionId && !draft)) return null

  const set = <K extends keyof Artwork>(key: K, value: Required<Artwork>[K]) => setArt((a) => ({ ...a, [key]: value }))
  const num = draft ? draft.num : 1
  const preview: Version = {
    id: 'preview', deliverableId, num, title, summary: '', artwork: art, madeFromDecisionRevisionId: null, sentAt: null, createdAt: '',
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    err.clear(form)
    if (state.viewAs !== 'designer') return err.fail(form, 'The designer creates and edits versions.')
    const empty = err.firstEmpty(form)
    if (empty) return err.fail(form, 'Give the version a title and a short summary.', empty)
    const summary = String((form.elements.namedItem('summary') as HTMLTextAreaElement).value).trim()
    const input = { title: title.trim(), summary, artwork: { ...art, sub: art.sub.trim() } }
    const refused = versionId
      ? "This version can't be edited any more: only a draft can change. Nothing was saved."
      : "The first version can't be created now. Check that the direction is agreed and the deliverable has no versions."
    const allowed = (s: DemoState) => versionId ? canEditDraft(s, projectId, deliverableId, versionId) : canCreateFirst(s, projectId, deliverableId)
    if (!allowed(state)) return err.fail(form, refused)
    if (submitting.current) return
    submitting.current = true

    let savedId: string | null = null
    const ok = update((s) => {
      // Checked again on the copy being saved.
      if (!allowed(s)) return
      if (versionId) {
        const v = s.versions.find((x) => x.id === versionId)
        if (!v) return
        v.title = input.title
        v.summary = input.summary
        v.artwork = input.artwork
        savedId = v.id
        return
      }
      const designer = memberByRole(s, projectId, 'designer')
      const deliverable = getDeliverable(s, deliverableId)
      if (!designer || !deliverable) return
      const at = nowISO()
      const id = uid('v')
      s.versions.push({
        id, deliverableId, num: 1, title: input.title, summary: input.summary, artwork: input.artwork,
        madeFromDecisionRevisionId: null, sentAt: null, createdAt: at,
      })
      s.events.push({
        id: uid('ev'), projectId, actorId: designer.id, kind: 'version.created', subjectType: 'version', subjectId: id,
        summary: `${deliverable.name} V01: ${input.title}.`, createdAt: at,
      })
      savedId = id
    })
    if (ok && savedId !== null) {
      toast(versionId ? 'Draft saved.' : `${d!.name} V01 created as a draft.`)
      closeDialog()
      navigate(demoPath.section(projectId, 'work', savedId))
      return
    }
    submitting.current = false
    if (ok) err.fail(form, refused)
  }

  return (
    <DialogFrame labelledBy="dlg-version-title" onClose={closeDialog}>
      <form className="dialog__form" onSubmit={submit} noValidate>
        <header className="dialog__head">
          <p className="eyebrow">{d.name} V{String(num).padStart(2, '0')}</p>
          <h2 id="dlg-version-title" className="dialog__title">{draft ? 'Edit the draft' : 'Create the first version'}</h2>
        </header>
        <div className="version-form">
          <div className="version-form__preview" aria-hidden="true"><ArtFigure project={p} version={preview} /></div>
          <div className="version-form__fields">
            <div className="field">
              <label htmlFor="vf-title">Title</label>
              <input ref={titleRef} id="vf-title" name="title" type="text" required maxLength={60} autoComplete="off" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="vf-summary">What this version is</label>
              <textarea id="vf-summary" name="summary" rows={2} required maxLength={240} defaultValue={draft?.summary ?? ''}></textarea>
            </div>
            <div className="field-row field-row--three">
              <div className="field"><label htmlFor="vf-bg">Background</label><input id="vf-bg" type="color" value={art.bg} onChange={(e) => set('bg', e.target.value)} /></div>
              <div className="field"><label htmlFor="vf-fg">Ink</label><input id="vf-fg" type="color" value={art.fg} onChange={(e) => set('fg', e.target.value)} /></div>
              <div className="field"><label htmlFor="vf-accent">Accent</label><input id="vf-accent" type="color" value={art.accent} onChange={(e) => set('accent', e.target.value)} /></div>
            </div>
            <div className="field">
              <label htmlFor="vf-track">Letter spacing <span className="meta">{art.track.toFixed(2)} em</span></label>
              <input id="vf-track" type="range" min={-0.02} max={0.2} step={0.01} value={art.track} onChange={(e) => set('track', Number(e.target.value))} />
            </div>
            <div className="field-row">
              <label className="check"><input type="checkbox" checked={art.italic} onChange={(e) => set('italic', e.target.checked)} /><span>Italic</span></label>
              <label className="check"><input type="checkbox" checked={art.rope} onChange={(e) => set('rope', e.target.checked)} /><span>Rope line</span></label>
            </div>
            <div className="field">
              <label htmlFor="vf-sub">Subline (optional)</label>
              <input id="vf-sub" type="text" maxLength={40} autoComplete="off" value={art.sub} placeholder={p.type} onChange={(e) => set('sub', e.target.value)} />
            </div>
          </div>
        </div>
        {err.box}
        <footer className="dialog__foot">
          <button type="button" className="btn btn--secondary" onClick={closeDialog}>Cancel</button>
          <button type="submit" className="btn btn--primary">{draft ? 'Save draft' : 'Create V01'}</button>
        </footer>
      </form>
    </DialogFrame>
  )
}

/** V01: the designer, an agreed direction, and a deliverable of this project with no versions. */
function canCreateFirst(s: DemoState, projectId: string, deliverableId: string): boolean {
  const d = getDeliverable(s, deliverableId)
  const direction = directionOf(s, projectId)
  return s.viewAs === 'designer' && !!memberByRole(s, projectId, 'designer') && !!d && d.projectId === projectId &&
    !!direction && directionStatus(s, direction.id) === 'agreed' && versionsOf(s, deliverableId).length === 0
}

/** Editing: the designer, and a version of this deliverable that hasn't been sent. */
function canEditDraft(s: DemoState, projectId: string, deliverableId: string, versionId: string): boolean {
  const v = versionById(s, versionId)
  return s.viewAs === 'designer' && getDeliverable(s, deliverableId)?.projectId === projectId &&
    !!v && v.deliverableId === deliverableId && v.sentAt === null
}

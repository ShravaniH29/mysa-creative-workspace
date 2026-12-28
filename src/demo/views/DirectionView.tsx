import PageHead from '../components/PageHead'
import StatusTag from '../components/StatusTag'
import { useDemo } from '../store'
import {
  activeRound, currentRevision, directionAt, directionOf, directionStatus, firstName, fmtDate, legacyDirectionWording,
  memberByRole, nowISO, personName, roleLabel, roundCompletedAt, uid,
} from '../lib'
import type { Project, Role } from '../types'

/**
 * Creative direction: the words, readings, agreement, boundaries and references.
 * Adding a phrase is hidden until Task 9 (Stage E decision 2). Comparisons and
 * picks are not shown here until Task 9 either.
 */
export default function DirectionView({ project: p }: { project: Project }) {
  const { state, update, toast } = useDemo()
  const direction = directionOf(state, p.id)
  const revision = direction ? currentRevision(state, 'direction', direction.id) : null
  const snap = revision ? directionAt(state, revision.id) : null
  const round = direction ? activeRound(state, { kind: 'direction', id: direction.id }) : null
  const agreed = direction ? directionStatus(state, direction.id) === 'agreed' : false
  const legacy = legacyDirectionWording(p.id)
  const clientName = personName(state, p.id, 'client')
  const brief = state.briefRevisions
    .filter((b) => b.projectId === p.id)
    .reduce<{ num: number; text: string } | null>((best, b) => (!best || b.num > best.num ? b : best), null)
  const references = direction ? state.references.filter((r) => r.directionId === direction.id) : []

  const words = snap?.words ?? []
  const lines = snap?.lines ?? []
  const boundaries = snap?.boundaries ?? []

  /** A member's agreement in the active round, if any. */
  const agreementOf = (role: Role) => {
    const m = memberByRole(state, p.id, role)
    return round && m ? state.agreements.find((a) => a.roundId === round.id && a.memberId === m.id) ?? null : null
  }
  const roleAgreed = !!agreementOf(state.viewAs)

  function agree() {
    // Words alone are enough to agree (Stage E2 decision 1). The earlier guard is kept
    // only for a direction with nothing in it at all: no words, no lines, no boundaries.
    if (!words.length && !lines.length && !boundaries.length) { toast('Add at least one phrase before agreeing.', 'error'); return }
    const member = memberByRole(state, p.id, state.viewAs)
    if (!round || !member || roleAgreed) return
    const other = state.viewAs === 'client' ? 'designer' : 'client'
    const both = !!agreementOf(other)
    let done = false
    const ok = update((s) => {
      // Batch 2a (B5): checked again on the copy being saved. The round must still be
      // open and this person mustn't have agreed already, so two clicks in the same
      // instant save one agreement.
      const r = s.agreementRounds.find((x) => x.id === round.id)
      if (!r || r.voidedAt !== null || s.agreements.some((a) => a.roundId === r.id && a.memberId === member.id)) return
      const at = nowISO()
      s.agreements.push({ id: uid('agr'), roundId: r.id, memberId: member.id, agreedAt: at })
      // History records the agreement once it is complete, as in the seed (D5), and only once.
      if (roundCompletedAt(s, r) !== null && !s.events.some((e) => e.kind === 'round.agreed' && e.subjectId === r.id)) {
        s.events.push({
          id: uid('ev'), projectId: p.id, actorId: member.id, kind: 'round.agreed', subjectType: 'agreement_round',
          subjectId: r.id, summary: 'Creative direction agreed by both.', createdAt: at,
        })
      }
      done = true
    })
    if (ok && done) toast(both ? 'Direction agreed by both. It is now locked.' : `Your agreement is recorded. Waiting for the ${other}.`)
  }

  const wordsBlock = words.length > 0 && (
    <div>
      <p className="label">Words</p>
      <p>{words.map((w) => w.word).join(' · ')}</p>
    </div>
  )

  // Direction lines, with the existing markup. None exist yet. A line's second
  // (designer's) reading, when the picks differed, is presented in Task 9.
  const linesBlock = lines.length > 0 && (
    <div className="direction-lines">
      {lines.map((l) => (
        <div key={l.id} className="direction-line">
          <span className="direction-line__word">{words.find((w) => w.id === snap?.comparisons.find((c) => c.id === l.comparisonId)?.wordId)?.word ?? ''}</span>
          <p className="direction-line__phrase">{l.phrase}</p>
        </div>
      ))}
    </div>
  )

  // Kept apart from the formal revision, and never shown as direction lines.
  const legacyBlock = legacy && (
    <div style={{ marginTop: 20 }}>
      <p className="label">{legacy.label}</p>
      {legacy.entries.map((e) => (
        <p key={e.directionWordId}><span className="label">{e.word}</span><br />{e.phrase}</p>
      ))}
    </div>
  )

  const contentBlock = (wordsBlock || linesBlock || legacyBlock) ? (
    <>{wordsBlock}{linesBlock}{legacyBlock}</>
  ) : <p className="muted">No phrases yet. Take one word from the brief and say what it means for this project.</p>

  const agreementRows = (['designer', 'client'] as Role[]).map((r) => {
    const a = agreementOf(r)
    return (
      <div key={r} className="agreement__row">
        <span className="agreement__who">{personName(state, p.id, r)} · {roleLabel(r)}</span>
        <span className="meta">{a ? 'Agreed ' + fmtDate(a.agreedAt) : 'Not yet agreed'}</span>
      </div>
    )
  })

  return (
    <>
      <PageHead eyebrow="Creative direction" title="What the brief means" />
      <div className="layout">
        <div className="stack">
          {agreed ? (
            <section className="record" aria-label="Agreed direction">
              <div className="decision__head"><p className="label">Our direction</p><StatusTag status="agreed" /></div>
              {legacy?.agreementNote && <p className="meta">{legacy.agreementNote.text}</p>}
              {contentBlock}
              <div className="agreement">{agreementRows}</div>
              <p className="meta">Agreed directions are locked. A later change becomes a new decision.</p>
            </section>
          ) : (
            <section className="sheet" aria-labelledby="dir-title">
              <div className="sheet__head"><h2 id="dir-title" className="sheet__title">Our direction</h2><StatusTag status="exploring" /></div>
              {contentBlock}
              <div className="agreement" style={{ marginTop: 24 }}>{agreementRows}</div>
              {round && (
                <div className="actions" style={{ marginTop: 12 }}>
                  <button type="button" className="btn btn--primary" onClick={agree} disabled={roleAgreed}>
                    {roleAgreed ? 'You have agreed' : `Agree to this direction as ${roleLabel(state.viewAs).toLowerCase()}`}
                  </button>
                </div>
              )}
            </section>
          )}

          {boundaries.length > 0 && (
            <section className="sheet" aria-labelledby="b-title">
              <div className="sheet__head"><h2 id="b-title" className="sheet__title">Boundaries</h2></div>
              {boundaries.map((b) => (
                <div key={b.id} className="boundaries">
                  <p className="boundaries__cell"><span className="label">We want</span><br />{b.want}</p>
                  <p className="boundaries__cell"><span className="label">We don't want</span><br />{b.avoid}</p>
                </div>
              ))}
            </section>
          )}

          {references.length > 0 && (
            <section aria-labelledby="r-title" className="stack">
              <h2 id="r-title" className="label">References, and why they matter</h2>
              <div className="refs">
                {references.map((r) => (
                  <article key={r.id} className="ref">
                    <div className="ref__swatches">{(r.swatches || []).map((c) => <span key={c} style={{ background: c }}></span>)}</div>
                    <div className="ref__body"><p className="ref__title">{r.title}</p><p className="ref__note">{r.note}</p></div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
        <aside className="margin" aria-label="The brief">
          <div className="margin__block"><p className="label">The brief, in {firstName(clientName)}'s words</p><p className="quote">“{brief?.text ?? ''}”</p></div>
          <div className="margin__block"><p className="margin__text">Each phrase turns one of the client's words into something you can both check the work against. Feedback later can point back to it.</p></div>
        </aside>
      </div>
    </>
  )
}

import PageHead from '../components/PageHead'
import { useDemo } from '../store'
import { decisionById, deliverablesOf, fmtDate, getDeliverable, getFeedback, legacyDirectionWording, pad, versionById, versionLabel, visibleEvents } from '../lib'
import type { DemoState, HistoryEvent, Project } from '../types'

/**
 * The clarification shown with Fenwick's original direction agreement
 * (documented 10 Dec 2026). It appears only on the event whose subject is the
 * round that `legacyDirectionWording` names, never by matching event text.
 */
const ORIGINAL_AGREEMENT_CLARIFICATION =
  'This agreement covered three words, three phrases and two boundaries. Direction revision 1 represents only the words and boundaries. The three phrases are kept separately as original direction wording, preserved from the earlier demo.'

/**
 * The kind column, worked out from the event's subject record. Labels are the
 * ones the earlier History screen used. An unknown or missing subject gets no
 * label rather than an invented one.
 *
 * Batch 1 (14 Dec 2026): with several deliverables, a version, its feedback
 * and its approval are labelled with the deliverable ("Signage V01"), so two
 * "V01" lines can't be confused. The deliverable is looked up from the subject
 * record when shown; no stored event changes. Deliverable events are labelled
 * with the deliverable's current name.
 */
function kindOf(s: DemoState, e: HistoryEvent, several: boolean): string {
  const named = (deliverableId: string | null | undefined, label: string) => {
    const d = getDeliverable(s, deliverableId)
    return several && d ? `${d.name} ${label}` : label
  }
  switch (e.subjectType) {
    case 'deliverable':
      return getDeliverable(s, e.subjectId)?.name ?? ''
    case 'project':
      return 'Project'
    case 'agreement_round': {
      const round = s.agreementRounds.find((r) => r.id === e.subjectId)
      if (!round) return ''
      if (round.directionId !== null) return 'Direction'
      const d = decisionById(s, round.decisionId)
      return d ? `Decision ${pad(d.num)}` : ''
    }
    case 'version': {
      const v = versionById(s, e.subjectId)
      return v ? named(v.deliverableId, versionLabel(v)) : ''
    }
    case 'feedback': {
      const v = versionById(s, getFeedback(s, e.subjectId)?.versionId)
      return named(v?.deliverableId, 'Feedback')
    }
    case 'reply': {
      const r = s.replies.find((x) => x.id === e.subjectId)
      const v = versionById(s, getFeedback(s, r?.feedbackId)?.versionId)
      return named(v?.deliverableId, 'Feedback')
    }
    case 'decision': {
      const d = decisionById(s, e.subjectId)
      return d ? `Decision ${pad(d.num)}` : ''
    }
    case 'review_outcome': {
      // An approved outcome is an approval. A changes-requested outcome has its own
      // label (Batch 2a, I1, 18 Dec 2026); the client's note follows as Feedback.
      const o = s.reviewOutcomes.find((x) => x.id === e.subjectId)
      if (!o) return ''
      return named(versionById(s, o.versionId)?.deliverableId, o.outcome === 'approved' ? 'Approval' : 'Changes requested')
    }
    default:
      return ''
  }
}

/**
 * The calendar day an event falls on, as a sortable number. It uses the same
 * local date the screen shows (`fmtDate`). Unreadable dates sort last.
 */
const calendarDay = (iso: string) => {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? -Infinity : Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())
}

/**
 * History: the project's stored events, newest calendar day first. Events on
 * the same calendar day keep their stored order, even if their times differ.
 * Nothing is rebuilt or added here.
 */
export default function HistoryView({ project: p }: { project: Project }) {
  const { state } = useDemo()
  const agreementNoteRound = legacyDirectionWording(p.id)?.agreementNote?.roundId ?? null
  const several = deliverablesOf(state, p.id).length > 1
  // D3 (18 Dec 2026): the client doesn't see a draft's creation until it is sent.
  const ev = visibleEvents(state, p.id, state.viewAs)
    .map((e, i) => ({ e, i }))
    .sort((a, b) => calendarDay(b.e.createdAt) - calendarDay(a.e.createdAt) || a.i - b.i)
    .map(({ e }) => e)

  return (
    <>
      <PageHead eyebrow="History" title="How the project got here" />
      <div className="sheet">
        <ol className="history">
          {ev.map((e) => (
            <li key={e.id} className="history__item">
              <span className="meta">{fmtDate(e.createdAt)}</span>
              <span className="history__kind">{kindOf(state, e, several)}</span>
              <span className="history__text">
                {e.summary}
                {e.subjectType === 'agreement_round' && e.subjectId === agreementNoteRound && (
                  <><br /><span className="meta">{ORIGINAL_AGREEMENT_CLARIFICATION}</span></>
                )}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}

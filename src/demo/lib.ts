/**
 * Shared helpers for the demo workspace.
 *
 * Rewritten in Task 2, Stage C (10 Dec 2026) for the flat-list data model
 * (docs/data-model.md, revision 8). Section 6 of the model lists the values
 * that are worked out here instead of being stored.
 *
 * How this file is organised:
 *   1. Sections, status labels and pin positions (shared lookup tables)
 *   2. Formatting and small utilities
 *   3. Lookups (find one record, or the records that belong to another)
 *   4. Agreement rounds
 *   5. Direction
 *   6. Versions and review
 *   7. Decisions
 *   8. Feedback stage (section 5.1)
 *   9. Concepts
 *  10. Original direction wording (Stage B constant, read-only)
 *  11. Batch 1: shown version, brief words and the next step
 *
 * Rules of thumb:
 *   - Every helper is a pure function: it reads the state and returns an
 *     answer. Nothing here changes a record or a list.
 *   - Lookups return `null` (or an empty list) when a record is missing,
 *     so a broken link never throws.
 *   - Dates are compared as moments in time, not as text.
 */
import {
  FENWICK_LEGACY_AGREEMENT_NOTE,
  LEGACY_DIRECTION_WORDING,
  LEGACY_DIRECTION_WORDING_LABEL,
} from './seed'
import type {
  AgreementRound,
  AgreementRoundId,
  Boundary,
  BriefRevision,
  Comparison,
  ComparisonId,
  Concept,
  ConceptExplorationId,
  ConceptId,
  ConceptStatus,
  Decision,
  DecisionId,
  DecisionKind,
  DecisionRevision,
  DecisionRevisionId,
  DecisionStatus,
  DeliverableId,
  DemoState,
  Direction,
  DirectionCoverage,
  DirectionId,
  DirectionLine,
  DirectionRevision,
  DirectionRevisionId,
  DirectionStatus,
  DirectionWord,
  Feedback,
  FeedbackId,
  FeedbackStage,
  ISODate,
  Member,
  MemberId,
  ProjectId,
  Resolution,
  ResolvingEvent,
  ReviewOutcome,
  ReviewState,
  Role,
  SmallFix,
  Version,
  VersionId,
} from './types'

/* ------------------------------------------------------------------ */
/* 1. Sections, status labels and pin positions                         */
/* ------------------------------------------------------------------ */

/*
 * The five project sections (Batch 1, 14 Dec 2026, model conflict 11). Review
 * is no longer a page of its own: it sits on each version's page in Work.
 */
export const SECTIONS = [
  ['overview', 'Overview'],
  ['direction', 'Direction'],
  ['work', 'Work & feedback'],
  ['decisions', 'Decisions'],
  ['history', 'History'],
] as const

export type SectionKey = (typeof SECTIONS)[number][0]

export function isSection(value: string | undefined): value is SectionKey {
  return SECTIONS.some(([key]) => key === value)
}
export function sectionLabel(key: SectionKey): string {
  return SECTIONS.find(([k]) => k === key)![1]
}

/**
 * Every state a status label can show. These are the worked-out states from
 * types.ts (review, decision, direction, feedback and concept), in one list.
 * Defined here because types.ts is not changed in this stage.
 */
export type StatusKey = ReviewState | DecisionStatus | DirectionStatus | FeedbackStage | ConceptStatus

/**
 * One table for every status label, so wording stays consistent everywhere.
 * Labels are the model's own names. `cls` reuses the existing CSS classes
 * only (no styles were added); the visual treatment is revisited in Task 3.
 */
export const STATUS: Record<StatusKey, { label: string; cls: string }> = {
  draft: { label: 'Draft', cls: 'draft' },
  in_review: { label: 'In review', cls: 'review' },
  changes_requested: { label: 'Changes requested', cls: 'changes' },
  approved: { label: 'Approved', cls: 'approved' },
  proposed: { label: 'Waiting for agreement', cls: 'review' },
  agreed: { label: 'Agreed', cls: 'agreed' },
  needs_discussion: { label: 'Needs discussion', cls: 'changes' },
  exploring: { label: 'Exploring', cls: 'draft' },
  received: { label: 'Received', cls: 'open' },
  responded: { label: 'Responded', cls: 'open' },
  in_decision: { label: 'In a decision', cls: 'review' },
  resolved: { label: 'Resolved', cls: 'agreed' },
  developed: { label: 'Developed', cls: 'agreed' },
  explored: { label: 'Explored', cls: 'draft' },
}

/** Where a feedback pin sits on the artwork, by area (percent left, top). */
export const PIN_POSITIONS: Record<string, [number, number]> = {
  Wordmark: [50, 44],
  Monogram: [50, 20],
  'Brass detail': [58, 66],
  Colour: [88, 14],
  Typography: [24, 44],
  General: [8, 12],
}

/* ------------------------------------------------------------------ */
/* 2. Formatting and small utilities                                    */
/* ------------------------------------------------------------------ */

export const nowISO = () => new Date().toISOString()
export function fmtDate(iso?: string | null): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}
export const uid = (prefix: string) => prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
export const pad = (n: number) => String(n).padStart(2, '0')
export const lines = (text: string) => String(text || '').split('\n').map((s) => s.trim()).filter(Boolean)
export const firstName = (name: string) => String(name || '').split(' ')[0]
export const roleLabel = (role: Role) => (role === 'client' ? 'Client' : 'Designer')
export const versionLabel = (v: { num: number }) => `V${pad(v.num)}`

/** A date as a number, so '2026-09-15' and '2026-09-15T10:00:00Z' compare correctly. Unreadable dates count as earliest. */
const time = (iso: ISODate | null | undefined): number => {
  const t = iso ? Date.parse(iso) : NaN
  return Number.isNaN(t) ? -Infinity : t
}
/** The later of two dates. */
const later = (a: ISODate, b: ISODate): ISODate => (time(b) > time(a) ? b : a)
/** The record with the highest `num`, or null for an empty list. Doesn't change the list. */
const highestNum = <T extends { num: number }>(list: readonly T[]): T | null =>
  list.reduce<T | null>((best, x) => (!best || x.num > best.num ? x : best), null)

/** Address helpers, so every link into the demo is built the same way. */
export const demoPath = {
  projects: () => '/demo',
  section: (projectId: string, section: SectionKey, sub?: string) =>
    `/demo/p/${projectId}/${section}${sub ? '/' + sub : ''}`,
}

/* ------------------------------------------------------------------ */
/* 3. Lookups                                                           */
/* ------------------------------------------------------------------ */

export const getProject = (s: DemoState, id: string | null | undefined) => s.projects.find((p) => p.id === id) ?? null
export const getMember = (s: DemoState, id: string | null | undefined) => s.members.find((m) => m.id === id) ?? null
export const getPerson = (s: DemoState, id: string | null | undefined) => s.people.find((p) => p.id === id) ?? null
export const getDirection = (s: DemoState, id: string | null | undefined) => s.directions.find((d) => d.id === id) ?? null
export const getDirectionRevision = (s: DemoState, id: string | null | undefined) => s.directionRevisions.find((r) => r.id === id) ?? null
export const getDeliverable = (s: DemoState, id: string | null | undefined) => s.deliverables.find((d) => d.id === id) ?? null
export const versionById = (s: DemoState, id: string | null | undefined) => s.versions.find((v) => v.id === id) ?? null
export const decisionById = (s: DemoState, id: string | null | undefined) => s.decisions.find((d) => d.id === id) ?? null
export const getDecisionRevision = (s: DemoState, id: string | null | undefined) => s.decisionRevisions.find((r) => r.id === id) ?? null
export const getFeedback = (s: DemoState, id: string | null | undefined) => s.feedback.find((f) => f.id === id) ?? null
export const getConcept = (s: DemoState, id: string | null | undefined) => s.concepts.find((c) => c.id === id) ?? null

/** A project's members. */
export const membersOf = (s: DemoState, projectId: ProjectId): Member[] => s.members.filter((m) => m.projectId === projectId)
/** The project's designer or client member. */
export const memberByRole = (s: DemoState, projectId: ProjectId, role: Role): Member | null =>
  s.members.find((m) => m.projectId === projectId && m.role === role) ?? null
/** The full name behind a member id. Empty when the member or person is missing. */
export const memberName = (s: DemoState, memberId: MemberId | null | undefined): string =>
  getPerson(s, getMember(s, memberId)?.personId)?.name ?? ''
/** The name of a project's designer or client. Empty when there isn't one. */
export const personName = (s: DemoState, projectId: ProjectId, role: Role): string =>
  memberName(s, memberByRole(s, projectId, role)?.id)

/** The project's direction (one per project). */
export const directionOf = (s: DemoState, projectId: ProjectId): Direction | null =>
  s.directions.find((d) => d.projectId === projectId) ?? null
/** A project's deliverables, in page order. */
export const deliverablesOf = (s: DemoState, projectId: ProjectId) =>
  s.deliverables.filter((d) => d.projectId === projectId).sort((a, b) => a.position - b.position)
/** A deliverable's versions, oldest first. */
export const versionsOf = (s: DemoState, deliverableId: DeliverableId): Version[] =>
  s.versions.filter((v) => v.deliverableId === deliverableId).sort((a, b) => a.num - b.num)
/** A project's decisions, by number. */
export const decisionsOf = (s: DemoState, projectId: ProjectId): Decision[] =>
  s.decisions.filter((d) => d.projectId === projectId).sort((a, b) => a.num - b.num)
/** A version's feedback, oldest first. */
export const feedbackOn = (s: DemoState, versionId: VersionId): Feedback[] =>
  s.feedback.filter((f) => f.versionId === versionId).sort((a, b) => time(a.createdAt) - time(b.createdAt))

/** The next decision number for a project. */
export const nextDecisionNum = (s: DemoState, projectId: ProjectId) =>
  decisionsOf(s, projectId).reduce((m, x) => Math.max(m, x.num), 0) + 1

/** The deliverable a feedback item belongs to, through its version. */
export const deliverableOfFeedback = (s: DemoState, feedbackId: FeedbackId): DeliverableId | null =>
  versionById(s, getFeedback(s, feedbackId)?.versionId)?.deliverableId ?? null

/** The project a direction or a decision belongs to. */
const projectOfRound = (s: DemoState, r: AgreementRound): ProjectId | null =>
  r.directionId !== null ? getDirection(s, r.directionId)?.projectId ?? null : decisionById(s, r.decisionId)?.projectId ?? null

/* ------------------------------------------------------------------ */
/* 4. Agreement rounds (3.12)                                           */
/* ------------------------------------------------------------------ */

/** Which direction or decision a round question is about. */
export type RoundSubject = { kind: 'direction'; id: DirectionId } | { kind: 'decision'; id: DecisionId }

/** Every round of a direction or a decision, lowest number first. */
export const roundsOf = (s: DemoState, subject: RoundSubject): AgreementRound[] =>
  s.agreementRounds
    .filter((r) => (subject.kind === 'direction' ? r.directionId === subject.id : r.decisionId === subject.id))
    .sort((a, b) => a.num - b.num)

/**
 * The active round: the one that hasn't been voided. There is at most one;
 * if bad data holds several, the highest-numbered one is used.
 */
export const activeRound = (s: DemoState, subject: RoundSubject): AgreementRound | null =>
  highestNum(roundsOf(s, subject).filter((r) => r.voidedAt === null))

/**
 * When a round holds both agreements: the later of the designer member's and
 * the client member's agreement times. `null` while either is missing.
 * Voiding doesn't change this answer (that's handled by the caller).
 */
export function roundCompletedAt(s: DemoState, round: AgreementRound): ISODate | null {
  const projectId = projectOfRound(s, round)
  if (!projectId) return null
  const designer = memberByRole(s, projectId, 'designer')
  const client = memberByRole(s, projectId, 'client')
  if (!designer || !client) return null
  const inRound = s.agreements.filter((a) => a.roundId === round.id)
  const d = inRound.find((a) => a.memberId === designer.id)
  const c = inRound.find((a) => a.memberId === client.id)
  return d && c ? later(d.agreedAt, c.agreedAt) : null
}

/** Agreed: the active round holds both agreements. Nothing else stores "agreed". */
export function isAgreed(s: DemoState, subject: RoundSubject): boolean {
  const r = activeRound(s, subject)
  return r !== null && roundCompletedAt(s, r) !== null
}

/** When it became Agreed: the later agreement in the active round. `null` when not Agreed. */
export function agreedAt(s: DemoState, subject: RoundSubject): ISODate | null {
  const r = activeRound(s, subject)
  return r ? roundCompletedAt(s, r) : null
}

/* ------------------------------------------------------------------ */
/* 5. Direction (3.4)                                                   */
/* ------------------------------------------------------------------ */

/**
 * The current revision of a direction or a decision: the highest-numbered one.
 * `null` if there are none.
 */
export function currentRevision(s: DemoState, kind: 'direction', id: DirectionId): DirectionRevision | null
export function currentRevision(s: DemoState, kind: 'decision', id: DecisionId): DecisionRevision | null
export function currentRevision(s: DemoState, kind: 'direction' | 'decision', id: string): DirectionRevision | DecisionRevision | null {
  return kind === 'direction'
    ? highestNum(s.directionRevisions.filter((r) => r.directionId === id))
    : highestNum(s.decisionRevisions.filter((r) => r.decisionId === id))
}

/** Exploring until the active direction round has both agreements, then Agreed. */
export const directionStatus = (s: DemoState, directionId: DirectionId): DirectionStatus =>
  isAgreed(s, { kind: 'direction', id: directionId }) ? 'agreed' : 'exploring'

/** The direction as it stood at one revision. */
export interface DirectionSnapshot {
  revision: DirectionRevision
  briefRevision: BriefRevision | null
  words: DirectionWord[]
  comparisons: Comparison[]
  lines: DirectionLine[]
  boundaries: Boundary[]
}

/**
 * The words, comparisons, lines and boundaries that applied at a direction
 * revision: every part added at or before it, and not removed at or before it
 * (3.4). Revisions are compared by number within the same direction. A part
 * whose revision links are broken is left out. `null` if the revision is missing.
 */
export function directionAt(s: DemoState, directionRevisionId: DirectionRevisionId): DirectionSnapshot | null {
  const revision = getDirectionRevision(s, directionRevisionId)
  if (!revision) return null
  const numOf = (id: DirectionRevisionId | null) => {
    const r = getDirectionRevision(s, id)
    return r && r.directionId === revision.directionId ? r.num : null
  }
  const applies = (p: { directionId: DirectionId; addedInRevision: DirectionRevisionId; removedInRevision: DirectionRevisionId | null }) => {
    if (p.directionId !== revision.directionId) return false
    const added = numOf(p.addedInRevision)
    if (added === null || added > revision.num) return false
    if (p.removedInRevision === null) return true
    const removed = numOf(p.removedInRevision)
    return removed !== null && removed > revision.num
  }
  return {
    revision,
    briefRevision: s.briefRevisions.find((b) => b.id === revision.briefRevisionId) ?? null,
    words: s.directionWords.filter(applies),
    comparisons: s.comparisons.filter(applies),
    lines: s.directionLines.filter(applies),
    boundaries: s.boundaries.filter(applies),
  }
}

/**
 * Which agreement covers a direction revision (3.4, D3):
 *   - made from a decision (`fromDecisionRevisionId`): the decision round on
 *     that exact decision revision that holds both agreements
 *   - otherwise: the direction round on this revision that holds both
 *     agreements and hasn't been voided
 * A voided round's agreements no longer count, so they cover nothing.
 * A decision-made revision never gets a direction round of its own.
 */
export function directionCoveredBy(s: DemoState, directionRevisionId: DirectionRevisionId): DirectionCoverage {
  const rev = getDirectionRevision(s, directionRevisionId)
  if (!rev) return { by: 'none' }
  const counts = (r: AgreementRound) => r.voidedAt === null && roundCompletedAt(s, r) !== null
  if (rev.fromDecisionRevisionId !== null) {
    const round = s.agreementRounds.find((r) => r.decisionRevisionId === rev.fromDecisionRevisionId && counts(r))
    return round ? { by: 'decision_round', roundId: round.id, decisionRevisionId: rev.fromDecisionRevisionId } : { by: 'none' }
  }
  const round = s.agreementRounds.find((r) => r.directionRevisionId === rev.id && counts(r))
  return round ? { by: 'direction_round', roundId: round.id } : { by: 'none' }
}

/**
 * Revealed once both members have picked (R3). The demo can't hide data;
 * screens use this to hide the other person's pick until then.
 */
export function isRevealed(s: DemoState, comparisonId: ComparisonId): boolean {
  const comparison = s.comparisons.find((c) => c.id === comparisonId)
  const projectId = getDirection(s, comparison?.directionId)?.projectId
  if (!projectId) return false
  const picks = s.picks.filter((p) => p.comparisonId === comparisonId)
  const designer = memberByRole(s, projectId, 'designer')
  const client = memberByRole(s, projectId, 'client')
  return !!designer && !!client && picks.some((p) => p.memberId === designer.id) && picks.some((p) => p.memberId === client.id)
}

/* ------------------------------------------------------------------ */
/* 6. Versions and review (3.6, 3.7, 3.8)                               */
/* ------------------------------------------------------------------ */

/** A version's review outcome, if it has one (at most one per version). */
export const reviewOutcomeOf = (s: DemoState, versionId: VersionId): ReviewOutcome | null =>
  s.reviewOutcomes.find((o) => o.versionId === versionId) ?? null

/**
 * Draft until sent; In review once sent with no outcome; then the outcome.
 * An outcome on an unsent version is impossible by the rules; if bad data
 * holds one, the version still counts as a draft.
 */
export function reviewState(s: DemoState, versionId: VersionId): ReviewState {
  const v = versionById(s, versionId)
  if (!v || v.sentAt === null) return 'draft'
  const outcome = reviewOutcomeOf(s, v.id)
  return outcome ? outcome.outcome : 'in_review'
}

/**
 * Latest: the highest-numbered version of a deliverable. With `sentOnly`,
 * the highest-numbered sent version (what the client can see, Q10).
 */
export function latestVersion(s: DemoState, deliverableId: DeliverableId, opts: { sentOnly?: boolean } = {}): Version | null {
  return highestNum(versionsOf(s, deliverableId).filter((v) => !opts.sentOnly || v.sentAt !== null))
}

/**
 * Current: the designer's choice (`currentVersionId`). Only a sent version of
 * this deliverable counts (C1); anything else gives `null`, which screens show
 * as "No current version selected" (Q3).
 */
export function currentVersion(s: DemoState, deliverableId: DeliverableId): Version | null {
  const d = getDeliverable(s, deliverableId)
  const v = versionById(s, d?.currentVersionId)
  return v && v.deliverableId === deliverableId && v.sentAt !== null ? v : null
}

/**
 * Approved: the version whose approved outcome is the most recent among this
 * deliverable's versions (3.6). Separate from current. Drafts never count.
 * If two approvals have the same time, the higher version number is used.
 */
export function approvedVersion(s: DemoState, deliverableId: DeliverableId): Version | null {
  let best: { v: Version; at: number } | null = null
  for (const v of versionsOf(s, deliverableId)) {
    const o = reviewOutcomeOf(s, v.id)
    if (v.sentAt === null || !o || o.outcome !== 'approved') continue
    const at = time(o.at)
    if (!best || at > best.at || (at === best.at && v.num > best.v.num)) best = { v, at }
  }
  return best ? best.v : null
}

/** "Approved · Not current" (R4): the deliverable's approved version, and not its current one. */
export function isApprovedNotCurrent(s: DemoState, versionId: VersionId): boolean {
  const v = versionById(s, versionId)
  if (!v) return false
  return approvedVersion(s, v.deliverableId)?.id === v.id && currentVersion(s, v.deliverableId)?.id !== v.id
}

/**
 * Whether the designer may make this version current (rule C1, Revision 9, owner
 * decision D1, 18 Dec 2026): it must be sent and approved, and not already current.
 * Any approved version qualifies, including an older one. Changing the current
 * version never changes which version is the latest approved.
 * The rule governs the action only: a current version stored before the rule
 * (the Fenwick seed's V03) is shown as stored.
 */
export function canSetCurrent(s: DemoState, versionId: VersionId): boolean {
  const v = versionById(s, versionId)
  if (!v || v.sentAt === null) return false
  const d = s.deliverables.find((x) => x.id === v.deliverableId)
  return !!d && d.currentVersionId !== v.id && reviewState(s, v.id) === 'approved'
}

/**
 * The stored events one person sees in History, in stored order (owner decision D3,
 * 18 Dec 2026). The client never sees a version's creation while it is still a
 * draft (Q10); once it is sent, its creation appears with its original date. The
 * designer sees everything. Nothing is removed from storage.
 */
export function visibleEvents(s: DemoState, projectId: ProjectId, role: Role): DemoState['events'] {
  return s.events.filter((e) => {
    if (e.projectId !== projectId) return false
    if (role === 'client' && e.kind === 'version.created') return versionById(s, e.subjectId)?.sentAt != null
    return true
  })
}

/* ------------------------------------------------------------------ */
/* 7. Decisions (3.12, 3.13)                                            */
/* ------------------------------------------------------------------ */

/**
 * Proposed while the active round is missing an agreement, Agreed when it has
 * both, Needs discussion when there's no active round and the latest round
 * was voided for discussion.
 *
 * The rules never leave a decision with no active round for any other
 * reason (an edit always opens a new round). If bad data does, the decision
 * is shown as Proposed, because nothing currently counts as agreed.
 */
export function decisionStatus(s: DemoState, decisionId: DecisionId): DecisionStatus {
  const subject: RoundSubject = { kind: 'decision', id: decisionId }
  const active = activeRound(s, subject)
  if (active) return roundCompletedAt(s, active) !== null ? 'agreed' : 'proposed'
  const latest = highestNum(roundsOf(s, subject))
  return latest && latest.voidedReason === 'needs_discussion' ? 'needs_discussion' : 'proposed'
}

/** The deliverables a decision revision names. */
export const revisionDeliverableIds = (s: DemoState, decisionRevisionId: DecisionRevisionId): DeliverableId[] =>
  s.revisionDeliverables.filter((x) => x.decisionRevisionId === decisionRevisionId).map((x) => x.deliverableId)

/** The feedback sources a decision revision lists (its own complete list). */
export const revisionSourceIds = (s: DemoState, decisionRevisionId: DecisionRevisionId): FeedbackId[] =>
  s.revisionSources.filter((x) => x.decisionRevisionId === decisionRevisionId).map((x) => x.feedbackId)

/**
 * Ordinary: doesn't change the direction. Mixed: changes it and names
 * deliverables. Direction-only: changes it and names none (3.13).
 * `null` if the revision is missing.
 */
export function decisionKind(s: DemoState, decisionRevisionId: DecisionRevisionId): DecisionKind | null {
  const rev = getDecisionRevision(s, decisionRevisionId)
  if (!rev) return null
  if (!rev.changesDirection) return 'ordinary'
  return revisionDeliverableIds(s, rev.id).length > 0 ? 'mixed' : 'direction_only'
}

/** A version's decision, worked out through the exact revision that authorized it (C5). */
export function decisionOf(s: DemoState, versionId: VersionId): Decision | null {
  const rev = getDecisionRevision(s, versionById(s, versionId)?.madeFromDecisionRevisionId)
  return rev ? decisionById(s, rev.decisionId) : null
}

/** Fixed: a version, or an applied direction revision, points to one of its revisions (R1, E1). */
export function isDecisionFixed(s: DemoState, decisionId: DecisionId): boolean {
  const revisionIds = new Set(s.decisionRevisions.filter((r) => r.decisionId === decisionId).map((r) => r.id))
  return (
    s.versions.some((v) => v.madeFromDecisionRevisionId !== null && revisionIds.has(v.madeFromDecisionRevisionId)) ||
    s.directionRevisions.some((r) => r.fromDecisionRevisionId !== null && revisionIds.has(r.fromDecisionRevisionId))
  )
}

/* ------------------------------------------------------------------ */
/* 8. Feedback stage (5.1)                                              */
/* ------------------------------------------------------------------ */

/** The start of a feedback item's current cycle: its creation, or its latest reopening. */
export function cycleStart(s: DemoState, feedbackId: FeedbackId): ISODate | null {
  const f = getFeedback(s, feedbackId)
  if (!f) return null
  return s.reopenings
    .filter((r) => r.feedbackId === f.id)
    .reduce<ISODate>((t, r) => later(t, r.at), f.createdAt)
}

/**
 * Its relevant decisions: every decision whose CURRENT revision lists the
 * item as a source (F1). Older revisions' lists never count.
 */
export function relevantDecisions(s: DemoState, feedbackId: FeedbackId): Decision[] {
  return s.decisions.filter((d) => {
    const rev = currentRevision(s, 'decision', d.id)
    return rev !== null && revisionSourceIds(s, rev.id).includes(feedbackId)
  })
}

/**
 * What resolves a feedback item for one decision, at any time (5.1), read
 * from the decision's current revision:
 *   - ordinary or mixed: a sent version of THIS item's own deliverable made
 *     from that revision; dated by `sentAt` (the earliest, if there were several)
 *   - direction-only: the direction revision applied from that revision;
 *     dated by its `createdAt`
 * Applying a mixed decision's direction change is never a resolving event.
 * A version of another deliverable never resolves it (Q5).
 * `null` when nothing has resolved it, or when the decision doesn't list the item.
 */
export function resolvingEvent(s: DemoState, feedbackId: FeedbackId, decisionId: DecisionId): ResolvingEvent | null {
  const rev = currentRevision(s, 'decision', decisionId)
  if (!rev || !revisionSourceIds(s, rev.id).includes(feedbackId)) return null
  const kind = decisionKind(s, rev.id)
  if (kind === 'direction_only') {
    const applied = s.directionRevisions.find((r) => r.fromDecisionRevisionId === rev.id)
    return applied ? { kind: 'direction_revision', directionRevisionId: applied.id, at: applied.createdAt } : null
  }
  const deliverableId = deliverableOfFeedback(s, feedbackId)
  if (!deliverableId) return null
  const sent = s.versions
    .filter((v) => v.madeFromDecisionRevisionId === rev.id && v.deliverableId === deliverableId && v.sentAt !== null)
    .sort((a, b) => time(a.sentAt) - time(b.sentAt))[0]
  return sent ? { kind: 'version', versionId: sent.id, at: sent.sentAt as ISODate } : null
}

/**
 * A small fix that counts (3.11, C2, A4): its version is a sent version of the
 * feedback's own deliverable, with a higher number than the feedback's version.
 */
function isQualifyingSmallFix(s: DemoState, fix: SmallFix, f: Feedback): boolean {
  const fixVersion = versionById(s, fix.versionId)
  const fbVersion = versionById(s, f.versionId)
  return (
    !!fixVersion && !!fbVersion &&
    fixVersion.deliverableId === fbVersion.deliverableId &&
    fixVersion.sentAt !== null &&
    fixVersion.num > fbVersion.num
  )
}

/** The full answer behind a feedback stage: the stage, and what resolved it when Resolved. */
export interface FeedbackStageResult {
  stage: FeedbackStage
  resolution: Resolution | null
}

/**
 * A feedback item's stage (5.1). The five checks run in this order, and the
 * first that matches wins:
 *   1. Resolved, by a qualifying small fix dated in the current cycle
 *   2. In a decision: some relevant decision is Proposed or Agreed and has
 *      NO resolving event for this item at any time
 *   3. Resolved, by a decision: some relevant decision has a resolving event
 *      dated in the current cycle
 *   4. Responded: a designer reply in the current cycle, or some relevant
 *      decision is in Needs discussion
 *   5. Received
 * A reply alone never resolves. A decision that resolved the item in an
 * earlier cycle neither holds it (step 2) nor resolves it again (step 3).
 * Returns `null` for a missing feedback item.
 */
export function feedbackStageDetail(s: DemoState, feedbackId: FeedbackId): FeedbackStageResult | null {
  const f = getFeedback(s, feedbackId)
  const start = cycleStart(s, feedbackId)
  if (!f || start === null) return null
  const T = time(start)

  // 1. Small fix in the current cycle (the latest one, if several).
  const fix = s.smallFixes
    .filter((x) => x.feedbackId === f.id && time(x.at) >= T && isQualifyingSmallFix(s, x, f))
    .sort((a, b) => time(b.at) - time(a.at))[0]
  if (fix) return { stage: 'resolved', resolution: { by: 'small_fix', smallFixId: fix.id, at: fix.at } }

  const relevant = relevantDecisions(s, f.id).map((d) => ({
    decision: d,
    status: decisionStatus(s, d.id),
    event: resolvingEvent(s, f.id, d.id),
  }))

  // 2. Held by an open decision that has never resolved it.
  if (relevant.some((r) => (r.status === 'proposed' || r.status === 'agreed') && r.event === null)) {
    return { stage: 'in_decision', resolution: null }
  }

  // 3. Resolved by a decision in the current cycle (the latest such event, if several).
  const resolvedNow = relevant
    .filter((r) => r.event !== null && time(r.event.at) >= T)
    .sort((a, b) => time(b.event!.at) - time(a.event!.at))[0]
  if (resolvedNow) {
    return { stage: 'resolved', resolution: { by: 'decision', decisionId: resolvedNow.decision.id, event: resolvedNow.event! } }
  }

  // 4. A designer reply in this cycle, or a relevant decision in Needs discussion.
  const designerReplied = s.replies.some(
    (r) => r.feedbackId === f.id && getMember(s, r.authorId)?.role === 'designer' && time(r.createdAt) >= T,
  )
  if (designerReplied || relevant.some((r) => r.status === 'needs_discussion')) {
    return { stage: 'responded', resolution: null }
  }

  // 5.
  return { stage: 'received', resolution: null }
}

/** Just the stage. `'received'` for a missing item would be misleading, so it's `null`. */
export const feedbackStage = (s: DemoState, feedbackId: FeedbackId): FeedbackStage | null =>
  feedbackStageDetail(s, feedbackId)?.stage ?? null

/* ------------------------------------------------------------------ */
/* 9. Concepts (3.5)                                                    */
/* ------------------------------------------------------------------ */

/** Agreed decisions whose current revision develops this concept. */
const developingDecisions = (s: DemoState, conceptId: ConceptId): Decision[] =>
  s.decisions.filter((d) => currentRevision(s, 'decision', d.id)?.conceptId === conceptId && decisionStatus(s, d.id) === 'agreed')

/** Developed: an Agreed decision's current revision has this concept's id. */
export const isConceptDeveloped = (s: DemoState, conceptId: ConceptId): boolean => developingDecisions(s, conceptId).length > 0

/**
 * Ever Developed (E5): some decision revision with this concept's id has had
 * a round holding both agreements, active or voided later. Rounds are never
 * deleted, so once true this stays true.
 */
export function wasEverDeveloped(s: DemoState, conceptId: ConceptId): boolean {
  const revIds = new Set(s.decisionRevisions.filter((r) => r.conceptId === conceptId).map((r) => r.id))
  return s.agreementRounds.some((r) => r.decisionRevisionId !== null && revIds.has(r.decisionRevisionId) && roundCompletedAt(s, r) !== null)
}

/**
 * Within its own exploration only (rule B):
 * Developed, else Explored if another concept in the same exploration is
 * Developed, else Exploring. `null` for a missing concept.
 */
export function conceptStatus(s: DemoState, conceptId: ConceptId): ConceptStatus | null {
  const c = getConcept(s, conceptId)
  if (!c) return null
  if (isConceptDeveloped(s, c.id)) return 'developed'
  const siblings = s.concepts.filter((x) => x.explorationId === c.explorationId && x.id !== c.id)
  return siblings.some((x) => isConceptDeveloped(s, x.id)) ? 'explored' : 'exploring'
}

/** Closed to new concepts once any concept in it has ever been Developed, even if undone (D2, E5). */
export const isExplorationClosed = (s: DemoState, explorationId: ConceptExplorationId): boolean =>
  s.concepts.some((c) => c.explorationId === explorationId && wasEverDeveloped(s, c.id))

/**
 * The active approach in a project (D1, C6): the Developed concept whose
 * developing decision became Agreed most recently. "Became Agreed" is the
 * later agreement in that decision's active round. A tie goes to the higher
 * decision number. `null` when no concept is Developed.
 */
export function activeConcept(s: DemoState, projectId: ProjectId): Concept | null {
  let best: { concept: Concept; at: number; num: number } | null = null
  for (const d of decisionsOf(s, projectId)) {
    if (decisionStatus(s, d.id) !== 'agreed') continue
    const concept = getConcept(s, currentRevision(s, 'decision', d.id)?.conceptId)
    if (!concept) continue
    const at = time(agreedAt(s, { kind: 'decision', id: d.id }))
    if (!best || at > best.at || (at === best.at && d.num > best.num)) best = { concept, at, num: d.num }
  }
  return best ? best.concept : null
}

/* ------------------------------------------------------------------ */
/* 10. Original direction wording (read-only)                           */
/* ------------------------------------------------------------------ */

/** What a screen needs to show a project's original direction wording. */
export interface LegacyDirectionWording {
  /** "Original direction wording, preserved from the earlier demo" */
  label: string
  entries: { directionWordId: string; word: string; phrase: string }[]
  /** Fenwick House only. `null` for every other project, including Lumen. */
  agreementNote: { roundId: AgreementRoundId; text: string } | null
}

/**
 * The phrases kept from the earlier demo (Stage B), for one project. They are
 * not direction lines and not part of any direction revision. `null` when the
 * project has none. Returns copies, so a screen can't change the constant.
 */
export function legacyDirectionWording(projectId: ProjectId): LegacyDirectionWording | null {
  const entries = LEGACY_DIRECTION_WORDING
    .filter((e) => e.projectId === projectId)
    .map((e) => ({ directionWordId: e.directionWordId, word: e.word, phrase: e.phrase }))
  if (entries.length === 0) return null
  const note = FENWICK_LEGACY_AGREEMENT_NOTE.projectId === projectId
    ? { roundId: FENWICK_LEGACY_AGREEMENT_NOTE.roundId, text: FENWICK_LEGACY_AGREEMENT_NOTE.text }
    : null
  return { label: LEGACY_DIRECTION_WORDING_LABEL, entries, agreementNote: note }
}

/* ------------------------------------------------------------------ */
/* 11. Batch 1: shown version, brief words and the next step            */
/* ------------------------------------------------------------------ */

/**
 * The version a page shows for a deliverable by default (Q3): the current
 * version when the designer has chosen one, otherwise the latest version the
 * viewer can see (the client sees sent versions only). Screens show "No current
 * version selected" whenever `currentVersion` is null.
 */
export function shownVersion(s: DemoState, deliverableId: DeliverableId, viewer: Role): Version | null {
  return currentVersion(s, deliverableId) ?? latestVersion(s, deliverableId, { sentOnly: viewer === 'client' })
}

/** Small words that never make useful direction words. */
const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'but', 'not', 'are', 'our', 'you', 'your', 'was', 'were',
  'from', 'have', 'has', 'its', 'into', 'than', 'then', 'they', 'them', 'their', 'very', 'just', 'also',
  'can', 'will', 'would', 'should', 'could', 'about', 'more', 'most', 'some', 'any', 'all', 'too', 'who',
  'what', 'when', 'where', 'which', 'how', 'why', 'want', 'like', 'feel', 'feels', 'make', 'need', 'one',
])

/**
 * The words in a brief that can be picked as direction words, in the order they
 * first appear: three letters or more, no common small words, each word once.
 * Shown with a capital first letter, the way the seed writes words ("Warm").
 */
export function briefWords(text: string): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  for (const raw of text.match(/[A-Za-z][A-Za-z'-]*[A-Za-z]|[A-Za-z]/g) ?? []) {
    const key = raw.toLowerCase()
    if (key.length < 3 || STOP_WORDS.has(key) || seen.has(key)) continue
    seen.add(key)
    out.push(key.charAt(0).toUpperCase() + key.slice(1))
  }
  return out
}

/** Whether a word appears in a brief as a whole word, ignoring case. */
export function isWordInBrief(word: string, text: string): boolean {
  return briefWords(text).some((w) => w.toLowerCase() === word.trim().toLowerCase())
}

/** What Overview suggests next. `sub` is a version id for a link into Work. */
export interface NextStep {
  text: string
  section: SectionKey
  sub?: string
}

/**
 * The next useful step for one person, worked out from the records (Task 7).
 * The first match wins: the direction, then decisions waiting for this person,
 * then each deliverable in page order. Nothing here is stored.
 */
export function nextStep(s: DemoState, projectId: ProjectId, role: Role): NextStep | null {
  const me = memberByRole(s, projectId, role)
  const other = firstName(personName(s, projectId, role === 'designer' ? 'client' : 'designer'))
  const agreedBy = (round: AgreementRound | null) =>
    !!round && !!me && s.agreements.some((a) => a.roundId === round.id && a.memberId === me.id)

  const direction = directionOf(s, projectId)
  if (direction && directionStatus(s, direction.id) !== 'agreed') {
    return agreedBy(activeRound(s, { kind: 'direction', id: direction.id }))
      ? { text: `Waiting for ${other} to agree the creative direction.`, section: 'direction' }
      : { text: 'Agree the creative direction.', section: 'direction' }
  }

  for (const d of decisionsOf(s, projectId)) {
    if (decisionStatus(s, d.id) === 'proposed' && !agreedBy(activeRound(s, { kind: 'decision', id: d.id }))) {
      return { text: `Agree to Decision ${pad(d.num)}: ${d.title}.`, section: 'decisions' }
    }
  }

  const deliverables = deliverablesOf(s, projectId)
  if (!deliverables.length) {
    return role === 'designer'
      ? { text: 'Add the first deliverable.', section: 'work' }
      : { text: `Waiting for ${other} to add a deliverable.`, section: 'work' }
  }

  let waiting: NextStep | null = null
  const wait = (step: NextStep) => { waiting = waiting ?? step }
  for (const d of deliverables) {
    const latest = latestVersion(s, d.id)
    if (!latest) {
      if (role === 'designer') return { text: `Create ${d.name} V01.`, section: 'work' }
      wait({ text: `Waiting for the first version of ${d.name}.`, section: 'work' })
      continue
    }
    const label = `${d.name} ${versionLabel(latest)}`
    const state = reviewState(s, latest.id)
    if (state === 'draft') {
      if (role === 'designer') return { text: `Send ${label} for review.`, section: 'work', sub: latest.id }
      wait({ text: `Waiting for the next version of ${d.name}.`, section: 'work' })
      continue
    }
    if (state === 'in_review') {
      if (role === 'client') return { text: `Review ${label}.`, section: 'work', sub: latest.id }
      wait({ text: `${label} is with ${other} for review.`, section: 'work', sub: latest.id })
      continue
    }
    // An agreed decision that names this deliverable and has no version for it yet.
    const ready = decisionsOf(s, projectId).find((dec) => {
      const rev = currentRevision(s, 'decision', dec.id)
      return !!rev && decisionStatus(s, dec.id) === 'agreed' && revisionDeliverableIds(s, rev.id).includes(d.id) &&
        !s.versions.some((v) => v.deliverableId === d.id && v.madeFromDecisionRevisionId === rev.id)
    })
    if (ready) {
      if (role === 'designer') return { text: `Start ${d.name} ${versionLabel({ num: latest.num + 1 })} from Decision ${pad(ready.num)}.`, section: 'decisions' }
      wait({ text: `Waiting for ${other} to start ${d.name} ${versionLabel({ num: latest.num + 1 })}.`, section: 'decisions' })
      continue
    }
    if (state === 'changes_requested') {
      // Batch 2a (B3): a decision for this deliverable is already proposed and this
      // person has agreed it (otherwise the decisions check above would have
      // returned). The step is the other person's.
      const proposed = waitingForOther(s, projectId, me?.id ?? null, d.id)
      if (proposed) {
        wait({ text: `Waiting for ${other} to agree Decision ${pad(proposed.num)}.`, section: 'decisions' })
        continue
      }
      return { text: `Decide what changes in ${label}.`, section: 'work', sub: latest.id }
    }
    if (state === 'approved' && role === 'designer' && isApprovedNotCurrent(s, latest.id)) {
      return { text: `Set ${label} as current.`, section: 'work', sub: latest.id }
    }
  }
  if (waiting) return waiting
  // Batch 2a (B3): nothing else is open, but a decision is waiting for the other person.
  const proposed = waitingForOther(s, projectId, me?.id ?? null, null)
  if (proposed) return { text: `Waiting for ${other} to agree Decision ${pad(proposed.num)}.`, section: 'decisions' }
  return { text: 'Every deliverable has an approved version. New feedback starts the next round.', section: 'work' }
}

/**
 * The first proposed decision this member has agreed to and the other person hasn't
 * (its active round is still open). With a deliverable, only decisions whose current
 * revision names it. Used by `nextStep` (Batch 2a, B3).
 */
function waitingForOther(s: DemoState, projectId: ProjectId, memberId: MemberId | null, deliverableId: DeliverableId | null) {
  if (!memberId) return null
  return decisionsOf(s, projectId).find((dec) => {
    if (decisionStatus(s, dec.id) !== 'proposed') return false
    const round = activeRound(s, { kind: 'decision', id: dec.id })
    if (!round || !s.agreements.some((a) => a.roundId === round.id && a.memberId === memberId)) return false
    if (deliverableId === null) return true
    const rev = currentRevision(s, 'decision', dec.id)
    return !!rev && revisionDeliverableIds(s, rev.id).includes(deliverableId)
  }) ?? null
}

/**
 * The shape of Mysa's data, following the approved data model
 * (docs/data-model.md, revision 8).
 *
 * How this file is organised:
 *   1. Ids            plain string aliases, one per record type
 *   2. Stored records one interface per record in section 3 of the model
 *   3. Demo state     the flat lists saved in the browser (section 6)
 *   4. Derived values states that are worked out, never stored
 *
 * Rules of thumb used throughout:
 *   - Every record has an `id`. Link records (revision sources and
 *     revision deliverables) are identified by their pair of ids instead.
 *   - Every record has a creation time. Most call it `createdAt`; records
 *     whose model definition names the moment differently (`at`,
 *     `agreedAt`) use that name, so the same moment isn't stored twice.
 *   - Dates and times are ISO strings.
 *   - "Empty" in the model is `null`, never a missing field, so every
 *     record always has the same set of fields.
 *   - Who did something inside a project is always a member id, not a
 *     person id (section 3.2).
 */

/* ------------------------------------------------------------------ */
/* 1. Ids                                                              */
/* ------------------------------------------------------------------ */

/*
 * These are plain strings with a name. The name documents which record an
 * id points to; TypeScript doesn't stop one kind of id being used for
 * another. Checking that an id points to a real record is the job of the
 * helpers now and of foreign keys in Phase 2 (section 7).
 */
export type PersonId = string
export type ProjectId = string
export type MemberId = string
export type BriefRevisionId = string
export type DirectionId = string
export type DirectionRevisionId = string
export type DirectionWordId = string
export type ComparisonId = string
export type PickId = string
export type DirectionLineId = string
export type BoundaryId = string
export type ReferenceId = string
export type ConceptExplorationId = string
export type ConceptId = string
export type DeliverableId = string
export type VersionId = string
export type ReviewOutcomeId = string
export type FeedbackId = string
export type ReplyId = string
export type SmallFixId = string
export type ReopeningId = string
export type DecisionId = string
export type DecisionRevisionId = string
export type AgreementRoundId = string
export type AgreementId = string
export type CallNoteId = string
export type EventId = string

/** An ISO 8601 date or date-time string. */
export type ISODate = string

/* ------------------------------------------------------------------ */
/* 2. Stored records                                                   */
/* ------------------------------------------------------------------ */

export type Role = 'designer' | 'client'

/* 3.1 Person -------------------------------------------------------- */

export interface Person {
  id: PersonId
  name: string
  createdAt: ISODate
}

/* 3.2 Project and Member -------------------------------------------- */

export interface Project {
  id: ProjectId
  name: string
  type: string
  /** Optional Google Meet link for "Start a call". */
  meetLink: string | null
  /** Set when the designer archives the project. There is no "complete" state. */
  archivedAt: ISODate | null
  createdAt: ISODate
}

/**
 * A person's place in one project. Exactly one designer member, at most
 * one client member, and one person can't hold both roles (section 3.2).
 * Those rules are enforced by helpers and the store, not by this type.
 */
export interface Member {
  id: MemberId
  projectId: ProjectId
  personId: PersonId
  role: Role
  createdAt: ISODate
}

/* 3.3 Brief revision ------------------------------------------------ */

/** Revision 1 is the original brief. Revisions are never edited or deleted. */
export interface BriefRevision {
  id: BriefRevisionId
  projectId: ProjectId
  num: number
  text: string
  /** The client member who wrote it. */
  authorId: MemberId
  createdAt: ISODate
}

/* 3.4 Direction and its parts --------------------------------------- */

/** One per project. Stores nothing about agreement (3.4, 3.12). */
export interface Direction {
  id: DirectionId
  projectId: ProjectId
  createdAt: ISODate
}

/**
 * A numbered point in the direction's history. Revision 1 is created with
 * the direction. `fromDecisionRevisionId` is filled only for a change made
 * after the direction is agreed (D3), and is unique when filled (E2).
 */
export interface DirectionRevision {
  id: DirectionRevisionId
  directionId: DirectionId
  num: number
  /** The brief revision it's based on. Unchanged by decision-authorized revisions (E3). */
  briefRevisionId: BriefRevisionId
  authorId: MemberId
  /** A short line for History. */
  summary: string
  fromDecisionRevisionId: DecisionRevisionId | null
  createdAt: ISODate
}

/**
 * The fields shared by every direction part that is retired instead of
 * edited: words, comparisons, direction lines and boundaries (3.4).
 * Both point to direction revisions of the same direction.
 */
export interface RevisionedPart {
  directionId: DirectionId
  /** The direction revision this part first appeared in. */
  addedInRevision: DirectionRevisionId
  /** The direction revision it stopped applying in. `null` while it still applies. */
  removedInRevision: DirectionRevisionId | null
}

export interface DirectionWord extends RevisionedPart {
  id: DirectionWordId
  word: string
  /** `brief`: the designer picked it from the brief. `added`: added by either person. */
  source: 'brief' | 'added'
  addedBy: MemberId
  createdAt: ISODate
}

/** One side of an A/B comparison. */
export interface ComparisonOption {
  /** Where the uploaded image is. There's no stock library (3.4). */
  imageUrl: string
  name: string
  description: string
}

/**
 * An A/B pair made by the designer. Belongs to one word (Q1). Never edited
 * in place: any change retires it and adds a new comparison (C4).
 */
export interface Comparison extends RevisionedPart {
  id: ComparisonId
  wordId: DirectionWordId
  optionA: ComparisonOption
  optionB: ComparisonOption
  createdAt: ISODate
}

/**
 * One member's pick on one comparison. Changeable until the other member
 * has also picked, then final (R3). `words` is required for "neither".
 */
export type Pick = PickBase & (
  | { choice: 'a' | 'b'; words: string | null }
  | { choice: 'neither'; words: string }
)

interface PickBase {
  id: PickId
  comparisonId: ComparisonId
  memberId: MemberId
  createdAt: ISODate
}

export type PickChoice = Pick['choice']

/**
 * The settled meaning of a revealed comparison. At most one line per
 * comparison applies at a time; editing retires it and adds a new one.
 */
export interface DirectionLine extends RevisionedPart {
  id: DirectionLineId
  comparisonId: ComparisonId
  /** The shared phrase, or the client's reading when the picks differed. */
  phrase: string
  /** The designer's reading, only when the picks differed. */
  designerReading: string | null
  writtenBy: MemberId
  /** Who confirmed a shared phrase. `null` until confirmed, or when the picks differed. */
  confirmedBy: MemberId | null
  createdAt: ISODate
}

export interface Boundary extends RevisionedPart {
  id: BoundaryId
  want: string
  avoid: string
  createdAt: ISODate
}

/** Supporting material. No revision fields: editing one voids nothing (A3). */
export interface Reference {
  id: ReferenceId
  directionId: DirectionId
  title: string
  /** Hex colours. */
  swatches: string[]
  note: string
  createdAt: ISODate
}

/* Artwork (used by versions and concepts) --------------------------- */

/**
 * How a piece of work is drawn in the demo: the CSS-built wordmark carried
 * over from the original prototype (today's `art`). Phase 2 adds uploads.
 */
export interface Artwork {
  bg?: string
  fg?: string
  accent?: string
  track?: number
  italic?: boolean
  rope?: boolean
  sub?: string
}

/* 3.5 Concept exploration and Concept ------------------------------- */

export interface ConceptExploration {
  id: ConceptExplorationId
  projectId: ProjectId
  /** Shown as "Exploration 1". */
  num: number
  title: string | null
  createdAt: ISODate
}

/** Its status (Developed, Explored, Exploring) is worked out, never stored. */
export interface Concept {
  id: ConceptId
  explorationId: ConceptExplorationId
  title: string
  summary: string
  artwork: Artwork
  /** Set when a designer's reading from the direction is shown as a concept. */
  fromComparisonId: ComparisonId | null
  createdAt: ISODate
}

/* 3.6 Deliverable --------------------------------------------------- */

export interface Deliverable {
  id: DeliverableId
  projectId: ProjectId
  name: string
  description: string
  /** Order on the page. */
  position: number
  /** Chosen by the designer. Must be a sent version of this deliverable (C1). */
  currentVersionId: VersionId | null
  createdAt: ISODate
}

/* 3.7 Version ------------------------------------------------------- */

/** Its review state (Draft, In review, Approved, Changes requested) is worked out. */
export interface Version {
  id: VersionId
  deliverableId: DeliverableId
  /** Numbered per deliverable: V01, V02. */
  num: number
  title: string
  summary: string
  artwork: Artwork
  /** The exact decision revision that authorized it (C5). `null` for a first version not made from a decision. */
  madeFromDecisionRevisionId: DecisionRevisionId | null
  /** Set once when sent for review, never cleared. `null` for a draft. */
  sentAt: ISODate | null
  createdAt: ISODate
}

/* 3.8 Review outcome ------------------------------------------------ */

/**
 * How a version's review ends. At most one per version. An `approved`
 * outcome is the approval record (Q12, C3). A `changes_requested` outcome
 * always points to the feedback item holding the client's note.
 */
export type ReviewOutcome = ReviewOutcomeBase & (
  | { outcome: 'approved'; noteFeedbackId: null }
  | { outcome: 'changes_requested'; noteFeedbackId: FeedbackId }
)

interface ReviewOutcomeBase {
  id: ReviewOutcomeId
  versionId: VersionId
  /** The client member. */
  memberId: MemberId
  at: ISODate
}

export type ReviewOutcomeKind = ReviewOutcome['outcome']

/* 3.9 Feedback ------------------------------------------------------ */

/** Written only by the client (Q4). Its stage is worked out (5.1). */
export interface Feedback {
  id: FeedbackId
  versionId: VersionId
  /** The client member. */
  authorId: MemberId
  /** Where the pin sits ("Wordmark", "Brass detail"). */
  area: string
  text: string
  /** The exact direction word record it refers to, if any. */
  directionWordId: DirectionWordId | null
  /** When the client relays someone else's words. */
  onBehalfOf: string | null
  createdAt: ISODate
}

/* 3.10 Reply -------------------------------------------------------- */

/**
 * A flat reply on a feedback item or a decision. Exactly one of
 * `feedbackId` and `decisionId` is filled (3.10). A reply on a decision
 * belongs to the decision, not to one revision.
 */
export type Reply = ReplyBase & (
  | { feedbackId: FeedbackId; decisionId: null }
  | { feedbackId: null; decisionId: DecisionId }
)

interface ReplyBase {
  id: ReplyId
  authorId: MemberId
  text: string
  createdAt: ISODate
}

/* 3.11 Small fix and Reopening ------------------------------------- */

/**
 * The designer resolving feedback without a decision. The version must be
 * a sent, later version of the feedback's own deliverable (C2, A4).
 */
export interface SmallFix {
  id: SmallFixId
  feedbackId: FeedbackId
  versionId: VersionId
  note: string
  /** The designer member. */
  memberId: MemberId
  at: ISODate
}

/** The client reopening resolved feedback. Starts a new cycle (Q6). */
export interface Reopening {
  id: ReopeningId
  feedbackId: FeedbackId
  /** The reply holding the client's note. */
  replyId: ReplyId
  /** The client member. */
  memberId: MemberId
  at: ISODate
}

/* 3.12 Agreement round and Agreement ------------------------------- */

export type VoidReason = 'needs_discussion' | 'edited'

/**
 * A round is about one exact revision of a direction or a decision.
 * Exactly one pair is filled (3.12). The void fields are either all empty
 * (the round still counts) or all set (it stopped counting).
 */
export type AgreementRound = AgreementRoundBase & RoundSubject & RoundVoid

interface AgreementRoundBase {
  id: AgreementRoundId
  /** 1, 2, 3 for this direction or decision. */
  num: number
  createdAt: ISODate
}

type RoundSubject =
  | {
      directionId: DirectionId
      directionRevisionId: DirectionRevisionId
      decisionId: null
      decisionRevisionId: null
    }
  | {
      directionId: null
      directionRevisionId: null
      decisionId: DecisionId
      decisionRevisionId: DecisionRevisionId
    }

type RoundVoid =
  | { voidedAt: null; voidedReason: null; voidedBy: null }
  | { voidedAt: ISODate; voidedReason: VoidReason; voidedBy: MemberId }

/** One member's agreement in one round. Never edited or deleted. */
export interface Agreement {
  id: AgreementId
  roundId: AgreementRoundId
  memberId: MemberId
  agreedAt: ISODate
}

/* 3.13 Decision and Decision revision ------------------------------ */

/** What stays fixed for a decision's whole life. Content lives in its revisions. */
export interface Decision {
  id: DecisionId
  projectId: ProjectId
  /** Decision 01, 02 (per project). */
  num: number
  /** Presentational: editing it creates no revision (A1). */
  title: string
  proposedBy: MemberId
  /** Set when it started from a call note. The only place this link is stored. */
  fromCallNoteId: CallNoteId | null
  createdAt: ISODate
}

/**
 * One version of a decision's content. Revision 1 is the decision as first
 * proposed; the current one is the highest-numbered. Never edited.
 * Whether it's ordinary, mixed or direction-only is worked out from
 * `changesDirection` and its deliverables (see `DecisionKind`).
 */
export interface DecisionRevision {
  id: DecisionRevisionId
  decisionId: DecisionId
  num: number
  statement: string
  changes: string[]
  stays: string[]
  why: string
  /** Set when the decision develops a concept. Requires at least one deliverable (F2). */
  conceptId: ConceptId | null
  changesDirection: boolean
  authorId: MemberId
  createdAt: ISODate
}

/** A feedback source of one decision revision. Each revision has its own complete list. */
export interface RevisionSource {
  decisionRevisionId: DecisionRevisionId
  feedbackId: FeedbackId
}

/** A deliverable named by one decision revision. */
export interface RevisionDeliverable {
  decisionRevisionId: DecisionRevisionId
  deliverableId: DeliverableId
}

/* 3.14 Call note ---------------------------------------------------- */

export interface CallNote {
  id: CallNoteId
  projectId: ProjectId
  authorId: MemberId
  /** What was understood on the call. */
  text: string
  callDate: ISODate
  createdAt: ISODate
}

/* 3.15 Event (history) --------------------------------------------- */

/**
 * The kinds of line History can show. The model lists examples; the rest
 * name the other actions the model describes. Events are history only:
 * no state is ever worked out from them.
 */
export type EventKind =
  | 'project.created'
  | 'project.archived'
  | 'brief.revised'
  | 'direction.revised'
  | 'direction.changed_by_decision'
  | 'reference.added'
  | 'reference.edited'
  | 'reference.removed'
  | 'pick.made'
  | 'pick.changed'
  | 'comparison.revealed'
  | 'round.agreed'
  | 'round.voided'
  | 'exploration.created'
  | 'concept.added'
  | 'concept.edited'
  | 'deliverable.added'
  | 'deliverable.edited'
  | 'version.created'
  | 'version.sent'
  | 'version.set_current'
  | 'review.approved'
  | 'review.changes_requested'
  | 'feedback.added'
  | 'feedback.reopened'
  | 'feedback.small_fix'
  | 'reply.added'
  | 'decision.proposed'
  | 'decision.revised'
  | 'decision.title_changed'
  | 'decision.needs_discussion'
  | 'call_note.added'

/** The kind of record an event is about. A loose link, for display only (3.15). */
export type EventSubjectType =
  | 'project'
  | 'brief_revision'
  | 'direction'
  | 'direction_revision'
  | 'reference'
  | 'comparison'
  | 'pick'
  | 'agreement_round'
  | 'concept_exploration'
  | 'concept'
  | 'deliverable'
  | 'version'
  | 'review_outcome'
  | 'feedback'
  | 'reply'
  | 'small_fix'
  | 'reopening'
  | 'decision'
  | 'decision_revision'
  | 'call_note'

export interface HistoryEvent {
  id: EventId
  projectId: ProjectId
  actorId: MemberId
  kind: EventKind
  subjectType: EventSubjectType
  subjectId: string
  /** The line shown in History. */
  summary: string
  createdAt: ISODate
}

/* ------------------------------------------------------------------ */
/* 3. Demo state (section 6)                                           */
/* ------------------------------------------------------------------ */

/**
 * Everything the demo saves in the browser, under `mysa-demo-v2`.
 * Flat lists, one per record type, linked by ids: the same shape as the
 * Phase 2 database tables.
 */
export interface DemoState {
  /** Whose eyes the demo shows. A viewing aid, not access control. */
  viewAs: Role
  people: Person[]
  projects: Project[]
  members: Member[]
  briefRevisions: BriefRevision[]
  directions: Direction[]
  directionRevisions: DirectionRevision[]
  directionWords: DirectionWord[]
  comparisons: Comparison[]
  picks: Pick[]
  directionLines: DirectionLine[]
  boundaries: Boundary[]
  references: Reference[]
  conceptExplorations: ConceptExploration[]
  concepts: Concept[]
  deliverables: Deliverable[]
  versions: Version[]
  reviewOutcomes: ReviewOutcome[]
  feedback: Feedback[]
  replies: Reply[]
  smallFixes: SmallFix[]
  reopenings: Reopening[]
  decisions: Decision[]
  decisionRevisions: DecisionRevision[]
  revisionSources: RevisionSource[]
  revisionDeliverables: RevisionDeliverable[]
  agreementRounds: AgreementRound[]
  agreements: Agreement[]
  callNotes: CallNote[]
  events: HistoryEvent[]
}

/* ------------------------------------------------------------------ */
/* 4. Derived values (worked out, never stored)                        */
/* ------------------------------------------------------------------ */

/*
 * None of these appear in DemoState. They're the answers the helpers in
 * lib.ts will calculate from the stored records (section 6 helper list).
 */

/** 3.7: from `sentAt` and the review outcome. */
export type ReviewState = 'draft' | 'in_review' | 'approved' | 'changes_requested'

/** 3.12: from the decision's agreement rounds. */
export type DecisionStatus = 'proposed' | 'agreed' | 'needs_discussion'

/** 3.12: from the direction's agreement rounds. */
export type DirectionStatus = 'exploring' | 'agreed'

/** 3.13: from `changesDirection` and the number of named deliverables. */
export type DecisionKind = 'ordinary' | 'mixed' | 'direction_only'

/** 5.1: the five-step calculation. */
export type FeedbackStage = 'received' | 'responded' | 'in_decision' | 'resolved'

/** 3.5: within the concept's exploration. */
export type ConceptStatus = 'exploring' | 'developed' | 'explored'

/**
 * 5.1: what resolved, or resolves, a feedback item for one decision:
 * a sent version (ordinary and mixed) or an applied direction revision
 * (direction-only). `at` is when it happened.
 */
export type ResolvingEvent =
  | { kind: 'version'; versionId: VersionId; at: ISODate }
  | { kind: 'direction_revision'; directionRevisionId: DirectionRevisionId; at: ISODate }

/** 5.1: what a Resolved feedback item was resolved by, in its current cycle. */
export type Resolution =
  | { by: 'small_fix'; smallFixId: SmallFixId; at: ISODate }
  | { by: 'decision'; decisionId: DecisionId; event: ResolvingEvent }

/** 3.4 (D3): which agreement covers a direction revision. */
export type DirectionCoverage =
  | { by: 'direction_round'; roundId: AgreementRoundId }
  | { by: 'decision_round'; roundId: AgreementRoundId; decisionRevisionId: DecisionRevisionId }
  | { by: 'none' }

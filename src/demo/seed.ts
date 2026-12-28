import type { DemoState, DirectionWordId, ProjectId, AgreementRoundId } from './types'

/**
 * The demo content: Fenwick House and Lumen Ceramics.
 *
 * Migrated in Task 2, Stage B (10 Dec 2026) from the earlier demo's nested
 * shape into the flat lists of the approved data model (docs/data-model.md,
 * revision 8). All wording, ids and recorded dates come from the earlier
 * demo (originally app.js, seedState). Nothing here is new content.
 *
 * Where the earlier demo didn't record something the new model needs, a
 * migration default is used. Each one is marked "Migration default" below.
 * These are planned values, not recovered history. The full list is in
 * Mysa_LEARN.md, Task 2, Stage B.
 *
 * Intentionally empty until later tasks: comparisons, picks and direction
 * lines (Task 9), concept explorations and concepts (Task 8), call notes
 * (Task 10), small fixes and reopenings (Task 5).
 */

/* ------------------------------------------------------------------ */
/* Original direction wording, kept outside DemoState                  */
/* ------------------------------------------------------------------ */

/**
 * The label shown above the legacy wording, for all four entries.
 */
export const LEGACY_DIRECTION_WORDING_LABEL = 'Original direction wording, preserved from the earlier demo'

/**
 * The four phrases from the earlier demo, word for word.
 *
 * They are NOT direction lines: in the model, a direction line comes from a
 * comparison with picks, and these phrases were written before comparisons
 * existed. They are not part of direction revision 1 either. They're kept
 * here, outside DemoState, until Task 9 decides how they're kept for good.
 * No current helper reads this.
 */
export const LEGACY_DIRECTION_WORDING: ReadonlyArray<{
  projectId: ProjectId
  directionWordId: DirectionWordId
  word: string
  phrase: string
}> = [
  { projectId: 'fenwick', directionWordId: 'fenwick-word-warm', word: 'Warm', phrase: 'Warm through material, not nostalgia.' },
  { projectId: 'fenwick', directionWordId: 'fenwick-word-considered', word: 'Considered', phrase: 'Considered through restraint and good paper.' },
  { projectId: 'fenwick', directionWordId: 'fenwick-word-coastal', word: 'Coastal', phrase: 'Coastal in light and colour, never anchors and rope.' },
  { projectId: 'lumen', directionWordId: 'lumen-word-careful', word: 'Careful', phrase: 'Careful in the folding, not in decoration.' },
]

/**
 * What Fenwick's original agreement covered. Fenwick House only: it belongs
 * to Fenwick's direction agreement (round 1, 9 and 10 Sep 2026). It is not
 * a general note for every legacy entry, and it never applies to Lumen,
 * whose direction was never agreed.
 */
export const FENWICK_LEGACY_AGREEMENT_NOTE: {
  projectId: ProjectId
  roundId: AgreementRoundId
  text: string
} = {
  projectId: 'fenwick',
  roundId: 'fenwick-direction-round-1',
  text: "Agreed by Ravi and Clara on 9 and 10 Sep 2026. This agreement also covered the original direction wording below, which this revision doesn't hold.",
}

/* ------------------------------------------------------------------ */
/* The demo state                                                      */
/* ------------------------------------------------------------------ */

export function seedState(): DemoState {
  return {
    viewAs: 'designer',

    /* Migration default: people and members are dated to their project's creation date. */
    people: [
      { id: 'ravi', name: 'Ravi Menon', createdAt: '2026-09-02' },
      { id: 'clara', name: 'Clara Holt', createdAt: '2026-09-02' },
      { id: 'iris', name: 'Iris Okafor', createdAt: '2026-10-12' },
    ],

    projects: [
      { id: 'fenwick', name: 'Fenwick House', type: 'Brand identity', meetLink: null, archivedAt: null, createdAt: '2026-09-02' },
      { id: 'lumen', name: 'Lumen Ceramics', type: 'Packaging', meetLink: null, archivedAt: null, createdAt: '2026-10-12' },
    ],

    members: [
      { id: 'fenwick-ravi', projectId: 'fenwick', personId: 'ravi', role: 'designer', createdAt: '2026-09-02' },
      { id: 'fenwick-clara', projectId: 'fenwick', personId: 'clara', role: 'client', createdAt: '2026-09-02' },
      { id: 'lumen-ravi', projectId: 'lumen', personId: 'ravi', role: 'designer', createdAt: '2026-10-12' },
      { id: 'lumen-iris', projectId: 'lumen', personId: 'iris', role: 'client', createdAt: '2026-10-12' },
    ],

    /* The earlier demo's "intent" is each project's original brief. Migration default: dated to the project's creation date. */
    briefRevisions: [
      { id: 'fenwick-brief-1', projectId: 'fenwick', num: 1, authorId: 'fenwick-clara', createdAt: '2026-09-02',
        text: "We're reopening my grandmother's guesthouse by the harbour. It should feel warm, but not rustic. Considered, but not a boutique-hotel cliché." },
      { id: 'lumen-brief-1', projectId: 'lumen', num: 1, authorId: 'lumen-iris', createdAt: '2026-10-12',
        text: 'Our cups are thrown by hand in a small studio. The boxes should feel as careful as the clay, and still survive the post.' },
    ],

    /* Migration default: directions, their revision 1, words, boundaries and references are dated to the project's creation date. */
    directions: [
      { id: 'fenwick-direction', projectId: 'fenwick', createdAt: '2026-09-02' },
      { id: 'lumen-direction', projectId: 'lumen', createdAt: '2026-10-12' },
    ],

    /* Migration default: authored by Ravi (approved Q1). Revision 1 holds the words and boundaries only, never the legacy phrases. */
    directionRevisions: [
      { id: 'fenwick-direction-r1', directionId: 'fenwick-direction', num: 1, briefRevisionId: 'fenwick-brief-1', authorId: 'fenwick-ravi',
        summary: 'Started the direction from the brief.', fromDecisionRevisionId: null, createdAt: '2026-09-02' },
      { id: 'lumen-direction-r1', directionId: 'lumen-direction', num: 1, briefRevisionId: 'lumen-brief-1', authorId: 'lumen-ravi',
        summary: 'Started the direction from the brief.', fromDecisionRevisionId: null, createdAt: '2026-10-12' },
    ],

    /*
     * Source follows approved Q2: `brief` if the word appears in the brief, `added` otherwise.
     * Brief words are picked by the designer, so Ravi. Migration default: Coastal added by Ravi
     * (who added it isn't recorded).
     */
    directionWords: [
      { id: 'fenwick-word-warm', directionId: 'fenwick-direction', addedInRevision: 'fenwick-direction-r1', removedInRevision: null,
        word: 'Warm', source: 'brief', addedBy: 'fenwick-ravi', createdAt: '2026-09-02' },
      { id: 'fenwick-word-considered', directionId: 'fenwick-direction', addedInRevision: 'fenwick-direction-r1', removedInRevision: null,
        word: 'Considered', source: 'brief', addedBy: 'fenwick-ravi', createdAt: '2026-09-02' },
      { id: 'fenwick-word-coastal', directionId: 'fenwick-direction', addedInRevision: 'fenwick-direction-r1', removedInRevision: null,
        word: 'Coastal', source: 'added', addedBy: 'fenwick-ravi', createdAt: '2026-09-02' },
      { id: 'lumen-word-careful', directionId: 'lumen-direction', addedInRevision: 'lumen-direction-r1', removedInRevision: null,
        word: 'Careful', source: 'brief', addedBy: 'lumen-ravi', createdAt: '2026-10-12' },
    ],

    /* Deferred to Task 9. Nothing invented for the earlier demo's phrases (see LEGACY_DIRECTION_WORDING). */
    comparisons: [],
    picks: [],
    directionLines: [],

    boundaries: [
      { id: 'fenwick-boundary-1', directionId: 'fenwick-direction', addedInRevision: 'fenwick-direction-r1', removedInRevision: null,
        want: 'Oyster, brass and deep sea-green.', avoid: 'Nautical clichés.', createdAt: '2026-09-02' },
      { id: 'fenwick-boundary-2', directionId: 'fenwick-direction', addedInRevision: 'fenwick-direction-r1', removedInRevision: null,
        want: 'Type that feels made to last.', avoid: 'Script that reads like a wedding invite.', createdAt: '2026-09-02' },
    ],

    references: [
      { id: 'fenwick-reference-1', directionId: 'fenwick-direction', title: 'Harbour at 7am', swatches: ['#E8E1D3', '#9DB0AE', '#5E7570'],
        note: 'The light we want: pale, slightly grey, not postcard blue.', createdAt: '2026-09-02' },
      { id: 'fenwick-reference-2', directionId: 'fenwick-direction', title: 'Brass room numbers', swatches: ['#B08A4A', '#23392F'],
        note: 'Small, solid, made to last. Detail over decoration.', createdAt: '2026-09-02' },
      { id: 'fenwick-reference-3', directionId: 'fenwick-direction', title: 'Linen and limewash', swatches: ['#F1ECE2', '#D9CFBF'],
        note: 'Texture the eye can feel.', createdAt: '2026-09-02' },
    ],

    /* Deferred to Task 8. */
    conceptExplorations: [],
    concepts: [],

    /*
     * Migration defaults: the description is empty (approved Q5, no wording invented),
     * it's dated to the project's creation date, and V03 is the current version.
     */
    deliverables: [
      { id: 'wordmark', projectId: 'fenwick', name: 'Wordmark', description: '', position: 1, currentVersionId: 'v3', createdAt: '2026-09-02' },
    ],

    /* Ids, titles, summaries, artwork and dates as recorded. V02 and V03 point to the exact decision revision that authorized them. */
    versions: [
      { id: 'v1', deliverableId: 'wordmark', num: 1, title: 'Harbour serif, first concept', summary: 'Serif wordmark with a rope-line monogram.',
        madeFromDecisionRevisionId: null, sentAt: '2026-09-14', createdAt: '2026-09-14',
        artwork: { bg: '#E8E1D3', fg: '#23392F', accent: '#5E7570', track: 0, italic: true, rope: true, sub: 'Guesthouse · Whitstable' } },
      { id: 'v2', deliverableId: 'wordmark', num: 2, title: 'Wordmark without the monogram', summary: 'Rope monogram removed. A single brass rule carries the detail.',
        madeFromDecisionRevisionId: 'd1-r1', sentAt: '2026-09-23', createdAt: '2026-09-22',
        artwork: { bg: '#23392F', fg: '#E8E1D3', accent: '#B08A4A', track: 0.01, italic: false, rope: false, sub: 'Whitstable · Est. 1931' } },
      { id: 'v3', deliverableId: 'wordmark', num: 3, title: 'Wordmark with more air', summary: 'Letter spacing opened up. Everything else held.',
        madeFromDecisionRevisionId: 'd2-r1', sentAt: '2026-10-03', createdAt: '2026-10-02',
        artwork: { bg: '#23392F', fg: '#E8E1D3', accent: '#B08A4A', track: 0.07, italic: false, rope: false, sub: 'Whitstable · Est. 1931' } },
    ],

    /*
     * Migration interpretation (approved Q4): the earlier "changes requested" status, with the
     * client's note on that version. Migration default: dated to the linked note's date.
     * V03 has no outcome, so it's in review.
     */
    reviewOutcomes: [
      { id: 'v1-outcome', versionId: 'v1', memberId: 'fenwick-clara', at: '2026-09-15', outcome: 'changes_requested', noteFeedbackId: 'f1' },
      { id: 'v2-outcome', versionId: 'v2', memberId: 'fenwick-clara', at: '2026-09-25', outcome: 'changes_requested', noteFeedbackId: 'f3' },
    ],

    /* Client feedback only. Ids, areas, text and dates as recorded. The old word link now points to the exact word record. */
    feedback: [
      { id: 'f1', versionId: 'v1', authorId: 'fenwick-clara', area: 'Monogram', text: 'The rope monogram reads like a seafood restaurant.',
        directionWordId: 'fenwick-word-coastal', onBehalfOf: null, createdAt: '2026-09-15' },
      { id: 'f3', versionId: 'v2', authorId: 'fenwick-clara', area: 'Wordmark', text: "Closer. The name feels a little tight, like it's holding its breath.",
        directionWordId: 'fenwick-word-considered', onBehalfOf: null, createdAt: '2026-09-25' },
      { id: 'f4', versionId: 'v3', authorId: 'fenwick-clara', area: 'Brass detail', text: 'I like the brass. Could the room-number style carry into signage?',
        directionWordId: 'fenwick-word-considered', onBehalfOf: null, createdAt: '2026-10-04' },
    ],

    /*
     * f2 was Ravi's designer note on V01. Feedback is client-only in the model, so it becomes a
     * reply on Clara's f1. Its pin area was "Monogram" (the same as f1); replies have no area.
     */
    replies: [
      { id: 'f2', feedbackId: 'f1', decisionId: null, authorId: 'fenwick-ravi',
        text: 'Agreed. It leans on the theme instead of the place. I would drop it.', createdAt: '2026-09-15' },
    ],

    /* Deferred to Task 5. */
    smallFixes: [],
    reopenings: [],

    /* Proposed by Ravi (approved Q7: the earlier demo only let the designer record decisions). */
    decisions: [
      { id: 'd1', projectId: 'fenwick', num: 1, title: 'Remove the nautical monogram', proposedBy: 'fenwick-ravi', fromCallNoteId: null, createdAt: '2026-09-16' },
      { id: 'd2', projectId: 'fenwick', num: 2, title: 'Give the wordmark more air', proposedBy: 'fenwick-ravi', fromCallNoteId: null, createdAt: '2026-09-27' },
    ],

    /* Revision 1 holds each decision's recorded content. Migration default: dated to the decision's own date. */
    decisionRevisions: [
      { id: 'd1-r1', decisionId: 'd1', num: 1,
        statement: 'Drop the rope monogram and let the wordmark carry the identity, with brass as the only detail.',
        changes: ['Remove the rope monogram', 'Introduce a single brass rule'],
        stays: ['Serif wordmark', 'Oyster and sea-green palette'],
        why: 'The monogram pulled the brand toward a theme restaurant, against "Coastal, never anchors and rope."',
        conceptId: null, changesDirection: false, authorId: 'fenwick-ravi', createdAt: '2026-09-16' },
      { id: 'd2-r1', decisionId: 'd2', num: 1,
        statement: 'Open the letter spacing so the name feels calm and generous, without changing the typeface.',
        changes: ['Wider letter spacing on the wordmark'],
        stays: ['The serif typeface', 'Brass rule and palette', 'Overall layout'],
        why: 'Clara felt the name was holding its breath. More space reads as considered, not tight.',
        conceptId: null, changesDirection: false, authorId: 'fenwick-ravi', createdAt: '2026-09-27' },
    ],

    /* The earlier d1 also listed f2. f2 is now a reply, and replies can't be sources, so d1 lists f1 only. */
    revisionSources: [
      { decisionRevisionId: 'd1-r1', feedbackId: 'f1' },
      { decisionRevisionId: 'd2-r1', feedbackId: 'f3' },
    ],

    revisionDeliverables: [
      { decisionRevisionId: 'd1-r1', deliverableId: 'wordmark' },
      { decisionRevisionId: 'd2-r1', deliverableId: 'wordmark' },
    ],

    /*
     * Fenwick's original agreement stays on direction revision 1 with its recorded dates.
     * It also covered the legacy phrases, which revision 1 doesn't hold (see
     * FENWICK_LEGACY_AGREEMENT_NOTE). Lumen's round has no agreements: still exploring.
     * Migration default: direction rounds are dated to the project's creation date,
     * decision rounds to the decision's own date.
     */
    agreementRounds: [
      { id: 'fenwick-direction-round-1', num: 1, createdAt: '2026-09-02',
        directionId: 'fenwick-direction', directionRevisionId: 'fenwick-direction-r1', decisionId: null, decisionRevisionId: null,
        voidedAt: null, voidedReason: null, voidedBy: null },
      { id: 'lumen-direction-round-1', num: 1, createdAt: '2026-10-12',
        directionId: 'lumen-direction', directionRevisionId: 'lumen-direction-r1', decisionId: null, decisionRevisionId: null,
        voidedAt: null, voidedReason: null, voidedBy: null },
      { id: 'd1-round-1', num: 1, createdAt: '2026-09-16',
        directionId: null, directionRevisionId: null, decisionId: 'd1', decisionRevisionId: 'd1-r1',
        voidedAt: null, voidedReason: null, voidedBy: null },
      { id: 'd2-round-1', num: 1, createdAt: '2026-09-27',
        directionId: null, directionRevisionId: null, decisionId: 'd2', decisionRevisionId: 'd2-r1',
        voidedAt: null, voidedReason: null, voidedBy: null },
    ],

    /* All agreement dates as recorded. */
    agreements: [
      { id: 'fenwick-direction-agree-ravi', roundId: 'fenwick-direction-round-1', memberId: 'fenwick-ravi', agreedAt: '2026-09-09' },
      { id: 'fenwick-direction-agree-clara', roundId: 'fenwick-direction-round-1', memberId: 'fenwick-clara', agreedAt: '2026-09-10' },
      { id: 'd1-agree-ravi', roundId: 'd1-round-1', memberId: 'fenwick-ravi', agreedAt: '2026-09-17' },
      { id: 'd1-agree-clara', roundId: 'd1-round-1', memberId: 'fenwick-clara', agreedAt: '2026-09-18' },
      { id: 'd2-agree-ravi', roundId: 'd2-round-1', memberId: 'fenwick-ravi', agreedAt: '2026-09-28' },
      { id: 'd2-agree-clara', roundId: 'd2-round-1', memberId: 'fenwick-clara', agreedAt: '2026-09-29' },
    ],

    /* Deferred to Task 10. */
    callNotes: [],

    /*
     * 15 History events, in date order. 7 are recorded in the earlier demo's data.
     * 8 are reconstructed from recorded dates and the earlier demo's permissions
     * (marked "Reconstructed"): 3 versions created, 3 versions sent and 2 decisions
     * proposed. Left out: project started, brief written, review outcomes, undated
     * direction items and V03 set as current. (The earlier demo showed 16 lines
     * only because it included "project started".)
     */
    events: [
      { id: 'e01', projectId: 'fenwick', actorId: 'fenwick-clara', kind: 'round.agreed', subjectType: 'agreement_round', subjectId: 'fenwick-direction-round-1',
        summary: 'Creative direction agreed by both.', createdAt: '2026-09-10' },
      /* Reconstructed */
      { id: 'e02', projectId: 'fenwick', actorId: 'fenwick-ravi', kind: 'version.created', subjectType: 'version', subjectId: 'v1',
        summary: 'Harbour serif, first concept.', createdAt: '2026-09-14' },
      /* Reconstructed */
      { id: 'e03', projectId: 'fenwick', actorId: 'fenwick-ravi', kind: 'version.sent', subjectType: 'version', subjectId: 'v1',
        summary: 'Sent to Clara Holt for review.', createdAt: '2026-09-14' },
      { id: 'e04', projectId: 'fenwick', actorId: 'fenwick-clara', kind: 'feedback.added', subjectType: 'feedback', subjectId: 'f1',
        summary: 'Clara on monogram in V01: “The rope monogram reads like a seafood restaurant.”', createdAt: '2026-09-15' },
      { id: 'e05', projectId: 'fenwick', actorId: 'fenwick-ravi', kind: 'reply.added', subjectType: 'reply', subjectId: 'f2',
        summary: 'Ravi on monogram in V01: “Agreed. It leans on the theme instead of the place. I would drop it.”', createdAt: '2026-09-15' },
      /* Reconstructed */
      { id: 'e06', projectId: 'fenwick', actorId: 'fenwick-ravi', kind: 'decision.proposed', subjectType: 'decision', subjectId: 'd1',
        summary: 'Proposed: Remove the nautical monogram.', createdAt: '2026-09-16' },
      { id: 'e07', projectId: 'fenwick', actorId: 'fenwick-clara', kind: 'round.agreed', subjectType: 'agreement_round', subjectId: 'd1-round-1',
        summary: 'Agreed by both.', createdAt: '2026-09-18' },
      /* Reconstructed */
      { id: 'e08', projectId: 'fenwick', actorId: 'fenwick-ravi', kind: 'version.created', subjectType: 'version', subjectId: 'v2',
        summary: 'Wordmark without the monogram, made from Decision 01.', createdAt: '2026-09-22' },
      /* Reconstructed */
      { id: 'e09', projectId: 'fenwick', actorId: 'fenwick-ravi', kind: 'version.sent', subjectType: 'version', subjectId: 'v2',
        summary: 'Sent to Clara Holt for review.', createdAt: '2026-09-23' },
      { id: 'e10', projectId: 'fenwick', actorId: 'fenwick-clara', kind: 'feedback.added', subjectType: 'feedback', subjectId: 'f3',
        summary: "Clara on wordmark in V02: “Closer. The name feels a little tight, like it's holding its breath.”", createdAt: '2026-09-25' },
      /* Reconstructed */
      { id: 'e11', projectId: 'fenwick', actorId: 'fenwick-ravi', kind: 'decision.proposed', subjectType: 'decision', subjectId: 'd2',
        summary: 'Proposed: Give the wordmark more air.', createdAt: '2026-09-27' },
      { id: 'e12', projectId: 'fenwick', actorId: 'fenwick-clara', kind: 'round.agreed', subjectType: 'agreement_round', subjectId: 'd2-round-1',
        summary: 'Agreed by both.', createdAt: '2026-09-29' },
      /* Reconstructed */
      { id: 'e13', projectId: 'fenwick', actorId: 'fenwick-ravi', kind: 'version.created', subjectType: 'version', subjectId: 'v3',
        summary: 'Wordmark with more air, made from Decision 02.', createdAt: '2026-10-02' },
      /* Reconstructed */
      { id: 'e14', projectId: 'fenwick', actorId: 'fenwick-ravi', kind: 'version.sent', subjectType: 'version', subjectId: 'v3',
        summary: 'Sent to Clara Holt for review.', createdAt: '2026-10-03' },
      { id: 'e15', projectId: 'fenwick', actorId: 'fenwick-clara', kind: 'feedback.added', subjectType: 'feedback', subjectId: 'f4',
        summary: 'Clara on brass detail in V03: “I like the brass. Could the room-number style carry into signage?”', createdAt: '2026-10-04' },
    ],
  }
}

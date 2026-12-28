# Mysa data model (proposal for review, revision 9)

Status: **Proposed. Not implemented.** Nothing in the app has changed. This is Task 1 of Phase 1. It needs Shravani's review and approval before Task 2 changes `src/demo/types.ts` and the demo content.

- Revision 1 was written on 9 Dec 2026.
- Revision 2, also 9 Dec 2026, adds Shravani's answers to the twelve open questions and her seven structural clarifications.
- Revision 3, also 9 Dec 2026, adds her answers to R1 to R4 and rules C1 to C3.
- Revision 4, also 9 Dec 2026, adds her decisions on A1 to A5 and the concept-status fix (concept explorations).
- Revision 5, also 9 Dec 2026, adds comparison history, versions linked to the exact decision revision, and her decisions on D1 to D3.
- Revision 6, also 9 Dec 2026, adds her decisions on E1 to E5, a tie-breaker for the active approach, and the matching enforcement rules. A final review pass on the same day corrected this introduction, tightened two enforcement notes, and recorded one question found during the check (G1).
- Revision 7, also 9 Dec 2026, records her decision on G1, makes decision source lists explicitly revision-specific, rewrites the feedback-stage calculation so only current revisions count, and adds two adjacent rules (F1, F2).
- Revision 8, also 9 Dec 2026, finalises F1 (option B): feedback in several decisions stays In a decision while any of them is still open and hasn't resolved it. It also makes the stage order explicit everywhere and corrects the wording of source descriptions in 3.13.
- Revision 9 (this one), 18 Dec 2026, records Shravani's Batch 2a decisions D1 to D5 and the two-tabs decision. It changes rules and wording only: no record, field or event kind is added or removed.

Section 0 lists what changed in each revision.

Sources:
- section 11 ("Build foundation: implementation decisions") of the Mysa Product & Design Understanding doc
- Shravani's answers of 9 Dec 2026
- the current code in `src/demo/` (`types.ts`, `seed.ts`, `store.tsx`, `lib.ts` and the views)

How to read this document:

- **Existing** means what the demo does today.
- **Proposed** means the new structure.
- **Decided** means a product answer Shravani gave on 9 Dec. Section 8 lists them all.
- **Open** means a product question this document doesn't decide. Section 9 lists any that remain. As of revision 8 there are **none**: every product question raised so far is decided (section 8).

---

## 0. What changed

### From revision 8 to revision 9 (18 Dec 2026)

Shravani's decisions after the Task 3 audit. No structural change: every record, field and event kind stays as it was.

1. **Rule C1 narrowed (D1).** Only a sent **and approved** version can be set as current. A version in review or with changes requested can't. Any approved version can, including an older one. Changing the current version never changes which version is the latest approved. **Seed exception:** the Fenwick House seed stores V03, a version in review, as current. It predates this rule and is shown as stored; the rule governs the action of setting a current version.
2. **Latest approved (D2).** Every approved version keeps its Approved status. The most recently approved version (`approvedVersion`) is marked "Latest approved" on the Work page's version tab and margin only. Older approval history is never rewritten.
3. **Drafts in the client's History (D3, extends Q10).** The client doesn't see a version's creation until it has been sent. Once sent, its creation appears with its original date, followed by the sent event. The designer sees everything. Events are filtered for display, never removed.
4. **Versions made from a decision (D4).** A version made from a decision starts as an exact copy of the previous version's artwork. Decisions record changes as text, so the designer applies the agreed changes by editing the draft. The version's title is the decision's title, and its summary reads "Made from Decision NN. Changes: [what changes]. Stays: [what stays]." (an empty list is left out)
5. **Agreement in History (D5).** Only the shared agreement (`round.agreed`) appears in History, once, when both people have agreed. One person's agreement writes no event.
6. **Changes requested in History.** Requesting changes writes `review.changes_requested` (subject: the review outcome), then the note's `feedback.added`, in one save.
7. **Two tabs.** A known Phase 1 limitation, documented in section 6. No cross-tab sync in Phase 1.


### From revision 7 to revision 8

1. **F1 finalised (option B).** Several decisions can reference the same feedback item, and its stage takes **all** of its currently relevant decisions into account.
   - It stays **In a decision** while at least one currently relevant decision is Proposed or Agreed and has never resolved it.
   - It becomes **Resolved by decision** only once no such decision remains **and** at least one currently relevant decision has resolved it during the current cycle.

   In revision 7, the first decision to resolve an item resolved it outright, even while another decision was still open on it. That's no longer the case. See 4, 5.1, 7 and 8.
2. **Stage order made explicit.** The five checks in 5.1 are reordered so that "In a decision" is checked before "Resolved by decision":
   1. small fix
   2. In a decision
   3. Resolved by decision
   4. Responded
   5. Received

   Section 4, section 7 and section 8 now use the same order.
3. **Source wording in 3.13 corrected.** Sources are feedback items attached to versions, not versions:
   - Ordinary and mixed revisions take "Feedback attached to versions of the deliverables it names".
   - Direction-only revisions take "Feedback attached to versions of any deliverable in the same project".

   The rules themselves are unchanged.
4. **No new fields, records, relationships or product behaviour** beyond F1's precedence.

### From revision 6 to revision 7

1. **G1 decided: direction-only decisions resolve their sources when applied.** There are now three kinds of decision revision, each worked out from existing fields:
   - **Ordinary:** `changesDirection` false, one or more deliverables.
   - **Mixed:** `changesDirection` true, one or more deliverables.
   - **Direction-only:** `changesDirection` true, zero deliverables.

   How each kind takes sources and resolves them:
   - A **direction-only** revision may list feedback from any deliverable in the project. Its sources stay In a decision until the designer applies its direction change. Applying it resolves them, if the application happens during the feedback's current cycle.
   - **Ordinary and mixed** revisions keep the deliverable-based rules. Applying a mixed decision's direction change resolves nothing on its own.

   See 3.4, 3.9, 3.13, 4, 5.1, 5.3, 5.4, 6, 7, 8 and 10.
2. **Source lists are revision-specific.** Every decision revision holds its own complete source list. A new revision inherits nothing; any source that should stay must be listed again. Older revisions' lists are never changed or deleted. See 3.13 and 7.
3. **The feedback stage reads only current revisions.** 5.1 is rewritten, and only each decision's current revision affects the stage. Older revisions are kept for History and audit, but never change it.

   This corrects one behaviour from revision 4. That version said a feedback item dropped from a decision's sources goes to **Responded** even without a designer reply. It now falls back to Responded only if the designer replied in this cycle, and to Received otherwise. That's what you specified in Scenario B. Needs discussion still returns feedback to Responded, as section 11 of the Understanding doc requires, because the decision's current revision still lists it.
4. **Rule F1: feedback can be in several decisions at once.** There's no limit, and the stage calculation looks at every decision whose current revision lists the item. See 3.13, 4, 5.1 and 8.
5. **Rule F2: a revision with a `conceptId` must name at least one deliverable.** So a direction-only revision can't develop a concept. See 3.5, 3.13, 4, 7 and 8.
6. **No new fields or records** were needed. Everything above is worked out from revision sources, revision deliverables, versions, direction revisions, replies, small fixes and reopenings.

### Final review pass on revision 6 (9 Dec 2026)

This was a documentation and consistency pass. No product decision changed.

1. **Introduction corrected.** It used to say section 9 lists undecided questions. It now matches what section 9 actually holds.
2. **E3 enforcement wording.** Section 7 said "a check rule" compares a direction revision's brief with the previous revision's. A plain database check can only see one row at a time, so it can't do that. It now says the applying function does it, backed by a trigger: a rule that runs when the row is added and can look at the previous revision.
3. **E4 and decision sources.** Section 7 already required each source feedback item to be on a deliverable the same revision names, but 3.13 didn't say so. 3.13 now states it, and spells out what follows from E4: a revision that names no deliverables can have no sources.
4. **One open question recorded (G1).** It covers how feedback that leads to a direction-only change is linked and resolved. See section 9. It isn't decided here.

### From revision 5 to revision 6

1. **E1 decided: a decision becomes fixed in two cases.** It's permanently fixed once **either** a version has been made from one of its revisions, **or** a direction revision has been applied from one of its revisions. A fixed decision can't be edited (title included), revised, or marked Needs discussion. "Fixed" is worked out, never stored. See 3.12, 3.13, 4, 5.3, 6, 7 and 10.
2. **E2 decided: one direction change per decision revision.** A decision revision can authorize at most one direction revision. This is enforced by a uniqueness rule on `direction_revisions.from_decision_revision_id`. See 2, 3.4, 4 and 7.
3. **E3 decided: the brief stays locked.** A decision-authorized direction revision keeps the same `briefRevisionId` as the direction revision before it, so the brief can't be revised this way. See 3.3, 3.4, 4 and 7.
4. **E4 decided: deliverables can be zero for direction changes.**
   - An ordinary decision revision names **one or more** deliverables.
   - A revision with `changesDirection: true` names **zero or more**.

   See 2, 3.13, 4 and 7.
5. **E5 decided: closed explorations stay closed.** An exploration is closed permanently once any concept in it has **ever** been Developed, even if that development is later undone through Needs discussion. "Ever Developed" is worked out from the agreement-round history, which is never deleted. The product rule, the helper and the database check now all use this test. See 3.5, 4, 6 and 7.
6. **Active approach tie-breaker (rule C6).** If two developing decisions became Agreed at exactly the same moment, the decision with the **higher decision number** wins. Decision numbers are unique within a project, so the result is always the same. Nothing is stored. See 3.5, 4, 6 and 7.
7. **Section 9** no longer has open product questions. It keeps one implementation note.

### From revision 4 to revision 5

1. **Comparisons are never edited in place (rule C4).** In revision 4, sections 3.4 and 7 disagreed: options were editable before the first pick, yet changing them was a meaningful change. Now any change to a comparison retires it and adds a new one, with or without picks. That covers its options, its word, or what it's asking. The old comparison keeps its picks and its direction line. See 3.4, 4, 5.4, 7 and 10.
2. **Versions point to the exact decision revision (rule C5).** `madeFromDecisionId` is replaced by `madeFromDecisionRevisionId`. The parent decision is worked out through the revision. Section 3.7 explains why the decision link isn't also kept. See 2, 3.7, 3.13, 4, 5.1, 5.3, 6 and 7.
3. **D1 decided: concepts can return.** An Explored concept can return through a new decision. Both concepts may show Developed, each with its own decision. The **active approach** is the most recently developed one. It's worked out from agreement dates, not stored. See 3.5.
4. **D2 decided: explorations close.** Once a concept in an exploration has been developed, no new concepts can join that exploration; new ideas start a new one. See 3.5, 4, 7 and 10.
5. **D3 decided: decisions can change the locked direction.**
   - An agreed decision with `changesDirection` authorizes a change to the locked direction.
   - Applying it creates a new direction revision with `fromDecisionRevisionId`, which links to the exact decision revision that authorized it.
   - No new direction round is needed, and the direction stays Agreed.
   - This is written down as the one exception to "the active round points to the current revision".

   See 3.4, 3.12, 5.4, 7 and 10.
6. **Section 9** now lists five remaining questions (E1 to E5) that came up while applying these.

### From revision 3 to revision 4

1. **A1 decided: meaningful and presentational edits are told apart by field.**
   - A decision's `title` is presentational.
   - Everything else in a decision is meaningful: `statement`, `changes`, `stays`, `why`, deliverables, sources, `conceptId` and `changesDirection`.
   - Every brief revision is meaningful.
   - Meaningful direction changes are listed in item 3.

   See 3.3, 3.4, 3.12 and 3.13.
2. **A2 decided: decision revisions.** A decision's content now lives in numbered **decision revisions**. Every meaningful edit adds a new revision, and nothing is ever overwritten. Each agreement round points to the exact revision it is about. The sources and deliverables now belong to each revision, so they're preserved too. See 3.13 and 3.12.
3. **A3 decided: direction revisions.** The direction now has numbered **direction revisions**. Each one is a dated snapshot of the direction's meaning, including which brief revision it was based on. The following are meaningful and create a new direction revision:
   - adding, removing or editing a word
   - editing a direction line
   - adding, removing or editing a boundary
   - changing a comparison's options or meaning, or adding or removing a comparison
   - adding a brief revision

   References are supporting material: editing them creates no revision and voids nothing. Words, comparisons, lines and boundaries are never overwritten; each records the revision it was added in and the revision it was removed in. Each direction agreement round points to the exact direction revision it was about. See 3.4 and 3.12.
4. **A4 decided.** A small fix must name a version that:
   - belongs to the feedback's deliverable
   - has been sent for review
   - has a higher number than the version the feedback was given on

   See 3.11, 4 and 7.
5. **A5 decided.** Either person can edit a decision until the first version is made from it. Meaningful edits add a revision and start a new round, title edits don't, and every edit is recorded in History. See 3.13 and 10.
6. **Concept status fixed: concept explorations.** Concepts now belong to a **concept exploration**: the group of concepts considered together. A concept becomes Explored only when another concept in the **same exploration** is developed. A concept added later, in a new exploration, isn't affected. See 3.5.
7. **The rule "the active round is always about the current revision"** is new. It's what makes A2 and A3 hold together. See 3.12.
8. **Feedback stage (5.1) updated** for decision revisions. A feedback item is "in a decision" when it's a source in that decision's current revision.
9. **Section 9** now lists three remaining questions (D1 to D3).

### From revision 2 to revision 3

1. **R1 decided.** An agreed decision can go to Needs discussion only until the first version has been made from it. After that it can't be reopened or edited; further changes need a new decision. (3.12, 3.13, 5.3)
2. **R2 decided.** Changing what's being agreed voids the active round, once anyone has agreed in it, and opens a new round. This applies to a brief revision after one person has agreed the direction, and to an edit of a decision's content after an agreement exists. A purely presentational change doesn't void the round. Section 9, A1, covers how "presentational" is told apart. (3.3, 3.12, 3.13)
3. **R3 decided.** A person can change their pick until the other person has picked too. Once both picks exist, the comparison is revealed and both picks are final. (3.4)
4. **R4 decided.** A quiet "Approved · Not current" line shows on a deliverable's approved version while it isn't the current version. It goes away when that version becomes current, or when a newer approval supersedes it. Nothing extra is stored. (3.8)
5. **Rule C1.** Only a sent version can be the current version. A draft can't. (3.6, 3.7)
6. **Rule C2.** A small fix must name a version that has been sent and belongs to the feedback's own deliverable. (3.11)
7. **Rule C3.** The client can leave feedback on an approved version. It starts as Received and doesn't withdraw or affect the approval. Any change goes through a new decision. (3.8, 3.9)
8. **Section 9 now lists remaining ambiguities** (A1 to A5) instead of open questions.

### From revision 1 to revision 2

1. **The twelve open questions are answered** (section 8) and applied throughout.
2. **Brief revisions.** The brief is now a list of revisions. The first one is the client's original wording and is never changed. The project no longer stores brief text itself.
3. **Agreement rounds.** Agreements now belong to a numbered round. When a decision goes to Needs discussion, its round is voided: old agreements stay recorded, but only the active round counts.
4. **No stored "agreed" status.** Whether a direction or decision is agreed is worked out from its active round. A record can't say "agreed" while an agreement is missing.
5. **Replies without ambiguous links.** `parentType` + `parentId` is replaced by two separate links (`feedbackId`, `decisionId`), with a rule that exactly one is filled. The database can enforce that.
6. **Review outcomes.** A version's review ends in exactly one outcome record: approved or changes requested. The approved outcome *is* the approval record. Versions no longer store "approved", "in review" or "changes requested". Those are worked out from `sentAt` and the outcome.
7. **Feedback stage is worked out, not stored.** It comes from replies, decisions, versions sent, small fixes and reopenings. Each feedback item resolves against the version of **its own** deliverable.
8. **Duplicate links removed.** In each case, one record now holds a link that revision 1 had stored twice:

   | Link | Kept on | Removed from |
   |---|---|---|
   | Call note to decision | Decision (`fromCallNoteId`) | Call note |
   | Concept to decision | Decision (`conceptId`; a decision revision from revision 4) | Concept |
   | Approval to deliverable | Version (`deliverableId`) | Approval |
   | Version to concept | Worked out through the decision | Version |
   | Direction line's word | Worked out through the comparison | Direction line |
   | Concept status | Worked out | Concept |

9. **Hidden picks** are now protected by an access rule. A pick becomes visible to the other person only once both have picked. The demo can only imitate this (section 6).
10. **Membership.** The one-designer, one-client rule is enforced by uniqueness rules (section 7).
11. **Section 7 is new:** how Supabase enforces each rule.

---

## 1. Summary

The model keeps one idea at its centre: **every piece of work can be traced back to the reason it exists.**
- A version points to the exact decision revision that authorized it.
- The decision's revisions record exactly what was proposed and agreed, including the feedback that led to it and the deliverables it affects.
- Feedback points to the version it was given on.
- The direction sits above it all. Its revisions hold the client's original words, how they were revised, and both people's readings at every agreed point.

Two principles run through every record:

- **Store each fact once.** If something can be worked out from records that already exist, it is worked out, not stored a second time. That covers latest, agreed, approved, a version's review state, a feedback stage and a concept's status. Stored facts are the things people actually do: write, pick, reply, send, agree, approve, choose current.
- **Never rewrite what happened.** Brief revisions, direction revisions, decision revisions, picks after the reveal, agreements, voided rounds, review outcomes and history events are only ever added. A change of mind is a new record, and the old one stays visible in History.

What changes from the current demo:

1. **Deliverables become real objects.** Each one has its own versions, its own current version and its own approval.
2. **Latest, current and approved are separate:**
   - Latest is worked out.
   - Current is stored on the deliverable and changed only by the designer.
   - Approved is the most recent approved review outcome.
3. **Feedback is written only by the client.** It has four stages, worked out from what has happened to it. The designer answers through replies, and a reply never resolves anything.
4. **Agreements belong to rounds, and each round points to the exact revision it is about.** Approvals are review outcomes. The two are never mixed.
5. **New records:**
   - people and members
   - brief revisions, direction revisions, direction words, comparisons, picks, direction lines and boundaries
   - concept explorations, concepts and deliverables
   - decision revisions, replies, agreement rounds and review outcomes
   - small-fix resolutions, reopenings, call notes and history events
6. **Flat lists linked by ids, shaped like database tables,** so Phase 2 replaces where data is saved, not what it looks like.

---

## 2. Relationship diagram

Each box is one kind of record, and each line is a stored link. Read `||--o{` as "one to many": one project has many deliverables. Things that are worked out (latest, agreed, approved, a feedback stage, a concept's status) aren't lines, because they aren't stored.

```mermaid
erDiagram
  PERSON ||--o{ MEMBER : "is"
  PROJECT ||--|{ MEMBER : "one designer, at most one client"
  PROJECT ||--|{ BRIEF_REVISION : "original + edits"
  PROJECT ||--|| DIRECTION : "has one"
  DIRECTION ||--|{ DIRECTION_REVISION : "numbered snapshots"
  BRIEF_REVISION ||--o{ DIRECTION_REVISION : "based on"
  DIRECTION_REVISION ||--o{ DIRECTION_WORD : "added in / removed in"
  DIRECTION_REVISION ||--o{ BOUNDARY : "added in / removed in"
  DIRECTION_REVISION ||--o{ COMPARISON : "added in / removed in"
  DIRECTION_REVISION ||--o{ DIRECTION_LINE : "added in / removed in"
  DIRECTION ||--o{ REFERENCE : "supporting material"
  DIRECTION_WORD ||--o{ COMPARISON : "explored by"
  COMPARISON ||--o{ PICK : "one per member"
  COMPARISON ||--o{ DIRECTION_LINE : "settles into"
  PROJECT ||--o{ CONCEPT_EXPLORATION : "explores"
  CONCEPT_EXPLORATION ||--|{ CONCEPT : "groups"
  COMPARISON |o--o{ CONCEPT : "designer reading shown as"
  PROJECT ||--o{ DELIVERABLE : "has"
  DELIVERABLE ||--o{ VERSION : "has"
  DELIVERABLE |o--o| VERSION : "current version"
  VERSION ||--o| REVIEW_OUTCOME : "ends in"
  VERSION ||--o{ FEEDBACK : "receives"
  FEEDBACK ||--o{ REPLY : "thread"
  FEEDBACK ||--o{ SMALL_FIX : "resolved by"
  VERSION ||--o{ SMALL_FIX : "fix is in"
  FEEDBACK ||--o{ REOPENING : "reopened by"
  PROJECT ||--o{ DECISION : "keeps"
  DECISION ||--|{ DECISION_REVISION : "numbered content"
  DECISION ||--o{ REPLY : "thread"
  DECISION_REVISION ||--o{ REVISION_SOURCE : "sources"
  FEEDBACK ||--o{ REVISION_SOURCE : "is source in"
  DECISION_REVISION ||--o{ REVISION_DELIVERABLE : "names (1+; 0+ only if changesDirection and no concept)"
  DELIVERABLE ||--o{ REVISION_DELIVERABLE : "named in"
  CONCEPT |o--o{ DECISION_REVISION : "developed by"
  DECISION_REVISION |o--o{ VERSION : "authorized"
  DECISION_REVISION |o--o| DIRECTION_REVISION : "authorizes at most one change after lock"
  CALL_NOTE |o--o{ DECISION : "drafted from"
  DIRECTION_REVISION ||--o{ AGREEMENT_ROUND : "agreed in"
  DECISION_REVISION ||--o{ AGREEMENT_ROUND : "agreed in"
  AGREEMENT_ROUND ||--o{ AGREEMENT : "one per member"
  MEMBER ||--o{ AGREEMENT : "gives"
  PROJECT ||--o{ CALL_NOTE : "has"
  PROJECT ||--o{ EVENT : "history"
```

The same structure as a tree, for viewers that don't render Mermaid:

```
Project
├── Members ............... exactly one designer, at most one client (each a Person)
├── Brief revisions ....... #1 = the client's original words, never changed; later = edits
├── Direction
│   ├── Direction revisions  #1, #2, #3: each based on a brief revision;
│   │   │                    after the lock, fromDecisionRevisionId
│   │   └── Agreement rounds ── Agreements (one per member)
│   ├── Words ............. each with addedIn / removedIn revision
│   │   └── Comparisons (A/B, never edited: retired and replaced) ── Picks (hidden until both picked)
│   │                                             └─ Direction lines (addedIn / removedIn)
│   ├── Boundaries ........ want / avoid, addedIn / removedIn
│   └── References ........ supporting material, no revisions
├── Concept explorations
│   └── Concepts .......... may come from a designer's reading
├── Deliverables ── currentVersionId (designer's choice)
│   └── Versions ── madeFromDecisionRevisionId, sentAt
│       ├── Review outcome .. approved OR changes requested (at most one)
│       └── Feedback ........ client only
│           ├── Replies
│           ├── Small fixes (name a later, sent version)
│           └── Reopenings
├── Decisions ── title, fromCallNoteId?
│   ├── Decision revisions  #1, #2: statement, changes, stays, why, conceptId?
│   │   ├── Sources ....... complete list per revision; on named deliverables,
│   │   │                   or any deliverable if direction-only
│   │   ├── Deliverables .. one or more; zero or more if changesDirection
│   │   └── Agreement rounds ── Agreements
│   └── Replies
├── Call notes
└── Events (history, append-only)
```

---

## 3. The records, one by one

For each record: what it is, what it holds, and how it connects. Field names are written as they would appear in the demo's TypeScript. In Phase 2 they become database columns (for example, `currentVersionId` becomes `current_version_id`).

Every record also has an `id` and a `createdAt` date. I only list them where they matter.

### 3.1 Person

A human who uses Mysa. In the demo there are three fixed people: Ravi Menon, Clara Holt and Iris Okafor. In Phase 2 this becomes the signed-in account's profile.

| Field | What it holds |
|---|---|
| `name` | "Clara Holt" (shown as "Clara" where short) |

**Existing:** names are plain text on the project (`client: 'Clara Holt'`).

### 3.2 Project and Member

| Project field | What it holds |
|---|---|
| `name`, `type` | "Fenwick House", "Brand identity" |
| `meetLink` | Optional Google Meet link for "Start a call" |
| `archivedAt` | Set when the designer archives the project after the closing call. There is no "complete" state. |

| Member field | What it holds |
|---|---|
| `projectId`, `personId` | Who belongs to which project |
| `role` | `designer` or `client` |

Rules:
- A project has **exactly one designer**, added when the project is created.
- It has **at most one client**. The client slot is empty until the invite is accepted (Phase 2). In the demo both members always exist.
- One person can't hold both roles on the same project.

Section 7 shows how the database enforces these rules.

### 3.3 Brief revision (decided Q9, R2, A1)

The brief is the client's intent, in their own words. It is kept as a numbered list of revisions so the original is never overwritten.

| Field | What it holds |
|---|---|
| `projectId` | The project |
| `num` | 1, 2, 3. **Revision 1 is the original brief.** |
| `text` | The full brief at that point |
| `authorId` | The member who wrote it (the client) |
| `createdAt` | When |

Rules:
- The **current brief** is the highest-numbered revision. The **original brief** is revision 1. Both are worked out; neither is copied anywhere.
- The client can add a revision only while the direction isn't agreed (decided Q9). After that, the brief is locked.
- **Every brief revision is meaningful (A1).** Adding one creates a new direction revision based on it (3.4). If the direction's active round holds an agreement, that round is voided (reason `edited`) and a new round opens for the new direction revision (R2). Both people agree again to the revised brief.
- Revisions are never edited or deleted.
- **Not through a decision either (E3).** After the direction is agreed, a decision-authorized direction change can't add a brief revision. The direction keeps the brief revision it was agreed on.

**Existing:** one text field, `project.intent`, which is overwritten if it ever changes.

### 3.4 Direction and its parts (decided A3)

The direction holds **the client's intent** (the brief revisions) and **both people's readings** (picks and direction lines). Its history is kept in **direction revisions**, so every earlier wording, and exactly what each agreement was given to, can always be recovered.

**Direction** (one per project). It stores nothing about agreement. Whether it's agreed is worked out from its agreement rounds (3.12), so it can't claim to be agreed while an agreement is missing.

**Direction revision**

A numbered, dated point in the direction's history. Revision 1 is created with the direction.

| Field | What it holds |
|---|---|
| `directionId` | The direction |
| `num` | 1, 2, 3 |
| `briefRevisionId` | The brief revision this direction revision is based on. A decision-authorized revision keeps the same one as the revision before it (E3). |
| `authorId` | The member whose change created it |
| `summary` | A short line for History ("Clara revised the brief", "Ravi changed the line for Warm") |
| `fromDecisionRevisionId` | Empty for normal edits. Filled only for a change made **after** the direction is agreed: the exact decision revision that authorized it (decided D3). Unique: a decision revision can authorize only one direction revision (E2). |

The **current direction revision** is the highest-numbered one. Each **save of a meaningful change** creates one new revision. One save can change several parts at once, so History stays readable instead of listing every keystroke.

**What's meaningful (A3), so it creates a new direction revision:**
- adding, removing or editing a direction word
- editing a direction line (and settling a new line after a reveal)
- adding, removing or editing a boundary
- adding or removing a comparison, or changing a comparison in any way: its options, its word, or what it's asking. A change always retires the comparison and adds a new one (rule C4).
- adding a brief revision (3.3)

**What isn't:** adding, editing or removing a reference. References are supporting material, so they don't create a revision and never void a round. Their changes are still recorded in History (3.15).

**How earlier wording stays recoverable.** Words, comparisons, direction lines and boundaries are never overwritten or deleted. Each one records when it applied:

| Field (on each of these parts) | What it holds |
|---|---|
| `addedInRevision` | The direction revision it first appeared in |
| `removedInRevision` | The direction revision it stopped applying in. Empty while it still applies. |

- **Editing a part** retires the old record (sets its `removedInRevision`) and adds a new record (with a new `addedInRevision`). Both are tied to the same new direction revision.
- **The direction as it stood at revision N** is every part with `addedInRevision` at or before N, and `removedInRevision` empty or after N. That gives the exact words, lines, boundaries and comparisons at any point, together with the brief revision it was based on.
- **Each direction agreement round points to one direction revision** (3.12), so for any agreement, past or present, Mysa can show exactly what was agreed.

Because parts are retired instead of changed, everything that points at them keeps pointing at the original. For example:
- a pick still points at the comparison it was made on
- a feedback item linked to a word still points at the word it was linked to

**Direction word**

| Field | What it holds |
|---|---|
| `word` | "Warm", "Considered", "Coastal" |
| `source` | `brief` (the designer picked it from the brief) or `added` |
| `addedBy` | The member who added it. Either person can add words until the direction is agreed. |
| `addedInRevision`, `removedInRevision` | As above |

**Comparison** (an A/B pair made by the designer). Every comparison belongs to one word (decided Q1).

| Field | What it holds |
|---|---|
| `wordId` | The word this pair explores. Required. |
| `optionA`, `optionB` | Each has an image (uploaded), a short name and a one-line description. There's no stock library. |
| `addedInRevision`, `removedInRevision` | As above |

**Comparisons are never edited in place (rule C4).** Any change to a comparison works the same way, whether or not anyone has picked yet. That includes its options, its word, or what it's asking:
- The old comparison is retired: its `removedInRevision` is set.
- A new comparison is added, with a new `addedInRevision`, in the same new direction revision.
- The old comparison keeps its picks and its direction line, if it had one. The line is retired in the same revision.
- The new comparison starts with no picks, so both people pick again.

So the history of every pair, and of every choice made on it, is never overwritten.

**Pick** (one per member per comparison)

| Field | What it holds |
|---|---|
| `comparisonId`, `memberId` | Which pair, and who picked |
| `choice` | `a`, `b` or `neither` ("Neither, I'll explain") |
| `words` | What the choice means to them. Required when the choice is `neither`. |

Picks are responses, not direction content, so making a pick doesn't create a direction revision.

**The reveal is worked out:** a comparison is revealed once both members have a pick. There's no stored "revealed" flag that could fall out of step with the picks. Until then, each person can see only their own pick (section 7).

**Changing a pick (decided R3).**
- Each person can change their own pick, including its `words`, until the other person has also picked.
- Once both picks exist, the comparison is revealed and **both picks are final**. Neither can be changed again.
- Because a pick changes only before the reveal, nobody can change their pick after seeing the other's.

**Direction line** (the settled meaning of a revealed comparison)

| Field | What it holds |
|---|---|
| `comparisonId` | The comparison it settles. Its word comes through the comparison and isn't copied. |
| `phrase` | The shared phrase when the picks matched, or **the client's reading** when they differed. The client's reading leads. |
| `designerReading` | Only when the picks differed: the designer's reading, shown beside the phrase with their name ("Ravi's reading") |
| `writtenBy`, `confirmedBy` | When the picks match, one person writes the phrase and the other confirms it |
| `addedInRevision`, `removedInRevision` | As above |

A comparison has **at most one line that currently applies**. Editing a line retires the old one and adds a new one.

**Boundary** (kept, decided Q2): `want` and `avoid`, plus `addedInRevision` and `removedInRevision`.

**Reference** (kept): a title, colour swatches and a note, as today. It has no revision fields, because references are supporting material.

After the direction is agreed it is locked. Nobody can edit it directly, and the brief locks with it.

**Changing the locked direction through a decision (decided D3).**
1. Either person proposes a decision whose revision has `changesDirection` set, describing the change in `statement`, `changes`, `stays` and `why`.
2. Both agree to that decision revision. **That agreement is the authorization.**
3. The designer applies the change. That creates a new direction revision with `fromDecisionRevisionId` set to the exact decision revision that authorized it. Parts are retired and added in the usual way.
4. No new direction agreement round is opened. The direction stays **Agreed**.

The rules for applying a decision-authorized change:
- **It can't change the brief (E3).** The new direction revision keeps the same `briefRevisionId` as the revision before it.
- **It covers words, lines, boundaries and comparisons only.** The brief stays locked as the record of the client's original intent.
- **One change per decision revision (E2).** A decision revision can authorize only one direction revision. A follow-up change needs a new decision.
- **Applying it fixes the decision (E1).** From then on, the decision can't be edited, have its title changed, or be marked Needs discussion (3.13).
- **Applying a direction-only revision resolves its sources (G1).** Any feedback source of that revision becomes Resolved, if this happens during the feedback's current cycle. The exception is a source that another currently relevant Proposed or Agreed decision still holds In a decision (F1, 5.1). Applying a mixed revision resolves nothing on its own: its sources wait for a sent version of their deliverable (5.1).

This is the one exception to "the active round is always about the current revision" (3.12). After a decision-authorized change, the direction's active round still points to the last revision agreed in a direction round. The later revisions are covered by their decisions' agreements.

**Which agreement covers a direction revision** is worked out, not stored:
- If the revision has `fromDecisionRevisionId`, the decision's agreement covers it, through the decision round on that decision revision.
- Otherwise, the direction round that points to it covers it.

**How History traces both.** Say the direction was agreed at direction revision 5, and Decision 04 (revision 2) later changed it.
- History shows: "Direction agreed by Ravi and Clara (round 2, direction revision 5)".
- Then: "Direction revision 6, applied by Ravi from Decision 04, revision 2, agreed by Ravi and Clara".
- Opening revision 5 shows the direction as both people agreed it.
- Opening revision 6 shows it after the change, with a link to the decision revision's statement, changes, stays and why.
- Neither agreement is altered or voided.

**Existing:** the direction stores `status` and an `agreements` object, and its lines are `{ word, phrase }` with no record of who wrote them and no designer's reading. Words, lines and boundaries are overwritten in place. Fenwick's existing lines carry across as shared phrases in direction revision 1.

### 3.5 Concept exploration and Concept (concept status fixed in revision 4)

A **concept exploration** is a group of concepts the two people consider together, side by side, as alternatives. It's the smallest structure that lets Mysa know which concepts were actually compared with each other.

**Concept exploration**

| Field | What it holds |
|---|---|
| `projectId` | The project |
| `num` | 1, 2 (per project), shown as "Exploration 1" |
| `title` | Optional, for example "Wordmark directions" |

**Concept** (a project-wide approach, shown in Work)

| Field | What it holds |
|---|---|
| `explorationId` | The exploration it belongs to. Required. |
| `title`, `summary`, `artwork` | How the concept is described and shown |
| `fromComparisonId` | Optional: when a designer's reading from the direction is shown as a concept |

Its status is worked out, not stored:
- **Developed:** an Agreed decision whose current revision has this concept's id. Several concepts can be Developed at once (decided D1).
- **Explored:** another concept **in the same exploration** is Developed, and this one isn't. It stays in history and can return through a new decision.
- **Exploring:** neither of those is true yet.

So, in your example:
- Concept A is developed in Exploration 1.
- Concept B is created afterwards, in Exploration 2.
- B shows Exploring, not Explored, because nothing in Exploration 2 has been developed.

Developing a concept is a decision both people agree to, with `conceptId` set on the decision's revision. That revision must name at least one deliverable (rule F2), so a direction-only revision can't develop a concept. Once agreed, the concept's work becomes V01 of each deliverable that revision names. A version knows it came from a concept through the decision revision it points to (`madeFromDecisionRevisionId` leads to that revision's `conceptId`), so the link isn't stored twice.

**Returning concepts and the active approach (decided D1).**
- An Explored concept can return through a new decision. When that decision is agreed, the returning concept shows Developed too.
- The earlier concept still shows Developed. Each keeps its own history: the decision and revision that developed it, its agreements, and the versions made from it.
- **The active approach** is the Developed concept whose developing decision became Agreed **most recently**. "Became Agreed" is the time of the later of the two agreements in that decision's active round.
- **Tie-breaker (rule C6).** If two developing decisions became Agreed at exactly the same time, the one with the **higher decision number** wins. Decision numbers are unique within a project, so the result is always the same, and nothing extra is stored.
- That's worked out from records that already exist, so nothing like an "active" flag is stored, and two places can't disagree.
- If the newer decision later goes to Needs discussion (allowed only while the decision isn't fixed), it stops being Agreed. The earlier concept becomes the active approach again on its own.

**Closed explorations (decided D2 and E5).**
- Once a concept in an exploration has **ever** been Developed, that exploration is **permanently closed to new concepts**. New ideas start a new exploration.
- Existing concepts in it, and their history, stay exactly as they are.
- **It stays closed even if the development is undone (E5).** If the developing decision later goes to Needs discussion while it isn't fixed, the concept stops being Developed, but the exploration stays closed.
- **"Ever Developed" is worked out, not stored.** A concept has ever been Developed if some decision revision with that `conceptId` has had an agreement round holding both agreements: active, or voided later. Rounds are never deleted, so this answer can't change once it's true.

**Existing:** there are no concepts in the demo.

### 3.6 Deliverable

| Field | What it holds |
|---|---|
| `name`, `description`, `position` | "Wordmark", a short line about it, and its order on the page |
| `currentVersionId` | **The current version.** Empty until the designer sets one. Only the designer changes it. It must be a version of this same deliverable **that has been sent for review and approved** (rule C1, narrowed in revision 9). A draft, a version in review and a version with changes requested can't be current. |

The three labels for a deliverable:

| Label | How Mysa knows it | Stored or worked out |
|---|---|---|
| Latest | The highest-numbered version of this deliverable that the viewer can see | Worked out |
| Current | `currentVersionId` | Stored, designer only |
| Approved | The version whose approved review outcome is the most recent among this deliverable's versions | Worked out from review outcomes |

**No current version yet (decided Q3).** The page shows the latest available version with a clear "No current version selected" label until the designer chooses one. For the client, "latest available" means the latest *sent* version, because drafts are hidden (Q10).

Rule C1 has a useful side effect: the current version is always one the client can see. The designer and the client never disagree about which version is current because one of them can't see it.

### 3.7 Version

| Field | What it holds |
|---|---|
| `deliverableId` | The deliverable it belongs to |
| `num` | Numbered per deliverable: Wordmark V01, V02; Signage V01 |
| `title`, `summary`, `artwork` | As today (`artwork` is today's `art`) |
| `madeFromDecisionRevisionId` | The exact decision revision that authorized this version (rule C5). Today's nearest field is `basedOn`, which points to a whole decision. The parent decision is worked out through the revision. Empty for a first version that isn't made from a decision. |
| `sentAt` | When the designer sent it for review. Set once and never cleared. |

**A version's review state is worked out:**

| Review state | When |
|---|---|
| Draft | `sentAt` is empty |
| In review | `sentAt` is set and there is no review outcome yet |
| Approved | The review outcome is `approved` |
| Changes requested | The review outcome is `changes_requested` |

A version can't be sent twice. After changes are requested, the next step is a decision and a new version, as today.

Only a version that has been sent and approved can be set as current (rule C1, narrowed in revision 9, D1). Any approved version qualifies, including an older one. In review and Changes requested don't. The Fenwick seed's stored current version (V03, In review) predates the rule and is shown as stored.

**A version made from a decision (D4, revision 9).** It starts as an exact copy of the previous version's artwork. A decision records what changes as text (`changes`, `stays`), so the designer applies the agreed changes by editing the draft. Its title is the decision's title and its summary reads "Made from Decision NN. Changes: [what changes]. Stays: [what stays]." (an empty list is left out)

**Why only the revision link is stored (C5).** Revision 4 stored `madeFromDecisionId`. Revision 5 replaces it with `madeFromDecisionRevisionId`, and doesn't keep both:
- The decision can always be found from the revision, so storing it as well would repeat a fact.
- The one rule that seemed to need the decision is "at most one version per decision per deliverable". But a decision is fixed once its first version is made (R1), so it can't gain new revisions after that, and every version made from it points to the same revision. "At most one version per decision revision per deliverable" is therefore the same rule, and the database can enforce it directly (section 7).

The authorizing revision must be the decision's current revision, and the decision must be Agreed, when the version is created.

**Existing:** `status` stores `draft`, `in_review`, `changes_requested` or `approved`. An approval record exists as well, so approval was stored twice.

### 3.8 Review outcome (holds the approval record)

How a version's review ends. **A version has at most one review outcome.**

| Field | What it holds |
|---|---|
| `versionId` | The version reviewed. Only one outcome per version. |
| `outcome` | `approved` or `changes_requested` |
| `memberId` | The client who gave it |
| `at` | When |
| `noteFeedbackId` | For `changes_requested`: the feedback item holding the client's note, as today |

**An outcome of `approved` is the approval record.** It is the only place client acceptance is stored, and nothing else in the model says "approved". Keeping both outcomes in one list with one row per version means a version can't be both approved and sent back for changes.

Approvals are never withdrawn or deleted (decided Q12). When the client approves a later version of the same deliverable, it becomes the deliverable's **Approved** version, and the earlier approval is shown as "superseded". "Superseded" is worked out from dates; nothing is stored or deleted.

**Approving and the current version (decided Q7, option B).** Approving does not change `currentVersionId`. When the approved version isn't the current one, the designer sees a prompt, "V05 was approved. Set it as current?", with it pre-selected. Only the designer's confirmation changes the current version.

**"Approved · Not current" (decided R4).** If the designer doesn't confirm, a quiet line reading "Approved · Not current" shows on that version. It's worked out, not stored. It shows while both of these are true:
- the version is the deliverable's **Approved** version (its most recent approval)
- it isn't the deliverable's current version

The line disappears when the designer makes the version current, or when a newer version of the same deliverable is approved and supersedes it.

**Feedback on an approved version (rule C3).** The client can still leave feedback on a version that has been approved. The feedback starts as Received, like any other. It doesn't withdraw, change or weaken the approval: the review outcome stays exactly as it was. If the feedback needs a change, the two people make a new decision, which leads to a new version and, in time, a new review.

### 3.9 Feedback

A note from the client on a version they can see, pinned to an area of the work. **Only the client creates feedback** (decided Q4).

A version the client can see is any version that has been sent: In review, Changes requested **or Approved** (rule C3). Feedback on an approved version never affects the approval.

| Field | What it holds |
|---|---|
| `versionId` | The version it's about. Through the version it belongs to one deliverable. |
| `authorId` | The client member |
| `area` | Where the pin sits ("Wordmark", "Brass detail"), as today |
| `text` | The note |
| `directionWordId` | Optional link to a direction word ("Coastal"), as today's `link`. It points at the exact word record, so it still makes sense if the word is later retired. |
| `onBehalfOf` | Optional text when the client relays someone else's words |

**The stage isn't stored.** Section 5.1 explains how it's worked out. Because it's calculated from what actually happened, a feedback item can't say "Resolved" without something that resolved it. That's one of: a sent version, an applied direction revision of a direction-only decision (G1), or a small fix.

**Existing:** `status` stores `open`, `in_decision` or `addressed`, the designer's comments are saved as feedback, and feedback becomes "Addressed" as soon as a decision is agreed.

### 3.10 Reply

Flat replies on a feedback item **or** a decision. There are no reactions and no nesting.

| Field | What it holds |
|---|---|
| `feedbackId` | Filled when the reply is on a feedback item |
| `decisionId` | Filled when the reply is on a decision |
| `authorId` | Who wrote it |
| `text` | The reply |

**Exactly one of `feedbackId` and `decisionId` is filled.** Each is a real link to a real record, so the database can check that the feedback or decision exists and keep the reply attached to it. Revision 1's `parentType` + `parentId` couldn't be checked that way, because a single id column can't point to two different tables.

A reply on a decision belongs to the decision as a whole, not to one revision, so the conversation carries on across edits.

### 3.11 Small fix and Reopening

These two small records are what let a feedback stage be worked out without being stored.

**Small fix:** the designer resolving feedback directly, without a decision.

| Field | What it holds |
|---|---|
| `feedbackId` | The feedback |
| `versionId` | The version the fix is in (rules C2 and A4) |
| `note` | The one-line note naming the version |
| `memberId`, `at` | The designer, and when |

**The version a small fix names must meet all three conditions (C2, A4):**
1. It belongs to **the same deliverable** as the version the feedback was given on.
2. It **has been sent for review**.
3. It has a **higher version number** than the version the feedback was given on.

So a fix always points to later work the client can see, never to a draft, and never to the version the comment was about.

**Reopening:** the client reopening resolved feedback (decided Q6).

| Field | What it holds |
|---|---|
| `feedbackId` | The feedback |
| `replyId` | The reply holding the client's note. The note is a normal reply in the thread. |
| `memberId`, `at` | The client, and when |

A reopening starts a new cycle for that feedback item, which goes back to **Received**. The earlier resolution isn't touched: the version, small fix or decision that resolved it stays exactly as it was, and History shows it.

### 3.12 Agreement round and Agreement (decided Q8, R1, R2, A2, A3)

Shared commitment, by both people, to **one exact revision** of a direction or a decision.

**Agreement round**

| Field | What it holds |
|---|---|
| `directionId` and `directionRevisionId` | Filled when the round is about the direction: the direction and the exact direction revision |
| `decisionId` and `decisionRevisionId` | Filled when the round is about a decision: the decision and the exact decision revision |
| `num` | 1, 2, 3 for this direction or decision |
| `voidedAt` | Set when the round stops counting. Set once and never cleared. |
| `voidedReason` | `needs_discussion` or `edited` |
| `voidedBy` | The member who voided it, or whose edit voided it |

Exactly one pair is filled: the direction pair or the decision pair.

The round keeps both the direction (or decision) and the revision. The revision alone would be enough to find the subject, but storing the subject lets the database enforce "at most one active round per direction or decision". A two-column check makes sure the revision really belongs to that direction or decision, so the two can never disagree (section 7).

**Agreement**

| Field | What it holds |
|---|---|
| `roundId` | The round |
| `memberId` | Who agreed |
| `agreedAt` | When |

Rules:
- **A round is about one revision.** An agreement in that round is an agreement to exactly that revision's content. Earlier wording is never lost, because revisions are never overwritten (3.4, 3.13).
- **The active round is always about the current revision,** with one exception, given below. A direction or decision has at most one active round (one without `voidedAt`). Round 1 opens when the direction is created, or when the decision is proposed.
- **A meaningful change creates a new revision and a new round (R2, A1, A3).** When a meaningful change creates a new revision:
  - the active round is voided with reason `edited`
  - a new round opens for the new revision
  - both people agree again

  If the active round had no agreements yet, it's still closed and replaced, so the active round always matches the current revision. A round that never received an agreement isn't shown in History, because nothing in it ever counted.
- **Presentational changes create nothing.** A decision title edit (A1) or a reference edit (A3) creates no revision and leaves the round alone.
- **Agreed is worked out:** the active round holds an agreement from the designer member and one from the client member. Nothing else stores "agreed", so a direction or decision can't claim it while a record is missing.
- **Needs discussion** (decided Q8, R1 and E1): either person can mark a decision as needing discussion, whether it's Proposed or Agreed, **as long as the decision isn't fixed**. It becomes fixed once a version has been made from it, or a direction change has been applied from it (3.13).
  - That voids the active round (reason `needs_discussion`). Its agreements stay recorded with their dates, but they no longer count.
  - Edits can still be made while it's in discussion, and each meaningful edit adds a revision.
  - When it's ready, either person asks to agree. That opens a new round on the current revision, and both agree again.
  - Once the decision is fixed, it can't be marked Needs discussion; further changes need a new decision.
- Each person records only their own agreement, once per round.
- **The exception: decision-authorized direction changes (D3).** Once the direction is Agreed and locked, a change can only arrive through an agreed decision with `changesDirection`.
  - That change creates a direction revision with `fromDecisionRevisionId`.
  - It does **not** void the direction's active round, and it doesn't open a new one.
  - So, from then on, the direction's active round points to the last revision agreed in a direction round, not to the current revision.
  - The later revision is covered by the decision's agreement instead (3.4). This is the only case where the active round doesn't point to the current revision.

A decision's status is worked out from its rounds:

| Decision status | When |
|---|---|
| Proposed | The active round is missing an agreement |
| Agreed | The active round has both agreements |
| Needs discussion | There's no active round, and the latest round was voided with reason `needs_discussion` |

The direction works the same way: **Exploring** until its active round has both agreements, then **Agreed** (locked). It stays Agreed through decision-authorized changes (D3), because those don't touch its round.

**How earlier agreement context is recovered.** For any round, past or present:
- the round names its revision
- the revision gives the exact content (for the direction, through the `addedInRevision` and `removedInRevision` fields, plus the brief revision it was based on)
- the agreements give who agreed and when
- `voidedReason` and `voidedBy` give why it stopped counting

**Existing:** `status` plus `agreements: { designer: date, client: date }`, stored inside the direction and each decision.

### 3.13 Decision and Decision revision (decided Q11, R1, R2, A1, A2, A5)

A decision is split into two records:
- the **decision**, which holds what stays fixed for its whole life
- its **decision revisions**, which hold its content

**Decision**

| Field | What it holds |
|---|---|
| `num` | Decision 01, 02 (per project) |
| `title` | A short label. **Presentational (A1):** editing it creates no revision and voids nothing. Each change is recorded in History with the old and new title. |
| `proposedBy` | The member who proposed it. Either person can propose (decided Q11). |
| `fromCallNoteId` | Set when it started from a call note. This is the only place that link is stored. |

**Decision revision**

| Field | What it holds |
|---|---|
| `decisionId` | The decision |
| `num` | 1, 2, 3. **Revision 1 is the decision as first proposed.** |
| `statement` | The decision itself |
| `changes`, `stays`, `why` | **Kept exactly as today.** What changes, what deliberately stays, and why. |
| `conceptId` | Set when the decision develops a concept |
| `changesDirection` | True when it changes the agreed direction |
| `authorId` | The member whose edit created this revision |
| `createdAt` | When |

Two small link lists belong to **each revision**, so they're preserved revision by revision too:
- **Revision source:** `decisionRevisionId`, `feedbackId`. The feedback that led to the decision, as of that revision. **Each revision has its own complete list** (see "Source lists are revision-specific" below).
- **Revision deliverable:** `decisionRevisionId`, `deliverableId`. The deliverables it affects as of that revision.

**Three kinds of decision revision (E4, G1, F2).** The kind is worked out from the revision itself, so there's no stored "kind" field:

| Kind | Worked out from | Deliverables it must name | Where its sources can come from | What resolves a source |
|---|---|---|---|---|
| **Ordinary** | `changesDirection` false | **One or more** | Feedback attached to versions of the deliverables it names | A sent version of the source's deliverable made from this revision, or a small fix |
| **Mixed** | `changesDirection` true, one or more deliverables | **One or more** | Feedback attached to versions of the deliverables it names | The same as ordinary. Applying the direction change resolves nothing on its own. |
| **Direction-only** | `changesDirection` true, zero deliverables | **None** | Feedback attached to versions of **any** deliverable in the same project | The applied direction revision from this revision, or a small fix |

The rules about deliverables:
- **Concepts need deliverables (F2).** A revision with a `conceptId` must name at least one deliverable. So a direction-only revision can't develop a concept, and zero deliverables is allowed only when `changesDirection` is true and `conceptId` is empty.
- **The kind is checked on each revision.** A new revision can change kind, for example by naming a deliverable or turning `changesDirection` off. Its source list must then satisfy the new kind's rule. Any source that no longer fits must be left out of the new revision.

**Source lists are revision-specific.**
- **A complete list.** Every decision revision has its own complete source list.
- **No inheritance.** A new revision inherits no sources from the one before. A source that should stay with the decision must be listed again in the new revision. The screen can pre-fill the previous list for convenience, but what's saved is always the new revision's own full list.
- **Leaving a source out.** A source omitted from a new revision stays in the older revision's list for the record, but it's no longer an active source of the decision.
- **Only the current revision counts.** The decision's active sources are its **current** revision's sources. Older revisions' source lists are never changed or deleted. They're kept for History and audit, and they never affect a feedback item's stage (5.1).
- **Fixed decisions keep their sources.** Once a decision is fixed (E1), it gets no new revisions, so its current source list, and the resolutions that come from it, can't change.

**Feedback can be in several decisions (F1, option B).** A feedback item may be a source in more than one decision at the same time. There's no limit. Its stage (5.1) takes all of those decisions into account: it stays In a decision while any of them is open (Proposed or Agreed) and has never resolved it. One decision resolving it doesn't override another that's still open on it.

**How the current decision is identified.** The current revision is the decision's **highest-numbered revision**. It's worked out, not stored. Screens show the current revision's content under the decision's title. The active agreement round always points to it (3.12).

**How older revisions stay accessible.**
- Revisions are only ever added, never edited or deleted.
- Each one keeps its own sources and deliverables, its author and its date.
- Every agreement round points to the revision it was about, so History can show, for example, "Round 1: agreed by Ravi on 17 Sep, to revision 1. Voided by Clara's edit (revision 2)".
- Opening an older revision shows exactly what that agreement was given to.

**Which edits are meaningful (A1):**

| Edit | Meaningful? | Result |
|---|---|---|
| `title` | No, presentational | Title updated, History records old and new, round untouched |
| `statement`, `changes`, `stays`, `why` | Yes | New revision, new round (3.12) |
| Adding or removing a deliverable | Yes | New revision, new round |
| Adding or removing a source | Yes | New revision, new round |
| `conceptId`, `changesDirection` | Yes | New revision, new round |

**Who can edit, and until when (A5, R1):**
- **Either person can edit a decision.** The proposer has no exclusive rights.
- Editing is allowed until the decision becomes **fixed**. That happens permanently when **either** of these first happens (R1, E1):
  - a version is made from any of its revisions
  - a direction revision is applied from any of its revisions
- Once fixed, there are no edits, not even to the title, no new revisions, and no Needs discussion. Further changes need a new decision.
- **"Fixed" is worked out, not stored.** It's true when a version's `madeFromDecisionRevisionId`, or a direction revision's `fromDecisionRevisionId`, points to one of the decision's revisions.
- **Every edit is recorded in History:** meaningful edits through their new revision, title edits as an event.

A version points to the exact decision revision that authorized it (`madeFromDecisionRevisionId`, rule C5). An agreed decision produces **at most one version per deliverable its current revision names**, and only for those deliverables. A decision revision with `changesDirection` can also authorize exactly one direction change (3.4, E2).

**Existing:** the decision stores `title`, `statement`, `changes`, `stays`, `why`, `status`, `agreements`, `sources` (a list of ids inside the decision) and `versionId` (the version its feedback was on). That last one the proposal works out from the sources. There's no way to edit a decision in the demo today.

### 3.14 Call note

| Field | What it holds |
|---|---|
| `authorId` | Either person |
| `text` | What was understood on the call |
| `callDate` | When the call happened |

When a call note becomes a decision draft, the **decision** stores `fromCallNoteId`. The call note stores nothing about it, so the link exists in only one place.

### 3.15 Event (history)

An append-only log, with one line per thing that happened. Nothing is edited or removed.

| Field | What it holds |
|---|---|
| `actorId` | Who did it |
| `kind` | For example `brief.revised`, `direction.revised`, `reference.edited`, `pick.made`, `decision.revised`, `decision.title_changed`, `direction.changed_by_decision`, `round.voided`, `version.sent`, `version.set_current`, `review.approved`, `review.changes_requested`, `feedback.reopened` |
| `subjectType`, `subjectId` | What it was about, for display |
| `summary` | The line shown in History |

**Events are history only.** No screen works out any state from them. State comes from the records above, and events record when and by whom. So the event log can't disagree with the state of the project.

What revisions add to History: events say *that* something changed. Revisions keep *what* the content was at each point. History can link an event to the revision it created.

`subjectType` + `subjectId` is the same loose pattern revision 1 used for replies. It's acceptable here only because nothing depends on it for correctness. If you'd rather events had checked links too, that's possible, at the cost of more columns.

### 3.16 Unread markers (Phase 2 only)

"Last seen" per person per thread, for unread markers. The demo doesn't need them, and there are no email or push notifications in the MVP.

---

## 4. Product rules, and where each one lives

| Rule | Where it lives |
|---|---|
| Latest, current and approved are separate | Latest is worked out from `num`. Current is `deliverable.currentVersionId`. Approved is worked out from review outcomes. Each is in one place only. |
| Each deliverable has its own versions and approval | `version.deliverableId`; numbering per deliverable; review outcomes on that deliverable's versions |
| Feedback and decisions are different | Separate records, joined by revision-source links. Feedback never turns into a decision. |
| Received → Responded → In a decision → Resolved | Worked out (5.1) from replies, decision revisions and their sources, rounds, sent versions, small fixes and reopenings |
| A response doesn't resolve feedback | A reply can only ever produce "Responded". Resolving needs a sent version made from the decision (ordinary and mixed), the applied direction revision of a direction-only decision (G1), or a small fix. |
| Each feedback item resolves against its own deliverable's version (ordinary and mixed decisions) | The resolving version must match the feedback's deliverable and the decision (5.1, step 3) |
| A direction-only decision resolves its sources when applied | The direction revision with `fromDecisionRevisionId` = that revision, applied during the feedback's current cycle (G1, 5.1, step 3), unless another open decision still holds the source (F1) |
| Applying a mixed decision's direction change resolves nothing on its own | Only a sent version of the source's deliverable (or a small fix) resolves it (G1, 5.1) |
| Source lists belong to each revision | Each revision has its own complete list; nothing is inherited; only the current revision's list is active (3.13) |
| Older revisions never change a feedback stage | 5.1 reads only current revisions; older lists are kept for History and audit (3.13) |
| A feedback item can be in several decisions | No limit; the stage looks at every decision whose current revision lists it (F1, 5.1) |
| One decision resolving feedback doesn't override another that's still open on it | "In a decision" (5.1, step 2) is checked before "Resolved by decision" (step 3). An item is Resolved by decision only when no currently relevant Proposed or Agreed decision is still unresolved for it (F1, option B) |
| A decision that resolved feedback in an earlier cycle neither resolves nor holds a reopened item | Step 2 needs no resolving event *at any time*; step 3 needs one *in the current cycle* (5.1) |
| A revision that develops a concept names a deliverable | `conceptId` set → at least one deliverable (F2, 3.13) |
| A small fix names later, sent work of the same deliverable | Small-fix version: same deliverable, sent, higher number (3.11; C2, A4) |
| Decisions keep what changes, what stays and why | `changes`, `stays`, `why` on each decision revision |
| An agreement counts only for the content the person saw | Each round points to one revision; a meaningful change creates a new revision and a new round (3.12) |
| Earlier wording is never overwritten | Brief revisions, direction revisions (with `addedInRevision` and `removedInRevision` on parts), decision revisions |
| Presentational edits don't break agreement | A decision's title and references create no revision (A1, A3) |
| Agreement is shared commitment; approval is the client's acceptance | Agreements live in rounds (both people, on a revision of a direction or decision). Approval is an `approved` review outcome (client only, on one version). |
| Agreed can't be claimed with missing agreements | Agreed is worked out from the active round. It's never stored. |
| Concepts live in Work and can become deliverables and versions | Concept (in an exploration), then a decision revision with `conceptId`, then V01 of each named deliverable |
| A concept is Explored only because of its own exploration | Concept status is worked out within `explorationId` (3.5) |
| Several concepts can be Developed; one is the active approach | The active approach is the Developed concept whose decision became Agreed most recently, with ties going to the higher decision number. It's worked out, not stored (D1, C6, 3.5). |
| An exploration that has ever had a Developed concept takes no new concepts | A new concept can't join an exploration in which any concept has ever been Developed, even if that was later undone (D2, E5, 3.5) |
| Comparison history is never overwritten | Any comparison change retires it and adds a new one; old picks and lines stay (C4, 3.4) |
| A version records exactly what authorized it | `version.madeFromDecisionRevisionId`; the decision is worked out through it (C5, 3.7) |
| The locked direction changes only with a decision's agreement | A direction revision with `fromDecisionRevisionId`; no new direction round; the direction stays Agreed (D3, 3.4, 3.12) |
| One decision revision authorizes at most one direction change | `fromDecisionRevisionId` is unique (E2, 3.4) |
| The brief can't change after the direction is agreed | A decision-authorized direction revision keeps the previous `briefRevisionId` (E3, 3.3, 3.4) |
| A decision is fixed once work is built on it | Fixed when a version or a direction revision points to one of its revisions. Fixed means no edits, no title change, no Needs discussion (R1, E1, 3.13) |
| Ordinary decisions name deliverables; direction changes may not | One or more deliverables per revision, or zero or more when `changesDirection` is true and no concept is being developed (E4, F2, 3.13) |
| Direction keeps the client's intent and the designer's interpretation | Brief revisions (original kept forever), picks, phrase and `designerReading`, all through direction revisions |
| Conversation, decisions, agreements and approvals stay distinct | Replies and call notes are conversation. Decisions, agreement rounds and review outcomes are separate records. A call note can *start* a decision but stays a call note. |
| Nothing is silently rewritten | Revisions, retired parts, rounds, agreements, outcomes, reopenings and events are only ever added. The only in-place edits are the decision title (logged in History), references (logged) and the designer's choice of current version (logged). |

---

## 5. How things move

### 5.1 Feedback stage (how it is worked out)

Each feedback item is looked at in its **current cycle**: everything since it was created, or since its most recent reopening. Call that starting moment T. Earlier cycles stay in History.

**Its relevant decisions** are every decision whose **current** revision lists the item as a source (F1). A decision whose current revision doesn't list it is not relevant, even if an older revision did. Older revisions are history only.

**A relevant decision's resolving event**, for this item, depends on the kind of its current revision (3.13):

| Kind | Resolving event | When it happened |
|---|---|---|
| Ordinary or mixed | A version of **this item's own deliverable**, made from that revision (`madeFromDecisionRevisionId`), that has been sent | Its `sentAt` |
| Direction-only | The direction revision applied from that revision (`fromDecisionRevisionId`) | Its `createdAt` |

Applying a mixed decision's direction change is **not** a resolving event (G1). A version of a different deliverable made from the same decision isn't either (decided Q5).

For each currently relevant decision, three situations are kept distinct:
- **Resolved it in an earlier cycle:** it has a resolving event, dated before T.
- **Resolves it in the current cycle:** it has a resolving event dated T or later.
- **Hasn't resolved it:** it has no resolving event for this item at any time.

The checks run in this order, and the first one that matches gives the stage.

1. **Resolved, by a small fix.** There's a qualifying small-fix record for this item dated T or later (3.11). A small fix resolves the item immediately, whatever decisions are open.
2. **In a decision.** At least one currently relevant decision is Proposed or Agreed, **and** has no resolving event for this item at any point in its history.
3. **Resolved, by a decision.** At least one currently relevant decision has a resolving event dated T or later. This is only reached when step 2 didn't match, so no unresolved Proposed or Agreed decision remains. The resolving version, or direction revision, is what resolved it.
4. **Responded.** Either of these is true:
   - the designer has replied to the item at T or later
   - some currently relevant decision is in Needs discussion (section 11 says feedback in such a decision returns to Responded)
5. **Received.** None of the above.

**Why step 2 comes before step 3 (F1, option B).** If two currently relevant decisions reference the same item, and one resolves it while the other is still Proposed or Agreed and hasn't resolved it, the item stays **In a decision**. It becomes Resolved only once that other decision stops blocking it. That happens when the other decision:
- resolves the item too, or
- stops being Proposed or Agreed (it goes to Needs discussion), or
- stops being currently relevant (a new revision drops the item)

At that point a resolution in the current cycle must exist. A decision in Needs discussion doesn't block step 3. It only matters at step 4, when nothing has resolved the item.

**Why step 2 says "at any point" but step 3 says "dated T or later".** A decision that resolved this item in an earlier cycle is still listed as relevant, because it's fixed (E1) and keeps its sources.
- Step 2 ignores it, because it has a resolving event. Being Agreed doesn't make it block the item in a later cycle.
- Step 3 ignores it, because that event is before T.

So after a reopening, an old decision can neither resolve the item again nor hold it "In a decision".

What this gives you:
- **A reply only ever leads to Responded.** It's never a resolution.
- **Needs discussion moves feedback back to Responded,** unless something else holds or resolves it. A new round moves it back to In a decision.
- **Editing a decision and keeping the source** (a new revision that lists it again) keeps the item In a decision. The new round opens immediately, so the decision is Proposed.
- **Editing a decision and dropping the source** removes that decision from the item's relevant decisions. Another relevant decision can still hold it In a decision, or have resolved it in this cycle. Otherwise the item falls back to Responded if the designer replied in this cycle, or Received if not. The older revision still shows the item, for the record.
- **Reopening starts a new cycle at Received (Q6).** A decision that already resolved it in an earlier cycle doesn't count again in either direction. An open decision whose current revision still lists the item, and has never resolved it, does count. It's currently relevant, so the item shows In a decision.
- **Several decisions at once (F1, option B):** the item is In a decision while any currently relevant Proposed or Agreed decision hasn't resolved it. It's Resolved by decision only when none is left unresolved and at least one has resolved it in this cycle. If a new decision later starts referencing a resolved item, the item returns to In a decision until that decision resolves it too, or stops referencing it.
- **A small fix in the current cycle always resolves the item,** whatever decisions are open (step 1).
- **The previous resolution stays in History.**

### 5.2 Version review

1. The designer creates a version (Draft).
2. The designer sends it, which sets `sentAt` (In review), and the client can now see it.
3. The client either approves, or requests changes with a note. Either way, one review outcome is recorded.
4. If it's approved and isn't the current version, the designer is prompted to set it as current (Q7, option B). If they don't, "Approved · Not current" shows until it becomes current or a newer approval supersedes it (R4).
5. The designer can set an approved version as current, including an older one. Drafts, versions in review and versions with changes requested can't be (C1, narrowed in revision 9).
6. The client can keep leaving feedback on a sent version, including an approved one. That never changes its review outcome (C3).

### 5.3 Decisions

1. Either person proposes it. Revision 1 is created, round 1 opens on it, and the decision is Proposed.
2. Both agree, and it becomes Agreed.
3. The designer starts one version for each deliverable its current revision names. Each version records that exact revision (C5).
4. If the revision has `changesDirection`, the designer applies the direction change, which creates a direction revision linked to it (D3, 5.4). For a direction-only revision, that also resolves its sources (G1), except any that another open decision still holds (F1). For a mixed revision, it doesn't: its sources wait for sent versions.
5. Each meaningful edit saves a new revision with its own complete source list. Nothing is carried over unless it's listed again (3.13).

While it's Proposed, Agreed or in Needs discussion, **until it becomes fixed**, these can happen:
- **Title edit (either person).** History records it, and nothing else changes.
- **Meaningful edit (either person, A5).** A new revision is created. If there's an active round, it's voided (`edited`), and a new round opens on the new revision. The decision is Proposed until both agree to the new revision.
- **Needs discussion (either person, R1).** The active round is voided (`needs_discussion`), and the decision shows Needs discussion. When it's ready, either person asks to agree. That opens a new round on the current revision, and both agree again.

Once a version has been made from it, or its direction change has been applied, the decision is fixed permanently (R1, E1). It can't be edited (title included) or reopened, and further changes need a new decision.

### 5.4 Direction

1. The direction is created with direction revision 1, based on brief revision 1, and round 1 opens on it.
2. While Exploring, any meaningful change creates a new direction revision and a new round. If the old round held an agreement, it's voided (`edited`). Meaningful changes include:
   - the client revising the brief
   - either person adding or editing words, lines or boundaries
   - the designer adding or retiring comparisons. A change to a comparison always retires it and adds a new one, which needs fresh picks (C4).
3. Reference edits create no revision.
4. Each person picks. They can change their pick until the other has picked (R3). Once both picks exist, the reveal happens, both picks become final, and the direction line is settled. Settling the line is a meaningful change, so it creates a new direction revision.
5. Both agree in the active round, and the direction becomes Agreed and locked. The brief locks with it.

6. After that, the direction is locked. Changes only happen through a decision (D3):
   1. Either person proposes a decision with `changesDirection`.
   2. Both agree to its revision.
   3. The designer applies the change, creating a direction revision with `fromDecisionRevisionId`. It keeps the same brief revision (E3), and only one can be made per decision revision (E2). No direction round opens, and the direction stays Agreed. The decision is now fixed (E1). If the decision revision was direction-only, its feedback sources become Resolved (G1), except any that another open decision still holds (F1).
   4. History shows both the original direction agreement and the decision-authorized change (3.4).

---

## 6. Browser demo now, Supabase later

**Known Phase 1 limitation: two tabs (revision 9).** Each browser tab keeps its own copy of the demo and saves the whole copy to the same storage key. With two tabs open, the last tab to save wins, and the other tab's newer work is lost. This is accepted for Phase 1: the demo is meant to be used in one tab. Phase 2 removes it, because each change is saved to the database on its own.

**Demo (Phase 1).** The saved demo becomes one object holding flat lists, one per record type, linked by ids. These are the same shapes as the database tables.

```
{
  viewAs: 'designer' | 'client',
  people, projects, members, briefRevisions,
  directions, directionRevisions /* fromDecisionRevisionId */, directionWords, comparisons, picks, directionLines, boundaries, references,
  conceptExplorations, concepts, deliverables, versions /* madeFromDecisionRevisionId */, reviewOutcomes,
  feedback, replies, smallFixes, reopenings,
  decisions, decisionRevisions, revisionSources, revisionDeliverables,
  agreementRounds, agreements,
  callNotes, events
}
```

The worked-out values become small helper functions in `lib.ts`, the same idea as today's `latestVersion`:

| Helper | What it works out |
|---|---|
| `currentRevision` | A decision's or direction's highest-numbered revision |
| `directionAt` | The words, lines, boundaries and comparisons that applied at a given direction revision |
| `isAgreed` | Whether a direction or decision is agreed |
| `decisionStatus` | Proposed, Agreed or Needs discussion |
| `reviewState` | A version's review state |
| `approvedVersion` | A deliverable's approved version |
| `feedbackStage` | A feedback item's stage, by the five checks in 5.1 in their order (small fix, In a decision, Resolved by decision, Responded, Received), reading only each decision's current revision |
| `decisionKind` | Ordinary, mixed or direction-only, worked out from a revision's `changesDirection` and its number of deliverables (3.13) |
| `resolvingEvent` | For a feedback item and a relevant decision: the sent version or applied direction revision that resolves it, if any (5.1) |
| `conceptStatus` | Developed, Explored or Exploring, within its exploration |
| `activeConcept` | The active approach: the Developed concept whose decision became Agreed most recently, with ties going to the higher decision number (D1, C6) |
| `isExplorationClosed` | Whether any concept in an exploration has ever been Developed, judged from agreement-round history including voided rounds, so it takes no new concepts (D2, E5) |
| `isDecisionFixed` | Whether a version or a direction revision points to one of the decision's revisions (R1, E1) |
| `decisionOf` | A version's decision, worked out through `madeFromDecisionRevisionId` (C5) |
| `directionCoveredBy` | Which agreement covers a direction revision: its direction round, or the decision round of its `fromDecisionRevisionId` (D3) |
| `isRevealed` | Whether a comparison has been revealed |

**What the demo can't enforce.** The demo runs in one browser, with a switch between the designer's and the client's view, so all the data is in that browser. The screens will hide the other person's pick until both have picked, and hide drafts from the client view. But the data itself isn't private. Real privacy comes from Supabase access rules in Phase 2.

**Storage key.** The demo will save under a new key, `mysa-demo-v2`. Data saved under `mysa-demo-v1` won't be read, so visitors get the fresh demo. Nothing real is lost.

**Demo content (Task 2, for orientation only).** Fenwick House becomes:
- one deliverable, Wordmark, with V01 to V03, and V03 set as current
- direction revision 1, holding today's words, lines and boundaries
- decision revision 1 for each of Decision 01 and Decision 02
- V02 pointing to Decision 01, revision 1, and V03 to Decision 02, revision 1 (`madeFromDecisionRevisionId`)
- round 1 records for their existing agreements
- review outcomes of "changes requested" for V01 and V02
- Ravi's V01 comment (`f2` today) as a reply to Clara's `f1`

---

## 7. How Supabase will enforce the rules (Phase 2)

Plain-language notes, so we know each rule can really be enforced. Nothing here is built yet.

**Links and membership**
- **Real links.** Every id field (`versionId`, `deliverableId` and so on) becomes a **foreign key**: the database refuses an id that doesn't point to a real record. This is the gap TypeScript couldn't close, as we saw in Step 2.3.
- **One designer, at most one client:**
  - Members are unique per project and role, so there can't be a second designer or a second client.
  - Members are also unique per project and person, so one person can't be both.
  - Creating a project and its designer membership happens in one database function, so a project can't exist without its designer.
- **Replies and agreement rounds:** two optional links (or link pairs) plus a check that **exactly one** is filled. This is called an "exclusive arc". It avoids the ambiguous type-plus-id pattern.

**Rounds and agreements**
- **A round's revision belongs to its subject.** A two-column link checks the pair (decision, decision revision) against the decision revisions, and the same for the direction. This is a "composite foreign key". A round can't point at another decision's revision.
- **One active round per subject:** a uniqueness rule that applies only to rounds without `voidedAt` (a "partial unique index").
- **One agreement per member per round, and one pick per member per comparison:** uniqueness rules.

**Revisions (A2, A3)**
- **Revisions are numbered and only added.** Revision numbers are unique per decision, per direction, and per project for the brief. Decision revisions, their sources and deliverables, direction revisions and brief revisions get no update or delete permission.
- **Direction parts are retired, not changed.** Words, comparisons, direction lines and boundaries get no delete permission. Their only allowed update is setting `removed_in_revision` once. There are no exceptions: a comparison's options and word can never be updated. A change retires the comparison and adds a new one, and the picks stay with the old comparison (C4).
- **Edits, revisions and rounds change together (R2).** Saving a meaningful edit does all of these in one step (a **transaction**):
  1. adds the new revision
  2. retires and adds the affected parts
  3. voids the active round
  4. opens the new round

  An edit can never leave an old agreement counting, or a round pointing at an old revision.
- **Presentational edits (A1).** The decision title and references can be updated in place. A database rule (a "trigger") writes the change to the event log, so every edit is in History (A5).

**Reviews and versions**
- **One review outcome per version:** a uniqueness rule on `versionId`. Only the project's client member can add one, and only for a version that has been sent.
- **Version numbering:**
  - Unique per deliverable and number.
  - `made_from_decision_revision_id` is a foreign key to decision revisions (C5).
  - At most one version per decision revision per deliverable: a uniqueness rule on the pair. Because a decision can't gain revisions after its first version (R1), this also means at most one version per decision per deliverable.
  - The function that creates a version from a decision checks three things: the revision is the decision's current revision, the decision is Agreed on it, and the revision names the version's deliverable.
  - The current version must be a version of the same deliverable. This is another composite foreign key.
  - The current version must have been sent and approved (C1, revision 9). The database function that sets it checks this.
- **Small fixes (C2, A4).** The function that saves a small fix checks that its version is the feedback's deliverable, has been sent, and has a higher number than the feedback's version.

**Privacy and ownership**
- **Hidden picks.** Row-level security (RLS) is a rule attached to the picks table. A member can read their own pick at any time, and the other member's pick only once both picks for that comparison exist. Until then the database doesn't send it at all.
- **Changing picks (R3).** A member can update their own pick only while the other member's pick doesn't exist. After that, no update is allowed.
- **Drafts hidden from the client.** An RLS rule on versions: the client member can read a version only when `sentAt` is set. The same applies to anything attached to a draft.
- **Only your own records.** RLS rules make sure a member can only add agreements, picks, review outcomes, reopenings and replies as themselves.
- **Never rewritten.** Brief revisions, agreements, picks after the reveal, review outcomes, small fixes, reopenings and events get no update or delete permission. Rounds can only have `voidedAt` set once.
- **Fixed decisions (R1, E1).** A decision is permanently fixed once either of these exists:
  - a version whose `made_from_decision_revision_id` is one of its revisions
  - a direction revision whose `from_decision_revision_id` is one of its revisions

  Three functions refuse to act on a fixed decision:
  - the title-edit function (the title is otherwise updatable in place)
  - the revision-adding function
  - the Needs discussion function

  The check is a calculation, so there's no stored "fixed" flag.

**Concepts and cross-table rules**
- **Concept explorations.** `concept.exploration_id` is a required link. The exploration must be in the same project, which is checked with a composite foreign key.
- **Closed explorations (D2, E5).** The function that adds a concept refuses if any concept in that exploration has **ever** been Developed. That's checked against the agreement-round history, including voided rounds: some decision revision with that concept's `concept_id` must have had a round holding both agreements. Rounds are never deleted, so a closed exploration can't reopen. Existing concepts are never moved or changed.
- **Active approach (D1, C6).** This is a view, a saved query, that sorts the Developed concepts by when their decision became Agreed (latest first), then by decision number (highest first), and takes the first. Nothing is stored.
- **Decision-authorized direction changes (D3).**
  - `direction_revisions.from_decision_revision_id` is a foreign key to decision revisions.
  - **A uniqueness rule on `direction_revisions.from_decision_revision_id`** means one decision revision can authorize only one direction revision (E2). The rule ignores rows where the field is empty, so ordinary revisions are unaffected.
  - The function that applies the change does all of it in one transaction. First it checks:
    - the direction is Agreed
    - the decision revision has `changes_direction`
    - the decision is Agreed on that exact revision
    - both belong to the same project
  - Then it adds the direction revision and retires and adds the parts. It leaves the direction's rounds untouched.
  - It copies `brief_revision_id` from the previous direction revision and doesn't accept a new one (E3).
  - A trigger backs this up. When a direction revision with `from_decision_revision_id` is added, the trigger compares its `brief_revision_id` with the highest-numbered earlier revision of the same direction, and refuses the row if they differ.
  - A plain check rule can't do this, because it only sees the row being saved.
  - Adding that direction revision makes the decision fixed (E1), because the fixed-decision check above now finds it.
  - Outside this function, no direction revision can be added once the direction is Agreed.
- **Rules that span several tables** go into small database functions, so the check and the change happen together. For example:
  - "a source feedback item must be on a deliverable the same revision names, **unless** the revision is direction-only, in which case it must be on any deliverable in the same project" (G1)
  - "a decision revision names at least one deliverable unless `changes_direction` is true **and** `concept_id` is empty" (E4, F2). The revision and its deliverable links are saved by one function in one transaction, and the count is checked at the end of it. Revision deliverable rows can't be deleted afterwards, so the count can't drop later.
  - "a version can only be made from an agreed decision, for a deliverable its current revision names"
- **Revision source lists (3.13).**
  - The function that saves a decision revision writes its sources and deliverables in the same transaction. The full list must be given each time, because nothing is copied from the previous revision.
  - It then checks every source against the new revision's kind.
  - Revision sources and revision deliverables get no update or delete permission, so older lists stay exactly as saved.
- **No limit on decisions per feedback item (F1).** No uniqueness rule is placed on `revision_sources.feedback_id`. The only rule is the existing one: unique per revision and feedback item.
- **Worked-out values become database views:** saved queries that calculate stage, status, approval, the current revision and "the direction at revision N" on request.
  - The **feedback-stage view** follows 5.1 exactly, in the same order:
    1. a small fix dated at or after the cycle start
    2. **any** current-revision decision that is Proposed or Agreed with no resolving event for the item at any time, giving In a decision
    3. **any** current-revision decision with a resolving event at or after the cycle start, giving Resolved
    4. a designer reply in the cycle, or a current-revision decision in Needs discussion, giving Responded
    5. otherwise Received

    Steps 2 and 3 are "exists" tests across all of the item's relevant decisions, so no single decision decides the stage on its own (F1, option B).
  - It joins each feedback item only to the **current** revision of each decision: the highest-numbered revision, which a helper view works out.
  - Older revisions' sources are never joined, so they can't affect a stage. They're still readable for History.

---

## 8. Decided product answers (9 Dec 2026)

| # | Question | Answer | Where applied |
|---|---|---|---|
| Q1 | Does every comparison belong to one word? | Yes | 3.4 (`wordId` required) |
| Q2 | Keep want / avoid boundaries? | Yes, in Direction | 3.4 |
| Q3 | What shows before a current version is set? | The latest available version, labelled "No current version selected" until the designer chooses | 3.6 |
| Q4 | Who creates feedback? | Only the client. The designer responds with replies. | 3.9, 3.10 |
| Q5 | Which version resolves feedback in a multi-deliverable decision? | The version of the feedback's own deliverable made from that decision, when it's sent for review | 5.1 step 3 |
| Q6 | Reopened feedback returns to? | Received. The previous resolution stays in History. | 3.11, 5.1 |
| Q7 | Approval and current version | Option B: the designer is prompted and must confirm | 3.8, 5.2 |
| Q8 | Needs discussion and existing agreements | New agreement rounds. Old agreements stay recorded; only the active round counts. | 3.12 |
| Q9 | Editing the brief | The client can edit until the direction is agreed; every revision is kept and the original is never overwritten | 3.3 |
| Q10 | Can clients see drafts? | No. They see a version once it's sent for review. In History, the client doesn't see a version's creation until it has been sent (revision 9, D3). | 3.6, 7 |
| Q11 | Who proposes decisions? | Both. Both must agree. | 3.13 |
| Q12 | Can approvals be withdrawn? | No. A later approval can supersede an earlier one; nothing is deleted. | 3.8 |
| R1 | Can an agreed decision go to Needs discussion? | Yes, until the first version is made from it. After that it can't be reopened; changes need a new decision. *Extended by E1: also fixed once a direction change is applied from it.* | 3.12, 3.13, 5.3 |
| R2 | Does editing what's being agreed start a new round? | Yes, for a brief revision after someone agreed the direction, and for an edit to a decision's content after an agreement exists. The round is voided and both agree again. A purely presentational change doesn't void it. | 3.3, 3.12, 3.13 |
| R3 | Can a pick change before the reveal? | Yes, until the other person has picked. Once both picks exist, they're revealed and final. | 3.4, 7 |
| R4 | Approved but not current | A quiet "Approved · Not current" line, shown while the version is the latest approved one and isn't current. It goes when it becomes current or a newer approval supersedes it. | 3.8, 5.2 |
| A1 | Presentational or meaningful? | By field. A decision's title is presentational. Its statement, changes, stays, why, deliverables, sources, `conceptId` and `changesDirection` are meaningful. Every brief revision is meaningful. | 3.3, 3.12, 3.13, 7 |
| A2 | Keep a decision's earlier wording? | Yes, as numbered decision revisions. Each round references its exact revision, and every meaningful edit adds a revision. | 3.12, 3.13, 7 |
| A3 | Do direction edits void the round? | Yes, for words, direction lines, boundaries, comparison options or meaning, and brief revisions. References don't. Earlier wording is recoverable through direction revisions. | 3.4, 3.12, 5.4, 7 |
| A4 | Must a small fix name a later version? | Yes: same deliverable, sent, and a higher number than the feedback's version | 3.11, 4, 7 |
| A5 | Who edits a decision? | Either person, until the first version is made. Meaningful edits add a revision and a new round; title edits don't. Every edit is in History. *Extended by E1: editing also stops once a direction change is applied.* | 3.13, 5.3, 10 |
| D1 | When an Explored concept returns, what happens to the earlier one? | Both may show Developed, each with its own history and decision. The most recently developed is the active approach, worked out from agreement dates. | 3.5, 4, 6, 7 |
| D2 | Can concepts join an exploration after one is developed? | No. The exploration is closed to new concepts; new ones start a new exploration. Existing concepts are unchanged. | 3.5, 4, 7, 10 |
| D3 | How does a `changesDirection` decision change the locked direction? | Applying it creates a direction revision with `fromDecisionRevisionId`. The decision's agreement authorizes it, no new direction round is needed, and the direction stays Agreed. This is an explicit exception to "the active round points to the current revision". | 3.4, 3.12, 5.4, 7, 10 |
| E1 | Does applying a direction change fix the decision? | Yes. It's fixed permanently once a version is made from it **or** a direction change is applied from it: no edits, no title change, no Needs discussion. | 3.12, 3.13, 4, 5.3, 6, 7, 10 |
| E2 | Can one decision revision authorize several direction changes? | No. Exactly one direction revision per authorizing decision revision. | 3.4, 4, 7 |
| E3 | Can a decision-authorized change revise the brief? | No. The brief stays locked; the new direction revision keeps the same `briefRevisionId`. | 3.3, 3.4, 4, 7 |
| E4 | Can a `changesDirection` decision name no deliverables? | Yes. Zero or more when `changesDirection` is true; one or more otherwise. *Refined by F2: zero only when it isn't developing a concept.* | 3.13, 4, 7 |
| E5 | Does an exploration reopen if a development is undone? | No. It stays closed permanently once any concept in it has ever been Developed. | 3.5, 4, 6, 7 |
| G1 | How is feedback that leads to a direction-only change linked and resolved? | A direction-only revision (`changesDirection` true, zero deliverables) may list sources from any deliverable in the project. They stay In a decision until its direction revision is applied, and applying it during the feedback's current cycle resolves them. Ordinary and mixed revisions keep the deliverable-based rules; applying a mixed decision's direction change resolves nothing on its own. *With F1 (option B): unless another open decision still holds a source.* | 3.4, 3.9, 3.13, 4, 5.1, 5.3, 5.4, 6, 7, 10 |
| F1 | Can a feedback item be a source in more than one decision at a time? | Yes, with no limit. **Option B:** the stage takes all currently relevant decisions into account. It stays In a decision while any Proposed or Agreed one hasn't resolved it, and is Resolved by decision only when none remains unresolved and at least one resolved it in the current cycle. | 3.13, 4, 5.1, 7 |
| F2 | Can a decision revision with a `conceptId` name no deliverables? | No. It must name at least one. A direction-only revision can't develop a concept. | 3.5, 3.13, 4, 7 |

**Additional rules (9 Dec 2026)**

| # | Rule | Where applied |
|---|---|---|
| C1 | Only a version that has been sent for review can be set as current. A draft can't. | 3.6, 3.7, 5.2, 7 |
| C2 | A small fix must name a sent version of the same deliverable as the feedback it resolves (tightened by A4). | 3.11, 7 |
| C3 | The client can leave feedback on an approved version. It starts as Received and doesn't withdraw or affect the approval. A change goes through a new decision. | 3.8, 3.9, 5.2 |
| B | A concept becomes Explored only when another concept in the same concept exploration is developed. | 3.5, 4, 7 |
| C4 | Comparisons are never edited in place. Any change retires the comparison and adds a new one, with or without picks. Old picks and lines are kept. | 3.4, 4, 5.4, 7, 10 |
| C5 | A version points to the exact decision revision that authorized it (`madeFromDecisionRevisionId`). The decision is worked out through it. | 2, 3.7, 3.13, 4, 5.1, 5.3, 6, 7 |
| C6 | Active-approach tie-breaker: if two developing decisions became Agreed at the same time, the higher decision number wins. Nothing is stored. | 3.5, 4, 6, 7 |

---

## 9. Remaining questions

None. E1 to E5, G1, F1 (option B) and F2 are decided (section 8), and no open product questions remain in the model.

**Implementation note (not a product question).** In the demo's Direction screen, "one save, one direction revision" means edits should be gathered and saved together, for example with a Save button, instead of every keystroke creating a revision. This will be designed in the Creative Direction task (Task 9).

---

## 10. Access rules (plain language, nothing implemented yet)

Both members can see everything in their project, except:
- the other person's pick before the reveal
- the client can't see drafts, or anything attached to a draft

Nobody outside the project sees anything. The public demo is separate: it has no accounts, and its role switch is a viewing aid, not access control.

| Area | Designer can | Client can |
|---|---|---|
| Project | Create it, invite the client, edit name and type, add the Meet link, archive it | View it, join through the invite |
| Brief | View all revisions | Add revisions until the direction is agreed (each one creates a direction revision); view all revisions |
| Direction words | Pick words from the brief; add, edit or remove words until agreed (each save creates a direction revision) | Add, edit or remove words until agreed |
| Comparisons | Create pairs; change a pair only by retiring it and adding a new one, with or without picks (C4); each creates a direction revision | View |
| Picks | Make their own and change it until the other has picked (R3); after the reveal it's final; see the other's pick only after the reveal | The same |
| Direction lines | Write, confirm or edit the shared phrase until agreed; their reading is kept when picks differ | Write, confirm or edit the shared phrase until agreed; their reading leads when picks differ |
| Boundaries | Add, edit or remove until agreed (direction revision) | Add, edit or remove until agreed (direction revision) |
| References | Add, edit or remove; no revision, no effect on agreement | The same |
| Agree to direction | Their own agreement in the active round | Their own agreement in the active round |
| Direction history | View every direction revision and round, including decision-authorized changes | The same |
| Change the locked direction | Apply the change from an agreed `changesDirection` decision, once per decision revision, without changing the brief (D3, E2, E3) | Agree to that decision; can't edit the locked direction directly |
| Concept explorations and concepts | Create explorations; add concepts only to an exploration in which no concept has ever been Developed (D2, E5); edit concepts | View; discuss and develop them through decisions |
| Deliverables | Create, rename, reorder | View |
| Versions | Create, edit while a draft, send for review, set a sent version as current (C1) | View once sent |
| Review | Never | Approve or request changes on a version in review (one outcome per version) |
| Feedback | Reply; resolve with a small fix naming a later, sent version of the same deliverable (C2, A4) | Create on sent versions, including approved ones (C3); reopen resolved feedback with a note |
| Replies | Write their own | Write their own |
| Decisions | Propose; edit the title or content until the decision is fixed (A5, E1), saving each revision's complete source list; a direction-only revision may cite feedback from any deliverable (G1); mark Needs discussion until fixed (R1, E1); ask to agree again; start versions once agreed; apply a direction change once agreed | Propose; edit the title or content until the decision is fixed (A5, E1), with the same source rules; mark Needs discussion until fixed (R1, E1); ask to agree again |
| Decision history | View every revision and round | The same |
| Agree to a decision | Their own agreement in the active round | Their own agreement in the active round |
| Call notes | Write their own; start a decision from one | Write their own; start a decision from one |
| History | View | View |

Across every area:
- A person can only ever record their own pick, agreement, review outcome, reopening or reply.
- Nothing in History is edited or deleted.

---

## 11. Where the current demo conflicts with the agreed direction

These are findings only. Nothing has been changed. They're unchanged from revision 1, with conflicts 15 to 17 added in revision 2, 18 in revision 3, and 19 in revision 4.

| # | Current behaviour (file) | Agreed direction |
|---|---|---|
| 1 | Feedback becomes "Addressed" as soon as a decision is agreed (`views/DecisionsView.tsx`, `agreeDecision`) | Resolved only when the version of its own deliverable, made from that decision, is sent |
| 2 | The designer's comments are saved as feedback marked "Addressed" (`views/WorkView.tsx`) | Only the client creates feedback; the designer replies |
| 3 | There are no replies | Flat replies on feedback and decisions |
| 4 | The "current" version is the newest one (`lib.ts`, `latestVersion`, used across views) | Current is the designer's choice; latest and approved are separate |
| 5 | A version's `status` can be "approved" while an approval record also exists (`views/ReviewView.tsx`) | One review outcome per version; the approved outcome is the only approval record |
| 6 | One version line and one approval per project | Deliverables, each with its own versions and approval |
| 7 | A new version is blocked while the newest is a draft or in review (`views/DecisionsView.tsx`, `startVersion`) | To revisit per deliverable in the Work and Decisions tasks |
| 8 | The decision form offers only "open" feedback, and only the designer can record decisions (`components/DecisionDialog.tsx`, `views/DecisionsView.tsx`) | Feedback can join from Received or Responded; both people can propose |
| 9 | Decisions have no Needs discussion state and no deliverables | Both are part of the agreed direction |
| 10 | Direction is words and phrases with a plain agree step (`views/DirectionView.tsx`) | A/B comparisons, hidden picks, reveal, "Neither, I'll explain", both readings |
| 11 | Six rail sections, with Review as its own page (`lib.ts`, `SECTIONS`) | Overview, Direction, Work, Decisions, History; review on each version's page |
| 12 | There are no concepts, call notes, members or Meet link | All part of the MVP |
| 13 | History is rebuilt from records, so some events can't be shown (`views/HistoryView.tsx`) | A stored event log (3.15) |
| 14 | People are names stored as text on the project | Members with roles (accounts in Phase 2) |
| 15 | The brief (`intent`) is a single field and would be overwritten if edited | Brief revisions with the original kept |
| 16 | `status: 'agreed'` is stored as well as the agreement dates, so the two could disagree (`views/DirectionView.tsx`, `views/DecisionsView.tsx`) | Agreed is worked out from the active round |
| 17 | The client can see draft versions in the demo (the Work view shows all versions) | Clients see versions only once sent |
| 18 | Any version can become "current" just by being newest, including a draft (`lib.ts`, `latestVersion`) | Only a sent version can be current, and only by the designer's choice (C1) |
| 19 | Adding a direction phrase erases both agreements (`dir.agreements = {}`), leaving no record that anyone agreed or what they agreed to (`views/DirectionView.tsx`) | Direction revisions; an edit voids the round but keeps it and its revision |

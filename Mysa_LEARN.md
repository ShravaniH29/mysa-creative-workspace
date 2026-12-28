# Mysa — Learn.md

> A living learning guide documenting what Mysa is, what we build, why we build it, how it works, where it lives in the code, and how to explain it to a new contributor or interviewer.

**Maintenance:** Update this document as the owner shares Claude conversations and confirms progress. Mark work Complete, In progress, or Planned. Never describe planned work as implemented.

**Merged on 9 Dec 2026.** This file combines two learning records into one:
- **The original Learn.md** (sections 1 to 13 and the Step 2.3 and 2.4 walkthroughs). It is the authoritative record for everything up to Step 2.4 Part B. Its text is kept as it was written.
- **The second file, `Mysa_LEARN.md`**, started on 9 Dec 2026 in a session that couldn't see the original. It is the authoritative record for Phase 1, Task 1. Its short summaries of Steps 2.1 to 2.4B are kept too, under "Additional notes from the second learning file", because some of them hold notes or exercises the original doesn't.

What changed during the merge:
- **One move, no deletions.** The "Part B: Versions, feedback, decisions and approvals" walkthrough, which sat at the very end of the original after section 13, now sits inside section 9 (Step 2.3), just before the Part B result it belongs to.
- **Status updates.** The progress log and the second file's approval table are both kept (section 11).
- **Additions.** New material is marked as such: the Phase 1 and Phase 2 plan, the updated working agreement, the project map, the Task 1 entries, an exercise tracker, an updated interview explanation and new update-protocol points.
- **The second file's opening notes** ("About this file" and "Not yet merged") were replaced by this note, because they described a merge that hadn't happened yet.

## 1. What is Mysa?

Mysa is a creative collaboration workspace that keeps a project's original intent connected to the work, feedback, decisions, versions, and approval.

**Product promise:** “Keep the idea, the work, and the decisions connected.”

**Principle:** “Project tools track the work; Mysa keeps the reasons.”

Mysa is not a generic project-management tool, chat app, file manager, client portal, or replacement for Figma, Notion, or Drive. Its distinctive value is preserving the relationship between creative intent and the decisions shaping the work.

## 2. The product journey

1. **Direction** — understand the client's words and translate them into shared creative direction.
2. **Work** — explore concepts and develop deliverables through versions.
3. **Feedback** — attach observations to the specific version they refer to.
4. **Decisions** — record what changes, what stays, and why.
5. **Approval** — approve a specific deliverable and version.

```text
Client intent
    |
    v
Creative direction
    |
    v
Concept / deliverable
    |
    v
Version 01 <--- Feedback about this version
    |
    v
Decision (what changes/stays, and why)
    |
    v
Version 02
    |
    v
Review / approval of a specific version
```

### Product language

| Item | Meaning |
|---|---|
| Feedback | “What am I noticing?” |
| Decision | “What are we changing or keeping, and why?” |
| Agreement | Shared commitment to a decision |
| Version | Revision resulting from an agreed decision |
| Approval | Client accepts a specific outcome/version |

Conversation is not automatically a decision; agreement is not approval; newest version is not automatically current or approved.

## 3. Settled product decisions

- Canonical baseline is the live Fenwick House website; evolve it rather than redraw from scratch.
- Quiet Editorial identity: lavender/purple lead, warm paper/plum/clay supporting tones; actual client work sits on white.
- Marketing can be expressive/editorial; workspace stays visually quiet but interactive.
- Preserve useful existing typography, colors, and copy. Avoid generic AI gradients/glows and avoid making Mysa look like Aura's cream/paper/clay direction.
- Direction: client and designer independently select A/B visual interpretations for each direction word; selections stay hidden until both choose, then reveal alignment/differences.
- Client's original intent remains visible; designer interpretation remains visible too. If they differ, client's view leads.
- Feedback lifecycle: **Received → Responded → In a decision → Resolved**. A response does not resolve feedback; inclusion in a decision does not mean agreement.
- Track current version separately from newest and approved version.
- Concepts are real objects in Work; explore/compare, then develop the selected concept into versions.
- Adopting a concept is a decision requiring both; its work becomes Version 01.
- Feedback is resolved when the version built from its decision is sent for review.
- Each deliverable has its own versions, current version, and approval.
- Approval applies to a specific deliverable/version, not the whole project.
- MVP: one designer and one client.
- Project nav: Overview, Direction, Work, Decisions, History. Project conversation is accessible from every project page.
- Conversation is contextual and purposeful, not generic chat; calls can use Google Meet.
- Demo is account-free with Designer/Client switching; real projects use signed-in identity.
- No formal user research has been conducted; do not claim assumptions are validated.
- Imagery waits for a mood board and is used only when meaningful.
- Preserve “Good work begins with being understood.” as message/history, not a return to the old cream visual direction.

## 4. Technical direction

Agreed direction with Claude:
- Frontend: React + TypeScript
- Build tool: Vite
- Backend, database, auth, storage, realtime: Supabase
- Hosting: Netlify

Planned staging:

```text
Recover original source
        |
Migrate marketing frontend
        |
Move demo into React
        |
Plan database schema/access rules
        |
Authentication + real projects
        |
Connected collaboration features
```

The original prototype uses HTML/CSS/vanilla JavaScript and browser `localStorage`; it did not provide shared accounts, server persistence, or realtime collaboration.

### Phase 1 and Phase 2 plan (added 9 Dec 2026)

The staging above was refined into two phases on 9 Dec 2026. "Plan database schema/access rules" became **Phase 1, Task 1: data model**, and is written up in `docs/data-model.md`.

**Phase 1: a portfolio-ready product, as the browser demo** (saved in the browser, no accounts).

The Phase 1 order agreed on 9 Dec 2026:
1. Data model
2. Quiet Editorial tokens
3. New navigation
4. Deliverables and current version
5. Feedback lifecycle and replies
6. Decisions
7. Approval per deliverable and Overview
8. Concepts
9. Creative Direction A/B
10. Conversation panel
11. Fenwick House SVG work
12. Marketing site pass
13. Full check and deploy

**Phase 2: real accounts.**
- Supabase tables and access rules
- Sign-in and projects
- The client invite link
- Moving each feature onto the database
- File uploads and unread markers
- Hardening and deploy

Product decisions themselves live in `docs/data-model.md` and the Product & Design Understanding doc, not here. This file records what was learned.

## 5. Learning workflow

The owner is a product/UI designer learning frontend. The preferred collaboration style:
- Small, manageable groups.
- Review screenshots of actual code before suggesting edits when working hands-on.
- Give file path, approximate location, exact code to find/insert/replace.
- Explain what and why in beginner-friendly language.
- Read and understand existing code rather than retype it.
- Owner makes changes and tests; debug together.
- Avoid replacing whole files by default.
- Wait for confirmation before next group.
- Gradually build independence.

### Git practice

Meaningful working checkpoints:

```bash
npm run build
git status
git add .
git commit -m "Clear checkpoint description"
```

Temporary experiments do not need a commit if fully restored and `git status` is clean. A local commit is not the same as pushing to GitHub; no remote push is confirmed here.

### Updated working agreement (from 8 Dec 2026, added during the merge)

The workflow above was used up to Step 2.4 Part B. From 8 Dec 2026 the owner changed how the work is done, to move faster towards a finished product while still learning.

**The owner's role:** makes product and design decisions; reviews proposals; explicitly approves or rejects each task; tests with guidance.

**Claude's role:**
- examines the code before proposing anything
- proposes small tasks, each covering what, why, which files, how it will work, the expected result, risks, and its link to product decisions
- **waits for explicit approval before changing any file**
- implements only the approved scope
- verifies the result and reports honestly what passed, what failed and what couldn't be tested
- keeps this learning file up to date

**Learning without hand-coding:** after each task, Claude explains what was built and why. Optional exercises are about inspecting and understanding, not editing code, unless the owner asks for a coding exercise.

**Each task entry in this file covers ten points:**
1. objective
2. product reasoning
3. files
4. implementation
5. technical concepts
6. design decisions
7. testing
8. learning exercises
9. issues and limitations
10. progress status

Proposed work is never recorded as implemented, and implemented work is never recorded as verified unless it was actually tested.

## 6. Original prototype and migration

Original source:
- `app.js` — 938 lines
- `index.html` — 375 lines
- `style.css` — 607 lines

The original files were retained under `public/legacy/` in the migrated project.

### Group 1 — Marketing migration
**Status: Complete / owner checked**

Moved marketing landing page into React + TypeScript + Vite, retaining useful original copy and styling. Owner ran `npm install`, `npm run dev`, and checked the page, section navigation, phone-width layout, and horizontal overflow.

### Group 2 — Demo migration
**Status: Demo route and project workspaces confirmed working; more interaction checks may remain**

Group 2 moved the browser demo into React components while preserving demo content and styling.

```text
src/
  App.tsx
  demo/
    DemoApp.tsx
    types.ts
    seed.ts
    lib.ts
    store.tsx
    components/
    views/
```

Demo projects: Fenwick House and Lumen Ceramics.

## Map of the project (from the second learning file)

| Path | What it's responsible for |
|---|---|
| `index.html` | The single HTML page the whole app runs inside. Loads fonts and `src/main.tsx`. |
| `src/main.tsx` | Starts React, turns on routing (`BrowserRouter`), loads the stylesheet |
| `src/App.tsx` | Top-level routes: `/` landing page, `/demo/*` demo, everything else Not found |
| `src/styles/baseline.css` | The original Mysa stylesheet, unchanged |
| `src/marketing/` | The landing page, one component per section. `links.ts` holds where its buttons go. |
| `src/demo/types.ts` | The shape of the demo's data |
| `src/demo/seed.ts` | The demo's starting content (Fenwick House, Lumen Ceramics) |
| `src/demo/lib.ts` | Shared helpers and lookup tables |
| `src/demo/store.tsx` | The demo's shared state, browser saving, role switch, messages, dialogs |
| `src/demo/components/` | Reusable pieces: workspace frame, status tags, artwork, dialogs |
| `src/demo/views/` | One file per demo screen |
| `public/_redirects` | Tells Netlify to send every address to the app, so deep links work |
| `public/legacy/` | The original prototype, kept for comparison until Group 2 is signed off |
| `docs/data-model.md` | The proposed data model (Task 1) |
| `Mysa_LEARN.md` | This learning record (row added during the merge) |

---

## 7. Group 2.1 — Demo route

**Status: Complete; committed locally**

Checkpoint:
- Commit: `c2737c2`
- Message: `Step 2.1: demo route`
- Branch: `master`

Git was initialized locally and user name/email configured. `git status` later showed a clean working tree.

Owner verified:
1. Marketing page opens at `localhost:5173`.
2. “Open the demo workspace” leads to `/demo`.
3. `/demo` shows Fenwick House and Lumen Ceramics.
4. Fenwick House opens with its existing brief, V03, feedback, and decisions.
5. Lumen Ceramics opens with its own brief and direction status.

This confirms the real Group 2 demo is present, not a placeholder workspace.

### Additional notes from the second learning file (Step 2.1)

These notes are copied word for word from the second learning file. Some of them overlap with the walkthrough above; they're kept so nothing from either file is lost. Exercise status is tracked in the exercise tracker near the end of this file.

**Objective.** Give the demo its own address.

**What we learned.**
- **Component.** A function that returns what should appear on screen. Its name starts with a capital letter.
- **Route.** A rule like "when the address is X, show component Y". `App.tsx` holds them.
- **`/demo/*`.** Matches `/demo` and anything after it, so the demo can handle its own inner pages such as `/demo/p/fenwick/overview`.
- **`import` / `export default`.** How one file uses a component defined in another.
- **`<Link>`.** React Router's version of `<a>`. It changes the page without a full reload.
- **`links.ts`.** Every landing page button reads its destination from one file, so a change happens in one place.

**Exercise (done).** Change `"/demo/*"` to `"/demo"`, visit `/demo/anything`, and see Not found. Then change it back.

**Note.** This step was written for the Group 1 folder, while you were working in the Group 2 folder. The real `DemoApp.tsx` was not overwritten. We checked this on 24 Nov.

**Status correction (merge, 9 Dec 2026).** The exercise above was marked "(done)" in the second file, but the owner never confirmed doing it. It's tracked as **pending**.

## 8. Group 2.2 — Data types (`src/demo/types.ts`)

**Status: Existing file reviewed; no duplicate file needed**

Group 2 already contained `src/demo/types.ts` (92 lines). Windows Media Player opening it was a file-association issue; `.ts` is TypeScript source and should be opened in VS Code.

The file defines shapes such as `Role`, `StatusKey`, `Direction`, `Reference`, `Version`, `Feedback`, `Decision`, `Approval`, `Project`, and `DemoState`.

### Type analogy

A TypeScript type is like a form/template describing what information an object must contain. It is not the actual project content; it defines the expected structure.

### Version-feedback-decision relationship

A decision's `versionId` points back to the version the feedback was about. A later version's `basedOn` points back to the decision that produced it.

```text
Version v1
   |
   | Feedback attached to v1
   v
Decision d1
   versionId: 'v1'
   |
   | Version 2 created from d1
   v
Version v2
   basedOn: 'd1'
```

Memory aid: **the decision remembers which version was discussed; the new version remembers which decision shaped it.** This preserves the reason behind a revision.

### Additional notes from the second learning file (Step 2.2)

These notes are copied word for word from the second learning file. Some of them overlap with the walkthrough above; they're kept so nothing from either file is lost. Exercise status is tracked in the exercise tracker near the end of this file.

**Objective.** Understand how the demo describes its data.

**What we learned.**
- Types never reach the screen. They're checks for us while writing code, and they disappear when the app is built.
- `type Role = 'designer' | 'client'`: the `|` means "or", so only those exact words are allowed.
- `interface`: describes an object's named parts.
- `?` after a field name: optional.
- `string[]`: a list of text.
- `string | null`: text, or deliberately empty.
- `number`, `boolean`: other kinds of value.
- `Partial<Record<Role, string>>`: one optional entry per role. This is how "both people agreed" was stored.
- Ids link records together. For example, feedback stores `versionId` instead of containing the version.
- **Correction recorded on 24 Nov.** A decision's `versionId` points to the version its feedback was given on. A version's `basedOn` points to the decision it was made from. Each item points back to where it came from.

**Exercises.**
1. In `DemoApp.tsx`, write `const testRole: Role = 'admin'` and see the red underline. Remove it afterwards.
2. Rename `area` to `areaa` in `Feedback`, run `npm run build`, and read the list of files that break. Then undo it.

**Status (merge, 9 Dec 2026).** Both exercises are **pending**.

## 9. Group 2.3 — Seed data (`src/demo/seed.ts`)

**Status: In progress — Part A walkthrough received; experiments awaiting confirmation**

`seed.ts` contains initial demo data. `seedState()` returns a fresh starting state matching the `DemoState` type.

### Part A — file structure (Claude walkthrough: lines 1–36)

- `import type { DemoState } from './types'` imports the type for checking.
- `seedState(): DemoState` says the function returns data matching the `DemoState` shape.
- `role: 'designer'` starts the demo in Designer view.
- `projects: [...]` is the project list.
- Fenwick House details fill the `Project` shape.
- Direction content fills `Direction`.
- References contain titles, color swatches, and notes.

### Why a seed function?

Analogy: `seedState()` is a clean master copy of a starter kit. Each call creates fresh starting data. Resetting the demo discards browser-saved changes and calls the function again.

### Experiments planned

1. Temporarily change direction status `'agreed'` to `'done'`; observe TypeScript error; restore.
2. Temporarily edit the seed direction phrase, reload, and observe whether saved browser data still shows the old value.
3. Reset demo data and observe the changed seed phrase.
4. Restore original phrase and reset once more.
5. Run `npm run build` and check `git status`.

Temporary experiments need no separate commit if restored.

Part B (versions, feedback, decisions) and Part C (Lumen Ceramics and where seed is used) have now been documented. Part B Exercise 1 is confirmed complete; Exercises 2 and 3 remain for practice.



*(The Part B walkthrough below was moved here during the merge on 9 Dec 2026. It used to sit at the end of this file, after section 13.)*

### Part B — Versions, feedback, decisions and approvals (Claude walkthrough: lines 37–61)

**Status: Walkthrough received; exercises pending owner completion**

This section explains how the Fenwick House project history is represented in the seed data.

#### Versions (approximately lines 37–44)

Each version is an object matching the `Version` interface in `types.ts`.

- `id` is the identifier other objects use to refer to the version.
- `num` is the number displayed as V01, V02, and so on.
- `status` describes the version's review state. In the current seed, V01 and V02 are `changes_requested`; V03 is `in_review`, which is why the Review page shows V03 waiting for Clara.
- `basedOn` points to the decision that produced the version:
  - V01: `null` — nothing came before it.
  - V02: `'d1'`.
  - V03: `'d2'`.

The `art` values record the visual changes between versions. In the seed story:
- V01 begins with the rope monogram and italic treatment on a light background.
- V02 removes the rope monogram, changes the colors, and uses brass as an accent.
- V03 keeps that direction but increases the letter spacing (`track`) to create more breathing room.

**Memory aid:** The version's `art` object is a small recipe for how that version's visual treatment is drawn.

#### Feedback (approximately lines 45–50)

- `versionId` identifies the version the feedback refers to.
- `role` records who wrote it. Feedback can come from either the client or the designer.
- `link` can connect a note to a direction word such as `Coastal`; `null` means it is not linked to a direction word.
- `status` determines whether the note is open, in a decision, or addressed in this prototype.
- In the current seed, f1–f3 are `addressed`; f4 is `open`. The rail's Work & feedback count is based on feedback with status `'open'`.

This seed uses the prototype's status names. The later product lifecycle we agreed—Received → Responded → In a decision → Resolved—is a future product-logic change, not what this current demo type currently implements.

#### Decisions (approximately lines 51–59)

A decision records both what changes and what stays:

- `changes` — what the team intends to change.
- `stays` — what the team deliberately protects.
- `why` — the reason, connected back to the creative direction.
- `sources` — feedback IDs that led to the decision.
- `versionId` — the version the feedback/decision was about.
- `agreements` — the dates each person agreed. When both roles have entries, both people have agreed.

Keeping `stays` matters: a good decision does not only describe what to alter; it also records what should not be lost.

#### Approvals (line 61)

`approvals: []` is an empty list because no version has been approved in the seed. V03 is still in review.

#### Relationship map: follow the links

```text
Earlier version
    |
    | feedback.versionId points to the version being discussed
    v
Feedback notes
    |
    | decision.sources contains the feedback IDs
    v
Decision
    |
    | decision.versionId points back to the version it concerns
    |
    | later version.basedOn points to the decision that shaped it
    v
New version
```

A compact way to remember the direction of the links:

- **Decision → `versionId` → the version being discussed**
- **Decision → `sources` → feedback that informed it**
- **New version → `basedOn` → the decision that shaped it**

The links let someone trace the reasoning behind a revision instead of seeing only the newest design.

### Part B exercises — keep these in the Learn.md for later practice

These exercises are intentionally written as a self-contained checklist. Complete them in the project when ready; you do not need to reopen the Claude chat to remember the steps.

#### Exercise 1 — Trace the history backwards

1. Open `src/demo/seed.ts`.
2. Find V03 (`id: 'v3'`).
3. Read its `basedOn` value to find the decision that produced it.
4. Open that decision and read its `sources` list.
5. Open one of those feedback objects and read its `versionId`.
6. Continue backwards through the earlier version and decision until you reach V01.
7. Write the chain in your own words, then compare it with `/demo/p/fenwick/history` in the browser.

Use this template:

```text
v3
  basedOn → decision: ______
  decision sources → feedback: ______
  feedback versionId → version: ______
  earlier version basedOn → decision: ______
  decision sources → feedback: ______
  feedback versionId → first version: ______
```

The goal is to understand how to follow IDs, not memorize the seed values.

#### Exercise 2 — See what TypeScript cannot validate

1. In the f4 feedback object, temporarily change `versionId: 'v3'` to `versionId: 'v9'`.
2. Save the file and observe: TypeScript does not underline it, because `'v9'` is still a string.
3. Click **Reset demo data** in the workspace and open Work & feedback on V03. The feedback note linked to the nonexistent version will no longer appear in the expected place.
4. Restore `versionId: 'v3'`.
5. Reset demo data again so the browser uses the corrected seed.

**Lesson:** TypeScript checks the value's type, but it does not automatically check that a string ID matches an object that exists elsewhere in the data.

A database foreign key can enforce that kind of relationship: it requires a reference to point to an existing record. This is one reason the future Supabase schema will matter.

#### Exercise 3 — Watch the open-feedback count

1. In f4, temporarily change `status: 'open'` to `status: 'addressed'`.
2. Save the file.
3. Click **Reset demo data**.
4. Observe that the open-feedback count next to Work & feedback in the rail disappears.
5. Restore f4's status to `'open'`.
6. Reset demo data again.

**Lesson:** The count is derived from the data's status. The rail does not need a separate manually maintained number; it counts the feedback items whose status is `'open'`.

**After the exercises:** run `npm run build`, then `git status`. If all temporary edits have been restored, the build should pass and Git should show no unintended changes. These temporary experiments do not need their own commit.

### Step 2.3 — Part B result: history chain confirmed

The owner traced the history chain correctly:

```text
v3
  basedOn → d2
  d2 sources → f3
  f3 versionId → v2
  v2 basedOn → d1
  d1 sources → f1, f2
  f1/f2 versionId → v1
  v1 basedOn → null (the starting version)
```

**Exercise 1 status: complete.** This confirms the owner can follow the references between versions, decisions, and feedback rather than simply reading the objects in order.

Part B Exercises 2 and 3 are still pending:
- Exercise 2: temporarily use a nonexistent feedback `versionId` (`'v9'`) to observe that TypeScript checks the string type but not whether the referenced record exists. Restore `'v3'` and reset demo data.
- Exercise 3: temporarily change f4 status from `'open'` to `'addressed'` and observe the open-feedback count. Restore `'open'` and reset demo data.

### Step 2.3 — Part C: Lumen Ceramics and seed usage

#### Lumen Ceramics: an early-stage project (approximately lines 63–82)

Lumen is intentionally at the opposite end of the project lifecycle from Fenwick House. It demonstrates a project that has just begun:

- `direction.status: 'exploring'` means the direction is still being explored.
- `agreements: {}` means neither role has recorded an agreement yet.
- `lines` contains one direction line: Careful.
- `boundaries` is empty.
- `references`, `versions`, `feedback`, `decisions`, and `approvals` are empty arrays (`[]`).

This gives the demo two useful states: Fenwick House has a developed history, while Lumen can show empty and in-progress screens. Explore `/demo/p/lumen/work` and `/demo/p/lumen/direction`.

**Why use `versions: []` instead of omitting `versions`?** The property is required in `types.ts` (it has no `?`). An empty array means “there are currently no versions,” while the property itself is still present. Screens can safely count or iterate over the array without first checking whether it exists.

Try deleting `approvals: [],` from Lumen's project object. VS Code should report that the required property is missing. Undo with Ctrl+Z; do not leave the required property deleted.

#### Closing the seed data (approximately lines 83–85)

The closing brackets and braces finish the projects array, the object returned by `seedState()`, and the function itself. In VS Code, click next to a bracket or brace to see its matching partner highlighted.

#### Where `seedState()` is called

`seed.ts` creates the initial data; `store.tsx` decides when to use it. Use **Shift + F12** on `seedState` to find its references. The three call sites described in this walkthrough are:

| `store.tsx` line | Situation |
|---|---|
| 39 | First visit in this browser: no saved demo copy exists |
| 49 | The saved copy cannot be read, for example because it is damaged or has an older shape |
| 103 | The user chooses **Reset demo data** |

Otherwise, the app uses the copy saved in the browser. This explains why editing `seed.ts` may not immediately change what appears in the demo: the saved copy takes precedence until the demo is reset or its saved value is removed.

#### Inspect the saved demo in Chrome DevTools

1. Open `/demo` in Chrome and press F12.
2. Open the **Application** tab.
3. Under **Local storage**, select `http://localhost:5173`.
4. Find the key `mysa-demo-v1`. Its value contains the saved demo state as text, including both projects.
5. Delete only the `mysa-demo-v1` key, then reload `/demo`. The app should call `seedState()` and create a fresh copy from `seed.ts`.

This is the “no saved copy” path. Be aware that deleting this key removes the browser's saved demo changes for this app; it is not deleting project files from the computer or changing a live Supabase project.

#### Part C exercise — verify the required property and reset behavior

1. In Lumen's project object, temporarily delete `approvals: [],`.
2. Observe the TypeScript error for the missing required property.
3. Undo the deletion and confirm the error disappears.
4. Optionally inspect the `mysa-demo-v1` Local Storage entry, delete that key, and reload `/demo` to see the seed data recreated.
5. Run `git status` and confirm no experiment edits remain.

**Lesson:** Seed data is the demo's initial recipe. Browser Local Storage is the working saved copy. Resetting or removing that saved copy makes the app start from the recipe again.




### Additional notes from the second learning file (Step 2.3)

These notes are copied word for word from the second learning file. Some of them overlap with the walkthrough above; they're kept so nothing from either file is lost. Exercise status is tracked in the exercise tracker near the end of this file.

**Objective.** See real content fill the types.

**What we learned.**
- `seedState(): DemoState` is a function, so each call builds a fresh copy. That's how "Reset demo data" gets clean data.
- Text containing an apostrophe uses double quotes.
- The versions' `art` values tell the design story:
  - v1: rope monogram
  - v2: no monogram, brass accent
  - v3: wider letter spacing
- The chain, traced backwards: v3 → d2 → f3 → v2 → d1 → f1, f2 → v1.
- Lumen Ceramics shows a project at its start, with empty lists. Required lists are written as `[]` so screens never have to check whether they exist.
- The demo reads the copy saved in the browser (`localStorage`, key `mysa-demo-v1`), not `seed.ts`. `seedState()` only runs in three cases:
  - on a first visit
  - when the saved copy is unreadable
  - on Reset
- TypeScript checks that an id is text, but not that it points to something real. Databases check this with **foreign keys**.

**Exercises.**
1. Edit a direction phrase, reload, and see that nothing changes. Reset, and see the change. Undo it.
2. Change f4's `versionId` to `'v9'`. The note disappears from V03, and there's no red underline. Undo it.
3. Change f4's status to `'addressed'`. The rail count disappears. Undo it.
4. In DevTools, go to Application, then Local storage, and inspect `mysa-demo-v1`. Delete it and reload.
5. Run `git status` after experimenting to confirm nothing was left changed.

**Status (merge, 9 Dec 2026).** These exercises are the same as the Part A experiments and Part B and Part C exercises above. Only the history-chain trace (Part B, Exercise 1) is **complete**; the rest are **pending**.

## Step 2.4 — `lib.ts`, Part A: lookup tables (lines 1–47)

### Why `lib.ts` exists

`seed.ts` holds content and screens display it. Between the two, the app repeatedly converts internal values into display text and presentation details—for example, `'changes_requested'` becomes “Changes requested”, version number `3` becomes “V03”, and feedback areas receive pin positions.

`lib.ts` centralizes these shared rules. Defining them once keeps wording and presentation consistent across screens.

### Import (line 5)

The import brings in five types from `types.ts`. These types describe the data this file works with; they are not new data objects themselves.

### Sections (approximately lines 7–23)

`SECTIONS` is a fixed list of key-and-label pairs, such as a route key and the human-readable label. The left rail, breadcrumb, and page title use this shared list.

Important concepts:

- `const` holds a value that cannot be reassigned.
- `as const` tells TypeScript to preserve the exact literal values in this fixed list.
- `SectionKey` is generated from the first item in each pair, so it means “one of the keys already in `SECTIONS`.”
- `isSection` checks whether a string is a valid section key. The `value is SectionKey` return annotation tells TypeScript that a successful check narrows the value to a valid key.
- `sectionLabel` finds the display label for a key. Its `!` is a non-null assertion: the code promises a matching label exists. This is safe when the input is a valid `SectionKey` from the list.

**Product connection:** the agreed product rail is Overview, Direction, Work, Decisions, and History. It has no separate Review section; Conversation becomes a panel. When that product structure is implemented, this shared list is one place to update the rail's sections.

### Status table (approximately lines 25–37)

`STATUS` is typed as `Record<StatusKey, { label: string; cls: string }>`.

- `Record<StatusKey, ...>` requires an entry for every status in `StatusKey`.
- `label` is the text users see.
- `cls` is the CSS class used to style the status.

`StatusTag.tsx` reads `STATUS[status]` and builds a class such as `status--changes`. The matching rule in `src/styles/baseline.css` (around line 149 in the walkthrough) draws the marker next to “Changes requested.” One table entry therefore controls both the status wording and its visual treatment throughout the app.

Some statuses intentionally share a visual class. For example, `in_review`, `proposed`, and `in_decision` use the `review` class, indicating that someone is waiting to respond or act.

### Feedback pin positions (approximately lines 39–47)

Each feedback area maps to a position on the artwork as `[left percentage, top percentage]`. `ArtFigure.tsx` uses these values to place pins. Unknown areas fall back to the General position near the top left.

The same list populates the feedback form's Area dropdown. Adding an area to this shared list therefore affects both the pin-position behavior and the dropdown options.

### Part A experiments

These are code changes, so the effect appears after saving; unlike seed data, they do not require resetting Local Storage.

#### Experiment 1 — Change shared wording

1. In `src/demo/lib.ts`, temporarily change the status label `'Changes requested'` to `'Changes asked for'` (around line 29 in the walkthrough).
2. Look at Fenwick House's Work page and version list. Status tags using that entry should show the new wording.
3. Undo the edit with Ctrl+Z.

**Lesson:** one shared lookup entry can control text in multiple places.

#### Experiment 2 — Move an artwork pin

1. Temporarily change `'Brass detail': [58, 66]` to `[20, 80]` (around line 43).
2. Open Fenwick House → Work & feedback → V03.
3. Observe Clara's brass-detail pin move toward the lower-left area of the artwork.
4. Undo the edit.

**Lesson:** percentage coordinates let the pin position be adjusted in one shared data table.

#### Experiment 3 — Make the status table incomplete

1. Temporarily delete the `addressed` entry (around line 36).
2. Observe the red underline on `STATUS` and hover to see that `addressed` is missing.
3. Undo with Ctrl+Z.

**Lesson:** `Record<StatusKey, ...>` makes the status table complete by requiring every status key to have a matching entry.

After all experiments, run `git status` and make sure no temporary edits remain. No demo reset is needed for these lookup-table changes.




## Step 2.4 — `lib.ts`, Part B: formatting, lookups, and paths (lines 49–78)

### Arrow functions: a compact function form

A traditional function can be written:

```ts
export function pad(n: number) {
  return String(n).padStart(2, '0')
}
```

An arrow function can express the same helper more compactly:

```ts
export const pad = (n: number) => String(n).padStart(2, '0')
```

Read `=>` as “gives back.” Both forms define a function; arrow functions are especially common for short helpers and appear frequently in React code.

### Formatting helpers (approximately lines 49–59)

- `nowISO` returns the current date and time as an ISO string. It is used when recording new items such as feedback, decisions, or approvals.
- `fmtDate` converts a stored date into readable day–short month–year text.
  - `iso?: string | null` means the input may be omitted or be `null`.
  - Missing or unreadable dates return an empty string rather than causing a crash.
  - The locale `'en-GB'` produces the British date order used by the original app.
- `uid` generates an ID for newly created items. Seed IDs such as `'f1'` and `'d2'` are written by hand; new browser-created items receive a generated ID with a prefix and time/random components.
- `pad` adds a leading zero: `3` becomes `"03"`. This contributes to labels such as `V03` and `Decision 02`.
- `lines` converts text entered into a multiline box into an array: split at line breaks, trim surrounding spaces, and discard empty lines. It supports the decision form's “What changes” and “What stays” fields.

**Recall:** formatting helpers convert data into consistent display-ready values; they do not themselves create a new screen.

### Lookup helpers (approximately lines 61–71)

- `.find(...)` checks a list and returns the first matching item, or `undefined` if none matches.
- `getProject` finds the project whose ID matches the route. For example, the `/demo/p/fenwick` address resolves to the Fenwick House project object.
- `versionById` and `decisionById` follow the ID relationships you traced in Step 2.3. For example, `decisionById` can turn `'d1'` into the Decision 01 object used to display “Made from Decision 01.”
- `latestVersion` uses `.reduce(...)` to keep a running candidate: the highest-numbered version encountered. It starts with `null`, so a project with no versions (such as Lumen) returns `null`.
- `personName`, `firstName`, and `roleLabel` turn role data into display text—for example, `'client'` becomes “Clara Holt,” “Clara,” or “Client,” depending on the helper.
- `versionLabel` uses a template string: `` `V${pad(v.num)}` ``. Backticks allow `${...}` to insert a value into text, so `"V"` plus `"03"` becomes `"V03"`.
- `nextDecisionNum` finds the highest decision number and adds one, which supplies the next number in the decision form.

### Page-address helpers (approximately lines 73–78)

`demoPath` holds shared functions for building demo URLs, so links use one consistent pattern:

- `demoPath.projects()` returns `/demo`.
- `demoPath.section('fenwick', 'work', 'v2')` returns `/demo/p/fenwick/work/v2`.

The `? :` syntax is a ternary operator—a compact if/else:

```ts
sub ? '/' + sub : ''
```

It means: if `sub` exists, append a slash and the sub-path; otherwise append nothing. The optional sub-path is used to open a specific version.

### Part B experiments

These edits should update the interface after saving; no demo reset is needed for code-only changes. Undo each code edit before trying the next.

#### Experiment 1 — Change version labels globally

1. Find the return expression in `versionLabel` (around line 70).
2. Temporarily change `` `V${pad(v.num)}` `` to `` `Version ${pad(v.num)}` ``.
3. Look at version labels in the rail, tabs, Overview, and History.
4. Undo with Ctrl+Z.

**Lesson:** one helper can standardize a label across multiple screens.

#### Experiment 2 — Change date locale

1. In `fmtDate` (around line 55), temporarily change `'en-GB'` to `'en-US'`.
2. Observe the dates change to the US month-first format.
3. Undo with Ctrl+Z.

**Lesson:** locale is part of formatting behavior; a small shared setting can change dates throughout the interface.

#### Experiment 3 — Open a version using its URL

1. In the browser address bar, navigate to `/demo/p/fenwick/work/v1`.
2. Confirm V01 opens directly.
3. Compare this with clicking the V01 tab, which uses the shared `demoPath.section` helper to construct the address.

**Lesson:** a URL can represent the specific screen and version currently being viewed.

#### Experiment 4 — Inspect a generated feedback ID

1. In the demo, switch to the Client role and add a note on V03.
2. Open Chrome DevTools (F12) → **Application** → **Local storage** → `http://localhost:5173`.
3. Open the `mysa-demo-v1` value and find the note text you added.
4. Inspect the nearby `id` field; it should start with the feedback prefix `f` and contain the generated portion.
5. Click **Reset demo data** afterward to remove the temporary note and return the demo to its seed state.

This experiment changes browser-saved demo data, not the source code. Resetting is important so the temporary note does not remain in your local demo.

**Lesson:** hand-written seed IDs are convenient for readable examples; generated IDs are used for items created through the interface.

After the experiments, run `git status` and check that no code edits remain. The browser-created note should be removed by resetting demo data.


### Additional notes from the second learning file (Step 2.4)

These notes are copied word for word from the second learning file. Some of them overlap with the walkthrough above; they're kept so nothing from either file is lost. Exercise status is tracked in the exercise tracker near the end of this file.

**Objective.** Understand the shared rules that turn data into what's on screen.

**Part A: lookup tables.**
- **`SECTIONS`.** The rail's list of sections. `as const` keeps the exact words, and `SectionKey` is generated from the list so the two can't disagree.
- **`isSection`.** Makes an unknown address fall back to Overview.
- **`STATUS`.** One row per status, giving its words (`label`) and its look (`cls`, a CSS class such as `status--changes` in `baseline.css`). `Record<StatusKey, { label, cls }>` forces an entry for every status.
- **`PIN_POSITIONS`.** Where each feedback area's pin sits, as left % and top %. It also fills the Area dropdown.

**Part B: formatting and lookups.**
- **Arrow functions.** `(n: number) => String(n)` means "a function that takes `n` and gives back `String(n)`".
- **`fmtDate`.** Guards against a missing or bad date before formatting it in British English.
- **`uid`.** Makes unique ids for new records.
- **`pad`.** Turns 3 into "03".
- **`lines`.** Turns one-per-line text into a list.
- **`.find`.** The first match, or nothing.
- **`reduce`.** Walks a list keeping one running answer. This is how `latestVersion` works.
- **Template strings.** `` `V${pad(n)}` `` drops a value into text.
- **`? :`.** A one-line if/else.
- **`demoPath`.** Builds every demo address the same way.

**Exercises.**
1. Change a status label and watch it change everywhere.
2. Move a pin.
3. Delete a `STATUS` row and read the error.
4. Change `versionLabel` to "Version 03".
5. Switch the date format to `'en-US'`.
6. Open `/demo/p/fenwick/work/v1` directly.
7. Find a new note's generated id in Local storage.

Undo each one before the next. Code changes show without a reset.

**Part C (`nextStep`) was skipped by agreement.** It assumes the old model and will be rewritten in Task 7. It will be explained then.

**Status (merge, 9 Dec 2026).** All of these exercises are **pending**. Part C is **skipped** by agreement.

### Step 2.4, Part C (`nextStep`): skipped by agreement

On 8 Dec 2026 the line-by-line walkthrough was paused, and Part C wasn't covered. `nextStep` writes the "what happens next" line on Overview. It assumes the old model (one line of versions per project, the old feedback states), so it will be rewritten in Phase 1, Task 7 and explained then.

---

## Phase 1, Task 1: data model proposal

Task 1 went through eight revisions on 9 Dec 2026. Earlier revisions' notes are kept below as they were written, because they record the reasoning and exercises at each stage. Where a later revision changed something, the earlier notes carry a note. The current state is **Revision 8**, at the end.

### Revision 1 (first draft)

**1. Objective.** Define how Mysa's data fits together for the agreed product, before any code changes. This covers projects, members, direction, deliverables, concepts, versions, feedback, replies, decisions, agreements, approvals, conversation and history.

**2. Product reasoning.** Every later task builds on the data. Section 11 of the Product & Design Understanding doc introduced ideas the demo's data can't hold yet:
- deliverables
- a chosen current version
- four feedback stages
- A/B direction with both readings
- concepts
- call notes

You asked to see the structure before any real data is connected. A model is far cheaper to change on paper than in code.

**3. Files.**
- **Created:** `docs/data-model.md`, the full proposal.
- **Created:** `Mysa_LEARN.md`, this file. See the note at the top. *(That second file has since been merged into this one; see the merge note at the top.)*
- **Not changed:** any source file, type, seed data, component, style, route or dependency.

**4. What the proposal says, in short.**
- **The centre idea.** Every piece of work traces back to its reason: version → decision → feedback → version, with the direction above it all.
- **Deliverables.** Each has its own versions (numbered per deliverable), its own `currentVersionId` and its own approvals.
- **Three different labels:**
  - *Latest* is worked out (highest number).
  - *Current* is chosen by the designer.
  - *Approved* is the client's recorded approval.
- **Feedback.** *(Revision 2 changed this: the stage is now worked out, not stored.)* It has a `stage`: Received, Responded, In a decision, Resolved. Resolving always records the version that did it. Replies are their own records, and a reply never resolves feedback.
- **Decisions.** They keep `changes`, `stays` and `why`. They gain `deliverableIds` and a "Needs discussion" state.
- **Agreements and approvals are separate records:** *(Revision 2 added agreement rounds, and the approval became a review outcome.)*
  - An agreement is one person committing to a direction or a decision.
  - An approval is the client accepting one version of one deliverable.
- **Direction:**
  - The brief is the client's own words. *(Revision 2 made the brief a list of revisions.)*
  - A/B comparisons collect hidden picks.
  - Each settled line keeps the client's reading, and the designer's reading where it differed.
- **History.** A stored, append-only event log, because some events (changing the current version, feedback moving stage) leave no other trace.
- **Storage.** The demo stores flat lists shaped like database tables, under a new key `mysa-demo-v2`, so Phase 2 swaps storage without reshaping data.

**5. Technical concepts introduced.**
- **Derived and stored values.** Store a fact once; work out anything that can be calculated from it. Latest is derived from numbers. Current and approved are stored, because they are choices people make. Storing one fact in two places, like today's `status: 'approved'` plus an approval record, lets them disagree.
- **Flat lists linked by ids** compared with nested lists. A database keeps each kind of record in its own table and links them with ids. Copying that shape now makes Phase 2 simpler.
- **Link tables.** When one decision names many deliverables and a deliverable appears in many decisions, a small table of pairs (`decision_deliverables`) holds the links. This is called many-to-many.
- **Append-only log.** Records that are only ever added to, never edited. Good for history and for trust: nobody can quietly rewrite what happened.
- **ER diagram.** "Entity relationship" diagram. The `||--o{` marks mean one-to-many.

**6. Design decisions reflected.**
- Pages show the current version by default, with Latest and Approved as quiet labels.
- The client's reading leads when picks differ, and the designer's stays visible with their name.
- "Turn into decision" stays in view on threads.

All of these come from section 11. None are new.

**7. Testing.** No code changed, so there was nothing to build or run. I checked the proposal against section 11, line by line, and against the current code in `src/demo/`. That check produced the conflict list, now section 11 of `docs/data-model.md` in revision 2. The diagram is written in Mermaid. I couldn't render it here to look at it, so a plain-text tree version is included beside it.

**8. Learning exercises (optional, no coding).**
1. Open `docs/data-model.md` in VS Code and press Ctrl+Shift+V to preview it. (The Mermaid diagram may need the "Markdown Preview Mermaid Support" extension. The text tree always works.)
2. Pick Clara's brass note (f4 today). Using section 3 (and, in revision 2, section 5.1), write down which records it would touch on its way from Received to Resolved.
3. In the demo, find the place where feedback becomes "Addressed" too early. Approve nothing; just agree to a decision and watch the source notes' status on Work. This is conflict 1 in section 11 (revision 2 numbering).
4. Question to answer for yourself: why is "Latest" worked out, while "Current" is stored?

**9. Issues and limitations.**
- I couldn't see your local project folder. The proposal is based on Group 2 as I delivered it. If you've changed code since, tell me before Task 2.
- Twelve open questions (Q1 to Q12) needed your answers before Task 2. *(Answered on 9 Dec. See Revision 2.)*
- The diagram wasn't visually rendered by me.

**10. Status.** Superseded by Revision 2.

### Revision 2 (9 Dec 2026)

**1. Objective.** Fold your answers to the twelve open questions and your seven structural clarifications into the model, so every rule can be enforced and no fact is stored twice.

**2. Product reasoning.** Your review found places where revision 1 could let the data contradict itself:
- a decision could say "agreed" while an agreement was missing
- approval could exist both as a version status and as an approval record
- a reply's link couldn't be checked by the database
- two links were stored in both directions

You also set rules that need history kept, not overwritten:
- the original brief
- old agreement rounds
- earlier resolutions
- superseded approvals

**3. Files.**
- **Revised:** `docs/data-model.md`, now revision 2. It has a new section 0 (what changed), a new section 7 (how Supabase enforces each rule), section 8 (your decided answers), section 9 (remaining questions), and conflicts 15 to 17 added.
- **Revised:** `Mysa_LEARN.md`, this Task 1 section only: the progress table row, a note at the top, the revision 1 notes and this entry.
- **Not changed:** any source file, type, seed data, component, style, route or dependency.

**4. What changed, in short.**
- **Brief revisions.** Revision 1 is the client's original wording, never changed. The client can add revisions until the direction is agreed.
- **Agreement rounds.** Agreements belong to a numbered round. "Needs discussion" voids the active round: the old agreements stay recorded but stop counting, and both agree again in a new round.
- **"Agreed" is never stored.** It's worked out from the active round. The same goes for a decision's status, and for the direction being Exploring or Agreed.
- **Review outcome.** A version's review ends in one outcome, approved or changes requested. The approved outcome *is* the approval record. A version's review state (Draft, In review, Approved, Changes requested) is worked out from `sentAt` and the outcome. A later approval supersedes an earlier one without deleting it.
- **Feedback stage is worked out**, from replies, decision sources, decision rounds, sent versions, small fixes and reopenings. It's checked for the current cycle only (since creation or the last reopening). Each item resolves only against the version of **its own** deliverable.
- **Replies** link to a feedback item or a decision through two separate links, with exactly one filled.
- **Links stored once.** Call note → decision is held only on the decision. Concept → decision is held only on the decision. Concept status, a version's concept and a direction line's word are all worked out.
- **Membership.** Exactly one designer and at most one client per project, enforced by uniqueness rules.
- **Hidden picks.** In Phase 2 the database won't send the other person's pick until both have picked. In the demo, the screens hide it.

**5. Technical concepts introduced.**
- **Derived state versus stored state.** A fact stored in two places can drift apart. The model stores what people *do* (pick, agree, send, approve, choose current) and calculates everything that follows (agreed, approved, stage). In code these calculations are small functions; in the database they're **views** (saved queries).
- **Agreement rounds and voiding.** Voiding marks a record as no longer counting, without deleting it. That's how "old agreements remain recorded" and "only the active round counts" can both be true.
- **Exclusive arc.** Two optional links on one record, plus a rule that exactly one is filled. It replaces the "type + id" pattern, which a database can't check.
- **Foreign key.** A database rule that an id must point to a real record. It closes the gap from Step 2.3.
- **Unique constraint, and partial unique index.** "No two rows may share these values." A partial index applies the rule only to some rows; here, only rounds that aren't voided.
- **Composite foreign key.** A link that checks two columns together. Here it checks that the current version belongs to the same deliverable.
- **Row-level security (RLS).** Supabase rules saying which rows each signed-in person may read or change. This is how hidden picks and hidden drafts become truly private.
- **Database function.** A small piece of logic inside the database that checks and changes several tables together. Used for rules that span tables.
- **Event log as history only.** Events record when and by whom. State is never calculated from them, so the log can't disagree with the project.

**6. Design decisions reflected.**
- **"No current version selected"** is shown on the latest available version until the designer chooses (Q3).
- **Approval prompts the designer** to set the version as current, and only the designer's confirmation changes it (Q7, option B).
- **Superseded approvals** stay visible.
- **Reopened feedback** returns to Received, and the earlier resolution stays in History (Q6).
- **The client never sees drafts** (Q10).

**7. Testing.** No code changed, so there was nothing to build or run. I checked:
- every answer (Q1 to Q12) against where it's applied in the document (section 8 lists each one with its section)
- each of your seven clarifications against the document
- that every link is stored in only one place
- that conflict 17 (clients can see drafts) is real: `views/WorkView.tsx` lists every version for both roles

The Mermaid diagram still hasn't been rendered by me. The plain-text tree beside it is the reliable version.

**8. Learning exercises (optional, no coding).** These add to revision 1's exercises above.
1. In `docs/data-model.md`, section 5.1, follow Clara's brass note through this story:
   - Ravi replies.
   - It goes into Decision 03, which names Wordmark and Signage.
   - Ravi sends Signage V01.
   - Later, Ravi sends Wordmark V04.

   At each point, which check in 5.1 matches, and what stage is the note in? (Answer: the note is on a Wordmark version, so Signage V01 doesn't resolve it. Only Wordmark V04 does.)
2. In section 3.12, explain to yourself in one sentence why a voided round's agreements are kept and not deleted.
3. Find one fact that revision 1 stored twice and revision 2 stores once. Section 0 lists them, but try to spot one in revision 1's notes above first.
4. Look at the decision status table in 3.12. Why can't a decision ever show "Agreed" while Clara's agreement is missing?

**9. Issues and limitations.**
- **Four remaining questions** (R1 to R4 in section 9 of the doc) need your answers before Task 2:
  - R1: Needs discussion after agreement
  - R2: whether edits start a new round
  - R3: changing a pick before the reveal
  - R4: the current-version prompt if the designer doesn't confirm
- **Your local project.** I still haven't seen your local project folder or an earlier learning record. Both documents are based on Group 2 as I delivered it.
- **The demo can't truly hide data**, because both roles share one browser. Real privacy for picks and drafts comes in Phase 2.
- **Event links aren't checked.** Events still use a loose "type + id" link (3.15). That's acceptable because nothing relies on it for correctness, but it can be changed if you prefer.

**10. Status.** Superseded by Revision 3. R1 to R4 were answered on 9 Dec, as recorded in Revision 3.

### Revision 3 (9 Dec 2026)

**1. Objective.** Apply your answers to R1 to R4 and three more rules (C1 to C3), so the agreement, current-version and resolution rules are complete.

**2. Product reasoning.**
- **R1:** a decision stays open to rethinking only until work is built on it. After that, a change needs a new decision, so the record of why a version exists never shifts under it.
- **R2:** an agreement only counts for the content the person actually saw.
- **R3:** picks stay honest. Nobody changes their pick after seeing the other's.
- **R4:** keeps "approved" and "current" visibly separate without nagging.
- **C1:** the current version is always something the client can see.
- **C2:** "resolved" always points to work the client can see.
- **C3:** an approval is a fixed fact about a version. Later comments don't undo it; they start new work.

**3. Files.**
- **Revised:** `docs/data-model.md`, now revision 3:
  - section 0 gains a "revision 2 to revision 3" list
  - sections 3.3, 3.4, 3.6, 3.7, 3.8, 3.9, 3.11, 3.12, 3.13, 5.2, 5.3, 5.4, 7 and 10 are updated
  - section 8 now lists R1 to R4 and C1 to C3 as decided
  - section 9 lists remaining ambiguities A1 to A5
  - conflict 18 is added
- **Revised:** `Mysa_LEARN.md`, Task 1 section only: the progress table row, the intro line, Revision 2's heading and status line, and this entry. All earlier notes and exercises are unchanged.
- **Not changed:** any source file, type, seed data, component, style, route or dependency.

**4. What changed, in short.**
- **Needs discussion (R1).** Allowed for Proposed and Agreed decisions until the first version is made from them. After that the decision is fixed, and it can't be reopened or edited.
- **Edits start a new round (R2).** A meaningful edit, made while the active round holds any agreement, voids it (reason `edited`) and opens a new round. This applies to a brief revision after someone has agreed the direction, and to a decision edit. Presentational changes don't void the round. How to tell them apart is ambiguity A1.
- **Picks (R3).** A pick can be changed until the other person picks. Once both picks exist, they're revealed and final.
- **"Approved · Not current" (R4).** Worked out, not stored. It shows on a deliverable's latest approved version while it isn't current, and goes when it becomes current or a newer approval supersedes it.
- **C1.** Only a sent version can be set as current.
- **C2.** A small fix must name a sent version of the feedback's own deliverable.
- **C3.** Feedback on an approved version is allowed. It starts as Received and never touches the approval.

**5. Technical concepts introduced.**
- **Guard conditions.** A rule checked before an action is allowed. For example: "can this decision be marked Needs discussion?" is answered with "only if no version points to it". In the demo, these become checks in the action functions. In Supabase, they go in database functions.
- **Doing two changes as one step.** The edit and the voiding of the round happen together. If they could happen separately, there could be a moment where an old agreement still counts for new wording. In a database this is called a **transaction**.
- **Permission that depends on other rows.** The rule "you can change your pick only while the other pick doesn't exist" is an RLS rule that looks at another row, not just your own.

**6. Design decisions reflected.**
- **The "Approved · Not current" label:** quiet and worked out. It disappears on its own when its reason goes away.
- **Feedback on approved versions:** looks and behaves like any other feedback. The approval stays visible and unchanged beside it.
- **Picks:** they feel editable until the other person commits, then become final at the reveal.

**7. Testing.** No code changed, so there was nothing to build or run. I checked:
- each answer (R1 to R4) and rule (C1 to C3) against the sections listed for it in section 8 of the doc
- that every place previously marked "R1" to "R4" as undecided now states the decision
- that no em dashes or ellipses appear in either document
- conflict 18 against the code: `latestVersion` in `lib.ts` picks the newest version whatever its status, and the screens treat it as the one to show

The Mermaid diagram didn't change in this revision and still hasn't been rendered by me.

**8. Learning exercises (optional, no coding).** These add to the exercises above.
1. Decision 03 has been agreed by both and no version has been made yet. Clara marks it Needs discussion. Using 3.12, which round is voided, what reason is recorded, and what status does the decision show? Now imagine Ravi had already started Wordmark V04 from it. What changes?
2. Ravi picks A on a comparison, then changes to B before Clara picks. Clara picks A. Can either of them change their pick now? Which part of 3.4 answers that?
3. Clara approves Wordmark V05 while V04 is current. Ravi doesn't confirm the prompt. Where does "Approved · Not current" appear? Later Clara approves V06. Where does it appear now?
4. Clara leaves feedback on the approved V05. What stage does it start in, and what happens to V05's approval?
5. Read ambiguity A1 in section 9 of the doc and decide which approach you'd choose, and why.

**9. Issues and limitations.**
- **Five remaining ambiguities** (A1 to A5 in section 9 of the doc) need your view:
  - A1: telling presentational edits apart
  - A2: keeping a decision's earlier wording
  - A3: whether direction edits void its round
  - A4: whether a small fix must name a later version
  - A5: who can edit a decision

  None of them blocks the rest of the model, but A1 and A2 affect how decisions are stored in Task 2.
- **Your local files.** I still haven't seen your local project or an earlier learning record. This file hasn't been merged with any earlier version. *(Resolved in Revision 4: the original learning record was received and merged.)*
- **The demo can't truly hide picks or drafts.** Real privacy comes in Phase 2.

**10. Status.** Superseded by Revision 4. A1 to A5 and the concept-status issue were settled on 9 Dec, as recorded in Revision 4.

### Revision 4 (9 Dec 2026)

**1. Objective.** Apply the decisions on A1 to A5, fix the concept-status rule, and give both decisions and the direction a full, recoverable history. Merge the two learning files into this one.

**2. Product reasoning.**
- **Agreements and revisions.** An agreement only means something if you can see exactly what was agreed. Revision 3 kept old agreements but could lose the wording they were given to. Revision 4 keeps every meaningful version of a decision and of the direction, and ties each agreement round to one exact revision.
- **Concepts and explorations.** A concept should only count as "set aside" if it was actually weighed against the concept that won. Explorations record which concepts were compared.
- **Small fixes.** "Resolved" must always point to later work the client can see.

**3. Files.**
- **Revised:** `docs/data-model.md`, now revision 4:
  - Section 0 gains a "revision 3 to revision 4" list.
  - The Mermaid diagram and the tree in section 2 are updated.
  - Sections 3.3, 3.4, 3.5, 3.9 to 3.13 and 3.15 are updated.
  - Sections 4, 5.1, 5.3, 5.4, 6, 7, 8 and 10 are updated.
  - Section 9 now holds D1 to D3 and one implementation note.
  - Conflict 19 is added.
- **Revised:** `Mysa_LEARN.md`, merged as described in the note at the top of this file, with this entry added.
- **Not changed:** any source file, type, seed data, component, style, route, dependency or other project file.

**4. What changed, in short.**
- **Decision revisions (A2).** A decision now has a fixed part (number, title, proposer, call note) and numbered revisions holding its content (statement, changes, stays, why, concept, direction flag), each with its own sources and deliverables.
  - The **current revision** is the highest-numbered one.
  - Older revisions are never changed, and each agreement round points to the one it was about.
- **Direction revisions (A3).** Each meaningful save creates a new numbered direction revision, linked to the brief revision it's based on. Words, comparisons, direction lines and boundaries aren't overwritten: each records the revision it was added in and the one it was removed in, so the direction can be rebuilt as it stood at any revision.
- **Meaningful and presentational (A1).** A decision's title is presentational. Everything else in a decision is meaningful, and so is every brief revision. In the direction, words, lines, boundaries and comparisons are meaningful; references aren't.
- **Rounds follow revisions.** The active round always points to the current revision. A meaningful change creates a new revision, closes the old round (voided as `edited` if it held agreements) and opens a new one.
- **Small fixes (A4).** The version named must belong to the same deliverable, be sent, and have a higher number than the feedback's version.
- **Editing decisions (A5).** Either person can edit until the first version is made. Meaningful edits add a revision and a round; title edits don't. Every edit goes into History.
- **Concept explorations (concept-status fix).** Every concept belongs to an exploration. A concept is Explored only when another concept in the **same** exploration is Developed. A concept created later, in a new exploration, stays Exploring.
- **Feedback stage (5.1).** Now reads from a decision's current revision. A revision that drops a feedback item as a source sends that item back to Responded. *(Clarified 9 Dec 2026, Revision 7: a dropped source now falls back to Responded only if the designer replied in the current cycle, and to Received otherwise. Older revisions no longer affect the stage at all.)*

**5. Technical concepts introduced.**
- **Revision (snapshot) records.** A new row for each meaningful version of something, instead of overwriting the old one. The "current" one is simply the highest number. Decisions use full snapshots, because a decision's content is a small, self-contained set of fields.
- **Validity ranges ("added in / removed in").** Another way to keep history, used for the direction. Each part says from which revision it applies and until which revision. "The direction at revision N" is every part whose range includes N.

  This suits the direction better than snapshots, because other records point at its parts: picks point at comparisons, and feedback points at words. Retiring a part keeps those links pointing at the original, whereas copying everything into a snapshot would break them.
- **Composite foreign key, used again.** The round stores both the decision and its revision, and the database checks that the revision belongs to that decision. Storing the decision as well isn't careless duplication: it lets the database enforce "one active round per decision", and the check stops the two from ever disagreeing.
- **Trigger.** A database rule that runs automatically when a row changes. Here it writes title and reference edits into the event log, so "every edit is in History" can't be forgotten by the code.
- **Grouping to scope a rule.** Concept explorations show that sometimes the fix for a confusing rule is to record context the rule depends on. Here that context is which items were compared together, so the rule can be scoped to it.

**6. Design decisions reflected.**
- **History can show exactly what each agreement covered.** For example: "Round 1, agreed by Ravi and Clara, to revision 1. Voided by Clara's edit, which created revision 2."
- **Editing the direction is a deliberate save,** not live typing that creates a revision per keystroke. The screen design is left to Task 9.
- **A decision's title can be tidied freely** without disturbing anyone's agreement.
- **Concepts are shown grouped by exploration,** so it's clear which ideas were weighed against each other.

**7. Testing.** No code changed, so nothing was built or run. I checked the model, the relationship diagram, the product rules, the workflow sections and the Supabase section against each other:
- **A1 to A5:** each decision appears in the sections listed for it in section 8 of the data model.
- **Revision links:** every record that points at a revision (rounds, sources, deliverables) uses the same names in section 3, the diagram, the tree and section 6.
- **Concept status:** one rule, stated in 3.5 and summarised in 4, 7 and 8, with no leftover wording from revision 3.
- **Conflict 19:** confirmed in `views/DirectionView.tsx`, where adding a phrase runs `dir.agreements = {}`.
- **Punctuation:** neither document contains em dashes or ellipses in the text I wrote. Text kept from your original file is unchanged, including its own punctuation.
- **Merge:** a script compared the files line by line. Every non-blank line of your original file is present, unchanged, in the merged file, and so is every non-blank line of the second file's Task 1 section. The only exceptions are the lines that were deliberately updated, and the merge note at the top lists them.

The Mermaid diagram still hasn't been rendered by me. The tree beside it is the reliable version.

**8. Learning exercises (optional, no coding).**
1. **Decision history.** Decision 03 is proposed by Ravi (revision 1). Clara agrees. Ravi then edits `why` (revision 2). Using 3.12 and 3.13:
   - Which round is voided, and with what reason?
   - Which revision is Clara's agreement tied to?
   - What would History show?
2. **Title edit.** Now Clara fixes a typo in Decision 03's title. Does anything happen to the active round? Where is the change recorded?
3. **Direction at a revision.** A word "Warm" is added in direction revision 1 and edited in revision 3.
   - At revision 2, which record applies?
   - At revision 4, which one applies?
   - What are the two records' `addedInRevision` and `removedInRevision` values?
4. **Concept explorations.** Exploration 1 has Concepts A and B. A is developed. Later, the designer starts Exploration 2 with Concept C. What status do A, B and C each show, and why?
5. **Small fix.** Clara's feedback is on Wordmark V03. Ravi tries to resolve it with a small fix naming Wordmark V03 (sent), then Wordmark V04 (draft), then Signage V04 (sent). Which conditions in 3.11 does each attempt fail?
6. **Interview practice.** Explain in two sentences why Mysa keeps decision revisions instead of editing a decision in place.

**9. Issues and limitations.**
- **Three remaining questions,** D1 to D3, are in section 9 of the data model *(decided in Revision 5)*:
  - D1: what happens when an Explored concept returns
  - D2: whether concepts can be added to a closed exploration
  - D3: how a direction-changing decision updates the locked direction

  None blocks Task 2's core structures. D1 and D2 matter for Task 8, and D3 for Task 9.
- **Supabase enforcement isn't tested.** Section 7 is a plan, not a schema.
- **The demo can't truly hide picks or drafts.** Real privacy comes in Phase 2.
- **Events still use the loose "type + id" link (3.15).**
- **This file's earlier sections are partly out of date.** They were written against the original prototype and the Group 2 demo, and the data model changes that in Task 2. That's expected: those sections record what the code was then.

**10. Status.** Superseded by Revision 5. D1 to D3 were decided, and comparison history and the version-to-revision link were added, on 9 Dec, as recorded in Revision 5. The learning-file merge done in this revision stands.


### Revision 5 (9 Dec 2026)

**1. Objective.** Close the last gaps before approval:
- remove the inconsistency about editing comparisons
- tie each version to the exact decision revision that authorized it
- record the decisions on D1 to D3

**2. Product reasoning.**
- **Comparisons:** a comparison is something both people respond to. If its options could change in place, a pick could end up attached to options the person never saw.
- **Versions:** a version should point to the exact wording that was agreed, not just to "the decision", so its reason can always be read as it stood.
- **D1:** lets an earlier idea come back without rewriting history.
- **D2:** keeps "Explored" meaningful.
- **D3:** gives the locked direction a controlled way to change. Both people's agreement is recorded once, on the decision, and the change stays traceable.

**3. Files.**
- **Revised:** `docs/data-model.md`, now revision 5:
  - section 0 gains a "revision 4 to revision 5" list
  - the diagram and tree are updated
  - sections 1, 3.4, 3.5, 3.7, 3.12, 3.13, 3.15, 4, 5.1, 5.3, 5.4, 6, 7, 8 and 10 are updated
  - section 9 now holds E1 to E5
- **Revised:** `Mysa_LEARN.md`, Task 1 entries only. That covers:
  - the Task 1 intro line, and Revision 4's heading, status and one note
  - this entry
  - the Task 1 rows in the exercise tracker and the two progress tables
- **Not changed:** any source file, type, seed data, component, style, route, dependency or other project file. Nothing else in this learning file changed either.

**4. What changed, in short.**
- **Comparisons are never edited (C4).** Any change to a comparison retires it and adds a new one, whether or not picks exist. That covers its options, its word and what it's asking. The old comparison keeps its picks and its line (retired with it). The new one needs fresh picks.
- **Versions point to a decision revision (C5).** `madeFromDecisionRevisionId` replaces `madeFromDecisionId`, and the decision is worked out through the revision. Keeping both would repeat a fact. The uniqueness rule works on the revision, because a decision can't gain revisions after its first version (R1).
- **Returning concepts (D1).** Several concepts can show Developed. The active approach is the one whose decision became Agreed most recently, worked out from agreement dates and never stored.
- **Closed explorations (D2).** An exploration with a Developed concept takes no new concepts.
- **Decision-authorized direction changes (D3).**
  - An agreed `changesDirection` decision authorizes the change.
  - Applying it creates a direction revision with `fromDecisionRevisionId`.
  - No direction round opens, and the direction stays Agreed.
  - It's written down as the one exception to "the active round points to the current revision".
  - Which agreement covers any direction revision is worked out: the direction round on that revision, or the decision round behind `fromDecisionRevisionId`.

**5. Technical concepts introduced.**
- **Linking to the most precise record.** When a record has versions of its own, linking to the exact version (here, the decision revision) preserves more meaning than linking to the parent. The parent can always be found from the version, but not the other way round.
- **Deriving instead of flagging.** "Active approach" could have been a stored flag. Instead it's a calculation, "the latest agreement date among Developed concepts", so it can never go stale when something changes.
- **A documented exception.** Good models sometimes need one exception. The important thing is to name it, explain why it exists, and make sure the data still shows what happened. Here, every direction revision can still be traced to the agreement that covers it.
- **An immutable row.** A comparison row is never updated (apart from being retired). Immutable rows are simpler to trust and to keep private, because what someone responded to can't change under them.

**6. Design decisions reflected.**
- **Editing a comparison** will look like "replace this pair", and the old pair stays visible in the direction's history.
- **A version's page** can show "Made from Decision 03, revision 2" and open exactly that wording.
- **Work shows one active approach** among Developed concepts, with the earlier ones still visible as Developed.
- **The direction can show "Changed by Decision 04"** beside a revision, without asking both people to re-agree the whole direction.

**7. Testing.** No code changed, so nothing was built or run. I checked:
- **Stale references:** no `madeFromDecisionId` is left except where section 0 and 3.7 explain the change; no in-place option editing is left in 3.4, 7 or 10.
- **D1 to D3 and C4, C5:** each appears in every section listed for it in section 8.
- **The diagram and tree** both show versions linked to decision revisions, and direction revisions linked to decision revisions.
- **The demo shape (6)** names the new fields, and the helpers cover the new worked-out values.
- **Punctuation:** there are no em dashes or ellipses in the data model.
- **No other project file changed:** I confirmed no file under `src/` has changed since the previous revision.

**8. Learning exercises (optional, no coding).**
1. **Comparisons.** Ravi creates a comparison for "Warm" (direction revision 3). Before anyone picks, he swaps option B. What happens to the old comparison, and in which revision? Would the answer be different if Clara had already picked?
2. **Versions.** Decision 03 has revisions 1 and 2, and both people agreed revision 2. Ravi starts Wordmark V04.
   - Which record does V04 point to?
   - How does Mysa find Decision 03 from V04?
   - Why can't Decision 03 get a revision 3 now?
3. **Active approach.** Concept A (Exploration 1) was developed on 10 Sep. Concept B, from the same exploration, returns through a decision agreed on 2 Oct.
   - Which concept is the active approach?
   - What happens to it if B's decision goes to Needs discussion before any version is made?
4. **Closed exploration.** Ravi wants to add Concept D to Exploration 1 after A was developed. What does he need to do instead?
5. **Direction change.** The direction was agreed at direction revision 5 (round 2). Decision 04, revision 2, with `changesDirection`, is agreed, and Ravi applies it.
   - Which records are created?
   - Which round is active for the direction?
   - Which agreement covers direction revision 6, and how would History show both?
6. **Interview practice.** Explain in two sentences why a version points to a decision revision instead of just a decision.

**9. Issues and limitations.**
- **Five remaining questions**, E1 to E5 in section 9 of the data model *(decided in Revision 6)*:
  - E1: does applying a direction change fix the decision?
  - E2: one direction change per decision revision?
  - E3: can a decision change the brief?
  - E4: a direction-only decision with no deliverables?
  - E5: does an undone development reopen its exploration?

  None blocks Task 2's core structures. They matter for Tasks 6, 8 and 9.
- **Section 12's interview paragraph** still says "four revisions". It's outside the Task 1 section, so I left it unchanged in this revision. It can be updated when you approve the model.
- **Not yet tested:** Supabase enforcement is still a plan, the demo can't truly hide picks or drafts, and the Mermaid diagram hasn't been rendered by me.

**10. Status.** Superseded by Revision 6. E1 to E5 were decided on 9 Dec, as recorded in Revision 6.


### Revision 6 (9 Dec 2026)

**1. Objective.** Record the decisions on E1 to E5. Make their enforcement explicit and consistent, and give the active approach a tie-breaker.

**2. Product reasoning.**
- **Fixed decisions (E1).** A decision is the reason behind later work. Once anything has been built on it, whether a version or a change to the direction, its wording must stay as it was when the work was authorized.
- **One change per revision (E2).** Each agreement authorizes one change, so every direction revision traces back to exactly one agreed reason.
- **The locked brief (E3).** It stays the record of the client's original intent.
- **Direction-only decisions (E4).** A pure direction change doesn't have to name a deliverable it doesn't affect.
- **Closed explorations (E5).** Closure is permanent, so which ideas were compared together never shifts.
- **Tie-breaker (C6).** It makes "active approach" always give one answer.

**3. Files.**
- **Revised:** `docs/data-model.md`, now revision 6:
  - section 0 gains a "revision 5 to revision 6" list
  - the diagram and tree are updated
  - sections 3.3, 3.4, 3.5, 3.12, 3.13, 4, 5.3, 5.4, 6, 7, 8, 9 and 10 are updated
- **Revised:** `Mysa_LEARN.md`, Task 1 entries only. That covers:
  - the Task 1 intro line, and Revision 5's heading, status and one note
  - this entry
  - the Task 1 rows in the exercise tracker and the two progress tables
- **Not changed:** any source file, type, seed data, component, style, route, dependency or other project file. Nothing else in this learning file changed either.

**4. What changed, in short.**
- **E1, fixed decisions.** A decision is fixed permanently once a version **or** a direction revision points to one of its revisions. Fixed means no edits, no title change, no new revisions and no Needs discussion. "Fixed" is worked out (`isDecisionFixed`), not stored.
- **E2, one change per revision.** Enforced by a uniqueness rule on `direction_revisions.from_decision_revision_id`. Empty values are ignored, so ordinary revisions are unaffected.
- **E3, the brief stays locked.** A decision-authorized direction revision copies the previous `briefRevisionId`, and a check rule refuses anything else.
- **E4, deliverables.** A decision revision names one or more deliverables, or zero or more when `changesDirection` is true. This is checked per revision when the revision is saved.
- **E5, closed explorations.** An exploration is closed once any concept in it has **ever** been Developed. That's judged from agreement-round history, including voided rounds, which are never deleted. The product rule, the `isExplorationClosed` helper and the database check all use this same "ever" test.
- **C6, tie-breaker.** If two developing decisions became Agreed at the same moment, the higher decision number wins. Decision numbers are unique per project, so the answer is always the same.
- **Section 9** has no open product questions left.

**5. Technical concepts introduced.**
- **Partial uniqueness.** A uniqueness rule that ignores empty values. It lets "one direction change per decision revision" apply without affecting the many direction revisions that have no decision.
- **Conditional constraint.** A check whose requirement depends on another field: at least one deliverable unless `changesDirection` is true. Because it involves a separate link table, it's checked when the revision and its links are saved together.
- **"Ever" versus "now".** Some rules depend on the current state, like a concept being Developed now. Others depend on history, like a concept that was ever Developed. Keeping records append-only is what makes "ever" questions answerable without storing a flag.
- **Deterministic ordering.** When sorting by time, add a second sort key that is guaranteed unique, here the decision number. Then ties always resolve the same way.

**6. Design decisions reflected.**
- **A fixed decision can show a quiet "Fixed" state,** with the reason: "Wordmark V04 made from revision 2", or "Direction revision 6 applied from revision 2".
- **A closed exploration can show that it's closed** and offer "Start a new exploration" for new ideas.
- **Concept statuses and closure are separate things.** A concept's status (Developed, Explored, Exploring) reflects the current state, while closure reflects history. If a development is undone, the concepts can show Exploring again while the exploration stays closed. This is intended, and it follows from E5.

**7. Testing.** No code changed, so nothing was built or run. I checked:
- **E1 to E5 and C6:** each appears in every section listed for it in section 8 of the data model.
- **Leftover wording:** no rule text still says "until the first version is made" without E1's second trigger. The R1 and A5 rows in section 8 keep their original wording, with a note that E1 extends them, and section 0's history lists are left as they were.
- **The diagram and tree** show deliverables as "one or more, or zero or more if `changesDirection`", and the decision-to-direction link as at most one.
- **Product rule, helper and enforcement agree:** both the closed-exploration and active-approach rules say the same thing in 3.5, section 4, the helpers in section 6 and section 7.
- **Punctuation:** no em dashes or ellipses in the data model.
- **No other project file changed:** I confirmed only the two documents differ from the previous revision.

**8. Learning exercises (optional, no coding).**
1. **Fixed decisions.** Decision 05 has `changesDirection` and names no deliverables. Both agree, and Ravi applies it as direction revision 7.
   - Can Clara now fix a typo in its title?
   - Can either person mark it Needs discussion?
   - Which record makes it fixed?
2. **One change per revision.** Ravi tries to apply Decision 05, revision 1, a second time to make another small direction change. What stops him, and what should he do instead?
3. **The brief.** Direction revision 7 came from Decision 05. Which `briefRevisionId` does it have, compared with direction revision 6?
4. **Deliverables.** Decision 06 has `changesDirection`, names no deliverables, and hasn't been applied yet. Clara edits it and turns `changesDirection` off in a new revision. What must that revision now include? (Why couldn't she do this to Decision 05 from exercise 1?)
5. **Closed explorations.** In Exploration 2, Concept C is developed, then its decision goes to Needs discussion before any version is made.
   - What status does C show now?
   - Is Exploration 2 open to a new Concept E?
   - Which records answer each question?
6. **Tie-breaker.** Decisions 07 and 09 both became Agreed at 10:00:00 on 3 Oct, each developing a different concept. Which concept is the active approach, and why does no stored field need to change?

**9. Issues and limitations.**
- **No open product questions remain in the model.** The implementation note in section 9 stays: one direction revision per save, to be designed in Task 9.
- **Section 12's interview paragraph** still says "four revisions". It's outside the Task 1 section and was left unchanged. *(Corrected to "six revisions" in the final review pass, at your request.)*
- **Not yet tested:** Supabase enforcement is a plan, not a built schema, the demo can't truly hide picks or drafts, and I haven't rendered the Mermaid diagram.

**10. Status.** Revision 6 is written and proposed. The model is **not approved yet**: it's awaiting your separate review and approval. Task 2 hasn't started and needs its own explicit approval. *(See the final review pass below.)*

### Revision 6, final review pass (9 Dec 2026)

**1. Objective.** A documentation clean-up and a final consistency check of E1 to E5 before you decide whether to approve Task 1. No product decisions change.

**2. Product reasoning.** An approved model has to agree with itself. The introduction and the interview paragraph were out of date, and a final scenario check was needed. It made sure E1 to E5 behave the same way in:
- the product rules and workflows
- the demo helpers
- the planned database enforcement

**3. Files.**
- **Revised:** `docs/data-model.md`, still revision 6:
  - the opening lines and the "How to read" list
  - section 0, which gains a "final review pass" list
  - 3.13 (sources must match the named deliverables)
  - section 7 (E3 trigger, E4 transaction wording)
  - section 9 (G1)
- **Revised:** `Mysa_LEARN.md`:
  - the interview paragraph in section 12 (four revisions changed to six)
  - one note in Revision 6
  - this entry
  - one new row in the exercise tracker
  - the two Task 1 progress rows

  No other learning material changed.
- **Not changed:** any source file, type, seed data, component, style, route, dependency or other project file.

**4. What the check found.** E1 to E5 were traced through 3.x, section 4, 5.3, 5.4, the helpers in section 6, section 7, section 8 and the access table.

- **E1, fixed decisions: consistent.** The same two triggers (a version, or an applied direction revision) appear in 3.12, 3.13, section 4, 5.3, `isDecisionFixed` and section 7. Three functions refuse a fixed decision: title edits, new revisions and Needs discussion. Making further versions, or the one allowed direction change, isn't blocked. That's correct, because a fixed decision stays Agreed and can still authorize its named work.
- **E2, one change per revision: consistent.** The uniqueness rule ignores empty values, so ordinary direction revisions are unaffected. The diagram shows "at most one".
- **E3, locked brief: consistent in meaning, but one enforcement note was technically wrong.** Section 7 said a "check rule" compares a revision's brief with the previous revision's. A plain check rule can only see one row, so that can't work as written. It's corrected to "the applying function, backed by a trigger".
- **E4, deliverables: consistent, but one interaction was undocumented.** Section 7 requires each source to be on a deliverable the revision names, and 3.13 didn't say so. Combined with E4, a direction-only revision with no deliverables can't list any source. 3.13 now states this, and the open question it raises is recorded as **G1**.
- **E5, closed explorations: consistent.** The rule, the `isExplorationClosed` helper and the database check all use the same "has ever been Developed" test, which reads agreement-round history, voided rounds included. This also covers a development undone by a meaningful edit, not only by Needs discussion. In both cases the round that held both agreements stays on record.

**5. Technical concepts introduced.**
- **What a check rule can and can't see.** A database check constraint only sees the row being saved. Anything that compares with other rows, like "the same brief as the previous revision" or "at least one linked deliverable", needs a function or a trigger.
- **Scenario-based review.** Testing a model by walking concrete situations through every section is how the G1 gap surfaced. No single section was wrong; the problem only appears when E4 and the source rule meet.

**6. Design decisions reflected.** None new. G1 will affect how a direction-only decision is presented once you decide it.

**7. Testing.** No code changed, so nothing was built or run.
- I checked each E1 to E5 scenario against every section listed above.
- I confirmed no remaining text describes section 9 as holding undecided E-questions.
- Neither document contains em dashes or ellipses in the text I wrote.
- A line-by-line comparison confirmed every earlier line of the learning file is still present, except the lines deliberately updated: the interview count, two status notes and two progress rows.
- Only the two documents changed.

**8. Learning exercises (optional, no coding).**
1. Read G1 in section 9 of the data model. Walk through Clara's "Coastal still reads as nautical" note under each of options (a), (b) and (c). In each case, what stage does her feedback show after the direction change is applied?
2. Why can't a plain database check rule enforce E3, when a trigger can?

**9. Issues and limitations.**
- **G1 is open.** It needs your decision.
  - G1 doesn't block the Task 2 data structures.
  - Choosing (a) would add one resolution path to 5.1 and relax one rule in section 7.
  - It matters most for Tasks 5, 6 and 9 (the feedback lifecycle, decisions and Creative Direction).
- **Implementation work, not product questions:**
  - the one-revision-per-save design for direction editing (Task 9)
  - the database functions and triggers in section 7 (Phase 2)
  - how the demo imitates hidden picks and drafts
  - rendering the Mermaid diagram, which I haven't done
- **The demo can't truly enforce privacy.** Real privacy comes in Phase 2.

**10. Status.** Superseded by Revision 7. G1 was decided, and F1 and F2 were added, on 9 Dec, as recorded in Revision 7.


### Revision 7 (9 Dec 2026)

**1. Objective.** Record the G1 decision. Make decision source lists explicitly revision-specific, and make sure older revisions never affect a feedback item's stage. Add the two adjacent rules, F1 and F2.

**2. Product reasoning.**
- **G1:** feedback that leads to a direction-only change should stay connected to that change, and be resolved by it. Otherwise the reason behind the change is lost.
- **Revision-specific sources:** each revision records exactly which feedback it was answering. Feedback that's no longer part of the decision should stop showing "In a decision".
- **F1:** a feedback item can lead to more than one decision.
- **F2:** developing a concept only makes sense if there's a deliverable for its work to become.

**3. Files.**
- **Revised:** `docs/data-model.md`, now revision 7:
  - the opening lines and the "How to read" list
  - section 0, which gains a "revision 6 to revision 7" list
  - the diagram label and tree line for sources and deliverables
  - 3.4, 3.5, 3.9 and 3.13
  - section 4
  - 5.1 (rewritten), 5.3 and 5.4
  - sections 6, 7, 8, 9 and 10
- **Revised:** `Mysa_LEARN.md`, Task 1 material only:
  - the Task 1 intro line
  - a dated clarification on one Revision 4 note
  - Revision 6's heading and its final-pass status line
  - this entry
  - one exercise-tracker row and the two Task 1 progress rows
- **Not changed:** any source file, type, seed data, component, style, route, dependency, the Product & Design Understanding doc, or any other file. Outside Task 1, nothing in this learning file changed.

**4. What changed, in short.**
- **Three kinds of decision revision,** worked out from existing fields:

  | Kind | Fields | Sources from | What resolves a source |
  |---|---|---|---|
  | Ordinary | `changesDirection` false, 1+ deliverables | The deliverables it names | A sent version of the source's deliverable, made from this revision |
  | Mixed | `changesDirection` true, 1+ deliverables | The deliverables it names | The same as ordinary. Applying the direction change resolves nothing on its own. |
  | Direction-only | `changesDirection` true, no deliverables | Any deliverable in the project | The applied direction revision, if applied during the feedback's current cycle |

  A small fix can resolve a source of any kind.
- **Source lists are revision-specific.**
  - Each revision has its own complete list.
  - Nothing is inherited: a source must be listed again to stay.
  - Older lists are never changed and are kept for History and audit.
- **The feedback stage, rewritten (5.1).** Only each decision's **current** revision counts. The stage works from the item's "relevant decisions" and from each one's "resolving event": a sent version for ordinary and mixed decisions, or the applied direction revision for direction-only ones.
  - **Step 2 (Resolved)** needs a resolving event in the current cycle.
  - **Step 3 (In a decision)** needs an open decision with **no** resolving event at all, so an old resolution can't hold a reopened item "In a decision". *(Revision 8, 9 Dec 2026: the order is now small fix, In a decision, Resolved by decision, Responded, Received. See Revision 8.)*
- **One behaviour corrected.** In Revision 4, a dropped source fell back to Responded even without a designer reply. Now it falls back to Responded only if the designer replied in the current cycle, and to Received otherwise, as specified in Scenario B. Needs discussion still returns feedback to Responded, because the decision's current revision still lists it.
- **F1.** A feedback item may be a source in several decisions at once, with no limit. *(Finalised in Revision 8 as option B: one decision resolving it doesn't override another that's still open on it.)*
- **F2.** A revision with a `conceptId` must name at least one deliverable, so a direction-only revision can't develop a concept.
- **No new fields or records.**

**Current feedback-resolution principle (clarification dated 9 Dec 2026).** The original wording in section 3 of this file was "Feedback is resolved when the version built from its decision is sent for review." It stays there unchanged as the historical principle. As of Revision 7, the full principle is:

> Feedback is resolved when the work that came from its decision reaches the client in this cycle. For an ordinary or mixed decision, that's when the version of the feedback's own deliverable made from that decision is sent for review. For a direction-only decision, it's when the authorized direction revision is applied. A small fix that names a later, sent version of the same deliverable also resolves it. A reply never does.

**5. Technical concepts introduced.**
- **Snapshot lists versus inherited lists.** Saving a full list with every revision means each revision can be read on its own, exactly as it was. The cost is that the screen has to pre-fill the previous list; the benefit is that nothing is silently carried forward.
- **Current versus historical joins.** A query that should reflect "now" must join only to the current revision. Joining to every revision would let history leak into the present. The feedback-stage view does this through a helper view that works out each decision's current revision.
- **Events and cycles.** A "resolving event" (a sent version, or an applied direction revision) has a time. Comparing it with the start of the feedback item's current cycle is what makes reopening work.
- **Derived classification.** The three decision kinds are worked out from two existing facts (`changesDirection` and the number of deliverables), not stored as a separate field that could disagree with them.

**6. Design decisions reflected.**
- **A direction-only decision** can cite feedback pinned to any deliverable. That feedback can show "Resolved by Direction revision 6 (Decision 04)".
- **Editing a decision** shows the previous source list pre-filled, but each saved revision records its own full list. Dropped sources stay visible when you open the older revision.
- **A feedback item in several decisions** can show each of them.

**7. Testing.** No code changed, so nothing was built or run. I checked:

**The five scenarios from your brief, against the rewritten 5.1:**
- **A, source retained:** revision 2 lists F1, and its new round opens immediately (Proposed), so F1 is **In a decision**.
- **B, source removed:** the decision is no longer relevant to F1, so F1 is **Responded** if the designer replied in this cycle, or **Received** otherwise.
- **C, moved to Decision B:** Decision A isn't relevant; Decision B is open, so F1 is **In a decision**, because of B.
- **D, reopened:** older revisions aren't relevant. A decision that resolved F1 earlier is excluded by both step 2 and step 3. F1 is **Received**, unless an open decision's current revision lists it.
- **E, fixed decision:** it gets no new revisions, so its source list and resolving events can't change. The outcome is **stable**.

**The G1 cases:**
- **Two sources on different deliverables:** both are resolved together on applying. *(Revision 8: unless another open decision still holds one of them.)*
- **Agreed but not applied:** In a decision.
- **Applied:** Resolved.
- **Mixed decision:** unaffected by applying.
- **Needs discussion:** Responded.
- **Applied before a reopening:** doesn't count.

**Cross-checks:**
- The same rules appear in 3.13, section 4, 5.1, the section 6 helpers (`feedbackStage`, `decisionKind`, `resolvingEvent`), section 7 and section 8.
- There are no em dashes or ellipses in the text I wrote.
- Only the two authorised files changed.

**8. Learning exercises (optional, no coding).**
1. **Scenario C in your own words.** Decision A's revision 1 lists F1, and its revision 2 doesn't. Decision B lists F1 and is Agreed. Which decision makes F1 "In a decision", and why doesn't A's revision 1 count?
2. **Direction-only.** Decision 08 is direction-only, with sources on Wordmark V04 and Signage V02. It's agreed but not applied.
   - What stage are the two items in?
   - What makes them Resolved?
   - What if Decision 08 had named Wordmark?
3. **Reopening.** Clara reopens a note that Decision 08 resolved last week. Walk it through steps 2 and 3 of 5.1. What stage does it show?
4. **F2.** Why can't Decision 08 also carry a `conceptId`?

**9. Issues and limitations.**
- **No open product questions remain.**
- **A known consequence, kept by your decision:** feedback cited by a **mixed** decision stays In a decision until a version of its deliverable made from that decision is sent, or a small fix resolves it. Applying the direction change doesn't resolve it.
- **The interview paragraph in section 12** says "six revisions". It's outside the Task 1 section, so I left it unchanged this time. It now trails by one revision.
- **The Product & Design Understanding doc** still says "Resolved when the version built from that decision is sent for review". It's outside the authorised scope, so it wasn't changed. It now describes only the ordinary and mixed case.
- **Implementation work, not product questions:**
  - the source pre-fill when editing a decision
  - one direction revision per save (Task 9)
  - the database functions, triggers and views (Phase 2)
  - rendering the Mermaid diagram, which I haven't done

**10. Status.** Superseded by Revision 8. F1 was finalised as option B, and the source wording was corrected, on 9 Dec, as recorded in Revision 8.


### Revision 8 (current, 9 Dec 2026)

**1. Objective.** Finalise F1 as option B, make the feedback-stage order explicit and the same everywhere, and correct how 3.13 describes decision sources.

**2. Product reasoning.** If two decisions are both working on the same piece of feedback, the feedback isn't really dealt with until neither of them is still open on it. Under revision 7, whichever decision resolved it first marked it Resolved, even while another decision about the same note was still being agreed. Under option B, the note stays "In a decision" until every open decision on it has either resolved it or let it go.

**3. Files.**
- **Revised:** `docs/data-model.md`, now revision 8:
  - the opening lines and the "How to read" count
  - section 0, which gains a "revision 7 to revision 8" list
  - 3.4 (one G1 sentence qualified)
  - 3.13 (source wording, and the F1 paragraph)
  - section 4 (step numbers corrected, two rows added, one qualified)
  - 5.1 (the steps reordered, with explanation)
  - 5.3 and 5.4 (one clause each)
  - section 6 (the `feedbackStage` description)
  - section 7 (the feedback-stage view)
  - section 8 (the F1 and G1 rows)
  - section 9 (wording)
- **Revised:** `Mysa_LEARN.md`, Task 1 material only:
  - the Task 1 intro count
  - three dated notes in Revision 7
  - Revision 7's heading and status
  - this entry
  - one exercise-tracker row and the two Task 1 progress rows
- **Not changed:** any source file, type, helper code, seed data, test, route, style, configuration, package file or other documentation. Outside Task 1, nothing in this learning file changed.

**4. What changed, in short.**

**The stage order, in full:**
1. A qualifying small fix in the current cycle gives **Resolved**.
2. At least one currently relevant Proposed or Agreed decision with **no resolving event for this item at any time** gives **In a decision**.
3. At least one currently relevant decision with a resolving event **in the current cycle** gives **Resolved**. This is reached only when step 2 didn't match.
4. A designer reply in the current cycle, or a currently relevant decision in Needs discussion, gives **Responded**.
5. Otherwise **Received**.

**Three situations are kept distinct** for each currently relevant decision:
- it resolved the item in an earlier cycle
- it resolves the item in the current cycle
- it hasn't resolved the item at all

**The earlier-cycle case** counts for neither step 2 nor step 3. So an old, still-Agreed decision can't block or resolve a reopened item.

**Two decisions, one resolved:** the item stays In a decision until the other one either resolves it, goes to Needs discussion, or drops it from its current revision.

**A later decision on a resolved item:** if a new decision starts referencing an item that's already resolved, the item returns to In a decision until that decision resolves it or drops it. This follows directly from the order above, and isn't a separate rule.

**A small fix** still resolves an item immediately, whatever decisions are open. **A reply** never resolves.

**Source wording (3.13):** sources are now described as "Feedback attached to versions of the deliverables it names" for ordinary and mixed revisions, and "Feedback attached to versions of any deliverable in the same project" for direction-only ones. The rules haven't changed. Revision 7's own table above used the shorter phrases "The deliverables it names" and "Any deliverable in the project". Read those as meaning the same thing.

**Feedback-resolution principle (updated 9 Dec 2026).** This replaces the Revision 7 version as the current statement. The Revision 7 statement and the original section 3 wording are both kept above, as history.

> Feedback is resolved when the work that came from its decisions reaches the client in this cycle, and no decision that is still open on it remains unresolved. For an ordinary or mixed decision, that work is the version of the feedback's own deliverable made from that decision, sent for review. For a direction-only decision, it is the authorized direction revision, applied. A small fix that names a later, sent version of the same deliverable resolves it straight away. A reply never does.

**5. Technical concepts introduced.**
- **Order of checks as a rule.** When several conditions can all be true at once, the order they're checked in *is* the product rule. Putting "In a decision" before "Resolved by decision" is what makes an open decision win over a resolved one.
- **"Exists" tests.** Steps 2 and 3 each ask whether at least one relevant decision meets a condition. In a database view, that's an `EXISTS` subquery across all of the item's current-revision decisions, so no single decision decides the stage on its own.

**6. Design decisions reflected.**
- **A feedback item in two decisions** can show both. If one has delivered and the other hasn't, it reads as "In a decision" with the open decision named.

**7. Testing.** No code changed, so nothing was built or run.

I read the rewritten 5.1 and every section that refers to it in full. These all express the same F1 behaviour and the same order:
- the section 4 rows
- the 3.13 paragraph
- 3.4, 5.3 and 5.4
- the `feedbackStage` helper
- the section 7 view
- the section 8 F1 and G1 rows

I also confirmed these scenarios:

| Scenario | Result |
|---|---|
| One decision only, resolved in this cycle | Resolved |
| Two decisions, one resolved and one still Proposed | In a decision |
| The same, then the second goes to Needs discussion | Resolved |
| The same, then the second drops the item | Resolved |
| Reopened, with an old decision still Agreed that resolved it last cycle | Received |
| Reopened, with an open decision still listing it and never resolved | In a decision |
| Small fix while a decision is open | Resolved |
| Reply only | Responded |

**Other checks:**
- References to step numbers in section 4 now point to the new numbering.
- No em dashes or ellipses in the text I wrote.
- A line-by-line comparison confirmed every earlier learning-file line is still present, except the deliberate status updates.
- Only the two authorised files changed.

**8. Learning exercises (optional, no coding).**
1. Clara's note F1 is a source in Decision 03 (ordinary, Wordmark) and Decision 05 (direction-only). Ravi sends Wordmark V04 from Decision 03, while Decision 05 is still Proposed.
   - What stage is F1?
   - What has to happen for it to become Resolved?
2. Using the order in 5.1, explain why a decision that resolved F1 last cycle neither blocks nor resolves it after Clara reopens it.

**9. Issues and limitations.**
- **No open product questions remain.**
- **A consequence to be aware of:** an already-resolved item returns to In a decision if a new decision starts citing it. That follows from option B and the order. It's recorded in 5.1, not added as a new rule.
- **Earlier notes still to update:** the interview paragraph in section 12 ("six revisions") and the Product & Design Understanding doc are outside the authorised scope and weren't changed.
- **Implementation work, not product questions:** the database views, functions and triggers in section 7 (Phase 2), and rendering the Mermaid diagram, which I haven't done.

**10. Status.** Revision 8 is written and proposed. The model is **not approved yet**: it's awaiting your review and approval. Task 2 hasn't started and needs its own explicit approval.


## Phase 1, Task 2 (Group A): data foundation

Group A brings the demo's data foundation in line with the approved data model (`docs/data-model.md`, revision 8). It covers four files and runs in four stages, each reviewed and approved before the next starts:
- **Stage A:** `src/demo/types.ts`
- **Stage B:** `src/demo/seed.ts`
- **Stage C:** `src/demo/lib.ts`
- **Stage D:** `src/demo/store.tsx`

### Stage A: `src/demo/types.ts` (9 Dec 2026)

**1. Objective.** Translate every record in the approved model into TypeScript types: the stored records, the demo's saved state, and the derived values the helpers will calculate. No seed data, helpers or UI logic.

**2. Product reasoning.** The types are the contract every later stage builds on. If a rule can be written into a type, mistakes get caught while writing code, before anything breaks in the browser. For example, "a reply belongs to a feedback item **or** a decision, never both" and "'Neither' needs words" can both be types.

**3. Files.**
- **Changed:** `src/demo/types.ts` (rewritten for the new model).
- **Changed:** `Mysa_LEARN.md` (this entry, plus progress and tracker rows).
- **Not changed:** `seed.ts`, `lib.ts`, `store.tsx`, components, views, styles, routes, package files and the data model.

**4. Implementation.** The file has four parts:
1. **Ids:** one named alias per record type (`MemberId`, `VersionId` and so on).
2. **Stored records:** one type per record in section 3 of the model, in the same order: Person, Project, Member, BriefRevision, Direction, DirectionRevision, DirectionWord, Comparison (with ComparisonOption), Pick, DirectionLine, Boundary, Reference, Artwork, ConceptExploration, Concept, Deliverable, Version, ReviewOutcome, Feedback, Reply, SmallFix, Reopening, AgreementRound, Agreement, Decision, DecisionRevision, RevisionSource, RevisionDeliverable, CallNote and HistoryEvent.
3. **`DemoState`:** the 29 flat lists from section 6, plus `viewAs`.
4. **Derived values,** which are never stored: ReviewState, DecisionStatus, DirectionStatus, DecisionKind, FeedbackStage, ConceptStatus, ResolvingEvent, Resolution and DirectionCoverage.

**Implementation choices worth knowing:**
- **Empty is `null`, never a missing field.** Every record always has the same fields, which is also how database columns behave.
- **People act as members.** Anyone who acts inside a project (an author, an approver, a voter) is recorded by member id, not person id, because the model ties every action to a project role.
- **Link records have no `id`.** `RevisionSource` and `RevisionDeliverable` are identified by their pair of ids, like a database link table.
- **No separate `createdAt` where the model names the moment.** Records whose model names the moment differently (`at` on review outcomes, small fixes and reopenings; `agreedAt` on agreements) don't also get a `createdAt`, so the same moment isn't stored twice.
- **"Added in / removed in" point at direction revisions by id,** like every other link. The helpers will compare revision numbers to work out "the direction at revision N".
- **`HistoryEvent`, not `Event`,** because `Event` is already a built-in browser type. Its `kind` list includes the model's examples, plus names for the other actions the model describes.

**5. Technical concepts.**
- **Union types with a "shape".** `Reply` is written as "shared fields, plus either (a feedback link and no decision link) or (no feedback link and a decision link)". TypeScript then rejects a reply with both links or neither. The same pattern is used for review outcomes (a "changes requested" outcome must point to its note), agreement rounds (direction **or** decision; void fields all empty **or** all set) and picks ("neither" requires words).
- **Type aliases for ids.** `type MemberId = string` gives the id a readable name. It doesn't stop a person id being used where a member id belongs. That would need "branded" types, which make seed data awkward to write. Checking that links point to real records stays with the helpers now, and with foreign keys in Phase 2.
- **Derived types kept separate from stored records.** `FeedbackStage` exists as a type, but no record has a `stage` field. That's the model's "store each fact once" rule, written into the types.
- **`interface ... extends`.** Words, comparisons, lines and boundaries all extend one shared `RevisionedPart` (direction, added in, removed in), so the retire-and-replace rule has one definition.

**6. Design decisions reflected.** None visible yet: this stage has no UI. The types make room for:
- "No current version selected" (`currentVersionId: null`)
- "Approved · Not current" (worked out from review outcomes)
- "Neither, I'll explain" (`choice: 'neither'`)
- the designer's reading shown beside the client's (`designerReading`)

**7. Testing.** All checks are reported as run.

| Check | Status | Detail |
|---|---|---|
| Implemented | Yes | `types.ts` is written |
| Type-checked | `types.ts` itself has **0 errors** | The project has 244 errors elsewhere, all in files still using the old types. That's expected: see item 9. |
| Unions tested | Yes | A throwaway file outside the project confirmed valid records are accepted, and that 7 invalid ones are rejected: "neither" without words, a reply with both links, a reply with neither, "changes requested" without a note, a round about both subjects, a voided round without a reason, and an approval with a note |
| Shape matched | Yes | `DemoState` has exactly the list names in section 6 of the model, with none missing and none extra |
| Build-verified | No | The build can't pass until the remaining files are migrated |
| Browser-tested | No | Nothing visible has changed yet, and the app won't run until the migration is complete |

**8. Learning exercises (optional, no coding).**
1. Open `types.ts` and find `Reply`. In your own words, explain how the type stops a reply from belonging to both a feedback item and a decision.
2. Find `FeedbackStage`, then search the file for the word `stage`. Why does no stored record have a `stage` field?
3. Compare `Version` with the old version type, using the notes in Stage A's report. Which old field became `madeFromDecisionRevisionId`, and which one disappeared because it's now worked out?

**9. Issues and limitations.**
- **Views and components break too.** The old types are used by 16 files, not just the four Group A files. Views and components (`DecisionsView`, `WorkView`, `ReviewView`, `Shell` and others) also read the old shapes. Migrating only the four Group A files won't make the app build or run. This needs your decision before Stage D's build check can pass. See the Stage A report.
- **Existing direction lines have no comparisons.** In the model, every direction line belongs to a comparison, and a comparison's options need an uploaded image. Fenwick's and Lumen's existing lines have no comparisons and no images. This needs your decision before Stage B.
- **Line confirmation timing.** `confirmedBy` allows `null` for a shared phrase that's been written but not yet confirmed. Whether the line exists before it's confirmed is a Task 9 (Creative Direction) question; the type allows both.
- **Id aliases don't catch mixed-up ids,** as explained in item 5.

**10. Status.** Stage A is implemented and type-checked (for `types.ts` only), and awaiting your review and approval. Stages B to D haven't started.

**Update, 9 Dec 2026 (evening): Stage A approved.**
- **Transferred and verified.** The owner copied `types.ts`, `Mysa_LEARN.md` and `docs/data-model.md` into the original project. Windows `fc /b` reported no differences for all three files.
- **Git history preserved.** The project is on branch `master`, and the last commit is still `c2737c2` ("Step 2.1: demo route"). The Stage A changes are uncommitted in the owner's repository.

**Decisions taken at approval:**
- **The project will not build during the migration, and that's accepted.** There's no compatibility adapter, and views and components stay out of Group A's scope.
- **Fenwick's and Lumen's direction lines are deferred.** The lines are Warm, Considered and Coastal (Fenwick) and Careful (Lumen). They won't be turned into invented comparisons, images, URLs or records. Their wording must be preserved until Task 9 introduces the real comparison structure.

### Stage B: `src/demo/seed.ts` (proposal only, 9 Dec 2026)

**Status: proposed, not implemented.** `seed.ts` hasn't been changed. The full proposal was given in the conversation on 9 Dec 2026. In summary:
- **Kept as they are:** the existing records, with their ids, text and dates.
- **Mapped into the new flat lists:**
  - people and members
  - brief revision 1
  - direction revision 1, with its words and boundaries
  - references and round 1 agreements
  - one Wordmark deliverable with V01 to V03 (V03 current)
  - the feedback and its replies
  - decisions with revision 1, their sources and their deliverables
- **Ravi's V01 comment (`f2`)** becomes a reply to Clara's `f1`.
- **The four direction lines** will be held word for word in a clearly marked constant outside the demo state, until Task 9. *(Corrected 9 Dec: originally written as if already done. `seed.ts` hasn't been changed.)*
- **Left empty for later tasks:** comparisons, picks, concepts, call notes, small fixes and reopenings.
- **Eight small points** where the old data doesn't say something the new model needs, such as who authored direction revision 1. Each was put to the owner with a suggested answer, rather than filled in silently.

This section will be completed with the full ten-point entry once Stage B is approved and implemented.

#### Stage B, revised proposal (9 Dec 2026, late evening)

**Status: still a proposal.** `seed.ts` and every other code file are unchanged.

**Decisions approved by the owner (Q1 to Q8). Four follow-up decisions are recorded in the next section, "Stage B, final proposal":**
- **Q1, direction revision 1:** authored by Ravi, with the summary "Started the direction from the brief."
- **Q2, where each word came from:** `brief` if the word appears in the original brief, `added` otherwise. This was checked against the brief text. "warm" and "Considered" are in Fenwick's brief; "Coastal" isn't. "careful" is in Lumen's brief.
- **Q3, Fenwick's direction agreement:** keep it with its original dates. The three phrases stay deferred legacy content, and the agreement must not be presented as if direction revision 1 contains them.
- **Q4, review outcomes:** V01 is "changes requested" linked to f1, and V02 is "changes requested" linked to f3. Each note was checked to be the client's, on the right version, and the only client note on that version.
- **Q5, Wordmark description:** an empty string. No wording is invented.
- **Q6, History events:** only events whose actor, action and date can be established from the existing data. Anything else is left out and documented.
- **Q7, decision proposers:** Ravi, for d1 and d2. The old demo only let the designer record decisions.
- **Q8, missing dates:** the project's creation date is used as a migration default where no date exists. These are not recovered timestamps.
- **f2's pin area:** Ravi's V01 comment becomes a reply on f1. Its pin area, "Monogram", is recorded in the migration notes.

**Proposed implementation:** given in full in the conversation on 9 Dec 2026. It includes a record-by-record mapping table and the event list.

**Deferred work:**
- The four direction phrases, which will be held in `DEFERRED_DIRECTION_LINES` once Stage B is implemented. Until then, they exist only in the current `seed.ts` (in their original form) and in this file. *(Corrected 9 Dec.)*
- Comparisons, picks and direction lines (Task 9), concepts (Task 8), call notes (Task 10), and small fixes and reopenings (Task 5).

**Two points raised for the owner while revising:**
1. **Coastal's author.** Who added the word Coastal isn't recorded, and the old demo let either person add phrases. A migration default is needed.
2. **Q4 and Q8 conflict over the review outcome dates.** Q8's project-date default would date the outcomes before the versions were sent.

**Deferred direction phrases (exact wording, preserved here; planned for a constant in `seed.ts` once Stage B is implemented):** *(Corrected 9 Dec: this previously said they were already in `seed.ts`.)*
- Fenwick House, Warm: "Warm through material, not nostalgia."
- Fenwick House, Considered: "Considered through restraint and good paper."
- Fenwick House, Coastal: "Coastal in light and colour, never anchors and rope."
- Lumen Ceramics, Careful: "Careful in the folding, not in decoration."

**f2 migration note:** f2 ("Agreed. It leans on the theme instead of the place. I would drop it.", Ravi, 15 Sep 2026, on V01) was a designer note pinned to the area "Monogram". It becomes a reply on f1. The Reply record has no pin area, so "Monogram" is kept here, and will go into a comment in `seed.ts` when Stage B is implemented. f1 is pinned to the same area. f2 was also listed as a source of Decision 01. Replies can't be sources, so Decision 01's revision 1 lists only f1, and that change is noted the same way.

#### Stage B, final proposal (9 Dec 2026, night)

**Status: proposal only.** Stage B is **not implemented and not tested**. `seed.ts` and every other code file are unchanged. The full final proposal was given in the conversation on 9 Dec 2026.

**Corrections made to this entry today.** Four lines above were reworded because they described planned work as if it was already done:
- the deferred constant
- two mentions of the phrases being "in `seed.ts`"
- f2's area comment

Each correction is marked "Corrected 9 Dec".

**Four further decisions approved by the owner:**
1. **Coastal's author is Ravi.** This is a migration default, not recovered history.
2. **V01's and V02's review outcomes are dated 15 Sep and 25 Sep,** the dates of the linked notes f1 and f3. These are migration defaults, not confirmed outcome times.
3. **History keeps two more event groups:** version created (V01, V02, V03) and decision proposed (d1, d2). Both are reconstructed from the old demo's permissions and the recorded dates. They aren't directly stored historical events.
4. **Fenwick's original agreement (9 and 10 Sep) is preserved.** Its mapping to a direction revision needed a chronology analysis before being settled.

**Migration defaults (planned, not recovered facts):**

| Default | Applies to |
|---|---|
| The project creation date | People, members, brief revision 1, each direction and its revision 1, words, boundaries, references, the Wordmark deliverable, each direction's round 1 |
| The decision's own date | Decision revision 1 and each decision's round 1 |
| The linked note's date | V01's and V02's review outcomes |
| Ravi as author | Direction revision 1, all four words (Coastal by default; the others by the model's definition of "brief" words), and both decisions' proposer |
| Mapping to notes | V01 → f1 and V02 → f3, as the notes behind each "changes requested" |
| An empty string | The Wordmark deliverable's description |
| Current version | V03, as a migration choice |

**The Fenwick chronology issue.** On 9 and 10 Sep, Ravi and Clara agreed to a direction made of words, phrases and boundaries. Mysa didn't have comparisons then. Under the new model, a direction line has to come from a comparison with picks, so the phrases can't become lines without inventing comparisons and picks.

An earlier idea was for Task 9 to rebuild Fenwick's direction (words, then comparisons, then lines) and point the 9 and 10 Sep agreement at the rebuilt revision. That would suggest comparisons and picks existed before 9 Sep, which never happened.

**Recommendation (approved by the owner on 9 Dec 2026, with the clarification in the next section):**
- **The original agreement round stays on direction revision 1,** with its original dates.
- **The four phrases are kept as legacy content beside it,** labelled as wording agreed before comparisons existed.
- **Task 9 does not retrofit comparisons into Fenwick's past.** It shows the comparison flow on work that genuinely happens later.
- **How the legacy phrases are kept permanently** is to be decided in Task 9. That choice may need a small, separately approved model addition.

**Open questions:**
- Whether Fenwick should show comparisons at all.
- Whether the legacy phrases need a record type of their own.
- Whether reconstructed events should be marked as such on screen, which would need a model change.


#### Stage B, legacy wording clarification (9 Dec 2026, late night)

**Status: proposal and documentation only.** `seed.ts` and every other code file are unchanged.

**Approved by the owner.** Fenwick's original agreement stays on direction revision 1, with its original 9 and 10 Sep dates. Fenwick's history is not retrofitted with comparisons. No decision, comparison, pick or direction revision is invented to account for the phrases.

**The clarification: two separate things are kept apart, in the data and on screen.**
1. **The formal record.** Direction revision 1 holds the brief, the three words and the two boundaries. Its agreement round 1 holds Ravi's and Clara's agreements, dated 9 and 10 Sep.
2. **The legacy wording.** The four original phrases are kept separately, under the label **"Original direction wording, preserved from the earlier demo"**.
   - The owner's suggested label contained an em dash. A comma is proposed instead, to follow the no-em-dash copy rule; the owner can choose otherwise. *(Approved 10 Dec 2026: the owner confirmed this exact label, with the comma.)*
   - The phrases are never shown as direction lines.
   - They're never shown as derived from comparisons.
   - They're never shown as part of revision 1.

**What the original agreement covered.** On 9 and 10 Sep the agreement covered three words, three phrases and two boundaries. Revision 1 can only represent the words and boundaries. Wherever Fenwick's direction shows as Agreed, the screen must also say that the agreement covered the original wording too, so the status doesn't suggest that revision 1 holds everything that was agreed. Proposed wording: "Agreed by Ravi and Clara on 9 and 10 Sep 2026. This agreement also covered the original direction wording below, which this revision doesn't hold."

**Lumen.** Its "Careful" phrase gets the same label. Lumen's direction was never agreed, so no agreement note applies to it.

**Planned implementation (not done):**
- **The constant.** The planned constant is renamed from `DEFERRED_DIRECTION_LINES` to `LEGACY_DIRECTION_WORDING`. The word "lines" suggested DirectionLine records, which these aren't.
- **Each entry** holds the project, the id of its direction word, the word, and the exact phrase.
- **Exported alongside it:** the label, and a note on what the agreement covered. *(Clarified 10 Dec 2026: these are two separate things with different scopes.)*
  - **The label** applies to all four entries: Fenwick's three phrases and Lumen's one.
  - **The agreement note** is specific to Fenwick House. It's tied to Fenwick's direction agreement (round 1, dated 9 and 10 Sep 2026), and it isn't a general note for every legacy entry. Lumen's direction was never agreed, so the note never applies to Lumen's "Careful" phrase.
- **What reads it.** It stays outside `DemoState`. No current helper reads it.
- **Showing it on screen.** When a later screen task shows it, a small helper will be needed, proposed separately in Stage C.

**Future UI requirement, recorded for the Direction screen task:**
- **Layout.** The formal revision (words and boundaries) and the legacy wording are shown as two visibly separate blocks.
- **Labels.** The legacy block carries the label above.
- **The agreement note** sits on Fenwick's agreement status. *(Clarified 10 Dec 2026: Fenwick only. Lumen shows the label for its "Careful" phrase but no agreement note.)*
- **The four phrases never use the direction-line component.**


**Final wording of the screen requirements (10 Dec 2026).** These are planned UI requirements. Nothing is implemented or verified.

**Direction screen**
- **Fenwick House.** Show the formal revision (words and boundaries) and the legacy wording as two separate blocks. The legacy block is labelled "Original direction wording, preserved from the earlier demo" and lists the Warm, Considered and Coastal phrases. Beside Fenwick's Agreed status, show this note:
  > Agreed by Ravi and Clara on 9 and 10 Sep 2026. This agreement also covered the original direction wording below, which this revision doesn't hold.
- **Lumen Ceramics.** Show the "Careful" phrase under the same label, "Original direction wording, preserved from the earlier demo". **Don't show any agreement note**, because Lumen's direction was never agreed.

**History screen**
- When the History screen shows Fenwick's event "Creative direction agreed by both.", it must also show this clarification:
  > This agreement covered three words, three phrases and two boundaries. Direction revision 1 represents only the words and boundaries. The three phrases are kept separately as original direction wording, preserved from the earlier demo.
- **Why:** so History doesn't suggest that the formal revision contains everything the original agreement covered.
- **Scope:** Fenwick only. Lumen has no direction-agreed event, so this clarification never appears for Lumen.
- **Status:** a planned requirement for the History screen task, not implemented.

*(Added 10 Dec 2026 at the owner's request. Documentation only.)*

### Stage B implemented: `src/demo/seed.ts` (10 Dec 2026)

**Status: implemented, type-checked and data-checked. Not build-verified or browser-tested.** Implementation approved by the owner on 10 Dec 2026. *(Clarified 10 Dec 2026: that approval was to implement. Final review approval of Stage B is still pending.)* The proposal entries above stay as the record of how the decisions were reached.

**1. Objective.** Move Fenwick House and Lumen Ceramics from the earlier demo's nested shape into the flat lists of the approved model (revision 8), without losing or inventing anything.

**2. Product reasoning.** The demo is the proof that Mysa's traceability works: feedback leads to a decision, the decision leads to a version, and both people's agreement sits on the exact revision they agreed to. If the migration invented history (comparisons, picks, an approval), the demo would show a trail that never happened. The migrated data has three categories: records carried over from the earlier demo, clearly marked migration defaults, and reconstructed History events based on recorded dates and the earlier demo's permissions. *(Clarified 10 Dec 2026: the 8 reconstructed History events are a third kind, marked "Reconstructed" in `seed.ts`. They follow the approved reconstruction decision, built from recorded dates and the earlier demo's permissions.)*

**3. Files.**
- Changed: `src/demo/seed.ts` (rewritten) and this file.
- Not changed: `types.ts` (checksum unchanged), `lib.ts`, `store.tsx`, views, components, styles, routes, config, package files, `docs/data-model.md`, `public/`.

**4. Implementation.**
- **What `seed.ts` now holds:**
  - `seedState()` returns the 30-key `DemoState` (`viewAs` plus 29 lists).
  - `LEGACY_DIRECTION_WORDING`: the four original phrases, outside `DemoState`.
  - `LEGACY_DIRECTION_WORDING_LABEL`: "Original direction wording, preserved from the earlier demo".
  - `FENWICK_LEGACY_AGREEMENT_NOTE`: tied to Fenwick's direction round 1 only.
- **Record counts:**

  | List | Count | List | Count |
  |---|---|---|---|
  | people | 3 | versions | 3 |
  | projects | 2 | reviewOutcomes | 2 |
  | members | 4 | feedback | 3 |
  | briefRevisions | 2 | replies | 1 |
  | directions | 2 | decisions | 2 |
  | directionRevisions | 2 | decisionRevisions | 2 |
  | directionWords | 4 | revisionSources | 2 |
  | boundaries | 2 | revisionDeliverables | 2 |
  | references | 3 | agreementRounds | 4 |
  | deliverables | 1 | agreements | 6 |
  | events | 15 | everything else | 0 |

- **Ids kept from the earlier demo:** `fenwick`, `lumen`, `v1` to `v3`, `f1`, `f3`, `f4`, `d1`, `d2`, and `f2` (now the reply's id).
- **New ids** are readable and say what they belong to, for example `fenwick-clara`, `fenwick-word-coastal`, `d1-r1`, `fenwick-direction-round-1`, `e01` to `e15`.
- **Migration defaults used,** each marked "Migration default" in a comment:
  - the project creation date for people, members, brief revision 1, directions, direction revision 1, words, boundaries, references, the Wordmark deliverable and each direction's round 1
  - the decision's own date for decision revision 1 and its round 1
  - 15 Sep and 25 Sep for V01's and V02's review outcomes (the dates of f1 and f3)
  - Ravi as author of direction revision 1, all four words (Coastal included) and both decisions
  - an empty Wordmark description, and V03 as the current version
- **Kept separate, as agreed:** Fenwick's agreement stays on direction revision 1 with its 9 and 10 Sep dates. Revision 1 holds the three words and two boundaries only. The phrases live in `LEGACY_DIRECTION_WORDING`, and the Fenwick-only note says the agreement also covered them. Lumen's round 1 exists with no agreements.
- **f2:** now a reply by Ravi on f1, with the same text and date. Its pin area "Monogram" is noted in a comment. Decision 01's revision 1 lists f1 as its only source, because replies can't be sources.
- **Events: 15, not 16.** *(Correction, 10 Dec 2026.)* The approved proposal listed the events item by item but gave the total as 16 (7 recorded and 9 reconstructed). The itemised list adds up to 15: 7 recorded and 8 reconstructed (3 versions created, 3 versions sent, 2 decisions proposed). The 15 listed events were implemented exactly. Nothing was added to reach 16, because a 16th would have to be invented. The earlier demo's History screen showed 16 lines only because it included "project started", which the proposal deliberately excludes.

**5. Technical concepts.**
- **Flat lists linked by ids.** Instead of a project holding its versions inside it, each version says which deliverable it belongs to, and each deliverable says which project. Like rows in separate spreadsheet tabs joined by an id column. This is the same shape the Supabase tables will have in Phase 2.
- **Exports beside the main function.** `LEGACY_DIRECTION_WORDING` is a separate `export const`, so it's available to a future helper without being part of the saved demo state.
- **`ReadonlyArray`.** The legacy constant can't be pushed to or changed by accident.
- **Discriminated unions in practice.** The decision rounds fill `decisionId` and leave the direction fields `null`; TypeScript would reject a round with both filled.

**6. Design decisions reflected.** None on screen yet. The data now supports the agreed screen requirements, still planned:
- Direction screen: the formal revision and the legacy wording as two separate blocks, with the Fenwick-only agreement note.
- History screen: the clarification beside Fenwick's "Creative direction agreed by both.", Fenwick only.

**7. Testing.**

| Check | Status | Detail |
|---|---|---|
| Implemented | Yes | `seed.ts` rewritten |
| Type-checked | **`seed.ts` has 0 errors** | Checked on its own in strict mode, and as part of the project. The project has 242 errors in 15 other files (was 244 in 16: the 2 in `seed.ts` are gone). All are files still using the old shape. |
| Data-checked | **28 of 28 checks pass** | Script run on the compiled seed, outside the project (see the list below) |
| Wording preserved | Yes | Every text value in the earlier `seed.ts` was found unchanged in the new one |
| Build-verified | No | `npm run build` fails on the 242 errors in dependent files, as accepted |
| Browser-tested | No | The app can't run until `lib.ts`, `store.tsx` and the views are migrated |

The 28 data checks:
- **Shape:** the 30 keys match `DemoState`; ids are unique in every list; every id link resolves, including event subjects and the legacy constant.
- **Members:** one designer and one client per project. Feedback, review outcomes and briefs are by the client.
- **Rounds:** each round's revision belongs to its own direction or decision.
- **Deliverable:** V03 is current, sent and on the Wordmark.
- **Decisions:** each revision names the Wordmark, its sources sit on it, and both are ordinary (no direction change, no concept).
- **Worked-out states:**

  | Item | Expected | Result |
  |---|---|---|
  | V01, V02 | Changes requested | Pass |
  | V03 | In review | Pass |
  | Fenwick direction | Agreed | Pass |
  | Lumen direction | Exploring | Pass |
  | d1, d2 | Agreed and fixed | Pass |
  | f1, f3 | Resolved | Pass |
  | f4 | Received | Pass |

- **Chronology:** V02 and V03 were made after their decisions were agreed. Review outcomes are dated on or after sending. Events are in date order.
- **Legacy wording:** the four phrases match byte for byte; their word ids match; the label is exact; the agreement note is Fenwick-only. No phrase appears inside `DemoState` (d1's "why" quotes part of Coastal's, as recorded).
- **Nothing invented:** no direction lines, comparisons, picks, concepts, call notes, small fixes or reopenings. No em dash or ellipsis characters in the state.

The stage check is a simplified version of section 5.1, enough for this seed (no small fixes, reopenings or Needs discussion). The full calculation is written in Stage C.

**8. Learning exercises (optional, no coding).**
1. In `seed.ts`, follow f1 to the decision that resolved it: find f1 in `revisionSources`, then the decision revision, then the version made from it. Write the chain down.
2. Find Fenwick's direction agreement. Which revision does it point to, and why aren't the phrases in that revision?
3. Count the comments marked "Migration default". For each, say in one sentence what the earlier demo didn't record.

**9. Issues and limitations.**
- **The project doesn't build,** as accepted: 242 errors in `lib.ts`, `store.tsx`, 9 views and 6 components. Out of scope for Stage B.
- **The event count** was 15, not the 16 the proposal stated (see item 4).
- **Review correction, 10 Dec 2026.** The comment above the events list in `seed.ts` still said 16 events and 9 reconstructed. It now says 15 events: 7 recorded and 8 reconstructed (3 versions created, 3 versions sent, 2 decisions proposed). Only the comment changed; no event or other seed data changed.
- **Reconstructed events can't be told apart on screen.** Only the comments in `seed.ts` mark them. Whether to show this is still an open question.
- **The legacy wording has no permanent home** until Task 9 decides one.

**10. Status.** Stage B is implemented and data-checked, and awaiting your review and approval. Stage C (`lib.ts`) hasn't started.

**Update, 10 Dec 2026: Stage B approved.** The owner transferred `types.ts` and `seed.ts` into the original project, compared them byte for byte with the delivered files, reviewed and approved them, and made a local Git checkpoint: `6528e7e`, "Phase 1 Task 2 Group A: types and seed data", on branch `master`.

### Stage C: `src/demo/lib.ts` (10 Dec 2026)

**Status: implemented, type-checked and tested outside the project. Not build-verified or browser-tested. Awaiting owner review and approval.**

**1. Objective.** Rewrite the shared helpers so the app can read the flat-list model. Every state the model says is "worked out, never stored" gets a small function that calculates it from the records (section 6 of `docs/data-model.md`).

**2. Product reasoning.** Mysa's promise is that a status can't lie. "Agreed" needs both agreements in the round that counts. "Resolved" needs something that actually resolved the feedback: a sent version, an applied direction change or a small fix. If these were stored as fields, a missed update would leave the screen claiming something that never happened. Working them out every time means the screen can only ever repeat what the records show.

**3. Files.**
- Changed: `src/demo/lib.ts` (rewritten) and this file.
- Not changed: `types.ts`, `seed.ts`, `docs/data-model.md`, `store.tsx`, every view and component, styles, routes, config and package files.

**4. Implementation.**

What the file holds, in ten parts:
1. **Lookup tables:** sections, status labels, pin positions.
2. **Formatting:** dates, ids, number padding, version labels, text lines, first names, role labels, demo addresses.
3. **Lookups:** one record by id, or the records that belong to another (a project's members, a deliverable's versions).
4. **Agreement rounds:** the active round, when a round got both agreements, `isAgreed`, `agreedAt`.
5. **Direction:** `currentRevision`, `directionStatus`, `directionAt`, `directionCoveredBy`, `isRevealed`.
6. **Versions and review:** `reviewState`, `latestVersion`, `currentVersion`, `approvedVersion`, `isApprovedNotCurrent`.
7. **Decisions:** `decisionStatus`, `decisionKind`, `decisionOf`, `isDecisionFixed`.
8. **Feedback stage:** `cycleStart`, `relevantDecisions`, `resolvingEvent`, `feedbackStageDetail`, `feedbackStage`.
9. **Concepts:** `conceptStatus`, `wasEverDeveloped`, `isExplorationClosed`, `activeConcept`.
10. **Original direction wording:** `legacyDirectionWording`, read-only.

All 16 helpers named in section 6 of the model are there. `currentRevision` takes the kind as its second argument (`'direction'` or `'decision'`), so one function serves both.

**The feedback stage, step by step (5.1).** The helper works out the start of the item's current cycle (its creation, or its latest reopening), then runs the five checks in order:
1. A qualifying small fix in this cycle (same deliverable, sent, higher number). It wins even if a decision is open.
2. In a decision: some decision whose *current* revision lists the item is Proposed or Agreed, and has never resolved it.
3. Resolved by a decision: some relevant decision resolved it in this cycle. For ordinary and mixed decisions, that means a sent version of the item's own deliverable. For direction-only decisions, it means the applied direction revision. Applying a mixed decision's direction change doesn't count.
4. Responded: a designer reply in this cycle, or a relevant decision in Needs discussion.
5. Received.

`feedbackStageDetail` also returns what resolved it, as the `Resolution` type from `types.ts`.

**Old exports: what happened to each.**

| Old export | Now | Why |
|---|---|---|
| `SECTIONS`, `SectionKey`, `isSection`, `sectionLabel` | Kept as is | Unaffected by the model |
| `PIN_POSITIONS` | Kept as is | Unaffected |
| `nowISO`, `fmtDate`, `uid`, `pad`, `lines`, `firstName`, `roleLabel`, `versionLabel`, `demoPath` | Kept as is | Unaffected |
| `STATUS` | Rewritten | Now covers every worked-out state: Needs discussion, Received, Responded, Resolved, Developed and Explored added; the old feedback states `open` and `addressed` removed. `StatusKey` moved here from `types.ts`, which no longer has it. |
| `getProject` | Rewritten | Returns `null` instead of `undefined` when missing |
| `latestVersion` | Rewritten | Was per project; now per deliverable, with a `sentOnly` option for what the client can see |
| `versionById`, `decisionById` | Rewritten | Read the flat lists (state and id) instead of a project |
| `personName` | Rewritten | Now (state, project, role), read through members and people |
| `nextDecisionNum` | Rewritten | Now (state, project) |
| `nextStep` | **Removed** | Deferred to Task 7 by agreement. It reads old fields that no longer exist. |

**New helpers beyond section 6.** Small lookups the section 6 helpers need:
- `getMember`, `getPerson`, `memberByRole`, `memberName`, `membersOf`
- `directionOf`, `deliverablesOf`, `versionsOf`, `decisionsOf`, `feedbackOn`
- `roundsOf`, `activeRound`, `roundCompletedAt`, `agreedAt`
- `currentVersion`, `reviewOutcomeOf`, `isApprovedNotCurrent`
- `revisionSourceIds`, `revisionDeliverableIds`, `cycleStart`, `relevantDecisions`, `isConceptDeveloped`, `wasEverDeveloped`

**Original direction wording.** `legacyDirectionWording(projectId)` returns the exact label, that project's phrases and, for Fenwick House only, the agreement note. Lumen gets the label and its "Careful" phrase with `agreementNote: null`. It returns copies, so a screen can't change the Stage B constant. Nothing is turned into a direction line or a comparison.

**5. Technical concepts.**
- **Pure functions.** Each helper takes the state and an id, and returns an answer without changing anything. Like a formula cell in a spreadsheet: it reads other cells and shows a result, but never writes into them. A test confirms the state is identical after the helpers run.
- **Function overloads.** `currentRevision(s, 'direction', id)` returns a direction revision and `currentRevision(s, 'decision', id)` a decision revision. TypeScript knows which, from the second argument.
- **Comparing dates as moments.** Dates are turned into numbers before comparing, so a date like `2026-09-15` and a time like `2026-09-15T10:00Z` compare correctly.
- **`null` for missing records.** A broken link returns `null` (or `false`, or an empty list) instead of throwing, so one bad id can't crash a screen.

**6. Design decisions reflected.** No screens changed. The helpers make these possible later:
- "Approved · Not current" (`isApprovedNotCurrent`)
- "No current version selected" (`currentVersion` returns `null`)
- drafts hidden from the client (`latestVersion` with `sentOnly`)
- the Fenwick-only agreement note beside the original wording (`legacyDirectionWording`)

The new status labels reuse existing CSS classes only. Their look is for Task 2 of the plan (Quiet Editorial tokens) to settle.

**7. Testing.**

| Check | Status | Detail |
|---|---|---|
| Implemented | Yes | `lib.ts` rewritten |
| Type-checked | **`lib.ts` has 0 errors** | Checked on its own in strict mode, with unused-code checks on. `seed.ts` and `types.ts` also still have 0. |
| Tested | **98 of 98 tests pass** | A test script outside the project ran every helper against the seed and against changed copies of it |
| Whitespace check | Pass | `git diff --check` couldn't run here: this copy isn't a Git repository, and creating one isn't allowed. The same checks were done directly: no trailing spaces or tabs, and no conflict markers. Please run `git diff --check` in your project. |
| Build-verified | No | `npm run build` stops on 242 type errors in 14 untouched files (see item 9) |
| Browser-tested | No | The app can't run until `store.tsx` and the views are migrated |

What the tests covered:
- **Seed baseline.** f1 and f3 are Resolved (f1 through V02), f4 is Received. Fenwick's direction is Agreed and Lumen's is Exploring. d1 and d2 are Agreed and fixed. V01 and V02 are Changes requested and V03 is In review. V03 is latest and current, and nothing is approved.
- **Small fixes.** A small fix wins over an open decision. One naming a draft, the same version or an earlier version doesn't count.
- **Several decisions on one item (F1).**
  - One decision resolved it while another is still open: In a decision.
  - The other goes to Needs discussion: Resolved.
  - The other's new revision drops the item: Resolved, because only current revisions count.
  - A version made but still a draft doesn't resolve.
  - A new decision on a resolved item puts it back In a decision.
- **Needs discussion and replies.** A relevant decision in Needs discussion gives Responded. A client reply doesn't; a designer reply does, and never resolves.
- **Reopening.**
  - A reopened item that an old decision resolved goes back to Received.
  - The old designer reply doesn't count in the new cycle; a new one does.
  - A new open decision puts it In a decision.
  - A small fix from the earlier cycle no longer counts.
- **Direction-only versus mixed.**
  - Direction-only: In a decision until applied, then Resolved by the direction revision.
  - Applying it fixes the decision. The direction stays Agreed, its active round stays on revision 1, and the new revision is covered by the decision's round.
  - Applied before a reopening, it doesn't resolve the new cycle.
  - Mixed: applying the direction change resolves nothing; only the sent version does.
  - A version of another deliverable doesn't resolve the item (Q5).
- **Direction history.** `directionAt` gives the original word at revision 1 and its replacement at revision 2, and ignores other projects' parts.
- **Review.**
  - Approved and current are separate, and "Approved · Not current" works.
  - A later approval supersedes an earlier one.
  - A draft never counts as approved, even with bad data.
  - A current pointing at a draft gives no current version.
- **Reveal.** No picks, one pick, or two picks by the same person: not revealed. Both people: revealed.
- **Concepts.**
  - Developed only once the decision is Agreed.
  - Explored only within the same exploration.
  - The most recent agreement is the active approach, and a tie goes to the higher decision number.
  - Undoing a development leaves the exploration closed (E5).
  - A voided round with only one agreement never closed it.
- **Empty and broken data.** An empty state and a broken revision link give safe answers.

Commands used:
- `npx tsc --ignoreConfig --noEmit --strict --noUnusedLocals --noUnusedParameters ... src/demo/lib.ts` (type check)
- `npx tsc -p tsconfig.app.json --noEmit` (project error count)
- `npx tsc ... --outDir /tmp/libjs`, then `node test.mjs` (tests outside the project)
- `npm run build`

**8. Learning exercises (optional, no coding).**
1. Read `feedbackStageDetail` in `lib.ts`. Find the comment for each of its five steps. Why does step 2 come before step 3?
2. In the seed, f1 is Resolved. Imagine Clara reopens it on 5 Oct. Using the helper's rules, what stage would it show, and why doesn't Decision 01 count any more?
3. Find `legacyDirectionWording`. What does it return for Lumen, and why is `agreementNote` empty there?

**9. Issues and limitations.**
- **The app still doesn't build,** as accepted. There are 242 errors in 14 files:

  | File or group | Errors |
  |---|---|
  | `store.tsx` | 35 |
  | `DecisionsView` | 61 |
  | `ReviewView` | 33 |
  | `WorkView` | 31 |
  | `DirectionView` | 21 |
  | `HistoryView` | 17 |
  | `OverviewView` | 15 |
  | `ProjectsView` | 5 |
  | `DecisionDialog` | 12 |
  | `Shell` | 7 |
  | `StatusTag` | 2 |
  | `ArtFigure`, `ProjectDialog`, `VersionSheet` | 1 each |

- **Old-shape dependencies on `lib.ts`:**
  - `OverviewView` imports the removed `nextStep`.
  - `OverviewView` and `StatusTag` import `StatusKey` from `types.ts`. It now lives in `lib.ts`.
  - Calls with the old signatures:
    - `latestVersion(project)`: `DecisionDialog`, `DecisionsView`, `OverviewView`, `ProjectsView`, `ReviewView`, `WorkView`
    - `versionById(project, id)` and `decisionById(project, id)`: `DecisionDialog`, `DecisionsView`, `HistoryView`, `ReviewView`, `WorkView`
    - `personName(project, role)`: `DecisionsView`, `DirectionView`, `HistoryView`, `WorkView`
    - `nextDecisionNum(project)`: `DecisionDialog`
  - `DecisionsView` and `ProjectsView` read `STATUS[v.status]`, and versions no longer have `status`.
  - The remaining errors are those files reading old fields directly (`p.versions`, `p.direction`, `role`, `approvals`), not through `lib.ts`.
  - None was changed, as instructed.
- **Small choices the model doesn't spell out** (flagged for review, not new product rules):
  - When two approvals of one deliverable have the same time, the higher version number is the approved one.
  - When two small fixes, or two resolving decisions, exist in one cycle, the latest is reported as the resolution. The stage is the same either way.
  - A decision with no active round whose last round was voided for an edit is shown as Proposed. The rules never allow this; it's only a safe answer for bad data.
  - `directionCoveredBy` only counts a round that holds both agreements and hasn't been voided. So Lumen's revision 1 is covered by nothing yet.
  - The new status labels reuse existing CSS classes, for example Received uses the old Open look.
- **`lib.ts` now reads from `seed.ts`,** for the original direction wording only.

**10. Status.**
- Implemented: yes
- Type-checked: yes (`lib.ts` has 0 errors)
- Tested: yes (98 of 98, outside the project)
- Build-verified: no
- Browser-tested: no
- Approved: no. Awaiting owner review and approval.

Stage D (`store.tsx`) hasn't started.

**Update, 11 Dec 2026: Stage C approved.** The owner reviewed and approved `lib.ts` and made a local Git checkpoint: `bc24841`, "Phase 1 Task 2 Group A: library helpers", on branch `master`. Not pushed to GitHub.

### Stage D: `src/demo/store.tsx` (11 Dec 2026)

**Status: implemented, type-checked and tested outside the project. Not build-verified or browser-tested. Awaiting owner review and approval.**

**1. Objective.** Make the demo's store load, save and hand out the new flat-list `DemoState`, without changing how the rest of the app talks to it.

**2. Product reasoning.** The store is where the demo's memory lives. If it accepted half-broken saved data and quietly filled the gaps, it could change what Mysa shows without anyone doing anything. A missing `agreements` list, for example, would make an agreed decision look Proposed. So the store now either loads saved data exactly as it was saved, or starts fresh from the demo content. It never repairs, guesses or invents.

**3. Files.**
- Changed: `src/demo/store.tsx` and this file.
- Not changed: `types.ts`, `seed.ts`, `lib.ts`, `docs/data-model.md`, every view and component, `DemoApp.tsx`, `App.tsx`, routes, styles, config and package files.

**4. Implementation.**

*What the store does (in plain words).* Think of it as the demo's noticeboard. Every screen reads the same board (`state`). To change anything, a screen hands the store a change (`update`). The store:
1. makes a full copy of the board
2. lets the screen write on the copy
3. tries to save the copy in the browser
4. only if saving worked, pins the copy up in place of the old board

React then redraws every screen that reads the board.

*Why it needed migrating.* The old store expected one nested object per project (`project.versions`, `project.direction.status`) and a `role` field. It also patched missing parts so old data couldn't crash the screen. None of those fields exist in the new model, which caused all 35 of its type errors.

*What changed (four things only):*

| Change | Before | After |
|---|---|---|
| Storage key | `mysa-demo-v1` | `mysa-demo-v2` (data model, section 6) |
| Patching | `normaliseProject` filled missing nested parts | **Removed.** Nothing is ever repaired (decision 6a). |
| Shape check | `projects` array and `role` | `isDemoState`: `viewAs` is designer or client; each of the 29 lists is an array holding only non-null objects that aren't arrays |
| Imports | `DemoState`, `Project` | `DemoState`, `Role` |

*What stayed exactly the same.* Everything from `interface ToastState` to the end of the file is byte-identical to before:
- `DemoProvider` and `useDemo`
- `update` (copy, then save, then show)
- `reset`, the toast and the dialogs

The public exports are unchanged: `DemoProvider` and `useDemo`.

*The 29 list names, checked by TypeScript.* `LIST_KEY_CHECK` is a record typed over every list in `DemoState`. TypeScript refuses it if a list is missing, an extra name is added, or a name appears twice. All three were confirmed by deliberately breaking a copy of the file. The runtime check reads its list of names from this record, so the two can't drift apart.

*How the seed starts the app.* When `DemoProvider` first appears, React calls `loadState` once:
- **Nothing saved under `mysa-demo-v2`:** a fresh `seedState()` (Fenwick House and Lumen Ceramics from Stage B).
- **Saved data that passes `isDemoState`:** used exactly as saved.
- **Anything else** (broken JSON, a missing list, a bad `viewAs`): a console warning, and a fresh `seedState()`.

Loading never writes anything. Unusable saved data stays where it is until the next successful change or "Reset demo data" overwrites it.

*How saving works.* `localStorage` is a small notebook each browser keeps per website. It only stores text, so the store turns the state into JSON text to save it and back into objects to load it. The old demo's notebook page (`mysa-demo-v1`) is never read, changed or deleted (decision 6c). The `/legacy/` demo writes on its own page (`mysa-redesign-v1`).

*How an update flows.* For example, when Shell's role switch is migrated, it will call `update((s) => { s.viewAs = 'client' }, 'Now viewing as the client.')`. That copies the state, sets `viewAs` on the copy, saves it, shows it and displays the toast. `viewAs` is saved, so the chosen view survives a reload (decision 6e: no new `setViewAs` export).

*Why the store uses no helpers from `lib.ts`.* It doesn't work anything out. It only holds and saves records. Worked-out states (feedback stage, decision status, review state, concept status, agreement) are calculated by the helpers wherever a screen needs them. That keeps one place for each rule.

*Where product rules will live (decision 6b).* The store stays a neutral container, with no named actions like "agree" or "send version". Each feature task (5, 6, 7, 9) will write its own rule-correct changes through `update()` when it rebuilds its screen: opening a new round on an edit, voiding rounds, adding History events, checking small-fix conditions.

**5. Technical concepts.**
- **React context.** A way to give many components the same value without passing it through every level. `DemoProvider` puts the value on the board; `useDemo()` reads it from anywhere inside.
- **`useState` with an initializer.** `useState(loadState)` runs `loadState` only on the first render, not on every redraw.
- **`structuredClone`.** A deep copy. The copy can be changed freely while the original stays exactly as it was, so the screen never shows a half-finished change.
- **Type guard (`data is DemoState`).** A function that checks data at runtime and tells TypeScript the result, so code after the check can treat the data as the right type.
- **`Record<ListKey, true>`.** An object type that must have exactly one entry for every name in `ListKey`. Used here as a checklist the compiler enforces.

**6. Design decisions reflected.**
- 6a: invalid or incomplete data restores the seed, with nothing patched.
- 6b: a neutral container, with no product actions.
- 6c: v1 data left untouched.
- 6d: `update` unchanged; its limitation is documented in item 9.
- 6e: `viewAs` saved in the state, with no new export.

No screen changed.

**7. Testing.**

| Check | Status | Detail |
|---|---|---|
| Implemented | Yes | Only the top part of `store.tsx` changed |
| Store-level type check | **0 errors** | `store.tsx` checked on its own in strict mode, with unused-code checks on |
| Exhaustive list check | **Works** | Copies with a missing list, an extra name and a duplicate name were each rejected by TypeScript |
| Store tests | **45 of 45 pass** | Run outside the project: the provider rendered with `react-dom/server` (already installed) and a fake browser storage |
| Whitespace check | Pass | No trailing spaces or conflict markers. `git diff --check` couldn't run here (no Git repository in this copy); please run it in your project. |
| Full project type check | **207 errors in 13 files** | Was 242 in 14. All 35 `store.tsx` errors are gone; the rest are untouched views and components. |
| Full build (`npm run build`) | **Fails** | Stops on those 207 errors, as expected |
| Browser test | **Not possible** | The views still use the old shape, so the app can't run |

What the 45 store tests checked:
- **Contract:** the context still has the same nine members, and `useDemo` outside the provider still throws its message.
- **First load:** an empty browser starts from the seed (`viewAs` plus 29 lists), and loading writes nothing.
- **Loading saved data:** valid v2 data loads exactly as saved, including a copy with fewer records and one with every list empty. Nothing is added.
- **Restoring the seed, with the saved data left as it was:**
  - only v1 data present (no warning, since nothing is saved under v2)
  - an empty string *(added 11 Dec 2026, see the review correction below)*
  - broken JSON
  - `null`
  - a top-level array
  - a missing list
  - a list that isn't an array
  - a `null`, array or text record inside a list
  - a bad `viewAs`
  - the old `role` field instead of `viewAs`
- **The old data:** v1 data is never read, changed or deleted, even after a save.
- **`update`:** it returns `true`, edits a copy (the current state stays identical), and saves under `mysa-demo-v2`. A one-record change saves exactly that change, and it reloads intact.
- **Role switch:** a change to `viewAs` survives a reload.
- **Failed save:** returns `false`, and nothing changes in the state or the storage.
- **`reset`:** saves the seed, and a reload gives the seed.
- **Starting values:** the dialog starts closed and the toast starts empty.

Not tested: toast timing, how the dialogs open on screen, and anything that needs a running browser.

**Review correction (11 Dec 2026).** The owner found that `loadState` treated an empty saved value the same as nothing saved: `if (!raw)` is true for both `null` and `''`. Now it says `if (raw === null)`. Only "nothing saved" starts quietly from the seed. An empty string is an existing but invalid value, so it goes through JSON parsing, triggers the warning and restores the seed, like any other unreadable data. This was the only line changed.
- **Test added:** "empty string: restores the seed with a warning" and "saved data left as it was". Both pass, and the full run is 45 of 45.
- **Proof the test catches the problem:** run against the file before the correction, the warning test fails (44 of 45).
- **Store type check:** still 0 errors.

**8. Learning exercises (optional, no coding).**
1. In `store.tsx`, follow `update` line by line. At which line could the change still fail, and what does the screen show if it does?
2. Imagine someone's saved demo is missing the `agreements` list. What does Mysa show them on their next visit, and why is that better than filling in an empty list?
3. Remove `events: true` from `LIST_KEY_CHECK` in your head. What would TypeScript say, and why does that protect the runtime check too?

**9. Issues and limitations.**
- **The app still doesn't build.** There are 207 errors in 13 untouched files:

  | File or group | Errors |
  |---|---|
  | `DecisionsView` | 61 |
  | `ReviewView` | 33 |
  | `WorkView` | 31 |
  | `DirectionView` | 21 |
  | `HistoryView` | 17 |
  | `OverviewView` | 15 |
  | `DecisionDialog` | 12 |
  | `Shell` | 7 |
  | `ProjectsView` | 5 |
  | `StatusTag` | 2 |
  | `ArtFigure`, `ProjectDialog`, `VersionSheet` | 1 each |

  These include Shell setting `s.role` (now `viewAs`), and every screen reading old nested fields.
- **The two-updates limitation (decision 6d).** `update` copies the state as it was at the last redraw. If one click called `update` twice in a row, the second call would start from the same old state and overwrite the first change. No current screen does this. Later tasks should make one `update` call per action, doing all of that action's changes inside it.
- **Unusable saved data isn't deleted.** It stays in storage until the next successful change or a reset overwrites it. This follows decision 6a (restore the seed, change nothing else).
- **The demo can't truly hide anything.** All data is in one browser, so `viewAs` is a viewing aid, not privacy (data model, section 6).

**10. Status.**
- Implemented: yes
- Store-level type check: 0 errors
- Tested: yes (45 of 45, outside the project)
- Full build: fails on untouched files
- Browser-tested: no
- Approved: no. Pending your review.

Stage E hasn't started.

**Update, 11 Dec 2026: Stage D approved.** The owner reviewed and approved `store.tsx`, compared both files with `fc /b` (no differences) and made a local Git checkpoint: `840ab10`, "Phase 1 Task 2 Group A: store". Group A (Stages A to D) is complete.

## Phase 1, Task 2 (Group B): Stage E, the bridge

Stage E gets the existing demo running on the approved model as a **faithful bridge**:
- Same screens, layout, CSS and copy.
- Data is read through the `lib.ts` helpers.
- Actions that map one to one onto the model write the correct records.
- Actions with no valid mapping yet are hidden until their own task.
- Stages A to D are not changed.

It runs in four sub-stages, each reviewed and approved before the next:

| Sub-stage | Files |
|---|---|
| E1 | `StatusTag`, `ArtFigure`, `VersionSheet`, `Shell`, `ProjectsView` |
| E2 | `OverviewView`, `HistoryView`, `DirectionView` |
| E3 | `WorkView`, `ReviewView` |
| E4 | `DecisionsView`, `DecisionDialog`, `ProjectDialog` |

**Decisions approved for Stage E (11 Dec 2026):**
1. **Bridge, not skip.**
2. **Hide actions with no valid mapping until their task:**
   - adding a direction phrase (Task 9)
   - the designer's notes form (Task 5)
   - "New project" and "Add first version" (Task 4)
   - "Record a decision" on a project with no deliverables (Task 4)
   - Overview's "what happens next" (Task 7)
3. **A proposed decision's deliverables, in this order:**
   1. the deliverables of its selected sources
   2. with no source selected, the deliverable of the feedback the dialog was opened from
   3. opened from Decisions with no source selected, the project's only deliverable
   4. otherwise refused, with "Choose the feedback this decision is based on."
4. **Screens show the latest available version.** The client sees sent versions only. `currentVersionId` is never changed by Stage E.
5. **The original direction wording and the Fenwick-only notes** are shown now, with their documented wording.
6. **Feedback on an approved version is allowed** (C3).
7. **The old guard on starting a new version** while the latest is a draft or in review is kept.
8. **Event wording reuses the existing patterns.** There's no genuinely new wording.

**Later clarifications (11 Dec 2026):**
- **Project list version:** with exactly one deliverable, use it. With none, show the existing "No versions yet". Never pick a deliverable by list order, and invent no rule for several deliverables (that's Task 4).
- **History labels (E2):** direction rounds and decision rounds are told apart by the round's own `directionId` and `decisionId` fields.

**History events: project activity only.** A History event records something that happened in the project. Interface actions never create one:
- switching the role (`viewAs`)
- resetting the demo
- opening or closing dialogs
- navigating, toasts and refused submissions

Each kept action makes exactly one `update` call, holding its records and its event together (see Stage D, 6d).

**Error baseline (recorded 11 Dec 2026, before any E1 edit).** `npx tsc -p tsconfig.app.json --noEmit` gave 207 errors in 13 files:

| File | Errors |
|---|---|
| `DecisionsView` | 61 |
| `ReviewView` | 33 |
| `WorkView` | 31 |
| `DirectionView` | 21 |
| `HistoryView` | 17 |
| `OverviewView` | 15 |
| `DecisionDialog` | 12 |
| `Shell` | 7 |
| `ProjectsView` | 5 |
| `StatusTag` | 2 |
| `ArtFigure`, `ProjectDialog`, `VersionSheet` | 1 each |

The full list (file, line, column, code and message) and checksums of 51 files are in `stageE-error-baseline.txt`, delivered alongside this file and kept outside the project. After each sub-stage, errors are compared line by line against this baseline.

### Stage E1: shared pieces and the shell (11 Dec 2026)

**Status: implemented, type-checked, tested and checked in a browser harness. Not build-verified. Awaiting owner review and approval.**

**1. Objective.** Move the five shared pieces that every screen uses onto the new model: the status label, the artwork, the version sheet, the workspace frame (Shell) and the project list.

**2. Product reasoning.** These pieces repeat across every screen. If the rail count or a status tag were wrong here, every page would be wrong in the same way. Each one now shows a state the helpers work out from the records, so a tag can only say what the records support.

**3. Files.**
- Changed:
  - `src/demo/components/StatusTag.tsx`
  - `src/demo/components/ArtFigure.tsx`
  - `src/demo/components/VersionSheet.tsx`
  - `src/demo/components/Shell.tsx`
  - `src/demo/views/ProjectsView.tsx`
  - this file
- Not changed: every other file. A checksum comparison against the baseline confirmed only those five source files changed.

**4. Implementation.**

| File | What changed | What stayed |
|---|---|---|
| `StatusTag` | Takes the `StatusKey` type from `lib.ts`, where it moved in Stage C. One line. | Markup, classes, props |
| `ArtFigure` | Reads `version.artwork` (was `art`). One line. | Drawing, pins, fallbacks |
| `VersionSheet` | The tag shows `reviewState(state, version.id)` instead of the old stored `status`. It reads the state with `useDemo()`, so its props and callers don't change. | Markup, props |
| `Shell` | Role switch sets `viewAs`, with no History event. The client's name comes from members (`personName`). Rail counts come from the helpers: Work counts this project's feedback in stage Received, and Decisions counts decisions whose status is Proposed. | Layout, reset, toast wording, focus handling |
| `ProjectsView` | The client's name comes from members. The version tag follows the clarified rule: one deliverable gives its latest version (sent only for the client); none gives "No versions yet"; several give no tag. | Layout, "New project" button and dialog link, empty state |

**What changed in how the screen behaves:** for the client, the project list no longer shows a draft as the latest version. That's approved rule Q10, applied through decision 4.

**5. Technical concepts.**
- **Asking a helper instead of reading a field.** The old tag read `version.status`, a stored word that could go out of date. The new tag asks `reviewState(...)`, which looks at `sentAt` and the review outcome every time. Like reading the thermometer instead of a note someone wrote about the temperature yesterday.
- **A hook inside a small component.** `VersionSheet` calls `useDemo()` to read the state itself. That kept its props the same, so the screens that use it (Overview, Work, Review) didn't need to change in E1.
- **ES module linking.** In the browser, every file the app imports must load before anything runs. `OverviewView` still imports `nextStep`, which Stage C removed, so the browser refuses to start the whole demo, even the Projects page. That's why E1 was checked in a separate test harness (item 7).

**6. Design decisions reflected.**
- Decision 4: latest available version, drafts hidden from the client.
- The project-list clarification (one, none or several deliverables).
- The History-events rule: the role switch adds no event.
- Copy, layout and CSS are unchanged.

**7. Testing.**

| Check | Status | Detail |
|---|---|---|
| Implemented | Yes | Five files |
| Strict type check (the five files) | **0 errors** | Checked together, strict mode, unused-code checks on |
| Lint (`oxlint`, the five files) | **Clean** | No warnings |
| Baseline comparison | **16 removed, 191 remaining, 0 new** | Removed: `Shell` 7, `ProjectsView` 5, `StatusTag` 2, `ArtFigure` 1, `VersionSheet` 1. The 191 remaining are all baseline errors, unchanged, in the eight files E2 to E4 will migrate. |
| Behaviour tests | **27 of 27 pass** | Server render with the real store and a fake browser storage, outside the project |
| Browser | **23 of 23 checks pass** | Headless Chrome on a test harness outside the project that mounts the real, unmodified E1 components with the project's stylesheet. Screenshots taken. |
| Full app in a browser | **Not possible yet** | The app can't start until `OverviewView` (E2) stops importing `nextStep` |
| Full build | **Fails** | 191 errors in untouched files, as expected until E4 |
| Scope | Confirmed | Only the five E1 files changed. `types.ts`, `seed.ts`, `lib.ts`, `store.tsx`, `docs/data-model.md` and `public/` are unchanged. |

**Behaviour tests covered:**
- **Project list:**
  - names from members
  - Fenwick `V03 · In review` and Lumen "No versions yet"
  - a newer draft shows for the designer and is hidden from the client
  - an approved V03 shows Approved
  - several deliverables give no tag
  - one deliverable with no versions gives "No versions yet"
  - the empty state still shows
- **Shell:**
  - rail name and type
  - Work count 1 (f4 is Received)
  - no Decisions count on the seed
  - a new Proposed decision gives Decisions 1 and takes f4 out of the Work count
  - Lumen has no counts
  - the pressed state follows `viewAs`
- **Role switch:** saves `viewAs`, adds no event and changes nothing else.
- **Version sheet:** V01 Changes requested, V03 In review.
- **Status tag:** new labels, and custom labels kept.
- **Artwork:** drawn from `artwork`, with a safe fallback, and pins placed by area.

**Browser checks covered:**
- Projects in designer and client view, with the right rows.
- Clicking Client saves `viewAs`, shows the toast and adds no event. The view is still there after a reload, and switching back works.
- The Fenwick rail and both version sheets in both views, and the Lumen rail.
- Still exactly 15 events after every switch.
- No console errors.

**8. Learning exercises (optional, no coding).**
1. In `Shell.tsx`, find the Work count. Which helper decides whether a feedback item is counted, and which stage does it count?
2. In `ProjectsView.tsx`, what does Lumen's row show, and which line decides it? What would a project with two deliverables show, and why?
3. Why does switching to the client view not appear in History?

**9. Issues and limitations.**
- **The full demo still can't open in a browser** until E2, because of the `nextStep` import in `OverviewView`. E1 was checked through the harness instead.
- **The "New project" button is still visible and still opens the old dialog,** whose save writes the old project shape. E1's approved changes to `ProjectsView` didn't include hiding it, and E4's file list doesn't include `ProjectsView`. This needs your decision: hide it as a small E1 amendment, or add `ProjectsView` to E4. Until then, don't use it in a test browser. If it's used, "Reset demo data" restores the seed. *(Resolved 11 Dec 2026 by the E1 amendment below.)*
- **The harness layout isn't the real Overview.** It stacks two version sheets on one page only to test them. The real screens arrive in E2 and E3.

**10. Status.**
- Implemented: yes
- Type-checked: yes (the five files have 0 errors)
- Tested: yes (27 of 27)
- Browser: yes, through the harness (23 of 23)
- Full build: fails on untouched files
- Approved: no. Awaiting your review.

E2 hasn't started.

#### E1 amendment: project creation temporarily unavailable (11 Dec 2026)

**Why.** The old project dialog (`ProjectDialog.tsx`) still writes the previous data model: a project with `client`, `designer`, `intent` and nested lists. If it saved a project now, the demo would hold a record no screen can read correctly. The dialog itself is addressed in E4. Until then, nothing on the Projects page can open it. Creating a real project with deliverables returns with Task 4 (approved decision 2).

**What changed, in `src/demo/views/ProjectsView.tsx` only:**
- The "New project" button in the page header is removed.
- The "Start a project" button in the empty state is removed. The empty state keeps its title and text.
- The `/demo?new=1` behaviour that opened the dialog automatically is removed. That address now simply shows the Projects list.
- The imports only that code used (`useEffect`, `useLocation`, `useNavigate`, `openProjectDialog`) are removed.
- A comment at the top of the component explains why.

**Not changed:** `ProjectDialog.tsx`, every other file, the project-list layout, styling and copy, and the rest of E1's behaviour.

**No way left to open the old dialog.** After the amendment, no file in the demo calls `openProjectDialog`. The store still offers it (it's part of the approved Stage D contract), but nothing uses it.

**Checks after the amendment:**

| Check | Result |
|---|---|
| Strict type check (the five E1 files) | 0 errors |
| Lint (`oxlint`) | Clean |
| Baseline comparison | Still 191 errors, identical to E1; 0 new |
| Behaviour tests | 28 of 28 pass. The "button still present" test now checks the button is gone, and a new test checks the empty state keeps its copy with no button. |
| Browser (harness) | 11 of 11 pass |
| Scope | Only `ProjectsView.tsx` changed since E1 |

The browser checks covered:
- the Projects list in designer and client view, with the same rows and heading and no "New project"
- `/demo?new=1` opening no dialog, checked with a probe that shows if any dialog opens
- the project row still linking to the overview
- the empty state keeping its copy with no button
- no console errors

**Note for later:** the marketing site's "Start a new project" link (`src/marketing/links.ts`) still points to `/demo?new=1`. It now lands on the Projects list. It's outside Stage E's files, so it's left for the marketing pass (Task 12) or for when project creation returns.

**Update, 11 Dec 2026: E1 approved.** The owner reviewed and approved E1 with its amendment, and made a local Git checkpoint: `ca6456e`, "Phase 1 Task 2 Group B: E1 shared components and shell". Not pushed to GitHub.

### Stage E2: Overview, History and Direction (11 Dec 2026)

**Status: implemented, type-checked, tested, and checked in the real app in a browser. Not build-verified (E3 and E4 files remain). Awaiting owner review and approval.**

**Decisions approved for E2 (11 Dec 2026):**
1. **Words alone are enough to agree a direction.** Revision 8 doesn't require direction lines, so Lumen can be agreed now.
2. **Words display:** a small "Words" caption, then the words on one line separated by middle dots.
3. **Comparisons and picks aren't shown** until Task 9. No records are invented.
4. **History order:** newest first, and events with the same date keep their stored order, as on the earlier screen.
5. **Unknown or missing History subjects:** a blank kind column, with no invented label.
6. **Overview:** no date while the direction isn't agreed, and no em dash.
7. **Last decision date:** `agreedAt` once Agreed, otherwise the proposal date.

Also: **review outcomes in History.** `types.ts` has `review.approved` and `review.changes_requested`, but no outcome events exist. The earlier screen labelled approvals "Approval" and never had a changes-requested line. So the kind column says "Approval" only when the outcome record is approved. A changes-requested outcome gets a blank kind. No new wording.

**1. Objective.** Move the three screens that explain a project (Overview, History, Direction) onto the approved model, and let the real demo open in a browser again.

**2. Product reasoning.** These are the screens a client reads to understand where a project stands. History now shows the stored events, so it can only show what was recorded. Direction now keeps the formal revision and the original wording visibly apart, so nobody mistakes the phrases for part of revision 1. Fenwick's note and History clarification say exactly what the 9 and 10 Sep agreement covered.

**3. Files.**
- Changed:
  - `src/demo/views/OverviewView.tsx`
  - `src/demo/views/HistoryView.tsx`
  - `src/demo/views/DirectionView.tsx`
  - this file
- Not changed: every other file. A checksum comparison against the E2 baseline confirmed only those three source files changed.

**4. Implementation.**

*`HistoryView` (rewritten body, same page markup and copy):*
- **Lines:** the project's stored `events`, each `summary` shown word for word.
- **Order:** newest first. Equal times keep stored order, so on 14 Sep "Harbour serif, first concept." stays above "Sent to Clara Holt for review.", as before. *(Corrected 11 Dec 2026: now by calendar day, see "E2 review corrections" below.)*
- **The kind column comes from the subject record:**

  | Subject | Kind |
  |---|---|
  | An agreement round, by its own fields | `directionId` set: "Direction". `decisionId` set: "Decision NN". |
  | A version | "V0N" |
  | Feedback or a reply | "Feedback" |
  | A decision | "Decision NN" |
  | An approved review outcome | "Approval" |
  | A project | "Project" |
  | Anything else, or missing | Blank |

- **The Fenwick clarification** is shown under the event whose subject is the round named by `legacyDirectionWording(projectId).agreementNote`. It's never found by matching text. Its documented wording is kept in the view as `ORIGINAL_AGREEMENT_CLARIFICATION`, because Stage B stored only the Direction note as data.
- **"Started with the brief"** no longer appears, because Stage B excluded that event.
- **It never adds an event.**

*`OverviewView`:*
- **Version sheet:** the same rule as the project list. One deliverable gives its latest version, and the client sees sent versions only. None or several give no sheet. Current and approved versions are never used or changed.
- **Subtitle:** names from members.
- **Brief:** the latest brief revision.
- **Trail:**
  - direction: `directionStatus`, dated `agreedAt` once Agreed, otherwise no date
  - last decision: `decisionStatus`, dated `agreedAt` once Agreed, otherwise the proposal date
  - version: `reviewState`
- **The "Next" block** and the `nextStep` import are removed (Task 7).

*`DirectionView`:*
- **Reads:**
  - the current revision through `directionAt` (words, lines and boundaries)
  - references for the direction
  - the active round
  - the latest brief revision
  - `legacyDirectionWording`
- **"Our direction" block:**
  - the "Words" line
  - any direction lines, in the existing word and phrase markup (none exist yet)
  - then a separate block captioned "Original direction wording, preserved from the earlier demo", with each word and phrase in plain label-and-text style, never the direction-line markup
- **Fenwick:** the agreement note sits directly under the Agreed status. **Lumen:** the label and phrase, with no note.
- **Agreement rows:** each member's agreement in the active round, or "Not yet agreed".
- **Agree:** words-only allowed. One `update` call adds the member's agreement to the active round. If that completes the round, it also adds one `round.agreed` event, "Creative direction agreed by both.", credited to that member. The existing toasts and the "You have agreed" state are kept.
- **The old guard toast** "Add at least one phrase before agreeing." now applies only to a revision with no words and no lines. That can't happen with today's data. *(Corrected 11 Dec 2026: boundaries count too, see "E2 review corrections" below.)*
- **The phrase form** and its handler are removed (Task 9).
- **Boundaries, references, margin copy and the lock note** are unchanged.

**5. Technical concepts.**
- **Stable sorting.** Sorting by date alone could shuffle two events from the same day. Sorting by date, then by each event's position in the stored list, keeps the order they were recorded in. It's like sorting a pile of letters by postmark, and keeping same-day letters in the order they arrived.
- **A subject points to a record.** An event doesn't say "this is a decision". It names a subject (`subjectType` plus `subjectId`), and the screen looks that record up. That's why the kind column can tell a direction round from a decision round by the round's own fields.
- **One update, everything together.** Agreeing writes the agreement and, when it completes the round, the event, in the same `update`. That avoids the two-updates limitation from Stage D.

**6. Design decisions reflected.**
- Decisions 1 to 7 above.
- The History rule: only project activity creates events. The browser test confirmed role switching and reset add none.
- The documented Fenwick-only wording on both screens.
- Copy, layout and CSS are kept. The only visible differences:
  - the hidden Next block and phrase form
  - no em dash on Overview
  - the new "Words" caption
  - the original-wording block
  - "Started with the brief" gone from History

**7. Testing.**

| Check | Result |
|---|---|
| Strict type check (the three files) | 0 errors |
| Lint (`oxlint`) | Clean |
| Error comparison | E2 baseline 191 (identical to post-E1). After E2: 138. Removed 53 (`DirectionView` 21, `HistoryView` 17, `OverviewView` 15). 0 new against the E2 baseline and against the original 207. |
| Behaviour tests | 46 of 46 pass (server render with the real store, outside the project) |
| Full build (`npm run build`) | Fails on the 138 remaining errors, all in E3 and E4 files, as expected |
| Browser (real app, dev server, headless Chrome) | 33 of 33 checks pass, both roles, no console errors on the E2 screens |
| Scope | Only the three E2 files changed |

**Behaviour tests covered:**
- **Overview:**
  - names and V03
  - the brief in Clara's and Iris's words
  - trail dates: 10 Sep, 29 Sep, 2 Oct
  - Lumen Exploring with no date and no sheet
  - no Next block and no em dash
  - a draft is shown to the designer and hidden from the client
  - latest, not current, is shown
  - an unagreed decision shows its proposal date
  - the agreed date is the later agreement
  - the brief is the latest revision
- **History:**
  - exactly 15 Fenwick lines, word for word, in order, with the right kinds
  - the clarification exactly once, found by round id and not by text
  - no "Started with the brief"
  - Lumen empty
  - a missing subject gives a blank kind
  - changes requested is never "Approval", and approved is
- **Direction (both roles):**
  - Fenwick: the note, "Words: Warm · Considered · Coastal", the original-wording block with the exact label and phrases, no direction-line markup, both rows dated, and no form or agree button
  - Lumen: Exploring, "Careful" with the label, no note, no form, and the agree button

**Browser checks covered:**
- the real app loads
- Overview, History and Direction for both projects in both roles
- **Lumen agree flow:**
  - the designer agrees: one agreement, no event, "Waiting for the client."
  - the client agrees: one `round.agreed` event with the right wording, actor and subject, the Agreed record (still no note), and the toast
  - it survives a reload
  - Lumen's History shows one "Direction" line without the clarification
  - Lumen's Overview shows Agreed with a date
- role switches added no events
- "Reset demo data" restores the 15-event seed

**Not tested:** Work, Review and Decisions. They still fail when opened, because they're E3 and E4 files. The Overview trail links to them.

**8. Learning exercises (optional, no coding).**
1. In `HistoryView.tsx`, find `kindOf`. How does it tell "Direction" from "Decision 02" for an agreement round, without reading the event's text?
2. On Lumen's Direction screen, agree as the designer, then as the client. Which of the two clicks adds a History line, and why only that one?
3. Why does the Fenwick note appear on Direction and History, but never for Lumen, even after Lumen is agreed?

**9. Issues and limitations.**
- **The build still fails** on 138 errors in `DecisionsView` 61, `ReviewView` 33, `WorkView` 31, `DecisionDialog` 12 and `ProjectDialog` 1. Those are E3 and E4.
- **Work, Review and Decisions** fail when opened until E3 and E4. The Overview trail links to two of them.
- **The History clarification wording lives in `HistoryView`,** not in data, because Stage B stored only the Direction note.
- **A direction line's second (designer's) reading,** when picks differed, isn't shown. No such lines exist; Task 9 presents them.
- **The documented Fenwick note says "Sep",** while dates elsewhere display as "Sept" (the browser's British format). The note's wording is kept exactly as documented.

**10. Status.**
- Implemented: yes
- Type-checked: yes (the three files have 0 errors)
- Tested: yes (46 of 46)
- Browser: yes, in the real app (33 of 33)
- Full build: fails on E3 and E4 files
- Approved: no. Awaiting your review.

E3 hasn't started.

#### E2 review corrections (11 Dec 2026)

The owner found two small issues during the E2 source review. Only `DirectionView.tsx` and `HistoryView.tsx` changed. `OverviewView.tsx` and every protected file are unchanged.

**1. The agreement guard (`DirectionView.tsx`).**
- **Before:** the guard blocked agreeing only when the revision had no words and no direction lines.
- **Why that was wrong:** boundaries are part of the formal direction revision too. A direction with boundaries isn't empty.
- **Now:** agreement is blocked only when there are no words, no direction lines **and** no boundaries. The toast is unchanged, and words-only agreement and the rest of the agreement logic are unchanged.

**2. Same-date ordering (`HistoryView.tsx`).**
- **Before:** events kept their stored order only when their full timestamps were identical. Two events on the same day at different times were ordered by time.
- **Why that was wrong:** the approved rule (E2 decision 4) is that events on the same calendar date keep their stored order.
- **Now:**
  - History sorts by calendar day, newest first.
  - Events on the same day keep their stored order, whatever their times.
  - The day is the same local date the screen shows (`fmtDate`), so the order matches the dates people see.
  - Unreadable dates sort last.

*Analogy:* the earlier sort was a diary ordered by the minute. The approved rule is a diary ordered by the page. Everything written on one page stays in the order it was written.

**Checks after the corrections:**

| Check | Result |
|---|---|
| Strict type check (the three E2 files) | 0 errors |
| Lint (`oxlint`) | Clean |
| Error comparison | Still 138, identical to E2. 0 new against the 191-error E2 baseline and the original 207. |
| Behaviour tests | 52 of 52 pass, in both UTC and India time |
| Browser (real app) | The original 33 E2 checks still pass, plus 6 new checks, with no console errors |

**The new behaviour tests (6):**
- **The regression test:** two events on the same calendar day, A at 09:00 stored before B at 15:00, keep A above B. It fails on the old sort and passes on the new one.
- the same with the times reversed
- a date-only event and a timestamped event on one day
- different days still newest first
- an unreadable date sorts last
- the seed's 15 History lines unchanged

**The new browser checks (6):**
- **Boundaries only:** a direction with boundaries but no words or lines can be agreed.
- **Nothing at all:** a direction with no words, lines or boundaries shows the existing toast and saves nothing.
- **Words only:** still allowed. Both agreements add exactly one event.
- **Same-day order:** two events on one day show in stored order on the real History screen.
- **Seed History:** the 15 lines are unchanged, with 14 Sep "created" still above "sent".
- **Console:** no errors across Overview, Direction and History for both projects in both roles.

E2 is awaiting final review. E3 hasn't started.

**Update, 11 Dec 2026: E2 approved.** The owner reviewed and approved E2 with its two corrections, and made a local Git checkpoint: `f3aa82b`, "Phase 1 Task 2 Group B: E2 views". Not pushed to GitHub.

### Stage E3 plan: Work and Review (approved 11 Dec 2026)

E3 runs in two sub-stages, each reviewed and checkpointed before the next:
- **E3a:** `WorkView.tsx`
- **E3b:** `ReviewView.tsx`

No supporting file changes, and `ProjectPage` is unchanged.

**Decisions:**
1. **"Turn into a decision" is hidden in E3,** because `DecisionDialog` isn't migrated and would crash. **E4 must restore it.** `WorkView.tsx` is added to E4's scope for that one change: the button returns on client feedback in stage Received or Responded.
2. **No concepts in E3.** That's Task 8.
3. **The latest visible version is shown** (decision 4). `currentVersionId` is never changed. "No current version selected" appears where it applies (Q3).
4. **Replies appear beneath their parent feedback,** in the muted designer-note style. f2 is Ravi's reply under f1, never separate feedback.
5. **Version addresses:** a version is used only if it belongs to this project and the role may see it. Otherwise Work falls back. A client never sees a draft.
6. **"Relates to"** offers the current revision's words. Existing feedback keeps its own word record.
7. **The designer has no feedback form and no placeholder.** The designer replies instead.
- **A, multiple deliverables, no address:** Work shows the captioned tab rows and no version, with no prompt text.
- **B:** Overview gets no "No current version selected" label until Task 4. E2 isn't reopened.

**Later clarifications:**
- **Reply creation (in E3a).** Feedback and replies are separate actions and separate record types.
  - Only the client creates Feedback.
  - Both people can create a Reply on an existing feedback item.
  - Replies show beneath their parent and never resolve anything on their own.
- **Deliverables with no visible versions:**
  - **Work:** tab rows only where the role has visible versions; an empty line for a deliverable with none; never a draft for the client; never another deliverable's version as a substitute.
  - **Review (E3b):** one block per deliverable. The existing Draft state for the designer. For a client with no sent version, the existing not-yet-sent text, without revealing the draft. Every action scoped to its own deliverable and version.

### Stage E3a: Work (11 Dec 2026)

**Status: implemented, type-checked, tested, and checked in the real app in a browser. Not build-verified (E3b and E4 files remain). Awaiting owner review and approval.**

**1. Objective.** Move the Work & feedback screen onto the approved model: deliverables and their versions, client feedback with derived stages, and replies, including writing new feedback and replies.

**2. Product reasoning.** Work is where the conversation about a version happens. Two things matter most:
- **Feedback and replies are different.** Feedback is the client's observation, and it moves through stages. A reply is part of the conversation about it, and never closes it on its own.
- **Each version belongs to one deliverable.** A client never sees a draft, and no screen quietly treats the newest version as current or approved.

**3. Files.**
- Changed: `src/demo/views/WorkView.tsx` and this file.
- Not changed: every other file. A checksum comparison against the E3a baseline confirmed only `WorkView.tsx` changed.

**4. Implementation.**

*Which version is shown.* A version always names its deliverable, so the screen works out the deliverable from the version, never the other way round:
1. The version in the address, if it belongs to this project and the role may see it.
2. Otherwise, with exactly one deliverable, its latest visible version (the client sees sent versions only).
3. Otherwise (several deliverables and no version in the address), no version: the tab rows only, with no prompt and no guessing.

*Tabs.*
- One row per deliverable, in `position` order (the designer's page order, used only for display).
- Each row lists only that deliverable's visible versions, each tagged with `reviewState`.
- With several deliverables, each row gets the deliverable's name as a caption. A deliverable with nothing visible shows "No versions yet".
- With one deliverable, it looks exactly as before.

*Empty state.* If no deliverable has a visible version, the existing "No work yet" empty state shows. *(Corrected 11 Dec 2026: only with no deliverables or one deliverable, see "E3a review correction" below.)* "Add version 01" is hidden until Task 4. The "Agree the direction first" link stays for the designer, because it's only navigation.

*Feedback list.*
- **Client feedback:** numbered pins, the author's name and role from members, the area, the date, the stage from `feedbackStage`, and "Relates to {word}" from the feedback's own word record.
- **Replies:** each feedback item is followed by its replies, oldest first, in the muted designer-note style (`feedback__role--designer` with a muted pin), with the replier's real name and role. f2 shows as "Ravi · Designer" under f1.
- **Reply button:** every feedback item has a "Reply" button for both people. It opens a small form under that item.

*Margin.*
- the version summary
- "Made from Decision NN" (through `decisionOf`), or "First version"
- the created date
- "No current version selected", only when the deliverable has no valid current version

The client also gets the existing note form, on any sent version, approved ones included (C3). The "no longer takes feedback" text is removed.

*Writing.* Each action is one `update` call holding the record and its History event.

| Action | Who | Records written | History line |
|---|---|---|---|
| Add note | Client only | Feedback (author, area, text, word, `onBehalfOf` empty) | `feedback.added`: "Clara on colour in V03: “The green feels darker than the harbour.”" |
| Reply | Either person | Reply (`feedbackId` set, `decisionId` empty) | `reply.added`, in the same pattern as f2 |

**New copy, approved for review in the plan:**
- label "Your reply"
- buttons "Reply" and "Reply as designer" or "Reply as client"
- toast "Reply added to V0N."
- error "Write a few words before replying."

*Hidden:* "Turn into a decision" (E4), "Add version 01" (Task 4), the designer's note form.

*Never changed by this screen:* `currentVersionId`, review outcomes, and anything besides the records listed above.

**5. Technical concepts.**
- **`Fragment` with a key.** Each feedback item renders as a group: its card, its replies and, when open, its reply form. A keyed `Fragment` groups them without adding an extra box to the page.
- **A little local state (`useState`).** Which item's reply form is open is a screen detail, not project data. It lives in the component and is never saved. Like a sticky note on your screen, not a page in the shared file.
- **Visible to whom.** The same list of versions is filtered differently for each role: the client's list never contains a draft. Every other part of the screen then works from that filtered list, so a draft can't leak through a tab, an address or a fallback.

**6. Design decisions reflected.** Plan decisions 1 to 7, A and B, and both clarifications. Layout, CSS and existing copy are kept apart from the hidden controls, the reply form and the label.

**7. Testing.**

| Check | Result |
|---|---|
| Strict type check (`WorkView.tsx`) | 0 errors |
| Lint (`oxlint`) | Clean |
| Error comparison | E3a baseline 138 (identical to post-E2). After E3a: 107. Removed 31 (all `WorkView`). 0 new against the 138 baseline and the original 207. |
| Behaviour tests | 45 of 45 pass (server render with the real store, outside the project) |
| Browser (real app, both roles) | 28 of 28 pass, no console errors |
| E1 and E2 regression (real app) | The 33 E2 checks and 8 correction checks all still pass. Work now opens without error. |
| Full build | Fails on the 107 remaining errors (`ReviewView` 33, `DecisionsView` 61, `DecisionDialog` 12, `ProjectDialog` 1), as expected |
| Scope | Only `WorkView.tsx` changed |

**Behaviour tests covered:**
- **Both roles:**
  - tabs V01 to V03 with derived states, V03 shown, no "Turn into a decision"
  - f1 then f2 nested as Ravi's reply, with a muted pin
  - stages: f1 and f3 Resolved, f4 Received
  - Coastal and Considered links, and the margin details
  - the note form for the client only
- **Versions:**
  - the designer sees a newer draft; the client never does, even through its address
  - unknown and other-project addresses fall back
  - an approved version still takes client notes
- **The label:**
  - "No current version selected" shows when current is empty or points to a draft, and not on the seed
  - rendering never changes `currentVersionId`
- **Empty states:** Lumen's empty state in both roles, and a client with only drafts sees the empty state with no draft revealed.
- **Multiple deliverables (test fixture with "Signage"):**
  - no address gives captioned rows and no version
  - a Signage address opens Signage and is never mixed with Wordmark
  - the client never sees the Signage draft
  - a deliverable with no visible versions shows its own "No versions yet"
- **Replies:**
  - a client reply leaves f4 Received
  - a designer reply makes it Responded, never Resolved
  - replies show under f4 oldest first

**Browser checks covered:**
- **Both roles:** Work on V03, f2 nested under f1, Lumen's empty state.
- **Client note on V03** (area Colour, relates to Coastal):
  - one Feedback record and one event in the existing pattern, and nothing else changed
  - shown as Received with "Relates to Coastal", and the toast
- **Empty reply:** refused with the message, and nothing saved.
- **Client reply on f4:** one Reply and one event, f4 still Received.
- **Designer reply on f4:** f4 now Responded, and the toast.
- **Afterwards:**
  - `currentVersionId` never changed
  - a reload keeps everything
  - History shows the three new lines under "Feedback" in stored order
- **Draft V04:** the designer can open it; the client's address for it falls back to V03 with no V04 tab.
- **Reset:** restores the seed.

**Not tested:** Review and Decisions, which still fail when opened (E3b and E4).

**8. Learning exercises (optional, no coding).**
1. On Work, reply to f4 as the client, then as the designer. Watch its stage tag after each. Why does only one of them change it?
2. Find where `WorkView` decides which version to show. What happens if a client pastes a draft's address?
3. Why is the "Reply" form state kept in `useState` and not saved with the project?

**9. Issues and limitations.**
- **"Turn into a decision" is hidden until E4,** which must restore it in `WorkView.tsx`.
- **Replies use the designer-note look for both people,** as decided. Client replies show "Client" in their meta line.
- **The event wording** ("Clara on colour in V03") doesn't name the deliverable. With several deliverables, two "V01" lines could look alike in History. Recorded for Task 4 or 5.
- **Review and Decisions still fail when opened.** Work's "Made from Decision NN" link leads to Decisions.
- **The "Relates to" select** cuts off "Nothing specific" at this width. That's the existing layout, unchanged.

**10. Status.**
- Implemented: yes
- Type-checked: yes (0 errors)
- Tested: yes (45 of 45)
- Browser: yes, in the real app (28 of 28)
- Full build: fails on E3b and E4 files
- Approved: no. Awaiting your review.

E3b hasn't started.

#### E3a review correction (11 Dec 2026)

The owner found one issue during the E3a source review. Only `WorkView.tsx` changed.

**The problem.** The global "No work yet" empty state appeared whenever no deliverable had a version visible to the current role. With several deliverables, that hid the per-deliverable layout: Wordmark and Signage vanished into one generic message.

**The rule now:**

| Situation | What Work shows |
|---|---|
| No deliverables | The global "No work yet" (unchanged) |
| One deliverable, nothing visible | The global "No work yet" (unchanged) |
| Several deliverables, none with visible versions | Each deliverable's name caption with its own "No versions yet". No global empty state. |
| Several deliverables, only some with visible versions | Tabs for those with versions, "No versions yet" for the rest (unchanged) |

**The change.** One condition: the global empty state now also requires `deliverables.length <= 1`. With several deliverables, the screen falls through to the per-deliverable rows, and no version is shown, as already decided (A).

**Checks after the correction:**

| Check | Result |
|---|---|
| Strict type check | 0 errors |
| Lint (`oxlint`) | Clean |
| Error comparison | Still 107, identical to E3a. 0 new against the 138 baseline and the original 207. |
| Behaviour tests | 51 of 51 pass (45 earlier plus 6 new) |
| Real app, browser | The 28 E3a checks still pass, plus 3 new checks, with no console errors |
| Scope | Only `WorkView.tsx` changed |

**The six new behaviour tests:**
- **The regression test:** client view, two deliverables (Wordmark and a test-only Signage) whose versions are all drafts. Both names appear, "No versions yet" appears twice, there's no "No work yet", no tabs and no version. It fails on the earlier file (3 tests fail there) and passes now.
- The same data with a draft's address: still nothing of the draft is shown.
- Designer view, two deliverables with no versions at all: both names, two "No versions yet", no global state.
- Several deliverables, only some visible: Wordmark's tabs and Signage's "No versions yet".
- **Kept single-deliverable cases:**
  - one deliverable with no versions gives the global "No work yet"
  - no deliverables gives the global "No work yet"
  - Lumen and the client-with-only-drafts tests from E3a still pass

**The three new browser checks:**
- In the real app, as the client with both deliverables only holding drafts: both captions and two "No versions yet", no "No work yet", no tabs.
- As the designer, on the same data: the drafts are tabbed under each deliverable.
- No console errors.

E3a is awaiting final review. E3b hasn't started.

**Update, 11 Dec 2026: E3a approved.** The owner reviewed and approved E3a with its correction, and made a local Git checkpoint: `7a09cbd`, "Phase 1 Task 2 Group B: E3a Work view". Not pushed to GitHub.

### Stage E3b: Review (11 to 12 Dec 2026)

**Status: implemented, type-checked, tested, and checked in the real app in a browser. Not build-verified (E4 files remain). Awaiting owner review and approval.**

**Decisions approved for E3b (11 Dec 2026):**
1. **"Approved · Not current" (R4)** shows whenever the version is its deliverable's latest approved version and isn't current. The designer's "Set it as current?" prompt (Q7) and the set-current action with its `version.set_current` event wait for Task 4. `lib.ts` already exports `isApprovedNotCurrent` (added in Stage C, built on `approvedVersion` and `currentVersion`), so no new helper was needed.
2. **"Made from Decision NN" keeps its link to Decisions.** Decisions still fails until E4. That's recorded for E4.
3. **The approval explanation** appears once per deliverable block.
4. **Sending, even a deliverable's first version, never sets current.** `currentVersionId` stays empty until the designer chooses a sent version (Task 4), and "No current version selected" shows meanwhile.

**1. Objective.** Move the Review screen onto the approved model and complete the review lifecycle: the designer sends, the client approves or requests changes, Mysa records the outcome and its History line, and Work shows the result.

**2. Product reasoning.** Approval is the most consequential thing a client does in Mysa, so it has to be unmistakable and recorded once. In Revision 8 the approval *is* the review outcome. There's no separate approval list and no stored status to drift out of step. Approving also never quietly moves the "current" version. Approved, current and latest answer three different questions, and only the designer decides what's current.

**3. Files.**
- Changed: `src/demo/views/ReviewView.tsx` and this file.
- Not changed: every other file. A checksum comparison against the E3b baseline confirmed only `ReviewView.tsx` changed.

**4. Implementation.**

*How Review reads its data.*
- **Blocks:** one per deliverable, in `position` order (`deliverablesOf`). Each block takes `latestVersion(state, deliverable, { sentOnly: client })`: the designer sees the latest version, drafts included; the client sees the latest sent one. A version from another deliverable is never used.
- **Captions:** with one deliverable, the page looks as before. With several, each block gets the deliverable's name in the existing `label` style.
- **Empty states:** no deliverables, or one with nothing visible, gives the global "Nothing to review yet". With several, a block with nothing visible shows "Nothing to review yet. A version appears here once the designer has made one." without revealing any draft. This is the same rule as Work.
- **The state** comes only from `reviewState`:

  | `sentAt` | Review outcome | State |
  |---|---|---|
  | empty | (none) | Draft |
  | set | none | In review |
  | set | `approved` | Approved |
  | set | `changes_requested` | Changes requested |

- **The approval record** is the approved `ReviewOutcome` (`reviewOutcomeOf`). It provides who approved and when.
- **"Made from"** quotes the statement of the exact decision revision the version was made from (`madeFromDecisionRevisionId`, C5), not the decision's latest wording.
- **The margin** shows "No current version selected" when the deliverable has no valid current version. The approved panel shows "Approved · Not current" when `isApprovedNotCurrent` is true.

*The three actions.* Each is checked first, then saved in one `update` call holding its records and its one event. Each touches only its own block's version.

| Action | Who and when | Records written | History event |
|---|---|---|---|
| Send | Designer only; the version is a draft, so it can be sent once | `sentAt` on that version | `version.sent`, designer: "Sent to Clara Holt for review." |
| Approve | Client only; In review with no outcome yet; confirm prompt kept | One `ReviewOutcome` (`approved`, the client, now) | `review.approved`, client: "V0N approved by Clara Holt." |
| Request changes | Client only; In review with no outcome yet | One `Feedback` (area "General", client, that version, no word) and one `ReviewOutcome` (`changes_requested`, `noteFeedbackId` pointing to that feedback) | One `feedback.added`: "Clara on general in V0N: “{text}”". No separate outcome event. |

*Duplicate guards.* A sent version has no Send button. A version with an outcome has no Approve button or request form. Inside the save, a version that already has an outcome gets no second one.

*How the request-changes note reaches Work.* It's ordinary client feedback on that version, so Work shows it straight away, pinned, with its stage worked out by `feedbackStage` (Received). The outcome just points to it. Nothing is copied.

*Kept:*
- the confirm prompt and all existing toasts
- the panels' copy
- "Open the feedback" (now to that version's Work page)
- the approval explanation

*Removed:*
- the client's "hasn't sent it yet" draft panel, because the client never sees drafts
- every write of the old `status` field

**5. Technical concepts.**
- **The record is the status.** Older code kept a `status` field and an approvals list, and both had to be updated together. Now there's one review outcome per version, and the state is read from it. Like a signed delivery note: you don't also keep a separate "delivered" checkbox that might disagree with it.
- **A component per block.** `ReviewBlock` holds one deliverable's version, panel, form and actions. Each block has its own form-error state and its own ids (`rc-text-wordmark`, `rc-text-signage`), so two blocks can't interfere with each other.
- **Checks before and inside the save.** The screen checks the rules before saving, then checks again inside `update` against the copy being saved. That's belt and braces against a duplicate outcome.

**6. Design decisions reflected.**
- Decisions 1 to 4 above.
- The E3 plan's multiple-deliverable and draft-privacy rules.
- Q7 option B: approving never changes current; the prompt is deferred.
- R4, C1, C3, C5.

Layout, CSS and copy are kept.

**7. Testing.**

| Check | Result |
|---|---|
| Strict type check (`ReviewView.tsx`) | 0 errors |
| Lint (`oxlint`) | Clean |
| Error comparison | E3b baseline 107 (identical to post-E3a). After E3b: **74**. Removed 33 (all `ReviewView`). 0 new against the 107 baseline and the original 207. |
| Remaining errors | Only E4 files: `DecisionsView` 61, `DecisionDialog` 12, `ProjectDialog` 1 |
| Behaviour tests | 24 of 24 pass (server render with the real store, outside the project) |
| Browser (real app, both roles) | 34 of 34 pass, no console errors |
| Regression | E2 browser 33 of 33 and its corrections 8 of 8; E3a browser 28 of 28; E2 behaviour 52 of 52; E3a behaviour 51 of 51. Review now opens without error. |
| Full build (`npm run build`) | Fails on the 74 E4 errors, as expected |
| Scope | Only `ReviewView.tsx` changed |

**Behaviour tests covered:**
- **Panels:**
  - the designer's In review hand-off and Draft panel with Send
  - the client's review panel with Approve and the request form
  - Changes requested with "Open the feedback" to that version's Work page
  - the Approved record
- **"Made from":** revision 1's statement, even after a later revision 2 exists.
- **"Approved · Not current":** hidden when the approved version is current, shown when it isn't, and moves to the newer approval when one supersedes it.
- **C3:** feedback on an approved version keeps it Approved, and the new feedback is Received.
- **"No current version selected":** shows when current is empty or points to a draft.
- **Drafts:** the client never sees a draft, and with only drafts gets the global not-yet-sent state. Lumen gets the global empty state.
- **Multiple deliverables (test fixture with "Signage"):**
  - two deliverables with different version numbers, each block showing its own latest, never mixed
  - one sent and one draft-only, as the client
  - both with nothing sent, as the client: two not-yet-sent lines, no global state
  - the designer with a draft in one block and a sent version in the other
  - a deliverable with no versions
- **Rendering** never changes `currentVersionId`.

**Browser checks covered:**
- **Send V04 (a test draft):**
  - only V04's `sentAt` changed
  - one `version.sent` event with the right wording and actor
  - only versions and events changed, current still V03
  - toast, In review panel, no second Send
- **Request changes on V04:**
  - an empty note is refused and saves nothing
  - one General feedback, one `changes_requested` outcome linking to it, one `feedback.added` event
  - only feedback, outcomes and events changed, current still V03
  - Work shows the note as Received
  - no Approve or form afterwards
- **Approve V03:**
  - cancelling the confirm saves nothing
  - accepting records one approved outcome and one `review.approved` event
  - only outcomes and events changed, current still V03
  - the record and toast appear, there's no R4 line (V03 is current), and no second Approve
- **C3 in the browser:** a note on approved V03 leaves the outcome untouched.
- **History** shows "V03 approved by Clara Holt." under "Approval".
- **R4** shows when approved and not current.
- **Two deliverables:**
  - two captioned blocks, two explanations, "No current version selected" only on Signage
  - sending Signage V01 leaves every Wordmark record unchanged, and Signage's current stays empty
  - approving it puts the outcome on Signage V01 only, with both currents unchanged
  - the client never sees the Signage draft
- **Reset** restores the seed.

**Not tested:** Decisions, which still fails when opened (E4). Review's "Made from Decision NN" link leads there.

**8. Learning exercises (optional, no coding).**
1. As the client, request changes on V03. Then open Work. Where does your note appear, and which record links the two?
2. Approve V03, then look at its record. Why doesn't Mysa also mark V03 as current?
3. In `ReviewView.tsx`, find where the review state comes from. Which two fields decide it?

**9. Issues and limitations.**
- **The build still fails,** on 74 errors in the three E4 files.
- **"Made from Decision NN" links to Decisions** (in Review and Work), which fails until E4.
- **"Set it as current?" and the set-current action** wait for Task 4, so after approving a version that isn't current, "Approved · Not current" stays until then.
- **E4 must restore "Turn into a decision"** in `WorkView.tsx` (E3 decision 1).
- **History wording doesn't name the deliverable,** so with several deliverables "V01 approved by Clara Holt." could be ambiguous (Task 4 or 5).
- **Visual note:** with several deliverables, a block's caption sits close under the previous block, because the existing styles add no space between blocks. Only test data shows this layout.

**10. Status.**
- Implemented: yes
- Type-checked: yes (0 errors)
- Tested: yes (24 of 24)
- Browser: yes, in the real app (34 of 34)
- Full build: fails on E4 files
- Approved: no. Awaiting your review.

E4 hasn't started.

**Update, 12 Dec 2026: E3b approved.** The owner reviewed and approved E3b, and made a local Git checkpoint: `3029335`, "Phase 1 Task 2 Group B: E3b Review". Not pushed to GitHub.

### Stage E4 plan: Decisions, DecisionDialog, ProjectDialog (approved 13 Dec 2026)

**Scope: Option A, the approved bridge.** The E4 handoff had listed items the old screens never had: editing decisions, title edits, Needs discussion, mixed and direction-only proposals, applying direction changes, and real project creation. Those are new features, and they stay in their own tasks:
- **Task 6:** editing, title edits, Needs discussion, mixed and direction-only decisions, applying a direction change
- **Task 9:** the direction editor that applying a change needs
- **Task 4:** project creation (people, a first deliverable)

E4 migrates only what exists today.

**Decisions:**
1. **Scope:** Option A.
2. **Both people can propose** (model Q11): "New decision" and "Turn into a decision" for both. Both agree to the same active revision. Starting a version stays the designer's (5.2). Proposing, agreeing and client approval stay separate.
   - The Decisions margin copy becomes: "Either person can propose. Both people agree. Once agreed, a decision is locked when work is made from it."
3. **Several named deliverables:**
   - one start action per deliverable named in the current revision
   - with one deliverable, the look is unchanged; with several, each action names its deliverable
   - each creates a version only for its own deliverable, with the exact `madeFromDecisionRevisionId`
   - the draft or in-review guard is applied per deliverable
   - no duplicates, and `currentVersionId` is never changed
4. **ProjectDialog** stays unreachable. Only the minimum change to remove its error: it writes nothing and shows no success message. Project creation returns in Task 4.
5. **Four sub-stages,** each reviewed and checkpointed: **E4a** `DecisionsView`, **E4b** `DecisionDialog`, **E4c** `WorkView` (restore "Turn into a decision"), **E4d** `ProjectDialog`, then the first full build and whole-project lint.

**Raised when confirming the plan:**
- **"New decision" in E4a.** The "New decision" and "Record a decision" buttons open `DecisionDialog`, which isn't migrated until E4b and would crash. E4a hides both, so no visible action fails, as with "Turn into a decision" in E3. E4b then needs to touch `DecisionsView` only to restore them for both roles. *(Pending the owner's approval when E4b is planned.)*

### Stage E4a: Decisions (13 Dec 2026)

**Status: implemented, type-checked, tested, and checked in the real app in a browser. Not build-verified (E4b to E4d files remain). Awaiting owner review and approval.**

**1. Objective.** Move the Decisions screen onto the approved model. Cards show each decision's current revision, both people record agreement in the active round, and the designer starts versions from an agreed decision, one per named deliverable.

**2. Product reasoning.** A decision is the bridge between "what the client noticed" and "what the designer makes next". Three things must stay honest:
- what was agreed is the exact wording both people saw
- agreeing never quietly marks feedback as dealt with
- a version always knows which decision revision authorised it

That's what lets History answer "why does V04 look like this?" months later.

**3. Files.**
- Changed: `src/demo/views/DecisionsView.tsx` and this file.
- Not changed: every other file. A checksum comparison against the E4a baseline confirmed only `DecisionsView.tsx` changed.

**4. Implementation.**

*Decision versus decision revision.* A **Decision** is the fixed part: its number, title and who proposed it. What it actually says (statement, what changes, what stays, why, its sources and its deliverables) lives in numbered **DecisionRevision** records. The card always shows the **current** revision, the highest number. Older revisions stay untouched as history. Each revision has its own complete source and deliverable lists; nothing is inherited.

*How a card reads the records:*

| Card element | Source |
|---|---|
| Content | `currentRevision(state, 'decision', id)` |
| Sources line | `revisionSourceIds`, one entry per feedback item with that item's own version, for example "From Clara's note on monogram in V01". For the seed this reads exactly as before. |
| Status | `decisionStatus`: Proposed (the active round is missing an agreement), Agreed (both agreed), or Needs discussion (no active round, the last one voided for discussion). Nothing stores it. |
| Agreement rows | Each member's agreement in the active round (`activeRound`) |
| Style | The record style when Agreed, otherwise a sheet |

*Agreeing.*
- Either person, once per round, while the decision is Proposed and has an active round.
- One `update` saves the `Agreement`. When it completes the round, the same `update` also saves one `round.agreed` event, "Agreed by both.", credited to the second person.
- Existing toasts kept.
- **The old code also marked the sources "addressed". That's gone.** Feedback stages are worked out by `feedbackStage`: after agreement the sources stay In a decision until a sent version of their own deliverable is made from this revision.

*Starting versions.*
- Designer only, from an Agreed decision.
- One action per deliverable named in the current revision, in page order. With several, the button names its deliverable ("Start Signage V02 from this decision").
- **Each action:**
  - creates a version only for its own deliverable, numbered after that deliverable's latest
  - title = the decision's title; summary "Revision made from Decision NN: {statement}" (current revision)
  - artwork copied from that deliverable's previous version, with rope and italic off, as before
  - `madeFromDecisionRevisionId` = the current revision; `sentAt` empty
  - adds one `version.created` event, "{title}, made from Decision NN.", credited to the designer
  - opens the new draft in Work
- **Guards:**
  - the old draft or in-review guard, per deliverable
  - at most one version per decision per deliverable, checked before and inside the save
  - a deliverable not named in the revision gets no action
- **Never changed:** `currentVersionId`.
- **After a version exists,** the deliverable shows "Produced V0N" (with its name when there are several). The decision is now **fixed** (`isDecisionFixed`), worked out, never stored.

*Hidden until E4b:* "New decision" and "Record a decision".

*Not in E4 at all:* editing, title edits, Needs discussion actions, and mixed or direction-only decisions (Task 6). The card still *displays* Needs discussion correctly if the data says so.

**5. Technical concepts.**
- **Revisions instead of overwriting.** Like tracked versions of a contract: you never rub out clause 3. You issue version 2 of the contract, and version 1 stays in the drawer. The card reads the newest; History and old agreements still point to the exact one they were about.
- **Agreement rounds.** A round is one "please agree to this exact revision" request. Agreed means both people's agreements sit in the active round. If the content changed (Task 6), a new round would open and the old agreements would stay recorded but stop counting.
- **Fixed is a consequence, not a switch.** Nobody sets "fixed". As soon as a version points to one of the decision's revisions, the helper says it's fixed, and the rules that depend on it follow.

**6. Design decisions reflected.**
- E4 decisions 1 to 3 and the "New decision" handling.
- The bridge rule: existing copy, layout and CSS kept, except the margin copy you specified.
- New wording: only the deliverable name in start buttons and "Produced" lines when there are several deliverables.

**7. Testing.**

| Check | Result |
|---|---|
| Strict type check (`DecisionsView.tsx`) | 0 errors |
| Lint (`oxlint`) | Clean |
| Error comparison | E4a baseline 74 (identical to post-E3b). After E4a: **13**. Removed 61 (all `DecisionsView`). 0 new against the 74 baseline and the original 207. |
| Remaining errors | `DecisionDialog` 12, `ProjectDialog` 1 |
| Behaviour tests | 28 of 28 pass (server render with the real store, outside the project) |
| Browser (real app, both roles) | 26 of 26 pass, no console errors |
| Regression | E2 33 + 8, E3a 28, E3b 34 browser checks; E2 52, E3a 51, E3b 24 behaviour tests. All pass. Decisions now opens from every screen. |
| Full build | Fails on the 13 remaining errors, as expected |
| Scope | Only `DecisionsView.tsx` changed |

**Behaviour tests covered:**
- **Seed, both roles:**
  - two Agreed cards, newest first
  - current-revision content
  - sources with their versions
  - agreement rows dated 17, 18, 28 and 29 Sep
  - "Produced V02" and "Produced V03" with no Start button (both decisions fixed)
  - the new margin copy, and no "New decision"
- **Lumen:** no "Record a decision".
- **A test-only proposed Decision 03:**
  - both roles can agree
  - after one agreement it's still Proposed, with the disabled "You have agreed"
  - f4 is In a decision
- **Agreed Decision 03:**
  - "Start V04" is blocked while V03 is in review, and allowed once V03 has an outcome
  - f4 stays In a decision (agreement never resolves)
  - the client sees "Ravi can now start the next version."
- **Two named deliverables:**
  - one named action each, each with its own guard
  - after Signage's version, "Produced Signage V02" while Wordmark's action remains
- **Fixed:** once any version exists. A deliverable not named in the revision gets no action.
- **Needs discussion (test data):** shown, with "Not yet agreed" rows and no actions.
- **A test-only revision 2:** the card shows it, not revision 1, and revision 1's sources stop counting (f4 back to Received).

**Browser checks covered:**
- **The seed in both roles.**
- **Agreeing on Decision 03:**
  - the client agrees: one agreement, no event, toast, still waiting
  - Work shows f4 In a decision
  - the designer agrees: one agreement plus one "Agreed by both." event, and no feedback changed
- **The blocked Start:** refused with the existing message, and nothing saved. f4 still In a decision.
- **Starting V04** (after V03 has an outcome):
  - one Wordmark V04 from Decision 03 revision 1, with copied artwork
  - one `version.created` event
  - only versions and events changed, and `currentVersionId` still V03
  - it opens in Work, and "Produced V04" shows with no second Start
- **The full loop:** sending V04 from Review makes f4 on V03 show **Resolved** in Work, and History shows the V04 created and sent lines.
- **Two deliverables:**
  - starting Signage V02 changes no Wordmark record and neither current version
  - the Signage artwork is copied from Signage V01
  - Wordmark's action stays available
- **Client view:** no Start buttons.
- **Reset** restores the seed.

**8. Learning exercises (optional, no coding).**
1. In the seed, why does Decision 01 show "Produced V02" and no Agree or Start button? Which record makes it fixed?
2. Agree to a decision as the client only. What does Work show for its source feedback, and why didn't agreeing resolve it?
3. If a decision named Wordmark and Signage, how many versions could it produce, and what stops a second Wordmark version?

**9. Issues and limitations.**
- **The build still fails** on 13 errors: `DecisionDialog` 12 and `ProjectDialog` 1.
- **"New decision" and "Record a decision" are hidden until E4b,** which needs your approval to touch `DecisionsView` for those two buttons.
- **"Turn into a decision" in Work** returns in E4c.
- **Editing, title edits, Needs discussion actions, and mixed or direction-only decisions** are Task 6.
- **New versions copy the previous version's artwork,** as the old screen did. The demo has no way to draw new artwork yet.
- **History wording doesn't name the deliverable** (Task 4 or 5).

**10. Status.**
- Implemented: yes
- Type-checked: yes (0 errors)
- Tested: yes (28 of 28)
- Browser: yes, in the real app (26 of 26)
- Full build: fails on E4b and E4d files
- Approved: no. Awaiting your review.

E4b hasn't started.

#### E4a review checks (13 Dec 2026)

The owner asked for three narrow checks before approving E4a. Only `DecisionsView.tsx` changed.

**1. Repeated agreement attempts.**
- **Before:** the screen checked, before saving, that the person hadn't already agreed. The save itself didn't check again.
- **Now:** inside the save, on the copy being written, two more checks: the round must still be active, and this person must not already have an agreement in it. If either fails, nothing is added.
- **The success message** ("Your agreement is recorded. Waiting for the designer." or "Decision 03 agreed by both. The next version can be made from it.") is now shown only when an agreement was actually recorded. Before, it was passed to `update`, which always shows it.

**2. Repeated version starts.**
- **The problem:** the inner duplicate check already existed, but the success toast was passed to `update` and the screen navigated whenever saving succeeded. So a refused duplicate *could* have shown "V04 created as a draft" and opened a version that didn't exist.
- **The fix:** the save now sets `created = true` only after the version and its event are added, and the toast and navigation happen only then.

*(Superseded 13 Dec 2026 by "E4a review correction: synchronous locks" below. The repeated-click tests here proved only the final saved state, not that the operation ran once.)*

**How reachable are the inner checks?** Today, effectively never. The button is disabled or the screen's own check refuses the second attempt first. And because of the Stage D two-updates limitation (6d), a second save in the same instant starts from the same copy, so it couldn't see the first anyway. The inner checks are kept as a safety net for when saving changes in later tasks. The tests below prove the outcome that matters: repeated attempts produce exactly one record, one event and one success message.

*Analogy:* the bank teller checks your balance before cashing a cheque (the screen's check), and the vault checks again before the money leaves (the save's check). The second check rarely matters, but it never says "paid" unless it paid.

**3. Designer and client screenshots.** The two E4a screenshots were **not** taken with the same data:
- "Decisions as the client" used the **seed**: Decisions 01 and 02.
- "Two deliverables as the designer" used a **test-only fixture**: the seed plus a Decision 03 and a Signage deliverable. That's why it shows three cards.

`decisionsOf` doesn't filter by role, and nothing on the screen does either. New parity checks render the same data in both roles: both see the same two cards on the seed, and the same three cards on the fixture.

**Checks after these changes:**

| Check | Result |
|---|---|
| Strict type check | 0 errors |
| Lint (`oxlint`) | Clean |
| Error comparison | Still 13, identical to E4a. 0 new against the 74 baseline and the original 207. |
| Behaviour tests | 28 of 28 still pass |
| E4a browser checks | 26 of 26 still pass |
| New regression checks (real app) | 18 of 18 pass, no console errors |
| Regression | E2 33, E3a 28, E3b 34 browser checks pass |
| Scope | Only `DecisionsView.tsx` changed |

**The 18 new checks:**
- **Repeated agreement,** client, tried three ways (double-click, three clicks in one go from script, and a click followed by a forced click on "You have agreed"): each time exactly one agreement, no event, and the success message once.
- **The completing agreement repeated,** designer, three clicks in one go: one agreement, exactly one "Agreed by both." event, and the message once.
- **Repeated "Start V04",** by double-click and by three scripted clicks:
  - exactly one version from Decision 03 revision 1, and one `version.created` event
  - the success message at most once, landing on that one new version
  - `currentVersionId` unchanged
- **Afterwards:** no Start button remains to repeat.
- **Parity:** the seed and the fixture each show the same cards in both roles.
- **Console:** no errors.

E4a is awaiting final review. E4b hasn't started.

#### E4a review correction: synchronous locks (13 Dec 2026)

**What the owner found.** The earlier repeated-click tests proved that the final saved data held one record. They didn't prove the operation ran only once. And it didn't:

| Scenario (before the locks) | Saves |
|---|---|
| Three clicks fired in one go | 3 |
| Three clicks inside one event | 3 |

Each call to `update` copied the same old state, because the state comes from the current render (Stage D, 6d). The copies overwrote each other, so the data ended up right by luck of "last save wins", not by design. The inner data checks couldn't help: every copy was equally old.

**The fix (only `DecisionsView.tsx`).** A synchronous lock, kept in a `useRef` so it changes instantly rather than at the next render:
- **Agreeing:** the lock key is "round : member". It's taken before `update` is called, so a second click in the same moment stops at the door.
  - The key includes the member, so on the same card the client can agree and then the designer can agree.
- **Starting a version:** the lock key is "revision : deliverable". A repeated click for the same deliverable is blocked, while another deliverable has its own key.
- **Released** when saving fails or the operation is refused, so a retry works.
- **Kept** after success, because the agreement or version now exists.
- **Success messages and navigation** still happen only after a successful operation.
- **The inner data checks stay,** as an extra safeguard.

*Analogy:* a turnstile. Checking the ticket list (the data check) is too slow when three people push at once. The turnstile (the lock) lets exactly one through, and only resets if that person turns back.

**After the locks:**

| Scenario | Saves |
|---|---|
| Three clicks fired in one go | 1 |
| Three clicks inside one event | 1 |

**Checks:**

| Check | Result |
|---|---|
| Strict type check | 0 errors |
| Lint (`oxlint`) | Clean |
| Error comparison | Still 13, identical to E4a. 0 new against the 74 baseline and the original 207. |
| Behaviour tests | 28 of 28 still pass |
| E4a browser checks | 26 of 26, plus the earlier 18 review checks, still pass |
| New lock tests (real app) | 20 of 20 pass, no unexpected console errors |
| Regression | E2 33, E3a 28, E3b 34 browser checks pass |
| Scope | Only `DecisionsView.tsx` changed |

**How the lock tests observe the operation itself.** They count real saves (each `update` saves once), success messages and navigations, and can make the next save fail on purpose.

**The new lock tests:**
- **Agreeing**, with three clicks in one go and three clicks inside one event:
  - exactly 1 save
  - one agreement, no event, and the success message once
- **Completing an agreement** with three clicks in one go: 1 save, one agreement, exactly one "Agreed by both." event, and the message once.
- **Per-member lock:** on the same card, the client agrees and then the designer agrees. Both are recorded, with one event.
- **A failed save while agreeing:** the error message appears and nothing is saved. The retry works, because the lock was released.
- **Starting a version**, with three clicks in one go and three clicks inside one event:
  - exactly 1 save
  - one version and one `version.created` event
  - the message once and one navigation, to that version
  - `currentVersionId` unchanged
- **A failed save while starting:** the error message, nothing saved and no navigation. The retry creates one version and navigates once.
- **Two deliverables:**
  - three clicks on Signage give 1 save and one Signage version
  - Wordmark afterwards is not blocked, gives one Wordmark version, and Signage's is kept
  - both show as produced

**Known limitation, carried from Stage D (6d).** If Signage and Wordmark are started in the very same instant, both are allowed, because each has its own lock, as decided. But they save from the same old copy, so the second overwrites the first: in the test, 2 saves left only Wordmark's version. One click in real use navigates straight to Work, so this needs a scripted double action to happen. The full fix belongs with the store's saving (Task 4 or later). A card-wide "save in progress" guard inside `DecisionsView` would also close it, if the owner wants that now.

E4a is awaiting final review. E4b hasn't started.

#### E4a review correction: card-wide version-start guard (14 Dec 2026)

**What the owner asked.** Close the known limitation above inside `DecisionsView.tsx`: when one version start is saving on a card, no other version start on that card may run until the first save shows up in React state.

**Correction to the note above (14 Dec 2026).** The "Known limitation, carried from Stage D (6d)" paragraph is now resolved for version starts on one card. The earlier text stays as the record of what the test found at the time.

**The fix (only `DecisionsView.tsx`).** A second lock, one per card, kept in a `useRef` next to the per-deliverable locks:
- **When a start begins,** the code picks the new version's id first, then stores that id in the card guard. While the guard holds an id, any other start on that card stops at the door, whatever the deliverable.
- **Released on failure or refusal,** in the same place the per-deliverable lock is released, so a retry works straight away.
- **Released on success only when React shows the new version.** A `useEffect` watches `state.versions`. Each time that list changes, it checks whether a version with the stored id is in it. If it is, the save has reached the rendered state, so the guard is cleared and the next deliverable can start from an up-to-date copy.
- **Kept as before:** the per-deliverable locks, the agreement locks, the inner data checks, the success messages and the navigation. Agreeing doesn't look at the card guard, so it is never blocked by it.

**How the guard knows the state has been reflected.** It doesn't rely on time or on the save returning `true`. The `update` call saves and then asks React to re-render with the new state, which happens a moment later. The guard holds the exact id of the version being created, and the effect only clears it when that id appears in `state.versions` from a real render. Until then, `update` would still copy the old state, so letting a second start through would overwrite the first. Matching the id is what makes "reflected" something the code can check rather than assume.

*Analogy:* a single-lane bridge with a spotter on the far side. The first car goes, and the next car waits until the spotter radios that the first car has actually arrived, not just that it set off.

**Why this needed a separate test page.** In the real app a successful start navigates to Work, so the Decisions card disappears and the release can't be seen there. A small test page outside the project mounts the real `DecisionsView` on every address, so the card stays on screen after "Start". That shows the effect clearing the guard and the second deliverable starting on the same card.

**Checks:**

| Check | Result |
|---|---|
| Strict type check | 0 errors |
| Lint (`oxlint`) | Clean |
| Error comparison | Still 13, identical to E4a. 0 new against the 74 baseline and the original 207. |
| Behaviour tests | 28 of 28 still pass |
| E4a browser checks | 26, 18 and 20 still pass |
| New card-guard tests | 13 of 13 pass, no unexpected console errors |
| Regression | E2 33, E3a 28, E3b 34 browser checks pass |
| Scope | Only `DecisionsView.tsx` changed in `src`, `public` and `docs` |

**The new card-guard tests** count real saves, versions, `version.created` events, success messages and navigations:
- **Signage and Wordmark in the same instant (real app):**
  - 1 save
  - one Signage version, no Wordmark version
  - one event, the message once, one navigation, to the Signage version
- **The other order, Wordmark then Signage:** 1 save, only Wordmark created.
- **After the first save is reflected (real app, back on Decisions):** Wordmark starts with 1 save and one navigation, both versions survive, and there are two events in total.
- **On the same mounted card (test page):**
  - the same-instant case gives 1 save and only Signage
  - the card is still showing, with "Produced Signage V02" and the Wordmark button
  - once Signage's version is in state, Wordmark starts (second save) and both survive
- **A failed first save:**
  - nothing saved, the error message, no navigation
  - another deliverable can start right after (1 save, one version, one navigation)
  - a retry on the same deliverable creates one version
- **Repeated clicks on one deliverable:** three clicks in one go give 1 save, one version, one event, the message once and one navigation.
- The earlier INFO case in the lock tests (two deliverables in the same instant) now reads 1 save, Signage kept, Wordmark not created.

**Still open, outside this guard.** Agreeing on two different decision cards in the very same instant still saves twice and the second save overwrites the first (in the test, only the first card's agreement remained). That's the Stage D (6d) limitation for unrelated actions. You asked not to block agreement actions, and it needs a scripted double action to happen, so it stays with the store's saving in Task 4 or later.

**Learning exercise.** In your own words, explain why `busy.current` alone could not stop the Signage and Wordmark case, and why the card guard has to wait for the render rather than for `update` to return `true`.

E4a is awaiting final review. E4b hasn't started.

**Update, recorded 14 Dec 2026: E4a approved and committed.** The owner reviewed and approved E4a, including its review corrections (synchronous locks and the card-wide version-start guard), and made the local Git checkpoint `02bd011`, "Phase 1 Task 2 Group B: E4a decisions". Not pushed to GitHub. E4a was not build-verified at this checkpoint: the full build still failed on the E4b and E4d files.



### Stage E4b: DecisionDialog (14 Dec 2026)

**Status: implemented, type-checked, tested, and checked in the real app in a browser. Not build-verified: the build still fails on `ProjectDialog` (E4d), the one remaining known error. Awaiting owner review and approval.**

**Decisions confirmed before building (Q1 to Q7, 14 Dec 2026):**
1. **Eligible sources:** only feedback whose worked-out stage is Received or Responded.
2. **"Affects" checklist:** every ordinary decision names at least one deliverable. With one deliverable it's named automatically and the checklist is hidden; with several it's shown. Zero sources is fine.
3. **No deliverables:** both creation buttons are hidden and a short note explains why.
4. **Copy:**
   - empty list: "No feedback is waiting on a decision. You can still record a decision on its own."
   - "Choose what this decision affects."
   - "Each piece of feedback must belong to a deliverable this decision affects."
   - a refusal message when the data changed
5. **Source label** with several deliverables: "{area} · {Deliverable} V0N".
6. **Proposing is not agreeing.**
7. **Both roles can propose.** Only the two entry points change in `DecisionsView`.

**1. Objective.** Let either person propose a decision again, now saved in the Revision 8 shape: a decision, its first revision, the links that belong to that revision, the first agreement round and one History line.

**2. Product reasoning.**
- **Proposing is not agreeing.** The person who proposes still has to press "Agree" like the other person. That way "Agreed by both" always means two separate, deliberate actions on the same wording. The seed shows the same habit: Ravi proposed Decision 01 on 16 Sep and agreed on 17 Sep.
- **Feedback isn't edited.** The old dialog changed each source's stored status to "in a decision". Now nothing is stored: the stage is worked out from the decision records, so it can't drift out of step with them.
- **Every ordinary decision says what it affects.** The old dialog never asked. Without it, the Decisions page wouldn't know which "Start version" buttons to show, and a feedback item could end up in a decision about a different deliverable.
- **Only waiting feedback is offered.** Feedback that's already in a decision or resolved is left out, as in the earlier demo's "open" list. Several decisions per item is allowed by the model (F1) but stays for later.
- **No deliverables, no ordinary decision.** Direction-only decisions (zero deliverables) are Task 6, so a project like Lumen gets a note instead of a button that could never save.

**3. Files.**
- Changed: `src/demo/components/DecisionDialog.tsx`, `src/demo/views/DecisionsView.tsx` (the two entry points only) and this file.
- Not changed: every other file. A checksum comparison against the pre-E4b copy confirmed this. `types.ts`, `seed.ts`, `lib.ts`, `store.tsx` and `data-model.md` keep their earlier checksums.

**4. Implementation.**

*What one proposal saves, in one `update`:*

| Record | What it holds |
|---|---|
| `Decision` | Number (from `nextDecisionNum` on the copy being saved), title, `proposedBy` (the member for the current view), `fromCallNoteId: null` |
| `DecisionRevision` | `num: 1`, statement, what changes, what stays, why, `conceptId: null`, `changesDirection: false`, `authorId` = the proposer |
| `RevisionSource` | One per ticked feedback item, linked to revision 1 |
| `RevisionDeliverable` | One per named deliverable, linked to revision 1 |
| `AgreementRound` | `num: 1`, the decision and revision 1 filled in, direction fields empty, not voided |
| `HistoryEvent` | `decision.proposed`, "Proposed: {title}.", credited to the proposer |

No `Agreement` is created, so the new card shows "Waiting for agreement" with both people "Not yet agreed".

*Important functions in `DecisionDialog.tsx`:*
- `isEligible(s, projectId, feedbackId)`: the item exists, belongs to this project through its version's deliverable, and `feedbackStage` says Received or Responded.
- `eligibleSources(s, projectId)`: the project's eligible feedback.
- `canPropose(s, projectId, memberId, sources, affects)`: the project and member exist, every named deliverable belongs to the project, and every source is eligible and belongs to a named deliverable.
- `submit`: form checks, then `canPropose`, then the lock, then one `update`.

*The steps when "Propose decision" is pressed:*
1. **Required fields** (existing message).
2. **At least one deliverable** ("Choose what this decision affects.").
3. **Each ticked source belongs to a named deliverable** (the deliverable message).
4. **`canPropose` on the current state.** If it fails: the refusal message, no save at all, and the lists are refreshed so the person can correct them.
5. **The lock** (`submitting`, a `useRef`).
6. **One `update`.** It runs `canPropose` again on the copy being saved and writes the six kinds of record only if that passes.
7. **On success:** the message "Decision NN proposed. Both of you need to agree to it.", close, go to Decisions. The lock stays held while the dialog closes.
8. **On a failed save or a refusal:** the lock is released and the dialog stays open with everything typed kept.

*Correction found while testing (14 Dec 2026).* The first version listed the choices straight from the live state. When a ticked item stopped being eligible while the dialog was open, its checkbox disappeared, so the form quietly submitted without it. That's the "silently dropped" case the safeguards forbid. **Fix:** the dialog keeps the lists as they were when it opened (`useState` with a starting function), so a ticked item stays ticked and the check refuses it. After a refusal the lists are refreshed from the current state.

*`DecisionsView.tsx`:*
- "New decision" (page header) and "Record a decision" (empty state) are back for both roles. Both call `openDecisionDialog(p.id, null)`.
- When the project has no deliverables, both places show: "Decisions need at least one deliverable to affect, and this project has none yet. Decisions that only change the direction will come in a later stage."
- The cards, agreeing, version starts, locks, card-wide guard and margin copy are unchanged.

**5. Technical concepts.**
- **Atomic update.** All six kinds of record are pushed inside one `update` call. `update` works on a copy and saves the copy once. If the check inside returns early, the copy is saved unchanged; if saving fails, the copy is thrown away. Either way, no half-made decision can exist.
- **Checking twice.** `canPropose` runs before `update` (so a refusal saves nothing) and again inside it (a safeguard for when the store is improved in Task 4).
  - Today both checks see the same data, because `update` copies the state of the current render (Stage D, 6d).
- **`useRef` for the lock.** A ref changes immediately and doesn't cause a re-render, so a second submit in the same instant sees it straight away. `useState` would only change at the next render, which is too late.
- **`useState(() => ...)`, a lazy starting value.** The function runs once, when the dialog opens, which is how the lists stay as the person saw them.
- **`FormData.getAll`** returns every ticked checkbox with a given `name` as a list of strings.
- **A closure passing a value out.** `createdNum` is set inside the `update` function and read afterwards. That's how the code knows a decision was really created, and which number it got.
- **`useEffect` and `useState` order.** All hooks run before the `if (!p) return null` line, because React needs the same hooks in the same order on every render.

**6. Design decisions.**
- The "Affects" checklist reuses the existing checklist styles, and sits above the feedback list so the person names the deliverables first.
- A pre-ticked feedback item (used by E4c) follows the same rules: if it isn't eligible, it isn't offered and isn't included.
- No message was added for an ineligible pre-tick, because the button that pre-ticks arrives in E4c, which can decide that.

**7. Testing.**

| Check | Result |
|---|---|
| Strict type check | 0 errors in both files |
| Whole project | 1 error, in `ProjectDialog` (E4d), down from 13. 0 new against 207. |
| Lint (`oxlint`) | Clean on both files |
| E4b browser checks | 57 of 57 pass, plus 1 INFO |
| SSR behaviour tests | 28 of 28 pass, with one expectation flipped |
| E4a browser checks | 26 (one expectation flipped), 18, 20 and 13 pass |
| Regression | E2 33, E3a 28, E3b 34 pass |
| Full build | Fails on `ProjectDialog` only, as expected |
| Scope | Only `DecisionDialog.tsx` and `DecisionsView.tsx` changed in `src`, `public` and `docs` |

*About the flipped expectations.* Two E4a checks (one SSR check per role and one browser check per role) said "New decision" must be hidden. E4b restores it on purpose, so those checks were rerun with only that expectation reversed. Everything else in them is unchanged and passes.

*What the 57 E4b checks cover* (they count real saves, records, events, messages and navigations):
- **Entry points:** both roles see "New decision" on Fenwick and "Record a decision" when there are no decisions yet. On Lumen, both roles see the note and no button.
- **Seed dialog:**
  - Decision 03
  - the only candidate is f4 (f1 and f3 are Resolved)
  - no checklist, label "Brass detail · V03", nothing pre-ticked
- **Cancel and Escape:** they close the dialog with 0 saves.
- **Required fields:** each of the five fields left empty, and a title of spaces only. Each gives the message, focus on that field and 0 saves.
- **Designer proposes from f4:**
  - 1 save, the message once, one navigation
  - exactly one decision, one revision, one source, one deliverable link, one round and one event
  - 0 agreements, feedback records untouched, nothing else changed
  - the new card shows "Waiting for agreement" with both people "Not yet agreed", and Work shows f4 as "In a decision"
  - both people then agree through E4a, and the designer starts V04 from revision 1
- **Client proposes with zero sources:** `proposedBy`, `authorId` and the event actor are Clara, and wordmark is named automatically.
- **Duplicates:** three submit clicks, or three Enter-style submits, in one instant give 1 save and one of everything.
- **Failed save:** nothing is saved, the store's error message shows, the dialog stays open with the typing kept, and the retry saves once.
- **Several deliverables:**
  - the checklist and the labels "Brass detail · Wordmark V03" and "Numerals · Signage V01"
  - both validation messages, with focus
  - a valid proposal with two sources and two deliverables
- **Pre-ticked feedback (test page):** f4 is pre-ticked. f1 (Resolved) is not offered or saved.
- **Stale data while open (test page):**
  - f4 becoming In a decision: it stays ticked, is refused with 0 saves, then the list refreshes and the retry works
  - f4 being deleted: refused, 0 saves
  - a ticked deliverable being deleted: refused, 0 saves, then the lists refresh and the retry names wordmark only
- **No unexpected console errors.**

*Why a separate test page.* The real app has no way to change the data while the dialog is open, and the button that pre-ticks feedback arrives in E4c. The test page, outside the project, mounts the real `DecisionsView` and `DecisionDialog` and exposes the store's `update` and `openDecisionDialog` to the test.

*A testing slip, corrected.* My save counter was first applied twice on one test page, which made one real save count as two or three. The counter now wraps only once per page. Every count above comes from the corrected counter.

**8. Learning exercises.**
1. Why does the dialog keep the lists as they were when it opened, instead of always showing the live ones? What went wrong before?
2. Name the six kinds of record one proposal creates, and say which ones belong to the revision rather than the decision.
3. After proposing from f4, why does Work show f4 as "In a decision", even though no feedback record changed?

**9. Issues and limitations.**
- **Same-instant changes (Stage D, 6d).** A scripted change to the data and a submit in the very same instant both start from the same render. The inner check can't see the change, the proposal saves, and the scripted change is overwritten. In the app this can't happen, because the open dialog blocks everything else. The full fix belongs with the store's saving (Task 4 or later), and the inner check is already in place for it.
- **Lists don't pick up new feedback while open.** Feedback that becomes eligible while the dialog is open appears only after a refusal or the next time the dialog opens. In Phase 1 nothing can add feedback while the dialog is open.
- **The full build still fails** on `ProjectDialog`. That's E4d.

**10. Status.**

| | |
|---|---|
| Implemented | Yes |
| Type-checked | Yes, 0 errors in both files; whole project 1 known error (E4d) |
| Tested | Yes, the results above |
| Build-verified | No, the build fails on `ProjectDialog` (E4d) |
| Browser-tested | Yes, the real app plus the test page |
| Approved | Pending your review |

**What's next:**
- **E4c** restores "Turn into a decision" in `WorkView` for both roles, on Received or Responded feedback. It will open this dialog with the item pre-ticked.
- **E4d** makes `ProjectDialog` compile-safe, then runs the first full build and whole-project lint.

#### E4b clarification: two kinds of refusal (14 Dec 2026)

**Why this note.** Your review pointed out that, with the current store, a refusal inside `update` still saves the unchanged copy. Two sentences above are therefore too loose. The step 4 to 8 list and "Checking twice" are kept as written; this note gives the exact behaviour.

**How `update` works (Stage D, unchanged).** `update` clones the state of the current render, runs the mutation on the clone, then saves the clone to localStorage and re-renders with it. Nothing checks whether the mutation changed anything. So whenever `update` is called, one save happens, even if the mutation returned early.

**The two refusal paths in `DecisionDialog.tsx`:**

| | Pre-update refusal | Inner mutation refusal |
|---|---|---|
| Where | `canPropose(state, ...)` before the lock and before `update` | `canPropose(s, ...)`, the first line inside the mutation |
| Is `update` called? | No | Yes |
| Storage writes | 0 | 1, an unchanged copy of the state |
| Decision records, links, round, event | None | None. The check comes before every `push`, so the mutation returns before any record is added. |
| Agreement records | None | None (proposing never creates one) |
| Re-render | Only for the message and the refreshed lists | Also one re-render with the unchanged copy |
| What the person sees | The refusal message, dialog open, lists refreshed, lock released | The same: `createdNum` stays `null`, so no success message or navigation; `refuse()` runs and the lock is released |

**What the tests exercised.** The stale tests (f4 becoming In a decision, f4 deleted, a ticked deliverable deleted) all took the **pre-update** path. The state was changed first and the test waited for the re-render, so the outer check already saw the change. Their 0 storage writes is the proof that `update` was never called, because any call to `update` writes once.

**The inner path is not exercised by any test, and can't be reached today.** Both checks run against the same data: the outer one reads `state` from the current render, and `update` clones that same `state`. `canPropose` doesn't depend on the time, so it gives the same answer both times. The inner check is a backstop for when the store's saving is improved (Task 4 or later). The scripted same-instant case in the INFO line is a different situation: there the inner check *passed*, because it saw the same old data, and the proposal was saved.

**Correction to two lines above.**
- "Checking twice ... `canPropose` runs before `update` (so a refusal saves nothing)" is true for the pre-update refusal only.
- "If the check inside returns early, the copy is saved unchanged" (under "Atomic update") is accurate. It means one storage write with no new records, not zero writes.

E4b is awaiting your review. E4c hasn't started.

**Update, recorded 14 Dec 2026: E4b approved and committed.** The owner reviewed and approved E4b, including the clarification on the two kinds of refusal, and made the local Git checkpoint `aacfdb0`, "Phase 1 Task 2 Group B: E4b decision dialog". Not pushed to GitHub. E4b was not build-verified at this checkpoint: the full build still failed on `ProjectDialog` (E4d).

### Stage E4c: "Turn into a decision" in Work (14 Dec 2026)

**Status: implemented, type-checked, tested, and checked in the real app in a browser. Not build-verified: the build still fails on `ProjectDialog` (E4d), the one remaining known error. Awaiting owner review and approval.**

**Decisions confirmed before building (14 Dec 2026):**
1. **Q1, Option B.** Opened from a feedback item, the dialog also ticks that item's deliverable.
   - **Selection integrity:** a deliverable stays ticked while ticked feedback needs it. Nothing is ever ticked or unticked for the person.
2. **Q2, the label.** It stays "Turn into a decision". The feedback record never changes; the button only opens the proposal dialog with the item as a source.
3. **Q3, placement.** After Reply, in the same footer, using the secondary small style.
4. **Copy for two inline notes:**
   - "Needed by the feedback you've ticked."
   - "Also tick {Deliverable} under Affects."
5. **Stale refusals.** Ticks on items that disappear after a stale refusal are removed, and the refusal message explains why.
6. **The dialog session key.** A wrapper and a WeakMap give every open its own session, subject to four conditions you set: a stable key for a dialog object's lifetime, a new session for every `openDecisionDialog` call, no reset on ordinary re-renders, and not relying only on the close path.

**1. Objective.** Bring back the shortcut from a piece of feedback to a proposal, for both people. Make the dialog open with the right choices every time, and never let an invalid combination look valid.

**2. Product reasoning.**
- **Feedback leads to a decision; it doesn't become one.** The button opens the same dialog as "New decision", with the item already ticked. The feedback record itself is never changed (3.9, section 4).
- **Shown only when it could be used.** The button appears only on Received or Responded feedback, the same rule the dialog uses, so it never offers something the dialog would refuse.
- **No hidden fixes.** If ticked feedback needs a deliverable, that deliverable can't be unticked, and the note says why. If someone ticks feedback whose deliverable isn't ticked, the dialog shows a note instead of ticking it for them. The person always sees, and makes, every choice.

**3. Files.**
- Changed: `src/demo/views/WorkView.tsx`, `src/demo/components/DecisionDialog.tsx` and this file.
- Not changed: every other file. A checksum comparison against the pre-E4c copy confirmed this.

**4. Implementation.**

*`WorkView.tsx`:*
- `openDecisionDialog` is taken from `useDemo`.
- **When the button shows:** in each feedback footer, after Reply, when a member exists for the current view (so both roles) and the `stage` already worked out by `feedbackStage` for the tag is `received` or `responded`. There's no second eligibility rule.
- **What it does:** it only calls `openDecisionDialog(p.id, f.id)`, which sets the store's dialog state. Nothing is saved.

*`DecisionDialog.tsx`, three parts:*

**a. The session wrapper.** The default export `DecisionDialog` is now a thin wrapper. It reads `dialog` from the store and renders the real dialog, `DecisionDialogSession`, with `key={sessionKey(dialog)}`.
- `sessionKey` keeps a module-level `WeakMap<object, number>`. The first time it sees a dialog object, it gives that object the next number; after that, it returns the same number for the same object.
- `openDecisionDialog` in the store makes a new object on every call. So every open gets a new key, and React mounts a fresh dialog body.
- Re-renders of the same open keep the same object, so they keep the same key.

**b. The starting choices** (`startingChoices`). When a session mounts, one lazy `useState` works out:
- the eligible feedback list and the deliverable list, as they are at that moment
- **ticked feedback:** the item it was opened from, but only if that item is eligible
- **ticked deliverables:** that item's deliverable, when the project has several

**c. Controlled checklists.** `selectedSources` and `selectedAffects` hold what is ticked, and the boxes show that state.
- `needed` is the set of deliverables that ticked feedback belongs to.
- **Unticking a held deliverable is refused.** `toggleAffect` won't untick a deliverable that is both ticked and needed. The box carries `aria-disabled="true"` and the note "Needed by the feedback you've ticked."
- **Ticking feedback never ticks its deliverable.** `toggleSource` only ticks or unticks the item. If the item's deliverable isn't ticked, the row shows "Also tick {Deliverable} under Affects."
- **On submit,** the two lists come from this state instead of `FormData`. Every E4b check, message, refusal, lock and the one `update` are unchanged.
- **After a stale refusal,** the lists refresh as in E4b, and ticks on items no longer listed are removed.

**How a dialog lives and dies (the lifecycle).**
- **Mounting is not the same as opening.**
  - `DemoApp.tsx` renders `<DecisionDialog/>` only while the store's `dialog` is a decision dialog. Closing sets it to `null`, which removes the component; the next open mounts a new one. So after a normal close, lazy starting values do run again.
  - But React keeps a component when the same type renders in the same place, even if its props change.
- **The probe before coding showed the gap.** Opening a second dialog without closing the first kept the old form, title and ticks. A close and an open landing in the same instant would do the same, because the state never passes through `null`.
- **The key fixes it without relying on closing.** Each new dialog object means a new key, so React throws the old body away and mounts a new one.
- **The dependency, kept on record.** This relies on `openDecisionDialog` creating a new object on every call (`store.tsx`, line 138). A future store change must keep that.

**5. Technical concepts.**
- **`key` in React.** When a component's key changes, React treats it as a different component: it unmounts the old one, with all its state, and mounts a new one. That's the standard way to reset a component's state.
- **`WeakMap`.** A map whose keys are objects. Once nothing else refers to an object, its entry can be cleared away automatically. That suits one-off dialog objects.
- **Controlled versus uncontrolled inputs.** An uncontrolled checkbox keeps its own ticked state in the browser. A controlled one shows whatever React state says (`checked={...}`) and reports clicks through `onChange`. Controlling them is what lets the dialog refuse an untick.
- **`aria-disabled` versus `disabled`.** A `disabled` box can't be focused and is left out of the form. `aria-disabled` keeps it focusable and announced to screen readers, while the code refuses the change.
- **Lazy `useState`.** The function passed to `useState` runs once per mount. Combined with the key, that means once per open.

**6. Design decisions.**
- **Notes reuse existing styles.** Both notes use the `meta` style inline, so they add no new styling.
- **Linked for screen readers.** Each note is tied to its checkbox with `aria-describedby`, so the reason is read out with the box.
- **The button keeps the earlier demo's look and place.**

**7. Testing.**

| Check | Result |
|---|---|
| Strict type check | 0 errors in both files |
| Whole project | 1 error, in `ProjectDialog` (E4d), the same as after E4b. 0 new. |
| Lint (`oxlint`) | Clean on both files |
| Full build | Fails on `ProjectDialog` only, as expected |
| E4c browser checks | 67 of 67 pass |
| E4b browser checks | 57 of 57 pass (plus the same INFO line as before) |
| E4a browser checks | 26 (one expectation flipped in E4b), 18, 20, 13: all pass |
| SSR behaviour tests | 28 of 28 pass (one expectation flipped in E4b) |
| Regression | E2 33, E3b 34 pass. E3a 28 pass with one expectation flipped (below). |
| Scope | Only `DecisionDialog.tsx` and `WorkView.tsx` changed in `src`, `public` and `docs` |

*The flipped E3a expectation.* One E3a check, run for each role, said Work shows no "Turn into a decision". E4c restores the button on purpose, so those two checks failed when run unchanged. They were rerun with only that expectation reversed (exactly one button, on f4), and everything else in them passes.

*What the 67 E4c checks cover.* They count real saves, records, events, messages and navigations.
- **The button, both roles:**
  - f4 (Received) shows it, after Reply, in the right style
  - V01 and V02 feedback (Resolved) shows none
  - f4 with a designer reply (Responded) shows it
  - with V03 approved, f4 still shows it (C3)
  - an open reply form keeps it, and replying still works
- **Opening is read-only:** a double click gives one dialog, 0 saves and 0 navigations, with the data unchanged. Cancel gives 0 saves.
- **Proposing from Work** (designer, then client):
  - 1 save and one navigation to Decisions
  - E4b's exact records, with `proposedBy` and `authorId` set to the right member
  - 0 agreements, feedback untouched
  - Work then shows f4 "In a decision" with no button
- **Selection integrity** (fixture with Signage and two feedback items on Signage V01):
  - opening from fsg ticks fsg and Signage
  - Signage is held: a click or Space leaves it ticked
  - unticking fsg lifts the hold without unticking Signage, and Signage can then be unticked
  - ticking fsg without Signage shows the row note and doesn't tick Signage; submitting gives the existing message, with 0 saves
  - with two items on Signage, unticking one keeps the hold and unticking both lifts it
  - f4 and fsg ticked hold both deliverables, and proposing saves both sources and both deliverables
  - opening from Decisions starts with nothing ticked
  - no interaction saved anything before a successful submit
- **Stale refusals (test page):**
  - **fsg deleted:** refused with 0 saves; fsg and its tick removed, and Signage is no longer held; the retry saves.
  - **Signage deleted:** refused with 0 saves; the lists refresh to one deliverable, with the checklist hidden; the retry names Wordmark.
- **Session resets, real app.** Your four scenarios, each run after closing with Cancel, Escape, a backdrop click and a successful proposal:
  1. A, close, B
  2. A, close, A
  3. Work, close, Decisions
  4. Decisions, close, Work

  Before each close the test typed a title and ticked everything. Every reopen gave a new form element, an empty title and exactly the right starting ticks. A refusal followed by Cancel and a reopen also started fresh.
- **Session key, test page:**
  - opening another item without closing gives a new session
  - opening the same item again without closing gives a new session
  - a close and an open in the same instant gives a new session, for a different item or the same item
  - two opens in the same instant: the last one wins, as a new session
  - **The same open survives everything that should keep it:** two store updates, typing and ticking left the same form, the same title and the same ticks.
- **No unexpected console errors.**

*Test corrections along the way* (test code only, not app code):
- Playwright refuses to click an `aria-disabled` box, so the test forces that one click to check that the dialog itself refuses it.
- One fixture was first written on the wrong port, which has its own storage.
- One refusal test first left required fields empty, so it met the required-fields message instead of the refusal.

**8. Learning exercises.**
1. Why wasn't a lazy `useState` enough on its own to reset the dialog? Describe the case that kept the old title.
2. What does changing a component's `key` do, and why does the key come from the dialog object rather than from the feedback id?
3. Why is the held deliverable `aria-disabled` rather than `disabled`?

**9. Issues and limitations.**
- **The session key depends on the store** creating a new dialog object per open (noted in the code).
- **Store limitation 6d is unchanged.** Opening the dialog and the hold write nothing, and the dialog's checks and lock from E4b still apply.
- **The full build still fails** on `ProjectDialog` (E4d).

**10. Status.**

| | |
|---|---|
| Implemented | Yes |
| Type-checked | Yes, 0 errors in both files; whole project 1 known error (E4d) |
| Tested | Yes, the results above |
| Build-verified | No, the build fails on `ProjectDialog` (E4d) |
| Browser-tested | Yes, the real app plus the test page |
| Approved | Pending your review |

**What's next.** E4d makes `ProjectDialog` compile-safe, then runs the first full build and whole-project lint.

E4c is awaiting your review. E4d hasn't started.

**Update, 14 Dec 2026: E4c approved.** The owner completed the final review and approved E4c ("Turn into a decision" in Work). The owner also confirmed that all three E4c files (`WorkView.tsx`, `DecisionDialog.tsx`, this file) were copied correctly into the project.
- **Implementation:** complete.
- **Owner approval:** approved after final review.
- **Tests as reported:**
  - 67 of 67 E4c browser checks
  - earlier regression suites passing, with the documented E3a expectation change (above: the button is now shown on f4 by approval)
  - E4a and SSR suites passing, with the expectation changes documented in E4b
- **Type check:** 0 errors in the two E4c source files.
- **Whole project:** one known error remains, in `ProjectDialog.tsx`, assigned to E4d.
- **Full build:** not yet successful, because of that known `ProjectDialog` error. Owner approval of E4c is not build verification.
- **Git checkpoint:** pending. No commit hash has been supplied yet, so none is recorded here.
- **Update, 14 Dec 2026: E4c committed.** The owner made the local Git checkpoint `78f73f9`, "Phase 1 Task 2 Group B: E4c turn into a decision". Not pushed to GitHub.
- **E4d:** not started. A proposal was prepared on 14 Dec 2026 and is awaiting the owner's review. Nothing in E4d is approved, implemented or verified.

### Stage E4d: ProjectDialog, and the first full build (14 Dec 2026)

**Status, kept separate:**

| | |
|---|---|
| Implemented | Yes |
| Tested | Yes, the results below |
| Build-verified | Yes: `npm run build` succeeded for the first time in Stage E |
| Approved | Pending your review |

**Decisions confirmed before building (14 Dec 2026):**
1. **The approved E4 plan (decision 4) stands.** `ProjectDialog` stays unreachable and creates nothing: no records, no id, no success message, no navigation. Real project creation is Task 4.
2. **Message for a complete form:** "Creating a project isn't available in this demo yet.", shown through the existing form-error box. The dialog stays open.
3. **The one lint warning in `public/legacy/app.js`** is accepted as out of scope. The legacy file is not touched.

**1. Objective.** Remove the last type error so the whole project type-checks and builds. Do it without creating projects in the old shape.

**2. Product reasoning.** The old dialog saved a single project record holding the client, the designer, the brief and nested lists. Under the approved model that's several linked records: people, members, the first brief revision, the direction with its first revision and round, and a first deliverable. Saving the old shape would put a project in the demo that no screen can read correctly. That's why the E1 amendment removed every way to open this dialog. Creating projects properly is Task 4. Until then, the dialog stays harmless.

**3. Files.**
- Changed: `src/demo/components/ProjectDialog.tsx` and this file.
- Not changed: every other file in `src`, `public` and `docs`, confirmed by checksums. Running the build rewrote `dist/`, which is generated build output and not part of the source.

**4. Implementation.**
- **The error was:** `ProjectDialog.tsx(32,7): error TS2353: Object literal may only specify known properties, and 'client' does not exist in type 'Project'.`
  - **Why:** under Revision 8, `Project` holds only `id`, `name`, `type`, `meetLink`, `archivedAt` and `createdAt`. The dialog built the old shape.
  - TypeScript reports only the first unknown property. The same object also had `designer`, `intent`, `direction` and the old nested lists, and lacked `meetLink` and `archivedAt`.
- **Removed:** building that object, the id generation, the `update` call, the success message, the navigation, and the imports only they used (`useNavigate`, `demoPath`, `getProject`, `nowISO`, the `Project` type, `state` and `update`). The compiler's `noUnusedLocals` would otherwise flag them.
- **`submit` now does:**
  1. stops the browser's own submit
  2. checks the required fields exactly as before (same message, focus on the empty field)
  3. for a complete form, shows "Creating a project isn't available in this demo yet." and stops
- **Unchanged:** the form, labels, limits, the five types, the hint, Cancel, Escape, backdrop closing and the initial focus.
- **Not touched:** `DemoApp.tsx` still renders the dialog for a `project` dialog. `openProjectDialog` stays in the store (the approved Stage D contract). Nothing calls it.

**5. Technical concepts.**
- **Excess-property checking.** When you write an object literal straight into a typed variable, TypeScript rejects properties the type doesn't have. It catches leftovers from an old model.
- **`tsc -b` versus `tsc -p`.** `npm run build` uses `tsc -b`, which checks every project listed in `tsconfig.json` (the app and the Vite config). `tsc -p tsconfig.app.json` checks only the app. Both now report 0 errors.
- **A build has two halves:** the type check (`tsc -b`) and the bundling (`vite build`). Before E4d the first half stopped the second.

**6. Design decisions.**
- **The message uses the existing form-error box,** so it looks and behaves like every other dialog message, including being announced as an alert.
- **The dialog stays open with the fields kept,** so nothing the person typed is lost.

**7. Testing.**

| Check | Result |
|---|---|
| Whole project `tsc -p tsconfig.app.json` | 0 errors (was 1) |
| Whole project `tsc -b` | 0 errors, exit 0 |
| `oxlint` on `ProjectDialog.tsx` | Clean |
| Whole-project lint, `npm run lint` | Exit 0, 0 errors, 1 warning: `public/legacy/app.js:184:12`, catch parameter `err` unused (accepted, out of scope) |
| Production build, `npm run build` | Succeeded: `tsc -b`, then `vite build`, 58 modules, `dist/` written |
| E4d browser checks | 24 of 24 pass |
| E4c | 67 of 67 |
| E4b | 57 of 57 (plus the same INFO line) |
| E4a | 26 (flipped in E4b), 18, 20, 13: all pass |
| SSR | 28 of 28 (flipped in E4b) |
| E2 / E3a / E3b | 33 / 28 (flipped in E4c) / 34: all pass |
| Scope | Only `ProjectDialog.tsx` changed in `src`, `public` and `docs` |

*What the 24 E4d checks cover.*
- **Real app:**
  - for both roles, the Projects page shows the two projects and has nothing that opens the dialog
  - `/demo?new=1` shows the Projects list with no dialog
  - Fenwick House and Lumen Ceramics each open all six sections
  - browsing changed no data
- **On a test page** outside the project (it exposes `openProjectDialog`, since nothing in the app opens the dialog):
  - it opens with focus on the project name
  - the form is unchanged: four required fields, five types, the hint, both buttons
  - Cancel, Escape and the backdrop each close it, with 0 saves and no navigation
  - each empty field, and a name of spaces only, gives the required message with focus on that field and 0 saves
- **A complete form, tested with two different types:**
  - the unavailable message shows, the dialog stays open, and the fields are kept
  - **0 store writes, 0 project records, 0 History events, 0 success messages, 0 navigations**
- **Further edge cases:**
  - three submits in one go give the same result
  - emptying a field afterwards brings back the required message
  - Cancel then closes it with 0 saves
- **No unexpected console errors.**

**8. Learning exercises.**
1. Why would saving the old project shape have been worse than showing a message?
2. What does `noUnusedLocals` have to do with removing the save code?
3. What are the two halves of `npm run build`, and which one was failing before E4d?

**9. Issues and limitations.**
- **Project creation is unavailable** until Task 4, as approved.
- **The marketing link** "Start a new project" (`/demo?new=1`) lands on the Projects list. It's noted for Task 12.
- **The one legacy lint warning stays,** as decided.

**What's next.** E4d completes Stage E's planned migration. Next is your review of E4d, then the Git checkpoints for E4c and E4d.

E4d is awaiting your review.

**Update, 14 Dec 2026: E4d approved.** The owner reviewed and approved E4d. `ProjectDialog.tsx` matches the approved scope, and the reported type check, lint, production build and regression results were accepted. The legacy lint warning in `public/legacy/app.js` is accepted as out of scope.

| | |
|---|---|
| Implemented | Yes |
| Tested | Yes (24 E4d browser checks and all earlier suites) |
| Build-verified | Yes (whole project 0 type errors, `npm run build` succeeded, lint 0 errors and 1 accepted legacy warning) |
| Approved | Yes, by the owner after review (14 Dec 2026) |
| Git checkpoint | Pending. Claude's working copy is not a git repository, so the owner makes the E4c and E4d commits locally. No hash is recorded until the owner supplies it. |

**Update, 14 Dec 2026: E4d committed.** The owner made the local Git checkpoint `d3e1907`, "Phase 1 Task 2 Group B: E4d ProjectDialog and first full build", after E4c's `78f73f9`. The working tree is clean. Not pushed to GitHub. With E4d committed, Stage E's planned migration is complete and checkpointed.

---

## Phase 1: remaining work after Task 2 (14 Dec 2026)

### Lifecycle audit, decisions and working rules

**The audit.** After Stage E, a read-only audit traced the whole lifecycle against Revision 8:
- **What worked:** the middle loop of an existing project (feedback, decision, version, review) with its history connected.
- **What was missing:** creating a project, a deliverable or a first version; setting the current version; concepts; comparisons; direction editing; small fixes; reopening; editing decisions; call notes.
- **The verdict:** a new project couldn't get from brief to approval.

The owner accepted the audit and approved four batches:
1. **Lifecycle backbone:** navigation, projects, deliverables, V01, current version, Overview.
2. **Feedback and decision lifecycle:** small fix, reopening, decision edits, Needs discussion, decision replies.
3. **Direction and concepts:** direction editing, comparisons and picks, concepts, direction-changing decisions.
4. **Conversation, polish and release:** call notes, the Meet link, artwork polish, marketing links, final checks.

**The owner's decisions (14 Dec 2026):**
1. A new version still can't start while the latest is a draft or in review.
2. The designer's notes form stays removed. The client gives feedback; the designer replies.
3. Version content is parametric artwork (colours, spacing, italic, rope, subline), plus title and summary. No image uploads in Phase 1.
4. Conversation follows Revision 8 exactly: feedback replies, decision replies, call notes and the Meet link. No free-form chat.
5. The store's stale-state limitation (6d) gets a contained fix.
6. A minimal Playwright setup goes into the repository.
7. V01 needs an agreed direction.
8. Fenwick and Lumen's seed history stays unchanged. New records come only from real interactions.
9. The four-batch order is approved.

**Working rules from now on:**
- one plan and one approval per batch
- complete replacement files with exact paths
- the owner does all Git work
- this file is updated after every batch
- eight statuses are kept apart: Planned, Implemented, Tested, Build-verified, Owner-reviewed, Owner-approved, Copied into the original project, Verified in the original project

Phase 2 isn't started until the owner confirms Phase 1 is complete.

### Batch 1: lifecycle backbone (14 Dec 2026)

**Status:**

| Status | |
|---|---|
| Planned | Yes (plan approved 14 Dec 2026, with Q1 to Q6) |
| Implemented | Yes |
| Tested | Yes: 23 repository tests, plus the earlier suites (below). After the review correction: 24 (see below) |
| Build-verified | Yes: `tsc -b` 0 errors, `npm run build` succeeds, lint 0 errors (1 accepted legacy warning). Rerun after the correction |
| Owner-reviewed | Yes (14 Dec 2026): one issue found, in `reset`, and corrected (see "Batch 1 review correction") |
| Owner-approved | Not yet |
| Copied into the original project | Not yet confirmed |
| Verified in the original project | Not yet confirmed |

**Plan decisions confirmed by the owner (14 Dec 2026):**
1. A new project takes one to five direction words picked from the client's brief (`source: 'brief'`). They are a starting point, not the Direction editor (Batch 3).
2. The designer and client are chosen from the demo's three fixed people, and they must differ.
3. Editing a draft adds no History line, because the model has no event for it. Changes must persist, and sent versions are fixed.
4. Pages show the current version when one is chosen, otherwise the latest with "No current version selected".
5. History wording must use existing event types only.
6. The Review page is removed. Its behaviour moves into `ReviewPanel` on each version's page.

#### 1. Objective
Make a brand-new project able to travel the whole backbone in the browser:
1. brief and direction words
2. agreed direction
3. deliverable
4. V01, editable while a draft
5. review and approval
6. current version
7. Overview's next step
8. a second round through a decision

All of it is recorded in History and saved in the Revision 8 shape.

#### 2. Product reasoning
- **Five sections, not six.** Review is about one version, so it belongs on that version's page (model conflict 11). Approving next to the work and its feedback keeps the decision in context.
- **The brief's own words start the direction.** Ticking words from the client's text, instead of typing new ones, keeps the direction honest to what the client actually said. That's the point of Mysa.
- **Latest, current and approved stay separate.** The newest version isn't automatically the one that represents the deliverable. The designer chooses it, and only from work the client has seen (C1). After an approval the designer is asked, not overridden (Q7).
- **Overview says what to do next.** It's worked out from the records for whoever is looking, so it can't drift from the real state.

#### 3. Files

| File | New or replaced | What changed |
|---|---|---|
| `src/demo/store.tsx` | Replaced | 6d fix; two new dialog kinds |
| `src/demo/lib.ts` | Replaced | Five `SECTIONS`; new `shownVersion`, `briefWords`, `isWordInBrief`, `nextStep` |
| `src/demo/DemoApp.tsx` | Replaced | Mounts the deliverable and version dialogs |
| `src/demo/views/ProjectPage.tsx` | Replaced | `/review` redirects to Work; five sections |
| `src/demo/views/WorkView.tsx` | Replaced | Version page with the review panel, marks, set current, the approval prompt, deliverable tools, V01 and draft editing |
| `src/demo/views/OverviewView.tsx` | Replaced | Next step, deliverables list, current or latest |
| `src/demo/views/ProjectsView.tsx` | Replaced | "New project" (designer); one tag per deliverable |
| `src/demo/views/HistoryView.tsx` | Replaced | Deliverable names in the label column when there are several |
| `src/demo/components/ProjectDialog.tsx` | Replaced | Real project creation |
| `src/demo/components/ReviewPanel.tsx` | New | The review logic, moved from `ReviewView.tsx` |
| `src/demo/components/DeliverableDialog.tsx` | New | Add and rename deliverables |
| `src/demo/components/VersionDialog.tsx` | New | Create V01, edit a draft, live artwork preview |
| `src/demo/components/sessionKey.ts` | New | The E4c session key, shared by the three new dialogs |
| `src/demo/views/ReviewView.tsx` | **Deleted** | Its logic lives in `ReviewPanel.tsx` |
| `src/styles/baseline.css` | Replaced | Small additions: deliverable rows, quiet marks, the version form, word picks |
| `package.json`, `package-lock.json` | Replaced | `@playwright/test` dev dependency; `test:e2e` script |
| `playwright.config.ts` | New | Test runner settings |
| `tests/e2e/*.ts` | New | Seven files, 23 tests |
| `tsconfig.node.json` | Replaced | Also type-checks the tests and config (DOM types added for browser code inside tests) |
| `.gitignore` | Replaced | Ignores Playwright's output folders |

Unchanged: `types.ts`, `seed.ts`, `docs/data-model.md`, `Shell.tsx` (it reads the sections from `lib.ts`), `DecisionDialog.tsx`, `DecisionsView.tsx`, `DirectionView.tsx`.

#### 4. Implementation

**How the pieces connect:**

```text
Projects ── New project ──► ProjectDialog ──► one update():
                                              project, 2 members, brief r1,
                                              direction + revision 1 + words,
                                              round 1, [deliverable], events
                                                   │
Direction ── both agree (existing) ◄──────────────┘
    │
Work ── Add a deliverable ──► DeliverableDialog ──► deliverable + deliverable.added
    │
    ├── Create V01 ──► VersionDialog ──► version (draft) + version.created
    │                      ▲
    ├── Edit draft ────────┘ (same dialog, no event)
    │
    └── version page: VersionSheet → ReviewPanel → feedback → margin
            │              │                                  │
            │              send / approve / request changes   Set as current
            │              (moved unchanged)                  (+ approval prompt)
            ▼
Decisions (existing) ── agree ── Start V02 ──► back to the version page
```

**Project creation (`ProjectDialog.tsx`).**
- **The form:** name, type, designer and client (chosen from `state.people`), the brief, the brief's words as checkboxes, and an optional first deliverable.
- **Checks:** `canCreate` tests every rule (designer view, fields, different people, one to five unique words that all appear in the brief). It runs before the save and again inside it.
- **Saving:** `createProject` writes every record inside one `update`, so a refusal or a failed save leaves nothing behind.
- **Ids** are readable and built from the project's name, like the seed's (`harbour-bakery-direction-r1`), with a number added if the name is already used.

**Deliverables (`DeliverableDialog.tsx`, `WorkView.tsx`).**
- **Adding:** creates a deliverable with the next position and no current version, and records `deliverable.added`.
- **Renaming:** records `deliverable.edited` ("Renamed Signs to Signage."). Names are unique in a project, ignoring case. A rename to the same name closes the dialog without saving.
- **Reordering:** swaps two positions with no History line, because it's presentational.

**Versions (`VersionDialog.tsx`).**
- **Creating V01:** allowed only for the designer, with an agreed direction, on a deliverable with no versions (`canCreateFirst`). It saves a draft with `madeFromDecisionRevisionId: null` and records `version.created` ("Wordmark V01: Honest serif.").
- **Editing:** allowed only on a draft (`canEditDraft`). It changes title, summary and artwork, and adds no event.
- **The preview** is the real `ArtFigure`, built from the form's current values.

**Current version (`WorkView.tsx`, `setCurrent`).**
- **Who and what:** the designer, on a sent version that isn't already current.
- **What it saves:** `currentVersionId` changes in place (the one in-place edit Revision 8 allows), and a `version.set_current` event is recorded.
- **The prompt:** "V0N was approved. Set it as current?" appears when `isApprovedNotCurrent` is true.

**Review (`ReviewPanel.tsx`).**
- The Review page's block moved here unchanged.
- **One change:** the "Open the feedback" link, which pointed at the same page, became a sentence saying the note is below.
- **Kept on the version page:**
  - "Made from Decision NN: {exact statement}" (C5)
  - the approval explanation

**Overview (`nextStep` in `lib.ts`).** The first match wins:
1. the direction (agree it, or wait)
2. decisions waiting for this person
3. no deliverables (add one, or wait)
4. then, for each deliverable: create V01, send a draft, review, start a version from an agreed decision, decide on changes, set an approved version as current

**The 6d store fix (`store.tsx`).**
- **Before:** `update` cloned `state`, the value from the current render. Two actions in the same instant both cloned the same old copy, so the second save overwrote the first.
- **Now:** a ref, `latest`, holds the most recently saved state. `update` clones it; after a successful save it sets `latest.current` and then `setState`. A failed save changes neither. `reset` updates the ref too.

**Fixed while testing:**
- **Two missing pieces of approved behaviour.** Running the old E3b suite showed that moving review onto Work had dropped the approval explanation, and shortened "Made from" to just the decision number. Both are back on the version page.
- **Contrast.** The deliverable tool buttons first used the light button style, which is meant for dark panels. They now use the secondary style, which has proper contrast on white.

#### 5. Technical concepts
- **A ref versus state.** `useState` values belong to a render: a function created during a render sees that render's values (a "stale closure"). `useRef` is one box that every render shares, and writing to it doesn't re-render. The store keeps the latest saved state in a ref so the next action always starts from it, and keeps `state` for drawing the screen.
- **Atomic updates.** Every new action writes all its records inside one `update` callback, which works on a copy and saves it once. If a check inside returns early, no records are added. If the save fails, nothing changes.
- **Checking twice.** Each action checks its rules against what's on screen, before saving, and again inside the save, against the latest saved state. Since the 6d fix, the second check can catch a change the screen hasn't shown yet.
- **Derived values in one place.** `shownVersion`, `nextStep`, `currentVersion` and `approvedVersion` are pure functions in `lib.ts`. Pages call them and never store their answers.
- **Playwright tests.** A test opens the real app in Chromium, clicks like a person, and checks both the screen and the saved data. `addInitScript` installs the counting probe before the app's own code runs.

#### 6. Design decisions
- Marks (Current, Latest, Approved) are quiet mono text in the accent colour, not badges.
- The approval prompt uses the accent's soft background with a top rule, inside the margin.
- The version form shows the preview beside the fields on wide screens, and stacks on phones. A check at 390 px wide found no sideways scrolling.
- With one deliverable, its name now shows above the version tabs, so the designer's Rename sits next to it.

#### 7. Testing

| Check | Result |
|---|---|
| `tsc -b` (app, Vite config, tests) | 0 errors |
| `npm run lint` | 0 errors, 1 accepted legacy warning |
| `npm run build` | Succeeds |
| Repository tests (`npm run test:e2e`) | 23 of 23 pass |
| E2 browser suites | 33 and 8 pass |
| E3a | 28 pass (with the E4c flip) |
| E3b | 34 pass, adapted to the version pages |
| E4a | 26 (adapted), 18, 20, 13 pass |
| E4b | 57 pass |
| E4c | 67 pass |
| E4d | Dialog checks superseded; its 7 real-app checks pass (adapted) |
| SSR behaviour tests | 28 pass |
| Phone width (390 px) | No sideways scrolling on Work or the version form |
| Scope | Only the files listed in point 3 changed; `types.ts` and `seed.ts` unchanged |

*The 23 repository tests:*
- **Navigation (3):** five sections, `/review` redirects, Work opens on the current version with its review panel.
- **Project creation (6):**
  - only the designer can create
  - each invalid form is refused with 0 saves
  - only the brief's words are offered
  - a valid project writes exactly the expected records in 1 save and 1 navigation, with Fenwick and Lumen untouched
  - a failed save leaves nothing, and the retry works
  - three submits in one instant make one project
- **Journey (2):**
  - a new project goes from the brief through V01, draft edits, changes requested, set current, a decision, V02, approval and the prompt, then set current again, with History's 13 events in order
  - Overview's next step for each person
- **Deliverables (3):**
  - Lumen can add one, but V01 waits for the direction
  - unique names, rename recorded, reorder not recorded
  - History and Projects name deliverables
  - the client has no controls
- **Store (3):**
  - two agreements in the same instant both persist
  - a failed save changes nothing, and the next action builds on the real saved state
  - reset restores the seed
- **Regression (6):** History order, Lumen agreement, feedback and replies, approve and decide and start V04 (with one save for three clicks), the E4b deliverable rule, and no console errors on the main pages.

*Expectations changed in the earlier suites, each on purpose:*
1. **E3b and E4a** opened `/review`. They now open each version's page in Work.
2. **E3b** compared two review blocks on one page. Each version now has its own page, so the same checks run on two pages. The "Open the feedback" click is gone, because the feedback is on the same page.
3. **E4d's dialog checks** tested the inert dialog that Batch 1 replaced. The project-creation tests cover the real dialog. E4d's check that "nothing opens the project dialog" now expects "New project" for the designer.
4. **E4a fix 3's INFO line** (two cards agreed in the same instant) now shows 2 saves, and the repository test confirms both agreements survive. Before the fix, one was lost.
5. **E4b's INFO line** (a scripted change plus a submit in the same instant) now shows the dialog's inner check refusing the proposal, and the injected change surviving. Before, the injected change was overwritten. This is the first time the inner check has been reachable.

#### 8. Learning exercises
1. Explain, using the word "closure", why two clicks in the same instant used to lose one agreement, and how `latest.current` fixes it.
2. Trace what `createProject` writes. Which records point at which, and why does the round point at direction revision 1 and not at the direction?
3. Why does `shownVersion` prefer the current version, and why can the client's latest differ from the designer's?
4. Read `nextStep`. Which step does the client see after the designer sends V01, and why?
5. Run `npm run test:e2e`, then open `tests/e2e/store.spec.ts` and explain what `failNextSave` proves.

#### 9. Issues and limitations
- **The Edit draft dialog's stale-version refusal** (a version sent while the dialog is open) can't be reached in the app, because the open modal blocks everything else. It is covered by the inner check in code, not by a test.
- **The marketing site's "Start a new project" link** (`/demo?new=1`) still lands on the Projects list. It's planned for Batch 4.
- **Project name, type and the Meet link** can't be edited yet (Batch 4). Brief revisions and word editing come in Batch 3.
- **Playwright on a new machine** needs `npx playwright install chromium` once.

#### 10. Interview summary
> I extended a React and TypeScript collaboration app so a project can be created and taken through its whole first cycle. Creating a project writes several linked records at once (members, the client's original brief, the first direction revision with words taken from that brief, and the first agreement round) inside one atomic update, checked twice so a failure leaves nothing half-made. I separated "latest", "current" and "approved" versions: two are worked out from the records, and only the designer sets current. I fixed a stale-closure bug in the store by keeping the latest saved state in a ref, and I added Playwright tests that click through the real app and check the saved data, including same-instant clicks and failed saves.

**What's next.** Batch 2, the feedback and decision lifecycle, once Batch 1 is reviewed and approved.

#### Batch 1 review correction: `reset` and failed saves (14 Dec 2026)

**What the owner found.** In `src/demo/store.tsx`, `reset` called `save(fresh)` but didn't check the answer. It then set `latest.current` and called `setState(fresh)` whatever happened. If saving the seed failed, the screen and the ref showed a reset demo, while localStorage still held the old data. That broke the rule every other save follows: a failed save changes nothing.

**Why it mattered.** After a failed reset, the screen and storage disagreed. The next action would have built on the seed in memory and saved it over the real data, silently throwing the user's work away.

**The correction (only `reset` changed).**
- `reset` now returns straight away if `save(fresh)` returns `false`.
- Only a successful save updates `latest.current`, calls `setState(fresh)` and shows "Demo data restored."
- On failure, `save` itself shows the existing message, "Could not save. Browser storage may be full or turned off.", and the in-memory state stays as it was.
- `Shell.tsx` is unchanged, so the button still returns to the Projects list after the attempt; the data there is the unreset data. This is noted, not changed.

```text
reset()
  fresh = seedState()
  save(fresh) ── fails ──► error message; ref, screen and storage unchanged
       │
    succeeds
       ▼
  latest.current = fresh  →  setState(fresh)  →  "Demo data restored."
```

**Concept: one rule, every path.** The store has two ways to change data: `update` and `reset`. A rule like "a failed save changes nothing" only holds if every path follows it. The fix makes `reset` use exactly the same order as `update`: save first, then change the ref, then the screen.

**New test.** `tests/e2e/store.spec.ts`, "a failed reset save resets nothing, on screen or in storage":
1. Add Signage to Fenwick.
2. Make the next save fail, then press Reset.
3. Expect the error message, no "Demo data restored.", and storage unchanged.
4. Without reloading (so the page can't simply reread storage), open Fenwick's Work page and expect Signage still there.
5. Add Menu, and expect Wordmark, Signage and Menu saved. That shows the next action built on the unreset data.

Run once against the old `reset`, this test failed. With the correction it passes.

**Results after the correction.**

| Check | Result |
|---|---|
| `tsc -b` | 0 errors |
| `npm run lint` | 0 errors, 1 accepted legacy warning |
| `npm run build` | Succeeds |
| Repository tests | 24 of 24 pass (23 earlier, plus the new one) |
| Scope | Only `src/demo/store.tsx` and `tests/e2e/store.spec.ts` changed, besides this file |

**Learning exercise.** Explain why updating the screen before checking the save is risky, using the next action after a failed reset as the example.

### Batch 1 layout fix: decision cards (16 Dec 2026)

**The issue (owner review, Group 3).** On the Decisions page, decision cards spilled out of their boxes and ran under the "How decisions work" panel. The agreement rows, the "Not yet agreed" labels, the buttons and the explanatory text could also extend outside the card. It happened on pending and agreed cards, in the Designer and Client views.

**How I reproduced it.** The screenshots didn't reach me, so I rebuilt the case myself. Text with spaces wrapped fine. The trigger was a long string with no spaces, such as a pasted link or a file name, in a statement or reason. With one such string, every card on the page widened together: at a 1280px window, the cards' right edge reached 1310px, past the panel and past the window, so the whole page scrolled sideways. This happened in both views and at every width I tried (1280, 1100, 900, 390).

**Root cause (three parts, found by measuring).**
1. Nothing in the stylesheet allowed an unbroken string to break, so it kept its full width.
2. `.stack` (the column of cards) was a grid with no column size. A grid with no column size gets one `auto` column, and an `auto` column grows to fit its widest item. Grid items also refuse to shrink below their content by default (`min-width: auto`). So the long string made the column wider than `.stack` itself, and because every card shares that column, every card widened. `.stack` already had `min-width: 0`, which stopped `.stack` growing but not its column spilling out of it, over the panel.
3. The same pattern repeated inside the card: `.decision` had an `auto` column, the "What changes / What stays" pair (`.cs`) used `1fr 1fr` (which also refuses to shrink below content), the flex `.label` in the card head kept its content width, and agreed cards (`.record`) had no `min-width: 0`.

**The correction (CSS only, `src/styles/baseline.css`).**

| Rule | Change | Effect |
|---|---|---|
| `.stack` | `grid-template-columns: minmax(0, 1fr)` | The column is exactly as wide as `.stack` and can't grow past it |
| `.record` | `min-width: 0` | An agreed card can shrink to its column |
| `.decision` | `grid-template-columns: minmax(0, 1fr)`, `min-width: 0`, `overflow-wrap: anywhere` | The card's own column fits the card; long unbroken text breaks where it has to |
| `.decision__head` | `flex-wrap: wrap`, gap `8px 16px` | The label and status move to two lines when there isn't room |
| `.decision__head > .label`, `.decision .agreement__row > *`, `.decision .actions > *` | `min-width: 0` | Every flex child in the head, the agreement rows and the action row can shrink to the card |
| `.cs` | `repeat(2, minmax(0, 1fr))` | The two columns share the card width instead of growing to their content |

**`.agreement__row` and `.actions`, inspected as asked.** Both were already flex rows with `flex-wrap: wrap`, so they could move a child to a new line. What stopped them was their children: a flex child also refuses to shrink below its content by default, so a child holding a long string was wider than the whole row and wrapping onto a new line didn't help. With `min-width: 0` on the children, plus `overflow-wrap: anywhere` inherited from the card, each child now fits the row, and the row still wraps as before. Buttons keep their existing behaviour: one line on wider screens, wrapping at 640px and below.

**What stays the same.** No text is cut or hidden: `overflow-wrap: anywhere` only breaks a word when it can't fit on its own line, so normal text still breaks at spaces. The panel is still there. Typography, colours, spacing and the data, agreement logic, permissions and workflow are untouched. No TypeScript changed.

```text
Before                                   After
.layout  [ main column ][ panel ]        .layout  [ main column ][ panel ]
.stack     |auto column ------------->   .stack     |minmax(0,1fr)|
             grows to the longest            stays the width of .stack
             string, over the panel          long string breaks inside the card
```

**Concept: why `minmax(0, 1fr)` and not `1fr`.** `1fr` means "a share of the free space", but its minimum is the content's own width, so a long string still wins. `minmax(0, 1fr)` sets the minimum to zero: the column takes its share and never more, and the content has to wrap inside it. This is the usual fix whenever a grid or flex item pushes its container wider.

**Shared `.stack` regression check.** `.stack` is used on other pages too, so I checked them. I took full-page screenshots of the Projects list, Overview, Direction, Work, a version page, Decisions and History for Fenwick, plus Overview and Work for Lumen, in both roles, at 1280px and 390px (36 screenshots), once with the old stylesheet and once with the new one. All 36 pairs are pixel-identical: with the seed data, the change alters nothing anywhere, including on Decisions. It only takes effect when text is too long to fit.

**Other pages with long unbroken text (reported, not changed).** In a throwaway browser state I appended the same long link to every text, summary, description, note and statement in the data, then opened the Projects list, Overview, Direction, Work and History at 1280px and 390px. None of them scrolled sideways and nothing ran past the window. This was a light probe, not a full test like the one for Decisions: it didn't check overlap with each page's side panel element by element. No change was made outside Decisions.

**New test: `tests/e2e/layout.spec.ts`.**
1. Proposes two decisions whose statement, changes, stays and reasons are long unbroken strings (a link and a joined phrase).
2. Both people agree one of them, so the page has a pending card and an agreed one (plus the two seed decisions).
3. For the Client view and then the Designer view, at 1280, 1100, 900 and 390px, it checks:
   - every element inside each card stays within the card's left and right edges
   - no card's content is wider than the card
   - when the panel sits beside the cards, no card reaches under it
   - the page never scrolls sideways
   - each `.agreement__row`, each of its children, `.actions` and each of its children stay inside the card (checked again by name)
4. It checks the long link is still shown in full, so nothing was cut to make it fit.

Run against the old stylesheet, it failed (cards overlapping the panel and the page scrolling sideways). With the correction it passes.

**Results.**

| Check | Result |
|---|---|
| `npx tsc -b` | 0 errors |
| `npm run lint` | 0 errors, 1 accepted legacy warning (`public/legacy/app.js`) |
| `npm run build` | Succeeds |
| Repository tests | 25 of 25 pass (24 earlier, plus the layout test) |
| Layout test on the old CSS | Fails, as expected |
| `.stack` regression screenshots | 36 of 36 identical before and after |
| Scope | Only `src/styles/baseline.css` and the new `tests/e2e/layout.spec.ts` changed, besides this file |

**Interview summary.** "A long unbroken string made every decision card overflow and overlap the side panel. The cause was CSS grid sizing: an implicit `auto` column and `min-width: auto` let the content set the width. I changed the columns to `minmax(0, 1fr)`, let flex children shrink, and allowed long words to break. I wrote a Playwright test that measures every element against its card in both roles at four widths, confirmed it failed before the fix, and compared screenshots of the other pages to show nothing else moved."

**Learning exercise.** Explain why `min-width: 0` on `.stack` didn't stop the overflow, but `minmax(0, 1fr)` on its column did.

### Batch 1 follow-up: Overview "How we got here" status overlap (17 Dec 2026)

**The issue (owner review, after Revision 5).** On the Overview page, in the "How we got here" side panel, a decision waiting for agreement showed its status ("Waiting for agreement") on top of its title. The same entry displayed correctly once both people agreed. The owner confirmed the Revision 5 decision-card fix works; it was not touched.

**How I reproduced it.** The screenshots didn't reach me, so I proposed a decision on Fenwick and opened the Overview, in both views, at 1280, 1100, 900 and 390px. At 1280 and 1100 (where the panel sits beside the page, 300px wide) "Waiting for agreement" was drawn over "Decision 03", the title was squeezed into a column one word wide, and the whole panel ran about 23px past its right edge, so the brief and the "Next" box were also pushed. At 900 and 390 the panel is full width or stacked, and there was no overlap.

**Root cause (measured).** Each entry is a grid: `120px | minmax(0, 1fr) | auto`, with 12px gaps, inside a 300px panel. Status labels never wrap (`.status { white-space: nowrap }`).
1. The `auto` status column asks for the label's full width. "Waiting for agreement" in the 12px mono needs about 178px, but only 156px is left after the date column and the gaps (300 - 120 - 24).
2. The title column (`minmax(0, 1fr)`) gets what's left, which is nothing, so it shrank to 0px. The title's words still have to go somewhere, so they spilled out of that 0px column, under the status that had taken its place.
3. The panel (`.margin`) is itself a grid with an `auto` column, so it grew to fit the widest entry (about 322px) and pushed the other panel blocks past the edge too.

"Agreed" (about 63px) and "In review" (about 87px) fit in the 156px, which is why only the waiting state broke. "Changes requested" and "Needs discussion" are about as long, so they would have broken the same way.

**The correction (CSS only, `src/styles/baseline.css`, scoped to `.margin .trail__item`).** Only "How we got here" matches this selector: the Overview Deliverables list uses the same classes but sits in the main column, and no other page uses them.

| Rule (desktop and tablet, 641px and up) | What it does |
|---|---|
| `.margin .trail__item`: flex with wrap, baseline alignment, 12px column gap, 4px row gap, 132px left padding | The 132px padding holds the date column (120px + 12px gap); the title and status share the remaining 168px and can wrap onto a second line |
| `.meta`: `width: 120px; margin-left: -132px` | The date sits in the padding, in the same place as before |
| `.trail__what`: `flex: 1 1 60px; min-width: 0` | The title fills the space the status leaves; it can't be squeezed below 60px before the status moves down |
| `.status`: `flex: 0 1 auto; min-width: 0; white-space: normal; align-items: flex-start` | A short status stays on the title's line at the right; a long one moves under the title and, if it is still wider than 168px, breaks onto two lines instead of leaving the panel |
| `.status .status__mark`: `margin-top: calc((1lh - 9px) / 2)` | The marker stays centred on the first line when the label wraps |

And below 640px: `.margin .trail__what { overflow-wrap: anywhere }`, so a title with no spaces breaks instead of widening the page. It is limited to phone widths on purpose: in the 168px desktop column it would split normal words such as "Wordmark".

```text
Before (grid)                          After (flex with wrap)
| 120 date | 0 title | 178 status |->  | 120 date | title ............ | short status |
   title words spill under status       | 120 date | title ................... |
   panel grows to ~322px                |          | Waiting for agreement    |   (inside 300px)
```

**Concept: grid columns don't wrap, flex lines do.** A grid row always puts its three columns side by side, so when the content doesn't fit, something has to overflow. A flex container with `flex-wrap: wrap` moves an item to the next line when it doesn't fit. That is what lets the same CSS keep short statuses exactly where they were and move only the long ones.

**What stays the same.** No status value, label, logic, data or markup changed. Agreed and In review entries are pixel-identical to before, at 1280px and 390px, in both views. The phone layout is pixel-identical in every state. The Decisions page and the Revision 5 fix are untouched. The only visible change is the waiting entry itself: its status now sits under the title, wrapping to two lines in the 300px panel, and the panel no longer runs past its edge.

**New test: `tests/e2e/overview-trail.spec.ts`** (two tests: short and long title).
1. Proposes a decision on Fenwick, then checks the Overview in the Designer and Client views at 1280, 1100, 900 and 390px, while it is "Waiting for agreement".
2. Both people agree it, and the same checks run again for "Agreed". "In review" (V03) is checked every time.
3. Per entry it measures the text line by line with a DOM Range (an element's own box can be narrower than its words: before the fix the title's box was 0px wide) and checks:
   - date, title and status never overlap
   - all three stay inside the entry
   - nothing runs past the panel
   - every panel block stays inside the panel
   - the page doesn't scroll sideways
4. It checks the title is shown in full.

On the old stylesheet it fails with "Waiting for agreement: title overlaps status", the reported problem. With the fix it passes.

**Results.**

| Check | Result |
|---|---|
| `npx tsc -b` | 0 errors |
| `npm run lint` | 0 errors, 1 accepted legacy warning (`public/legacy/app.js`) |
| `npm run build` | Succeeds |
| Repository tests | 27 of 27 pass (25 earlier, including the Revision 5 layout test, plus 2 new) |
| New test on the old CSS | Fails with "title overlaps status" |
| Section screenshots (short and long title, waiting and agreed, both views, 1280 and 390px) | Only the waiting entries at desktop changed; all others identical |
| All 36 pages from the Revision 5 check, compared with Revision 5 | 36 of 36 identical |
| Seed projects (Fenwick, Lumen), both views | No problems |
| "Changes requested" and "Needs discussion" forced into the panel | Contained, panel stays 300px |
| Scope | Only `src/styles/baseline.css` and the new `tests/e2e/overview-trail.spec.ts` changed, besides this file |

**Found and not changed (outside this section).** With a 60-character title that has no spaces (for example a pasted file name), the page still scrolls sideways at desktop. Two things cause it: the "Next" box at the top of the same panel ("Agree to Decision 03: ...") can't break the string, and at desktop the title in "How we got here" can't either, because breaking it there would also split normal words. This was the same before the fix. Normal titles with spaces, short or long, are fine. Left for the owner to decide.

**Interview summary.** "A long status label overlapped the title in a narrow side panel. It was a three-column grid with a fixed date column, a flexible title column and a status column sized to its content; the status needed more room than existed, so the title column collapsed to zero and its words spilled under the status. I switched that one component to a wrapping flex layout so short statuses stay inline and long ones drop under the title, verified it pixel by pixel against the old rendering, and wrote a Playwright test that measures the actual text with a Range, because the element boxes hid the overlap."

**Learning exercise.** Explain why the title column ended up 0px wide, and why measuring the title element with `getBoundingClientRect` didn't show the overlap but measuring its text with a Range did.

### Batch 1 follow-up, revision 7: Overview "How we got here" rebuilt as one layout (17 Dec 2026)

**Correction to the revision 6 section above.** Revision 6 did not fix the problem in the owner's project. Its test used only titles with spaces, and its layout depended on the status fitting beside the title. In the owner's test with a 60-character title with no spaces (the screenshots at `localhost:5174`, Designer and Client), "Agreed" and "In review" were cut off at the window edge and the title ran out of the panel. The revision 6 section stays above as the record of what was tried; this section replaces its approach.

**What the owner saw, reproduced exactly.** I proposed a decision titled `wdbDBBDHBDYWDNWDYDBSDHBDYWDNWDYDBSDwdbDBBDHBDYWDNWDYDBSDHBDY` (60 characters, the title field's maximum, no spaces) and opened Overview with the revision 6 CSS:

| Window | Page width with revision 6 | Should be |
|---|---|---|
| 1900px | panel about 810px wide instead of 300px | 300px panel |
| 1536px (a 1920 screen at 125% Windows scaling, the owner's setup) | 1869px: statuses and the end of the title off screen | 1536px |
| 1280px | 1723px | 1280px |
| 390px | 649px while waiting for agreement | 390px |

**The actual root cause.**
1. The title had no way to break a string without spaces at desktop widths (revision 6 added `overflow-wrap: anywhere` only below 640px). A 60-character unbroken title is about 560px wide and can't shrink.
2. The side panel (`.margin`) is a grid with an `auto` column, so it grows to fit its widest unbreakable content. The panel grew to fit the title, and every block in it grew with it: the "Next" box, the brief and "How we got here". The page then scrolled sideways, and at the owner's window width the right end of the panel, where the statuses were, was off screen.
3. The "Next" box repeats the title ("Agree to Decision 03: ...") and couldn't break it either, so fixing the entry alone would still have widened the panel.
4. Revision 6's flex layout put short statuses beside the title. Even with breaking fixed, that kept two different layouts depending on the status length, which is what the owner asked to stop.

**The correction (`src/styles/baseline.css`).** The whole revision 6 block is removed and replaced with one layout, for every status and every width:

| Rule | What it does |
|---|---|
| `.margin .trail__item`: `grid-template-columns: 120px minmax(0, 1fr)`, gaps 12px across and 6px down | A fixed date column and a title column that can't grow past the panel |
| `.meta`: column 1, rows 1 and 2 | The date stays in the left column beside both lines |
| `.trail__what`: column 2, row 1, `min-width: 0`, `overflow-wrap: anywhere` | The title fills the right column, wraps at spaces, and breaks an unbroken string only when it has to |
| `.status`: column 2, row 2, `justify-self: start`, `max-width: 100%`, `white-space: normal`, `align-items: flex-start` | The status is always on its own line under the title, and wraps inside the column if it's ever wider |
| `.status .status__mark`: `margin-top: calc((1lh - 9px) / 2)` | The marker stays centred on the status's first line |
| `.margin__text { overflow-wrap: anywhere }` | The "Next" text breaks an unbroken title instead of widening the panel |

`.margin .trail__item` is more specific than the phone rule that stacks trail entries, so the same two-column layout applies at 390px too, as the owner asked. Only "How we got here" matches it: the Overview Deliverables list uses the same classes but isn't in a side panel.

**The shared rule, explained.** `.margin__text` is also used in the side panels of Work, Direction and Decisions. `overflow-wrap: anywhere` only changes anything when a single word is wider than the panel, so normal text looks the same. I checked: all those pages are pixel-identical with the seed data. It's needed because the "Next" box sits in the same panel and repeats the title.

```text
Every entry, every status, every width
| 120px date | title, wrapping at spaces, breaking an unbroken string if it must |
|            | [marker] Status text                                              |
```

**Concept: an unbreakable string sets the minimum width of everything around it.** A grid or flex container sized `auto` grows to the min-content width of its content, and an unbroken string's min-content width is its whole length. `minmax(0, 1fr)` stops one column growing, but if the text itself can't break, it either overflows that column or something further out grows. The robust fix is to make the text breakable (`overflow-wrap: anywhere`) where unbroken input is possible, and to measure with unbroken input, not only with ordinary sentences.

**New test: `tests/e2e/overview-trail.spec.ts`** (rewritten; four tests).

The three title tests use a short title, a long title with spaces, and a 60-character title with no spaces. For each title:
1. Waiting for agreement (with In review).
2. Both agree, and the client asks for changes to V03 through the real "Request changes" form: Agreed and Changes requested.
3. Needs discussion. The demo has no button for this yet (it is planned for a later batch), so the test voids the decision's latest round in storage exactly as the data model records it (`voidedAt`, `voidedReason: 'needs_discussion'`, `voidedBy`).

Each state is checked in Designer and Client views at 1900, 1536, 1280, 1100, 900 and 390px.

The fourth test checks the seed data: Fenwick (Agreed, Agreed, In review) and Lumen (Exploring), both views, all widths.

Checks per entry, with text measured node by node (an element's box can be narrower than its words):
- the date is left of the title, and the status is under the title
- date, title, status text and status marker don't overlap
- every line and the marker stay inside the entry, the panel and the window
- every panel block stays inside the panel
- the page doesn't scroll sideways
- the title is shown in full

**Results.**

| Check | Result |
|---|---|
| New test on the revision 6 CSS | 4 of 4 fail; the unbroken case reports the owner's symptoms: title and statuses run outside the panel, panel blocks wider than the panel, text past the panel in the "Next" box and the brief |
| New test on the revision 7 CSS | 4 of 4 pass |
| Repository tests | 29 of 29 pass, including the revision 5 decision-card test |
| `npx tsc -b` | 0 errors |
| `npm run lint` | 0 errors, 1 accepted legacy warning (`public/legacy/app.js`) |
| `npm run build` | Succeeds |
| Page width with the unbroken title (both views, waiting and agreed) | Equal to the window at 1900, 1536, 1280 and 390px |
| Rendered screenshots | Before and after at 1536, 1280 and 390px, both views, waiting and agreed, viewed and checked |
| 36 page screenshots against revision 6 | Only the four Overview pages changed (Fenwick and Lumen, 1280 and 390px), as intended; Work, Direction, Decisions, History and Projects are identical |
| Scope | Only `src/styles/baseline.css` and `tests/e2e/overview-trail.spec.ts` changed, besides this file |

**What changed visually.** On Overview, every "How we got here" entry now shows its status under the title, also for Agreed and In review, and on phones the date sits in the left column instead of above the title. Typography, colours and the status markers are unchanged.

**Interview summary.** "My first fix only tested titles with spaces, so it missed the case the owner hit: a long unbroken title that the side panel's auto-sized grid grew to fit, pushing statuses off screen. I reproduced it at the owner's real window width, wrote a test with an unbroken title across every status, role and width, confirmed it failed, then replaced the conditional layout with one two-column grid where the status always sits under the title and the text can break. The lesson: test with the hardest realistic input, and verify at the user's real viewport."

**Learning exercise.** Explain why `minmax(0, 1fr)` on the title column alone wasn't enough, and why the "Next" box also needed `overflow-wrap: anywhere`.

---

## Phase 1, Task 3: lifecycle and version-review audit (17 Dec 2026)

**Batch 1 is closed.** On 17 Dec 2026 the owner confirmed that Batch 1 has been implemented, reviewed and verified locally in the original project, and closed it. This audit treats the code as delivered in Batch 1 revision 7 as the accepted foundation.

**What this was.** A read-only audit: no source file, style, data model, test or dependency was changed. Only this section was added to this file. The full report is a separate file, `Mysa_Task3_Lifecycle_Audit_2026-12-17.md`, delivered to the owner and not part of the project.

### What was inspected

- **Code:** the store (`store.tsx`); the helpers (`lib.ts`, especially `reviewState`, `latestVersion`, `currentVersion`, `approvedVersion`, `shownVersion`, `decisionStatus`, `feedbackStageDetail` and `nextStep`); every page (Projects, Overview, Direction, Work, Decisions, History); and every dialog (project, deliverable, version, decision) plus the review panel.
- **The model:** `docs/data-model.md`, mainly the event list (3.15) and the product rules (section 4).
- **The tests:** all 29 tests, read through and run. All pass.
- **The browser:** throwaway probes kept outside the project, which wrote only to the browser's own storage. They checked double actions, the client's view of drafts, Overview's next step at each step, two tabs, artwork carried into new versions, and reloading.

### The lifecycle, as built

```text
Brief ─► direction words ─► both agree the direction
   ─► deliverable ─► V01 (draft, editable) ─► sent ─► client: approve | request changes
                                                       │
   feedback ─► reply ─► "Turn into a decision" ─► both agree ─► start V02 (draft) ─► sent ─► ...
                                                       │
   approval ─► "Set it as current?" ─► current version
Overview works out the next step for each person. History lists every saved event.
```

Everything lives in one saved object. Every action goes through `update`, which copies the last saved state, applies the change, and only shows it if the save works. Statuses are never stored. They are worked out each time from the records, which is why the same fact can't disagree with itself across pages, as long as every page uses the same helper.

### How the pieces relate

| You see | It comes from |
|---|---|
| A version's tag (Draft, In review, Changes requested, Approved) | `reviewState`: has it been sent, and does it have a review outcome |
| Latest | `latestVersion`: the highest number (for the client, the highest sent one) |
| Current | `currentVersion`: the designer's choice, `deliverable.currentVersionId`, sent versions only |
| Approved (the deliverable's) | `approvedVersion`: the most recent approved outcome |
| What a page shows by default | `shownVersion`: current, otherwise latest |
| A feedback item's stage | `feedbackStageDetail`: replies, decisions, versions made from them, and small fixes |
| A decision's status | `decisionStatus`: its active agreement round |
| Overview's "Next" | `nextStep`: the first thing that matches, for this person |

### Confirmed working

- **A full journey.** A new project goes from the brief to an approved, current version, with every step saved and in History.
- **The three version states stay separate.** Creating V04 left V03 current, and approving V04 left V03 current, with the prompt to change it.
- **Old versions keep their own status.** Each version's status comes from its own records.
- **The client never sees drafts** in Work, Overview or Projects (with two exceptions, B1 and B2 below).
- **Wrong-role actions are refused.** Every action checks the role inside its handler, not only by hiding the button.
- **Saving is safe.** A failed save changes nothing, and the next action builds on what was really saved.
- **Page refreshes.** Versions, decisions and the chosen role all come back.

### Findings, in short

**Bugs, all reproduced in the browser:**

| Id | Bug | Severity |
|---|---|---|
| B1 | The client's Decisions page links to a draft ("Produced V04"), and the link quietly shows V03 | Medium |
| B2 | The client's History shows the draft being created | Medium |
| B3 | After proposing and agreeing a decision, Overview still tells that person "Decide what changes" | Low to medium |
| B4 | A version started from a decision turns off italic and rope (`DecisionsView.tsx` line 178) | Low to medium |
| B5 | Two Direction agreements in the same instant are both saved, because there's no check on the saved copy. A normal double-click doesn't trigger it | Low |
| B6 | Two reply submits in the same instant are both saved. A normal double-click doesn't trigger it | Low |

**Incomplete:**
- History never says "changes requested": the model defines `review.changes_requested`, but only the note is recorded.
- Two tabs overwrite each other.
- The Batch 2 to 4 features are not built yet, as planned.

**Questions for the owner:**
- **D1:** can a version with changes requested be made current?
- **D2:** how is an older approval labelled once a newer one exists?
- **D3:** what should History show the client about drafts?
- **D4:** how is a version made from a decision named, and does it keep every artwork setting?
- **D5:** should one person's agreement appear in History?
- **Two tabs:** accept, or reload?

**Test gaps:**
- what the client must never see
- Overview's next step in partial states
- artwork carried into new versions
- simultaneous actions on Direction and replies
- page refreshes
- two approvals

### Recommended next sequence

1. The owner answers D1 to D5 and the two-tabs question.
2. **Batch 2a:** fix B1 to B6 and the missing changes-requested History line, with tests for the gaps above.
3. **Batch 2:** small fix, reopening, decision edits, Needs discussion, decision replies.
4. **Batch 3:** direction and concepts.
5. **Batch 4:** conversation, polish and release.

Nothing starts without a plan and the owner's approval.

### Concept: why "worked out, not stored" matters

If the app stored "this version is current" in two places, say on the version and on the deliverable, the two could disagree after a bug or a half-finished save. Mysa stores each fact once (current lives only on the deliverable) and works everything else out with a helper. That's why this audit could check consistency page by page: every page that uses `shownVersion` agrees with the others. The two inconsistencies found (B1, B2) come from pages that skipped the helper and read the raw records directly.

**Interview summary.** "Before building more features, I audited the whole lifecycle against the data model: I traced each action from the button to the saved records to every page that displays them, ran the test suite, and reproduced suspected problems in the browser. The core held up because statuses are derived, not stored. The bugs I found were places where a page read raw records instead of the shared helper, or where a handler didn't re-check its rule on the state it was saving. I classified each finding as working, incomplete, bug or design decision, and proposed a small fix batch before the next feature batch."

**Learning exercise.** B1 and B2 have the same root cause. Explain it in one sentence, and name the helper that would have prevented B1.

## Phase 1, Batch 2a planning: owner decisions and compatibility (18 Dec 2026)

**Status: Planned. Not implemented.** Waiting for the owner's explicit approval. No source, test, CSS, seed or data-model file was changed. The full plan is a separate file, `Mysa_Batch2a_Plan_2026-12-18.md`, delivered to the owner and not part of the project.

### The owner's decisions (18 Dec 2026), recorded as given

| Id | Decision |
|---|---|
| D1 | Only a sent **and approved** version can be set as current. A version in review or with changes requested can't become current |
| D2 | Every approved version keeps its historical "Approved" status. The most recently approved version gets a separate "Latest approved" indicator. Older approval history isn't rewritten |
| D3 | The client's History hides `version.created` events until that version has been sent. The designer still sees their own draft activity. Once sent, the client sees the version's history without private draft preparation |
| D4 | A version made from a decision carries forward every artwork setting from the previous version (colours, spacing, italic, rope, subline). A decision changes only what it explicitly agreed. The decision title is the working version title, with a generated summary of what changes and what stays. Nothing is reset silently |
| D5 | History gets the shared agreement event only once both people have agreed. One person's agreement isn't a completed milestone |
| Two tabs | Accepted as a known Phase 1 limitation. Documented, not synchronised |

### What the compatibility check found

- **No structural change is needed.** No new fields, records or event kinds. `review.changes_requested` already exists in `types.ts`.
- **Rule changes need text in `docs/data-model.md` (a Revision 9):**
  - C1 and section 5.2 step 5 (D1)
  - Q10 (D3)
  - section 3.6 (D4)
  - section 3.15 (the event list)
  - section 6 (two tabs)
- **D1 conflicts with the seed.** Fenwick's current version is V03, which is in review, and no Fenwick version is approved. Options: A1, the rule governs the action and the seed displays as stored (recommended); A2, the rule also governs display; A3, change the seed (against decision 8). Waiting for the owner.
- **D1 conflicts with one Batch 1 test.** `journey.spec.ts` sets a version with changes requested as current, which was the old rule (5.2 step 5). It has to change, with the owner's approval.
- **D4 is ambiguous.** Decisions store what changes as text, not as artwork settings, so the app can't apply them automatically. Proposed reading: the new draft is an exact copy, and the designer applies the agreed change by editing the draft.
- **D5 is already the behaviour.** The B5 fix makes sure the shared event can't be written twice.

### Planned Batch 2a scope

- D1, D2, D3 (fixing B1 and B2), D4 (fixing B4)
- B3, B5, B6, I1
- D5 verified by test
- two-tabs documentation and the Revision 9 text
- eleven new tests (T1 to T11) in `tests/e2e/batch2a.spec.ts`, plus the `journey.spec.ts` change

**Expected to change:** `lib.ts`, `WorkView.tsx`, `ReviewPanel.tsx`, `HistoryView.tsx`, `DecisionsView.tsx`, `DirectionView.tsx`, `docs/data-model.md`, `journey.spec.ts`, the new test file, and this file.

**Not changed:** `types.ts`, `seed.ts`, `store.tsx`, CSS.

The later Batch 2 features (small fix, reopening, decision edits, Needs discussion, decision replies) stay out.

### Known Phase 1 limitation: two tabs

Each browser tab keeps its own copy of the demo in memory and saves the whole copy to the same storage key. If two tabs are open, the last tab to save wins, and the other tab's newer work is lost. This was confirmed in the 17 Dec audit: a note added in one tab disappeared when the other tab saved. In Phase 1 this is accepted and documented, and the demo is meant to be used in one tab. Phase 2 removes it, because every change goes to the database separately.

### Concept: a rule change versus a model change

D1 changes a rule ("which versions may become current") but not the data's shape: `currentVersionId` stays exactly as it is. That's why it needs only text in the data model, a check in one helper and one handler, and a test. The tricky part of a rule change is the data that already exists. The seed was created under the old rule, so you have to decide whether the new rule judges only new actions or also old records. That choice (A1, A2 or A3) is a product decision, not a coding one.

**Learning exercise.** Explain why D1 needs no new field, and why it still needs a decision about the seed.

## Phase 1, Batch 2a: audit fixes and owner decisions D1 to D5 (18 Dec 2026)

**Status:** Implemented, Tested, Build-verified. Not yet owner-reviewed, owner-approved, copied into the original project or verified there.

**The owner's answers to the plan (18 Dec 2026), as given:**
1. A1: the seed stays unchanged. The rule applies to future actions, and the seed shows its stored current version, as a documented seed exception.
2. `journey.spec.ts` may be updated.
3. Any previously approved version can be set as current, and changing the current version must not change "Latest approved".
4. "Latest approved" appears on the Work tab and margin only.
5. Once sent, the client sees the creation event (original date) and the sent event.
6. D4: an exact copy, the designer edits the draft, the decision title and the generated summary.
7. The scope was approved.

Extra test requirement: setting an older approved version as current must not move "Latest approved" or rewrite any approval.

### What was built, item by item

**D1. Only an approved version can become current**
- **Where:** `lib.ts`, new `canSetCurrent(s, versionId)`. It requires a version that is sent, approved and not already current. `WorkView.tsx` uses it to decide when "Set as current" appears and checks it again inside `setCurrent` on the copy being saved.
- **Why it works:** an older approved version qualifies, because the rule is "approved", not "latest approved".
- **Seed exception (A1):** `currentVersion` is unchanged, so the Fenwick seed still shows V03 (in review) as current. The rule only governs the action.
- **Visible change:** the designer's V01 page in the seed no longer offers "Set as current". Confirmed by screenshot comparison.

**D2. Latest approved**
- **Where:** `WorkView.tsx`. Each version tab of the most recent approval (`approvedVersion`) gets a "Latest approved" mark, and the margin mark that said "Approved" (it already marked only that version) now says "Latest approved".
- **Why it can't drift:** `approvedVersion` is worked out from review outcomes, and the current version is a different field, so changing the current version can't move the mark or touch any outcome.

**D3, B1, B2. Drafts hidden from the client**
- **Where:** `lib.ts`, new `visibleEvents(s, projectId, role)`. For the client it drops `version.created` events whose version has no `sentAt`. `HistoryView.tsx` lists `visibleEvents` instead of every event. `DecisionsView.tsx` shows "Produced Vnn" to the client only once Vnn is sent.
- **Root cause of B1 and B2:** both pages read the raw records instead of applying the "client sees sent versions only" rule that Work and Overview already used through `shownVersion`.

**D4, B4. A version made from a decision copies the artwork**
- **Where:** `DecisionsView.tsx`, `startVersion`. The artwork is `{ ...prev.artwork }`, with no forced `italic: false, rope: false`.
- **Summary:** built by `versionSummary`, for example "Made from Decision 03. Changes: Open the letter spacing. Stays: The colours; The crest." Trailing full stops are trimmed, items are joined with "; ", and an empty list is left out.
- **Title:** the decision's title, as before.

**B3. Overview's next step**
- **Where:** `lib.ts`, `nextStep`, plus a new private helper `waitingForOther`.
- **What changed:** when the latest version has changes requested and a decision for that deliverable is proposed and already agreed by this person, the step is "Waiting for {name} to agree Decision NN." The same message appears at the end, when nothing else is open.
- **Root cause:** `nextStep` had no "waiting for the other person" case for decisions, so it fell through to "Decide what changes".

**B5. Direction agreement, re-checked on the saved copy**
- **Where:** `DirectionView.tsx`, `agree()`.
- **What changed:** inside `update` it checks that the round still exists and isn't voided, and that this person hasn't agreed. `round.agreed` is written only if it doesn't exist yet, and the message shows only when something was saved.
- **Root cause:** the checks ran only on screen state, and two clicks in the same instant both pass a screen check.

**B6. Reply lock**
- **Where:** `WorkView.tsx`, `addReply`.
- **What changed:** a ref holds the id of the reply being saved. A second submit is ignored until that reply is on screen; a failed save releases the lock straight away.
- **Pattern:** the same one the decision cards already use.

**I1. Changes requested in History**
- **Where:** `ReviewPanel.tsx`, `requestChanges`, now writes `review.changes_requested` (subject: the review outcome, summary "Clara asked for changes to V03.") before the note's `feedback.added`, in one save. `HistoryView.tsx` labels it "Changes requested".
- **Seed:** unchanged. Its older change requests keep showing only their notes.

**D5:** no change. A test proves it.

**Two tabs:** documented, in `docs/data-model.md` section 6 and the earlier planning section above.

**Model document:** `docs/data-model.md` is now Revision 9, with text changes only. They cover C1, sections 3.7 and 5.2, Phase 2 enforcement, Q10, the event list, section 6, and a new "From revision 8 to revision 9" entry.

**Comments:** in `DecisionsView.tsx`, two stale comments about `update` copying the current render were corrected.

### Data flow (D3, the client's History)

```text
state.events ─► visibleEvents(state, project, role)
                 ├─ designer: every event of the project
                 └─ client: drops version.created while that version's sentAt is null
             ─► HistoryView sorts by day and shows them
Storage is never changed: sending V04 sets sentAt, and the same stored event appears.
```

### Tests

The new file `tests/e2e/batch2a.spec.ts` holds 12 tests:

| Test | What it covers |
|---|---|
| T1 | D1 |
| T2 | D2, including the owner's extra requirement |
| T3 | D3, B1, B2 |
| T4 | D4, B4 |
| T5, T5b | B3 |
| T6 | B5 |
| T7 | B6 |
| T8 | I1 |
| T9 | D5 |
| T10 | Refresh, on 7 pages in both views |
| T11 | A failed save in each changed action, with retries |

**Before the fix:** T1 to T8 (9 tests) fail on the Batch 1 code. T9 to T11 pass there too, as they guard behaviour that already worked. The Batch 1 files were restored byte for byte for this check, verified against checksums taken before Batch 2a.

**Updated:** `journey.spec.ts` (approved). There is no "Set as current" on V01 with changes requested, and the expected events gain `review.changes_requested` and lose that `version.set_current`.

**Two test fixes during development:**
- The marks are shown in capitals by CSS, so the test reads `textContent`, not `innerText`.
- The rebuilt originals of the two files that weren't in the Revision 7 package were checked against checksums before use.

### Results

| Check | Result |
|---|---|
| Full suite | 41 of 41 pass (29 earlier, with the approved journey change, plus 12 new) |
| `npx tsc -b` | 0 errors |
| `npm run lint` | 0 errors, 1 accepted legacy warning (`public/legacy/app.js`) |
| `npm run build` | Succeeds |
| Seed pages (36 screenshots against Revision 7) | 34 identical. 2 changed, both the designer's V01 page (1280 and 390px), where only the "Set as current" button is gone, as D1 requires |
| Rendered checks | "Latest approved" at 1280 and 390px in both views: no tab overflow, no sideways scroll. Client History and Decisions with a draft present, and after sending |
| Scope (checksums) | Changed: `lib.ts`, `WorkView.tsx`, `ReviewPanel.tsx`, `HistoryView.tsx`, `DecisionsView.tsx`, `DirectionView.tsx`, `docs/data-model.md`, `journey.spec.ts`. New: `batch2a.spec.ts`. Plus this file. Unchanged: `types.ts`, `seed.ts`, `store.tsx`, all CSS |

**Raised for the owner, not changed.** On the latest approved version's page the margin now reads "Latest" and "Latest approved" side by side ("LATEST  LATEST APPROVED"). "Latest" means the newest version and "Latest approved" means the newest approval, so both are correct, but they read like a repeat. This follows from the approved wording.

### Concept: one rule, one helper

B1 and B2 happened because two pages applied "the client only sees sent versions" by hand, and forgot to. Batch 2a moves the History version of that rule into `visibleEvents` and the current-version rule into `canSetCurrent`, so the screen and the save check call the same function. When a rule lives in one helper, every place that uses it agrees, and changing the rule later means changing one function.

**Interview summary.** "After an audit, I fixed six bugs and built five product decisions in one small batch, without changing the data's shape. I wrote the regression tests first and proved they failed on the old code, by restoring the old files byte for byte. I moved each rule into a single helper that both the screen and the save path use. Then I checked the rendered pages, not just the tests, and compared every seed page pixel by pixel to show nothing else moved."

**Learning exercise.** Why does `setCurrent` call `canSetCurrent` twice, once on the screen's state and once on the copy being saved? What could go wrong with only the first?

### Batch 2a correction: "Latest" next to "Latest approved" (18 Dec 2026)

**The issue (owner review).** On the newest approved version's page, the margin showed the "Latest" mark (the newest version) beside the "Latest approved" mark (the newest approval), so it read "LATEST  LATEST APPROVED". Both were true, but the pair repeated itself.

**The correction.** In `WorkView.tsx`, the margin shows "Latest" only when that version isn't also the latest approved: `isLatest && !isApproved`.
- When the newest version is the latest approved, only "Latest approved" appears.
- When the newest version is something else (for example V05, in review, after V04 was approved), V05 still shows "Latest" and V04 shows only "Latest approved".
- The version tabs never showed a "Latest" mark, so they're unchanged.
- Nothing else changed: no CSS, logic, data or other wording.

**Tests.** Two tests in `tests/e2e/batch2a.spec.ts` gained assertions:
- **T2** checks that the latest approved version's margin never also says "Latest", before and after the current version moves between V03 and V04, in both views.
- **T1** checks the other case in both views: with V05 newest and in review, V05's margin says "Latest" and V04's margin and tab say only "Latest approved".

On the pre-correction `WorkView.tsx`, T2 fails with the margin marks `["Latest", "Latest approved"]`. T1 passes there too, because that case already worked. With the correction, both pass.

**Results.**

| Check | Result |
|---|---|
| Full suite | 41 of 41 pass |
| T1 and T2 (D1, D2) | Pass, including setting an older approved version as current without moving "Latest approved" or changing any review outcome |
| `npx tsc -b` | Exit code 0 |
| `npm run lint` | 0 errors, 1 accepted legacy warning (`public/legacy/app.js`) |
| `npm run build` | Succeeds |
| Scope | This correction changed `WorkView.tsx` and `batch2a.spec.ts`, both in the approved Batch 2a list. `types.ts`, `seed.ts`, `store.tsx` and all CSS are unchanged |
| Rendered | Margin and tabs at 1280 and 390px in both views, before and after: the V04 margin went from "Latest, Latest approved" to "Latest approved"; V05 keeps "Latest"; no sideways scroll |

**Concept.** Two marks can both be true and still read badly together. The fix keeps both meanings in the data (`isLatest` and `isApproved` are still worked out separately) and changes only which one is shown when they land on the same version.

### Batch 2a follow-up: V04's version margin ran off the page (18 Dec 2026)

**The issue (owner verification in the original project).** V04's "About this version" margin didn't display correctly, while V02's and V03's did. The owner's screenshots and console output didn't reach me, so I reproduced the issue from the code and the kind of test data the owner had used before (strings with no spaces).

**What was ruled out:**
- **Conditional rendering:** the margin and its "About this version" block are always rendered (`WorkView.tsx`, lines 343 to 352). Only the prompts inside are conditional.
- **A failed render:** there's no error boundary, so an error would blank the whole page, not just the margin.
- **"Made from a decision":** the seed's V02 and V03 were also made from decisions and use the same code.
- **Titles:** ordinary, long and unbroken decision titles were tested and leave the margin correct.

**Root cause, confirmed by measurement.**
1. The margin repeats the decision's statement in its "Made from Decision 03: (statement)" line, a `<p className="muted">`. Unlike the summary above it (`.margin__text`), that line had no rule letting a long word break.
2. With a statement that has no spaces (up to 240 characters), the line can't wrap, so its minimum width is the whole string, about 2,200px.
3. `.margin` is a grid whose single column is sized automatically, so it grows to fit its widest unbreakable content. This is the same mechanism as the Revision 5 decision-card bug.
4. Every block in the margin then became 2,239px wide inside a 300px slot. At a 1536px window the page became 3,327px wide, and most of the margin (statement, explanation, "Edit draft", the client's note form) was off the right edge.
5. Only V04 was affected, because only V04 was made from the owner's test decision. The seed decisions behind V02 and V03 have ordinary statements.

The same happens for **any** version made from a decision whose statement has an unbroken string, in both views, at desktop and phone widths. A link usually breaks at its slashes and hyphens; a string like `wdbDBBDHBDY...` can't.

**The correction (one declaration in `src/styles/baseline.css`):**

```css
.margin { overflow-wrap: anywhere; }
```

- **What it does:** text in any side panel may break inside a word, but only when the word is too long for a line. Ordinary text breaks at spaces exactly as before.
- **Why it's enough:** once the text can break, the margin's column has nothing wider than 300px to grow to.
- **Why it's shared:** `.margin` is also the side panel on Overview, Direction and Decisions. All 36 seed-page screenshots (both views, 1280 and 390px) are pixel-identical to Batch 2a, so nothing visible changed there.

**Why the earlier tests missed it:**
- The Batch 2a tests used ordinary decision text, so the margin never had an unbreakable line.
- The Revision 7 fix covered `.margin__text` (the "Next" text and summaries), not other lines in the margin.
- No test checked the version margin's width.
- The earlier unbroken-text tests put the string in decision titles and Overview, never in a decision statement shown on a version page.

**New test: `tests/e2e/version-margin.spec.ts`.** There are three tests, one each for ordinary, long and unbroken decision text (60-character title, 240-character statement).

Each makes V04 from a decision, then checks V02, V03 and V04 at 1536, 1280, 1080 and 390px. It runs as the designer while V04 is a draft, then in both views once V04 is sent. It checks that:
- the version margin is on the page with "About this version"
- it sits beside the version above 1080px and below it at 1080px and narrower
- every margin block and every line of text stays inside the margin and the window
- the page doesn't scroll sideways
- the summary and the "Made from" line are shown in full
- V04's "Latest" mark and "Edit draft" are present

The unbroken-title case doesn't assert the page width on phones, because a 60-character title with no spaces under the artwork can widen the phone page by itself. That title behaviour isn't part of this fix.

**Before the fix:** the ordinary and long tests pass, and the unbroken test fails on V04 only ("a margin block is wider than the margin (2239px in 300px)", plus statement, summary, "Edit draft" and explanation outside the margin). **After the fix:** all three pass.

**Results.**

| Check | Result |
|---|---|
| Full suite | 44 of 44 pass (41 earlier plus 3 new) |
| `npx tsc -b` | Exit code 0 |
| `npm run lint` | 0 errors, 1 accepted legacy warning (`public/legacy/app.js`) |
| `npm run build` | Succeeds |
| Seed pages (36 screenshots against Batch 2a) | 36 of 36 identical |
| Rendered V04 against V03 | Both views at 1536 and 390px: V04's margin went from 2,239px blocks and a 3,327px page to 300px blocks (350px on phones) and no sideways scroll, matching V03 |
| Scope | `src/styles/baseline.css` (one declaration and its comment), new `tests/e2e/version-margin.spec.ts`, this file. `types.ts`, `seed.ts`, `store.tsx`, stored data and Batch 2a behaviour unchanged |

**Still open, not changed on purpose.** A version title with no spaces (from the decision's title) runs past its card under the artwork, and on phones can widen the page. The owner asked not to treat the title as this issue, so it's recorded here for a later decision.

**Interview summary.** "An owner saw one version's side panel break while the others were fine. The panel was always rendered, so I looked at what only that version displayed: the statement of the decision it came from. An unbreakable statement made the panel's auto-sized grid column grow to two thousand pixels, pushing the content off screen. One CSS declaration lets side-panel text break long words. I wrote a test that compares ordinary and decision-made versions with ordinary, long and unbreakable text, confirmed it failed only for the decision-made version before the fix, and showed every seed page was pixel-identical afterwards."

**Learning exercise.** Why did the margin keep its 300px slot in the page layout, yet its blocks became 2,239px wide? Name the two grid columns involved.

## Exercise tracker (added 9 Dec 2026)

Every exercise from both learning files, with its status:
- **Complete:** the owner confirmed doing it.
- **Pending:** not done yet, or not confirmed. These are still worth doing.
- **Skipped:** set aside by agreement.

The steps for each exercise are in the section named.

| Section | Exercise | Status |
|---|---|---|
| Step 2.1 | Change `"/demo/*"` to `"/demo"` and see Not found | Pending (not confirmed; an earlier note marked it done) |
| Step 2.2 | `const testRole: Role = 'admin'` and read the error | Pending |
| Step 2.2 | Rename `area` to `areaa` and read the build errors | Pending |
| Step 2.3, Part A | Change `'agreed'` to `'done'` and read the error | Pending |
| Step 2.3, Part A | Edit a seed phrase, reload, then reset and compare | Pending |
| Step 2.3, Part A | Restore the phrase, reset, `npm run build`, `git status` | Pending |
| Step 2.3, Part B | Exercise 1: trace the history chain backwards | **Complete** (traced correctly) |
| Step 2.3, Part B | Exercise 2: `versionId: 'v9'` | Pending |
| Step 2.3, Part B | Exercise 3: f4 status to `'addressed'`, watch the count | Pending |
| Step 2.3, Part C | Delete `approvals: [],` and read the error | Pending |
| Step 2.3, Part C | Inspect and delete `mysa-demo-v1` in DevTools | Pending |
| Step 2.3, Part C | `git status` after experimenting | Pending |
| Step 2.4, Part A | Experiment 1: change shared wording | Pending |
| Step 2.4, Part A | Experiment 2: move an artwork pin | Pending |
| Step 2.4, Part A | Experiment 3: make the status table incomplete | Pending |
| Step 2.4, Part B | Experiment 1: change version labels globally | Pending |
| Step 2.4, Part B | Experiment 2: change the date locale | Pending |
| Step 2.4, Part B | Experiment 3: open a version by its URL | Pending |
| Step 2.4, Part B | Experiment 4: inspect a generated feedback id | Pending |
| Step 2.4, Part C | `nextStep` walkthrough | **Skipped** by agreement (to be covered in Task 7) |
| Task 1, Revision 1 | Exercises 1 to 4 (preview the doc, f4's path, find the early "Addressed", latest versus current) | Pending |
| Task 1, Revision 2 | Exercises 1 to 4 (the brass note's stages, voided rounds, a fact stored once, why "Agreed" can't be faked) | Pending |
| Task 1, Revision 3 | Exercises 1 to 5 (Needs discussion, picks, "Approved · Not current", feedback on approved, A1) | Pending |
| Task 1, Revision 4 | Exercises 1 to 6 (decision history, title edit, direction at a revision, explorations, small fix, interview) | Pending |
| Task 1, Revision 5 | Exercises 1 to 6 (comparisons, versions and revisions, active approach, closed exploration, direction change, interview) | Pending |
| Task 1, Revision 6 | Exercises 1 to 6 (fixed decisions, one change per revision, the brief, deliverables, closed explorations, tie-breaker) | Pending |
| Task 1, Revision 6 final review | Exercises 1 to 2 (G1 walk-through, check rules versus triggers) | Pending |
| Task 1, Revision 7 | Exercises 1 to 4 (Scenario C, direction-only, reopening, F2) | Pending |
| Task 1, Revision 8 | Exercises 1 to 2 (two decisions on one note, reopening and stage order) | Pending |
| Task 2, Stage A | Exercises 1 to 3 (Reply union, why no `stage` field, old and new Version) | Pending |
| Task 2, Stage B | Exercises 1 to 3 (trace f1, Fenwick's agreement and the phrases, migration defaults) | Pending |
| Task 2, Stage C | Exercises 1 to 3 (the five steps, a reopened f1, Lumen's original wording) | Pending |
| Task 2, Stage D | Exercises 1 to 3 (follow `update`, a missing list, the list checklist) | Pending |
| Task 2, Stage E1 | Exercises 1 to 3 (the Work count, Lumen's row, the role switch and History) | Pending |
| Task 2, Stage E2 | Exercises 1 to 3 (`kindOf`, the Lumen agree flow, the Fenwick-only note) | Pending |
| Task 2, Stage E3a | Exercises 1 to 3 (replies and stages, draft addresses, local reply state) | Pending |
| Task 2, Stage E3b | Exercises 1 to 3 (request changes into Work, approval and current, where the state comes from) | Pending |
| Task 2, Stage E4a | Exercises 1 to 3 (why Decision 01 is fixed, agreeing and feedback, one version per deliverable) | Pending |
| Task 2, Stage E4a (card guard, 14 Dec) | Why the per-deliverable lock alone couldn't stop the same-instant case, and why the guard waits for the render | Pending |
| Task 2, Stage E4b | Exercises 1 to 3 (why the lists stay as opened, the six records, why f4 shows In a decision) | Pending |
| Task 2, Stage E4c | Exercises 1 to 3 (why lazy state wasn't enough, what `key` does, aria-disabled versus disabled) | Pending |
| Task 2, Stage E4d | Exercises 1 to 3 (why not save the old shape, `noUnusedLocals`, the two halves of the build) | Pending |
| Phase 1, Batch 1 | Exercises 1 to 5 (the stale closure and `latest.current`, what `createProject` writes, `shownVersion`, `nextStep` for the client, running the tests) | Pending |
| Phase 1, Batch 1 (reset correction) | Why the screen must change only after a successful save | Pending |
| Phase 1, Batch 1 (layout fix, 16 Dec) | Why `min-width: 0` on `.stack` wasn't enough, but `minmax(0, 1fr)` on its column was | Pending |
| Phase 1, Batch 1 (Overview trail fix, 17 Dec) | Why the title column became 0px, and why a Range showed the overlap when the element box didn't | Pending |
| Phase 1, Batch 1 (Overview trail, revision 7, 17 Dec) | Why `minmax(0, 1fr)` alone wasn't enough, and why the Next box also needed `overflow-wrap: anywhere` | Pending |
| Phase 1, Task 3 audit (17 Dec) | The shared root cause of B1 and B2, and the helper that would have prevented B1 | Pending |
| Phase 1, Batch 2a planning (18 Dec) | Why D1 needs no new field, and why it still needs a decision about the seed | Pending |
| Phase 1, Batch 2a (18 Dec) | Why `setCurrent` checks `canSetCurrent` on the screen's state and again on the saved copy | Pending |
| Phase 1, Batch 2a follow-up (18 Dec) | Why the margin kept its 300px slot while its blocks became 2,239px wide | Pending |

Note: Task 1 exercises written for earlier revisions may refer to rules that a later revision changed. Section 0 of `docs/data-model.md` lists what changed. When in doubt, check against the latest revision (revision 8).

---

## 10. Local commands

Run from the inner project folder containing `package.json`:

```bash
npm install
npm run dev
npm run build
git status
git show --stat --oneline HEAD
```

**Added 14 Dec 2026 (Batch 1): tests.**

```bash
npx playwright install chromium   # once per machine
npm run test:e2e                  # starts the dev server and runs tests/e2e
npm run lint
```

## 11. Progress log

| Step | Status | Notes |
|---|---|---|
| Group 1 — Marketing migration | Complete | Owner checked landing page and responsive behavior |
| Group 2 — React demo migration | Present and running | Fenwick House and Lumen workspaces confirmed |
| 2.1 — Demo route | Complete | Local commit `c2737c2` |
| 2.2 — Data types | Existing file reviewed | `src/demo/types.ts`, 92 lines |
| 2.3 — Seed data, Part A | Walkthrough documented | Part A experiments pending |
| 2.3 — Seed data, Part B | Walkthrough documented | Exercise 1 confirmed; Exercises 2–3 pending |
| 2.3 — Seed data, Part C | Walkthrough documented | Seed usage and Local Storage reset documented |
| 2.4 — `lib.ts`, Part A | Walkthrough documented | Three experiments pending; no reset needed |
| 2.4 — `lib.ts`, Part B | Walkthrough documented | Four experiments pending; code edits undo, demo note reset |
| Group 3 — Schema planning | Became Phase 1, Task 1 (9 Dec 2026) | Schema explanation before code was proposed; see Phase 1, Task 1 |

**Rows added 9 Dec 2026:**

| Step | Status | Notes |
|---|---|---|
| 2.4, `lib.ts`, Part C | Skipped by agreement | `nextStep` to be explained when rewritten in Task 7 |
| Phase 1, Task 1: data model | Revision 8 approved by you (before Task 2 began, 9 Dec 2026) | `docs/data-model.md`; no code changed |
| Phase 1, Task 2 (Group A), Stage A: types | Approved by you (9 Dec 2026); copied into your project and verified with `fc /b`; uncommitted | Build not expected to pass until migration ends |
| Phase 1, Task 2 (Group A), Stage B: seed | Implementation approved (10 Dec 2026); implemented; events comment corrected after review; `seed.ts` 0 type errors; 28 of 28 data checks pass; awaiting your review | Not build-verified or browser-tested (dependent files not migrated) |
| Stage B update (10 Dec 2026) | Approved by you; Git checkpoint `6528e7e` | `types.ts` and `seed.ts` compared byte for byte |
| Phase 1, Task 2 (Group A), Stage C: helpers | Implemented; `lib.ts` 0 type errors; 98 of 98 tests pass; awaiting your review | Not build-verified or browser-tested (242 errors in 14 untouched files) |
| Stage C update (11 Dec 2026) | Approved by you; Git checkpoint `bc24841` | Not pushed |
| Phase 1, Task 2 (Group A), Stage D: store | Implemented, with the review correction (empty saved value); `store.tsx` 0 type errors; 45 of 45 tests pass; pending your review | Full build fails (207 errors in 13 untouched files); not browser-tested |
| Stage D update (11 Dec 2026) | Approved by you; Git checkpoint `840ab10`; Group A complete | Verified with `fc /b` |
| Phase 1, Task 2 (Group B), Stage E1: shared pieces and shell | Implemented, with the amendment (project creation removed from the Projects page); 0 type errors in the five files; 28 of 28 tests and 23 + 11 browser-harness checks pass; awaiting your review | 191 baseline errors remain in E2 to E4 files; full build fails; the full app can't open until E2 |
| E1 update (11 Dec 2026) | Approved by you; Git checkpoint `ca6456e` | Not pushed |
| Phase 1, Task 2 (Group B), Stage E2: Overview, History, Direction | Implemented, with two review corrections (agreement guard, same-day order); 0 type errors in the three files; 52 of 52 tests and 33 + 6 real-app browser checks pass; awaiting your final review | 138 baseline errors remain in E3 and E4 files; full build fails |
| E2 update (11 Dec 2026) | Approved by you; Git checkpoint `f3aa82b` | Not pushed |
| Phase 1, Task 2 (Group B), Stage E3a: Work | Implemented, with the review correction (several deliverables with nothing visible); 0 type errors; 51 of 51 tests and 28 + 3 real-app browser checks pass; awaiting your final review | 107 baseline errors remain (ReviewView, DecisionsView, DecisionDialog, ProjectDialog); full build fails |
| E3a update (11 Dec 2026) | Approved by you; Git checkpoint `7a09cbd` | Not pushed |
| Phase 1, Task 2 (Group B), Stage E3b: Review | Implemented; 0 type errors; 24 of 24 tests and 34 of 34 real-app browser checks pass; awaiting your review | 74 errors remain, all in E4 files; full build fails |
| E3b update (12 Dec 2026) | Approved by you; Git checkpoint `3029335` | Not pushed |
| Phase 1, Task 2 (Group B), Stage E4a: Decisions | Implemented, with the review checks, synchronous locks (repeated clicks run once) and the card-wide version-start guard; 0 type errors; 28 of 28 tests and 26 + 18 + 20 + 13 browser checks pass; approved by you; Git checkpoint `02bd011` | 13 errors remain (DecisionDialog 12, ProjectDialog 1); full build fails |
| E4a update (recorded 14 Dec 2026) | Approved by you; Git checkpoint `02bd011` | Not pushed; not build-verified at this checkpoint |
| Phase 1, Task 2 (Group B), Stage E4b: DecisionDialog | Implemented (14 Dec 2026): either person proposes; one save creates the decision, revision 1, its links, round 1 and one event; stale choices refused; 0 type errors in both files; 57 E4b browser checks, 28 SSR tests and all earlier suites pass; approved by you; Git checkpoint `aacfdb0` | 1 error remains (ProjectDialog, E4d); full build fails on it |
| E4b update (recorded 14 Dec 2026) | Approved by you; Git checkpoint `aacfdb0` | Not pushed; not build-verified at this checkpoint |
| Phase 1, Task 2 (Group B), Stage E4c: Turn into a decision | Approved after final review (14 Dec 2026); file transfer confirmed by the owner; Git checkpoint `78f73f9`. Implemented: Work button for both roles on Received or Responded feedback; dialog sessions keyed per open; held deliverables and two inline notes; 0 type errors in both files; 67 E4c browser checks and all earlier suites pass (E3a with the documented expectation change) | 1 error remains (ProjectDialog, E4d); full build not yet successful |
| E4c update (14 Dec 2026) | Approved by you; Git checkpoint `78f73f9` | Not pushed |
| Phase 1, Task 2 (Group B), Stage E4d: ProjectDialog | Approved by the owner after review (14 Dec 2026); Git checkpoint `d3e1907`. Implemented: the dialog writes nothing and shows "Creating a project isn't available in this demo yet."; tested: 24 E4d browser checks and all earlier suites pass | Build-verified: whole project 0 type errors; `npm run build` succeeds; `npm run lint` 0 errors, 1 accepted legacy warning |
| E4d update (14 Dec 2026) | Approved by you; Git checkpoint `d3e1907`; working tree clean | Not pushed |
| Phase 1, Batch 1: lifecycle backbone (14 Dec 2026) | Implemented, tested and build-verified. Five sections, project creation, deliverables, V01 and draft editing, current version and prompt, review on the version page, Overview next step, History deliverable names, the 6d store fix, Playwright in the repo. 24 repository tests pass after the reset correction (23 in the first delivery), and all earlier suites pass | Owner-reviewed: yes, one issue found in `reset` and corrected (14 Dec 2026); in the Group 3 review, decision cards overflowed with long unbroken text, corrected in CSS with a layout test (16 Dec 2026); the owner confirmed that fix and found the Overview "How we got here" status overlapping the title while waiting for agreement (17 Dec 2026); revision 6 did not fix it in the owner's project with an unbroken title, and revision 7 rebuilt the section as one layout with a test using unbroken titles and every status, 29 repository tests pass. Owner-approved: yes, Batch 1 closed by the owner (17 Dec 2026). Copied into the original project: yes, owner-confirmed (17 Dec 2026). Verified in the original project: yes, owner-confirmed, verified locally (17 Dec 2026) |
| Phase 1, Task 3: lifecycle and version-review audit (17 Dec 2026) | Read-only audit complete. No source, style, model, test or dependency changes; only this file gained a section. 29 of 29 tests pass. Findings: 6 bugs (B1 to B6), incomplete items, 5 design questions | Reviewed by the owner (18 Dec 2026); owner decisions D1 to D5 and two tabs recorded |
| Phase 1, Batch 2a planning (18 Dec 2026) | Planned: compatibility check and full plan for D1 to D5, B1 to B6 and I1. Nothing implemented; no source, test, CSS, seed or model change | Owner answered all seven questions and approved the scope (18 Dec 2026) |
| Phase 1, Batch 2a: audit fixes and owner decisions (18 Dec 2026) | Implemented, tested and build-verified: D1 to D5, B1 to B6, I1, data model Revision 9 (text only). 41 of 41 tests pass; 9 new tests shown failing on the Batch 1 code. Owner review found "Latest" repeated beside "Latest approved"; corrected in `WorkView.tsx` with test assertions (18 Dec 2026), 41 of 41 pass. Owner verification found V04's version margin broken; cause: an unbreakable decision statement widened the margin's grid column; corrected with `.margin { overflow-wrap: anywhere; }` and a new test (18 Dec 2026), 44 of 44 pass | Owner-reviewed: yes, one issue found ("Latest" beside "Latest approved") and corrected (18 Dec 2026). Owner-approved: not yet. Copied into the original project: not yet confirmed. Verified in the original project: not yet confirmed |
| Phase 1, Tasks 2 to 13 | Planned | Each needs its own approval |
| Phase 2: real accounts | Planned | After Phase 1 |

### Approval tracking (from the second learning file)

Since 8 Dec 2026, each task is tracked through four stages: proposed, approved, implemented and verified.

| Item | Proposed | Approved | Implemented | Verified |
|---|---|---|---|---|
| Group 1: marketing site in React | Yes | Yes | Yes | Yes, by you (build and visual checks) |
| Group 2: demo workspace in React | Yes | Yes | Yes | Yes, by me (screenshot parity and full flow test) and by you (opening the demo and both projects) |
| Steps 2.1 to 2.4B: code walkthrough | Yes | Yes | Not applicable (reading, not building) | Not applicable |
| Step 2.4C: `nextStep` walkthrough | Yes | Skipped by agreement | Not applicable | Not applicable |
| **Phase 1, Task 1: data model proposal** | Yes | Writing it was approved (9 Dec 2026). **Revision 8 approved by you before Task 2 began.** | Revision 8 written (9 Dec 2026). No code changed. | Reviewed and approved by you |
| **Phase 1, Task 2 (Group A), Stage A: `types.ts`** | Yes | Yes (9 Dec 2026) | Yes | Type-checked: `types.ts` has 0 errors. Approved by you after review. Not build-verified or browser-tested (other files not yet migrated). |
| Phase 1, Task 2 (Group A), Stage B: `seed.ts` | Yes (9 Dec 2026) | Implementation approved (10 Dec 2026); final review pending | Yes | Type-checked (0 errors in `seed.ts`) and data-checked (28 of 28). Not build-verified or browser-tested. Awaiting your review. |
| Stage B update (10 Dec 2026) | | Final review approved by you | | Compared byte for byte; Git checkpoint `6528e7e` |
| Phase 1, Task 2 (Group A), Stage C: `lib.ts` | Yes (handoff, 10 Dec 2026) | Implementation approved; final review pending | Yes | Type-checked (0 errors in `lib.ts`) and tested (98 of 98). Not build-verified or browser-tested. Awaiting your review. |
| Stage C update (11 Dec 2026) | | Final review approved by you | | Git checkpoint `bc24841` |
| Phase 1, Task 2 (Group A), Stage D: `store.tsx` | Yes (11 Dec 2026, with decisions 6a to 6e) | Implementation approved; final review pending | Yes | Store type check 0 errors; tested (45 of 45, after the review correction). Full build fails on untouched files. Not browser-tested. Pending your review. |
| Stage D update (11 Dec 2026) | | Final review approved by you | | Git checkpoint `840ab10` |
| Phase 1, Task 2 (Group B), Stage E1 | Yes (11 Dec 2026, E1 only) | Implementation approved; final review pending | Yes | 0 type errors in the five files; 27 of 27 tests; 23 of 23 browser-harness checks. Full build fails on E2 to E4 files. Awaiting your review. |
| E1 update (11 Dec 2026) | | Final review approved by you | | Git checkpoint `ca6456e` |
| Phase 1, Task 2 (Group B), Stage E2 | Yes (11 Dec 2026, E2 only, with decisions 1 to 7) | Implementation approved; final review pending | Yes | 0 type errors in the three files; 52 of 52 tests (after the two review corrections); 33 + 6 real-app browser checks. Full build fails on E3 and E4 files. Awaiting your final review. |
| E2 update (11 Dec 2026) | | Final review approved by you | | Git checkpoint `f3aa82b` |
| Phase 1, Task 2 (Group B), Stage E3a | Yes (11 Dec 2026, E3a only) | Implementation approved; final review pending | Yes | 0 type errors; 51 of 51 tests (after the review correction); 28 + 3 real-app browser checks. Full build fails on E3b and E4 files. Awaiting your final review. |
| E3a update (11 Dec 2026) | | Final review approved by you | | Git checkpoint `7a09cbd` |
| Phase 1, Task 2 (Group B), Stage E3b | Yes (11 Dec 2026, with decisions 1 to 4) | Implementation approved; final review pending | Yes | 0 type errors; 24 of 24 tests; 34 of 34 real-app browser checks. Full build fails on E4 files (74 errors). Awaiting your review. |
| E3b update (12 Dec 2026) | | Final review approved by you | | Git checkpoint `3029335` |
| Phase 1, Task 2 (Group B), Stage E4a | Yes (13 Dec 2026, E4a only, Option A) | Implementation approved; final review approved by you; Git checkpoint `02bd011` | Yes | 0 type errors; 28 of 28 tests; 26 + 18 + 20 + 13 browser checks (after the review checks, locks and card-wide guard). Full build fails on E4b and E4d files (13 errors). Owner-approved, but not build-verified at this checkpoint. |
| E4a update (recorded 14 Dec 2026) | | Final review approved by you | | Git checkpoint `02bd011` |
| Phase 1, Task 2 (Group B), Stage E4b | Yes (14 Dec 2026, plan and Q1 to Q7) | Implementation approved (14 Dec 2026, E4b only); final review approved by you; Git checkpoint `aacfdb0` | Yes | 0 type errors in both files; whole project 1 known error (E4d). 57 E4b browser checks; 28 SSR tests; E4a 26 + 18 + 20 + 13, E2 33, E3a 28, E3b 34. Full build fails on ProjectDialog only. Owner-approved, but not build-verified at this checkpoint. |
| E4b update (recorded 14 Dec 2026) | | Final review approved by you | | Git checkpoint `aacfdb0` |
| Phase 1, Task 2 (Group B), Stage E4c | Yes (14 Dec 2026, revised plan, Q1 to Q3, session key) | Implementation approved (14 Dec 2026, E4c only); final review approved (14 Dec 2026); file transfer confirmed by the owner; Git checkpoint `78f73f9` | Yes | 0 type errors in both files; whole project 1 known error (E4d). 67 E4c browser checks; E4b 57; E4a 26 + 18 + 20 + 13; SSR 28; E2 33, E3a 28 (one expectation flipped), E3b 34. Owner-approved, but not build-verified: the full build fails on ProjectDialog only. |
| E4c update (14 Dec 2026) | | Final review approved by you | | Git checkpoint `78f73f9` |
| Phase 1, Task 2 (Group B), Stage E4d | Yes (14 Dec 2026) | Implementation approved (14 Dec 2026, E4d only); final review approved by the owner (14 Dec 2026); Git checkpoint `d3e1907` | Yes | Tested: 24 E4d browser checks; E4c 67; E4b 57; E4a 26 + 18 + 20 + 13; SSR 28; E2 33, E3a 28, E3b 34. Build-verified: whole project 0 type errors, `npm run build` succeeds, lint 0 errors and 1 accepted legacy warning. Owner-approved. |
| E4d update (14 Dec 2026) | | Final review approved by you | | Git checkpoint `d3e1907` |
| Phase 1, Tasks 2 to 13 | Listed | No | No | No |
| Phase 2: real accounts (Supabase) | Listed | No | No | No |

### Status tracker with eight statuses (added 14 Dec 2026)

From Batch 1 on, each batch is tracked with the owner's eight statuses. The tables above keep their earlier five-column form and are not rewritten.

| Batch | Planned | Implemented | Tested | Build-verified | Owner-reviewed | Owner-approved | Copied into the original project | Verified in the original project |
|---|---|---|---|---|---|---|---|---|
| Batch 1: lifecycle backbone | Yes (14 Dec 2026) | Yes, with the reset correction, the decision-card layout fix (16 Dec 2026) and the Overview trail layout (revision 7, 17 Dec 2026) | Yes (29 repository tests after revision 7; earlier suites) | Yes (`tsc -b`, build, lint, rerun after each correction) | Yes: the owner found the reset issue, the decision-card overflow and the Overview status overlap; the owner confirmed the decision-card fix and found revision 6 incomplete (revision 7 replaces it) | Yes: closed by the owner (17 Dec 2026) | Yes (owner-confirmed, 17 Dec 2026) | Yes (owner-confirmed, verified locally, 17 Dec 2026) |
| Batch 2a: audit fixes and owner decisions D1 to D5 | Yes (18 Dec 2026), approved by the owner | Yes (18 Dec 2026), with the "Latest" mark correction and the version margin fix | Yes (44 repository tests, 15 new) | Yes (`tsc -b`, lint, build, rerun after each correction) | Yes: two issues found (the repeated "Latest" mark, V04's version margin) and corrected (18 Dec 2026) | Not yet | Not yet confirmed | Not yet confirmed |
| Batch 2: feedback and decision lifecycle | Approved in the four-batch order | No | No | No | No | No | No | No |
| Batch 3: direction and concepts | Approved in the four-batch order | No | No | No | No | No | No | No |
| Batch 4: conversation, polish and release | Approved in the four-batch order | No | No | No | No | No | No | No |

## 12. Interview explanation — current stage

> I migrated an existing creative-collaboration prototype from vanilla HTML, CSS, and JavaScript into a React and TypeScript application using Vite. I preserved the original prototype as a reference, migrated the marketing experience first, and then moved the demo workspace into React components. I added a demo route and used TypeScript interfaces to describe the project data. The seed function provides the initial demo state, while browser storage preserves changes made during the demo. I'm learning the implementation incrementally and documenting how feedback, decisions, and versions connect so the product's traceability principle is reflected in the data model.

Only describe work as completed after it has been checked in the project.

**Updated explanation (9 Dec 2026).** The paragraph above stays as the record of the earlier stage. This one adds the data model work. It describes a proposal, not implemented code.

> Before changing the product logic, I designed the data model on paper and reviewed it over six revisions. The model stores what people actually do, such as picking, agreeing, sending and approving, and works out states like "agreed", "approved" or a feedback item's stage from those records, so the data can't contradict itself. Agreements are tied to the exact revision of a decision or direction they were given to, so if anyone edits the wording, both people agree again and the history shows what each agreement covered. I also planned how the database will enforce these rules later, with foreign keys, uniqueness rules and row-level security in Supabase.

**Updated explanation (14 Dec 2026, Batch 1).** The paragraphs above stay as the record of earlier stages.

> I took the data model from paper into a working product: a project can now be created in the browser and taken from the client's brief through an agreed direction, deliverables, versions, review, approval and a second round, with every step recorded in History. I made multi-record actions atomic and checked twice, fixed a stale-state bug in the store with a ref, and added Playwright tests that run the real app and verify the saved data.

## 13. Update protocol

Whenever the owner shares a new Claude response or confirms a step:
1. Record the step/status.
2. Summarize what changed and why.
3. Add file paths and code concepts.
4. Explain unfamiliar concepts simply.
5. Add a diagram or analogy where it helps memory.
6. Record testing and results.
7. Update the interview explanation when the project advances.

Make the document understandable without access to the chat. Avoid references such as “as discussed above.”

**Added 9 Dec 2026 (for implementation tasks under the updated working agreement in section 5):**

8. Record each task with the ten points: objective, product reasoning, files, implementation, technical concepts, design decisions, testing, learning exercises, issues and limitations, progress status.
9. Keep earlier revisions of a task entry. Mark them as superseded instead of deleting them.
10. Add each new exercise to the exercise tracker with its status (complete, pending or skipped).
11. Keep product decisions in `docs/data-model.md` and the Product & Design Understanding doc. This file records learning and links to them.
12. Before replacing this file with a newer copy, compare and merge. Never overwrite it.

**Added 14 Dec 2026 (owner's permanent rules):**

13. Update this file after every implementation batch, never later.
14. Use the eight statuses (Planned, Implemented, Tested, Build-verified, Owner-reviewed, Owner-approved, Copied into the original project, Verified in the original project). Mark the last four only when the owner confirms them.
15. Include data-flow diagrams and an interview-ready summary for each batch.

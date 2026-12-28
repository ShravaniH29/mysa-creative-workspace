import { expect, test, type Page } from '@playwright/test'
import type { DemoState } from '../../src/demo/types.ts'
import { eventsOf, failNextSave, freshDemo, resetCounts, saved, seedSnapshot, setRole, writes } from './helpers.ts'

/**
 * Batch 2a (18 Dec 2026): the Task 3 audit fixes and the owner's decisions D1 to D5.
 *
 * T1  D1: only an approved version can be set as current; an older approved one can be
 * T2  D2: "Latest approved" marks only the most recent approval, and setting an older
 *         approved version as current changes neither that mark nor any approval
 * T3  D3, B1, B2: the client sees nothing of a draft until it is sent
 * T4  D4, B4: a version made from a decision copies the artwork exactly
 * T5  B3: Overview's next step through a decision, for both people
 * T6  B5: two Direction agreements in the same instant save one each, and one shared event
 * T7  B6: two reply submits in the same instant save one reply
 * T8  I1: requesting changes is recorded and shown in History
 * T9  D5: one agreement adds nothing to History; both add one line
 * T10 Refresh: each page shows the same after a reload, in both views
 * T11 A failed save in each changed action saves nothing, and a retry works
 */

const FENWICK = 'fenwick'

const versionsOf = (s: DemoState) =>
  s.versions.filter((v) => s.deliverables.find((d) => d.id === v.deliverableId)?.projectId === FENWICK).sort((a, b) => a.num - b.num)
const versionId = (s: DemoState, num: number) => versionsOf(s).find((v) => v.num === num)!.id
const currentNum = (s: DemoState) => versionsOf(s).find((v) => v.id === s.deliverables.find((d) => d.projectId === FENWICK)!.currentVersionId)?.num

async function openVersion(page: Page, num: number) {
  const s = (await saved(page)) ?? (await seedSnapshot(page))
  await page.goto(`/demo/p/${FENWICK}/work/${versionId(s, num)}`)
  await expect(page.locator('.version-meta__title')).toHaveText(new RegExp(`^V0${num} · `))
}

async function approve(page: Page, num: number) {
  await setRole(page, 'client')
  await openVersion(page, num)
  await page.getByRole('button', { name: `Approve V0${num}` }).click()
  await expect(page.getByRole('button', { name: `Approve V0${num}` })).toHaveCount(0)
}

async function requestChanges(page: Page, num: number, text = 'The wordmark still feels tight.') {
  await setRole(page, 'client')
  await openVersion(page, num)
  await page.locator('textarea[id^="rc-text-"]').fill(text)
  await page.getByRole('button', { name: 'Request changes' }).click()
  await expect(page.getByRole('button', { name: 'Request changes' })).toHaveCount(0)
}

async function propose(page: Page, title: string, changes = 'Open the letter spacing.', stays = 'The colours\nThe crest') {
  await page.goto(`/demo/p/${FENWICK}/decisions`)
  await page.getByRole('button', { name: 'New decision' }).click()
  await page.fill('#d-title', title)
  await page.fill('#d-statement', `${title}.`)
  await page.fill('#d-changes', changes)
  await page.fill('#d-stays', stays)
  await page.fill('#d-why', 'Clara asked for it.')
  await page.getByRole('button', { name: 'Propose decision' }).click()
  await expect(page.locator('dialog[open]')).toHaveCount(0)
}

async function agreeBoth(page: Page) {
  await page.goto(`/demo/p/${FENWICK}/decisions`)
  await setRole(page, 'designer')
  await page.getByRole('button', { name: 'Agree as designer' }).first().click()
  await setRole(page, 'client')
  await page.getByRole('button', { name: 'Agree as client' }).first().click()
  await expect(page.getByRole('button', { name: 'Agree as client' })).toHaveCount(0)
}

/** As the designer, starts the next version from the agreed decision. Lands on its page. */
async function startNext(page: Page, num: number) {
  await setRole(page, 'designer')
  await page.goto(`/demo/p/${FENWICK}/decisions`)
  await page.getByRole('button', { name: new RegExp(`V0${num} from this decision`) }).click()
  await expect(page.locator('.version-meta__title')).toHaveText(new RegExp(`^V0${num} · `))
}

async function send(page: Page, num: number) {
  await setRole(page, 'designer')
  await openVersion(page, num)
  await page.getByRole('button', { name: `Send V0${num} for review` }).click()
  await expect(page.getByRole('button', { name: `Send V0${num} for review` })).toHaveCount(0)
}

/** Seed V03 approved, then V04 made from a decision, sent and approved. V03 stays current. */
async function twoApprovals(page: Page) {
  await approve(page, 3)
  await propose(page, 'Open spacing')
  await agreeBoth(page)
  await startNext(page, 4)
  await send(page, 4)
  await approve(page, 4)
  await setRole(page, 'designer')
}

/** The text of every mark on one version tab, and its status tag (as written, before CSS capitals). */
async function tab(page: Page, num: number) {
  const t = page.locator('.vtab', { has: page.locator('.vtab__num', { hasText: `V0${num}` }) })
  return { status: ((await t.locator('.status').textContent()) ?? '').trim(), marks: (await t.locator('.vtab__mark').allTextContents()).map((x) => x.trim()) }
}

/** The marks in the version margin, as written. */
const marginMarks = async (page: Page) => (await page.locator('.version-marks .vtab__mark').allTextContents()).map((x) => x.trim())

const nextText = (page: Page) => page.locator('aside.margin .margin__block', { hasText: 'Next' }).locator('.margin__text').innerText()

test('T1 D1: only an approved version can be set as current, including an older one', async ({ page }) => {
  await freshDemo(page, `/demo/p/${FENWICK}/work`)
  await seedSnapshot(page)
  // V02 has changes requested: no way to make it current.
  await openVersion(page, 2)
  await expect(page.getByRole('button', { name: 'Set as current' })).toHaveCount(0)

  await twoApprovals(page)
  // V04 approved, not current: the prompt sets it.
  await openVersion(page, 4)
  await page.locator('.prompt').getByRole('button', { name: 'Set as current' }).click()
  expect(currentNum((await saved(page))!)).toBe(4)

  // V03, an older approved version, can be set back as current.
  await openVersion(page, 3)
  await page.getByRole('button', { name: 'Set as current' }).click()
  expect(currentNum((await saved(page))!)).toBe(3)
  const set = eventsOf((await saved(page))!, FENWICK).filter((e) => e.kind === 'version.set_current').map((e) => e.summary)
  expect(set).toEqual(['Wordmark V04 set as current.', 'Wordmark V03 set as current.'])

  // A version in review can't be made current either.
  await propose(page, 'Warmer ground')
  await agreeBoth(page)
  await startNext(page, 5)
  await send(page, 5)
  await openVersion(page, 5)
  await expect(page.getByRole('button', { name: 'Set as current' })).toHaveCount(0)

  // Correction (18 Dec 2026): the newest version (V05, in review) isn't the latest approved
  // (V04), so V05 keeps its "Latest" mark and V04 shows only "Latest approved", in both views.
  for (const role of ['designer', 'client'] as const) {
    await setRole(page, role)
    await openVersion(page, 5)
    expect(await marginMarks(page), role).toContain('Latest')
    expect(await marginMarks(page), role).not.toContain('Latest approved')
    expect((await tab(page, 5)).marks, role).not.toContain('Latest approved')
    await openVersion(page, 4)
    expect(await marginMarks(page), role).toContain('Latest approved')
    expect(await marginMarks(page), role).not.toContain('Latest')
    expect((await tab(page, 4)).marks, role).toContain('Latest approved')
  }
})

test('T2 D2: Latest approved marks the newest approval; older approvals and the mark survive a change of current', async ({ page }) => {
  await freshDemo(page, `/demo/p/${FENWICK}/work`)
  await seedSnapshot(page)
  await twoApprovals(page)
  const outcomesBefore = (await saved(page))!.reviewOutcomes

  const check = async () => {
    await openVersion(page, 4)
    expect(await tab(page, 3)).toMatchObject({ status: 'Approved' })
    expect((await tab(page, 3)).marks).not.toContain('Latest approved')
    expect(await tab(page, 4)).toMatchObject({ status: 'Approved' })
    expect((await tab(page, 4)).marks).toContain('Latest approved')
    await expect(page.locator('.version-marks')).toContainText('Latest approved')
    // Correction (18 Dec 2026): V04 is the newest version and the latest approved, so
    // "Latest" isn't repeated beside "Latest approved".
    expect(await marginMarks(page)).toContain('Latest approved')
    expect(await marginMarks(page)).not.toContain('Latest')
    await openVersion(page, 3)
    await expect(page.locator('.version-marks')).not.toContainText('Latest approved')
    expect(await marginMarks(page)).not.toContain('Latest')
  }
  await check()
  // V03 is current. Make V04 current, then V03 again: the mark and the approvals never move.
  await openVersion(page, 4)
  await page.locator('.prompt').getByRole('button', { name: 'Set as current' }).click()
  await check()
  await openVersion(page, 3)
  await page.getByRole('button', { name: 'Set as current' }).click()
  expect(currentNum((await saved(page))!)).toBe(3)
  await check()
  expect(await tab(page, 3)).toEqual({ status: 'Approved', marks: ['Current'] })
  expect((await saved(page))!.reviewOutcomes).toEqual(outcomesBefore)
  // The client sees the same marks.
  await setRole(page, 'client')
  await check()
})

test('T3 D3, B1, B2: the client sees nothing of a draft until it is sent', async ({ page }) => {
  await freshDemo(page, `/demo/p/${FENWICK}/work`)
  await seedSnapshot(page)
  await approve(page, 3)
  await propose(page, 'Open spacing')
  await agreeBoth(page)
  await startNext(page, 4)

  // Designer: the draft is everywhere it belongs.
  await page.goto(`/demo/p/${FENWICK}/history`)
  await expect(page.locator('.history__item', { hasText: 'Open spacing, made from Decision 03.' })).toHaveCount(1)
  await page.goto(`/demo/p/${FENWICK}/decisions`)
  await expect(page.locator('p.meta', { hasText: 'Produced' }).getByRole('link', { name: 'V04' })).toHaveCount(1)

  // Client: no trace of V04 on any page.
  await setRole(page, 'client')
  for (const path of ['/demo', `/demo/p/${FENWICK}/overview`, `/demo/p/${FENWICK}/work`, `/demo/p/${FENWICK}/decisions`, `/demo/p/${FENWICK}/history`]) {
    await page.goto(path)
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('main'), path).not.toContainText('V04')
  }

  // Sent: the creation line (with its original date) and the sent line, and the link opens V04.
  await send(page, 4)
  await setRole(page, 'client')
  await page.goto(`/demo/p/${FENWICK}/history`)
  await expect(page.locator('.history__item', { hasText: 'Open spacing, made from Decision 03.' })).toHaveCount(1)
  await expect(page.locator('.history__item', { hasText: 'V04' })).toHaveCount(2)
  await page.goto(`/demo/p/${FENWICK}/decisions`)
  await page.locator('p.meta', { hasText: 'Produced' }).getByRole('link', { name: 'V04' }).click()
  await expect(page.locator('.version-meta__title')).toHaveText(/^V04 · Open spacing$/)
})

test('T4 D4, B4: a version made from a decision is an exact copy of the previous artwork', async ({ page }) => {
  await freshDemo(page, `/demo/p/${FENWICK}/work`)
  await seedSnapshot(page)
  // Every artwork setting on V03 (stored fixture: the seed's V03 has only some of them).
  const artwork = { bg: '#1f2a24', fg: '#f4efe6', accent: '#c8a24a', track: 0.12, italic: true, rope: true, sub: 'Whitstable · Est. 1931' }
  await page.evaluate(({ id, artwork }) => {
    const s = JSON.parse(localStorage.getItem('mysa-demo-v2')!)
    s.versions.find((v: { id: string }) => v.id === id).artwork = artwork
    localStorage.setItem('mysa-demo-v2', JSON.stringify(s))
  }, { id: versionId((await saved(page))!, 3), artwork })
  await page.reload()
  await requestChanges(page, 3)
  await propose(page, 'Open spacing', 'Open the letter spacing.', 'The colours\nThe crest.')
  await agreeBoth(page)
  await startNext(page, 4)
  const s = (await saved(page))!
  const v4 = versionsOf(s).find((v) => v.num === 4)!
  expect(v4.artwork).toEqual(artwork)
  expect(v4.title).toBe('Open spacing')
  expect(v4.summary).toBe('Made from Decision 03. Changes: Open the letter spacing. Stays: The colours; The crest.')
  expect(v4.sentAt).toBeNull()
})

test('T5 B3: Overview says what each person should do, all the way through a decision', async ({ page }) => {
  await freshDemo(page, `/demo/p/${FENWICK}/overview`)
  await seedSnapshot(page)
  const both = async (designer: string, client: string) => {
    for (const [role, text] of [['designer', designer], ['client', client]] as const) {
      await setRole(page, role)
      await page.goto(`/demo/p/${FENWICK}/overview`)
      expect(await nextText(page), role).toBe(text)
    }
  }
  await requestChanges(page, 3)
  await both('Decide what changes in Wordmark V03.', 'Decide what changes in Wordmark V03.')
  await setRole(page, 'designer')
  await propose(page, 'Open spacing')
  await both('Agree to Decision 03: Open spacing.', 'Agree to Decision 03: Open spacing.')
  await page.goto(`/demo/p/${FENWICK}/decisions`)
  await setRole(page, 'designer')
  await page.getByRole('button', { name: 'Agree as designer' }).click()
  await both('Waiting for Clara to agree Decision 03.', 'Agree to Decision 03: Open spacing.')
  await page.goto(`/demo/p/${FENWICK}/decisions`)
  await setRole(page, 'client')
  await page.getByRole('button', { name: 'Agree as client' }).click()
  await both('Start Wordmark V04 from Decision 03.', 'Waiting for Ravi to start Wordmark V04.')
  await startNext(page, 4)
  await both('Send Wordmark V04 for review.', 'Waiting for the next version of Wordmark.')
  await send(page, 4)
  await both('Wordmark V04 is with Clara for review.', 'Review Wordmark V04.')
})

test('T5b B3: a decision waiting for the other person is named even when nothing else is open', async ({ page }) => {
  await freshDemo(page, `/demo/p/${FENWICK}/overview`)
  await seedSnapshot(page)
  await approve(page, 3)
  await setRole(page, 'designer')
  await propose(page, 'A note for later')
  await page.getByRole('button', { name: 'Agree as designer' }).click()
  await page.goto(`/demo/p/${FENWICK}/overview`)
  expect(await nextText(page)).toBe('Waiting for Clara to agree Decision 03.')
})

test('T6 B5, D5: two Direction agreements in the same instant save one each, and one shared event', async ({ page }) => {
  await freshDemo(page, '/demo/p/lumen/direction')
  await seedSnapshot(page)
  const clickTwice = () => page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.startsWith('Agree to this direction'))!
    b.click(); b.click()
  })
  const count = async () => {
    const s = (await saved(page))!
    const direction = s.directions.find((d) => d.projectId === 'lumen')!
    const rounds = s.agreementRounds.filter((r) => r.directionId === direction.id).map((r) => r.id)
    return {
      designer: s.agreements.filter((a) => rounds.includes(a.roundId) && a.memberId === 'lumen-ravi').length,
      client: s.agreements.filter((a) => rounds.includes(a.roundId) && a.memberId === 'lumen-iris').length,
      events: s.events.filter((e) => e.kind === 'round.agreed' && rounds.includes(e.subjectId)).length,
    }
  }
  await setRole(page, 'designer')
  await clickTwice()
  await expect(page.getByRole('button', { name: /Agree to this direction/ })).toHaveCount(0)
  expect(await count()).toEqual({ designer: 1, client: 0, events: 0 })
  await setRole(page, 'client')
  await clickTwice()
  await expect(page.getByText('Agreed directions are locked.')).toBeVisible()
  expect(await count()).toEqual({ designer: 1, client: 1, events: 1 })
  await page.goto('/demo/p/lumen/history')
  await expect(page.locator('.history__item', { hasText: 'Creative direction agreed by both.' })).toHaveCount(1)
})

test('T7 B6: two reply submits in the same instant save one reply', async ({ page }) => {
  await freshDemo(page, `/demo/p/${FENWICK}/work`)
  await seedSnapshot(page)
  await openVersion(page, 3)
  const before = (await saved(page))!
  await page.getByRole('button', { name: 'Reply' }).first().click()
  await page.fill('textarea[name="reply"]', 'Looking at it now.')
  await page.evaluate(() => { const f = document.querySelector<HTMLTextAreaElement>('textarea[name="reply"]')!.form!; f.requestSubmit(); f.requestSubmit() })
  await expect(page.locator('textarea[name="reply"]')).toHaveCount(0)
  const s = (await saved(page))!
  expect(s.replies.length - before.replies.length).toBe(1)
  expect(s.events.filter((e) => e.kind === 'reply.added').length - before.events.filter((e) => e.kind === 'reply.added').length).toBe(1)
})

test('T8 I1: requesting changes is recorded once, in one save, and shown in History', async ({ page }) => {
  await freshDemo(page, `/demo/p/${FENWICK}/work`)
  await seedSnapshot(page)
  await setRole(page, 'client')
  await openVersion(page, 3)
  await resetCounts(page)
  await page.locator('textarea[id^="rc-text-"]').fill('The wordmark still feels tight.')
  await page.getByRole('button', { name: 'Request changes' }).click()
  await expect(page.getByRole('button', { name: 'Request changes' })).toHaveCount(0)
  expect(await writes(page)).toBe(1)
  const s = (await saved(page))!
  const outcome = s.reviewOutcomes.find((o) => o.versionId === versionId(s, 3))!
  const last = eventsOf(s, FENWICK).slice(-2)
  expect(last.map((e) => [e.kind, e.subjectType])).toEqual([['review.changes_requested', 'review_outcome'], ['feedback.added', 'feedback']])
  expect(last[0]).toMatchObject({ subjectId: outcome.id, actorId: 'fenwick-clara', summary: 'Clara asked for changes to V03.' })
  for (const role of ['client', 'designer'] as const) {
    await setRole(page, role)
    await page.goto(`/demo/p/${FENWICK}/history`)
    const item = page.locator('.history__item', { hasText: 'Clara asked for changes to V03.' })
    await expect(item).toHaveCount(1)
    await expect(item.locator('.history__kind')).toHaveText('Changes requested')
    await expect(page.locator('.history__item', { hasText: 'The wordmark still feels tight.' })).toHaveCount(1)
  }
})

test('T9 D5: one agreement adds nothing to History; both add one line', async ({ page }) => {
  await freshDemo(page, `/demo/p/${FENWICK}/decisions`)
  await seedSnapshot(page)
  await propose(page, 'Open spacing')
  const agreedLines = async () => {
    await page.goto(`/demo/p/${FENWICK}/history`)
    return page.locator('.history__item', { hasText: 'Decision 03' }).filter({ hasText: 'Agreed by both' }).count()
  }
  await page.getByRole('button', { name: 'Agree as designer' }).click()
  expect(await agreedLines()).toBe(0)
  await page.goto(`/demo/p/${FENWICK}/decisions`)
  await setRole(page, 'client')
  await page.getByRole('button', { name: 'Agree as client' }).click()
  expect(await agreedLines()).toBe(1)
  // The direction: one person agreeing writes no event.
  await page.goto('/demo/p/lumen/direction')
  await setRole(page, 'designer')
  await page.getByRole('button', { name: 'Agree to this direction as designer' }).click()
  await page.goto('/demo/p/lumen/history')
  await expect(page.locator('.history__item', { hasText: 'agreed by both' })).toHaveCount(0)
})

test('T10 refresh: every page shows the same after a reload, in both views', async ({ page }) => {
  await freshDemo(page, `/demo/p/${FENWICK}/work`)
  await seedSnapshot(page)
  await approve(page, 3)
  await propose(page, 'Open spacing')
  await agreeBoth(page)
  await startNext(page, 4)
  const s = (await saved(page))!
  const pages = ['overview', 'direction', 'work', `work/${versionId(s, 3)}`, `work/${versionId(s, 4)}`, 'decisions', 'history']
  for (const role of ['designer', 'client'] as const) {
    await setRole(page, role)
    for (const path of pages) {
      await page.goto(`/demo/p/${FENWICK}/${path}`)
      await expect(page.locator('h1')).toBeVisible()
      const before = await page.locator('main').innerText()
      await page.reload()
      await expect(page.locator('h1')).toBeVisible()
      expect(await page.locator('main').innerText(), `${role} ${path}`).toBe(before)
    }
  }
})

test('T11 a failed save in each changed action saves nothing, and a retry works', async ({ page }) => {
  await freshDemo(page, `/demo/p/${FENWICK}/work`)
  await seedSnapshot(page)
  const same = async (label: string, before: DemoState) => expect(await saved(page), label).toEqual(before)

  // Reply.
  await openVersion(page, 3)
  await page.getByRole('button', { name: 'Reply' }).first().click()
  await page.fill('textarea[name="reply"]', 'Looking at it now.')
  let before = (await saved(page))!
  await failNextSave(page)
  await page.getByRole('button', { name: 'Reply as designer' }).click()
  await same('reply', before)
  await page.getByRole('button', { name: 'Reply as designer' }).click()
  await expect(page.locator('textarea[name="reply"]')).toHaveCount(0)
  expect((await saved(page))!.replies.length).toBe(before.replies.length + 1)

  // Request changes.
  await setRole(page, 'client')
  await openVersion(page, 3)
  await page.locator('textarea[id^="rc-text-"]').fill('Still tight.')
  before = (await saved(page))!
  await failNextSave(page)
  await page.getByRole('button', { name: 'Request changes' }).click()
  await same('request changes', before)
  await page.getByRole('button', { name: 'Request changes' }).click()
  await expect(page.getByRole('button', { name: 'Request changes' })).toHaveCount(0)

  // Start a version.
  await propose(page, 'Open spacing')
  await agreeBoth(page)
  await setRole(page, 'designer')
  await page.goto(`/demo/p/${FENWICK}/decisions`)
  before = (await saved(page))!
  await failNextSave(page)
  await page.getByRole('button', { name: /V04 from this decision/ }).click()
  await same('start version', before)
  await startNext(page, 4)

  // Set as current (V04 sent and approved).
  await send(page, 4)
  await approve(page, 4)
  await setRole(page, 'designer')
  await openVersion(page, 4)
  before = (await saved(page))!
  await failNextSave(page)
  await page.locator('.prompt').getByRole('button', { name: 'Set as current' }).click()
  await same('set current', before)
  await page.locator('.prompt').getByRole('button', { name: 'Set as current' }).click()
  expect(currentNum((await saved(page))!)).toBe(4)

  // Direction agreement.
  await page.goto('/demo/p/lumen/direction')
  before = (await saved(page))!
  await failNextSave(page)
  await page.getByRole('button', { name: 'Agree to this direction as designer' }).click()
  await same('direction agree', before)
  await page.getByRole('button', { name: 'Agree to this direction as designer' }).click()
  await expect(page.getByRole('button', { name: 'Agree to this direction as designer' })).toHaveCount(0)
  expect((await saved(page))!.agreements.length).toBe(before.agreements.length + 1)
})

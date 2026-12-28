import { expect, test } from '@playwright/test'
import { eventsOf, failNextSave, freshDemo, messages, navigations, resetCounts, saved, seedSnapshot, setRole, writes } from './helpers.ts'

/** Batch 1: creating a project writes the approved model, all at once or not at all. */

const BRIEF = 'A warm neighbourhood bakery that feels honest and unhurried, never twee.'

async function openDialog(page: import('@playwright/test').Page) {
  await page.getByRole('button', { name: 'New project' }).first().click()
  await expect(page.locator('#p-name')).toBeFocused()
}

test('only the designer sees "New project"', async ({ page }) => {
  await freshDemo(page)
  await expect(page.getByRole('button', { name: 'New project' })).toBeVisible()
  await setRole(page, 'client')
  await expect(page.getByRole('button', { name: 'New project' })).toHaveCount(0)
})

test('invalid forms are refused and save nothing', async ({ page }) => {
  await freshDemo(page)
  const before = await seedSnapshot(page)
  await openDialog(page)
  await resetCounts(page)

  await page.getByRole('button', { name: 'Create project' }).click()
  await expect(page.locator('.form-error')).toHaveText("Fill in the project name and the client's brief.")

  await page.fill('#p-name', 'Harbour Bakery')
  await page.fill('#p-intent', BRIEF)
  await page.selectOption('#p-client', 'ravi')
  await page.getByRole('button', { name: 'Create project' }).click()
  await expect(page.locator('.form-error')).toHaveText('The designer and the client must be different people.')

  await page.selectOption('#p-client', 'iris')
  await page.getByRole('button', { name: 'Create project' }).click()
  await expect(page.locator('.form-error')).toHaveText('Pick at least one word from the brief.')

  for (const w of ['Warm', 'Neighbourhood', 'Bakery', 'Honest', 'Unhurried', 'Twee']) {
    await page.locator('.word-picks label.check', { hasText: new RegExp(`^${w}$`) }).click()
  }
  await page.getByRole('button', { name: 'Create project' }).click()
  await expect(page.locator('.form-error')).toHaveText('Pick up to 5 words.')

  expect(await writes(page)).toBe(0)
  expect(await saved(page)).toEqual(before)
  await page.getByRole('button', { name: 'Cancel' }).click()
  await expect(page.locator('dialog[open]')).toHaveCount(0)
  expect(await writes(page)).toBe(0)
})

test('only words from the brief are offered', async ({ page }) => {
  await freshDemo(page)
  await openDialog(page)
  await expect(page.locator('.word-picks')).toHaveCount(0)
  await page.fill('#p-intent', BRIEF)
  await expect(page.locator('.word-picks label.check')).toHaveText(['Warm', 'Neighbourhood', 'Bakery', 'Honest', 'Unhurried', 'Never', 'Twee'])
})

test('a valid project creates every linked record in one save', async ({ page }) => {
  await freshDemo(page)
  const before = await seedSnapshot(page)
  await openDialog(page)
  await page.fill('#p-name', 'Harbour Bakery')
  await page.selectOption('#p-type', 'Packaging')
  await page.selectOption('#p-client', 'iris')
  await page.fill('#p-intent', BRIEF)
  for (const w of ['Warm', 'Honest', 'Unhurried']) await page.locator('.word-picks label.check', { hasText: new RegExp(`^${w}$`) }).click()
  await page.fill('#p-deliverable', 'Wordmark')
  await resetCounts(page)
  await page.getByRole('button', { name: 'Create project' }).click()
  await expect(page).toHaveURL(/\/demo\/p\/harbour-bakery\/direction$/)

  expect(await writes(page)).toBe(1)
  expect(await navigations(page)).toBe(1)
  expect(await messages(page)).toContain('Harbour Bakery created. Agree the creative direction together to start the work.')
  const s = (await saved(page))!
  const id = 'harbour-bakery'
  expect(s.projects.find((p) => p.id === id)).toMatchObject({ name: 'Harbour Bakery', type: 'Packaging', meetLink: null, archivedAt: null })
  const members = s.members.filter((m) => m.projectId === id)
  expect(members.map((m) => [m.personId, m.role])).toEqual([['ravi', 'designer'], ['iris', 'client']])
  const client = members.find((m) => m.role === 'client')!
  const designer = members.find((m) => m.role === 'designer')!
  expect(s.briefRevisions.filter((b) => b.projectId === id)).toEqual([expect.objectContaining({ num: 1, text: BRIEF, authorId: client.id })])
  const direction = s.directions.find((d) => d.projectId === id)!
  const revisions = s.directionRevisions.filter((r) => r.directionId === direction.id)
  expect(revisions).toEqual([expect.objectContaining({ num: 1, briefRevisionId: `${id}-brief-1`, authorId: designer.id, fromDecisionRevisionId: null })])
  const words = s.directionWords.filter((w) => w.directionId === direction.id)
  expect(words.map((w) => [w.word, w.source, w.addedBy, w.addedInRevision, w.removedInRevision]))
    .toEqual(['Warm', 'Honest', 'Unhurried'].map((w) => [w, 'brief', designer.id, revisions[0].id, null]))
  const rounds = s.agreementRounds.filter((r) => r.directionId === direction.id)
  expect(rounds).toEqual([expect.objectContaining({ num: 1, directionRevisionId: revisions[0].id, decisionId: null, voidedAt: null })])
  expect(s.agreements.filter((a) => a.roundId === rounds[0].id)).toEqual([])
  expect(s.deliverables.filter((d) => d.projectId === id)).toEqual([expect.objectContaining({ name: 'Wordmark', position: 1, currentVersionId: null })])
  expect(eventsOf(s, id).map((e) => [e.kind, e.summary])).toEqual([
    ['project.created', "Harbour Bakery created, with Iris Okafor's brief."],
    ['deliverable.added', 'Added Wordmark.'],
  ])
  // Fenwick and Lumen are untouched.
  for (const key of ['projects', 'members', 'briefRevisions', 'directions', 'directionWords', 'deliverables', 'versions', 'events'] as const) {
    expect((s[key] as { id: string }[]).filter((x) => !x.id.startsWith(id) && !(before[key] as { id: string }[]).every((b) => b.id !== x.id)))
      .toEqual(before[key])
  }
  await expect(page.getByText('Not yet agreed')).toHaveCount(2)
})

test('a failed save leaves nothing behind, and a retry works', async ({ page }) => {
  await freshDemo(page)
  const before = await seedSnapshot(page)
  await openDialog(page)
  await page.fill('#p-name', 'Harbour Bakery')
  await page.selectOption('#p-client', 'iris')
  await page.fill('#p-intent', BRIEF)
  await page.locator('.word-picks label.check', { hasText: /^Warm$/ }).click()
  await resetCounts(page)
  await failNextSave(page)
  await page.getByRole('button', { name: 'Create project' }).click()
  await expect(page.locator('dialog[open]')).toBeVisible()
  expect(await saved(page)).toEqual(before)
  expect(await navigations(page)).toBe(0)
  await expect(page.locator('#p-name')).toHaveValue('Harbour Bakery')
  await page.getByRole('button', { name: 'Create project' }).click()
  await expect(page).toHaveURL(/harbour-bakery\/direction$/)
  expect(await writes(page)).toBe(1)
  expect((await saved(page))!.projects.filter((p) => p.id === 'harbour-bakery')).toHaveLength(1)
})

test('submitting twice in the same instant creates one project', async ({ page }) => {
  await freshDemo(page)
  await seedSnapshot(page)
  await openDialog(page)
  await page.fill('#p-name', 'Harbour Bakery')
  await page.selectOption('#p-client', 'iris')
  await page.fill('#p-intent', BRIEF)
  await page.locator('.word-picks label.check', { hasText: /^Warm$/ }).click()
  await resetCounts(page)
  await page.evaluate(() => { const f = document.querySelector('dialog form') as HTMLFormElement; f.requestSubmit(); f.requestSubmit(); f.requestSubmit() })
  await expect(page).toHaveURL(/harbour-bakery\/direction$/)
  expect(await writes(page)).toBe(1)
  const s = (await saved(page))!
  expect(s.projects.map((p) => p.id)).toEqual(['fenwick', 'lumen', 'harbour-bakery'])
})

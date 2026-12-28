import { expect, test } from '@playwright/test'
import { failNextSave, freshDemo, messages, resetCounts, saved, seedSnapshot, writes } from './helpers.ts'

/**
 * Batch 1: the store fix for limitation 6d. `update` now builds on the most
 * recently saved state, so actions in the same instant no longer overwrite
 * each other, and a failed save changes nothing.
 */

async function propose(page: import('@playwright/test').Page, title: string) {
  await page.getByRole('button', { name: 'New decision' }).click()
  await page.fill('#d-title', title)
  await page.fill('#d-statement', `${title}.`)
  await page.fill('#d-changes', 'One thing')
  await page.fill('#d-stays', 'Everything else')
  await page.fill('#d-why', 'A test of the store.')
  await page.getByRole('button', { name: 'Propose decision' }).click()
  await expect(page.locator('dialog[open]')).toHaveCount(0)
}

test('two agreements on different cards in the same instant both persist', async ({ page }) => {
  await freshDemo(page, '/demo/p/fenwick/decisions')
  await seedSnapshot(page)
  await propose(page, 'First')
  await propose(page, 'Second')
  await resetCounts(page)
  // Before the fix, the second save started from the same copy and dropped the first agreement.
  await page.evaluate(() => {
    document.querySelectorAll<HTMLButtonElement>('button').forEach((b) => { if (b.textContent === 'Agree as designer') b.click() })
  })
  await expect(page.getByRole('button', { name: 'Agree as designer' })).toHaveCount(0)
  expect(await writes(page)).toBe(2)
  const s = (await saved(page))!
  const rounds = s.agreementRounds.filter((r) => r.decisionId !== null && ['First', 'Second'].includes(s.decisions.find((d) => d.id === r.decisionId)!.title))
  expect(rounds).toHaveLength(2)
  for (const r of rounds) expect(s.agreements.filter((a) => a.roundId === r.id && a.memberId === 'fenwick-ravi')).toHaveLength(1)
})

test('a failed save changes nothing, and the next action builds on what was really saved', async ({ page }) => {
  await freshDemo(page, '/demo/p/fenwick/work')
  const before = await seedSnapshot(page)
  await page.getByRole('button', { name: 'Add a deliverable' }).click()
  await page.fill('#dl-name', 'Menu')
  await resetCounts(page)
  await failNextSave(page)
  await page.getByRole('button', { name: 'Add deliverable' }).click()
  expect(await messages(page)).toContain('Could not save. Browser storage may be full or turned off.')
  expect(await saved(page)).toEqual(before)
  await page.getByRole('button', { name: 'Cancel' }).click()
  await expect(page.locator('.deliverable-row', { hasText: 'Menu' })).toHaveCount(0)

  await page.getByRole('button', { name: 'Add a deliverable' }).click()
  await page.fill('#dl-name', 'Signage')
  await page.getByRole('button', { name: 'Add deliverable' }).click()
  const s = (await saved(page))!
  expect(s.deliverables.filter((d) => d.projectId === 'fenwick').map((d) => d.name)).toEqual(['Wordmark', 'Signage'])
})

test('reset restores the seed', async ({ page }) => {
  await freshDemo(page, '/demo/p/fenwick/work')
  const before = await seedSnapshot(page)
  await page.getByRole('button', { name: 'Add a deliverable' }).click()
  await page.fill('#dl-name', 'Signage')
  await page.getByRole('button', { name: 'Add deliverable' }).click()
  await page.getByRole('button', { name: 'Reset demo data' }).click()
  await expect(page).toHaveURL(/\/demo$/)
  const s = (await saved(page))!
  expect({ ...s, viewAs: before.viewAs }).toEqual(before)
  // After a reset, new actions build on the seed, not on what came before it.
  await page.goto('/demo/p/fenwick/work')
  await page.getByRole('button', { name: 'Add a deliverable' }).click()
  await page.fill('#dl-name', 'Menu')
  await page.getByRole('button', { name: 'Add deliverable' }).click()
  expect((await saved(page))!.deliverables.map((d) => d.name)).toEqual(['Wordmark', 'Menu'])
})

test('a failed reset save resets nothing, on screen or in storage', async ({ page }) => {
  // Batch 1 review correction (14 Dec 2026): reset used to change the screen even
  // when saving the seed failed. Now it behaves like every other save.
  await freshDemo(page, '/demo/p/fenwick/work')
  await seedSnapshot(page)
  await page.getByRole('button', { name: 'Add a deliverable' }).click()
  await page.fill('#dl-name', 'Signage')
  await page.getByRole('button', { name: 'Add deliverable' }).click()
  await expect(page.locator('.deliverable-row', { hasText: 'Signage' })).toBeVisible()
  const before = await saved(page)
  await resetCounts(page)

  await failNextSave(page)
  await page.getByRole('button', { name: 'Reset demo data' }).click()
  expect(await messages(page)).toContain('Could not save. Browser storage may be full or turned off.')
  expect(await messages(page)).not.toContain('Demo data restored.')
  expect(await saved(page)).toEqual(before)

  // The screen still holds the unreset data. Checked by moving within the app,
  // without reloading, so the page can't simply reread storage.
  await page.locator('.project-row', { hasText: 'Fenwick House' }).click()
  await page.locator('a.rail__link', { hasText: 'Work & feedback' }).click()
  await expect(page.locator('.deliverable-row', { hasText: 'Signage' })).toBeVisible()

  // The next action builds on the unreset data, not on the seed.
  await page.getByRole('button', { name: 'Add a deliverable' }).click()
  await page.fill('#dl-name', 'Menu')
  await page.getByRole('button', { name: 'Add deliverable' }).click()
  expect((await saved(page))!.deliverables.filter((d) => d.projectId === 'fenwick').map((d) => d.name)).toEqual(['Wordmark', 'Signage', 'Menu'])
})

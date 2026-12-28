import { expect, test } from '@playwright/test'
import { eventsOf, freshDemo, resetCounts, saved, seedSnapshot, setRole, writes } from './helpers.ts'

/** Batch 1: adding, renaming and reordering deliverables (designer only). */

test('Lumen: a deliverable can be added before the direction is agreed, but V01 waits for it', async ({ page }) => {
  await freshDemo(page, '/demo/p/lumen/work')
  await seedSnapshot(page)
  await resetCounts(page)
  await page.getByRole('button', { name: 'Add a deliverable' }).first().click()
  await page.fill('#dl-name', 'Packaging')
  await page.getByRole('button', { name: 'Add deliverable' }).click()
  await expect(page.getByRole('link', { name: 'Agree the direction first' })).toBeVisible()
  await expect(page.getByRole('button', { name: /Create .* V01/ })).toHaveCount(0)
  expect(await writes(page)).toBe(1)
  const s = (await saved(page))!
  expect(s.deliverables.filter((d) => d.projectId === 'lumen')).toEqual([expect.objectContaining({ name: 'Packaging', position: 1, currentVersionId: null })])
  expect(eventsOf(s, 'lumen').at(-1)).toMatchObject({ kind: 'deliverable.added', subjectType: 'deliverable', summary: 'Added Packaging.' })
})

test('names are unique, renaming is recorded, reordering is not', async ({ page }) => {
  await freshDemo(page, '/demo/p/fenwick/work')
  await seedSnapshot(page)

  await page.getByRole('button', { name: 'Add a deliverable' }).click()
  await page.fill('#dl-name', 'wordmark')
  await resetCounts(page)
  await page.getByRole('button', { name: 'Add deliverable' }).click()
  await expect(page.locator('.form-error')).toHaveText('This project already has a deliverable with that name.')
  expect(await writes(page)).toBe(0)
  await page.fill('#dl-name', 'Signs')
  await page.getByRole('button', { name: 'Add deliverable' }).click()
  await expect(page.locator('.deliverable-row', { hasText: 'Signs' })).toBeVisible()

  // The new deliverable can have its V01 straight away: Fenwick's direction is agreed.
  await expect(page.getByRole('button', { name: 'Create Signs V01' })).toBeVisible()

  const signs = page.locator('.deliverable-row', { hasText: 'Signs' })
  await signs.getByRole('button', { name: 'Rename' }).click()
  await resetCounts(page)
  await page.getByRole('button', { name: 'Rename', exact: true }).last().click()
  await expect(page.locator('dialog[open]')).toHaveCount(0)
  expect(await writes(page)).toBe(0)

  await signs.getByRole('button', { name: 'Rename' }).click()
  await page.fill('#dl-name', 'Signage')
  await page.locator('dialog').getByRole('button', { name: 'Rename' }).click()
  let s = (await saved(page))!
  expect(eventsOf(s, 'fenwick').at(-1)).toMatchObject({ kind: 'deliverable.edited', summary: 'Renamed Signs to Signage.' })

  const eventCount = eventsOf(s, 'fenwick').length
  await resetCounts(page)
  await page.getByRole('button', { name: 'Move Signage up' }).click()
  await expect(page.locator('.deliverable-row .label').first()).toHaveText('Signage')
  expect(await writes(page)).toBe(1)
  s = (await saved(page))!
  expect(eventsOf(s, 'fenwick')).toHaveLength(eventCount)
  expect(s.deliverables.filter((d) => d.projectId === 'fenwick').sort((a, b) => a.position - b.position).map((d) => d.name)).toEqual(['Signage', 'Wordmark'])

  // With several deliverables, History names the deliverable and Projects lists each one.
  await page.goto('/demo/p/fenwick/history')
  await expect(page.locator('.history__item', { hasText: 'Renamed Signs to Signage.' }).locator('.history__kind')).toHaveText('Signage')
  await expect(page.locator('.history__item', { hasText: 'Sent to Clara Holt for review.' }).first().locator('.history__kind')).toHaveText(/^Wordmark V0\d$/)
  await page.goto('/demo')
  await expect(page.locator('.project-row', { hasText: 'Fenwick House' })).toContainText('Signage No versions yet')
  await expect(page.locator('.project-row', { hasText: 'Fenwick House' })).toContainText('Wordmark V03 · In review')
})

test('the client has no deliverable controls', async ({ page }) => {
  await freshDemo(page, '/demo/p/fenwick/work')
  await setRole(page, 'client')
  for (const name of ['Add a deliverable', 'Rename', 'Edit draft', 'Set as current']) {
    await expect(page.getByRole('button', { name })).toHaveCount(0)
  }
})

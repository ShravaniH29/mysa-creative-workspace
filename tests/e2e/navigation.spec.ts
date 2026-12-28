import { expect, test } from '@playwright/test'
import { freshDemo, setRole } from './helpers.ts'

/** Batch 1: five sections, and review on each version's page (model conflict 11). */

test('the rail shows the five project sections', async ({ page }) => {
  await freshDemo(page, '/demo/p/fenwick/overview')
  // The label is the link's first text; a count (open feedback, pending decisions) may follow it.
  const labels = await page.locator('.rail__nav a.rail__link').evaluateAll((els) => els.map((e) => (e.firstChild?.textContent ?? '').trim()))
  expect(labels).toEqual(['All projects', 'Overview', 'Direction', 'Work & feedback', 'Decisions', 'History'])
})

test('an old /review address opens Work instead', async ({ page }) => {
  await freshDemo(page, '/demo/p/fenwick/review')
  await expect(page).toHaveURL(/\/demo\/p\/fenwick\/work$/)
  await expect(page.getByRole('heading', { name: 'The work under discussion' })).toBeVisible()
})

test('Work opens on the current version, with its review panel on the page', async ({ page }) => {
  await freshDemo(page, '/demo/p/fenwick/work')
  // Fenwick's seed sets V03 as current (data model, section 6).
  await expect(page.locator('.vtab[aria-current="true"]')).toContainText('V03')
  await expect(page.locator('.vtab[aria-current="true"] .vtab__mark')).toHaveText('Current')
  await expect(page.getByText("It's with Clara.")).toBeVisible()
  await setRole(page, 'client')
  await expect(page.getByRole('heading', { name: 'Your review of V03' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Approve V03' })).toBeVisible()
})

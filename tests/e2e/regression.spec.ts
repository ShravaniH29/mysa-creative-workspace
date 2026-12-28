import { expect, test } from '@playwright/test'
import { eventsOf, freshDemo, navigations, openSection, resetCounts, saved, seedSnapshot, setRole, writes } from './helpers.ts'

/**
 * Regression checks for earlier stages, kept in the repo so they can be rerun
 * in the original project. Fuller suites for E2 to E4d ran in Claude's
 * workspace; these cover the key behaviour of each stage.
 */

test('E2: History lists stored events, newest day first', async ({ page }) => {
  await freshDemo(page, '/demo/p/fenwick/history')
  const first = page.locator('.history__item').first()
  // The newest seed event is Clara's note on V03 (4 Oct 2026).
  await expect(first).toContainText('4 Oct 2026')
  await expect(first).toContainText('room-number style')
  await expect(page.locator('.history__item')).toHaveCount(15)
})

test('E2: both people agree Lumen\'s direction, and it locks', async ({ page }) => {
  await freshDemo(page, '/demo/p/lumen/direction')
  await seedSnapshot(page)
  await resetCounts(page)
  await page.getByRole('button', { name: 'Agree to this direction as designer' }).click()
  await setRole(page, 'client')
  await page.getByRole('button', { name: 'Agree to this direction as client' }).click()
  await expect(page.getByText('Agreed directions are locked.')).toBeVisible()
  const s = (await saved(page))!
  expect(eventsOf(s, 'lumen').at(-1)).toMatchObject({ kind: 'round.agreed', summary: 'Creative direction agreed by both.' })
})

test('E3a: client feedback, a designer reply, and stages worked out', async ({ page }) => {
  await freshDemo(page, '/demo/p/fenwick/work/v3')
  await seedSnapshot(page)
  const f4 = page.locator('article.feedback', { hasText: 'room-number style' })
  await expect(f4).toContainText('Received')
  await f4.getByRole('button', { name: 'Reply' }).click()
  await page.fill('#reply-f4', 'I can carry that onto the door signs.')
  await page.getByRole('button', { name: 'Reply as designer' }).click()
  await expect(f4).toContainText('Responded')
  await setRole(page, 'client')
  await page.selectOption('#fb-area', 'Colour')
  await page.fill('#fb-text', 'The green could be a touch deeper.')
  await page.getByRole('button', { name: 'Add note as client' }).click()
  await expect(page.locator('article.feedback', { hasText: 'touch deeper' })).toContainText('Received')
})

test('E3b and E4a: approve V03, decide, agree, start V04, and it stays linked', async ({ page }) => {
  await freshDemo(page, '/demo/p/fenwick/work/v3')
  await seedSnapshot(page)
  await setRole(page, 'client')
  await page.getByRole('button', { name: 'Approve V03' }).click()
  await expect(page.getByText(/is approved\./)).toBeVisible()
  // V03 is already current, so there is no prompt.
  await setRole(page, 'designer')
  await expect(page.getByText('V03 was approved. Set it as current?')).toHaveCount(0)

  // E4c: "Turn into a decision" pre-ticks the feedback.
  await page.locator('article.feedback', { hasText: 'room-number style' }).getByRole('button', { name: 'Turn into a decision' }).click()
  await expect(page.locator('input[name="sources"][value="f4"]')).toBeChecked()
  await page.fill('#d-title', 'Brass room numbers')
  await page.fill('#d-statement', 'Carry the brass into the room numbers.')
  await page.fill('#d-changes', 'Brass room numbers')
  await page.fill('#d-stays', 'The wordmark')
  await page.fill('#d-why', 'Clara asked for it.')
  await page.getByRole('button', { name: 'Propose decision' }).click()
  await expect(page.locator('.decision').first()).toContainText('Waiting for agreement')
  await page.getByRole('button', { name: 'Agree as designer' }).click()
  await setRole(page, 'client')
  await page.getByRole('button', { name: 'Agree as client' }).click()
  await setRole(page, 'designer')

  // E4a: repeated clicks start one version.
  await resetCounts(page)
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent === 'Start V04 from this decision')!
    b.click(); b.click(); b.click()
  })
  await expect(page).toHaveURL(/\/work\/v/)
  expect(await writes(page)).toBe(1)
  expect(await navigations(page)).toBe(1)
  const s = (await saved(page))!
  const v4 = s.versions.find((v) => v.num === 4)!
  const rev = s.decisionRevisions.find((r) => r.id === v4.madeFromDecisionRevisionId)!
  expect(s.decisions.find((d) => d.id === rev.decisionId)!.title).toBe('Brass room numbers')
  await expect(page.locator('.margin__block', { hasText: 'About this version' })).toContainText('Made from Decision 03')
})

test('E4b: the decision dialog refuses feedback whose deliverable isn\'t named', async ({ page }) => {
  await freshDemo(page, '/demo/p/fenwick/work')
  await seedSnapshot(page)
  await page.getByRole('button', { name: 'Add a deliverable' }).click()
  await page.fill('#dl-name', 'Signage')
  await page.getByRole('button', { name: 'Add deliverable' }).click()
  await openSection(page, 'Decisions')
  await page.getByRole('button', { name: 'New decision' }).click()
  await page.locator('input[name="sources"][value="f4"]').check()
  await expect(page.getByText('Also tick Wordmark under Affects.')).toBeVisible()
  await page.locator('input[name="affects"][value]').last().check()
  await page.fill('#d-title', 'Test')
  await page.fill('#d-statement', 'Test.')
  await page.fill('#d-changes', 'A')
  await page.fill('#d-stays', 'B')
  await page.fill('#d-why', 'C')
  await resetCounts(page)
  await page.getByRole('button', { name: 'Propose decision' }).click()
  await expect(page.locator('.form-error')).toHaveText('Each piece of feedback must belong to a deliverable this decision affects.')
  expect(await writes(page)).toBe(0)
})

test('E4d and Batch 1: no console errors across the main pages', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push(e.message))
  await freshDemo(page)
  for (const path of ['/demo', '/demo/p/fenwick/overview', '/demo/p/fenwick/direction', '/demo/p/fenwick/work', '/demo/p/fenwick/decisions',
    '/demo/p/fenwick/history', '/demo/p/lumen/overview', '/demo/p/lumen/work']) {
    await page.goto(path)
    await expect(page.locator('h1')).toBeVisible()
  }
  expect(errors).toEqual([])
})

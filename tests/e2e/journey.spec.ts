import { expect, test } from '@playwright/test'
import {
  agreeDirection, createProject, eventsOf, fillVersion, freshDemo, navigations, openSection, resetCounts, saved, setRole, writes,
} from './helpers.ts'

/**
 * Batch 1 acceptance: a project made from nothing goes brief, direction,
 * deliverable, V01, draft edits, review, approval and current version, then a
 * second round through feedback, a decision and V02, with History connected.
 */
test('a new project goes from the brief to an approved, current V02', async ({ page }) => {
  await freshDemo(page)
  const id = await createProject(page, {
    name: 'Harbour Bakery', client: 'iris', deliverable: 'Wordmark',
    brief: 'A warm neighbourhood bakery that feels honest and unhurried, never twee.', words: ['Warm', 'Honest'],
  })

  // Before the direction is agreed, V01 can't be created (owner decision 7).
  await page.goto(`/demo/p/${id}/work`)
  await expect(page.getByRole('link', { name: 'Agree the direction first' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Create Wordmark V01' })).toHaveCount(0)

  await agreeDirection(page, id)
  await openSection(page, 'Work & feedback')

  // The client sees no creation or editing controls.
  await setRole(page, 'client')
  await expect(page.getByText('No work yet')).toBeVisible()
  for (const name of ['Create Wordmark V01', 'Add a deliverable', 'Rename', 'Edit draft', 'Set as current']) {
    await expect(page.getByRole('button', { name })).toHaveCount(0)
  }
  await setRole(page, 'designer')

  // V01: required fields, then a draft with its artwork settings.
  await page.getByRole('button', { name: 'Create Wordmark V01' }).click()
  await page.getByRole('button', { name: 'Create V01' }).click()
  await expect(page.locator('.form-error')).toHaveText('Give the version a title and a short summary.')
  await fillVersion(page, 'Honest serif', 'A plain serif on a flour-white ground.')
  await page.locator('#vf-bg').fill('#f2ece1')
  await page.locator('label.check', { hasText: 'Italic' }).click()
  await page.fill('#vf-sub', 'Bakery · Since 2026')
  await resetCounts(page)
  await page.getByRole('button', { name: 'Create V01' }).click()
  await expect(page).toHaveURL(new RegExp(`/demo/p/${id}/work/v`))
  expect(await writes(page)).toBe(1)
  let s = (await saved(page))!
  const v1 = s.versions.find((v) => v.title === 'Honest serif')!
  expect(v1).toMatchObject({ num: 1, sentAt: null, madeFromDecisionRevisionId: null, artwork: { bg: '#f2ece1', italic: true, sub: 'Bakery · Since 2026' } })
  expect(eventsOf(s, id).at(-1)).toMatchObject({ kind: 'version.created', subjectId: v1.id, summary: 'Wordmark V01: Honest serif.' })

  // Editing the draft saves every change and adds no History line (owner decision 3).
  const eventsBefore = eventsOf(s, id).length
  await page.getByRole('button', { name: 'Edit draft' }).click()
  await expect(page.locator('#vf-title')).toHaveValue('Honest serif')
  await page.fill('#vf-title', 'Honest serif, warmer')
  await page.locator('#vf-track').fill('0.05')
  await page.getByRole('button', { name: 'Save draft' }).click()
  await expect(page.locator('.version-meta__title')).toHaveText('V01 · Honest serif, warmer')
  s = (await saved(page))!
  expect(s.versions.find((v) => v.id === v1.id)).toMatchObject({ title: 'Honest serif, warmer', artwork: { track: 0.05, italic: true } })
  expect(eventsOf(s, id)).toHaveLength(eventsBefore)

  // The client can't see the draft.
  await setRole(page, 'client')
  await page.goto(`/demo/p/${id}/work/${v1.id}`)
  await expect(page.getByText('No work yet')).toBeVisible()
  await setRole(page, 'designer')
  await page.goto(`/demo/p/${id}/work/${v1.id}`)

  // Send, then the client requests changes.
  await page.getByRole('button', { name: 'Send V01 for review' }).click()
  await expect(page.getByRole('button', { name: 'Edit draft' })).toHaveCount(0)
  await setRole(page, 'client')
  await page.locator('textarea[name="text"]').first().fill('The wordmark feels a little cold next to the bread.')
  await page.getByRole('button', { name: 'Request changes' }).click()
  await expect(page.getByText('Changes requested').first()).toBeVisible()

  // Batch 2a (D1, 18 Dec 2026): only an approved version can be set as current, so a
  // version with changes requested offers no "Set as current" (Revision 9, 5.2 step 5).
  await setRole(page, 'designer')
  await expect(page.getByText('No current version selected')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Set as current' })).toHaveCount(0)

  // Turn the note into a decision, agree it, start V02.
  await page.getByRole('button', { name: 'Turn into a decision' }).click()
  await page.fill('#d-title', 'Warmer ground')
  await page.fill('#d-statement', 'Use a warmer ground behind the serif.')
  await page.fill('#d-changes', 'Warmer ground')
  await page.fill('#d-stays', 'The serif')
  await page.fill('#d-why', 'It felt cold next to the bread.')
  await page.getByRole('button', { name: 'Propose decision' }).click()
  await expect(page).toHaveURL(/\/decisions$/)
  await page.getByRole('button', { name: 'Agree as designer' }).click()
  await setRole(page, 'client')
  await page.getByRole('button', { name: 'Agree as client' }).click()
  await setRole(page, 'designer')
  await page.getByRole('button', { name: 'Start V02 from this decision' }).click()
  await expect(page).toHaveURL(new RegExp(`/demo/p/${id}/work/v`))
  s = (await saved(page))!
  const v2 = s.versions.find((v) => v.deliverableId === v1.deliverableId && v.num === 2)!
  expect(v2.madeFromDecisionRevisionId).not.toBeNull()

  // V02 is a draft the designer can edit, then send. The client approves.
  await page.getByRole('button', { name: 'Edit draft' }).click()
  await page.locator('#vf-bg').fill('#e8d9c2')
  await page.getByRole('button', { name: 'Save draft' }).click()
  await page.getByRole('button', { name: 'Send V02 for review' }).click()
  await setRole(page, 'client')
  await page.getByRole('button', { name: 'Approve V02' }).click()
  await expect(page.getByText('Warmer ground is approved.').or(page.getByText(/is approved\./)).first()).toBeVisible()

  // The client sees no prompt. The designer is asked to set it as current.
  await expect(page.getByText('V02 was approved. Set it as current?')).toHaveCount(0)
  await setRole(page, 'designer')
  await expect(page.getByText('V02 was approved. Set it as current?')).toBeVisible()
  await expect(page.getByText('Approved · Not current')).toBeVisible()
  await resetCounts(page)
  await page.locator('.prompt').getByRole('button', { name: 'Set as current' }).click()
  await expect(page.getByText('V02 was approved. Set it as current?')).toHaveCount(0)
  await expect(page.getByText('Approved · Not current')).toHaveCount(0)
  expect(await writes(page)).toBe(1)
  expect(await navigations(page)).toBe(0)
  s = (await saved(page))!
  expect(s.deliverables.find((d) => d.id === v1.deliverableId)!.currentVersionId).toBe(v2.id)

  // Overview and Projects show the current version; History tells the whole story.
  await openSection(page, 'Overview')
  await expect(page.locator('.version-meta__title')).toHaveText(/^V02 · /)
  await expect(page.getByText('No current version selected')).toHaveCount(0)
  await page.goto('/demo')
  await expect(page.locator('.project-row', { hasText: 'Harbour Bakery' })).toContainText('V02 · Approved')
  s = (await saved(page))!
  expect(eventsOf(s, id).map((e) => e.kind)).toEqual([
    'project.created', 'deliverable.added', 'round.agreed', 'version.created', 'version.sent', 'review.changes_requested', 'feedback.added',
    'decision.proposed', 'round.agreed', 'version.created', 'version.sent', 'review.approved', 'version.set_current',
  ])
  expect(eventsOf(s, id).filter((e) => e.kind === 'version.set_current').map((e) => e.summary)).toEqual(['Wordmark V02 set as current.'])
})

test('Overview suggests the next step for each person', async ({ page }) => {
  await freshDemo(page)
  const id = await createProject(page, { name: 'Harbour Bakery', client: 'iris', brief: 'Warm and honest.', words: ['Warm'] })
  await page.goto(`/demo/p/${id}/overview`)
  await expect(page.locator('.margin__block', { hasText: 'Next' })).toContainText('Agree the creative direction.')
  await page.goto(`/demo/p/${id}/direction`)
  await page.getByRole('button', { name: 'Agree to this direction as designer' }).click()
  await openSection(page, 'Overview')
  await expect(page.locator('.margin__block', { hasText: 'Next' })).toContainText('Waiting for Iris to agree the creative direction.')
  await setRole(page, 'client')
  await page.goto(`/demo/p/${id}/direction`)
  await page.getByRole('button', { name: 'Agree to this direction as client' }).click()
  await openSection(page, 'Overview')
  await expect(page.locator('.margin__block', { hasText: 'Next' })).toContainText('Waiting for Ravi to add a deliverable.')
  await setRole(page, 'designer')
  await expect(page.locator('.margin__block', { hasText: 'Next' })).toContainText('Add the first deliverable.')
})

import { expect, test, type Page } from '@playwright/test'
import { freshDemo, setRole } from './helpers.ts'

/**
 * Batch 1 layout fix (16 Dec 2026): decision cards keep all their content inside
 * their own boundaries, never run under the "How decisions work" panel, and the
 * page never scrolls sideways, even with long unbroken text such as a URL.
 */

const URL_TEXT = 'https://example.com/fenwick/signage/brass-room-number-detail-reference-board-version-three-final-final.pdf'
const JOINED = 'Brass_room_number_detail_everywhere_across_all_wayfinding_signage_and_door_plates'

async function propose(page: Page) {
  await page.getByRole('button', { name: 'New decision' }).click()
  await page.fill('#d-title', JOINED.slice(0, 60))
  await page.fill('#d-statement', URL_TEXT)
  await page.fill('#d-changes', URL_TEXT)
  await page.fill('#d-stays', JOINED)
  await page.fill('#d-why', `${URL_TEXT} ${JOINED}`)
  await page.getByRole('button', { name: 'Propose decision' }).click()
  await expect(page.locator('dialog[open]')).toHaveCount(0)
}

/** Every problem found on the page: content outside its card, a card under the panel, sideways scrolling. */
async function layoutProblems(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const problems: string[] = []
    const panel = document.querySelector('aside.margin')
    const panelBox = panel?.getBoundingClientRect()
    // The panel sits beside the cards only on wide screens; below that it stacks underneath.
    const sideBySide = !!panelBox && panelBox.width > 0 && panelBox.top < (document.querySelector('article.decision')?.getBoundingClientRect().bottom ?? 0)
    document.querySelectorAll('article.decision').forEach((card, i) => {
      const c = card.getBoundingClientRect()
      const kind = card.classList.contains('record') ? 'agreed' : 'pending'
      card.querySelectorAll('*').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.width && (r.right > c.right + 0.5 || r.left < c.left - 0.5)) {
          problems.push(`card ${i} (${kind}): ${el.tagName.toLowerCase()}.${el.className} runs outside the card`)
        }
      })
      if (card.scrollWidth > card.clientWidth) problems.push(`card ${i} (${kind}): content wider than the card`)
      if (sideBySide && panelBox && c.right > panelBox.left + 0.5) problems.push(`card ${i} (${kind}): overlaps the panel`)
    })
    if (document.documentElement.scrollWidth > window.innerWidth) problems.push('the page scrolls sideways')
    return problems
  })
}

test('decision cards contain long text, in both views, pending and agreed, desktop and phone', async ({ page }) => {
  await freshDemo(page, '/demo/p/fenwick/decisions')
  await propose(page) // stays pending
  await propose(page) // agreed by both below
  await page.getByRole('button', { name: 'Agree as designer' }).first().click()
  await setRole(page, 'client')
  await page.getByRole('button', { name: 'Agree as client' }).first().click()
  await expect(page.locator('article.record.decision')).toHaveCount(3) // the new one plus the two seed decisions
  await expect(page.locator('article.sheet.decision')).toHaveCount(1)

  for (const role of ['client', 'designer'] as const) {
    await setRole(page, role)
    // The pending card shows an agreement button in either view.
    await expect(page.locator('article.sheet.decision .actions .btn')).toHaveCount(1)
    for (const width of [1280, 1100, 900, 390]) {
      await page.setViewportSize({ width, height: 900 })
      expect(await layoutProblems(page), `${role} at ${width}px`).toEqual([])
      // The agreement rows and buttons are checked by name as well.
      for (const card of await page.locator('article.decision').all()) {
        const box = (await card.boundingBox())!
        for (const part of await card.locator('.agreement__row, .agreement__row > *, .actions, .actions > *').all()) {
          const b = (await part.boundingBox())!
          expect(b.x, `${role} at ${width}px`).toBeGreaterThanOrEqual(box.x - 0.5)
          expect(b.x + b.width, `${role} at ${width}px`).toBeLessThanOrEqual(box.x + box.width + 0.5)
        }
      }
    }
  }
  // The text is wrapped, not cut: the whole URL is still there.
  await expect(page.locator('article.sheet.decision .record__statement')).toHaveText(URL_TEXT)
})

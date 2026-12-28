import { expect, test, type Page } from '@playwright/test'
import { freshDemo, setRole } from './helpers.ts'

/**
 * Overview "How we got here" (rewritten 17 Dec 2026, revision 7).
 *
 * Every entry uses one layout: the date in a fixed left column, the title in the right
 * column, the status on its own line under the title. This test checks, for every status
 * the panel can show, in both views, at desktop, tablet and phone widths, with short,
 * long and long unbroken titles, that:
 * - the date sits left of the title, and the status sits under the title
 * - date, title and status never overlap
 * - every line of text, and the status marker, stays inside its entry and the panel
 * - every block in the panel stays inside the panel
 * - the page never scrolls sideways
 * - the title is shown in full
 */

const TITLES = {
  short: 'Brass numbers',
  long: 'Brass room numbers on every door plate and wayfinding sign',
  // 60 characters (the title field's maximum), no spaces, like the one in the owner's report.
  unbroken: 'wdbDBBDHBDYWDNWDYDBSDHBDYWDNWDYDBSDwdbDBBDHBDYWDNWDYDBSDHBDY',
}
// 1536 is a 1920px screen at 125% Windows scaling, the owner's setup.
const WIDTHS = [1900, 1536, 1280, 1100, 900, 390]

async function propose(page: Page, title: string) {
  await page.goto('/demo/p/fenwick/decisions')
  await page.getByRole('button', { name: 'New decision' }).click()
  await page.fill('#d-title', title)
  await page.fill('#d-statement', 'Use brass room numbers on the door plates.')
  await page.fill('#d-changes', 'Door plates and signs.')
  await page.fill('#d-stays', 'The wordmark.')
  await page.fill('#d-why', 'Clara asked for it.')
  await page.getByRole('button', { name: 'Propose decision' }).click()
  await expect(page.locator('dialog[open]')).toHaveCount(0)
}

/** Every layout problem in the panel. Text is measured line by line with a Range,
 * because an element's own box can be narrower than the words it holds. */
async function trailProblems(page: Page): Promise<{ statuses: string[]; problems: string[] }> {
  return page.evaluate(() => {
    const problems: string[] = []
    const aside = document.querySelector('aside.margin')!
    const panel = aside.getBoundingClientRect()
    // Text only: each text node is measured on its own, so an element inside (the status
    // marker) isn't counted as text.
    const textRects = (el: Element) => {
      const rects: DOMRect[] = []
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!(n.textContent ?? '').trim()) continue
        const range = document.createRange()
        range.selectNodeContents(n)
        rects.push(...[...range.getClientRects()].filter((r) => r.width > 0))
      }
      return rects
    }
    const hit = (a: DOMRect, b: DOMRect) =>
      a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5
    const statuses = [...aside.querySelectorAll('.trail__item')].map((item) => {
      const box = item.getBoundingClientRect()
      const date = item.querySelector('.meta')!
      const title = item.querySelector('.trail__what')!
      const status = item.querySelector('.status')!
      const mark = status.querySelector('.status__mark')!
      const label = (status.textContent ?? '').trim()
      const parts: [string, DOMRect[]][] = [
        ['date', textRects(date)],
        ['title', textRects(title)],
        ['status text', textRects(status)],
        ['status marker', [mark.getBoundingClientRect()]],
      ]
      for (const [name, rects] of parts) {
        if (name !== 'date' && rects.length === 0) problems.push(`${label}: ${name} is not shown`)
        for (const r of rects) {
          if (r.left < box.left - 0.5 || r.right > box.right + 0.5) problems.push(`${label}: ${name} runs outside its entry`)
          if (r.left < panel.left - 0.5 || r.right > panel.right + 0.5) problems.push(`${label}: ${name} runs outside the panel`)
          if (r.right > window.innerWidth + 0.5) problems.push(`${label}: ${name} is cut off at the window edge`)
        }
      }
      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          if (parts[i][1].some((a) => parts[j][1].some((b) => hit(a, b)))) problems.push(`${label}: ${parts[i][0]} overlaps ${parts[j][0]}`)
        }
      }
      // The layout itself: date column on the left, status on its own line under the title.
      const t = title.getBoundingClientRect()
      const s = status.getBoundingClientRect()
      if (date.getBoundingClientRect().right > t.left + 0.5) problems.push(`${label}: date is not left of the title`)
      if (s.top < t.bottom - 0.5) problems.push(`${label}: status is not under the title`)
      return label
    })
    for (const block of aside.children) {
      const b = block.getBoundingClientRect()
      if (b.left < panel.left - 0.5 || b.right > panel.right + 0.5) problems.push('a panel block is wider than the panel')
      for (const r of textRects(block)) {
        if (r.right > panel.right + 0.5) { problems.push(`text runs past the panel in "${(block.textContent ?? '').slice(0, 24)}"`); break }
      }
    }
    if (document.documentElement.scrollWidth > window.innerWidth) problems.push('the page scrolls sideways')
    return { statuses, problems }
  })
}

async function checkEverywhere(page: Page, project: string, expected: string[], title?: string) {
  for (const role of ['designer', 'client'] as const) {
    await setRole(page, role)
    await page.goto(`/demo/p/${project}/overview`)
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      await expect(page.locator('aside.margin .trail__item')).toHaveCount(expected.length)
      const { statuses, problems } = await trailProblems(page)
      expect(statuses, `${project}, ${role} at ${width}px`).toEqual(expected)
      expect(problems, `${expected.join(' / ')}, ${role} at ${width}px`).toEqual([])
    }
    if (title) await expect(page.locator('aside.margin .trail__what').nth(1)).toHaveText(`Decision 03 · ${title}`)
  }
}

for (const [kind, title] of Object.entries(TITLES)) {
  test(`How we got here: every status, both views, all widths, ${kind} title`, async ({ page }) => {
    await freshDemo(page)
    await propose(page, title)

    // 1. Waiting for agreement, with the seed's V03 In review.
    await checkEverywhere(page, 'fenwick', ['Agreed', 'Waiting for agreement', 'In review'], title)

    // 2. Both agree the decision, and the client asks for changes to V03.
    await page.goto('/demo/p/fenwick/decisions')
    await setRole(page, 'designer')
    await page.getByRole('button', { name: 'Agree as designer' }).first().click()
    await setRole(page, 'client')
    await page.getByRole('button', { name: 'Agree as client' }).first().click()
    await expect(page.locator('article.record.decision')).toHaveCount(3)
    await page.goto('/demo/p/fenwick/overview')
    await page.locator('aside.margin .trail__what', { hasText: 'V03' }).click()
    await page.locator('textarea[id^="rc-text-"]').fill('The wordmark still feels tight next to the crest.')
    await page.getByRole('button', { name: 'Request changes' }).click()
    await checkEverywhere(page, 'fenwick', ['Agreed', 'Agreed', 'Changes requested'], title)

    // 3. Needs discussion. The demo has no button for it yet (it arrives in a later batch),
    // so the latest round of the new decision is voided for discussion directly in storage,
    // exactly as the data model records it.
    await page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem('mysa-demo-v2')!)
      const decision = s.decisions[s.decisions.length - 1]
      const rounds = s.agreementRounds.filter((r: { decisionId: string }) => r.decisionId === decision.id)
      const latest = rounds[rounds.length - 1]
      latest.voidedAt = new Date().toISOString()
      latest.voidedReason = 'needs_discussion'
      latest.voidedBy = s.members[0].id
      localStorage.setItem('mysa-demo-v2', JSON.stringify(s))
    })
    await page.reload()
    await checkEverywhere(page, 'fenwick', ['Agreed', 'Needs discussion', 'Changes requested'], title)
  })
}

test('How we got here: seed projects, both views, all widths', async ({ page }) => {
  await freshDemo(page)
  await checkEverywhere(page, 'fenwick', ['Agreed', 'Agreed', 'In review'])
  await checkEverywhere(page, 'lumen', ['Exploring'])
})

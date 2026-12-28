import { expect, test, type Page } from '@playwright/test'
import type { DemoState } from '../../src/demo/types.ts'
import { freshDemo, saved, seedSnapshot, setRole } from './helpers.ts'

/**
 * The version margin ("About this version") on every Work version page (18 Dec 2026).
 *
 * The owner found V04's margin broken while V02's and V03's were fine. Cause: V04 was made
 * from a decision whose statement had no spaces. The margin repeats that statement
 * (the "Made from Decision 03" line), the line couldn't break, and the margin's grid column
 * grew to fit it, pushing every margin block past the window's right edge.
 *
 * For an ordinary version (V02, V03, both from seed decisions) and a version made from a
 * decision (V04), in both views, at desktop and phone widths, and for ordinary, long and
 * unbroken decision text, this checks that the margin:
 * - is on the page with "About this version"
 * - sits beside the version at desktop widths and below it at 1080px and narrower
 * - keeps every block and every line of text inside its own column and the window
 * - shows the full summary, the full "Made from" line and the right marks
 * and that the page never scrolls sideways because of the margin.
 */

const UNBROKEN = 'wdbDBBDHBDYWDNWDYDBSD'.repeat(12) // 252 characters; the field keeps 240
const CASES = {
  ordinary: { title: 'Brass numbers', statement: 'Use brass room numbers on the door plates.' },
  long: { title: 'Brass room numbers on every door plate and wayfinding sign', statement: 'Use brass room numbers on every door plate, every wayfinding sign and the reception desk, in the same weight as the wordmark and never smaller than the crest.' },
  unbroken: { title: UNBROKEN.slice(0, 60), statement: UNBROKEN },
}
const WIDTHS = [1536, 1280, 1080, 390]

const versionsOf = (s: DemoState) =>
  s.versions.filter((v) => s.deliverables.find((d) => d.id === v.deliverableId)?.projectId === 'fenwick').sort((a, b) => a.num - b.num)

/** Everything wrong with the version margin on the page that is open. */
async function marginProblems(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const problems: string[] = []
    const aside = document.querySelector('aside.margin[aria-label="Version context"]')
    if (!aside) return ['the version margin is not on the page']
    const a = aside.getBoundingClientRect()
    const main = document.querySelector('.layout > .stack')!.getBoundingClientRect()
    const about = [...aside.querySelectorAll('.label')].find((x) => x.textContent === 'About this version')
    if (!about) problems.push('"About this version" is missing')
    if (window.innerWidth > 1080) {
      if (a.left < main.right) problems.push('the margin is not beside the version')
      if (Math.abs(a.top - main.top) > 1) problems.push('the margin does not start level with the version')
      if (a.right > window.innerWidth) problems.push('the margin runs past the window')
    } else if (a.top < main.bottom) {
      problems.push('the margin is not below the version')
    }
    for (const block of aside.children) {
      const b = block.getBoundingClientRect()
      if (b.left < a.left - 0.5 || b.right > a.right + 0.5) problems.push(`a margin block is wider than the margin (${Math.round(b.width)}px in ${Math.round(a.width)}px)`)
    }
    // Every line of text, measured as text (an element's box can be narrower than its words).
    const walker = document.createTreeWalker(aside, NodeFilter.SHOW_TEXT)
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!(n.textContent ?? '').trim()) continue
      const range = document.createRange()
      range.selectNodeContents(n)
      for (const r of range.getClientRects()) {
        if (r.width === 0) continue
        if (r.left < a.left - 0.5 || r.right > a.right + 0.5 || r.right > window.innerWidth + 0.5) {
          problems.push(`text runs outside the margin: "${(n.textContent ?? '').trim().slice(0, 30)}"`)
          break
        }
      }
    }
    return [...new Set(problems)]
  })
}

async function checkVersions(page: Page, nums: number[], roles: ('designer' | 'client')[], pageMayScroll: boolean) {
  const s = (await saved(page))!
  for (const role of roles) {
    await setRole(page, role)
    for (const num of nums) {
      const v = versionsOf(s).find((x) => x.num === num)!
      await page.goto(`/demo/p/fenwick/work/${v.id}`)
      await expect(page.locator('.version-meta__title')).toHaveText(new RegExp(`^V0${num} · `))
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 })
        const label = `V0${num}, ${role} at ${width}px`
        expect(await marginProblems(page), label).toEqual([])
        // The page never scrolls sideways because of the margin. (A version title with no
        // spaces can still widen the phone page on its own: that is the title, not the margin.)
        if (!pageMayScroll) expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), label).toBe(true)
        // The content is complete: the summary and the "Made from" line, word for word.
        const margin = page.locator('aside.margin[aria-label="Version context"]')
        await expect(margin.locator('.margin__text').first(), label).toHaveText(v.summary)
        if (v.madeFromDecisionRevisionId) {
          const rev = s.decisionRevisions.find((r) => r.id === v.madeFromDecisionRevisionId)!
          const dec = s.decisions.find((d) => d.id === rev.decisionId)!
          await expect(margin.locator('p.muted', { hasText: /^Made from Decision/ }), label).toHaveText(`Made from Decision ${String(dec.num).padStart(2, '0')}: ${rev.statement}`)
        }
      }
    }
  }
}

for (const [kind, c] of Object.entries(CASES)) {
  test(`version margin: V02, V03 and a decision-made V04, both views, all widths, ${kind} decision text`, async ({ page }) => {
    await freshDemo(page, '/demo/p/fenwick/work')
    await seedSnapshot(page)
    // V03 approved, then V04 made from a new decision with this text.
    await setRole(page, 'client')
    const s0 = (await saved(page))!
    await page.goto(`/demo/p/fenwick/work/${versionsOf(s0).find((v) => v.num === 3)!.id}`)
    await page.getByRole('button', { name: 'Approve V03' }).click()
    await page.goto('/demo/p/fenwick/decisions')
    await page.getByRole('button', { name: 'New decision' }).click()
    await page.fill('#d-title', c.title)
    await page.fill('#d-statement', c.statement)
    await page.fill('#d-changes', 'Door plates.')
    await page.fill('#d-stays', 'The crest')
    await page.fill('#d-why', 'Clara asked for it.')
    await page.getByRole('button', { name: 'Propose decision' }).click()
    await expect(page.locator('dialog[open]')).toHaveCount(0)
    await page.getByRole('button', { name: 'Agree as client' }).click()
    await setRole(page, 'designer')
    await page.getByRole('button', { name: 'Agree as designer' }).click()
    await page.getByRole('button', { name: 'Start V04 from this decision' }).click()
    await expect(page.locator('.version-meta__title')).toHaveText(/^V04 · /)
    const pageMayScroll = kind === 'unbroken'

    // V04 is a draft: the designer's view, with its "Latest" mark and "Edit draft" in the margin.
    await checkVersions(page, [2, 3, 4], ['designer'], pageMayScroll)
    await expect(page.locator('aside.margin .version-marks')).toHaveText('Latest')
    await expect(page.locator('aside.margin').getByRole('button', { name: 'Edit draft' })).toBeVisible()

    // Sent: both views.
    await page.getByRole('button', { name: 'Send V04 for review' }).click()
    await checkVersions(page, [2, 3, 4], ['designer', 'client'], pageMayScroll)
  })
}

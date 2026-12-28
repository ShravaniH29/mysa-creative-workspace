import { expect, type Page } from '@playwright/test'
import type { DemoState } from '../../src/demo/types.ts'

/**
 * Shared helpers for the end-to-end tests (Batch 1, 14 Dec 2026).
 *
 * The probe is the same one used since Stage E4a. Before the page's own code
 * runs, it wraps localStorage and history so a test can count real saves,
 * navigations and messages, and can make the next save fail on purpose.
 */
interface Probe {
  __w: number
  __fail: number
  __nav: number
  __t: string[]
}

const KEY = 'mysa-demo-v2'

/** Opens the demo with an empty localStorage (the seed) and the probe installed. */
export async function freshDemo(page: Page, path = '/demo'): Promise<void> {
  page.on('dialog', (d) => d.accept())
  await page.addInitScript((key) => {
    const w = window as unknown as Probe
    w.__w = 0; w.__fail = 0; w.__nav = 0; w.__t = []
    const set = Storage.prototype.setItem
    Storage.prototype.setItem = function (k: string, v: string) {
      if (k === key) {
        if (w.__fail > 0) { w.__fail--; throw new Error('Storage is full') }
        w.__w++
      }
      return set.call(this, k, v)
    }
    const push = history.pushState
    history.pushState = function (...args: Parameters<History['pushState']>) { w.__nav++; return push.apply(this, args) }
    window.addEventListener('DOMContentLoaded', () => {
      new MutationObserver(() => {
        document.querySelectorAll('.toast, [role=status]').forEach((n) => {
          const t = (n.textContent ?? '').trim()
          if (t && w.__t[w.__t.length - 1] !== t) w.__t.push(t)
        })
      }).observe(document.body, { subtree: true, childList: true, characterData: true })
    })
  }, KEY)
  await page.goto('/demo')
  await page.evaluate(() => localStorage.clear())
  await page.goto(path)
}

/** The saved demo state, or null before anything has been saved. */
export async function saved(page: Page): Promise<DemoState | null> {
  const raw = await page.evaluate((key) => localStorage.getItem(key), KEY)
  return raw ? (JSON.parse(raw) as DemoState) : null
}

/** Saves the seed by switching role once, and returns it. */
export async function seedSnapshot(page: Page): Promise<DemoState> {
  await setRole(page, 'client')
  await setRole(page, 'designer')
  const s = await saved(page)
  if (!s) throw new Error('Nothing was saved')
  return s
}

/** Resets the counters, so the next checks count only what follows. */
export async function resetCounts(page: Page): Promise<void> {
  await page.evaluate(() => { const w = window as unknown as Probe; w.__w = 0; w.__nav = 0; w.__t = [] })
}

export const writes = (page: Page) => page.evaluate(() => (window as unknown as Probe).__w)
export const navigations = (page: Page) => page.evaluate(() => (window as unknown as Probe).__nav)
export const messages = (page: Page) => page.evaluate(() => (window as unknown as Probe).__t)
export const failNextSave = (page: Page) => page.evaluate(() => { (window as unknown as Probe).__fail = 1 })

export async function setRole(page: Page, role: 'designer' | 'client'): Promise<void> {
  const label = role === 'designer' ? 'Designer' : 'Client'
  await page.locator('button.role-switch__btn', { hasText: label }).click()
  await expect(page.locator('button.role-switch__btn', { hasText: label })).toHaveAttribute('aria-pressed', 'true')
}

export async function openSection(page: Page, label: string): Promise<void> {
  await page.locator('a.rail__link', { hasText: label }).click()
}

/** Creates a project through the dialog, as the designer. Returns its id. */
export async function createProject(page: Page, opts: {
  name: string; client?: string; brief: string; words: string[]; deliverable?: string
}): Promise<string> {
  await page.goto('/demo')
  await page.getByRole('button', { name: 'New project' }).first().click()
  await page.fill('#p-name', opts.name)
  if (opts.client) await page.selectOption('#p-client', opts.client)
  await page.fill('#p-intent', opts.brief)
  for (const w of opts.words) await page.locator('.word-picks label.check', { hasText: new RegExp(`^${w}$`) }).click()
  if (opts.deliverable) await page.fill('#p-deliverable', opts.deliverable)
  await page.getByRole('button', { name: 'Create project' }).click()
  await page.waitForURL(/\/direction$/)
  const id = page.url().split('/p/')[1].split('/')[0]
  return id
}

/** Both people agree to a project's direction. Leaves the designer view on. */
export async function agreeDirection(page: Page, projectId: string): Promise<void> {
  await page.goto(`/demo/p/${projectId}/direction`)
  await setRole(page, 'designer')
  await page.getByRole('button', { name: 'Agree to this direction as designer' }).click()
  await setRole(page, 'client')
  await page.getByRole('button', { name: 'Agree to this direction as client' }).click()
  await expect(page.getByText('Agreed directions are locked.')).toBeVisible()
  await setRole(page, 'designer')
}

/** Fills the version dialog's two required fields. */
export async function fillVersion(page: Page, title: string, summary: string): Promise<void> {
  await page.fill('#vf-title', title)
  await page.fill('#vf-summary', summary)
}

export const eventsOf = (s: DemoState, projectId: string) => s.events.filter((e) => e.projectId === projectId)

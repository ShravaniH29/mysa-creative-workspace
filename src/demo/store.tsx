/**
 * The demo's single source of state.
 *
 * Like the original app.js, everything lives in one object saved to this
 * browser's localStorage. React re-renders the screen whenever it changes.
 * This file is demo-only: real projects will use Supabase instead.
 *
 * Since Task 2, Stage D (11 Dec 2026), that object is the flat-list
 * `DemoState` of the approved data model (revision 8): `viewAs` plus 29
 * lists linked by ids. The store is a neutral container. It stores no
 * worked-out states (those come from the helpers in lib.ts) and holds no
 * product rules (each screen's task writes its own rule-correct changes).
 *
 * Batch 1 (14 Dec 2026):
 * - `update` now builds on the most recently saved state (a ref), not on the
 *   state of the current render. Two actions in the same instant used to start
 *   from the same copy, so the second overwrote the first (limitation 6d). Now
 *   each one starts from what the one before it saved.
 * - Two more dialogs: adding or renaming a deliverable, and creating or editing
 *   a draft version.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { seedState } from './seed'
import type { DemoState, Role } from './types'

/**
 * The storage key for the flat-list model (data model, section 6).
 * Data saved by the earlier demo under `mysa-demo-v1` is never read, and is
 * left untouched. The old demo at /legacy/ uses its own key,
 * `mysa-redesign-v1`, so the two never overwrite each other.
 */
const STORAGE_KEY = 'mysa-demo-v2'

/** The name of every list in `DemoState` (everything except `viewAs`). */
type ListKey = Exclude<keyof DemoState, 'viewAs'>

/**
 * Every list, exactly once. Typed as a record over `ListKey`, so TypeScript
 * rejects a missing list, an extra name, or the same name written twice.
 */
const LIST_KEY_CHECK: Record<ListKey, true> = {
  people: true, projects: true, members: true, briefRevisions: true,
  directions: true, directionRevisions: true, directionWords: true, comparisons: true,
  picks: true, directionLines: true, boundaries: true, references: true,
  conceptExplorations: true, concepts: true, deliverables: true, versions: true,
  reviewOutcomes: true, feedback: true, replies: true, smallFixes: true,
  reopenings: true, decisions: true, decisionRevisions: true, revisionSources: true,
  revisionDeliverables: true, agreementRounds: true, agreements: true, callNotes: true,
  events: true,
}
const LIST_KEYS = Object.keys(LIST_KEY_CHECK) as ListKey[]

const ROLES: readonly Role[] = ['designer', 'client']

const isPlainObject = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x)

/**
 * A shallow check that saved data has the current shape: `viewAs` is a
 * role, and every list is an array holding only objects. It doesn't check
 * the links between records; the helpers in lib.ts handle missing links.
 * Nothing is repaired: anything that fails is replaced by the seed.
 */
function isDemoState(data: unknown): data is DemoState {
  if (!isPlainObject(data)) return false
  if (!ROLES.includes(data.viewAs as Role)) return false
  return LIST_KEYS.every((key) => {
    const list = data[key]
    return Array.isArray(list) && list.every(isPlainObject)
  })
}

function loadState(): DemoState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return seedState()
    const data: unknown = JSON.parse(raw)
    if (!isDemoState(data)) throw new Error('Unexpected data shape')
    return data
  } catch (err) {
    console.warn('Mysa: saved data could not be read, so the demo data was restored.', err)
    return seedState()
  }
}

interface ToastState { message: string; type: 'info' | 'error'; key: number }

/**
 * Which dialog is open. Each `open...` call creates a new object, which the
 * dialogs use to start a fresh session every time (E4c session key).
 */
export type DialogState =
  | { kind: 'project' }
  | { kind: 'decision'; projectId: string; feedbackId: string | null }
  | { kind: 'deliverable'; projectId: string; deliverableId: string | null }
  | { kind: 'version'; projectId: string; deliverableId: string; versionId: string | null }
  | null

interface DemoContextValue {
  state: DemoState
  /** Change the state. `mutate` edits a copy; `message` shows as a toast if saving works. */
  update: (mutate: (draft: DemoState) => void, message?: string) => boolean
  reset: () => void
  toast: (message: string, type?: 'info' | 'error') => void
  toastState: ToastState | null
  /** Dialogs are opened from several screens, so their open state lives here. */
  dialog: DialogState
  openProjectDialog: () => void
  openDecisionDialog: (projectId: string, feedbackId: string | null) => void
  /** `deliverableId` null: add a deliverable. Otherwise rename that one. */
  openDeliverableDialog: (projectId: string, deliverableId: string | null) => void
  /** `versionId` null: create V01 of the deliverable. Otherwise edit that draft. */
  openVersionDialog: (projectId: string, deliverableId: string, versionId: string | null) => void
  closeDialog: () => void
}

const DemoContext = createContext<DemoContextValue | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(loadState)
  // The most recently saved state. `update` copies this, not the render's
  // `state`, so back-to-back actions never overwrite each other (6d fix).
  const latest = useRef<DemoState>(state)
  const [toastState, setToastState] = useState<ToastState | null>(null)
  const [dialog, setDialog] = useState<DialogState>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  const toast = useCallback((message: string, type: 'info' | 'error' = 'info') => {
    setToastState({ message, type, key: Date.now() })
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToastState(null), 3600)
  }, [])

  const save = useCallback((next: DemoState) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return true
    } catch {
      toast('Could not save. Browser storage may be full or turned off.', 'error')
      return false
    }
  }, [toast])

  const update = useCallback<DemoContextValue['update']>((mutate, message) => {
    const draft = structuredClone(latest.current)
    mutate(draft)
    // Nothing changes unless the save works: a failed save leaves both the
    // ref and the screen exactly as they were.
    if (!save(draft)) return false
    latest.current = draft
    setState(draft)
    if (message) toast(message)
    return true
  }, [save, toast])

  const reset = useCallback(() => {
    const fresh = seedState()
    // Like `update`: only a successful save changes the ref and the screen. If
    // saving fails, `save` shows the error message and everything stays as it was.
    // (Batch 1 review correction, 14 Dec 2026.)
    if (!save(fresh)) return
    latest.current = fresh
    setState(fresh)
    toast('Demo data restored.')
  }, [save, toast])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  // Stable functions, so screens can safely use them in effects.
  const openProjectDialog = useCallback(() => setDialog({ kind: 'project' }), [])
  const openDecisionDialog = useCallback((projectId: string, feedbackId: string | null) => setDialog({ kind: 'decision', projectId, feedbackId }), [])
  const openDeliverableDialog = useCallback((projectId: string, deliverableId: string | null) => setDialog({ kind: 'deliverable', projectId, deliverableId }), [])
  const openVersionDialog = useCallback((projectId: string, deliverableId: string, versionId: string | null) =>
    setDialog({ kind: 'version', projectId, deliverableId, versionId }), [])
  const closeDialog = useCallback(() => setDialog(null), [])

  const value = useMemo<DemoContextValue>(() => ({
    state, update, reset, toast, toastState, dialog,
    openProjectDialog, openDecisionDialog, openDeliverableDialog, openVersionDialog, closeDialog,
  }), [state, update, reset, toast, toastState, dialog, openProjectDialog, openDecisionDialog, openDeliverableDialog, openVersionDialog, closeDialog])

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDemo() {
  const ctx = useContext(DemoContext)
  if (!ctx) throw new Error('useDemo must be used inside <DemoProvider>')
  return ctx
}

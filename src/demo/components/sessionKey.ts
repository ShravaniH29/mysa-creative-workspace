/**
 * One number per dialog object (Batch 1, 14 Dec 2026; the E4c pattern).
 *
 * Every `open...Dialog` call in the store creates a new object, so every open
 * gets a new number, while re-renders of the same open keep the same object and
 * the same number. Used as a React `key`, it makes each open a fresh session:
 * nothing typed or ticked carries over, even if a dialog is opened again without
 * being closed first. A WeakMap lets an old object be forgotten once nothing
 * refers to it. (DecisionDialog keeps its own copy from E4c, unchanged.)
 */
const sessions = new WeakMap<object, number>()
let lastSession = 0

export function sessionKey(dialog: object | null): number {
  if (!dialog) return 0
  let n = sessions.get(dialog)
  if (n === undefined) {
    n = ++lastSession
    sessions.set(dialog, n)
  }
  return n
}

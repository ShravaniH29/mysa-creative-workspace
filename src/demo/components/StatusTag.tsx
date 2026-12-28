import { STATUS } from '../lib'
import type { StatusKey } from '../lib'

/** The small status label with its marker, e.g. "Agreed" or "V03 · In review". */
export default function StatusTag({ status, label }: { status: StatusKey; label?: string }) {
  const s = STATUS[status] || STATUS.draft
  return (
    <span className={`status status--${s.cls}`}>
      <span className="status__mark" aria-hidden="true"></span>
      {label || s.label}
    </span>
  )
}

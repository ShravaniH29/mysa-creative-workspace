import { useEffect, useRef, type ReactNode } from 'react'

/**
 * A native <dialog>, opened as a modal while mounted.
 * Escape and clicking the dark backdrop both close it, as in the original.
 */
export default function DialogFrame({ labelledBy, onClose, children }: { labelledBy: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dlg = ref.current
    // Removing the element on unmount also ends the modal, so no cleanup is needed.
    if (dlg && !dlg.open) dlg.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(event) => { if (event.target === ref.current) onClose() }}
    >
      {children}
    </dialog>
  )
}

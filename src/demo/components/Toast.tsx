import { useDemo } from '../store'

/** The short message at the bottom of the screen after an action. */
export default function Toast() {
  const { toastState } = useDemo()
  return (
    <div
      className={'toast' + (toastState?.type === 'error' ? ' toast--error' : '')}
      role="status"
      aria-live="polite"
      hidden={!toastState}
    >
      {toastState?.message}
    </div>
  )
}

import { useState } from 'react'

/**
 * Form error handling, matching the original: one message box per form,
 * the problem field marked invalid and focused.
 */
export function useFormError() {
  const [error, setError] = useState<string | null>(null)

  function clear(form: HTMLFormElement) {
    setError(null)
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'))
  }

  function fail(form: HTMLFormElement, message: string, field?: HTMLElement | null) {
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'))
    setError(message)
    if (field) {
      field.setAttribute('aria-invalid', 'true')
      field.focus()
    }
  }

  /** The first empty required field, or null if all are filled. */
  function firstEmpty(form: HTMLFormElement): HTMLElement | null {
    const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]'))
    return fields.find((el) => !el.value.trim()) || null
  }

  const box = <p className="form-error" role="alert" hidden={!error}>{error}</p>
  return { error, clear, fail, firstEmpty, box }
}

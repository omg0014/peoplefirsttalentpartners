import { useState } from 'react'
import { submitForm } from '../services/forms'

/** Wraps the submission service and exposes a UI-friendly status. */
export function useFormSubmission(formType) {
  const [result, setResult] = useState(null) // null | { ok, status }

  const submit = async (values) => {
    try {
      setResult(await submitForm(formType, values))
    } catch {
      setResult({ ok: false, status: 'error' })
    }
  }

  return { result, submit, reset: () => setResult(null) }
}

/**
 * Form submission service — FRONTEND ONLY.
 *
 * No backend, email or storage is connected in this phase. `submitForm`
 * resolves with `{ ok: false, status: 'not_connected' }` so the UI can be
 * honest that nothing was sent. To go live later, set FORMS_CONNECTED to
 * true and implement the request below (e.g. POST multipart/form-data to an
 * API endpoint). No UI component needs to change.
 */
export const FORMS_CONNECTED = false

export const RESUME_RULES = {
  maxBytes: 5 * 1024 * 1024,
  extensions: ['pdf', 'doc', 'docx'],
  mimeTypes: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ],
}

/**
 * @param {'employer-enquiry' | 'candidate-application' | 'contact'} formType
 * @param {Record<string, unknown>} values
 */
export async function submitForm(formType, values) {
  if (!FORMS_CONNECTED) {
    return { ok: false, status: 'not_connected', formType }
  }

  // Future integration point, for example:
  // const body = new FormData()
  // Object.entries(values).forEach(([k, v]) => v != null && body.append(k, v))
  // const res = await fetch(`${import.meta.env.VITE_API_URL}/forms/${formType}`, { method: 'POST', body })
  // return res.ok ? { ok: true, status: 'sent' } : { ok: false, status: 'error' }
  void values
  return { ok: false, status: 'not_connected', formType }
}

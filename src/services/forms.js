/**
 * Form submission service.
 *
 * Every form posts multipart/form-data to /api/submit (api/submit.js, a
 * Vercel function), which emails it to the company Gmail. Nothing is stored
 * on the server. Resumes are not uploaded: the team asks for them by email.
 *
 * Results: { ok: true, status: 'sent' } or { ok: false, status: 'error' |
 * 'not_configured' | 'invalid' }.
 */
/**
 * @param {'employer-enquiry' | 'candidate-application' | 'contact'} formType
 * @param {Record<string, unknown>} values
 */
export async function submitForm(formType, values) {
  const body = new FormData()
  body.append('formType', formType)
  for (const [key, value] of Object.entries(values)) {
    if (value == null || value === '') continue
    body.append(key, String(value))
  }

  let res
  try {
    res = await fetch('/api/submit', { method: 'POST', body })
  } catch {
    return { ok: false, status: 'error' } // offline or network failure
  }
  const data = await res.json().catch(() => null)
  if (res.ok && data?.ok) return { ok: true, status: 'sent' }
  return { ok: false, status: data?.status ?? 'error' }
}

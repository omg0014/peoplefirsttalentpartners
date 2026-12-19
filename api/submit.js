/**
 * POST /api/submit — Vercel serverless function.
 *
 * Receives a website form (multipart/form-data) and emails it to the company
 * inbox through Gmail. Resumes are not uploaded; the team asks for them by email.
 *
 * Environment variables (Vercel → Project → Settings → Environment Variables,
 * or frontend/.env.local for local testing; never commit them):
 *   GMAIL_USER          the Gmail address that sends (and, by default, receives)
 *   GMAIL_APP_PASSWORD  a 16-character Google App Password for that account
 *   FORMS_TO            optional: a different inbox to deliver to
 *
 * Nothing is stored: the submission only exists as the email that is sent.
 */
import nodemailer from 'nodemailer'

const MAX_TEXT = 2000

/** Per form: email subject, which field names the subject, and the fields in display order. */
const FORMS = {
  contact: {
    subject: (v) => `Website enquiry from ${v.name}`,
    replyName: 'name',
    fields: [
      ['name', 'Name', true],
      ['email', 'Email', true],
      ['phone', 'Phone', false],
      ['topic', 'Contacting as', true],
      ['message', 'Message', true],
    ],
  },
  'employer-enquiry': {
    subject: (v) => `Hiring requirement: ${v.jobRole} at ${v.companyName}`,
    replyName: 'contactPerson',
    fields: [
      ['companyName', 'Company', true],
      ['contactPerson', 'Contact person', true],
      ['designation', 'Designation', true],
      ['phone', 'Phone', true],
      ['email', 'Work email', true],
      ['industry', 'Industry', true],
      ['jobRole', 'Job role', true],
      ['vacancies', 'Vacancies', true],
      ['location', 'Hiring location', true],
      ['requirements', 'Additional requirements', false],
    ],
  },
  'candidate-application': {
    subject: (v) => `Candidate: ${v.fullName} for ${v.preferredRole}`,
    replyName: 'fullName',
    fields: [
      ['fullName', 'Full name', true],
      ['phone', 'Phone', true],
      ['email', 'Email', true],
      ['currentLocation', 'Current location', true],
      ['experience', 'Experience', true],
      ['preferredRole', 'Preferred role', true],
      ['preferredLocation', 'Preferred location', true],
      ['additionalInfo', 'Additional information', false],
      ['consent', 'Consent to use details for recruitment', true],
    ],
  },
}

const json = (status, body) => Response.json(body, { status })

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

/** One line, no control characters: safe for subjects and names. */
const oneLine = (s) => s.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 150)

// Stricter than the browser check on purpose: no quotes, commas or brackets can reach the Reply-To header.
const EMAIL_RE = /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/

export async function POST(request) {
  const { GMAIL_USER, GMAIL_APP_PASSWORD, FORMS_TO } = process.env
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    console.error('Form email is not configured: set GMAIL_USER and GMAIL_APP_PASSWORD.')
    return json(503, { ok: false, status: 'not_configured' })
  }

  let data
  try {
    data = await request.formData()
  } catch {
    return json(400, { ok: false, status: 'invalid' })
  }

  // Honeypot: real visitors never see or fill this field. Pretend success so bots move on.
  if (String(data.get('website') ?? '').trim()) return json(200, { ok: true, status: 'sent' })

  const formType = String(data.get('formType') ?? '')
  const form = FORMS[formType]
  if (!form) return json(400, { ok: false, status: 'invalid' })

  const values = {}
  for (const [key, , required] of form.fields) {
    const raw = data.get(key)
    const value = typeof raw === 'string' ? raw.trim() : ''
    if (required && !value) return json(400, { ok: false, status: 'invalid', field: key })
    if (value.length > MAX_TEXT) return json(400, { ok: false, status: 'invalid', field: key })
    values[key] = value
  }
  if (values.email && !EMAIL_RE.test(values.email)) return json(400, { ok: false, status: 'invalid', field: 'email' })
  if ('consent' in values) {
    if (values.consent !== 'true') return json(400, { ok: false, status: 'invalid', field: 'consent' })
    values.consent = 'Yes'
  }

  const rows = form.fields.filter(([key]) => values[key])
  const text = rows.map(([key, label]) => `${label}: ${values[key]}`).join('\n')
  const html = `
    <div style="font-family:Arial,sans-serif;color:#142B49;max-width:640px">
      <h2 style="margin:0 0 4px">${escapeHtml(oneLine(form.subject(values)))}</h2>
      <p style="margin:0 0 16px;color:#5b6675;font-size:13px">Sent from the form on peoplefirsttalentpartners.com</p>
      <table cellpadding="8" style="border-collapse:collapse;width:100%;font-size:14px">
        ${rows
          .map(
            ([key, label]) =>
              `<tr><td style="border-bottom:1px solid #e3e7ec;font-weight:bold;width:34%;vertical-align:top">${escapeHtml(label)}</td><td style="border-bottom:1px solid #e3e7ec;white-space:pre-wrap">${escapeHtml(values[key])}</td></tr>`,
          )
          .join('')}
      </table>
      ${values.email ? '<p style="font-size:13px;color:#5b6675">Reply to this email to answer the sender directly.</p>' : ''}
    </div>`

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  })

  try {
    await transporter.sendMail({
      from: { name: 'PeopleFirst Website', address: GMAIL_USER },
      to: FORMS_TO || GMAIL_USER,
      replyTo: values.email ? { name: oneLine(values[form.replyName] ?? ''), address: values.email } : undefined,
      subject: oneLine(form.subject(values)),
      text,
      html,
    })
  } catch (err) {
    console.error('Form email failed:', err?.message)
    return json(502, { ok: false, status: 'error' })
  }

  return json(200, { ok: true, status: 'sent' })
}

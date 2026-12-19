import { useEffect, useRef } from 'react'
import { CircleAlert, CircleCheck, RotateCcw, SquarePen } from 'lucide-react'
import { site } from '../../config/site'
import EmailText from '../common/EmailText'

/**
 * Hidden "website" field that people never see. Bots that fill every field
 * fill this one too, and the server quietly drops those submissions.
 */
export function Honeypot({ register }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </label>
    </div>
  )
}

const failureText = {
  invalid: 'Some details could not be accepted. Please check the form and try again.',
}

/** Shown after submitting: a thank-you when the email was sent, otherwise an honest error with other ways to reach us. */
export function SubmissionResult({ result, onEdit, onReset, sentText }) {
  const ref = useRef(null)
  useEffect(() => {
    // The panel is shorter than the form it replaces, so bring it into view (below the sticky header).
    ref.current?.scrollIntoView({ block: 'center' })
    ref.current?.focus({ preventScroll: true })
  }, [])

  const sent = result?.ok
  const { email, phones = [] } = site.contact
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role={sent ? 'status' : 'alert'}
      className="rounded-xl border border-line bg-white p-7 text-center outline-none sm:p-10"
    >
      <span
        className={`mx-auto inline-flex size-14 items-center justify-center rounded-full ${sent ? 'bg-teal/10 text-teal-700' : 'bg-red-50 text-red-700'}`}
      >
        {sent ? <CircleCheck aria-hidden="true" className="size-6" /> : <CircleAlert aria-hidden="true" className="size-6" />}
      </span>
      <h3 className="mt-5 text-xl font-bold sm:text-2xl">{sent ? 'Thank you, we have received it' : 'Your form was not sent'}</h3>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
        {sent
          ? (sentText ?? 'Our team will review your details and get back to you.')
          : (failureText[result?.status] ??
            'Something went wrong on our side. Please try again in a moment, or contact us directly.')}
      </p>
      {!sent && (email || phones[0]) && (
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          {email && (
            <>
              Email{' '}
              <a href={`mailto:${email}`} className="font-medium text-teal-700 underline underline-offset-2">
                <EmailText email={email} />
              </a>
            </>
          )}
          {email && phones[0] && ' or call '}
          {!email && phones[0] && 'Call '}
          {phones[0] && (
            <a href={`tel:${phones[0].replace(/\s/g, '')}`} className="font-medium whitespace-nowrap text-teal-700 underline underline-offset-2">
              {phones[0]}
            </a>
          )}
          .
        </p>
      )}
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        {sent ? (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            Send Another
          </button>
        ) : (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            <SquarePen aria-hidden="true" className="size-4" />
            Back to My Details
          </button>
        )}
      </div>
    </div>
  )
}

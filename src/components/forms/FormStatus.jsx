import { useEffect, useRef } from 'react'
import { Info, RotateCcw, SquarePen } from 'lucide-react'

/** Notice shown before submitting: forms are a preview in this phase. */
export function PreviewNotice({ children }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-gold/40 bg-gold-soft px-4 py-3.5 text-sm leading-relaxed text-ink/80">
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold-700" />
      <p>
        {children ?? (
          <>
            <strong className="font-semibold text-navy">Preview form.</strong> Online submission is not live yet, so
            details entered here are not sent or stored.
          </>
        )}
      </p>
    </div>
  )
}

/**
 * Shown after a form passes validation. In this phase the submission service
 * is not connected, so the message says plainly that nothing was sent.
 */
export function SubmissionResult({ result, onEdit, onReset, extra }) {
  const ref = useRef(null)
  useEffect(() => {
    ref.current?.focus()
  }, [])

  const notConnected = result?.status === 'not_connected'
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="rounded-xl border border-line bg-white p-7 text-center outline-none sm:p-10"
    >
      <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-gold-soft text-gold-700">
        <Info aria-hidden="true" className="size-6" />
      </span>
      <h3 className="mt-5 text-xl font-bold sm:text-2xl">
        {notConnected ? 'Your details are complete, but not sent' : 'Something went wrong'}
      </h3>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
        {notConnected
          ? 'Online submission has not been connected yet, so this form has not been sent and nothing has been stored. It will go live once secure form handling is set up.'
          : 'The form could not be processed. Please try again.'}
      </p>
      {extra && <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">{extra}</p>}
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
        >
          <SquarePen aria-hidden="true" className="size-4" />
          Back to my details
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-5 py-3 font-display text-sm font-semibold text-navy transition-colors hover:border-navy"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          Clear the form
        </button>
      </div>
    </div>
  )
}

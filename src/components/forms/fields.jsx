import { useId } from 'react'
import { ChevronDown, CircleAlert } from 'lucide-react'

const control =
  'block w-full rounded-md border bg-white px-4 py-3 text-base text-ink sm:text-[0.95rem] placeholder:text-muted/60 transition-[border-color,box-shadow] duration-200 focus:border-teal focus:ring-4 focus:ring-teal/15 focus:outline-none'

const stateCls = (error) => (error ? 'border-red-600/70 focus:border-red-600 focus:ring-red-600/10' : 'border-line hover:border-navy/30')

/**
 * Label + control + hint/error wrapper. Children receive the generated id and
 * aria attributes through a render function.
 */
export function Field({ label, required, hint, error, className = '', children }) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errId = error ? `${id}-err` : undefined
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block font-display text-[0.8rem] font-semibold text-navy">
        {label}
        {required ? (
          <span className="ml-0.5 text-red-700" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 font-sans text-xs font-normal text-muted">(optional)</span>
        )}
      </label>
      {children({
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': [hintId, errId].filter(Boolean).join(' ') || undefined,
        'aria-required': required || undefined,
      })}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errId} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
          <CircleAlert aria-hidden="true" className="size-3.5" />
          {error}
        </p>
      )}
    </div>
  )
}

export function Input({ label, required, hint, error, className, ...props }) {
  return (
    <Field label={label} required={required} hint={hint} error={error} className={className}>
      {(a11y) => <input className={`${control} ${stateCls(error)}`} {...a11y} {...props} />}
    </Field>
  )
}

export function Textarea({ label, required, hint, error, className, rows = 4, ...props }) {
  return (
    <Field label={label} required={required} hint={hint} error={error} className={className}>
      {(a11y) => <textarea rows={rows} className={`${control} resize-y ${stateCls(error)}`} {...a11y} {...props} />}
    </Field>
  )
}

export function Select({ label, required, hint, error, className, options, placeholder = 'Select an option', ...props }) {
  return (
    <Field label={label} required={required} hint={hint} error={error} className={className}>
      {(a11y) => (
        <div className="relative">
          <select className={`${control} appearance-none pr-10 ${stateCls(error)}`} defaultValue="" {...a11y} {...props}>
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
        </div>
      )}
    </Field>
  )
}

export function Checkbox({ label, error, ...props }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink/80">
        <input
          id={id}
          type="checkbox"
          className="mt-0.5 size-4.5 shrink-0 cursor-pointer rounded border-line accent-teal-700"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          {...props}
        />
        <span>{label}</span>
      </label>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1.5 ml-7.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
          <CircleAlert aria-hidden="true" className="size-3.5" />
          {error}
        </p>
      )}
    </div>
  )
}

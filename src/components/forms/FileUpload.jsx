import { useId, useRef, useState } from 'react'
import { CircleAlert, FileText, Trash2, UploadCloud } from 'lucide-react'
import { RESUME_RULES } from '../../services/forms'
import { formatBytes } from '../../services/validation'

/**
 * Drag-and-drop resume picker. The file is held in the browser only; it is
 * never uploaded in this phase.
 */
export default function FileUpload({ value, onChange, onBlur, error, label = 'Resume', required = true }) {
  const id = useId()
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  const pick = (files) => {
    const f = files?.[0]
    if (f) onChange(f)
  }

  const clear = () => {
    onChange(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div>
      <p id={`${id}-label`} className="mb-2 font-display text-[0.8rem] font-semibold text-navy">
        {label}
        {required && (
          <span className="ml-0.5 text-red-700" aria-hidden="true">
            *
          </span>
        )}
      </p>

      {value ? (
        <div
          className={`flex items-center gap-4 rounded-lg border bg-mist px-4 py-4 ${error ? 'border-red-600/70' : 'border-teal/40'}`}
        >
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-md bg-white text-teal-700 ring-1 ring-line">
            <FileText aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-navy">{value.name}</p>
            <p className="text-xs text-muted">
              {formatBytes(value.size)} · Selected on this device, not uploaded
            </p>
          </div>
          <button
            type="button"
            onClick={clear}
            className="inline-flex size-10 items-center justify-center rounded-md text-muted transition-colors hover:bg-white hover:text-red-700"
            aria-label={`Remove ${value.name}`}
          >
            <Trash2 aria-hidden="true" className="size-4" />
          </button>
        </div>
      ) : (
        <label
          htmlFor={id}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            pick(e.dataTransfer.files)
          }}
          className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed px-6 py-9 text-center transition-colors focus-within:border-teal focus-within:ring-4 focus-within:ring-teal/15 ${
            dragging ? 'border-teal bg-teal/5' : error ? 'border-red-600/60 bg-red-50/40' : 'border-line bg-mist/50 hover:border-teal/60'
          }`}
        >
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-white text-teal-700 shadow-sm ring-1 ring-line">
            <UploadCloud aria-hidden="true" className="size-5" />
          </span>
          <span className="text-sm text-ink/80">
            <span className="font-semibold text-teal-700">Choose a file</span> or drag it here
          </span>
          <span className="text-xs text-muted">PDF, DOC or DOCX · up to 5 MB</span>
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept={[...RESUME_RULES.extensions.map((e) => `.${e}`), ...RESUME_RULES.mimeTypes].join(',')}
            className="sr-only"
            aria-labelledby={`${id}-label`}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-err` : undefined}
            onChange={(e) => pick(e.target.files)}
            onBlur={onBlur}
          />
        </label>
      )}

      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
          <CircleAlert aria-hidden="true" className="size-3.5" />
          {error}
        </p>
      )}
    </div>
  )
}

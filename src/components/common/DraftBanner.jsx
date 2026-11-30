import { FileWarning } from 'lucide-react'

export default function DraftBanner({ title = 'Draft — pending company approval', children }) {
  return (
    <div role="note" className="flex items-start gap-4 rounded-xl border border-gold/50 bg-gold-soft p-5 sm:p-6">
      <FileWarning aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-700" />
      <div>
        <p className="font-display font-semibold text-navy">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-ink/75">{children}</p>
      </div>
    </div>
  )
}

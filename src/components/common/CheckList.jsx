import { Check } from 'lucide-react'

export default function CheckList({ items, tone = 'light', columns = 1, className = '' }) {
  const dark = tone === 'dark'
  return (
    <ul className={`grid gap-x-8 gap-y-3.5 ${columns === 2 ? 'sm:grid-cols-2' : ''} ${className}`}>
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-3 leading-relaxed ${dark ? 'text-white/80' : 'text-ink/80'}`}>
          <span
            className={`mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full ${
              dark ? 'bg-gold/15 text-gold' : 'bg-teal/10 text-teal-700'
            }`}
            aria-hidden="true"
          >
            <Check className="size-3" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

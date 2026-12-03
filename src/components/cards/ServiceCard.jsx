import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import IconBadge from '../common/IconBadge'

/** Compact service card used on the home page and related lists. */
export default function ServiceCard({ service, index }) {
  const { id, title, icon, summary } = service

  return (
    <Link
      to={`/services#${id}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white p-7 transition-all duration-500 ease-[var(--ease-brand)] hover:-translate-y-1 hover:border-transparent hover:shadow-[var(--shadow-lift)]"
    >
      <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-teal to-gold transition-transform duration-500 group-hover:scale-x-100" />
      <div className="flex items-start justify-between">
        <IconBadge icon={icon} tone="teal" className="transition-colors duration-500 group-hover:bg-navy group-hover:text-gold" />
        {index != null && (
          <span className="font-display text-sm font-semibold text-navy/25 tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
      </div>
      <h3 className="mt-6 text-lg font-semibold">{title}</h3>
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{summary}</p>
      <span className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-teal-700">
        Learn More
        <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  )
}


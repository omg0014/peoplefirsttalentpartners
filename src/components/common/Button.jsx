import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const base =
  'btn-shine group inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold tracking-[0.01em] transition-all duration-300 ease-[var(--ease-brand)] focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-60 max-w-full text-center leading-snug sm:whitespace-nowrap'

const variants = {
  navy: 'bg-navy text-white shadow-[0_10px_24px_-12px_rgb(20_43_73/0.8)] hover:bg-navy-deep hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-12px_rgb(20_43_73/0.8)]',
  teal: 'bg-teal-700 text-white shadow-[0_10px_24px_-12px_rgb(15_124_116/0.9)] hover:bg-[#0c6f68] hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-12px_rgb(15_124_116/0.9)]',
  gold: 'bg-gold-metal text-navy shadow-[0_12px_26px_-12px_rgb(179_138_72/0.85)] hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-12px_rgb(179_138_72/0.9)]',
  white: 'bg-white text-navy shadow-[0_10px_24px_-12px_rgb(0_0_0/0.35)] hover:-translate-y-0.5 hover:text-teal-700',
  outline: 'border border-navy/20 bg-white text-navy hover:border-navy hover:-translate-y-0.5',
  'outline-light': 'border border-white/50 text-white hover:border-gold hover:text-gold',
  link: 'px-0! py-0! text-teal-700 hover:text-navy after:hidden',
}

const sizes = {
  sm: 'px-5 py-3 text-[0.85rem]',
  md: 'px-6 py-3.5 text-[0.9rem]',
  lg: 'px-8 py-4 text-[0.95rem]',
}

/**
 * Brand pill button (as in the proposal homepage). Renders a router <Link>
 * when `to` is set, an <a> for `href`, otherwise a <button>.
 */
export default function Button({
  to,
  href,
  variant = 'navy',
  size = 'md',
  arrow = false,
  className = '',
  children,
  ...props
}) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  )
  if (to)
    return (
      <Link to={to} className={cls} {...props}>
        {content}
      </Link>
    )
  if (href)
    return (
      <a href={href} className={cls} {...props}>
        {content}
      </a>
    )
  return (
    <button type="button" className={cls} {...props}>
      {content}
    </button>
  )
}

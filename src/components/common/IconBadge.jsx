const tones = {
  teal: 'bg-teal/10 text-teal-700',
  navy: 'bg-navy text-white',
  gold: 'bg-gold-soft text-gold-700',
  light: 'bg-white/10 text-gold',
}

export default function IconBadge({ icon: Icon, tone = 'teal', size = 'md', className = '' }) {
  const s = size === 'lg' ? 'size-14 [&>svg]:size-6' : size === 'sm' ? 'size-9 [&>svg]:size-4' : 'size-12 [&>svg]:size-5'
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-lg ${tones[tone]} ${s} ${className}`}
      aria-hidden="true"
    >
      <Icon strokeWidth={1.75} />
    </span>
  )
}

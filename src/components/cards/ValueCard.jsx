import IconBadge from '../common/IconBadge'

export default function ValueCard({ icon, title, text, tone = 'light' }) {
  const dark = tone === 'dark'
  return (
    <div
      className={`group h-full rounded-[var(--radius-card)] p-7 transition-all duration-500 ${
        dark
          ? 'border border-white/10 bg-white/[0.04] hover:border-gold/40 hover:bg-white/[0.07]'
          : 'border border-line bg-white hover:-translate-y-1 hover:shadow-[var(--shadow-card)]'
      }`}
    >
      <IconBadge icon={icon} tone={dark ? 'light' : 'gold'} />
      <h3 className={`mt-5 text-lg font-semibold ${dark ? 'text-white' : ''}`}>{title}</h3>
      <p className={`mt-2.5 leading-relaxed ${dark ? 'text-white/70' : 'text-muted'}`}>{text}</p>
    </div>
  )
}

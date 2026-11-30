import { industries } from '../../data/industries'

/** Slow, pausable ticker of industry names. */
export default function IndustryMarquee() {
  const row = [...industries, ...industries]
  return (
    <div className="marquee relative overflow-hidden border-y border-line bg-white py-5" aria-hidden="true">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
      <ul className="animate-marquee flex w-max items-center gap-10">
        {row.map(({ id, name, icon: Icon }, i) => (
          <li key={`${id}-${i}`} className="flex items-center gap-3 font-display text-base font-semibold whitespace-nowrap text-navy/80">
            <Icon className="size-5 text-teal-700" strokeWidth={1.6} />
            {name}
            <span className="ml-7 size-1.5 rounded-full bg-gold" />
          </li>
        ))}
      </ul>
    </div>
  )
}

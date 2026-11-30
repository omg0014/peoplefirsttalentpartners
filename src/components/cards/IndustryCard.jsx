/** Image-led industry card with navy overlay and icon. */
export default function IndustryCard({ industry, showScope = false, className = '' }) {
  const { name, scope, icon: Icon, image } = industry
  return (
    <article
      className={`group relative isolate flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] bg-navy p-6 text-white ${className}`}
    >
      <img
        src={image}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-brand)] group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/55 to-navy/5 transition-colors duration-500 group-hover:via-navy/70" />
      <span
        className="mb-auto inline-flex size-11 items-center justify-center rounded-lg bg-navy/80 text-gold ring-1 ring-white/20 backdrop-blur-sm transition-colors duration-500 group-hover:bg-gold group-hover:text-navy"
        aria-hidden="true"
      >
        <Icon className="size-5" strokeWidth={1.75} />
      </span>
      <h3 className="mt-10 text-lg leading-snug font-semibold text-white">{name}</h3>
      {showScope && scope && scope.toLowerCase() !== name.toLowerCase() && (
        <p className="mt-2 text-sm leading-relaxed text-white/70">{scope}</p>
      )}
      <span className="mt-4 block h-0.5 w-10 bg-gold-metal transition-all duration-500 group-hover:w-20" aria-hidden="true" />
    </article>
  )
}

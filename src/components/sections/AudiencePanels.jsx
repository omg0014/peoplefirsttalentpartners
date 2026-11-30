import { motion } from 'framer-motion'
import Button from '../common/Button'
import { images } from '../../data/images'

const ease = [0.22, 1, 0.36, 1]

const panels = [
  {
    id: 'for-employers',
    title: 'For Employers',
    lines: ['Looking for the right talent?', 'Let us help you find the best professionals.'],
    cta: { label: 'Partner With Us', to: '/employers', variant: 'gold' },
    image: images.employersBuilding,
    imageAlt: 'Modern glass office towers',
    tint: 'from-navy/0 via-navy/80 to-navy',
    bg: 'bg-navy',
    from: -50,
    pos: 'object-center',
  },
  {
    id: 'for-candidates',
    title: 'For Candidates',
    lines: ['Looking for your next career opportunity?', 'Explore meaningful opportunities with us.'],
    cta: { label: 'Explore Careers', to: '/candidates', variant: 'white' },
    image: images.candidateSkyline,
    imageAlt: 'A professional in a suit looking out over a city skyline',
    tint: 'from-teal-700/0 via-teal-700/80 to-teal-700',
    bg: 'bg-teal-700',
    from: 50,
    pos: 'object-[12%_center]',
  },
]

/** Dedicated For Employers / For Candidates pathways (proposal homepage). */
export default function AudiencePanels() {
  return (
    <section className="pt-8 pb-4 sm:pt-10 lg:pt-4 lg:pb-2" aria-label="Choose your pathway">
      <div className="container-site grid gap-6 lg:grid-cols-2 lg:gap-5">
        {panels.map((p) => (
          <motion.article
            key={p.id}
            id={p.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease }}
            className={`group relative isolate flex min-h-[230px] overflow-hidden rounded-3xl lg:min-h-[176px] ${p.bg} text-white shadow-[0_24px_50px_-24px_rgb(20_43_73/0.6)]`}
          >
            {/* photo area: overflow-hidden keeps the hover zoom inside its own box */}
            <div className="absolute inset-y-0 left-0 -z-10 w-full overflow-hidden sm:w-[42%] lg:w-[32%]">
              <img
                src={p.image}
                alt={p.imageAlt}
                loading="lazy"
                decoding="async"
                className={`size-full object-cover ${p.pos} transition-transform duration-[1.2s] ease-[var(--ease-brand)] will-change-transform group-hover:scale-[1.06]`}
              />
              {/* fade into the panel colour; sits above the photo and never moves */}
              <div className={`absolute inset-0 bg-gradient-to-r ${p.tint} max-sm:bg-none max-sm:bg-black/45`} />
            </div>
            {/* soft light sweep across the panel on hover (behind the text) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 -z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-[transform,opacity] duration-[1.2s] ease-[var(--ease-brand)] group-hover:translate-x-[450%] group-hover:opacity-100"
            />
            {/* soft divider: short gold line fading at both ends, stretches on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-[42%] lg:left-[32%] hidden h-[56%] w-[2px] -translate-y-1/2 scale-y-90 rounded-full bg-gradient-to-b from-transparent via-gold to-transparent opacity-80 transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-y-110 sm:block"
            />
            <div className="ml-auto flex w-full min-w-0 flex-col justify-center gap-0 p-7 sm:w-[58%] sm:py-9 sm:pr-8 sm:pl-9 lg:w-[68%] lg:py-5 lg:pr-6 lg:pl-8 xl:pl-9">
              <h2 className="text-[1.6rem] leading-tight font-bold text-white sm:text-[1.75rem] sm:whitespace-nowrap lg:text-[1.55rem] xl:text-[1.75rem]">{p.title}</h2>
              <p className="mt-3 text-[1rem] leading-relaxed text-white/90 lg:mt-1.5 lg:text-[0.92rem]">
                {p.lines[0]}
                <br />
                {p.lines[1]}
              </p>
              <div className="mt-6 lg:mt-3.5">
                <Button to={p.cta.to} variant={p.cta.variant} size="sm" arrow>
                  {p.cta.label}
                </Button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

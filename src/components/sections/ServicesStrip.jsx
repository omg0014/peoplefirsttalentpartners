import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { services } from '../../data/services'

const featured = [
  'end-to-end-recruitment',
  'permanent-staffing',
  'bulk-hiring',
  'talent-sourcing-screening',
  'recruitment-coordination',
  'mid-senior-hiring',
]

const ease = [0.22, 1, 0.36, 1]

/** Frosted service strip overlapping the hero (proposal homepage). */
export default function ServicesStrip() {
  const items = featured.map((id) => services.find((s) => s.id === id))
  return (
    <div className="relative z-10 container-site -mt-32 sm:-mt-36 lg:-mt-14">
      <motion.ul
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease }}
        className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line lg:gap-0 lg:bg-white/90 shadow-[0_30px_60px_-28px_rgb(20_43_73/0.45)] ring-1 ring-line backdrop-blur-xl sm:grid-cols-3 lg:grid-cols-6 lg:py-1"
        aria-label="Key recruitment services"
      >
        {items.map(({ id, title, icon: Icon }, i) => (
          <motion.li
            key={id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 + i * 0.07, ease }}
            className="relative bg-white lg:bg-transparent lg:after:absolute lg:after:top-1/4 lg:after:right-0 lg:after:h-1/2 lg:after:w-px lg:after:bg-navy/15 lg:last:after:hidden"
          >
            <Link
              to={`/services#${id}`}
              className="group flex h-full flex-col items-center gap-3 px-3 py-7 text-center lg:gap-2 lg:py-3 transition-colors hover:bg-mist/70"
            >
              <span className="relative inline-flex size-14 lg:size-11 items-center justify-center rounded-2xl bg-mist text-navy transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-navy group-hover:text-gold">
                <Icon aria-hidden="true" className="size-6" strokeWidth={1.6} />
                <span aria-hidden="true" className="absolute -top-1 -right-1 size-3 rounded-full bg-gold-metal ring-2 ring-white" />
              </span>
              <span className="font-display text-[0.88rem] leading-snug font-semibold text-navy lg:text-[0.84rem]">{title}</span>
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}

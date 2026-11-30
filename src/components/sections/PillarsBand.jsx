import { motion } from 'framer-motion'
import { Building2, Handshake, Trophy } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]
const pillars = [
  { icon: Trophy, label: 'Quality Talent' },
  { icon: Building2, label: 'Business Growth' },
  { icon: Handshake, label: 'Lasting Partnerships' },
]

/** Navy brand band with gold icons and corner swoosh (proposal homepage). */
export default function PillarsBand() {
  return (
    <section className="relative isolate overflow-hidden bg-navy" aria-label="What we stand for">
      <svg className="absolute right-0 bottom-0 -z-10 hidden h-full w-[420px] max-w-[60%] sm:block" viewBox="0 0 420 120" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path d="M120 120 L420 0 L420 120 Z" fill="#0E2038" />
        <path d="M150 120 C 260 80, 340 40, 420 18" stroke="#C6A15B" strokeWidth="6" />
        <path d="M215 120 C 300 92, 360 66, 420 50" stroke="#159A91" strokeWidth="3" opacity="0.7" />
      </svg>
      <ul className="container-site flex flex-col items-stretch justify-center divide-y divide-white/15 py-6 sm:flex-row sm:divide-x sm:divide-y-0 sm:py-5">
        {pillars.map(({ icon: Icon, label }, i) => (
          <motion.li
            key={label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.12, ease }}
            className="group flex items-center justify-center gap-4 px-8 py-4 sm:py-2 lg:px-14"
          >
            <span className="inline-flex size-12 items-center justify-center text-[#e6cc93] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
              <Icon aria-hidden="true" className="size-8" strokeWidth={1.5} />
            </span>
            <span className="font-display text-[1.2rem] font-semibold text-white sm:text-[1.2rem]">{label}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

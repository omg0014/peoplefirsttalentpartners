import { motion } from 'framer-motion'
import { Handshake, HeartHandshake, ShieldCheck, TrendingUp } from 'lucide-react'
import Button from '../common/Button'
import Reveal from '../common/Reveal'
import { images } from '../../data/images'

const ease = [0.22, 1, 0.36, 1]

const values = [
  { icon: HeartHandshake, label: 'People First', tone: 'bg-navy text-white' },
  { icon: ShieldCheck, label: 'Trust & Transparency', tone: 'bg-teal-700 text-white' },
  { icon: TrendingUp, label: 'Growth Together', tone: 'bg-gold-metal text-navy' },
  { icon: Handshake, label: 'Long-Term Partnerships', tone: 'bg-navy text-gold' },
]

/** Company introduction with values and Mumbai skyline (proposal homepage). */
export default function AboutStrip() {
  return (
    <section className="relative isolate overflow-hidden py-14 sm:py-16 lg:py-9" aria-labelledby="about-strip-title">
      {/* skyline, fading in from the left */}
      <motion.div
        className="absolute inset-y-0 right-0 -z-10 hidden w-[28%] lg:block xl:w-[23%] 2xl:w-[28%]"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease }}
      >
        <img
          src={images.mumbaiSkyline}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
          style={{ maskImage: 'linear-gradient(90deg, transparent, black 45%)', WebkitMaskImage: 'linear-gradient(90deg, transparent, black 45%)' }}
        />
      </motion.div>

      <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-0">
        <Reveal className="lg:col-span-5 lg:pr-8 xl:col-span-6">
          <p className="flex items-center gap-3 font-display text-[0.85rem] font-semibold text-navy">
            <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-gold" />
            About Us
          </p>
          <h2 id="about-strip-title" className="mt-3 text-[2rem] leading-[1.12] font-bold sm:text-[2.5rem] lg:text-[1.65rem] xl:text-[1.8rem]">
            Your Trusted Recruitment Partner
          </h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-ink/80 lg:mt-3 lg:text-[0.98rem]">
            PeopleFirst Talent Partners is a professional HR recruitment and talent acquisition consultancy, dedicated
            to connecting organisations with the right talent and helping individuals build successful careers.
          </p>
          <div className="mt-8 lg:mt-5">
            <Button to="/about" variant="gold" size="sm" arrow>
              Know More
            </Button>
          </div>
        </Reveal>

        <div className="relative lg:col-span-4 lg:border-l-2 lg:border-gold/60 lg:pl-8">
          <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-2 lg:gap-x-4 lg:gap-y-5 xl:grid-cols-4 xl:gap-x-2">
            {values.map(({ icon: Icon, label, tone }, i) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, y: 24, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease }}
                className="group flex flex-col items-center text-center"
              >
                <span
                  className={`inline-flex size-[68px] lg:size-[54px] items-center justify-center rounded-full ${tone} shadow-[0_14px_28px_-14px_rgb(20_43_73/0.7)] ring-4 ring-white transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-6`}
                >
                  <Icon aria-hidden="true" className="size-7" strokeWidth={1.6} />
                </span>
                <span className="mt-3 font-display text-[0.88rem] leading-snug font-semibold text-navy lg:mt-2.5 lg:text-[0.78rem]">{label}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* skyline on smaller screens */}
      <div className="container-site mt-12 lg:hidden">
        <img src={images.mumbaiSkyline} alt="" loading="lazy" decoding="async" className="aspect-[16/7] w-full rounded-3xl object-cover" />
      </div>
    </section>
  )
}

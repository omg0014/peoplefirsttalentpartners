import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { MapPinned } from 'lucide-react'
import Button from '../common/Button'
import Swoosh from '../common/Swoosh'
import { images } from '../../data/images'

const ease = [0.22, 1, 0.36, 1]

/** Headline line that rises out of a mask. */
function Line({ children, delay, className = '' }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
})

export default function HomeHero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-white" aria-label="Introduction">
      {/* soft background wash */}
      <div className="absolute inset-0 -z-30 bg-gradient-to-br from-white via-white to-mist" />

      {/* photo: right side, fades into white on the left (desktop) */}
      <motion.div
        className="hero-photo-mask absolute inset-y-0 right-0 -z-20 hidden w-[60%] overflow-hidden lg:block"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.3, delay: 0.15, ease }}
      >
        <motion.img
          src={images.heroTeamIndia}
          alt="A team of professionals in a meeting, applauding a colleague presenting"
          width="1800"
          height="1013"
          fetchPriority="high"
          className="size-full object-cover object-[60%_center]"
          style={{ y: imgY }}
          initial={{ scale: 1.18 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 6, ease: 'easeOut' }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white/70 to-transparent" />
      </motion.div>

      <Swoosh className="absolute -bottom-24 -left-28 -z-10 hidden h-[70%] w-auto opacity-95 sm:block lg:-bottom-6 lg:-left-24 lg:h-[96%]" />

      <div className="container-site relative pt-14 pb-44 sm:pt-20 sm:pb-48 lg:pt-6 lg:pb-16 xl:pt-7 xl:pb-16">
        <div className="relative max-w-[780px] pl-0 sm:pl-12 lg:pl-20">
          <motion.p {...fadeUp(0.05)} className="flex items-center gap-3 font-display text-[0.78rem] font-semibold tracking-[0.2em] text-teal-700 uppercase">
            <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-gold" />
            Recruitment · Talent Acquisition
          </motion.p>
          <h1 className="mt-5 lg:mt-4 text-[clamp(1.8rem,8.2vw,2.3rem)] leading-[1.1] font-bold text-navy sm:text-[2.9rem] lg:text-[2.45rem] xl:text-[2.6rem]">
            <Line delay={0.15}>The Right People.</Line>
            <Line delay={0.28}>The Right Opportunities.</Line>
            <Line delay={0.41} className="text-gold-gradient">
              A Stronger Future.
            </Line>
          </h1>
          <motion.p
            {...fadeUp(0.6)}
            className="mt-7 max-w-[34rem] border-l-[3px] border-gold pl-5 text-[1.08rem] leading-relaxed text-navy/80 sm:text-[1.2rem] lg:mt-5 lg:text-[1.08rem]"
          >
            At PeopleFirst Talent Partners, we connect businesses with exceptional talent and help professionals
            achieve their career goals.
          </motion.p>
          <motion.div {...fadeUp(0.75)} className="mt-9 lg:mt-7 flex flex-col gap-3 sm:flex-row [&>*]:w-full sm:[&>*]:w-auto">
            <Button to="/employers#enquiry" variant="navy" size="lg" arrow>
              Partner With Us
            </Button>
            <Button to="/candidates#apply" variant="teal" size="lg" arrow>
              Submit Your Resume
            </Button>
          </motion.div>
        </div>

        {/* floating badges on the photo (desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease }}
          className="absolute top-8 right-10 hidden xl:block"
        >
          <div className="animate-float flex items-center gap-2.5 rounded-full bg-white/90 py-2 pr-5 pl-2 text-sm font-semibold text-navy shadow-[var(--shadow-lift)] ring-1 ring-line backdrop-blur-md">
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-gold-metal text-navy">
              <MapPinned aria-hidden="true" className="size-4" />
            </span>
            Pan-India Hiring Approach
          </div>
        </motion.div>
      </div>

      {/* photo block on phones/tablets */}
      <motion.div {...fadeUp(0.4)} className="container-site -mt-36 pb-40 sm:-mt-40 lg:hidden">
        <div className="overflow-hidden rounded-3xl shadow-[var(--shadow-lift)]">
          <img
            src={images.heroTeamIndia}
            alt=""
            className="aspect-[16/10] w-full object-cover object-[65%_center]"
          />
        </div>
      </motion.div>
    </section>
  )
}

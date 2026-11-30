import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
import Reveal from '../common/Reveal'
import { process } from '../../data/company'

const ease = [0.22, 1, 0.36, 1]

/**
 * 8-step recruitment journey.
 * Phones: vertical rail that fills as you scroll.
 * Tablet/desktop: each connector draws in sequence when the row comes into view.
 */
export default function ProcessSection({
  id,
  eyebrow = 'How we work',
  title = 'A clear path from brief to joining.',
  description = 'Our recruitment workflow keeps employers and candidates informed at every agreed stage.',
  tone = 'light',
}) {
  const muted = tone === 'mist'
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id={id} className={`section ${muted ? 'bg-mist' : 'bg-white'}`} aria-label="Recruitment process">
      <div className="container-site">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />

        <div ref={ref} className="relative mt-16">
          <div className="absolute top-2 bottom-2 left-[27px] w-0.5 rounded-full bg-line sm:hidden" aria-hidden="true">
            <motion.div
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-teal to-gold"
              style={{ scaleY: fill }}
            />
          </div>

          <ol className="relative grid gap-0 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4 lg:gap-y-16">
            {process.map(({ step, title: t, text, icon: Icon }, i) => (
              <Reveal
                as="li"
                key={step}
                delay={(i % 4) * 0.1}
                className="group relative flex gap-5 pb-10 last:pb-0 sm:flex-col sm:gap-0 sm:pb-0"
              >
                {/* connector to the next step in the row */}
                <span
                  aria-hidden="true"
                  className={`absolute top-[27px] left-16 -right-8 hidden h-0.5 overflow-hidden rounded-full bg-line ${
                    i % 2 === 0 ? 'sm:block' : ''
                  } ${(i + 1) % 4 !== 0 ? 'lg:block' : 'lg:hidden'}`}
                >
                  <motion.span
                    className="block h-full w-full origin-left bg-gradient-to-r from-teal to-gold"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 1 }}
                    transition={{ duration: 0.7, delay: 0.3 + (i % 4) * 0.25, ease }}
                  />
                </span>
                <span
                  className={`relative z-10 inline-flex size-14 shrink-0 items-center justify-center rounded-full border-4 ${
                    muted ? 'border-mist' : 'border-white'
                  } bg-navy text-gold shadow-[0_10px_24px_-10px_rgb(20_43_73/0.6)] transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:text-navy`}
                  aria-hidden="true"
                >
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <div className="sm:mt-6">
                  <p className="font-display text-xs font-bold tracking-[0.18em] text-gold-700">STEP {step}</p>
                  <h3 className="mt-1.5 text-[1.3rem] font-bold">{t}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import Reveal from './Reveal'

/**
 * Section header: animated gold-rule eyebrow, large heading, optional intro.
 * tone="dark" is for navy/teal backgrounds.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  as: H = 'h2',
  id,
  className = '',
  children,
}) {
  const centered = align === 'center'
  const dark = tone === 'dark'
  return (
    <Reveal className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && (
        <p
          className={`flex items-center gap-3 font-display text-[0.8rem] font-semibold tracking-[0.2em] uppercase ${
            dark ? 'text-gold' : 'text-navy'
          } ${centered ? 'justify-center' : ''}`}
        >
          <motion.span
            aria-hidden="true"
            className="block h-0.5 w-10 origin-left rounded-full bg-gold"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
          {eyebrow}
          {centered && (
            <motion.span
              aria-hidden="true"
              className="block h-0.5 w-10 origin-right rounded-full bg-gold"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </p>
      )}
      <H
        id={id}
        className={`mt-4 text-[2rem] leading-[1.12] font-bold sm:text-[2.6rem] lg:text-[3rem] ${dark ? 'text-white' : ''}`}
      >
        {title}
      </H>
      {description && (
        <p className={`mt-5 text-lg leading-relaxed sm:text-[1.2rem] ${dark ? 'text-white/75' : 'text-muted'}`}>
          {description}
        </p>
      )}
      {children}
    </Reveal>
  )
}

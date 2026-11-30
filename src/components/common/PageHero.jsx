import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import Swoosh from './Swoosh'

const ease = [0.22, 1, 0.36, 1]

/**
 * Inner-page header in the proposal style: white background, photo on the
 * right fading into white, brand swoosh on the left, breadcrumb.
 */
export default function PageHero({ eyebrow, title, description, image, imageAlt = '', crumb, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-white to-mist">
      {image && (
        <motion.div
          className="hero-photo-mask absolute inset-y-0 right-0 -z-20 hidden w-[55%] overflow-hidden md:block"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease }}
        >
          <motion.img
            src={image}
            alt={imageAlt}
            fetchPriority="high"
            className="size-full object-cover"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1.02 }}
            transition={{ duration: 5, ease: 'easeOut' }}
          />
        </motion.div>
      )}
      <Swoosh className="absolute -bottom-28 -left-44 -z-10 hidden h-[105%] w-auto opacity-90 sm:block" />

      <div className="container-site relative py-12 sm:py-20 lg:py-24">
        <div className="max-w-2xl sm:pl-16 lg:pl-20">
          {crumb && (
            <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
              <ol className="flex items-center gap-1.5">
                <li>
                  <Link to="/" className="inline-flex min-h-10 items-center transition-colors hover:text-teal-700">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5" />
                </li>
                <li aria-current="page" className="font-medium text-navy">
                  {crumb}
                </li>
              </ol>
            </nav>
          )}
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="flex items-center gap-3 font-display text-[0.78rem] font-semibold tracking-[0.2em] text-teal-700 uppercase"
            >
              <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-gold" />
              {eyebrow}
            </motion.p>
          )}
          <h1 className="mt-4 text-[clamp(1.9rem,8.4vw,2.4rem)] leading-[1.1] font-bold text-navy sm:text-[3rem] lg:text-[3.5rem]">
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease }}>
                {title}
              </motion.span>
            </span>
          </h1>
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease }}
              className="mt-6 max-w-xl border-l-[3px] border-gold pl-4 text-[1.05rem] leading-relaxed text-navy/80 sm:pl-5 sm:text-[1.2rem]"
            >
              {description}
            </motion.p>
          )}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease }}
              className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap [&>*]:w-full sm:[&>*]:w-auto"
            >
              {children}
            </motion.div>
          )}
        </div>
        {image && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease }}
            className="mt-10 overflow-hidden rounded-3xl shadow-[var(--shadow-lift)] md:hidden"
          >
            <img src={image} alt="" className="aspect-[16/9] w-full object-cover" />
          </motion.div>
        )}
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-navy via-teal to-gold" />
    </section>
  )
}

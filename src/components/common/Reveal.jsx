import { motion } from 'framer-motion'

const MotionTags = {
  div: motion.div,
  li: motion.li,
  section: motion.section,
  article: motion.article,
}

const offsets = {
  up: { y: 28 },
  left: { x: -40 },
  right: { x: 40 },
  scale: { scale: 0.94 },
}

/**
 * Fade-in on first scroll into view. `from` sets the direction.
 * Honours reduced-motion via MotionConfig.
 */
export default function Reveal({ as = 'div', from = 'up', delay = 0, className = '', children, ...props }) {
  const Tag = MotionTags[as] ?? motion.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </Tag>
  )
}

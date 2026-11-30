import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/**
 * The sweeping navy / teal / gold curves from the proposal homepage.
 * Draws itself in on mount (respects reduced motion via MotionConfig).
 */
export default function Swoosh({ className = '' }) {
  return (
    <svg className={`pointer-events-none ${className}`} viewBox="0 0 520 720" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sw-navy" x1="0" y1="720" x2="300" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#142B49" />
          <stop offset="1" stopColor="#1d3c63" />
        </linearGradient>
        <linearGradient id="sw-teal" x1="0" y1="700" x2="380" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0F7C74" />
          <stop offset="1" stopColor="#159A91" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="sw-gold" x1="0" y1="720" x2="420" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#C6A15B" />
          <stop offset="1" stopColor="#E3C88F" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* navy body */}
      <motion.path
        d="M0 720 L0 120 C 70 260, 170 430, 330 560 C 380 600, 420 640, 450 720 Z"
        fill="url(#sw-navy)"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, ease }}
      />
      {/* teal band */}
      <motion.path
        d="M0 40 C 90 230, 210 420, 400 580 C 440 615, 470 660, 490 720"
        stroke="url(#sw-teal)"
        strokeWidth="26"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, delay: 0.2, ease }}
      />
      {/* gold line */}
      <motion.path
        d="M0 0 C 110 220, 240 420, 450 590 C 480 615, 505 660, 520 720"
        stroke="url(#sw-gold)"
        strokeWidth="7"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.8, delay: 0.35, ease }}
      />
    </svg>
  )
}

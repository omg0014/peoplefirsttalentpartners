import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import Logo from '../common/Logo'
import Button from '../common/Button'
import { site } from '../../config/site'
import { navigation } from '../../config/navigation'

const ease = [0.22, 1, 0.36, 1]

function useScrolled(threshold = 16) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])
  return scrolled
}

function isActivePath(pathname, to) {
  return to === '/' ? pathname === '/' : pathname.startsWith(to)
}

const linkCls = (active) =>
  `relative inline-flex items-center gap-1 py-2 font-display text-[0.86rem] font-medium whitespace-nowrap transition-colors 2xl:text-[0.92rem] after:absolute after:inset-x-0 after:-bottom-1 after:h-[2.5px] after:origin-left after:rounded-full after:bg-gold after:transition-transform after:duration-300 ${
    active ? 'text-navy after:scale-x-100' : 'text-navy/75 after:scale-x-0 hover:text-navy hover:after:scale-x-100'
  }`

/** Desktop nav item with hover/focus dropdown. */
function NavItem({ item, pathname }) {
  const [open, setOpen] = useState(false)
  const timer = useRef(null)
  const hovered = useRef(false)
  const active = isActivePath(pathname, item.to)

  const show = () => {
    clearTimeout(timer.current)
    setOpen(true)
  }
  const hide = () => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(false), 140)
  }
  useEffect(() => () => clearTimeout(timer.current), [])

  if (!item.children) {
    return (
      <li>
        <NavLink to={item.to} end={item.to === '/'} className={() => linkCls(active)}>
          {item.label}
        </NavLink>
      </li>
    )
  }

  return (
    <li
      className="relative"
      onMouseEnter={() => {
        hovered.current = true
        show()
      }}
      onMouseLeave={() => {
        hovered.current = false
        hide()
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) hide()
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <div className="flex items-center">
        <NavLink to={item.to} className={() => linkCls(active)} onClick={() => setOpen(false)}>
          {item.label}
        </NavLink>
        <button
          type="button"
          aria-expanded={open}
          aria-label={`${item.label} menu`}
          // mouse users already opened it by hovering; keyboard/touch toggles
          onClick={() => setOpen((v) => (hovered.current ? true : !v))}
          className="ml-0.5 inline-flex size-6 items-center justify-center rounded text-navy/60 hover:text-navy"
        >
          <ChevronDown aria-hidden="true" className={`size-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease }}
            className={`absolute top-full left-1/2 z-50 pt-4 ${item.mega ? 'w-[560px] -translate-x-1/2' : 'w-[290px] -translate-x-1/2'}`}
          >
            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-20px_rgb(20_43_73/0.35)] ring-1 ring-line">
              <div className="h-1 w-full bg-gradient-to-r from-teal via-gold to-navy" />
              <ul className={`grid gap-1 p-3 ${item.mega ? 'grid-cols-2' : ''}`}>
                {item.children.map(({ label, to, icon: Icon }, i) => (
                  <motion.li
                    key={to}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.02 * i, duration: 0.25 }}
                  >
                    <Link
                      to={to}
                      onClick={() => setOpen(false)}
                      className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.88rem] font-medium text-navy/85 transition-colors hover:bg-mist hover:text-navy"
                    >
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-mist text-teal-700 transition-colors group-hover:bg-navy group-hover:text-gold">
                        <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
                      </span>
                      <span className="leading-snug">{label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <Link
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-t border-line bg-mist/60 px-6 py-3.5 font-display text-sm font-semibold text-teal-700 hover:text-navy"
              >
                {item.mega
                  ? `View All ${item.label.replace(/^Our /, '').replace(/ We Serve$/, '')}`
                  : `Visit the ${item.label.replace(/^For /, '')} Page`}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

function MobileItem({ item, index }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const active = isActivePath(pathname, item.to)
  return (
    <motion.li initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + index * 0.035 }}>
      <div className={`flex items-center rounded-xl ${active ? 'bg-mist' : ''}`}>
        <NavLink
          to={item.to}
          end={item.to === '/'}
          className="flex-1 px-4 py-3.5 font-display text-base font-semibold text-navy"
        >
          {item.label}
        </NavLink>
        {item.children ? (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={`${item.label} submenu`}
            className="mr-1 inline-flex size-10 items-center justify-center rounded-lg text-navy/60"
          >
            <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        ) : (
          <ArrowRight aria-hidden="true" className={`mr-4 size-4 ${active ? 'text-gold-700' : 'text-navy/30'}`} />
        )}
      </div>
      <AnimatePresence initial={false}>
        {open && item.children && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="overflow-hidden pl-4"
          >
            {item.children.map((c) => (
              <li key={c.to}>
                <Link to={c.to} className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-[0.95rem] text-navy/75 hover:bg-mist">
                  <c.icon aria-hidden="true" className="size-4 text-teal-700" strokeWidth={1.75} />
                  {c.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.li>
  )
}

export default function Header() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const toggleRef = useRef(null)
  const panelRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  // close the drawer whenever the route (or hash) changes
  const [lastKey, setLastKey] = useState(location.key)
  if (location.key !== lastKey) {
    setLastKey(location.key)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    panelRef.current?.querySelector('a')?.focus()
    const toggle = toggleRef.current
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      toggle?.focus()
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_12px_30px_-18px_rgb(20_43_73/0.4)]' : ''
      }`}
    >
      <div
        className={`container-site flex items-center justify-between gap-6 transition-[height] duration-300 ${
          scrolled ? 'h-[76px]' : 'h-[88px] lg:h-[92px]'
        }`}
      >
        <Link to="/" aria-label={`${site.name} home`} className="shrink-0">
          <Logo className={`transition-[height] duration-300 ${scrolled ? 'h-[52px]' : 'h-[60px] lg:h-[70px]'}`} />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-5 2xl:gap-7">
            {navigation.map((item) => (
              <NavItem key={item.to} item={item} pathname={location.pathname} />
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <Button to="/contact" variant="gold" size="sm" arrow>
              Let&apos;s Connect
            </Button>
          </span>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line text-navy transition-colors hover:border-navy xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* reading progress */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-teal via-gold to-gold"
        style={{ scaleX: progress }}
      />

      {/* Portal: the header's backdrop-filter would otherwise trap position:fixed children */}
      {createPortal(
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40 bg-navy/40 backdrop-blur-sm xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              key="panel"
              id="mobile-nav"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-white shadow-2xl xl:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease }}
            >
              <div className="flex h-[88px] items-center justify-between border-b border-line px-6">
                <Logo className="h-[52px]" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line text-navy"
                >
                  <X className="size-5" />
                </button>
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-5">
                <ul className="space-y-1">
                  {navigation.map((item, i) => (
                    <MobileItem key={item.to} item={item} index={i} />
                  ))}
                </ul>
              </nav>
              <div className="space-y-3 border-t border-line p-6">
                <Button to="/employers#enquiry" variant="navy" className="w-full" arrow>
                  Hire Talent
                </Button>
                <Button to="/candidates#apply" variant="teal" className="w-full" arrow>
                  Submit Your Resume
                </Button>
                <p className="pt-2 text-center font-display text-xs font-medium tracking-wide text-muted italic">
                  {site.tagline}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>,
        document.body,
      )}
    </header>
  )
}

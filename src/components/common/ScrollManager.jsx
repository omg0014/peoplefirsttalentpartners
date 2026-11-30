import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrolls to top on route change, or to the #hash target when present.
 * Inner pages are lazy-loaded, so the target may not exist yet: poll briefly
 * until it renders.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }
    const id = decodeURIComponent(hash.slice(1))
    let tries = 0
    let timer
    const attempt = () => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      if (tries++ < 40) timer = setTimeout(attempt, 50)
    }
    attempt()
    return () => clearTimeout(timer)
  }, [pathname, hash])
  return null
}

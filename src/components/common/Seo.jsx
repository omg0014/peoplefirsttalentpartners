import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { site } from '../../config/site'

/**
 * Per-page title, description, canonical URL and sharing tags. React 19
 * hoists <title>, <meta> and <link> into <head> automatically.
 * Pass `noindex` for pages that should stay out of search results
 * (drafts, 404).
 *
 * index.html carries default description/og tags (marked data-default) for
 * link previews; they are removed once a page renders its own, so each page
 * ends up with a single description.
 */
export default function Seo({ title, description, noindex = false }) {
  const { pathname } = useLocation()
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  const url = `${site.url}${path}`
  useEffect(() => {
    document.head.querySelectorAll('meta[data-default]').forEach((el) => el.remove())
  }, [])
  return (
    <>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {noindex ? <meta name="robots" content="noindex, follow" /> : <link rel="canonical" href={url} />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      {!noindex && <meta property="og:url" content={url} />}
    </>
  )
}

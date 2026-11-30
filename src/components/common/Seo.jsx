import { site } from '../../config/site'

/**
 * Per-page title and description. React 19 hoists <title> and <meta>
 * into <head> automatically.
 */
export default function Seo({ title, description }) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`
  return (
    <>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
    </>
  )
}

import logo from '../../assets/logo.png'

/**
 * Original PeopleFirst logo (supplied artwork, white background removed,
 * proportions and colours unchanged). On dark backgrounds use `plate` so the
 * navy wordmark stays legible on a white surface.
 */
export default function Logo({ className = 'h-14', plate = false, alt = 'PeopleFirst Talent Partners' }) {
  const img = (
    <img
      src={logo}
      width="480"
      height="236"
      alt={alt}
      className={`${plate ? 'h-full' : className} w-auto select-none`}
      draggable="false"
    />
  )
  if (!plate) return img
  return <span className={`inline-flex rounded-lg bg-white px-4 py-3 ${className}`}>{img}</span>
}

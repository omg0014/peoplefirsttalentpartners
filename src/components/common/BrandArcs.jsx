/**
 * Decorative sweeping arcs in teal, navy and gold, echoing the rising
 * figures of the logo and the swoosh in the proposal homepage.
 */
export default function BrandArcs({ className = '', variant = 'light' }) {
  const navy = '#142B49'
  return (
    <svg
      className={`pointer-events-none ${className}`}
      viewBox="0 0 600 600"
      fill="none"
      overflow="visible"
      aria-hidden="true"
      focusable="false"
    >
      {variant !== 'dark' && (
        <path d="M-40 620 C 80 380, 260 170, 640 60" stroke={navy} strokeWidth="46" strokeLinecap="round" opacity="0.06" />
      )}
      <path d="M-40 560 C 90 360, 270 190, 640 120" stroke="#159A91" strokeWidth="10" strokeLinecap="round" opacity="0.55" />
      <path d="M-40 600 C 110 400, 300 240, 640 170" stroke="#C6A15B" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
    </svg>
  )
}

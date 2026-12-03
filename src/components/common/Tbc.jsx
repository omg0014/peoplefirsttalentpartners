import { CircleAlert } from 'lucide-react'

/** Visible placeholder for information awaiting company confirmation. */
export default function Tbc({ children = 'To Be Confirmed', className = '' }) {
  return (
    <span className={`tbc ${className}`}>
      <CircleAlert aria-hidden="true" className="size-3.5" />
      {children}
    </span>
  )
}

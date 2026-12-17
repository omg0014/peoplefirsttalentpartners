import { Mail, Phone } from 'lucide-react'
import { site } from '../../config/site'
import SocialIcon from '../common/SocialIcon'

/**
 * Navy utility bar (proposal homepage): email + phone on the left,
 * tagline + social icons on the right.
 * Verified details from `site.contact` render as links; until then the
 * example details from the proposal render as plain text.
 */
export default function TopBar() {
  const email = site.contact.email ?? site.exampleContact.email
  const phones = site.contact.phones?.length ? site.contact.phones : [site.exampleContact.phone]
  const emailVerified = Boolean(site.contact.email)
  const phoneVerified = Boolean(site.contact.phones?.length)

  const item = 'inline-flex items-center gap-2 py-2.5'

  return (
    <div className="relative hidden overflow-hidden bg-navy text-[0.82rem] text-white/85 lg:block">
      {/* teal notch accent from the proposal design */}
      <span aria-hidden="true" className="absolute top-0 left-0 h-full w-40 bg-teal/25 [clip-path:polygon(0_0,100%_0,75%_100%,0_100%)]" />
      <div className="relative container-site flex h-11 items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          {emailVerified ? (
            <a href={`mailto:${email}`} className={`${item} transition-colors hover:text-gold`}>
              <Mail aria-hidden="true" className="size-4 text-white" />
              {email}
            </a>
          ) : (
            <span className={item}>
              <Mail aria-hidden="true" className="size-4 text-white" />
              {email}
            </span>
          )}
          <span className="h-4 w-px bg-white/30" aria-hidden="true" />
          {phones.map((phone, i) => (
            <span key={phone} className={`items-center gap-5 ${i === 0 ? 'inline-flex' : 'hidden xl:inline-flex'}`}>
              {i > 0 && <span className="h-4 w-px bg-white/30" aria-hidden="true" />}
              {phoneVerified ? (
                <a href={`tel:${phone.replace(/\s/g, '')}`} className={`${item} transition-colors hover:text-gold`}>
                  <Phone aria-hidden="true" className="size-4 text-white" />
                  {phone}
                </a>
              ) : (
                <span className={item}>
                  <Phone aria-hidden="true" className="size-4 text-white" />
                  {phone}
                </span>
              )}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <p className="font-display text-[0.95rem] font-semibold tracking-wide text-white italic">{site.tagline}</p>
          <ul className="flex items-center gap-1" aria-label="Social media">
            {site.social.map(({ label, icon, href }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex size-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 hover:text-gold"
                  >
                    <SocialIcon name={icon} className="size-[18px]" />
                  </a>
                ) : (
                  <span
                    role="img"
                    aria-label={`${label} (coming soon)`}
                    title={`${label}: coming soon`}
                    className="inline-flex size-9 items-center justify-center text-white"
                  >
                    <SocialIcon name={icon} className="size-[18px]" />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

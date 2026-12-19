import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Logo from '../common/Logo'
import { footerNav, site } from '../../config/site'
import EmailText from '../common/EmailText'

function FooterLinks({ title, links }) {
  return (
    <div>
      <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-gold uppercase">{title}</h2>
      <ul className="mt-4 space-y-1 lg:mt-5 lg:space-y-3">
        {links.map((l) => (
          <li key={l.to}>
            <Link
              to={l.to}
              className="group inline-flex min-h-10 items-center gap-1 py-1 text-[0.95rem] text-white/70 transition-colors hover:text-white lg:min-h-0"
            >
              {l.label}
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { email, phones = [], address } = site.contact
  return (
    <footer className="relative isolate overflow-hidden bg-navy-deep text-white">
      {/* gold sweep */}
      <div className="h-1 w-full bg-gradient-to-r from-teal via-gold to-navy-deep" aria-hidden="true" />
      <svg
        className="pointer-events-none absolute top-1 right-0 -z-10 h-16 w-[70%] max-w-none"
        viewBox="0 0 900 64"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path d="M0 64 C 300 60, 600 30, 900 2" stroke="#C6A15B" strokeWidth="1.5" opacity="0.45" vectorEffect="non-scaling-stroke" />
        <path d="M120 64 C 400 58, 680 34, 900 16" stroke="#159A91" strokeWidth="1.5" opacity="0.35" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="container-site">
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-4">
            <Logo plate className="h-[88px]" />
            <p className="mt-6 max-w-sm leading-relaxed text-white/70">{site.description}</p>
            <p className="mt-6 font-display text-lg font-semibold text-gold-light">{site.brandLine}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
            <FooterLinks title="Company" links={footerNav.company} />
            <FooterLinks title="Pathways" links={footerNav.pathways} />
            <FooterLinks title="Help" links={footerNav.help} />
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-gold uppercase">Get in Touch</h2>
            <ul className="mt-5 space-y-4 text-[0.95rem] text-white/70">
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="inline-flex max-w-full items-start gap-3 hover:text-white">
                    <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" />
                    <span className="min-w-0">
                      <EmailText email={email} />
                    </span>
                  </a>
                </li>
              )}
              {phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/\s/g, '')}`} className="inline-flex items-start gap-3 hover:text-white">
                    <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" />
                    {phone}
                  </a>
                </li>
              ))}
              {address && (
                <li className="flex items-start gap-3 whitespace-pre-line">
                  <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" />
                  {address}
                </li>
              )}
              {!email && !phones.length && !address && (
                <li className="leading-relaxed">
                  Official contact details will be published here once confirmed.{' '}
                  <Link to="/contact" className="inline-block py-2 text-gold underline-offset-4 hover:underline">
                    Contact Page
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-7 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {YEAR} {site.name}. All rights reserved.
          </p>
          <p className="font-display italic">{site.tagline}</p>
        </div>
      </div>
    </footer>
  )
}

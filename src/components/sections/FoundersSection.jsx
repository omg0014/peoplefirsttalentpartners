import SectionHeading from '../common/SectionHeading'
import Reveal from '../common/Reveal'
import Tbc from '../common/Tbc'
import { site } from '../../config/site'
import { foundersNote } from '../../data/company'

function initials(name) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
}

/**
 * Founder cards. Titles come from `site.founders`; biographies and photographs
 * are pending confirmation, so cards show names with a monogram and a clear placeholder.
 */
export default function FoundersSection({ tone = 'mist', showHeading = true }) {
  return (
    <section className={`section ${tone === 'mist' ? 'bg-mist' : 'bg-white'}`} aria-label="Founders">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12">
        {showHeading && (
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Meet the Founders" title="Led by People Who Know Recruitment." description={foundersNote} />
          </div>
        )}
        <ul className={`grid gap-6 sm:grid-cols-2 ${showHeading ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
          {site.founders.map(({ name, title }, i) => (
            <Reveal as="li" key={name} delay={i * 0.1}>
              <article className="group relative h-full overflow-hidden rounded-2xl bg-white p-8 ring-1 ring-line transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]">
                <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-br from-navy to-navy-deep" aria-hidden="true">
                  <svg viewBox="0 0 400 112" className="absolute inset-0 size-full" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 100 C 120 80, 240 30, 400 10" stroke="#C6A15B" strokeWidth="1.5" fill="none" opacity="0.7" />
                    <path d="M0 112 C 140 90, 260 50, 400 30" stroke="#159A91" strokeWidth="1.5" fill="none" opacity="0.6" />
                  </svg>
                </div>
                <div className="relative">
                  <div
                    className="flex size-24 items-center justify-center rounded-full bg-white font-display text-2xl font-bold text-navy ring-4 ring-white outline-2 outline-gold"
                    role="img"
                    aria-label={`${name}: photograph to be added`}
                  >
                    {initials(name)}
                  </div>
                  <h3 className="mt-6 text-2xl font-bold">{name}</h3>
                  <p className="mt-1 font-display text-sm font-semibold tracking-wide text-teal-700">{title}</p>
                  <p className="mt-5 leading-relaxed text-muted">
                    Biography and photograph will be added after confirmation.
                  </p>
                  <Tbc className="mt-5">Profile Pending Approval</Tbc>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

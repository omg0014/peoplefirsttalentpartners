import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Seo from '../components/common/Seo'
import PageHero from '../components/common/PageHero'
import Reveal from '../components/common/Reveal'
import Tbc from '../components/common/Tbc'
import EmailText from '../components/common/EmailText'
import Button from '../components/common/Button'
import ContactForm from '../components/forms/ContactForm'
import { images } from '../data/images'
import { site } from '../config/site'

function ContactItem({ icon: Icon, label, value, href }) {
  return (
    <li className="flex items-start gap-4 py-5">
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gold" aria-hidden="true">
        <Icon className="size-5" strokeWidth={1.75} />
      </span>
      <div className="min-w-0">
        <p className="font-display text-xs font-semibold tracking-[0.14em] text-white/60 uppercase">{label}</p>
        <div className="mt-1.5">
          {Array.isArray(value) && value.length ? (
            <ul className="space-y-1">
              {value.map((v, i) => (
                <li key={v}>
                  <a href={href[i]} className="font-medium break-words text-white hover:text-gold">
                    {v}
                  </a>
                </li>
              ))}
            </ul>
          ) : value && !Array.isArray(value) ? (
            href ? (
              <a href={href} className="font-medium break-words text-white hover:text-gold">
                {href.startsWith('mailto:') ? <EmailText email={value} /> : value}
              </a>
            ) : (
              <p className="font-medium whitespace-pre-line text-white">{value}</p>
            )
          ) : (
            <Tbc />
          )}
        </div>
      </div>
    </li>
  )
}

export default function Contact() {
  const { email, phones = [], whatsapp, address, hours, mapEmbedUrl } = site.contact
  return (
    <>
      <Seo title="Contact Us" description="Get in touch with PeopleFirst Talent Partners for hiring enquiries, resume submissions and partnership discussions." />
      <PageHero
        crumb="Contact Us"
        eyebrow="Contact Us"
        title="Let's Start a Conversation."
        description="Whether you are hiring or exploring your next opportunity, we would be glad to hear from you."
        image={images.office}
      />

      <section className="section" aria-label="Contact details and form">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="relative isolate h-full overflow-hidden rounded-2xl bg-navy p-8 text-white sm:p-10">
              <svg className="absolute -right-24 -bottom-24 -z-10 hidden w-[420px] sm:block" viewBox="0 0 400 400" fill="none" aria-hidden="true">
                <path d="M0 400 C 80 240, 200 120, 400 60" stroke="#C6A15B" strokeWidth="2" opacity="0.6" />
                <path d="M0 360 C 90 220, 210 110, 400 20" stroke="#159A91" strokeWidth="6" opacity="0.4" />
              </svg>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">Contact Details</h2>
              <p className="mt-3 leading-relaxed text-white/70">
                Call or email us using the details below. Other details will be added once confirmed.
              </p>
              <ul className="mt-6 divide-y divide-white/10 border-t border-white/10">
                <ContactItem icon={Phone} label="Phone" value={phones} href={phones.map((p) => `tel:${p.replace(/\s/g, '')}`)} />
                <ContactItem icon={Mail} label="Email" value={email} href={email ? `mailto:${email}` : undefined} />
                <ContactItem icon={MapPin} label="Office Address" value={address} />
                <ContactItem icon={Clock} label="Business Hours" value={hours} />
              </ul>
              {whatsapp && (
                <Button href={`https://wa.me/${whatsapp}`} variant="gold" className="mt-6" target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" className="size-4" />
                  Chat on WhatsApp
                </Button>
              )}
              {site.social.some((s) => s.href) && (
                <ul className="mt-8 flex gap-3">
                  {site.social.filter((s) => s.href).map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-md border border-white/20 px-3 py-2 text-sm hover:border-gold hover:text-gold">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="h-full rounded-2xl bg-white p-6 shadow-[var(--shadow-card)] ring-1 ring-line sm:p-10">
              <h2 className="text-2xl font-bold sm:text-3xl">Send Us a Message</h2>
              <p className="mt-2 mb-8 text-muted">
                Hiring? Use the{' '}
                <a href="/employers#enquiry" className="font-medium text-teal-700 underline underline-offset-2">
                  hiring enquiry form
                </a>
                . Looking for a role?{' '}
                <a href="/candidates#apply" className="font-medium text-teal-700 underline underline-offset-2">
                  Submit Your Resume
                </a>
                .
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {mapEmbedUrl && address ? (
        <section aria-label="Office location" className="pb-24">
          <div className="container-site">
            <div className="overflow-hidden rounded-2xl ring-1 ring-line">
              <iframe
                title="PeopleFirst Talent Partners Office Location"
                src={mapEmbedUrl}
                className="h-[420px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      ) : (
        <section aria-label="Office location" className="pb-24">
          <div className="container-site">
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line bg-mist px-6 py-14 text-center">
              <MapPin aria-hidden="true" className="size-6 text-muted" />
              <p className="font-display font-semibold text-navy">Office Location Map</p>
              <p className="max-w-md text-sm text-muted">A map will be added here once the office address is verified.</p>
            </div>
          </div>
        </section>
      )}
    </>
  )
}

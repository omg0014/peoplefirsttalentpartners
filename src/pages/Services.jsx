import Seo from '../components/common/Seo'
import PageHero from '../components/common/PageHero'
import Reveal from '../components/common/Reveal'
import Button from '../components/common/Button'
import CheckList from '../components/common/CheckList'
import IconBadge from '../components/common/IconBadge'
import SectionHeading from '../components/common/SectionHeading'
import ProcessSection from '../components/sections/ProcessSection'
import FinalCta from '../components/sections/FinalCta'
import { engagementModels, services } from '../data/services'
import { images } from '../data/images'

export default function Services() {
  return (
    <>
      <Seo
        title="Our Services"
        description="End-to-end recruitment, permanent staffing, bulk hiring, mid and senior-level hiring, lateral hiring, talent sourcing and screening, recruitment coordination, and specialised maritime, shipping and crewing services."
      />
      <PageHero
        crumb="Our Services"
        eyebrow="Our services"
        title="Recruitment that fits your business."
        description="Flexible recruitment support, with scope, timelines and deliverables agreed for each assignment."
        image={images.presentation}
      >
        <Button to="/employers#enquiry" variant="navy" size="lg" arrow>
          Share a requirement
        </Button>
      </PageHero>

      {/* quick index */}
      <nav aria-label="Services on this page" className="sticky top-[72px] z-30 border-b border-line bg-white/95 backdrop-blur-md">
        <div className="container-site">
          <ul className="-mx-1 flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
            {services.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  className="block rounded-full border border-line px-4 py-3 font-display text-xs font-semibold whitespace-nowrap text-navy/80 transition-colors hover:border-navy hover:bg-navy hover:text-white"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="section pt-16 sm:pt-20" aria-label="Service details">
        <div className="container-site space-y-20 sm:space-y-24 lg:space-y-28">
          {services.map((s, i) => {
            const flip = i % 2 === 1
            return (
              <article key={s.id} id={s.id} className="scroll-mt-40 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <Reveal className={`relative min-w-0 lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
                  <div className="overflow-hidden rounded-2xl">
                    <img src={s.image} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                  </div>
                  <span
                    className={`absolute -bottom-4 h-20 w-20 rounded-xl ${flip ? '-left-4 bg-gold/80' : '-right-4 bg-teal/80'} -z-10`}
                    aria-hidden="true"
                  />
                </Reveal>
                <div className={`min-w-0 lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
                  <Reveal>
                    <div className="flex items-center gap-4">
                      <IconBadge icon={s.icon} tone="navy" size="lg" className="[&>svg]:text-gold" />
                      <span className="font-display text-sm font-semibold tracking-[0.16em] text-gold-700">
                        SERVICE {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h2 className="mt-6 text-[1.7rem] leading-tight font-bold sm:text-[2.25rem]">{s.title}</h2>
                    <p className="mt-4 font-display text-lg leading-relaxed font-medium text-navy/90">{s.summary}</p>
                    <p className="prose-body mt-3">{s.detail}</p>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <CheckList items={s.includes} columns={2} className="mt-7" />
                    <div className="mt-9 flex flex-wrap gap-3">
                      <Button to="/employers#enquiry" variant="navy" arrow>
                        <span className="sm:hidden">Enquire now</span>
                        <span className="hidden sm:inline">Enquire about {s.title.toLowerCase()}</span>
                      </Button>
                    </div>
                  </Reveal>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* engagement models */}
      <section className="section bg-mist" aria-label="Engagement models">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Ways to work together"
              title="Engagement shaped around your requirement."
              description="Engagement models may be explored based on client needs and delivery capacity. Commercial terms are agreed separately."
            />
          </div>
          <ul className="grid gap-4 lg:col-span-6">
            {engagementModels.map((m, i) => (
              <Reveal as="li" key={m} delay={i * 0.08}>
                <div className="flex items-center gap-5 rounded-xl border border-line bg-white px-6 py-5">
                  <span className="font-display text-2xl font-bold text-gold-gradient">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-lg font-semibold text-navy">{m}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSection />
      <FinalCta />
    </>
  )
}

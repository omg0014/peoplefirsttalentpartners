import { MapPinned } from 'lucide-react'
import Seo from '../components/common/Seo'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import Reveal from '../components/common/Reveal'
import Button from '../components/common/Button'
import IndustryCard from '../components/cards/IndustryCard'
import FinalCta from '../components/sections/FinalCta'
import { functions, industries } from '../data/industries'
import { images } from '../data/images'

export default function Industries() {
  return (
    <>
      <Seo
        title="Industries We Serve"
        description="Recruitment support across manufacturing, IT, BFSI, healthcare, retail, logistics, hospitality, education, construction, and maritime and shipping, with coverage confirmed for each engagement."
      />
      <PageHero
        crumb="Industries We Serve"
        eyebrow="Industries We Serve"
        title="Across Industries. Across India."
        description="PeopleFirst intends to support hiring across locations in India, with coverage confirmed for each engagement."
        image={images.mumbaiSkyline}
      />

      <section className="section" aria-label="Industries">
        <div className="container-site">
          <SectionHeading
            eyebrow="Industry Focus"
            title="Sectors We Aim to Support."
            description="Final coverage is confirmed with each client based on the role and assignment."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <Reveal as="li" key={ind.id} id={ind.id} delay={(i % 3) * 0.07}>
                <IndustryCard industry={ind} showScope className="min-h-[300px]" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-mist" aria-label="Functions">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Functions"
              title="Roles Across the Business."
              description="Alongside industry coverage, we aim to support hiring for common business functions."
            />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {functions.map(({ name, icon: Icon, note }, i) => (
              <Reveal as="li" key={name} delay={(i % 2) * 0.08}>
                <div className="flex h-full items-start gap-4 rounded-xl border border-line bg-white p-6 transition-shadow hover:shadow-[var(--shadow-card)]">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal-700" aria-hidden="true">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{name}</h3>
                    {note && <p className="mt-1 text-sm text-muted">{note}</p>}
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16" aria-label="Pan-India approach">
        <Reveal className="container-site">
          <div className="flex flex-col items-start gap-6 rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:p-10">
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-xl bg-gold-metal text-navy" aria-hidden="true">
              <MapPinned className="size-6" strokeWidth={1.75} />
            </span>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white">A Pan-India Sourcing Approach</h2>
              <p className="mt-2 leading-relaxed text-white/75">
                Location coverage is agreed with each client, subject to assignment scope.
              </p>
            </div>
            <Button to="/employers#enquiry" variant="gold" arrow>
              Discuss Your Requirement
            </Button>
          </div>
        </Reveal>
      </section>

      <FinalCta />
    </>
  )
}

import { ClipboardList, MessagesSquare } from 'lucide-react'
import Seo from '../components/common/Seo'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import Reveal from '../components/common/Reveal'
import Button from '../components/common/Button'
import CheckList from '../components/common/CheckList'
import ValueCard from '../components/cards/ValueCard'
import ServiceCard from '../components/cards/ServiceCard'
import ProcessSection from '../components/sections/ProcessSection'
import EmployerEnquiryForm from '../components/forms/EmployerEnquiryForm'
import { images } from '../data/images'
import { services } from '../data/services'
import { employerExchange, employerSupport, qualityPractices, whyChoose } from '../data/company'

export default function Employers() {
  return (
    <>
      <Seo
        title="For Employers"
        description="Share your hiring requirement with PeopleFirst Talent Partners. Agreed sourcing, screening, profile submission and interview coordination for your roles."
      />
      <PageHero
        crumb="For Employers"
        eyebrow="For Employers"
        title="Build a Stronger Team With the Right Recruitment Partner."
        description="Share the roles, timelines and skills you need, and we can discuss a suitable approach for your requirement."
        image={images.teamLaptopCity}
      >
        <Button href="#enquiry" variant="gold" size="lg" arrow>
          Share Your Hiring Requirement
        </Button>
        <Button to="/services" variant="outline" size="lg">
          Our Services
        </Button>
      </PageHero>

      {/* How we support organisations */}
      <section className="section" aria-labelledby="support-title">
        <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-2xl">
              <img src={images.teamWhiteboard} alt="A hiring team planning requirements together" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="absolute -right-4 -bottom-6 max-w-[260px] rounded-xl bg-white p-5 shadow-[var(--shadow-lift)] sm:-right-8">
              <p className="font-display text-xs font-semibold tracking-[0.14em] text-teal-700 uppercase">Your Recruitment Partner</p>
              <p className="mt-2 font-display text-base leading-snug font-semibold text-navy">Scope, timelines and deliverables agreed for each assignment.</p>
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-gold-700">How We Support Organisations</p>
              <h2 id="support-title" className="mt-4 text-3xl leading-[1.15] font-bold sm:text-4xl lg:text-[2.6rem]">
                From Manpower Requirement to Joining Day.
              </h2>
              <p className="prose-body mt-5">
                We work alongside HR teams and hiring managers to understand each requirement, find relevant talent and
                coordinate the hiring journey.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <CheckList items={employerSupport} columns={2} className="mt-8" />
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: ClipboardList, k: 'What to Share', v: employerExchange.share },
                  { icon: MessagesSquare, k: 'What to Expect', v: employerExchange.expect },
                ].map(({ icon: Icon, k, v }) => (
                  <div key={k} className="rounded-xl bg-mist p-6 ring-1 ring-line">
                    <Icon aria-hidden="true" className="size-5 text-teal-700" strokeWidth={1.75} />
                    <h3 className="mt-4 text-base font-semibold">{k}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{v}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Recruitment solutions */}
      <section id="solutions" className="section bg-mist" aria-label="Recruitment solutions">
        <div className="container-site">
          <SectionHeading
            eyebrow="Recruitment Solutions"
            title="Support for Every Kind of Hiring Need."
            description="From a single specialist role to multi-vacancy hiring drives."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal as="li" key={s.id} delay={(i % 3) * 0.08}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="section relative isolate overflow-hidden bg-navy" aria-label="Employer benefits">
        <div className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(50% 70% at 100% 100%, rgb(198 161 91 / 0.16), transparent 70%)' }} aria-hidden="true" />
        <div className="container-site">
          <SectionHeading
            tone="dark"
            eyebrow="Why Employers Choose PeopleFirst"
            title="A Partner Focused on Relevance, Not Volume."
            align="center"
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {whyChoose.map((w, i) => (
              <Reveal as="li" key={w.title} delay={(i % 3) * 0.08} className={i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}>
                <ValueCard tone="dark" icon={w.icon} title={w.title} text={w.text} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSection
        id="process"
        eyebrow="Hiring Process"
        title="A Structured Recruitment Journey."
        description="Eight clear stages, with progress reporting agreed at the start of each assignment."
      />

      {/* Enquiry form */}
      <section id="enquiry" className="section bg-mist" aria-labelledby="enquiry-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-32">
              <p className="eyebrow text-gold-700">Hiring Enquiry</p>
              <h2 id="enquiry-title" className="mt-4 text-3xl leading-[1.15] font-bold sm:text-4xl">
                Share Your Hiring Requirement.
              </h2>
              <p className="prose-body mt-5">
                Tell us about the role, number of vacancies, location and timelines, and we can discuss a suitable
                approach.
              </p>
              <div className="mt-8 rounded-xl bg-navy p-6 text-white">
                <h3 className="font-display text-sm font-semibold tracking-[0.14em] text-gold uppercase">Our Quality Practices</h3>
                <CheckList tone="dark" items={qualityPractices} className="mt-5 text-sm" />
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="rounded-2xl bg-white p-6 shadow-[var(--shadow-card)] ring-1 ring-line sm:p-10">
              <EmployerEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

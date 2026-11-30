import { Compass, Eye, Handshake, HeartHandshake } from 'lucide-react'
import Seo from '../components/common/Seo'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import Reveal from '../components/common/Reveal'
import Button from '../components/common/Button'
import CheckList from '../components/common/CheckList'
import ValueCard from '../components/cards/ValueCard'
import FoundersSection from '../components/sections/FoundersSection'
import FinalCta from '../components/sections/FinalCta'
import { images } from '../data/images'
import { foundation, intro, mission, qualityPractices, values, vision } from '../data/company'
import { site } from '../config/site'

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Founded by Tanuja Joshi and Namita Gupta, PeopleFirst Talent Partners is a people-centred recruitment and talent acquisition consultancy."
      />
      <PageHero
        crumb="About Us"
        eyebrow="About PeopleFirst"
        title="Built around people. Powered by partnership."
        description="A people-centred recruitment and talent acquisition consultancy with a pan-India hiring approach."
        image={images.heroTeamIndia}
      />

      {/* Introduction + story: editorial layout */}
      <section className="section" aria-labelledby="story-title">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-gold-700">Our story</p>
              <h2 id="story-title" className="mt-4 text-3xl leading-[1.15] font-bold sm:text-4xl lg:text-[2.75rem]">
                Hiring is about people before it is about positions.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 hidden lg:block">
              <figure className="relative overflow-hidden rounded-2xl">
                <img src={images.office} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
              </figure>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:pt-12">
            <Reveal>
              <p className="font-display text-xl leading-relaxed font-medium text-navy sm:text-2xl">{intro}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 h-px w-24 rule-gold" />
              <p className="prose-body mt-8">{foundation}</p>
              <p className="prose-body mt-4">
                {site.name} brings that experience together in one consultancy, so employers and candidates work with a
                partner who understands both sides of the hiring conversation.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="relative isolate overflow-hidden bg-navy py-20 text-white sm:py-24" aria-label="Vision and mission">
        <div className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(50% 80% at 0% 0%, rgb(21 154 145 / 0.25), transparent 70%)' }} aria-hidden="true" />
        <div className="container-site grid gap-6 md:grid-cols-2">
          {[
            { icon: Eye, label: 'Our vision', text: vision },
            { icon: Compass, label: 'Our mission', text: mission },
          ].map(({ icon: Icon, label, text }, i) => (
            <Reveal key={label} delay={i * 0.1}>
              <article className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-8 sm:p-10">
                <span className="inline-flex size-12 items-center justify-center rounded-lg bg-gold-metal text-navy" aria-hidden="true">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <h2 className="mt-6 font-display text-sm font-semibold tracking-[0.16em] text-gold uppercase">{label}</h2>
                <p className="mt-4 font-display text-xl leading-relaxed font-medium text-white sm:text-[1.4rem]">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Core values */}
      <section className="section bg-mist" aria-label="Core values">
        <div className="container-site">
          <SectionHeading
            eyebrow="Core values"
            title="The principles behind every placement."
            description="Six values guide how we work with employers, candidates and each other."
            align="center"
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal as="li" key={v.name} delay={(i % 3) * 0.08}>
                <ValueCard icon={v.icon} title={v.name} text={v.text} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Philosophy + partnership approach */}
      <section className="section" aria-label="Our approach">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="relative h-full overflow-hidden rounded-2xl border border-line p-8 sm:p-10">
              <span className="inline-flex size-12 items-center justify-center rounded-lg bg-teal/10 text-teal-700" aria-hidden="true">
                <HeartHandshake className="size-5" strokeWidth={1.75} />
              </span>
              <h2 className="mt-6 text-2xl font-bold sm:text-3xl">Our people-first philosophy</h2>
              <p className="prose-body mt-4">
                Recruitment works best when everyone is treated with respect. We respect the time, aspirations and needs
                of employers and candidates, communicate clearly, and prioritise relevance and suitability over profile
                volume.
              </p>
              <CheckList
                className="mt-7"
                items={[
                  'Respect for employers’ and candidates’ time',
                  'Clear communication and realistic expectations',
                  'Relevance and suitability over volume',
                ]}
              />
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="relative h-full overflow-hidden rounded-2xl bg-navy p-8 text-white sm:p-10">
              <span className="inline-flex size-12 items-center justify-center rounded-lg bg-gold-metal text-navy" aria-hidden="true">
                <Handshake className="size-5" strokeWidth={1.75} />
              </span>
              <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl">Our partnership approach</h2>
              <p className="mt-4 leading-relaxed text-white/75 sm:text-[1.0625rem]">
                We work collaboratively with HR teams and hiring managers, with scope, timelines and deliverables agreed
                for each assignment. Our proposed reporting and quality practices:
              </p>
              <CheckList className="mt-7" tone="dark" items={qualityPractices} />
            </article>
          </Reveal>
        </div>
        <Reveal className="container-site mt-12 flex flex-col items-center gap-5 text-center">
          <p className="font-display text-2xl font-semibold text-navy sm:text-3xl">{site.brandLine}</p>
          <Button to="/services" variant="outline" arrow>
            See how we can help
          </Button>
        </Reveal>
      </section>

      <FoundersSection />
      <FinalCta />
    </>
  )
}

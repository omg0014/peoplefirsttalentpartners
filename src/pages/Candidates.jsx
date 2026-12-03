import { CalendarCheck, FileText, Handshake, MessagesSquare, UserRoundSearch } from 'lucide-react'
import Seo from '../components/common/Seo'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import Reveal from '../components/common/Reveal'
import Button from '../components/common/Button'
import CheckList from '../components/common/CheckList'
import CandidateApplicationForm from '../components/forms/CandidateApplicationForm'
import { images } from '../data/images'
import { candidateExchange, candidateSupport } from '../data/company'
import { industries } from '../data/industries'

const benefits = [
  {
    icon: UserRoundSearch,
    title: 'Opportunities That Fit You',
    text: 'We take time to understand your professional background, interests and career direction.',
  },
  {
    icon: MessagesSquare,
    title: 'Professional, Relevant Communication',
    text: 'We aim to keep communication clear and relevant throughout your recruitment journey.',
  },
  {
    icon: CalendarCheck,
    title: 'Interview Coordination',
    text: 'When a potential match exists, we coordinate interviews with the prospective employer.',
  },
  {
    icon: Handshake,
    title: 'Support Through to Joining',
    text: 'We support the selection and joining stages so you know what comes next.',
  },
]

const journey = [
  { title: 'Share Your Profile', text: 'Send your resume, preferred roles, location, experience and availability.' },
  { title: 'Profile Understanding', text: 'We understand your background, preferences and career goals.' },
  { title: 'Relevant Opportunities', text: 'When a potential match exists, we share relevant opportunity details.' },
  { title: 'Interview Coordination', text: 'We coordinate interviews with prospective employers and share updates.' },
  { title: 'Selection & Joining', text: 'We support you through the selection and joining stages.' },
]

export default function Candidates() {
  return (
    <>
      <Seo
        title="For Candidates"
        description="Explore opportunities aligned with your experience, interests and career direction. Share your resume with PeopleFirst Talent Partners."
      />
      <PageHero
        crumb="For Candidates"
        eyebrow="For Candidates"
        title="Your Career, Our Commitment."
        description="Explore opportunities aligned with your experience, interests and career direction."
        image={images.candidateSkyline}
      >
        <Button href="#apply" variant="teal" size="lg" arrow>
          Submit Your Resume
        </Button>
        <Button href="#how-it-works" variant="outline" size="lg">
          How It Works
        </Button>
      </PageHero>

      {/* Benefits */}
      <section className="section" aria-label="Candidate benefits">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why Register With Us"
              title="A Recruitment Partner on Your Side."
              description="We connect professionals with relevant openings and keep the process respectful, clear and focused on fit."
            />
            <Reveal delay={0.1} className="mt-10 hidden overflow-hidden rounded-2xl lg:block">
              <img src={images.candidatePortrait} alt="A confident professional seated in a modern office" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
            </Reveal>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:pt-4">
            {benefits.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={(i % 2) * 0.08}>
                <div className="group h-full rounded-xl border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
                  <span className="inline-flex size-12 items-center justify-center rounded-lg bg-teal/10 text-teal-700 transition-colors duration-500 group-hover:bg-teal-700 group-hover:text-white" aria-hidden="true">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="section relative isolate overflow-hidden bg-navy" aria-label="How the recruitment process works">
        <div className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(60% 80% at 0% 100%, rgb(21 154 145 / 0.25), transparent 70%)' }} aria-hidden="true" />
        <div className="container-site">
          <SectionHeading tone="dark" eyebrow="How It Works" title="Your Recruitment Journey, Step by Step." align="center" />
          <ol className="mt-16 grid gap-5 md:grid-cols-5">
            {journey.map((j, i) => (
              <Reveal as="li" key={j.title} delay={i * 0.08} className="relative">
                <div className="h-full rounded-xl border border-white/10 bg-white/[0.04] p-6">
                  <span className="font-display text-3xl font-bold text-gold-light">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 text-lg font-semibold text-white">{j.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-white/70">{j.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Application */}
      <section id="apply" className="section bg-mist" aria-labelledby="apply-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-32">
              <p className="eyebrow text-gold-700">Resume Submission</p>
              <h2 id="apply-title" className="mt-4 text-3xl leading-[1.15] font-bold sm:text-4xl">
                Share Your Profile With Us.
              </h2>
              <p className="prose-body mt-5">
                Tell us about your experience and the kind of role you are looking for.
              </p>
              <dl className="mt-8 space-y-4">
                {[
                  ['What to Share', candidateExchange.share],
                  ['What to Expect', candidateExchange.expect],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl bg-white p-5 ring-1 ring-line">
                    <dt className="flex items-center gap-2 font-display text-xs font-semibold tracking-[0.14em] text-teal-700 uppercase">
                      <FileText aria-hidden="true" className="size-4" />
                      {k}
                    </dt>
                    <dd className="mt-2 text-[0.95rem] leading-relaxed text-ink/80">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="rounded-2xl bg-white p-6 shadow-[var(--shadow-card)] ring-1 ring-line sm:p-10">
              <CandidateApplicationForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Support + industries */}
      <section className="section" aria-label="How we support candidates">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow text-gold-700">Our Commitment</p>
            <h2 className="mt-4 text-3xl leading-[1.15] font-bold sm:text-4xl">How We Support You.</h2>
            <CheckList items={candidateSupport} className="mt-8" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-gold-700">Industries</p>
            <h2 className="mt-4 text-3xl leading-[1.15] font-bold sm:text-4xl">Opportunities Across Sectors.</h2>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {industries.map(({ id, name, icon: Icon }) => (
                <li key={id} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-navy">
                  <Icon aria-hidden="true" className="size-4 text-teal-700" strokeWidth={1.75} />
                  {name}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">Coverage depends on current client requirements.</p>
            <Button to="/faqs" variant="link" arrow className="mt-6">
              Read Candidate FAQs
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  )
}

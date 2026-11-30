import { BriefcaseBusiness, FileText } from 'lucide-react'
import Button from '../common/Button'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import { images } from '../../data/images'

const panels = [
  {
    icon: BriefcaseBusiness,
    title: 'Looking to hire?',
    text: 'Share your job description, hiring volume, location and timelines, and we can discuss a suitable approach.',
    cta: { label: 'Hiring enquiry', to: '/employers#enquiry' },
    image: images.employersBuilding,
    overlay: 'from-navy via-navy/90 to-navy/60',
    button: 'gold',
  },
  {
    icon: FileText,
    title: 'Exploring your next opportunity?',
    text: 'Share your experience, resume and career preferences so we can connect you when a relevant role exists.',
    cta: { label: 'Submit your resume', to: '/candidates#apply' },
    image: images.candidatesCareer,
    overlay: 'from-teal-700 via-teal-700/90 to-teal-700/60',
    button: 'navy',
  },
]

export default function FinalCta() {
  return (
    <section className="section" aria-label="Get started">
      <div className="container-site">
        <SectionHeading eyebrow="Let's connect" title="Your next step starts here." align="center" />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {panels.map(({ icon: Icon, title, text, cta, image, overlay, button }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <article className="group relative isolate flex h-full min-h-[300px] min-w-0 flex-col justify-end overflow-hidden rounded-2xl p-6 text-white sm:p-10">
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-brand)] group-hover:scale-105"
                />
                <div className={`absolute inset-0 -z-10 bg-gradient-to-tr ${overlay}`} />
                <span className="mb-auto inline-flex size-12 items-center justify-center rounded-lg bg-white/15 ring-1 ring-white/20 backdrop-blur-sm" aria-hidden="true">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-10 text-2xl font-bold text-white sm:mt-12 sm:text-3xl">{title}</h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-white/85">{text}</p>
                <div className="mt-8">
                  <Button to={cta.to} variant={button} size="lg" arrow>
                    {cta.label}
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

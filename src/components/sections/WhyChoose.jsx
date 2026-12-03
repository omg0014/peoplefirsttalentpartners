import Reveal from '../common/Reveal'
import BrandArcs from '../common/BrandArcs'
import { whyChoose } from '../../data/company'

export default function WhyChoose() {
  return (
    <section className="section relative isolate overflow-clip bg-navy text-white" aria-labelledby="why-title">
      <BrandArcs variant="dark" className="absolute -bottom-80 -left-72 -z-10 hidden w-[700px] opacity-40 md:block" />
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <p className="eyebrow text-gold">Why PeopleFirst</p>
          <h2 id="why-title" className="mt-4 text-3xl leading-[1.15] font-bold text-white sm:text-4xl lg:text-[2.75rem]">
            A Recruitment Partner That Puts People First.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/75">
            Practical, founder-led recruitment support that respects the time, aspirations and needs of employers and
            candidates alike.
          </p>
          <p className="mt-10 font-display text-2xl font-semibold text-gold-light">People First. Partnerships Always.</p>
        </Reveal>

        <ol className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
          {whyChoose.map(({ title, text, icon: Icon }, i) => (
            <Reveal as="li" key={title} delay={i * 0.06} className="group flex gap-6 py-7 sm:gap-8 sm:py-8">
              <span className="font-display text-sm font-semibold text-gold/70 tabular-nums">0{i + 1}</span>
              <span
                className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-gold ring-1 ring-white/10 transition-colors duration-500 group-hover:bg-gold group-hover:text-navy"
                aria-hidden="true"
              >
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

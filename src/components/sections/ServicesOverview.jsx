import SectionHeading from '../common/SectionHeading'
import Reveal from '../common/Reveal'
import Button from '../common/Button'
import ServiceCard from '../cards/ServiceCard'
import { services } from '../../data/services'

export default function ServicesOverview() {
  return (
    <section className="section bg-mist" aria-label="Recruitment services">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our Solutions"
            title="Hiring Support Built Around Your Needs."
            description="Flexible recruitment support, with scope, timelines and deliverables agreed for each assignment."
          />
          <Reveal className="shrink-0">
            <Button to="/services" variant="outline" arrow>
              Explore All Services
            </Button>
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 0.08}>
              <ServiceCard service={s} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

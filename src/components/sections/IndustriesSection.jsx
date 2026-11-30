import SectionHeading from '../common/SectionHeading'
import Reveal from '../common/Reveal'
import Button from '../common/Button'
import IndustryCard from '../cards/IndustryCard'
import { industries } from '../../data/industries'

export default function IndustriesSection() {
  return (
    <section className="section bg-mist" aria-label="Industries we serve">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Industries we serve"
            title="Across industries. Across India."
            description="We intend to support hiring across locations in India. Coverage is confirmed with each client based on the role and assignment."
          />
          <Reveal className="shrink-0">
            <Button to="/industries" variant="outline" arrow>
              View industries
            </Button>
          </Reveal>
        </div>
      </div>
      {/* horizontal scroll on phones, grid from sm up */}
      <ul className="mt-14 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:container-site sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
        {industries.map((ind, i) => (
          <Reveal as="li" key={ind.id} delay={(i % 3) * 0.07} className="w-[78%] shrink-0 snap-start sm:w-auto">
            <IndustryCard industry={ind} />
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

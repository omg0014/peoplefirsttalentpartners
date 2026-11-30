import Seo from '../components/common/Seo'
import HomeHero from '../components/sections/HomeHero'
import ServicesStrip from '../components/sections/ServicesStrip'
import AudiencePanels from '../components/sections/AudiencePanels'
import AboutStrip from '../components/sections/AboutStrip'
import PillarsBand from '../components/sections/PillarsBand'
import ServicesOverview from '../components/sections/ServicesOverview'
import IndustryMarquee from '../components/sections/IndustryMarquee'
import IndustriesSection from '../components/sections/IndustriesSection'
import WhyChoose from '../components/sections/WhyChoose'
import ProcessSection from '../components/sections/ProcessSection'
import FoundersSection from '../components/sections/FoundersSection'
import FinalCta from '../components/sections/FinalCta'

/** Home page, following the proposal's sample homepage (PPTX slide 9). */
export default function Home() {
  return (
    <>
      <Seo description="PeopleFirst Talent Partners connects businesses with exceptional talent and helps professionals achieve their career goals. Recruitment built around people, powered by partnership." />
      <HomeHero />
      <ServicesStrip />
      <AudiencePanels />
      <AboutStrip />
      <PillarsBand />
      <ServicesOverview />
      <IndustryMarquee />
      <IndustriesSection />
      <WhyChoose />
      <ProcessSection />
      <FoundersSection />
      <FinalCta />
    </>
  )
}

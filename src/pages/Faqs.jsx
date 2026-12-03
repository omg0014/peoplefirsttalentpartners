import Seo from '../components/common/Seo'
import PageHero from '../components/common/PageHero'
import Reveal from '../components/common/Reveal'
import Button from '../components/common/Button'
import DraftBanner from '../components/common/DraftBanner'
import { AccordionItem } from '../components/common/Accordion'
import { faqGroups } from '../data/faqs'

export default function Faqs() {
  return (
    <>
      <Seo title="FAQs" description="Frequently asked questions about working with PeopleFirst Talent Partners, for employers and candidates." />
      <PageHero
        crumb="FAQs"
        eyebrow="FAQs"
        title="Frequently Asked Questions"
        description="Answers to common questions from employers and candidates."
      />
      <section className="section">
        <div className="container-site max-w-4xl">
          <DraftBanner title="Draft Answers">
            These answers are based on PeopleFirst's company profile and are pending final company approval.
          </DraftBanner>
          <div className="mt-14 space-y-14">
            {faqGroups.map((g) => (
              <Reveal key={g.title}>
                <h2 className="text-2xl font-bold sm:text-3xl">{g.title}</h2>
                <div className="mt-5 rounded-2xl border border-line bg-white px-6 sm:px-8">
                  {g.items.map((item, i) => (
                    <AccordionItem key={item.q} question={item.q} defaultOpen={i === 0}>
                      {item.a}
                    </AccordionItem>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-16 flex flex-col items-start gap-6 rounded-2xl bg-mist p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold">Still Have a Question?</h2>
              <p className="mt-1 text-muted">Get in touch and we will be glad to help.</p>
            </div>
            <Button to="/contact" variant="navy" arrow>
              Contact Us
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  )
}

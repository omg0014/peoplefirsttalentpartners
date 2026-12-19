import { Link } from 'react-router-dom'
import Seo from '../components/common/Seo'
import PageHero from '../components/common/PageHero'
import DraftBanner from '../components/common/DraftBanner'
import Tbc from '../components/common/Tbc'

/**
 * Privacy policy LAYOUT ONLY. Section headings outline what the approved
 * policy is expected to cover; bracketed notes are placeholders. Nothing on
 * this page is a legal commitment until PeopleFirst approves final wording.
 */
const sections = [
  {
    id: 'who-we-are',
    title: 'Who We Are',
    body: 'PeopleFirst Talent Partners is a recruitment and talent acquisition consultancy.',
    pending: 'Registered legal name, business address and contact details for privacy questions.',
  },
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    body: 'Candidates may share details such as their name, contact information, resume, preferred roles, location, experience and availability. Employers may share company and hiring requirement details.',
    pending: 'Confirmed list of data collected through forms, email and other channels.',
  },
  {
    id: 'how-we-use-information',
    title: 'How We Use Information',
    body: 'Our intended practice is to use and share candidate information only for agreed recruitment purposes.',
    pending: 'Approved purposes and legal basis for processing.',
  },
  {
    id: 'consent',
    title: 'Consent',
    body: null,
    pending: 'How consent is collected, recorded and withdrawn.',
  },
  {
    id: 'sharing',
    title: 'Sharing With Employers',
    body: null,
    pending: 'When and how candidate profiles are shared with prospective employers.',
  },
  {
    id: 'retention',
    title: 'Data Retention',
    body: null,
    pending: 'How long resumes and enquiry data are kept, and how they are deleted.',
  },
  {
    id: 'security',
    title: 'Secure Handling of Resumes',
    body: null,
    pending: 'Approved security measures for storing and transferring resumes.',
  },
  {
    id: 'your-choices',
    title: 'Your Choices and Rights',
    body: null,
    pending: 'How individuals can access, correct or request deletion of their information.',
  },
  {
    id: 'contact',
    title: 'Contact for Privacy Questions',
    body: null,
    pending: 'Privacy contact email or address.',
  },
]

export default function Privacy() {
  return (
    <>
      <Seo title="Privacy Policy (Draft)" description="Draft privacy policy layout for PeopleFirst Talent Partners, pending company approval." noindex />
      <PageHero
        crumb="Privacy Policy"
        eyebrow="Privacy Policy"
        title="Privacy Policy"
        description="How PeopleFirst Talent Partners will handle the information employers and candidates share."
      />
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="Policy sections" className="sticky top-32">
              <p className="font-display text-xs font-semibold tracking-[0.16em] text-gold-700 uppercase">On This Page</p>
              <ol className="mt-5 space-y-0.5 border-l border-line">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-gold hover:text-navy">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <article className="lg:col-span-8 lg:col-start-5">
            <DraftBanner>
              This page shows the proposed structure of the privacy policy. It is not a final or approved policy, and it
              should not be relied on until PeopleFirst Talent Partners approves the final wording. Last updated: <Tbc />
            </DraftBanner>
            <div className="mt-12 space-y-12">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                  <h2 id={`${s.id}-h`} className="flex items-baseline gap-4 text-2xl font-bold">
                    <span className="font-display text-base font-semibold text-gold-700 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </h2>
                  {s.body && <p className="prose-body mt-4">{s.body}</p>}
                  <p className="mt-4 rounded-lg border border-dashed border-line bg-mist px-4 py-3 text-sm text-muted">
                    <span className="font-semibold text-navy">To Be Confirmed:</span> {s.pending}
                  </p>
                </section>
              ))}
            </div>
            <p className="mt-14 text-sm text-muted">
              Questions? See our <Link to="/faqs" className="text-teal-700 underline underline-offset-2">FAQs</Link> or visit
              the <Link to="/contact" className="text-teal-700 underline underline-offset-2">contact page</Link>.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}

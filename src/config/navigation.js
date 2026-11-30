/**
 * Main navigation with dropdown menus (matches the proposal homepage header).
 */
import { BriefcaseBusiness, CircleHelp, FileText, Footprints, ListChecks, Route, Sparkles } from 'lucide-react'
import { services } from '../data/services'
import { industries } from '../data/industries'

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  {
    label: 'Our Services',
    to: '/services',
    mega: true,
    children: services.map((s) => ({ label: s.title, to: `/services#${s.id}`, icon: s.icon })),
  },
  {
    label: 'Industries We Serve',
    to: '/industries',
    mega: true,
    children: industries.map((i) => ({ label: i.name, to: `/industries#${i.id}`, icon: i.icon })),
  },
  {
    label: 'For Employers',
    to: '/employers',
    children: [
      { label: 'Hiring enquiry', to: '/employers#enquiry', icon: BriefcaseBusiness },
      { label: 'Recruitment solutions', to: '/employers#solutions', icon: ListChecks },
      { label: 'Why PeopleFirst', to: '/employers#benefits', icon: Sparkles },
      { label: 'Hiring process', to: '/employers#process', icon: Route },
    ],
  },
  {
    label: 'For Candidates',
    to: '/candidates',
    children: [
      { label: 'Submit your resume', to: '/candidates#apply', icon: FileText },
      { label: 'How it works', to: '/candidates#how-it-works', icon: Footprints },
      { label: 'Candidate FAQs', to: '/faqs', icon: CircleHelp },
    ],
  },
  { label: 'Contact Us', to: '/contact' },
]

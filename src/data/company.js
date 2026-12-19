/**
 * Company content: process, values, differentiators and audience pathways.
 * Source of truth: Company Profile (DOCX) and Brand & Website Proposal (PPTX).
 * Vision & mission use the DOCX wording (approved choice). Core value names
 * follow plan.md / PPTX; their one-line descriptions come from the closest
 * DOCX value.
 */
import {
  BadgeCheck,
  CalendarClock,
  Flag,
  Gem,
  Handshake,
  HeartHandshake,
  Layers,
  ListChecks,
  Map as MapIcon,
  MapPinned,
  MessageSquareText,
  ScanSearch,
  Search,
  ShieldCheck,
  Sprout,
  Target,
  UserRoundCheck,
  Users,
} from 'lucide-react'

export const vision =
  'To become a trusted talent partner recognised for connecting capable professionals with organisations where they can contribute and grow.'

export const mission =
  'To make hiring more focused, responsive and people-centred through clear requirements, relevant sourcing, thoughtful screening and consistent coordination.'

export const intro =
  'PeopleFirst Talent Partners connects organisations with relevant talent and helps professionals discover meaningful career opportunities. Our approach combines role-specific recruitment, structured coordination and a commitment to professional relationships.'

export const foundation =
  'Founded by Tanuja Joshi and Namita Gupta, the consultancy draws on their hands-on experience in recruitment consultancy environments, including lateral and bulk hiring, end-to-end recruitment, client and candidate management, and business development.'

export const foundersNote =
  'Tanuja Joshi and Namita Gupta bring complementary recruitment consultancy experience and a shared commitment to building a responsive, relationship-led talent business.'

export const values = [
  {
    name: 'People First',
    icon: HeartHandshake,
    text: 'Respect the time, aspirations and needs of employers and candidates.',
  },
  {
    name: 'Trust & Transparency',
    icon: ShieldCheck,
    text: 'Communicate clearly and set realistic expectations.',
  },
  {
    name: 'Commitment',
    icon: Target,
    text: 'Take ownership of agreed deliverables and follow-ups.',
  },
  {
    name: 'Quality',
    icon: Gem,
    text: 'Prioritise relevance and suitability over profile volume.',
  },
  {
    name: 'Partnership',
    icon: Handshake,
    text: 'Build lasting relationships through collaboration.',
  },
  {
    name: 'Growth',
    icon: Sprout,
    text: 'Refine recruitment practices through feedback and learning.',
  },
]

export const process = [
  { step: '01', title: 'Discover', icon: Search, text: 'Understand role, skills, location, compensation, urgency and selection criteria.' },
  { step: '02', title: 'Plan', icon: MapIcon, text: 'Agree sourcing channels, priorities, milestones and communication cadence.' },
  { step: '03', title: 'Source', icon: Users, text: 'Identify relevant candidates and build a role-specific pipeline.' },
  { step: '04', title: 'Screen', icon: ScanSearch, text: 'Discuss experience, interest, availability and role fit.' },
  { step: '05', title: 'Shortlist', icon: ListChecks, text: 'Share relevant profiles and available screening notes.' },
  { step: '06', title: 'Coordinate', icon: CalendarClock, text: 'Schedule interviews and follow up on feedback.' },
  { step: '07', title: 'Select', icon: BadgeCheck, text: 'Support offer-stage communication as agreed with the employer.' },
  { step: '08', title: 'Join', icon: Flag, text: 'Maintain follow-up through the agreed joining stage.' },
]

export const whyChoose = [
  {
    title: 'Founder-Led Expertise',
    icon: UserRoundCheck,
    text: 'Practical recruitment consultancy experience across the hiring lifecycle.',
  },
  {
    title: 'Flexible Delivery',
    icon: Layers,
    text: 'Support for individual roles and multi-vacancy requirements.',
  },
  {
    title: 'Wider Reach',
    icon: MapPinned,
    text: 'A pan-India sourcing approach, subject to assignment scope.',
  },
  {
    title: 'Clear Communication',
    icon: MessageSquareText,
    text: 'Defined coordination, updates and expectations.',
  },
  {
    title: 'Human Approach',
    icon: HeartHandshake,
    text: 'Respectful engagement with both employers and candidates.',
  },
]

/** PPTX slide 7: "Two audiences. One people-first approach." */
export const employerSupport = [
  'Understand business and manpower requirements',
  'Identify and source suitable talent',
  'Screen and shortlist candidate profiles',
  'Coordinate interviews and selection',
  'Support offer and joining follow-up',
  'Develop ongoing recruitment partnerships',
]

export const candidateSupport = [
  'Understand your professional background and preferences',
  'Connect you with relevant opportunities',
  'Coordinate interviews with prospective employers',
  'Share updates during the recruitment process',
  'Support the selection and joining stages',
  'Encourage meaningful career connections',
]

/** DOCX "05 / Partnership" */
export const employerExchange = {
  share: 'Job description, vacancies, location, compensation range and hiring timeline.',
  expect: 'Agreed sourcing, screening, profile submission and interview coordination.',
}

export const candidateExchange = {
  share: 'Your experience, preferred roles, location and availability. No resume needed now: if your profile matches a suitable opportunity, we will ask for it by email.',
  expect: 'Relevant opportunity communication and interview coordination when a potential match exists.',
}

/** DOCX "Proposed reporting and quality practices" */
export const qualityPractices = [
  'Agree a progress reporting cadence',
  'Track shortlisted profiles and interview stages',
  'Flag bottlenecks early',
  'Use client feedback to refine searches',
  'Share candidate information only for agreed recruitment purposes',
]

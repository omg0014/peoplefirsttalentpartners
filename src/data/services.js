/**
 * Recruitment services.
 * Source: Company Profile (DOCX) "02 / Solutions" and Brand & Website
 * Proposal (PPTX) slide 5 "Recruitment services". Where both documents
 * describe the same service, `summary` and `detail` carry each wording.
 * Do not add services here that the company has not confirmed.
 *
 * "Maritime, shipping & crewing" was supplied directly by PeopleFirst
 * (December 2026) and is not in the DOCX/PPTX.
 */
import {
  ArrowRightLeft,
  BriefcaseBusiness,
  CalendarCheck,
  Handshake,
  MessagesSquare,
  Ship,
  TrendingUp,
  UserSearch,
  UsersRound,
  Workflow,
} from 'lucide-react'
import { images } from './images'

export const services = [
  {
    id: 'end-to-end-recruitment',
    title: 'End-to-end recruitment',
    icon: Workflow,
    summary: 'From requirement discovery and sourcing to selection and joining coordination.',
    detail:
      'Requirement understanding, sourcing, screening, shortlisting, interview coordination and joining follow-up, managed as one connected journey.',
    includes: [
      'Requirement understanding',
      'Sourcing and screening',
      'Shortlisting',
      'Interview coordination',
      'Joining follow-up',
    ],
    image: images.teamWhiteboard,
  },
  {
    id: 'permanent-staffing',
    title: 'Permanent staffing',
    icon: BriefcaseBusiness,
    summary: 'Role-aligned sourcing and screening for long-term employment requirements.',
    detail:
      'Support to identify suitable professionals for permanent roles across functions and experience levels.',
    includes: [
      'Permanent roles across functions',
      'Role-aligned sourcing',
      'Screening for long-term fit',
    ],
    image: images.consultation,
  },
  {
    id: 'bulk-hiring',
    title: 'Bulk hiring',
    icon: UsersRound,
    summary: 'Structured candidate pipelines and coordination for multiple vacancies and hiring drives.',
    detail: 'Structured sourcing and coordination for multiple vacancies and high-volume requirements.',
    includes: ['Multiple vacancies', 'Hiring drives', 'Structured candidate pipelines'],
    image: images.presentation,
  },
  {
    id: 'mid-senior-hiring',
    title: 'Mid & senior-level hiring',
    icon: TrendingUp,
    summary: 'Search and shortlisting for specialist, supervisory, managerial and senior positions.',
    detail:
      'Focused search and shortlisting for roles where experience, leadership and specialist knowledge matter most.',
    includes: ['Specialist roles', 'Supervisory and managerial roles', 'Senior positions'],
    image: images.employersBuilding,
  },
  {
    id: 'talent-sourcing-screening',
    title: 'Talent sourcing & screening',
    icon: UserSearch,
    summary: 'Profile identification, preliminary evaluation and relevant shortlist preparation.',
    detail: 'Candidate pipeline development and evaluation against role requirements.',
    includes: [
      'Profile identification',
      'Preliminary evaluation',
      'Evaluation against role requirements',
      'Relevant shortlist preparation',
    ],
    image: images.resume,
  },
  {
    id: 'recruitment-coordination',
    title: 'Recruitment coordination',
    icon: MessagesSquare,
    summary: 'Communication and coordination between clients and candidates through the hiring process.',
    detail:
      'A single point of coordination that keeps employers and candidates informed at every agreed stage.',
    includes: [
      'Client and candidate communication',
      'Updates during the process',
      'Coordination at agreed stages',
    ],
    image: images.meetingNotes,
  },
  {
    id: 'lateral-hiring',
    title: 'Lateral hiring',
    icon: ArrowRightLeft,
    summary: 'Targeted searches for experienced professionals across functions and seniority levels.',
    detail:
      'Searches built around the experience, skills and seniority a role needs, for organisations hiring experienced professionals.',
    includes: ['Experienced professionals', 'Targeted searches', 'Across functions and seniority levels'],
    image: images.teamCollab,
  },
  {
    id: 'interview-offer-coordination',
    title: 'Interview & offer coordination',
    icon: CalendarCheck,
    summary: 'Scheduling, feedback follow-up, selection communication and joining support.',
    detail:
      'Interview scheduling and feedback follow-up, with offer-stage communication supported as agreed with the employer.',
    includes: ['Interview scheduling', 'Feedback follow-up', 'Selection communication', 'Joining support'],
    image: images.documentsReview,
  },
  {
    id: 'recruitment-partnerships',
    title: 'Recruitment partnerships',
    icon: Handshake,
    summary:
      'Collaborative planning with HR teams and hiring managers to understand recurring hiring needs.',
    detail:
      'An ongoing working relationship for organisations with recurring requirements, built on shared planning and regular communication.',
    includes: [
      'Planning with HR teams',
      'Working with hiring managers',
      'Recurring hiring needs',
    ],
    image: images.handshake,
  },
  {
    id: 'maritime-shipping-crewing',
    title: 'Maritime, shipping & crewing',
    icon: Ship,
    summary:
      'Specialised crewing, manning and seafarer recruitment support for shipping and maritime organisations.',
    detail:
      'Alongside our core recruitment services, we provide specialised maritime and shipping support, from ship crewing and manning solutions to seafarer recruitment, placement, crew documentation and the coordination of marine personnel.',
    includes: [
      'Ship crewing',
      'Manning solutions',
      'Seafarer recruitment & placement',
      'Crew documentation',
      'Marine personnel coordination',
      'Associated maritime support services',
    ],
    image: images.maritimeCrew,
  },
]

/** Engagement models (DOCX): presented as possibilities, not commitments. */
export const engagementModels = [
  'Role-based recruitment',
  'Multi-vacancy hiring projects',
  'Ongoing recruitment support',
]

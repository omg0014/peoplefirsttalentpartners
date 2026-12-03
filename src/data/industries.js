/**
 * Industries and functions.
 * Industry names follow plan.md (which matches PPTX slide 6). `scope` is the
 * broader wording from the Company Profile (DOCX) "04 / Coverage" where it
 * exists. "Education & Training" appears only in the PPTX; the DOCX does not
 * list it. Both documents say coverage is confirmed per engagement.
 * "Maritime & Shipping" was supplied directly by PeopleFirst (December 2026).
 */
import {
  Anchor,
  ConciergeBell,
  Cpu,
  Factory,
  GraduationCap,
  HardHat,
  HeartPulse,
  Landmark,
  ShoppingBag,
  Truck,
  Megaphone,
  ClipboardList,
  Headset,
  Settings2,
  Wrench,
} from 'lucide-react'
import { industryImages } from './images'

export const industries = [
  {
    id: 'manufacturing-engineering',
    name: 'Manufacturing & Engineering',
    scope: 'Manufacturing, Engineering & Industrial Operations',
    icon: Factory,
    image: industryImages.manufacturing,
  },
  {
    id: 'information-technology',
    name: 'Information Technology & IT Services',
    scope: 'IT & IT-Enabled Services',
    icon: Cpu,
    image: industryImages.it,
  },
  {
    id: 'bfsi',
    name: 'Banking, Financial Services & Insurance',
    scope: 'BFSI',
    icon: Landmark,
    image: industryImages.bfsi,
  },
  {
    id: 'healthcare-pharma',
    name: 'Healthcare & Pharmaceuticals',
    scope: 'Healthcare & Pharmaceuticals',
    icon: HeartPulse,
    image: industryImages.healthcare,
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    scope: 'Retail, E-commerce & Consumer Businesses',
    icon: ShoppingBag,
    image: industryImages.retail,
  },
  {
    id: 'logistics-supply-chain',
    name: 'Logistics & Supply Chain',
    scope: 'Logistics, Supply Chain & Warehousing',
    icon: Truck,
    image: industryImages.logistics,
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    scope: 'Hospitality, Travel & Facilities',
    icon: ConciergeBell,
    image: industryImages.hospitality,
  },
  {
    id: 'education-training',
    name: 'Education & Training',
    scope: 'Education & Training',
    icon: GraduationCap,
    image: industryImages.education,
  },
  {
    id: 'construction-infrastructure',
    name: 'Construction & Infrastructure',
    scope: 'Construction & Infrastructure',
    icon: HardHat,
    image: industryImages.construction,
  },
  {
    id: 'maritime-shipping',
    name: 'Maritime & Shipping',
    scope: 'Ship Crewing, Manning & Seafarer Recruitment',
    icon: Anchor,
    image: industryImages.maritime,
  },
]

/** "Functions we aim to support" (DOCX). */
export const functions = [
  { name: 'Sales & Marketing', icon: Megaphone },
  { name: 'HR & Administration', icon: ClipboardList },
  { name: 'Customer Service', icon: Headset },
  { name: 'Business Operations', icon: Settings2 },
  { name: 'Technical & Specialist Roles', icon: Wrench, note: 'Subject to confirmed capability' },
]

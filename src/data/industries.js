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
    scope: 'Manufacturing, engineering & industrial operations',
    icon: Factory,
    image: industryImages.manufacturing,
  },
  {
    id: 'information-technology',
    name: 'Information Technology & IT Services',
    scope: 'IT & IT-enabled services',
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
    scope: 'Healthcare & pharmaceuticals',
    icon: HeartPulse,
    image: industryImages.healthcare,
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    scope: 'Retail, e-commerce & consumer businesses',
    icon: ShoppingBag,
    image: industryImages.retail,
  },
  {
    id: 'logistics-supply-chain',
    name: 'Logistics & Supply Chain',
    scope: 'Logistics, supply chain & warehousing',
    icon: Truck,
    image: industryImages.logistics,
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    scope: 'Hospitality, travel & facilities',
    icon: ConciergeBell,
    image: industryImages.hospitality,
  },
  {
    id: 'education-training',
    name: 'Education & Training',
    scope: 'Education & training',
    icon: GraduationCap,
    image: industryImages.education,
  },
  {
    id: 'construction-infrastructure',
    name: 'Construction & Infrastructure',
    scope: 'Construction & infrastructure',
    icon: HardHat,
    image: industryImages.construction,
  },
  {
    id: 'maritime-shipping',
    name: 'Maritime & Shipping',
    scope: 'Ship crewing, manning & seafarer recruitment',
    icon: Anchor,
    image: industryImages.maritime,
  },
]

/** "Functions we aim to support" (DOCX). */
export const functions = [
  { name: 'Sales & marketing', icon: Megaphone },
  { name: 'HR & administration', icon: ClipboardList },
  { name: 'Customer service', icon: Headset },
  { name: 'Business operations', icon: Settings2 },
  { name: 'Technical & specialist roles', icon: Wrench, note: 'Subject to confirmed capability' },
]

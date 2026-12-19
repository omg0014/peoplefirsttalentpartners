/**
 * Central site configuration.
 *
 * Contact details are intentionally `null` until PeopleFirst confirms them.
 * Any `null` value renders as a visible "To be confirmed" placeholder on the
 * Contact page and is hidden everywhere else (top bar, footer), so nothing
 * unverified is published as fact. Fill these in to make them appear.
 */
export const site = {
  name: 'PeopleFirst Talent Partners',
  shortName: 'PeopleFirst',
  url: 'https://www.peoplefirsttalentpartners.com', // live domain (Dec 2026); used for canonical links and sharing previews
  tagline: 'Connecting Talent. Creating Futures.',
  brandLine: 'People First. Partnerships Always.',
  description:
    'A people-centred recruitment and talent acquisition consultancy with a pan-India hiring approach.',
  founders: [
    { name: 'Tanuja Joshi', title: 'Founder' },
    { name: 'Namita Gupta', title: 'Co-Founder' },
  ],

  contact: {
    email: 'peoplefirsttalentpartners@gmail.com', // confirmed by PeopleFirst (Dec 2026)
    phones: ['+91 88286 18619', '+91 98677 54093'], // confirmed by PeopleFirst (Dec 2026); first is primary
    whatsapp: null, // international format without '+', e.g. '910000000000'
    address: null, // multi-line string once the office address is verified
    hours: null, // e.g. 'Monday to Saturday, 10:00–18:30 IST'
    mapEmbedUrl: null, // Google Maps embed URL once the address is verified
  },

  /**
   * EXAMPLE contact details shown in the top bar only, taken from the sample
   * homepage in the brand proposal (PPTX slide 9). They are NOT verified, so
   * they render as plain text (no mailto:/tel: links). Once real details are
   * set in `contact` above, the top bar uses those instead, as links.
   * (Phone numbers and email are now confirmed, so these examples are no longer shown.)
   */
  exampleContact: {
    email: 'hello@peoplefirsttalentpartners.com',
    phone: '+91 98765 43210',
  },

  // Social profiles. `href: null` shows the icon without a link (coming soon).
  // Add the verified profile URL to make the icon clickable.
  social: [
    { label: 'LinkedIn', icon: 'linkedin', href: null },
    { label: 'YouTube', icon: 'youtube', href: null },
  ],
}


export const footerNav = {
  company: [
    { label: 'About Us', to: '/about' },
    { label: 'Our Services', to: '/services' },
    { label: 'Industries We Serve', to: '/industries' },
    { label: 'Contact Us', to: '/contact' },
  ],
  pathways: [
    { label: 'For Employers', to: '/employers' },
    { label: 'Hiring Enquiry', to: '/employers#enquiry' },
    { label: 'For Candidates', to: '/candidates' },
    { label: 'Submit Your Resume', to: '/candidates#apply' },
  ],
  help: [
    { label: 'FAQs', to: '/faqs' },
    { label: 'Privacy Policy (Draft)', to: '/privacy' },
  ],
}

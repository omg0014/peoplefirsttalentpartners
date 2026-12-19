# PeopleFirst Talent Partners — Website (Frontend)

Marketing website for **PeopleFirst Talent Partners**: *Connecting Talent. Creating Futures.*

A React site with one small serverless function: the forms are emailed to the company Gmail (see **Form emails**). There is no database or file storage.

## Tech stack

React 19 · Vite 8 · Tailwind CSS 4 · React Router 7 · Framer Motion · Lucide icons · React Hook Form

## Run locally

Requires Node.js 20.19+ (or 22.12+).

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # outputs static files to dist/
npm run preview    # serves dist/ at http://localhost:4173
npm run lint       # oxlint
```

## Deploy

`dist/` is a static single-page app. Any static host works, as long as unknown paths fall back to `index.html` (so `/about` etc. load correctly on refresh).

| Host | What to do |
| --- | --- |
| **Netlify** | Build command `npm run build`, publish directory `dist`. `public/_redirects` already handles the SPA fallback. |
| **Vercel** | Framework preset "Vite". `vercel.json` already handles the SPA fallback. |
| **Cloudflare Pages** | Build `npm run build`, output `dist`. `_redirects` is supported. |
| **Apache / Nginx / cPanel** | Upload `dist/` contents and add a rewrite of all unknown paths to `/index.html`. |

## Project structure

```
src/
  assets/            logo, logo mark, photography (WebP)
  config/site.js     company name, contact details, navigation  ← edit contact info here
  data/              all page content (services, industries, values, process, FAQs, images)
  components/
    common/          Button, SectionHeading, Reveal, PageHero, Logo, Seo, Tbc, Accordion…
    layout/          TopBar, Header (with mobile drawer), Footer, Layout
    sections/        homepage sections (hero, services, audiences, industries, process…)
    cards/           ServiceCard, IndustryCard, ValueCard
    forms/           field kit, Employer/Candidate/Contact forms, status panels
  services/
    forms.js         sends forms to /api/submit
    validation.js    shared validation rules
  hooks/             useFormSubmission
  pages/             Home, About, Services, Industries, Employers, Candidates, Contact, Privacy, Faqs, NotFound
  routes/            AppRoutes (inner pages are code-split)
  styles/index.css   design tokens (brand colours, fonts, shadows)
```

## Common edits

- **Contact details:** fill in `src/config/site.js` → `contact`. Phone numbers go in `phones` (a list; the first is the primary number, and the top bar shows the second only on wide screens). Any value left `null` shows as "To be confirmed" on the Contact page and is hidden elsewhere. Adding `whatsapp` shows a WhatsApp button; adding `address` and `mapEmbedUrl` shows the map. Social links go in `social`.
- **Content:** edit the files in `src/data/`. Every page reads from these.
- **Photos:** replace files in `src/assets/images/` (keep the same names), or change the imports in `src/data/images.js`.
- **Founder profiles:** names and titles are in `src/config/site.js` → `founders`; the cards are in `src/components/sections/FoundersSection.jsx` (monograms with "Profile Pending Approval" until biographies and photos arrive).

## Form emails

All three forms (contact, hiring enquiry, candidate details) post to `/api/submit` (`api/submit.js`, a Vercel function). It checks the fields again on the server and emails the submission to the company Gmail through Gmail SMTP. Candidates do not upload resumes; the team asks for them by email (the candidate form therefore requires an email address). Nothing is stored on a server. Replying to the email answers the sender directly when they gave an email address.

- **Settings (Vercel → Project → Settings → Environment Variables):** `GMAIL_USER` (the Gmail address) and `GMAIL_APP_PASSWORD` (a 16-character Google App Password; needs 2-Step Verification on that Google account). Optional `FORMS_TO` sends to a different inbox. Redeploy after changing them. Never commit them.
- **Testing locally:** put the same two values in `.env.local` (git-ignored), then `npm run dev`. A small plugin in `vite.config.js` runs the function locally.
- **Limits:** Gmail allows about 500 emails a day.
- **Spam:** a hidden "website" field catches simple bots; their submissions are dropped silently.
- If the settings are missing or Gmail rejects the login, the form says plainly that it was **not sent** and shows the email and phone number instead.

## Brand system

| Token | Hex | Use |
| --- | --- | --- |
| `navy` | #142B49 | Primary text, dark sections, primary buttons |
| `teal` | #159A91 | Accents, icons, decorative |
| `gold` | #C6A15B | Accents on navy, gold CTA buttons (navy text) |
| `mist` | #F4F6F8 | Alternating section backgrounds |
| white | #FFFFFF | Base |
| `teal-700` / `gold-700` | #0F7C74 / #8A6A2C | Darker shades of the brand hues, used **only** where small text or button fills need WCAG AA contrast on white |

Headings use Montserrat and body text uses Inter (Google Fonts). Animations respect the user's reduced-motion setting.

## Sources and decisions

Content comes from `PeopleFirst_Enhanced_Company_Profile.docx` (DOCX) and `PeopleFirst_Talent_Partners_Brand_and_Website_Proposal.pptx` (PPTX), following `plan.md`. Where the sources differ:

| Topic | DOCX | PPTX / plan.md | Used on site |
| --- | --- | --- | --- |
| Hero headline | "The right talent. The right opportunities." | "The Right People. The Right Opportunities. A Stronger Future." | plan.md / PPTX |
| Hero supporting line | — | PPTX: "…move forward in their careers"; plan.md: "…achieve their career goals" | plan.md |
| Vision & mission | DOCX wording | Different PPTX wording | **DOCX** (approved) |
| Core values | Integrity, Accountability, Continuous improvement (+ People first, Quality, Partnership) | Trust & Transparency, Commitment, Growth (+ same three) | plan.md names with the closest DOCX descriptions (approved) |
| Services | Lateral hiring, Interview & offer coordination, Recruitment partnerships | Mid & senior-level hiring, Recruitment coordination | All 9, per plan.md |
| Industries | 8 sectors, no Education | 9 sectors incl. Education & Training | plan.md's 9; DOCX's broader wording shown as the sector scope |
| Sales & Marketing, HR & Admin, Customer Service | Listed as *functions* | Listed as *industries* | Shown as functions (Industries page) |
| Contact details | None | Mockup image only (+91 98765 43210, looks like a dummy) | Placeholders (approved) |

## Needs company approval before launch

1. **Contact details:** phone numbers (+91 88286 18619 and +91 98677 54093) and email (peoplefirsttalentpartners@gmail.com) are confirmed, Dec 2026. Still needed: office address, business hours, WhatsApp number, social profiles, map location.
2. **Founder profiles:** titles set as Tanuja Joshi (Founder) and Namita Gupta (Co-Founder), Dec 2026. Still needed: biographies and photographs.
3. **Business identity:** registered legal name and establishment date (the documents say "Proposed establishment: 2026"; the site makes no "established" claim).
4. **Industry coverage:** confirm the 10 sectors (including *Maritime & Shipping*), especially *Education & Training* (PPTX only) and the scope of *Hospitality* (DOCX says "Hospitality, travel & facilities").
5. **Service scope:** confirm all 10 services, seniority levels and locations offered at launch. *Maritime, shipping & crewing* (ship crewing, manning, seafarer recruitment and placement, crew documentation, marine personnel coordination) was supplied by PeopleFirst in December 2026 and lightly edited for the site; please check the wording. It appears as a normal service and industry alongside the others.
6. **Privacy policy:** the page is a structured **draft** with "To be confirmed" items (consent, retention, sharing, security, rights, privacy contact).
7. **FAQ answers:** drafted only from the documents; they need sign-off.
8. **Proposal copy used on the homepage:** "Your Trusted Recruitment Partner", the About paragraph, "Growth Together", "Long-Term Partnerships" and the "Quality Talent · Business Growth · Lasting Partnerships" band come from the sample homepage in the PPTX (slide 9). Please confirm the company is comfortable presenting them as final.
9. **Copy written for the site:** a few headings and connecting sentences (e.g. "Hiring is about people before it is about positions.", the candidate journey steps). None of them claim facts, but they should be approved.
10. **Photography:** free-licence Unsplash images as placeholders (the maritime photos were chosen without visible shipping-line logos); replace with approved or brand photography if available.
11. **Commercial terms:** none shown (the site says terms are agreed per engagement).
12. **Form handling:** forms are emailed to the company Gmail (Dec 2026); resumes are requested by email afterwards. Retention and deletion of those emails, and the privacy policy that describes them, still need to be agreed.
13. **Credibility assets:** no client logos, testimonials or placement statistics are shown; add them only when verified and authorised.

export const site = {
  name: 'Vaultbridge Cap',
  domain: 'vaultbridgecap.com',
  url: 'https://vaultbridgecap.com',
  tagline: 'Fund growth without giving up more of the company.',
  description:
    'Vaultbridge Cap arranges and negotiates venture and growth debt facilities for growth-stage B2B companies, so they can extend runway or fund expansion without another dilutive equity round.',
  email: 'hello@vaultbridgecap.com',
} as const;

export const nav = [
  { href: '#approach', label: 'Why Debt' },
  { href: '#fit', label: 'Who We Work With' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
] as const;

export const hero = {
  eyebrow: 'Growth & Venture Debt Advisory for B2B Companies',
  body: 'We arrange and negotiate debt facilities, term loans, and credit lines for growth-stage B2B companies, matched to the right lender for your stage, not whichever one answers first.',
  ctaPrimary: { label: 'Start a Confidential Conversation', href: '#contact' },
  ctaSecondary: { label: 'See How Facilities Are Structured', href: '#process' },
  stats: [
    { value: '$150M+', label: 'in facilities arranged for clients' },
    { value: '18+', label: 'active lender relationships' },
    { value: '4–6 wks', label: 'average time to term sheet' },
  ],
} as const;

export const valueAdd = [
  {
    title: 'Non-dilutive capital',
    body: 'Debt financing extends your runway or funds growth without handing over more of the cap table, or re-pricing your last equity round.',
  },
  {
    title: 'We negotiate, you don’t learn lender jargon',
    body: 'Covenants, warrants, and prepayment terms are negotiated by people who read these term sheets every week, so you don’t sign something you’ll regret at your next raise.',
  },
  {
    title: 'Matched to the right lender',
    body: 'We work across venture debt funds, banks, and specialty lenders, and bring you to the ones whose underwriting actually fits your stage and metrics.',
  },
  {
    title: 'Built for growth-stage, not seed or enterprise',
    body: 'We focus on companies past initial traction but before they qualify for conventional bank credit, where most generic advisors don’t specialize.',
  },
] as const;

export const fit = {
  heading: 'Who We Work With',
  intro: 'We take on a limited number of mandates at a time. A strong fit usually looks like this:',
  items: [
    'B2B SaaS or tech-enabled company with $2M+ ARR',
    'At least one prior institutional equity round raised',
    '20%+ year-over-year revenue growth',
    '12+ months of runway, seeking to extend it, not rescue it',
    'Based in the US or Canada',
  ],
} as const;

export const process = {
  heading: 'How a Facility Comes Together',
  steps: [
    { step: '01', title: 'Readiness Assessment', body: 'We review your financials, cap table, and growth metrics to see what a lender will actually underwrite today.' },
    { step: '02', title: 'Lender Matching', body: 'We identify the specific lenders whose check size, sector focus, and structure preferences fit your company.' },
    { step: '03', title: 'Term Sheet Negotiation', body: 'We run a competitive process across multiple lenders and negotiate rate, covenants, and warrant coverage on your behalf.' },
    { step: '04', title: 'Diligence', body: 'We manage the lender’s diligence requests directly, so your team stays focused on running the business.' },
    { step: '05', title: 'Close & Draw', body: 'We see the facility through to close, and stay available as a resource for future draws or renewals.' },
  ],
} as const;

export const contact = {
  heading: 'Start a Confidential Conversation',
  body: 'There is no obligation and no fee to talk. Most founders start by asking what size facility their metrics could actually support.',
  email: site.email,
  formNote: 'We personally review every inquiry, usually within one business day.',
} as const;

/**
 * ─────────────────────────────────────────────────────────────
 *  HOMEPAGE CONTENT — single source of truth
 *  PRODUCTION CHECK: replace every flagged value with the
 *  exact approved content from spartagconsultancy.com before launch.
 * ─────────────────────────────────────────────────────────────
 */

export type ServiceItem = {
  label: string;
  short: string;      // dropdown one-liner
  description: string; // card copy
  icon: 'company' | 'freezone' | 'mainland' | 'offshore' | 'banking' | 'pro';
  href: string;
};

export const SERVICES: ServiceItem[] = [
  {
    label: 'Company Formation',
    short: 'End-to-end UAE company formation.',
    description: 'From structure selection to issued license — complete company formation across the UAE.',
    icon: 'company',
    href: '/services/company-formation',
  },
  {
    label: 'Free Zone Setup',
    short: 'Establish in the right free zone.',
    description: 'Free zone establishment matched to your industry, ownership structure and tax position.',
    icon: 'freezone',
    href: '/services/free-zone-setup',
  },
  {
    label: 'Mainland Setup',
    short: 'Trade directly in the UAE market.',
    description: 'Mainland company formation and trade licensing to operate anywhere in the UAE.',
    icon: 'mainland',
    href: '/services/mainland-setup',
  },
  {
    label: 'Offshore Formation',
    short: 'International structuring & holding.',
    description: 'Offshore formation in UAE centres for asset holding, invoicing and international structuring.',
    icon: 'offshore',
    href: '/services/offshore-formation',
  },
  {
    label: 'Corporate Banking',
    short: 'Bank account opening support.',
    description: 'Corporate bank account opening support with the banks suited to your profile and activity.',
    icon: 'banking',
    href: '/services/corporate-banking',
  },
  {
    label: 'PRO Services',
    short: 'Visas, IDs and government dealings.',
    description: 'Visas, Emirates ID, labour and government dealings managed end-to-end.',
    icon: 'pro',
    href: '/services/pro-services',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'One dedicated advisor',
    body: 'A single point of contact from the first call to the issued license — no handovers, no repeating your story.',
  },
  {
    title: 'Structure-first advice',
    body: 'We map free zone, mainland and offshore options against your actual trade before a package is ever quoted.',
  },
  {
    title: 'Transparent, fixed fees',
    body: 'The package you approve is the price you pay. Costs are confirmed before anything is filed.',
  },
  {
    title: 'Support after the license',
    body: 'Visas, banking, renewals and PRO dealings — the team you set up with stays with you after day one.',
  },
];

export type Pack = {
  name: string;
  tagline: string;
  /** PRODUCTION: replace with the exact live prices and inclusions. Do not alter. */
  priceAED: string;
  priceNote: string;
  inclusions: string[];
  featured?: boolean;
};

export const PACKAGES: Pack[] = [
  {
    name: 'Basic',
    tagline: 'The essentials for a new UAE presence.',
    priceAED: '3,900',   // TODO: verify against live site
    priceNote: 'per establishment',
    inclusions: [
      'Free zone company formation',
      'Trade license',
      '2 visa allocations',
      '1-year PRO support',
      'Post-incorporation guidance',
    ],
  },
  {
    name: 'Standard',
    tagline: 'Formation plus banking and visas.',
    priceAED: '7,500',   // TODO: verify against live site
    priceNote: 'per establishment',
    inclusions: [
      'Free zone company formation',
      '3 visa allocations',
      'Bank account opening support',
      'Trade name & activity setup',
      '2-year PRO support',
    ],
  },
  {
    name: 'Premium',
    tagline: 'Full setup for established groups.',
    priceAED: '14,900',  // TODO: verify against live site
    priceNote: 'per establishment',
    inclusions: [
      'Mainland or premium free zone setup',
      '5 visa allocations',
      'Corporate banking coordination',
      'Corporate registration',
      '3-year PRO & government liaison',
    ],
    featured: true,
  },
  {
    name: 'Corporate',
    tagline: 'Multi-entity, multi-activity structures.',
    priceAED: '29,500',  // TODO: verify against live site
    priceNote: 'per structure',
    inclusions: [
      'Multi-entity / multi-activity setup',
      'Dedicated PRO team',
      'Priority banking introductions',
      '3-year compliance & renewals',
      'Corporate office solutions',
    ],
  },
];

export const PROCESS = [
  {
    title: 'Consultation',
    body: 'We review your activities, ownership, location needs and budget to identify the jurisdiction that actually fits.',
  },
  {
    title: 'Jurisdiction',
    body: 'You receive a clear proposal — entities, activities, visas, banking path and cost — before anything is filed.',
  },
  {
    title: 'Licensing',
    body: 'We prepare and file applications, follow up with the authorities and coordinate banking until your license is issued.',
  },
  {
    title: 'Banking',
    body: 'Corporate bank account opening support with the banks suited to your profile and activity.',
  },
  {
    title: 'Visa',
    body: 'Visas, Emirates IDs, renewals and PRO dealings — a familiar team when you need one.',
  },
];

export const PROCESS_SCOPE_NOTE =
  'Sparta G prepares, files and follows up your applications. Final approvals and issuance rest with the relevant UAE government departments and free zone authorities, and timelines depend on those entities.';

export const JURISDICTIONS = ['DMCC', 'IFZA', 'DIFC', 'ADGM', 'Meydan', 'RAKEZ'];

// Sample testimonials: replace with verified client details before publishing.
export const TESTIMONIALS = [
  {
    quote:
      'Sparta G walked our group from the first meeting to a licensed Dubai entity in weeks. One point of contact, zero surprises.',
    name: 'Nadia M.',
    role: 'Group Director',
    company: 'Regional headquarters',
    country: 'United Arab Emirates',
  },
  {
    quote:
      'Their team identified the right free zone for our activity and handled every government step. We finally understood the process.',
    name: 'Omar K.',
    role: 'Founder & CEO',
    company: 'Technology company',
    country: 'United Arab Emirates',
  },
  {
    quote:
      'Visas, Emirates ID, banking — after the license, Sparta G kept working until everything was in place.',
    name: 'Daniel R.',
    role: 'Managing Partner',
    company: 'Professional services firm',
    country: 'United Arab Emirates',
  },
];

export type BlogPost = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publishedAt: string; // ISO
  readTime: string;
  image: string;
  imageAlt: string;
};

/**
 * Review-stage fallback only. In production these three posts are
 * fetched from Sanity CMS (see lib/blog.ts).
 */
export const BLOG_FALLBACKS: BlogPost[] = [
  {
    title: 'Choosing Your UAE Jurisdiction: Free Zone vs. Mainland',
    slug: 'uae-jurisdiction-guide',
    excerpt:
      'Ownership, tax, market access and banking — how the two structures differ, and the questions that decide which one fits your business.',
    category: 'Guides',
    publishedAt: '2025-01-14',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Dubai city skyline at dusk',
  },
  {
    title: 'Corporate Bank Accounts in Dubai: What to Expect',
    slug: 'corporate-banking-dubai',
    excerpt:
      'The documents banks actually look at, realistic timelines, and how a structured company file speeds up account opening.',
    category: 'Banking',
    publishedAt: '2025-01-02',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Modern Dubai financial district architecture',
  },
  {
    title: 'PRO Essentials: Visas, Emirates ID and Renewals',
    slug: 'pro-essentials',
    excerpt:
      'A plain-language map of the government services every UAE company deals with — and what happens if a renewal is missed.',
    category: 'Compliance',
    publishedAt: '2024-12-18',
    readTime: '4 min',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Business meeting in a Dubai office',
  },
];

export const CONTACT = {
  /** PRODUCTION: verify all contact details. */
  address: 'Business Bay, Dubai, United Arab Emirates',
  phone: '+971 4 000 0000',
  phoneHref: 'tel:+97140000000',
  email: 'info@spartagconsultancy.com',
};

export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' as const },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' as const },
  { label: 'X', href: 'https://x.com/', icon: 'x' as const },
];
/**
 * ─────────────────────────────────────────────────────────────
 *  HOMEPAGE CONTENT — single source of truth
 *  PRODUCTION CHECK: replace every flagged value with the
 *  exact approved content from spartagconsultancy.com before launch.
 * ─────────────────────────────────────────────────────────────
 */

export { SERVICES } from '@/content/services';
export type { ServiceItem } from '@/content/services';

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

// SAMPLE COPY: REPLACE WITH CLIENT TEXT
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

// CONFIRM WITH CLIENT: verify these legacy testimonials are authorized for reuse.
export const TESTIMONIALS = [
  {
    quote:
      'I was dealing with Pradeep Gupta, and Sparta galaxy, they are prompt, and professional and, would recommend them, I am Happy with their service, especially in Offshore Ac Opening, it was a tedious task, but they handled it well.', // CONFIRM WITH CLIENT (testimonial approval)
    name: 'Mohit Joshy', // TODO: confirm with client (testimonial attribution)
    // TODO: no source text
    role: 'Group Director',
    // TODO: no source text
    company: 'Regional headquarters',
    country: 'India', // TODO: confirm with client (testimonial attribution)
  },
  {
    quote:
      'Very professional, knowledgeable, client-oriented, and mostly very friendly. I highly recommend Mr. Pradeep Gupta in my smooth and easy communication, nice meeting him!', // CONFIRM WITH CLIENT (testimonial approval)
    name: 'Igor Rastumkhanov', // TODO: confirm with client (testimonial attribution)
    // TODO: no source text
    role: 'Founder & CEO',
    // TODO: no source text
    company: 'Technology company',
    country: 'Dubai', // TODO: confirm with client (testimonial attribution)
  },
  {
    quote:
      "Professional. Pronto. Approachable. Delivers what's promised. Reasonable.\nMr. Pradeep Gupta @ Sparta galaxy is an excellent professional. He is easy to deal with, very friendly and approachable.", // CONFIRM WITH CLIENT (testimonial approval)
    name: 'Ankit Sethiya', // TODO: confirm with client (testimonial attribution)
    // TODO: no source text
    role: 'Managing Partner',
    // TODO: no source text
    company: 'Professional services firm',
    country: 'England', // TODO: confirm with client (testimonial attribution)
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

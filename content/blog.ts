// SAMPLE COPY: REPLACE WITH CLIENT TEXT
export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  category: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
};

export const BLOG_PAGE_CONTENT = {
  title: 'Insights and guides',
  subtitle: 'Sample articles on business setup considerations and practical planning in the UAE.',
  ctaEyebrow: 'Continue the conversation',
  ctaTitleBefore: 'Have a question about',
  ctaTitleAccent: 'your plans?',
  ctaBody: 'Contact the team to discuss the setup considerations relevant to your business.',
  ctaLabel: 'Contact our team',
} as const;

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'uae-jurisdiction-guide',
    title: 'Choosing a UAE Business Jurisdiction: Free Zone or Mainland?',
    excerpt: 'A practical overview of the questions that can help shape your jurisdiction research.',
    publishedAt: '2025-01-14',
    category: 'Guides',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Dubai skyline at dusk',
    sections: [
      {
        heading: 'Begin with the activity',
        paragraphs: [
          'Start by describing the work the business is expected to carry out and the customers it intends to serve. These details help frame which setup questions need to be checked.',
          'The activity, ownership plans and operating model can all affect which options are worth exploring. Requirements should be confirmed for the specific activity before an application is prepared.',
        ],
      },
      {
        heading: 'Compare the practical considerations',
        paragraphs: [
          'When comparing jurisdictions, consider how the business will operate, where it expects to engage with customers and what administrative support it may need.',
          'A useful comparison is based on the business’s own requirements rather than a general ranking. Keep a list of points that need confirmation and review them before deciding how to proceed.',
        ],
      },
    ],
  },
  {
    slug: 'corporate-banking-dubai',
    title: 'Preparing for a Corporate Bank Account Application',
    excerpt: 'A general guide to organizing business information before speaking with a bank.',
    publishedAt: '2025-01-02',
    category: 'Banking',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Modern buildings in Dubai',
    sections: [
      {
        heading: 'Organize a clear business profile',
        paragraphs: [
          'Banks review applications according to their own processes. A clear description of the business activity, ownership and expected operations can help make the application information easier to follow.',
          'Prepare the company documents and supporting information requested by the bank, and check that names and details are consistent across the materials.',
        ],
      },
      {
        heading: 'Expect bank-specific requests',
        paragraphs: [
          'Document requirements and review procedures vary between banks and applicants. The bank may request additional information as it assesses an application.',
          'A setup or advisory team can help with general preparation, but only the bank can confirm its requirements or make a decision on an account application.',
        ],
      },
    ],
  },
  {
    slug: 'pro-essentials',
    title: 'Understanding PRO and Administrative Support',
    excerpt: 'An introduction to the administrative coordination a business may consider after setup.',
    publishedAt: '2024-12-18',
    category: 'Business support',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'A contemporary business meeting space',
    sections: [
      {
        heading: 'What administrative coordination can cover',
        paragraphs: [
          'Businesses may need help organizing documents, coordinating submissions and keeping track of administrative requests. The relevant tasks depend on the business and the services it has agreed to use.',
          'It can be useful to clarify who is responsible for each task and what information needs to be provided before work begins.',
        ],
      },
      {
        heading: 'Keep requirements current',
        paragraphs: [
          'Administrative processes can vary according to the entity, activity and relevant authority. Confirm current requirements with the appropriate organization before taking action.',
          'A clear record of requests and completed steps can help the business keep its internal responsibilities visible.',
        ],
      },
    ],
  },
];

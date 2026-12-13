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
  title: 'Blogs',
  subtitle: 'Our Blogs',
  // TODO: no source text
  ctaEyebrow: 'Continue the conversation',
  // TODO: no source text
  ctaTitleBefore: 'Have a question about',
  // TODO: no source text
  ctaTitleAccent: 'your plans?',
  // TODO: no source text
  ctaBody: 'Contact the team to discuss the setup considerations relevant to your business.',
  // TODO: no source text
  ctaLabel: 'Contact our team',
} as const;

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'uae-jurisdiction-guide',
    title: 'A-z Guide Of Dubai Company Formation With Bank Account',
    excerpt: 'Sparta Galaxy Management Consultancy FZ LLC is a Trusted Name in Company Formation in Dubai.', // CONFIRM WITH CLIENT (company claim)
    publishedAt: '2024-07-17', // TODO: confirm with client (legacy publication date)
    // TODO: no source text
    category: 'Guides',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'A-z Guide Of Dubai Company Formation With Bank Account',
    sections: [
      {
        heading: 'A-z Guide Of Dubai Company Formation With Bank Account',
        paragraphs: [
          'Sparta Galaxy Management Consultancy FZ LLC is a Trusted Name in Company Formation in Dubai.', // CONFIRM WITH CLIENT (company claim)
          'Dubai is an evergreen business destination because of the ease of doing business that it offers and the forward-looking, investment-friendly policies that have been implemented by the UAE government to encourage all procedures related to Dubai company formation with bank account. According to new figures released by the Central Bank of the UAE, the country’s economic growth is likely to stage a complete recovery from the impact of the worldwide COVID-19 pandemic in 2022, with its real gross domestic product (GDP) registering an increase of 3.5 percent.', // TODO: confirm with client; CONFIRM WITH CLIENT (dated economic statistic and policy claims)
        ],
      },
      {
        // TODO: no source text
        heading: 'Compare the practical considerations',
        paragraphs: [
          'All those wanting to know how to set up a company in Dubai will feel further enthused with the recent amendments to UAE’s nationality laws which have done away with the need for companies to have Emirati shareholders.', // TODO: confirm with client; CONFIRM WITH CLIENT (nationality law claim)
          'Company formation in Dubai has been made a simpler and speedier process in the UAE’s various trade zones. Entrepreneurs can avail enormous business benefits and perks offered by Dubai, a popular choice among foreign investors for setting up their business. And, the reasons are not hard to seek -UAE laws allow flexible foreign ownership norms, tax savings, state-of-the-art business infrastructure, e-governance business ecosystem, royal lifestyle, and mushrooming business opportunities.', // CONFIRM WITH CLIENT (legal and tax claims)
        ],
      },
    ],
  },
  {
    slug: 'corporate-banking-dubai',
    title: 'How To Open Company Bank Account In Dubai',
    excerpt: 'How to open Company Bank Account in Dubai? If you are searching this question on google you have landed on right page.',
    publishedAt: '2024-07-17', // TODO: confirm with client (legacy publication date)
    // TODO: no source text
    category: 'Banking',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'How To Open Company Bank Account In Dubai',
    sections: [
      {
        heading: 'How To Open Company Bank Account In Dubai',
        paragraphs: [
          'How to open Company Bank Account in Dubai? If you are searching this question on google you have landed on right page. Here you will get all the information you need.',
          'Dubai, one of the leading investor-friendly business hubs in the world, has multiple attractions to offer such as a flourishing business environment, zero per cent tax rate, a strategic global location, a smooth and straight-forward incorporation procedure, transparent public policies, and a robust banking industry that provides a high level of privacy and conducive conditions for companies to operate. The UAE’s superb banking system is known for its outstanding hassle-free financial transactions and customer services. We present below a wealth of relevant information for all those who are curious to know How to Open a Company Bank Account in Dubai, besides an individual bank account', // CONFIRM WITH CLIENT (tax, incorporation, and banking claims)
        ],
      },
      {
        // TODO: no source text
        heading: 'Expect bank-specific requests',
        paragraphs: [
          // TODO: no source text
          'Document requirements and review procedures vary between banks and applicants. The bank may request additional information as it assesses an application.',
          // TODO: no source text
          'A setup or advisory team can help with general preparation, but only the bank can confirm its requirements or make a decision on an account application.',
        ],
      },
    ],
  },
  {
    slug: 'pro-essentials',
    title: 'How To Open Bank Account In Dubai From India',
    excerpt: 'Dubai is the dream destination for all those looking to turn their entrepreneurial aspirations into a reality.',
    publishedAt: '2024-07-17', // TODO: confirm with client (legacy publication date)
    // TODO: no source text
    category: 'Business support',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'How To Open Bank Account In Dubai From India',
    sections: [
      {
        heading: 'How To Open Bank Account In Dubai From India',
        paragraphs: [
          'Dubai is the dream destination for all those looking to turn their entrepreneurial aspirations into a reality. It has been increasingly attracting investments from Indian entrepreneurs who wish start a company and open a corporate bank account in Dubai or the rest of the UAE. If you too are wondering How to Open Bank Account in Dubai from India, particularly a business bank account, this blog is intended to help you successfully navigate through the process of company formation, business setup and bank account opening in Dubai.', // TODO: confirm with client; CONFIRM WITH CLIENT (investment and service outcome claims)
          // TODO: no source text
          'It can be useful to clarify who is responsible for each task and what information needs to be provided before work begins.',
        ],
      },
      {
        // TODO: no source text
        heading: 'Keep requirements current',
        paragraphs: [
          // TODO: no source text
          'Administrative processes can vary according to the entity, activity and relevant authority. Confirm current requirements with the appropriate organization before taking action.',
          // TODO: no source text
          'A clear record of requests and completed steps can help the business keep its internal responsibilities visible.',
        ],
      },
    ],
  },
];

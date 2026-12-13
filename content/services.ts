export type ServiceItem = {
  label: string;
  short: string;
  description: string;
  icon: 'company' | 'freezone' | 'mainland' | 'offshore' | 'banking' | 'pro';
  href: string;
  slug: string;
  intro: [string, string];
  included: string[];
  audience: string[];
  process: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
};

// SAMPLE COPY: REPLACE WITH CLIENT TEXT
export const SERVICES: ServiceItem[] = [
  {
    label: 'Company Registration in Dubai',
    // TODO: no source text
    short: 'End-to-end UAE company formation.',
    // TODO: no source text
    description: 'From structure selection to issued license — complete company formation across the UAE.',
    icon: 'company',
    href: '/services/company-formation',
    slug: 'company-formation',
    intro: [
      'A word to the wise: Only 1 in 100 experts knows which doorbell has to be pressed “To Get All The Documentation Done” to get a company registered in Dubai, UAE within 2 days.', // TODO: confirm with client (statistic and setup-time claim)
      'If you are planning to open your business in Dubai, UAE and do it all by yourself it is going to be time-consuming, energy-draining and expensive.',
    ],
    // TODO: no source text
    included: [
      'Initial discussion about your business plans',
      'Activity and structure requirements review',
      'Jurisdiction options discussion',
      'Application information checklist',
      'Coordination of submission materials',
      'Guidance on next steps after setup',
    ],
    // TODO: no source text
    audience: [
      'Founders planning a first UAE business presence',
      'International businesses exploring local setup options',
      'Existing teams seeking support to organize a new entity',
    ],
    // TODO: no source text
    process: [
      { title: 'Understand your plans', description: 'We discuss the activity, ownership and practical needs you have in mind.' },
      { title: 'Review suitable options', description: 'We outline relevant setup routes and confirm activity requirements.' },
      { title: 'Prepare the application', description: 'We help organize the information and documents needed for submission.' },
      { title: 'Coordinate next steps', description: 'We keep you informed as the application moves through its required stages.' },
    ],
    // TODO: no source text
    faqs: [
      { question: 'What should I prepare before an initial discussion?', answer: 'A short description of your planned activity, ownership preferences and business goals is a useful starting point.' },
      { question: 'Can I choose a setup option before discussing my activity?', answer: 'It is helpful to review the activity and practical needs first. Requirements can differ, so we confirm relevant details before filing.' },
      { question: 'Do you support the process after the application is prepared?', answer: 'We can explain the next steps and coordinate the setup support included in the agreed scope.' },
    ],
  },
  {
    label: 'Company Formation in Dubai Free zones',
    // TODO: no source text
    short: 'Establish in the right free zone.',
    description: 'You can count on us for Company formation in Dubai Free Zone',
    icon: 'freezone',
    href: '/services/free-zone-setup',
    slug: 'free-zone-setup',
    intro: [
      'Among seven emirates, Dubai, a cosmopolitan metropolis housing the tallest building in the world the Burj Khalifa, holds a special significance in terms of being the business hub of Western Asia. We have long experience and expertise in Company Formation in Dubai Free Zone and help you identify the best free zone through which to conduct your business in the region.',
      'Apart from documents such as certified passport copy and UAE Visa/UAE entry stamp (if non-resident); proofs of address, bank or professional reference letter; curriculum vitae, you may be required to submit a detailed business plan for Dubai Free Zone Company Formation. We have a variety of templates to assist you for preparing your business plan.',
    ],
    included: [
      'certified passport copy and UAE Visa/UAE entry stamp (if non-resident)',
      'proofs of address',
      'bank or professional reference letter',
      'curriculum vitae',
      'a detailed business plan',
      'lease premises and acquire an operating license from the FZA', // TODO: confirm with client (licensing/process claim)
    ],
    // TODO: no source text
    audience: [
      'Founders exploring a free zone presence',
      'Businesses comparing locations for a planned activity',
      'International teams seeking help with UAE setup planning',
    ],
    // TODO: no source text
    process: [
      { title: 'Discuss the activity', description: 'We clarify what the business plans to do and the setup needs to consider.' },
      { title: 'Compare options', description: 'We review relevant free zone routes against your stated requirements.' },
      { title: 'Prepare details', description: 'We help gather the information needed for the chosen application.' },
      { title: 'Coordinate submission', description: 'We explain and coordinate the next steps for the selected route.' },
    ],
    // TODO: no source text
    faqs: [
      { question: 'How do I compare free zone options?', answer: 'Start with your activity and practical business needs. We can help identify which requirements to check with each option.' },
      { question: 'Can every activity use the same setup route?', answer: 'Activity requirements can vary. We review your planned activity and confirm the applicable requirements before filing.' },
      { question: 'Can you help me understand the application materials?', answer: 'Yes. We can provide a checklist of the information and materials relevant to the selected setup path.' },
    ],
  },
  {
    label: 'Mainland Company Formation in Dubai',
    // TODO: no source text
    short: 'Trade directly in the UAE market.',
    description: 'The Best Solution provider for Mainland Company Formation in Dubai',
    icon: 'mainland',
    href: '/services/mainland-setup',
    slug: 'mainland-setup',
    intro: [
      'Looking for a Mainland Company Formation in Dubai? You can rely on us to enjoy maximum freedom and flexibility to grow and operate your business in Dubai, a highly lucrative option for investors and business establishments. Here, you have to operate your business as per the regulation of the Dubai Economic Department (DED), a government body that bears the responsibility to supervise and support economic development with in the region', // TODO: confirm with client (regulatory claim)
      'UAE mainland gets you access to a wider market by letting you trade with other mainland companies. As opposed to free zones, you need not go through the task of finding a local distribution agent and pay customs duty for a business setup. As a mainland company, you can work on government projects that are extremely profitable.', // TODO: confirm with client (regulatory, customs, and government-project claims)
    ],
    included: [
      'obtain a Dubai Mainland License', // TODO: confirm with client (licensing claim)
      'choose the best location to open offices in Dubai',
      'get the approved office address from Dubai Municipality',
      'acquire the approved tenancy contract for the company',
      'get trade licenses and residency visas',
      'trademark registration',
    ],
    // TODO: no source text
    audience: [
      'Businesses considering a mainland presence',
      'Founders who want to clarify setup requirements for their activity',
      'Teams planning operations that need a considered local setup',
    ],
    // TODO: no source text
    process: [
      { title: 'Map your requirements', description: 'We discuss the activity, intended operations and business priorities.' },
      { title: 'Review setup considerations', description: 'We identify the requirements and options to review for your plans.' },
      { title: 'Organize application details', description: 'We help assemble the information needed for the selected route.' },
      { title: 'Coordinate the next stage', description: 'We support communication and explain the next steps in the process.' },
    ],
    // TODO: no source text
    faqs: [
      { question: 'What information helps assess a mainland setup?', answer: 'A clear outline of the activity, ownership plans and intended operations helps guide the initial review.' },
      { question: 'Are requirements the same for every activity?', answer: 'Requirements may depend on the activity. We confirm the relevant details before filing.' },
      { question: 'Can you help prepare the application information?', answer: 'We can provide guidance on the information to gather and help coordinate the agreed preparation steps.' },
    ],
  },
  {
    label: 'Best Offshore Company Formation Service',
    // TODO: no source text
    short: 'International structuring & holding.',
    description: 'Rely on us for the Best Offshore Company Formation Service in Dubai',
    icon: 'offshore',
    href: '/services/offshore-formation',
    slug: 'offshore-formation',
    intro: [
      'We are a leading management consultancies based in Dubai, UAE, serving local and international clients. We are registered agents for offshore company formation and opening their bank accounts. We have helped thousands of entrepreneurs to setup offshore companies in Dubai and the UAE.', // TODO: confirm with client (registered-agent and client-volume claims)
      'Being a premier consultant rendering the Best Offshore Company Formation Service, we manage the process from start to finish, dispensing with the need for you to meet with several government authorities to get your business established on a firm footing.', // TODO: confirm with client (service and outcome claims)
    ],
    included: [
      'Provide lawful confidentiality to the investors', // TODO: confirm with client (legal claim)
      'Help in offshore companies’ incorporation within 2-3 days.', // TODO: confirm with client (setup-time claim)
      'Assist in bank account opening and its maintenance.',
      'Facilitate tax planning, accounting, and necessary assistance.', // TODO: confirm with client (tax-service claim)
      'Offer guidance in investment diversification.',
      'The economical packages to set up the company.',
    ],
    // TODO: no source text
    audience: [
      'Businesses exploring an international holding structure',
      'Owners seeking to discuss cross-border setup considerations',
      'Teams that want support organizing an offshore formation enquiry',
    ],
    // TODO: no source text
    process: [
      { title: 'Clarify the purpose', description: 'We discuss the intended role of the entity and your broader objectives.' },
      { title: 'Review considerations', description: 'We identify relevant setup questions and information to confirm.' },
      { title: 'Prepare the details', description: 'We help organize the information needed for the selected process.' },
      { title: 'Coordinate next steps', description: 'We explain the process and coordinate the agreed follow-up.' },
    ],
    // TODO: no source text
    faqs: [
      { question: 'What should I consider before exploring offshore formation?', answer: 'It helps to be clear about the intended purpose, ownership context and how the entity may fit your wider plans.' },
      { question: 'Can you recommend a structure without reviewing my situation?', answer: 'We first discuss your objectives and relevant details so the options can be considered in context.' },
      { question: 'Do you help organize the application information?', answer: 'We can outline the information to gather and coordinate preparation for the selected process.' },
    ],
  },
  {
    label: 'Corporate Bank Account Opening In Dubai',
    // TODO: no source text
    short: 'Bank account opening support.',
    description: 'We Provide Exclusive Service For Company Set-up & Bank Account Opening In Dubai',
    icon: 'banking',
    href: '/services/corporate-banking',
    slug: 'corporate-banking',
    intro: [
      'Dubai, one of the leading international financial centers and among one of the fastest-growing cities in the world, has emerged as the hot spot for corporate banking. Thanks to our extensive knowledge of banking protocols in the UAE and cordial relationship with most international as well as local banks, we have helped hundreds of entrepreneurs and businessmen in Bank Account Opening in Dubai, Abu Dhabi, and all other emirates. We provide our clients a wide range of services including assisting investors to set up a company in Dubai and open a bank account.', // TODO: confirm with client (banking experience and client-volume claims)
      'You need a bank account for your business so that you can do hassle-free transactions in UAE, which boasts a stellar banking system known around the world for its outstanding customer service throughout the world. Sparta Galaxy is a registered firm that helps small, medium, and large companies as well as entrepreneurs in Bank Account Opening in UAE.', // TODO: confirm with client (registration/status claim)
    ],
    included: [
      'assisting investors to set up a company in Dubai and open a bank account',
      'preparing the bank account application forms',
      'attending the bank interview on your behalf',
      'guide you on KYC requirements',
      'introduction of bankers & fixing appointments',
      'support the owners of companies in managing their bank accounts',
    ],
    // TODO: no source text
    audience: [
      'New businesses preparing to discuss corporate banking',
      'Companies seeking help organizing their banking information',
      'International owners planning banking conversations for a UAE business',
    ],
    // TODO: no source text
    process: [
      { title: 'Understand your profile', description: 'We discuss the business activity, ownership and intended account use.' },
      { title: 'Organize information', description: 'We help prepare a clear overview and identify details to confirm.' },
      { title: 'Review suitable next steps', description: 'We discuss potential banking conversations based on the profile provided.' },
      { title: 'Coordinate follow-up', description: 'We help keep track of questions and information requested by the bank.' },
    ],
    // TODO: no source text
    faqs: [
      { question: 'What information is useful for a banking discussion?', answer: 'A clear business overview, ownership details and explanation of how the account will be used are useful starting points.' },
      { question: 'What can I expect from the preparation?', answer: 'We help organize the business information for a banking discussion. Each bank sets its own process and may request additional details.' },
      { question: 'Can you help if the bank asks for more information?', answer: 'We can help you understand the request and organize a response using information you provide.' },
    ],
  },
  {
    label: 'PRO Services',
    short: 'PRO services refer to all activities related to processing governmental documents and paperwork',
    description: 'PRO services refer to all activities related to processing governmental documents and paperwork, such as visa applications, labour cards, and company trade licensing documentation and approvals.', // TODO: confirm with client (licensing claim)
    icon: 'pro',
    href: '/services/pro-services',
    slug: 'pro-services',
    intro: [
      'PRO services refer to all activities related to processing governmental documents and paperwork, such as visa applications, labour cards, and company trade licensing documentation and approvals.',
      'It’s not a one-time job as we offer a renewal reminder service.',
    ],
    included: [
      'Resident and Employee Visa',
      'Labour and Immigration Cards',
      'Labour Quota applications',
      'Investor Visas',
      'Family Visas',
      'Offshore & Security Passes (CICPA)',
    ],
    // TODO: no source text
    audience: [
      'Businesses seeking help coordinating administrative tasks',
      'Founders who want a clearer view of required information',
      'Teams looking for support organizing ongoing service requests',
    ],
    // TODO: no source text
    process: [
      { title: 'Understand the request', description: 'We discuss the task, relevant details and support you are looking for.' },
      { title: 'Confirm requirements', description: 'We clarify the information needed for your circumstances before filing.' },
      { title: 'Coordinate preparation', description: 'We help organize materials and agreed coordination steps.' },
      { title: 'Follow up together', description: 'We keep the request organized and explain any next actions.' },
    ],
    // TODO: no source text
    faqs: [
      { question: 'Can PRO support be tailored to a specific request?', answer: 'We can discuss the request and confirm which coordination support is appropriate for the agreed scope.' },
      { question: 'What information should I provide?', answer: 'The details depend on the request. We will outline the relevant information to gather after understanding your needs.' },
      { question: 'Will requirements be the same in every case?', answer: 'Requirements can depend on the request and circumstances, so we confirm them before filing.' },
    ],
  },
];

export const CONTACT_SERVICE_OPTIONS = SERVICES.map(({ label, slug }) => ({ label, value: slug }));

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export const SERVICES_OVERVIEW_COPY = {
  subtitle: 'Explore support for company formation, jurisdiction planning and corporate services.',
  eyebrow: 'Our services',
  heading: 'A considered approach to your UAE setup.',
  ctaEyebrow: 'Start a conversation',
  ctaLead: 'A clear next step starts with',
  ctaAccent: 'your plans.',
  ctaBody: 'Tell us what you are looking to establish, and we can discuss which service may fit your needs.',
  ctaLabel: 'Book a Consultation',
} as const;

export const SERVICE_DETAIL_CTA_COPY = {
  eyebrow: 'Next steps',
  lead: 'Let’s discuss your',
  accent: 'plans.',
  buttonLabel: 'Book a Consultation',
} as const;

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
    label: 'Company Formation',
    short: 'End-to-end UAE company formation.',
    description: 'From structure selection to issued license — complete company formation across the UAE.',
    icon: 'company',
    href: '/services/company-formation',
    slug: 'company-formation',
    intro: [
      'Starting a company in the UAE begins with understanding your business activity, ownership plans and preferred way of working. We help organize those details into a clear setup brief.',
      'From comparing suitable options to preparing the application information, our team helps you move through each stage with a clear point of contact. Requirements are confirmed for your activity before filing.',
    ],
    included: [
      'Initial discussion about your business plans',
      'Activity and structure requirements review',
      'Jurisdiction options discussion',
      'Application information checklist',
      'Coordination of submission materials',
      'Guidance on next steps after setup',
    ],
    audience: [
      'Founders planning a first UAE business presence',
      'International businesses exploring local setup options',
      'Existing teams seeking support to organize a new entity',
    ],
    process: [
      { title: 'Understand your plans', description: 'We discuss the activity, ownership and practical needs you have in mind.' },
      { title: 'Review suitable options', description: 'We outline relevant setup routes and confirm activity requirements.' },
      { title: 'Prepare the application', description: 'We help organize the information and documents needed for submission.' },
      { title: 'Coordinate next steps', description: 'We keep you informed as the application moves through its required stages.' },
    ],
    faqs: [
      { question: 'What should I prepare before an initial discussion?', answer: 'A short description of your planned activity, ownership preferences and business goals is a useful starting point.' },
      { question: 'Can I choose a setup option before discussing my activity?', answer: 'It is helpful to review the activity and practical needs first. Requirements can differ, so we confirm relevant details before filing.' },
      { question: 'Do you support the process after the application is prepared?', answer: 'We can explain the next steps and coordinate the setup support included in the agreed scope.' },
    ],
  },
  {
    label: 'Free Zone Setup',
    short: 'Establish in the right free zone.',
    description: 'Free zone establishment matched to your industry, ownership structure and tax position.',
    icon: 'freezone',
    href: '/services/free-zone-setup',
    slug: 'free-zone-setup',
    intro: [
      'Free zone options can differ in the activities they accommodate and the practical arrangements available to a business. We help you compare the considerations that matter to your plans.',
      'Our team organizes the activity requirements and application details with you, then helps coordinate the chosen setup path. We confirm the requirements for your activity before filing.',
    ],
    included: [
      'Discussion of your planned activity and goals',
      'Review of free zone options to consider',
      'Activity and application requirements checklist',
      'Preparation guidance for submission information',
      'Coordination with the selected setup route',
      'Overview of practical next steps',
    ],
    audience: [
      'Founders exploring a free zone presence',
      'Businesses comparing locations for a planned activity',
      'International teams seeking help with UAE setup planning',
    ],
    process: [
      { title: 'Discuss the activity', description: 'We clarify what the business plans to do and the setup needs to consider.' },
      { title: 'Compare options', description: 'We review relevant free zone routes against your stated requirements.' },
      { title: 'Prepare details', description: 'We help gather the information needed for the chosen application.' },
      { title: 'Coordinate submission', description: 'We explain and coordinate the next steps for the selected route.' },
    ],
    faqs: [
      { question: 'How do I compare free zone options?', answer: 'Start with your activity and practical business needs. We can help identify which requirements to check with each option.' },
      { question: 'Can every activity use the same setup route?', answer: 'Activity requirements can vary. We review your planned activity and confirm the applicable requirements before filing.' },
      { question: 'Can you help me understand the application materials?', answer: 'Yes. We can provide a checklist of the information and materials relevant to the selected setup path.' },
    ],
  },
  {
    label: 'Mainland Setup',
    short: 'Trade directly in the UAE market.',
    description: 'Mainland company formation and trade licensing to operate anywhere in the UAE.',
    icon: 'mainland',
    href: '/services/mainland-setup',
    slug: 'mainland-setup',
    intro: [
      'A mainland setup discussion starts with the work your business intends to carry out and how it plans to operate. We help you organize those details before comparing suitable options.',
      'We guide you through activity review, requirements gathering and preparation of the relevant application information. Requirements are confirmed for your activity before filing.',
    ],
    included: [
      'Initial review of your business activity',
      'Discussion of operating and ownership needs',
      'Setup route considerations',
      'Application information checklist',
      'Preparation guidance for submission',
      'Coordination of agreed next steps',
    ],
    audience: [
      'Businesses considering a mainland presence',
      'Founders who want to clarify setup requirements for their activity',
      'Teams planning operations that need a considered local setup',
    ],
    process: [
      { title: 'Map your requirements', description: 'We discuss the activity, intended operations and business priorities.' },
      { title: 'Review setup considerations', description: 'We identify the requirements and options to review for your plans.' },
      { title: 'Organize application details', description: 'We help assemble the information needed for the selected route.' },
      { title: 'Coordinate the next stage', description: 'We support communication and explain the next steps in the process.' },
    ],
    faqs: [
      { question: 'What information helps assess a mainland setup?', answer: 'A clear outline of the activity, ownership plans and intended operations helps guide the initial review.' },
      { question: 'Are requirements the same for every activity?', answer: 'Requirements may depend on the activity. We confirm the relevant details before filing.' },
      { question: 'Can you help prepare the application information?', answer: 'We can provide guidance on the information to gather and help coordinate the agreed preparation steps.' },
    ],
  },
  {
    label: 'Offshore Formation',
    short: 'International structuring & holding.',
    description: 'Offshore formation in UAE centres for asset holding, invoicing and international structuring.',
    icon: 'offshore',
    href: '/services/offshore-formation',
    slug: 'offshore-formation',
    intro: [
      'Offshore formation may be considered by businesses looking at international structuring or holding arrangements. The right questions depend on the purpose and context of the proposed entity.',
      'We help clarify your objectives, organize the information needed for a considered discussion and coordinate the selected setup process. Requirements are confirmed for your activity before filing.',
    ],
    included: [
      'Discussion of your intended business purpose',
      'Review of relevant structuring considerations',
      'Setup option discussion',
      'Information and document checklist',
      'Preparation coordination for submission',
      'Guidance on process steps and follow-up',
    ],
    audience: [
      'Businesses exploring an international holding structure',
      'Owners seeking to discuss cross-border setup considerations',
      'Teams that want support organizing an offshore formation enquiry',
    ],
    process: [
      { title: 'Clarify the purpose', description: 'We discuss the intended role of the entity and your broader objectives.' },
      { title: 'Review considerations', description: 'We identify relevant setup questions and information to confirm.' },
      { title: 'Prepare the details', description: 'We help organize the information needed for the selected process.' },
      { title: 'Coordinate next steps', description: 'We explain the process and coordinate the agreed follow-up.' },
    ],
    faqs: [
      { question: 'What should I consider before exploring offshore formation?', answer: 'It helps to be clear about the intended purpose, ownership context and how the entity may fit your wider plans.' },
      { question: 'Can you recommend a structure without reviewing my situation?', answer: 'We first discuss your objectives and relevant details so the options can be considered in context.' },
      { question: 'Do you help organize the application information?', answer: 'We can outline the information to gather and coordinate preparation for the selected process.' },
    ],
  },
  {
    label: 'Corporate Banking',
    short: 'Bank account opening support.',
    description: 'Corporate bank account opening support with the banks suited to your profile and activity.',
    icon: 'banking',
    href: '/services/corporate-banking',
    slug: 'corporate-banking',
    intro: [
      'Preparing for a corporate banking conversation involves presenting a clear picture of the business, its activity and how it expects to use the account. We help you organize that information.',
      'Our support focuses on preparation and coordination around your profile and business needs. The bank determines its own requirements, which we help clarify before any application is submitted.',
    ],
    included: [
      'Discussion of business profile and account needs',
      'Review of information commonly requested for an enquiry',
      'Preparation checklist for company and owner details',
      'Support organizing a clear business overview',
      'Coordination of agreed banking introductions',
      'Guidance on follow-up questions and next steps',
    ],
    audience: [
      'New businesses preparing to discuss corporate banking',
      'Companies seeking help organizing their banking information',
      'International owners planning banking conversations for a UAE business',
    ],
    process: [
      { title: 'Understand your profile', description: 'We discuss the business activity, ownership and intended account use.' },
      { title: 'Organize information', description: 'We help prepare a clear overview and identify details to confirm.' },
      { title: 'Review suitable next steps', description: 'We discuss potential banking conversations based on the profile provided.' },
      { title: 'Coordinate follow-up', description: 'We help keep track of questions and information requested by the bank.' },
    ],
    faqs: [
      { question: 'What information is useful for a banking discussion?', answer: 'A clear business overview, ownership details and explanation of how the account will be used are useful starting points.' },
      { question: 'What can I expect from the preparation?', answer: 'We help organize the business information for a banking discussion. Each bank sets its own process and may request additional details.' },
      { question: 'Can you help if the bank asks for more information?', answer: 'We can help you understand the request and organize a response using information you provide.' },
    ],
  },
  {
    label: 'PRO Services',
    short: 'Visas, IDs and government dealings.',
    description: 'Visas, Emirates ID, labour and government dealings managed end-to-end.',
    icon: 'pro',
    href: '/services/pro-services',
    slug: 'pro-services',
    intro: [
      'Company administration can involve a range of coordination tasks as a business manages its ongoing requirements. We help you understand the support needed and organize the relevant information.',
      'Our team can assist with agreed PRO-related coordination, explain the steps involved and help keep requests organized. Requirements are confirmed for your activity and circumstances before filing.',
    ],
    included: [
      'Discussion of your administrative support needs',
      'Review of the request and relevant details',
      'Information checklist for the agreed service',
      'Coordination of documentation and follow-up',
      'Updates on the steps being handled',
      'Guidance on related next actions',
    ],
    audience: [
      'Businesses seeking help coordinating administrative tasks',
      'Founders who want a clearer view of required information',
      'Teams looking for support organizing ongoing service requests',
    ],
    process: [
      { title: 'Understand the request', description: 'We discuss the task, relevant details and support you are looking for.' },
      { title: 'Confirm requirements', description: 'We clarify the information needed for your circumstances before filing.' },
      { title: 'Coordinate preparation', description: 'We help organize materials and agreed coordination steps.' },
      { title: 'Follow up together', description: 'We keep the request organized and explain any next actions.' },
    ],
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

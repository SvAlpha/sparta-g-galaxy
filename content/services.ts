export type ServiceItem = {
  label: string;
  short: string;
  description: string;
  icon: 'company' | 'freezone' | 'mainland' | 'offshore' | 'banking' | 'pro';
  href: string;
  slug: string;
};

export const SERVICES: ServiceItem[] = [
  {
    label: 'Company Formation',
    short: 'End-to-end UAE company formation.',
    description: 'From structure selection to issued license — complete company formation across the UAE.',
    icon: 'company',
    href: '/services/company-formation',
    slug: 'company-formation',
  },
  {
    label: 'Free Zone Setup',
    short: 'Establish in the right free zone.',
    description: 'Free zone establishment matched to your industry, ownership structure and tax position.',
    icon: 'freezone',
    href: '/services/free-zone-setup',
    slug: 'free-zone-setup',
  },
  {
    label: 'Mainland Setup',
    short: 'Trade directly in the UAE market.',
    description: 'Mainland company formation and trade licensing to operate anywhere in the UAE.',
    icon: 'mainland',
    href: '/services/mainland-setup',
    slug: 'mainland-setup',
  },
  {
    label: 'Offshore Formation',
    short: 'International structuring & holding.',
    description: 'Offshore formation in UAE centres for asset holding, invoicing and international structuring.',
    icon: 'offshore',
    href: '/services/offshore-formation',
    slug: 'offshore-formation',
  },
  {
    label: 'Corporate Banking',
    short: 'Bank account opening support.',
    description: 'Corporate bank account opening support with the banks suited to your profile and activity.',
    icon: 'banking',
    href: '/services/corporate-banking',
    slug: 'corporate-banking',
  },
  {
    label: 'PRO Services',
    short: 'Visas, IDs and government dealings.',
    description: 'Visas, Emirates ID, labour and government dealings managed end-to-end.',
    icon: 'pro',
    href: '/services/pro-services',
    slug: 'pro-services',
  },
];

export const CONTACT_SERVICE_OPTIONS = SERVICES.map(({ label }) => label);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

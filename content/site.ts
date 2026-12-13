// SAMPLE COPY: REPLACE WITH CLIENT DETAILS
// TODO: no source text for the company name
const SITE_NAME = 'Sparta G Galaxy';

export const SITE = {
  name: SITE_NAME,
  companyName: SITE_NAME,
  phone: '+971 56 672 7809', // TODO: confirm with client (legacy contact number)
  phoneHref: 'tel:+971566727809', // TODO: confirm with client (legacy contact number)
  email: 'Info@spartagconsultancy.com', // TODO: confirm with client (legacy contact email)
  // TODO: no source text for a WhatsApp number
  whatsappNumber: '12025550147',
  officeAddress: 'Diamond Sky, Business Centre, Al Moosa Tower 2, 4th Floor - Office Number 15 - Sheikh Zayed Rd, Dubai, UAE', // TODO: confirm with client (legacy office address)
  // TODO: no source text for working hours; the legacy "24/7 Support" is repeated header copy
  workingHours: 'Monday–Friday, 9:00–17:00 GST',
  socialLinks: [
    { label: 'Instagram', href: 'https://instagram.com/', icon: 'instagram' }, // TODO: confirm with client (legacy link is generic)
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pradeepgupta-company-registration-in-dubai/', icon: 'linkedin' }, // TODO: confirm with client (legacy personal profile)
  ],
} as const;

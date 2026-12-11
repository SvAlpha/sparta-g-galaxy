import ContactForm from '@/components/contact/ContactForm';
import ContactDetails from '@/components/contact/ContactDetails';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import { SITE } from '@/content/site';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Contact',
  description: `Contact ${SITE.companyName} using the enquiry form or the contact details on this page.`,
  canonicalPath: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        subtitle={`Contact ${SITE.companyName} using the details below or send us an enquiry.`}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />
      <Section tone="ivory">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <section id="form" aria-label="Enquiry form" className="scroll-mt-24 lg:col-span-7">
              <ContactForm />
            </section>

            <aside aria-label="Contact details" className="lg:col-span-5">
              <ContactDetails />
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}

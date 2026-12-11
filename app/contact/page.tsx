import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Contact',
  description: 'Contact details and enquiry form for Example Consultancy.',
  canonicalPath: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        subtitle="Contact details and enquiry form for Example Consultancy."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />
      <Section tone="ivory">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <section id="form" aria-labelledby="contact-form-heading" className="scroll-mt-24 lg:col-span-7">
              <div className="rounded-card border border-gold-500/25 bg-white p-6 shadow-soft sm:p-8 lg:p-10">
                <h2 id="contact-form-heading" className="font-display text-3xl font-medium text-navy-950 sm:text-4xl">
                  Send an enquiry
                </h2>
                <div aria-hidden className="hairline-gradient mt-5 h-px w-16" />
                <p className="mt-5 text-base leading-relaxed text-light-body">
                  The enquiry form is being prepared.
                </p>
              </div>
            </section>

            <aside aria-labelledby="contact-details-heading" className="lg:col-span-5">
              <div className="rounded-card border border-gold-500/30 bg-navy-950 p-6 text-dark-foreground sm:p-8">
                <h2 id="contact-details-heading" className="font-display text-3xl font-medium">
                  Contact details
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-secondary">
                  Contact information is being prepared.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}

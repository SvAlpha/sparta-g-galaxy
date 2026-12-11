import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import ServiceCard from '@/components/services/ServiceCard';
import { SERVICES, SERVICES_OVERVIEW_COPY } from '@/content/services';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Services',
  description: SERVICES_OVERVIEW_COPY.subtitle,
  canonicalPath: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        subtitle={SERVICES_OVERVIEW_COPY.subtitle}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
      />

      <Section tone="white">
        <Container>
          <SectionHeading
            eyebrow={SERVICES_OVERVIEW_COPY.eyebrow}
            title={SERVICES_OVERVIEW_COPY.heading}
          />
          <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <li key={service.slug} className="h-full">
                <Reveal delay={index * 0.06} className="h-full">
                  <ServiceCard service={service} index={index} />
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="navy" className="relative overflow-hidden" ariaLabel="Discuss your plans">
        <div aria-hidden className="pointer-events-none absolute inset-4 border border-gold-500/25 lg:inset-6" />
        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-200">
                {SERVICES_OVERVIEW_COPY.ctaEyebrow}
              </p>
              <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-dark-foreground sm:text-5xl">
                {SERVICES_OVERVIEW_COPY.ctaLead}{' '}
                <em className="italic text-gold-200">{SERVICES_OVERVIEW_COPY.ctaAccent}</em>
              </h2>
              <div aria-hidden className="hairline-gradient mx-auto mt-6 h-px w-16" />
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
                {SERVICES_OVERVIEW_COPY.ctaBody}
              </p>
              <Button href="/contact" size="lg" className="mt-8">
                {SERVICES_OVERVIEW_COPY.ctaLabel}
                <ArrowRight aria-hidden className="h-4 w-4 rtl:rotate-180" />
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}

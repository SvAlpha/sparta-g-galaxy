import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import ServiceFaqAccordion from '@/components/services/ServiceFaqAccordion';
import { SERVICES, SERVICE_DETAIL_CTA_COPY, getServiceBySlug } from '@/content/services';
import { SITE } from '@/content/site';
import { createSeoMetadata } from '@/lib/seo';

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  const title = `${service.label} | ${SITE.name}`;

  return {
    ...createSeoMetadata({
      title,
      description: service.description,
      canonicalPath: `/services/${service.slug}`,
    }),
    title: { absolute: title },
    robots: { index: false, follow: true },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = SERVICES.filter((item) => item.slug !== service.slug);
  const contactHref = `/contact?service=${service.slug}`;

  return (
    <>
      <PageHeader
        title={service.label}
        subtitle={service.short}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.label },
        ]}
      />

      <Section tone="ivory" ariaLabel={`${service.label} overview`}>
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Overview"
                title={
                  <>
                    A considered route to <em className="italic text-gold-700">{service.label}.</em>
                  </>
                }
              />
              <div className="mt-8 space-y-5 text-base leading-relaxed text-light-body sm:text-lg">
                {service.intro.map((paragraph) => (
                  <Reveal key={paragraph}>
                    <p>{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:col-span-5">
              <Card tone="dark" className="border-gold-500/40 p-6 sm:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-200">
                  At a glance
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium text-dark-foreground">
                  {service.label}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-secondary">{service.short}</p>
                <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                  {service.included.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-dark-foreground">
                      <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold-200" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button href={contactHref} size="lg" className="mt-7 w-full">
                  {SERVICE_DETAIL_CTA_COPY.buttonLabel}
                  <ArrowRight aria-hidden className="h-4 w-4 rtl:rotate-180" />
                </Button>
              </Card>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="white" ariaLabel={`What's included in ${service.label}`}>
        <Container>
          <SectionHeading
            eyebrow="Scope"
            title={
              <>
                What’s <em className="italic text-gold-700">included.</em>
              </>
            }
          />
          <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {service.included.map((item, index) => (
              <li key={item}>
                <Reveal delay={index * 0.04}>
                  <div className="flex min-h-14 items-start gap-4 border-b border-gold-500/20 py-4">
                    <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" />
                    <span className="text-base leading-relaxed text-ink">{item}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="ivory" ariaLabel={`Who ${service.label} is for`}>
        <Container>
          <SectionHeading
            eyebrow="A good place to start"
            title={
              <>
                Who this service is <em className="italic text-gold-700">for.</em>
              </>
            }
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {service.audience.map((item, index) => (
              <Reveal key={item} delay={index * 0.08} className="h-full">
                <Card className="h-full min-h-40 border-gold-500/25 p-6 sm:p-7">
                  <span className="font-display text-3xl text-gold-700">{String(index + 1).padStart(2, '0')}</span>
                  <p className="mt-4 text-base leading-relaxed text-ink">{item}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="navy" ariaLabel={`${service.label} process`}>
        <Container>
          <SectionHeading
            eyebrow="How we work"
            tone="dark"
            title={
              <>
                A clear, four-step <em className="italic text-gold-200">process.</em>
              </>
            }
          />
          <ol className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-2">
            {service.process.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.07}>
                  <div className="flex items-start gap-5 border-t border-gold-500/30 pt-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-card border border-gold-500 text-sm font-medium tabular-nums text-gold-200">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-medium text-dark-foreground">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">{step.description}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="white" ariaLabel={`Frequently asked questions about ${service.label}`}>
        <Container>
          <SectionHeading
            eyebrow="Common questions"
            title={
              <>
                Frequently <em className="italic text-gold-700">asked.</em>
              </>
            }
          />
          <ServiceFaqAccordion faqs={service.faqs} />
        </Container>
      </Section>

      <Section tone="ivory" ariaLabel="Related services">
        <Container>
          <SectionHeading
            eyebrow="Explore further"
            title={
              <>
                Related <em className="italic text-gold-700">services.</em>
              </>
            }
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((related) => (
              <li key={related.slug}>
                <Button
                  href={`/services/${related.slug}`}
                  variant="outline"
                  className="w-full justify-between !px-4 text-start"
                >
                  {related.label}
                  <ArrowRight aria-hidden className="h-4 w-4 shrink-0 rtl:rotate-180" />
                </Button>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="navy" className="relative overflow-hidden" ariaLabel={`Book a consultation for ${service.label}`}>
        <div aria-hidden className="pointer-events-none absolute inset-4 border border-gold-500/25 lg:inset-6" />
        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-200">
                {SERVICE_DETAIL_CTA_COPY.eyebrow}
              </p>
              <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-dark-foreground sm:text-5xl">
                {SERVICE_DETAIL_CTA_COPY.lead}{' '}
                <em className="italic text-gold-200">{SERVICE_DETAIL_CTA_COPY.accent}</em>
              </h2>
              <div aria-hidden className="hairline-gradient mx-auto mt-6 h-px w-16" />
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
                {service.short}
              </p>
              <Button href={contactHref} size="lg" className="mt-8">
                {SERVICE_DETAIL_CTA_COPY.buttonLabel}
                <ArrowRight aria-hidden className="h-4 w-4 rtl:rotate-180" />
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}

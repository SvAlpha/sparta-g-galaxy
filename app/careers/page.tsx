import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { CAREERS_PAGE_CONTENT } from '@/content/careers';
import { SITE } from '@/content/site';
import { createNoIndexMetadata } from '@/lib/seo';

export function generateMetadata() {
  return createNoIndexMetadata({
    title: CAREERS_PAGE_CONTENT.title,
    description: CAREERS_PAGE_CONTENT.subtitle,
    canonicalPath: '/careers',
  });
}

export default function CareersPage() {
  return (
    <>
      <PageHeader
        title={CAREERS_PAGE_CONTENT.title}
        subtitle={CAREERS_PAGE_CONTENT.subtitle}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Careers' }]}
      />

      <Section tone="ivory" ariaLabel={CAREERS_PAGE_CONTENT.cultureEyebrow}>
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow={CAREERS_PAGE_CONTENT.cultureEyebrow}
              title={
                <>
                  {CAREERS_PAGE_CONTENT.cultureTitleBefore}{' '}
                  <em className="italic text-gold-700">{CAREERS_PAGE_CONTENT.cultureTitleAccent}</em>
                </>
              }
            />
            <Reveal>
              <p className="mt-8 text-base leading-relaxed text-light-body sm:text-lg sm:leading-8">
                {CAREERS_PAGE_CONTENT.cultureParagraph}
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="white" ariaLabel={CAREERS_PAGE_CONTENT.valuesEyebrow}>
        <Container>
          <SectionHeading
            eyebrow={CAREERS_PAGE_CONTENT.valuesEyebrow}
            title={
              <>
                {CAREERS_PAGE_CONTENT.valuesTitleBefore}{' '}
                <em className="italic text-gold-700">{CAREERS_PAGE_CONTENT.valuesTitleAccent}</em>
              </>
            }
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {CAREERS_PAGE_CONTENT.values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08} className="h-full">
                <Card className="h-full min-h-44 border-gold-500/25 p-6 sm:p-7">
                  <span className="font-display text-3xl text-gold-700">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 font-display text-2xl font-medium text-navy-950">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-light-body">{value.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="navy" ariaLabel={CAREERS_PAGE_CONTENT.openingsEyebrow}>
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow={CAREERS_PAGE_CONTENT.openingsEyebrow}
              tone="dark"
              align="center"
              title={
                <>
                  {CAREERS_PAGE_CONTENT.openingsTitleBefore}{' '}
                  <em className="italic text-gold-200">{CAREERS_PAGE_CONTENT.openingsTitleAccent}</em>
                </>
              }
              lead={CAREERS_PAGE_CONTENT.openingsBody}
            />
            <Button
              href={`mailto:${SITE.email}`}
              size="lg"
              className="mt-8"
            >
              {CAREERS_PAGE_CONTENT.emailLabel}
              <ArrowRight aria-hidden className="h-4 w-4 rtl:rotate-180" />
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import ServiceFaqAccordion from '@/components/services/ServiceFaqAccordion';
import { FAQ_PAGE_CONTENT } from '@/content/faq';
import { createNoIndexMetadata } from '@/lib/seo';

export function generateMetadata() {
  return createNoIndexMetadata({
    title: FAQ_PAGE_CONTENT.title,
    description: FAQ_PAGE_CONTENT.subtitle,
    canonicalPath: '/faq',
  });
}

export default function FaqPage() {
  return (
    <>
      <PageHeader
        title={FAQ_PAGE_CONTENT.title}
        subtitle={FAQ_PAGE_CONTENT.subtitle}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
      />

      <Section tone="ivory" ariaLabel={FAQ_PAGE_CONTENT.title}>
        <Container>
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              eyebrow={FAQ_PAGE_CONTENT.categoryLabel}
              title={
                <>
                  {FAQ_PAGE_CONTENT.categoryHeadingBefore}{' '}
                  <em className="italic text-gold-700">{FAQ_PAGE_CONTENT.categoryHeadingAccent}</em>
                </>
              }
            />
            <nav aria-label={FAQ_PAGE_CONTENT.categoryLabel} className="mt-7 flex flex-wrap gap-3">
              {FAQ_PAGE_CONTENT.categories.map((category) => (
                <Link
                  key={category.id}
                  href={`#faq-${category.id}`}
                  className="inline-flex min-h-11 items-center border border-gold-700/40 px-4 py-2 text-sm font-medium text-gold-700 transition-colors hover:bg-gold-700/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700"
                >
                  {category.title}
                </Link>
              ))}
            </nav>

            <ServiceFaqAccordion groups={FAQ_PAGE_CONTENT.categories} idPrefix="faq" />
          </div>
        </Container>
      </Section>

      <Section tone="navy" className="relative overflow-hidden" ariaLabel={FAQ_PAGE_CONTENT.ctaEyebrow}>
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow={FAQ_PAGE_CONTENT.ctaEyebrow}
              tone="dark"
              align="center"
              title={
                <>
                  {FAQ_PAGE_CONTENT.ctaTitleBefore}{' '}
                  <em className="italic text-gold-200">{FAQ_PAGE_CONTENT.ctaTitleAccent}</em>
                </>
              }
              lead={FAQ_PAGE_CONTENT.ctaBody}
            />
            <Button href="/contact" size="lg" className="mt-8">
              {FAQ_PAGE_CONTENT.ctaLabel}
              <ArrowRight aria-hidden className="h-4 w-4 rtl:rotate-180" />
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

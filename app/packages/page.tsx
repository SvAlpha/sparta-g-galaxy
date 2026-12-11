import { ArrowRight, Check } from 'lucide-react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import Packages from '@/components/home/Packages';
import { PACKAGE_PAGE_CONTENT } from '@/content/packages';
import { createNoIndexMetadata } from '@/lib/seo';

export function generateMetadata() {
  return createNoIndexMetadata({
    title: PACKAGE_PAGE_CONTENT.title,
    description: PACKAGE_PAGE_CONTENT.subtitle,
    canonicalPath: '/packages',
  });
}

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        title={PACKAGE_PAGE_CONTENT.title}
        subtitle={PACKAGE_PAGE_CONTENT.subtitle}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Packages' }]}
      />

      <Packages showPrices={false} tone="ivory" />

      <Section tone="white" ariaLabel={PACKAGE_PAGE_CONTENT.inclusionsEyebrow}>
        <Container>
          <SectionHeading
            eyebrow={PACKAGE_PAGE_CONTENT.inclusionsEyebrow}
            title={
              <>
                {PACKAGE_PAGE_CONTENT.inclusionsTitleBefore}{' '}
                <em className="italic text-gold-700">{PACKAGE_PAGE_CONTENT.inclusionsTitleAccent}</em>
              </>
            }
          />
          <ul className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {PACKAGE_PAGE_CONTENT.inclusions.map((inclusion) => (
              <li key={inclusion} className="flex items-start gap-3 text-base leading-relaxed text-light-body">
                <Check aria-hidden className="mt-1 h-5 w-5 shrink-0 text-gold-700" strokeWidth={1.8} />
                <span>{inclusion}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="navy" ariaLabel={PACKAGE_PAGE_CONTENT.ctaEyebrow}>
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow={PACKAGE_PAGE_CONTENT.ctaEyebrow}
              tone="dark"
              align="center"
              title={
                <>
                  {PACKAGE_PAGE_CONTENT.ctaTitleBefore}{' '}
                  <em className="italic text-gold-200">{PACKAGE_PAGE_CONTENT.ctaTitleAccent}</em>
                </>
              }
              lead={PACKAGE_PAGE_CONTENT.ctaBody}
            />
            <Button href="/contact" size="lg" className="mt-8">
              {PACKAGE_PAGE_CONTENT.ctaLabel}
              <ArrowRight aria-hidden className="h-4 w-4 rtl:rotate-180" />
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

import { ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import PageHeader, { type BreadcrumbItem } from '@/components/ui/PageHeader';
import { SITE } from '@/content/site';

type ContentComingSoonProps = {
  title: string;
  subtitle: string;
  breadcrumb: BreadcrumbItem[];
};

export default function ContentComingSoon({ title, subtitle, breadcrumb }: ContentComingSoonProps) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} breadcrumb={breadcrumb} />
      <Section tone="ivory">
        <Container>
          <div className="mx-auto max-w-3xl border border-gold-500/30 border-t-2 border-t-gold-500 bg-white px-6 py-12 text-center shadow-soft sm:px-10 sm:py-16">
            <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-700">
              {SITE.companyName}
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium text-navy-950 sm:text-5xl">
              Content coming soon
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-light-body">
              This page is being prepared. Please check back soon.
            </p>
            <Button href="/" variant="outline" className="mt-8">
              Return home
              <ArrowRight aria-hidden className="h-4 w-4 rtl:rotate-180" />
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

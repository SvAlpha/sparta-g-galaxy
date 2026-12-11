import Link from 'next/link';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Eyebrow from '@/components/ui/Eyebrow';
import { SITE } from '@/content/site';

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type PageHeaderProps = {
  title: string;
  subtitle: string;
  breadcrumb: BreadcrumbItem[];
};

export default function PageHeader({ title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <Section tone="navy" className="page-header relative overflow-hidden pb-10 pt-[7.5rem] sm:pb-10 sm:pt-[7.5rem] lg:pb-14 lg:pt-36 xl:pb-14 xl:pt-36">
      <Container className="relative z-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-secondary">
            {breadcrumb.map((item, index) => {
              const isCurrent = index === breadcrumb.length - 1;

              return (
                <li key={`${item.label}-${index}`} className="inline-flex items-center gap-3">
                  {index > 0 && <span aria-hidden className="text-gold-500">/</span>}
                  {item.href && !isCurrent ? (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span aria-current={isCurrent ? 'page' : undefined} className={isCurrent ? 'text-dark-foreground' : undefined}>
                      {item.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-6 max-w-3xl">
          <Eyebrow tone="dark">{SITE.companyName}</Eyebrow>
          <h1 className="mt-5 font-display text-5xl font-medium leading-[1.05] text-dark-foreground sm:text-6xl">
            {title}
          </h1>
          <div aria-hidden className="hairline-gradient mt-6 h-px w-16" />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">{subtitle}</p>
        </div>
      </Container>
    </Section>
  );
}

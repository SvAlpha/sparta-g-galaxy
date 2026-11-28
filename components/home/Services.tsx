import {
  ArrowRight,
  Banknote,
  Building2,
  Compass,
  FileCheck2,
  Globe,
  Landmark,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';
import Card from '@/components/ui/Card';
import { SERVICES, type ServiceItem } from '@/content/homepage';

const SERVICE_ICONS: Record<ServiceItem['icon'], LucideIcon> = {
  company: Building2,
  freezone: Compass,
  mainland: Landmark,
  offshore: Globe,
  banking: Banknote,
  pro: FileCheck2,
};

export default function Services() {
  return (
    <Section tone="navy" id="services" ariaLabel="Services">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            tone="dark"
            title={
              <>
                Six services, <em className="italic text-gold-200">one</em> accountable team.
              </>
            }
          />
          <Reveal delay={0.1}>
            <ArrowLink href="/services" tone="light">
              All services
            </ArrowLink>
          </Reveal>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service: ServiceItem, index) => {
            const Icon = SERVICE_ICONS[service.icon];

            return (
              <li key={service.label} className="h-full">
                <Reveal delay={index * 0.06} className="h-full">
                  <Card tone="accent" className="service-card flex h-full min-h-60 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm tabular-nums text-gold-700">
                        0{index + 1}
                      </span>
                      <Icon aria-hidden strokeWidth={1.5} className="h-5 w-5 text-gold-700" />
                    </div>
                    <h3 className="mt-8 font-display text-2xl font-medium leading-tight text-navy-950">
                      {service.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{service.short}</p>
                    <Link
                      href={service.href}
                      className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-sm font-semibold text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700"
                    >
                      Learn more
                      <ArrowRight aria-hidden className="h-4 w-4 rtl:rotate-180" />
                    </Link>
                  </Card>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}

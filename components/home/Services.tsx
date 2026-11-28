import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';
import { SERVICES, type ServiceItem } from '@/content/homepage';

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
            <ArrowLink href="/services">All services</ArrowLink>
          </Reveal>
        </div>

        <ol className="mt-14">
          {SERVICES.map((s: ServiceItem, i) => (
            <li key={s.label} className="border-b border-ivory/15 first:border-t">
              <Reveal delay={i * 0.06}>
                <Link
                  href={s.href}
                  className="group grid min-h-24 grid-cols-[2.5rem_minmax(0,1fr)_1.5rem] items-center gap-4 py-6 transition-[padding-inline-start] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200 focus-visible:ring-offset-4 focus-visible:ring-offset-navy-950 hover:ps-2 motion-reduce:transition-none sm:grid-cols-[3.5rem_minmax(0,1fr)_2rem] sm:gap-6 sm:py-7"
                >
                  <span className="font-display text-sm tabular-nums text-secondary/70 transition-colors duration-300 group-hover:text-gold-200 group-focus-visible:text-gold-200">
                    0{i + 1}
                  </span>
                  <span>
                    <h3 className="font-display text-2xl font-medium leading-tight text-ivory sm:text-[30px]">
                      {s.label}
                    </h3>
                    <p className="mt-2 block max-h-24 max-w-2xl overflow-hidden text-sm leading-relaxed text-secondary transition-[max-height,opacity] duration-300 lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-24 lg:group-hover:opacity-100 lg:group-focus-visible:max-h-24 lg:group-focus-visible:opacity-100 motion-reduce:transition-none">
                      {s.description}
                    </p>
                  </span>
                  <ArrowRight
                    aria-hidden
                    strokeWidth={1.4}
                    className="h-5 w-5 text-gold-500 transition-transform duration-300 rtl:rotate-180 motion-reduce:transition-none"
                  />
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
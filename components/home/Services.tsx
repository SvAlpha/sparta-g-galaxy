import { Banknote, Building2, Compass, FileCheck2, Globe, Landmark } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';
import Card from '@/components/ui/Card';
import { SERVICES, type ServiceItem } from '@/content/homepage';

const ICONS = {
  company: Building2,
  freezone: Compass,
  mainland: Landmark,
  offshore: Globe,
  banking: Banknote,
  pro: FileCheck2,
};

export default function Services() {
  return (
    <Section tone="white" id="services" ariaLabel="Services">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Six services, <em className="italic text-gold-700">one accountable team.</em>
              </>
            }
          />
          <Reveal delay={0.1}>
            <ArrowLink href="/services">All services</ArrowLink>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s: ServiceItem, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.label} delay={i * 0.06} className="h-full">
                <Card tone="accent" className="group relative flex h-full flex-col overflow-hidden p-8 hover:-translate-y-1 hover:border-gold-500/70 hover:bg-ivory/50 hover:shadow-soft motion-reduce:hover:translate-y-0 sm:p-9">
                  <span aria-hidden className="absolute end-7 top-7 font-display text-[15px] italic text-sand-deep transition-colors duration-300 group-hover:text-gold-700">
                    0{i + 1}
                  </span>
                  <Icon
                    aria-hidden
                    strokeWidth={1.5}
                    className="h-7 w-7 text-gold-700 transition-colors duration-300"
                  />
                  <h3 className="mt-7 font-display text-[26px] font-semibold leading-tight text-navy-950">{s.label}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{s.description}</p>
                  <div className="mt-8">
                    <ArrowLink href={s.href}>Learn more</ArrowLink>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
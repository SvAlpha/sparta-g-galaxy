import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';
import ServiceCard from '@/components/services/ServiceCard';
import { SERVICES } from '@/content/homepage';

export default function Services() {
  return (
    <Section tone="white" id="services" ariaLabel="Services">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Six services, <em className="italic text-gold-700">one</em> accountable team.
              </>
            }
          />
          <Reveal delay={0.1}>
            <ArrowLink href="/services">
              All services
            </ArrowLink>
          </Reveal>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <li key={service.label} className="h-full">
              <Reveal delay={index * 0.06} className="h-full">
                <ServiceCard service={service} index={index} />
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

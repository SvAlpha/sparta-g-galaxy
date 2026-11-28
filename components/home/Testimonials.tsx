import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import CountUp from '@/components/ui/CountUp';
import { PACKAGES, PROCESS, SERVICES, TESTIMONIALS } from '@/content/homepage';

const SERVICE_AREAS = ['Free zone authorities', 'Mainland licensing', 'Offshore centres', 'Corporate banking'];

const TRUST_STATS = [
  { value: SERVICES.length, label: 'Service lines' },
  { value: PACKAGES.length, label: 'Package options' },
  { value: PROCESS.length, label: 'Process stages' },
  { value: TESTIMONIALS.length, label: 'Sample testimonials' },
];

export default function Testimonials() {
  return (
    <Section tone="navy" ariaLabel="Client testimonials">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="In their words"
          tone="dark"
          title={
            <>
              What <em className="italic text-gold-200">clients</em> tell us.
            </>
          }
        />

        <div className="mt-14 border-y border-ivory/15 py-6">
          <p className="text-center text-[10px] font-semibold uppercase tracking-eyebrow text-gold-200">
            Areas of practice
          </p>
          <ul
            aria-label="Illustrative service categories, not partner logos"
            className="mt-5 grid grid-cols-2 gap-5 text-center sm:grid-cols-4 sm:gap-8"
          >
            {SERVICE_AREAS.map((area) => (
              <li key={area} className="font-display text-lg font-medium text-secondary/80 sm:text-xl">
                {area}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-center text-xs text-secondary/70">
            Service-area placeholders; these are not partner logos.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {TESTIMONIALS.map((testimonial, i) => (
            <Reveal key={testimonial.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col border-t border-gold-500/45 pt-6">
                <span aria-hidden className="font-display text-5xl leading-[0.7] text-gold-200">
                  &ldquo;
                </span>
                <blockquote className="mt-5 flex-1 font-display text-[21px] leading-snug text-ivory">
                  {testimonial.quote}
                </blockquote>
                <figcaption className="mt-7 border-t border-ivory/15 pt-5">
                  <span className="block text-sm font-medium text-ivory">{testimonial.name}</span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.14em] text-secondary">
                    {testimonial.detail}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 border-t border-ivory/15 pt-8 md:grid-cols-4">
          {TRUST_STATS.map((stat) => (
            <div key={stat.label} className="py-4 text-center">
              <p className="font-display text-4xl font-medium leading-none text-gold-200 sm:text-5xl">
                <CountUp value={stat.value} />
                <span className="sr-only">{stat.value}</span>
              </p>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-eyebrow text-secondary">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

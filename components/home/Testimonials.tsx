import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import CountUp from '@/components/ui/CountUp';
import { JURISDICTIONS, PACKAGES, PROCESS, SERVICES, TESTIMONIALS } from '@/content/homepage';

const TRUST_STATS = [
  // TODO: no source text; CONFIRM WITH CLIENT before presenting these derived statistics.
  { value: SERVICES.length, label: 'Service lines' },
  { value: PACKAGES.length, label: 'Package options' },
  { value: PROCESS.length, label: 'Process stages' },
  { value: TESTIMONIALS.length, label: 'Sample testimonials' },
];

export default function Testimonials() {
  return (
    <Section tone="navy" ariaLabel="Client testimonials">
      <Container>
        {/* TODO: no source text for the testimonial section lead. */}
        <SectionHeading
          align="center"
          eyebrow="Testimonials"
          tone="dark"
          title={
            <>
              Our Happy <em className="italic text-gold-200">Clients</em> say About Us
            </>
          }
          lead="Clear guidance and continued support, from first meeting to launch."
        />

        <div className="mt-14 grid items-stretch gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, i) => (
            <Reveal key={testimonial.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-card border border-ivory/15 bg-navy-900 p-6 sm:p-7">
                <span aria-hidden className="font-display text-4xl leading-none text-gold-200">
                  &ldquo;
                </span>
                <blockquote className="mt-4 flex-1 font-display text-xl leading-snug text-dark-foreground">
                  {testimonial.quote}
                </blockquote>
                <div aria-hidden className="hairline-gradient mt-7 h-px w-full opacity-70" />
                <figcaption className="mt-5">
                  <span className="block text-sm font-medium text-dark-foreground">{testimonial.name}</span>
                  <span className="mt-1 block text-xs font-medium text-gold-200">
                    {testimonial.role}
                  </span>
                  <span className="mt-2 block text-xs leading-relaxed text-secondary">
                    {testimonial.company} <span aria-hidden>·</span> {testimonial.country}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 border-y border-ivory/15 py-6">
          <p className="text-center text-[10px] font-semibold uppercase tracking-eyebrow text-gold-200">
            Jurisdictions we work with
          </p>
          <ul
            aria-label="Jurisdictions we work with"
            className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:gap-x-8"
          >
            {JURISDICTIONS.map((jurisdiction) => (
              <li key={jurisdiction} className="font-display text-lg font-medium text-secondary/90 sm:text-xl">
                {jurisdiction}
              </li>
            ))}
          </ul>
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

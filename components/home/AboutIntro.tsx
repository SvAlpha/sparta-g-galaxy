import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';

const GLANCE = [
  { term: 'Base of operations', detail: 'Dubai, United Arab Emirates' },
  { term: 'Jurisdictions', detail: 'Free zone · Mainland · Offshore' },
  { term: 'Scope', detail: 'Formation through banking & PRO' },
  { term: 'Pricing', detail: 'Fixed-fee package structure' },
];

export default function AboutIntro() {
  return (
    <Section tone="ivory" ariaLabel="About Sparta G">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="About Sparta G"
              title={
                <>
                  A <em className="italic text-gold-700">clearer</em> path to doing business in the UAE.
                </>
              }
            />
            <Reveal delay={0.15}>
              <dl className="mt-12 border-t border-gold-500/40">
                {GLANCE.map((row) => (
                  <div key={row.term} className="flex items-baseline justify-between gap-6 border-b border-gold-500/25 py-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-eyebrow text-muted">{row.term}</dt>
                    <dd className="text-end text-[14px] font-medium text-navy-950">{row.detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:border-s lg:border-gold-500/25 lg:ps-16">
            <Reveal delay={0.1}>
              <p className="text-lg leading-8 text-light-body sm:text-xl sm:leading-9">
                Sparta G Consultancy is a Dubai-based business setup consultancy. We guide founders,
                corporate groups and international companies through every step of establishing
                operations in the UAE — and we handle the filings in between.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-light-body sm:text-lg sm:leading-8">
                From the first conversation, we map the jurisdiction, structure and compliance steps
                that fit your trade — free zone, mainland or offshore — and carry your file through
                license issuance, corporate banking, visas and PRO services.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10">
                <ArrowLink href="/about">More about Sparta G</ArrowLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
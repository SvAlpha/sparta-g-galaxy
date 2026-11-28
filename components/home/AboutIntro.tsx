import Image from 'next/image';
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
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About Sparta G"
              title={
                <>
                  A <em className="italic text-gold-700">clearer</em> path to doing business in the UAE.
                </>
              }
            />
            <Reveal delay={0.1}>
              <p className="mt-8 text-lg leading-8 text-light-body sm:text-xl sm:leading-9">
                Sparta G Consultancy is a Dubai-based business setup consultancy. We guide founders,
                corporate groups and international companies through every step of establishing
                operations in the UAE — and we handle the filings in between.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-light-body sm:text-lg sm:leading-8">
                From the first conversation, we map the jurisdiction, structure and compliance steps
                that fit your trade — free zone, mainland or offshore — and carry your file through
                license issuance, corporate banking, visas and PRO services.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <dl className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {GLANCE.map((row) => (
                  <div key={row.term} className="min-h-24 rounded-card border border-gold-500/25 bg-white p-4 sm:p-5">
                    <dt className="text-[10px] font-semibold uppercase tracking-eyebrow text-gold-700">
                      {row.term}
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-ink">{row.detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="mt-7">
                <ArrowLink href="/about">More about Sparta G</ArrowLink>
              </div>
            </Reveal>
          </div>

          <div className="mx-auto w-full max-w-[28rem] lg:col-span-5 lg:max-w-none">
            <div className="relative me-4 mb-4">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[50%] border border-gold-500/60"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[50%] bg-navy-950">
                <Image
                  src="/images/about-burj-al-arab-placeholder.svg"
                  alt="Illustrated placeholder of Burj Al Arab architecture"
                  fill
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover brightness-0 invert opacity-30"
                />
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-navy-950/30" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

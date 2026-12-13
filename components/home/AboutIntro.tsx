import Image from 'next/image';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';

const GLANCE = [
  // TODO: no source text for this label.
  { term: 'Base of operations', detail: 'Dubai or other Emirates of the UAE' },
  // TODO: no source text for this label.
  { term: 'Jurisdictions', detail: 'the mainland or free zone' },
  // TODO: no source text for this label.
  { term: 'Scope', detail: 'We make things easy for new entrepreneurs, whether it’s company formation, getting a trade license, or Opening a Bank Account in Dubai.' }, // TODO: confirm with client; CONFIRM WITH CLIENT (licensing claim)
  // TODO: no source text for this label.
  { term: 'Pricing', detail: 'We offer competitive packages tailored to suit all budgets and needs.' }, // TODO: confirm with client; CONFIRM WITH CLIENT (package/fee claim)
];

export default function AboutIntro() {
  return (
    <Section tone="ivory" ariaLabel="About Sparta G">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About Us"
              title={
                <>
                  Welcome to Sparta <em className="italic text-gold-700">Galaxy</em>
                </>
              }
            />
            <Reveal delay={0.1}>
              <p className="mt-8 text-lg leading-8 text-light-body sm:text-xl sm:leading-9">
                Worried about how to set up a business in Dubai and the UAE? Sparta galaxy Management Consultancies is there to help you set up a company and understand all the things which are essential in terms of business formation in Dubai in a straightforward and hassle-free manner.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 text-base leading-relaxed text-light-body sm:text-lg sm:leading-8">
                {/* TODO: confirm with client; CONFIRM WITH CLIENT (licensing claim). */}
                We guide you through every step and help you understand everything essential for setting up your business. We assist with choosing the right jurisdiction, license type, and legal structure.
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
    src="/images/about-burj-al-arab.webp"
    alt="Burj Al Arab seen from the Madinat Jumeirah waterways, Dubai"
    fill
    sizes="(max-width: 1024px) 90vw, 40vw"
    className="object-cover"
    style={{ objectPosition: '55% center' }}
  />
  <div aria-hidden className="pointer-events-none absolute inset-0 bg-navy-950/15" />
</div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

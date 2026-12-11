import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { PROCESS, PROCESS_SCOPE_NOTE } from '@/content/homepage';

export default function Process({
  showScopeNote = true,
  showVisaSample = true,
}: {
  showScopeNote?: boolean;
  showVisaSample?: boolean;
} = {}) {
  return (
    <Section tone="ivory" ariaLabel="Our process">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="self-start lg:col-span-4 lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="How we work"
              title={
                <>
                  A process with clear <em className="italic text-gold-700">ownership.</em>
                </>
              }
              lead="You always know what is being prepared, what has been filed, and what comes next."
            />
          </div>

          <div className="lg:col-span-8">
            <div className="relative">
              <div
                aria-hidden
                className="absolute bottom-6 start-6 top-6 w-px bg-gold-500/50"
              />
              <ol className="space-y-0">
                {PROCESS.map((step, i) => (
                  <li key={step.title} className="relative flex gap-6 pb-10 last:pb-0">
                    <span
                      aria-hidden
                      className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-gold-700 bg-ivory font-display text-lg tabular-nums text-gold-700"
                    >
                      0{i + 1}
                    </span>
                    <Reveal delay={i * 0.08} className="pt-1">
                      <h3 className="font-display text-2xl font-medium leading-tight text-navy-950 sm:text-[30px]">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-light-body">{step.body}</p>
                      {showVisaSample && step.title === 'Visa' && (
                        <p className="mt-3 text-sm leading-relaxed text-light-body">
                          Sample: Investor visas and Emirates IDs coordinated alongside your license.
                        </p>
                      )}
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>

            {showScopeNote && (
              <Reveal delay={0.2}>
                <div className="mt-12 border-s border-gold-500/50 ps-5">
                  <p className="text-[15px] leading-relaxed text-light-body">{PROCESS_SCOPE_NOTE}</p>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}

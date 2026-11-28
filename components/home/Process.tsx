import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { PROCESS, PROCESS_SCOPE_NOTE } from '@/content/homepage';

export default function Process() {
  return (
    <Section tone="ivory" ariaLabel="Our process">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              A process with clear <em className="italic text-gold-700">ownership.</em>
            </>
          }
          lead="You always know what is being prepared, what has been filed, and what comes next."
        />

        <ol className="ms-4 mt-16 max-w-3xl border-s border-gold-500/40">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="relative pb-10 ps-10 last:pb-0 sm:ps-12">
              <span
                aria-hidden
                className="absolute -start-4 top-0 flex h-8 w-8 items-center justify-center bg-ivory font-display text-xs tabular-nums text-gold-700"
              >
                0{i + 1}
              </span>
              <Reveal delay={i * 0.08}>
                <h3 className="font-display text-2xl font-medium leading-tight text-navy-950 sm:text-[30px]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-light-body">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.2}>
          <div className="mt-14 flex max-w-3xl items-start gap-5 border-s border-gold-500/50 ps-5">
            <p className="text-[15px] leading-relaxed text-light-body">{PROCESS_SCOPE_NOTE}</p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
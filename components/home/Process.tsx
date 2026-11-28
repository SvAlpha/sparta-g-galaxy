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
          title="A process with clear ownership."
          lead="You always know what is being prepared, what has been filed, and what comes next."
        />

        <ol className="mt-16 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
          {PROCESS.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1} className="h-full">
              <li className="group relative h-full border-t border-gold-500/40 pt-8 lg:pe-8">
                <span
                  aria-hidden
                  className="absolute -top-[5px] start-0 h-[9px] w-[9px] rounded-full bg-gold-500 transition-transform duration-300 group-hover:scale-150 motion-reduce:group-hover:scale-100"
                />
                <span className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-700">
                  Step 0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-[28px] font-semibold leading-tight text-navy-950">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{step.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.2}>
          <div className="mt-16 flex max-w-3xl items-start gap-5 rounded-card border border-gold-500/35 bg-white p-8">
            <span aria-hidden className="mt-1 h-14 w-px shrink-0 bg-gold-500" />
            <p className="text-[15px] leading-relaxed text-muted">{PROCESS_SCOPE_NOTE}</p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { WHY_CHOOSE_US } from '@/content/homepage';

export default function WhyChooseUs() {
  return (
    <Section tone="navy" ariaLabel="Why choose Sparta G">
      <Container>
        <SectionHeading
          eyebrow="Why Sparta G"
          tone="dark"
          title={
            <>
              Advice that comes before the <em className="italic text-gold-200">paperwork.</em>
            </>
          }
          lead="Four commitments that shape how we work — and why clients stay with us after the license is issued."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-card border border-gold-500/30 bg-gold-500/30 sm:grid-cols-2">
          {WHY_CHOOSE_US.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="h-full">
              <div className="group flex h-full flex-col bg-navy-950 p-8 transition-colors duration-300 sm:p-10 lg:p-12">
                <span
                  aria-hidden
                  className="font-display text-6xl italic leading-none text-gold-500"
                >
                  0{i + 1}
                </span>
                <h3 className="mt-8 text-lg font-semibold tracking-[-0.01em] text-dark-foreground">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-secondary">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
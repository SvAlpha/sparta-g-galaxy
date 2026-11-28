import { BadgeCheck, Compass, Headset, UserRound, type LucideIcon } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { WHY_CHOOSE_US } from '@/content/homepage';

const WHY_ICONS: Record<number, LucideIcon> = {
  0: UserRound,
  1: Compass,
  2: BadgeCheck,
  3: Headset,
};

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

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = WHY_ICONS[i];

            return (
              <Reveal key={item.title} delay={i * 0.08} className="h-full">
                <article className="flex h-full min-h-72 flex-col rounded-card border border-gold-500/35 bg-navy-950 p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span aria-hidden className="font-display text-[56px] leading-[1.25] text-gold-500">
                      0{i + 1}
                    </span>
                    <Icon aria-hidden strokeWidth={1.5} className="mt-1 h-6 w-6 text-gold-500" />
                  </div>
                  <h3 className="mt-8 text-lg font-semibold tracking-[-0.01em] text-dark-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-secondary">{item.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
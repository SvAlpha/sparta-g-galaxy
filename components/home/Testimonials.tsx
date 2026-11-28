import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import Card from '@/components/ui/Card';
import { TESTIMONIALS } from '@/content/homepage';

export default function Testimonials() {
  return (
    <Section tone="white" ariaLabel="Client testimonials">
      <Container>
        <SectionHeading align="center" eyebrow="In their words" title="What clients tell us." />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08} className="h-full">
              <Card tone="accent" className="h-full hover:border-gold-500/70 hover:shadow-soft">
                <figure className="flex h-full flex-col p-8">
                  <span aria-hidden className="font-display text-6xl leading-[0.6] text-gold-700">
                    &ldquo;
                  </span>
                  <blockquote className="mt-6 flex-1 font-display text-[21px] leading-snug text-navy-950">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-8 border-t border-gold-500/25 pt-5">
                    <span className="block text-[14px] font-semibold text-navy-950">{t.name}</span>
                    <span className="mt-1 block text-[11px] uppercase tracking-[0.16em] text-muted">
                      {t.detail}
                    </span>
                  </figcaption>
                </figure>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
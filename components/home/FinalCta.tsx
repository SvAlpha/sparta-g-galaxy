import { ArrowRight } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import Eyebrow from '@/components/ui/Eyebrow';
import { CONTACT } from '@/content/homepage';

export default function FinalCta() {
  return (
    <Section tone="navy" className="relative overflow-hidden" ariaLabel="Book a consultation">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 bg-gold-500/[0.05]" />
      <div aria-hidden className="pointer-events-none absolute inset-4 rounded-card border border-gold-500/25 lg:inset-6" />
      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Eyebrow tone="dark" center>
              Book a consultation
            </Eyebrow>
            <h2 className="mt-7 font-display text-5xl font-semibold leading-[1.04] tracking-[-0.01em] text-dark-foreground sm:text-6xl">
              Ready to take the <em className="italic text-gold-200">first</em> step?
            </h2>
            <div aria-hidden className="hairline-gradient mx-auto mt-6 h-px w-16" />
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-secondary">
              A conversation, not a commitment. Leave with a clear picture of jurisdictions,
              structure, costs and timelines for your business.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/contact" size="lg">
                Book a Consultation
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Button>
              <Button href={CONTACT.phoneHref} external={false} variant="outlineLight" size="lg">
                {CONTACT.phone}
              </Button>
            </div>
            <p className="mt-8 text-[13px] text-secondary">
              Prefer email?{' '}
              <a href={`mailto:${CONTACT.email}`} className="text-gold-200 underline decoration-gold-200/40 underline-offset-4 hover:decoration-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200">
                {CONTACT.email}
              </a>
            </p>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
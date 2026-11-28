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
      <div aria-hidden className="pointer-events-none absolute inset-4 rounded-card border border-white/10 lg:inset-6" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Eyebrow tone="dark" center>
              Book a consultation
            </Eyebrow>
            <h2 className="mt-7 font-display text-5xl font-medium leading-[1.04] tracking-[-0.01em] text-ivory sm:text-6xl">
              Ready to take the <em className="italic text-gold">first step</em>?
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ivory/70">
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
            <p className="mt-8 text-[13px] text-ivory/45">
              Prefer email?{' '}
              <a href={`mailto:${CONTACT.email}`} className="text-gold underline decoration-gold/40 underline-offset-4 hover:decoration-gold">
                {CONTACT.email}
              </a>
            </p>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
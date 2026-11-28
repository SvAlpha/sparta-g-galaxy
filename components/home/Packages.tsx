import { Check } from 'lucide-react';
import clsx from 'clsx';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import { PACKAGES, type Pack } from '@/content/homepage';

export default function Packages() {
  return (
    <Section tone="white" id="packages" ariaLabel="Business packages">
      <Container>
        <SectionHeading
          eyebrow="Packages & pricing"
          title="Four ways to establish in the UAE."
          lead="Clear scopes, fixed fees, and an enquiry path for every package."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((p: Pack, i) => (
            <Reveal key={p.name} delay={i * 0.07} className="h-full">
              <article
                className={clsx(
                  'group relative flex h-full flex-col rounded-card border p-8 transition-all duration-300',
                  p.featured
                    ? 'border-navy bg-navy text-ivory'
                    : 'border-sand bg-white hover:-translate-y-1 hover:border-gold/70 hover:shadow-refined motion-reduce:hover:translate-y-0',
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-gold px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-navy">
                    Recommended
                  </span>
                )}

                <h3 className={clsx('font-display text-2xl font-medium', p.featured ? 'text-ivory' : 'text-navy')}>
                  {p.name}
                </h3>
                <p className={clsx('mt-2 text-[13px] leading-snug', p.featured ? 'text-ivory/60' : 'text-slate-soft')}>
                  {p.tagline}
                </p>

                <div className="mt-7 border-t pt-7" style={{ borderColor: p.featured ? 'rgba(245,242,235,0.15)' : '#E8E1D5' }}>
                  <div className="flex items-baseline gap-2">
                    <span className={clsx('font-display text-[34px] font-medium', p.featured ? 'text-gold' : 'text-navy')}>
                      AED {p.priceAED}
                    </span>
                  </div>
                  <span
                    className={clsx(
                      'mt-1 block text-[11px] uppercase tracking-[0.14em]',
                      p.featured ? 'text-ivory/50' : 'text-slate-soft',
                    )}
                  >
                    {p.priceNote}
                  </span>
                </div>

                <ul className="mt-7 flex-1 space-y-3">
                  {p.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-3">
                      <Check
                        aria-hidden
                        className={clsx('mt-0.5 h-4 w-4 shrink-0', p.featured ? 'text-gold' : 'text-gold-700')}
                      />
                      <span className={clsx('text-[14px] leading-snug', p.featured ? 'text-ivory/80' : 'text-slate')}>
                        {inc}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9">
                  <Button
                    href="/contact"
                    variant={p.featured ? 'primary' : 'outline'}
                    className="w-full"
                  >
                    Enquire — {p.name}
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-10 max-w-2xl text-[13px] leading-relaxed text-slate-soft">
            All prices are in AED. Final scope and cost depend on jurisdiction, activities and visa
            requirements — your quotation is confirmed after consultation, before anything is filed.
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
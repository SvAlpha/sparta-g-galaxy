import { Check } from 'lucide-react';
import clsx from 'clsx';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { PACKAGES, type Pack } from '@/content/homepage';

export default function Packages() {
  return (
    <Section tone="navy" id="packages" ariaLabel="Business packages">
      <Container>
        <SectionHeading
          eyebrow="Packages & pricing"
          tone="dark"
          title={
            <>
              <em className="italic text-gold-200">Four</em> ways to establish in the UAE.
            </>
          }
          lead="Clear scopes, fixed fees, and an enquiry path for every package."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((p: Pack, i) => (
            <Reveal key={p.name} delay={i * 0.07} className="h-full">
              <Card
                tone={p.featured ? 'dark' : 'accent'}
                className={clsx(
                  'group relative flex h-full flex-col p-7 sm:p-8',
                  !p.featured && 'hover:-translate-y-1 hover:border-gold-500/70 hover:shadow-soft motion-reduce:hover:translate-y-0',
                )}
              >
                {p.featured && (
                  <Badge tone="dark" className="absolute -top-3 start-7 px-3.5">
                    Recommended
                  </Badge>
                )}

                <h3 className={clsx('font-display text-2xl font-semibold', p.featured ? 'text-dark-foreground' : 'text-navy-950')}>
                  {p.name}
                </h3>
                <p className={clsx('mt-2 text-[13px] leading-snug', p.featured ? 'text-secondary' : 'text-muted')}>
                  {p.tagline}
                </p>

                <div className={clsx('mt-7 border-t pt-7', p.featured ? 'border-white/15' : 'border-gold-500/25')}>
                  <div className="flex items-baseline gap-2">
                    <span className={clsx('font-display text-[34px] font-semibold', p.featured ? 'text-gold-200' : 'text-navy-950')}>
                      AED {p.priceAED}
                    </span>
                  </div>
                  <span
                    className={clsx(
                      'mt-1 block text-[11px] uppercase tracking-[0.14em]',
                      p.featured ? 'text-secondary' : 'text-muted',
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
                        strokeWidth={1.5}
                        className={clsx('mt-0.5 h-4 w-4 shrink-0', p.featured ? 'text-gold-200' : 'text-gold-700')}
                      />
                      <span className={clsx('text-[14px] leading-snug', p.featured ? 'text-dark-foreground' : 'text-ink')}>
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
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-10 max-w-2xl text-[13px] leading-relaxed text-secondary">
            All prices are in AED. Final scope and cost depend on jurisdiction, activities and visa
            requirements — your quotation is confirmed after consultation, before anything is filed.
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
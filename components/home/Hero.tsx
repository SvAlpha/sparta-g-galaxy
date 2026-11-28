'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Eyebrow from '@/components/ui/Eyebrow';

const EASE = [0.22, 1, 0.36, 1] as const;

// PRODUCTION: replace with approved editorial copy + licensed Dubai imagery.
const HERO = {
  eyebrow: 'UAE Business Consultancy — Dubai',
  lines: ['Your vision', 'deserves a place', 'in Dubai.'],
  body: 'Sparta G guides founders, groups and international companies through establishing a business in the UAE — jurisdiction, structure, licensing and banking, handled by one team from first call to issued license.',
  primary: 'Book a Consultation',
  secondary: 'Explore Our Services',
  anchors: ['Company formation', 'Corporate banking', 'PRO services'],
  image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85',
};

export default function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  return (
    <section aria-label="Introduction" className="relative isolate overflow-hidden bg-navy-950 text-ivory">
      <div aria-hidden className="geometric-pattern pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-950/95 to-navy-900/80" />
      <Container className="relative">
        <div className="grid items-center gap-12 pb-16 pt-28 sm:gap-14 sm:pb-20 lg:min-h-[calc(100svh-92px)] lg:grid-cols-12 lg:gap-10 lg:py-20">
          {/* Copy */}
          <div className="lg:col-span-6">
            <motion.div {...rise(0.1)}>
              <Eyebrow tone="dark">{HERO.eyebrow}</Eyebrow>
            </motion.div>

            <h1 className="mt-8 font-display text-[44px] font-semibold leading-[1.02] tracking-[-0.01em] sm:text-6xl lg:text-[72px]">
              {HERO.lines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className="block will-change-transform"
                    initial={reduce ? false : { y: '115%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.05, delay: 0.15 + i * 0.13, ease: EASE }}
                  >
                    {i === HERO.lines.length - 1 ? (
                      <>
                        in <em className="italic text-gold-200">Dubai.</em>
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p {...rise(0.55)} className="mt-7 max-w-xl text-base leading-7 text-secondary sm:text-[17px]">
              {HERO.body}
            </motion.p>

            <motion.div {...rise(0.7)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg">
                {HERO.primary}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Button>
              <Button href="/services" variant="outlineLight" size="lg">
                {HERO.secondary}
              </Button>
            </motion.div>

            <motion.ul
              {...rise(0.85)}
              className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-secondary"
            >
              {HERO.anchors.map((a, i) => (
                <li key={a} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-gold/70" />}
                  {a}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Imagery — split composition */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[520px] lg:ml-auto lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-card border border-gold-500/40 lg:aspect-auto lg:h-[560px] xl:h-[620px]">
                <motion.div
                  className="absolute inset-0"
                  initial={reduce ? false : { scale: 1.07 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 2.4, ease: 'easeOut' }}
                >
                  <Image
                    src={HERO.image}
                    alt="Modern Dubai business district architecture"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority
                    className="object-cover"
                  />
                </motion.div>
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/55 via-navy-950/10 to-transparent" />
                <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[4px] border border-gold-200/50" />
              </div>
              <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-secondary">
                <span>Dubai, United Arab Emirates</span>
                <span aria-hidden className="h-px w-12 bg-gold-500/70" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
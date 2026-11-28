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
  image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85',
};

const HERO_STATS = [
  { value: 'XX+', label: 'Years of experience' },
  { value: 'XXX+', label: 'Companies established' },
  { value: 'XX+', label: 'Licenses handled' },
  { value: 'XX+', label: 'Client countries' },
];

export default function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: EASE },
        };

  return (
    <section id="hero" aria-label="Introduction" className="relative isolate bg-navy-950 text-ivory">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-950/95 to-navy-900/80" />
      <div aria-hidden className="navy-grain pointer-events-none absolute inset-0 z-[5]" />
      <div aria-hidden className="geometric-pattern pointer-events-none absolute inset-0 z-10 opacity-[0.73]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-b from-transparent to-ivory" />
      <Container className="relative z-20">
        <div className="grid items-center gap-12 pb-20 pt-32 sm:gap-14 lg:min-h-[calc(100svh-80px)] lg:grid-cols-12 lg:gap-10 lg:py-32">
          {/* Copy */}
          <div className="lg:col-span-6">
            <motion.div {...rise(0.1)}>
              <Eyebrow tone="dark">{HERO.eyebrow}</Eyebrow>
            </motion.div>

            <h1 className="mt-8 font-display text-[clamp(2.75rem,5vw,4.5rem)] font-medium leading-[1.1] tracking-[-0.01em]">
              {HERO.lines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className="block will-change-transform"
                    initial={reduce ? false : { y: '115%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.13, ease: EASE }}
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

            <motion.p {...rise(0.55)} className="mt-7 max-w-[520px] text-lg leading-7 text-secondary">
              {HERO.body}
            </motion.p>

            <motion.div {...rise(0.7)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg" className="hero-primary-button !text-[15px] !font-medium !tracking-wide">
                {HERO.primary}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Button>
              <Button href="/services" variant="outlineLight" size="lg" className="!text-[15px] !font-medium !tracking-wide">
                {HERO.secondary}
              </Button>
            </motion.div>

          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="relative isolate mx-auto w-full max-w-[430px] lg:ms-auto lg:me-8">
              <div aria-hidden className="absolute inset-[12%] -z-10 rounded-full bg-gold-500/[0.08] blur-[70px]" />
              <div aria-hidden className="hero-arch absolute -inset-2 z-0 translate-x-4 translate-y-4 border border-gold-500/55" />
              <div className="hero-arch hero-image-fade relative z-10 aspect-[4/5] overflow-hidden">
                <motion.div
                  className="absolute inset-0"
                  initial={reduce ? false : { scale: 1.05, clipPath: 'inset(12% 0 0 0)' }}
                  whileInView={{ scale: 1, clipPath: 'inset(0% 0 0 0)' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: reduce ? 0 : 1.35, ease: 'easeOut' }}
                >
                  <Image
                    src={HERO.image}
                    alt="Modern Dubai business district architecture"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    priority
                    className="object-cover grayscale-[20%]"
                  />
                </motion.div>
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-navy-950/45" />
              </div>
            </div>
          </div>
        </div>
      </Container>
      <Container className="relative z-30 -mb-12">
        <motion.dl {...rise(0.85)} className="grid grid-cols-2 rounded-card border-t-2 border-gold-500 bg-white shadow-soft sm:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="flex min-h-24 flex-col justify-center px-5 py-4 sm:px-7 lg:px-9">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted sm:text-[11px]">
                {stat.label}
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold leading-none text-navy-950 sm:text-3xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
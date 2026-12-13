'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Eyebrow from '@/components/ui/Eyebrow';
import usePrefersReducedMotion from '@/components/ui/usePrefersReducedMotion';

const EASE = [0.22, 1, 0.36, 1] as const;

// PRODUCTION: replace with approved editorial copy + licensed Dubai imagery.
const HERO = {
  eyebrow: 'Expert Team for',
  lines: ['Business Setup', 'Consulting Across', 'Dubai & UAE'],
  body: 'Available 24×7, our reputed team of experts is dedicated to turning your dream into reality through Business Setup in Dubai and the UAE, offering seamless company formation across all emirates.', // CONFIRM WITH CLIENT (24/7 support and service claims)
  primary: 'Schedule A Consultation',
  // TODO: no source text
  secondary: 'Explore Our Services',
  image: '/images/hero-dubai.webp',
};

const HERO_STATS = [
  { value: '850+', label: 'Satisfaction Clients' }, // TODO: confirm with client; CONFIRM WITH CLIENT (legacy statistic)
  { value: '850+', label: 'Satisfaction Clients' }, // TODO: confirm with client; CONFIRM WITH CLIENT (repeated legacy statistic)
  { value: '40+', label: 'Completed Clients' }, // TODO: confirm with client; CONFIRM WITH CLIENT (legacy statistic)
  { value: '19+', label: 'Expert Staffs' }, // TODO: confirm with client; CONFIRM WITH CLIENT (legacy statistic)
];

export default function Hero() {
  const reduce = usePrefersReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: EASE },
        };

  return (
    <section id="hero" aria-label="Introduction" className="section-divider relative isolate bg-navy-950 text-dark-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.div
          className="reduced-motion-visible absolute inset-0 will-change-transform"
          initial={reduce ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: reduce ? 0 : 8, ease: 'linear' }}
        >
          <Image
            src={HERO.image}
            alt=""
            fill
            fetchPriority="high"
            loading="eager"
            sizes="100vw"
            className="hero-background-image object-cover"
          />
        </motion.div>
      </div>
      <div aria-hidden className="hero-background-overlay pointer-events-none absolute inset-0 z-10" />
      <div aria-hidden className="navy-grain pointer-events-none absolute inset-0 z-[15]" />
      <div aria-hidden className="geometric-pattern pointer-events-none absolute inset-0 z-20 opacity-[0.65]" />
      <Container className="relative z-30">
        <div className="grid items-center gap-12 pb-18 pt-24 sm:gap-14 sm:pb-24 lg:min-h-[calc(100svh-80px)] lg:grid-cols-12 lg:gap-10 lg:py-32">
          {/* Copy */}
          <div className="hero-copy lg:col-span-6">
            <motion.div {...rise(0.1)} className="reduced-motion-visible">
              <Eyebrow tone="dark">{HERO.eyebrow}</Eyebrow>
            </motion.div>

            <h1 className="mt-8 font-display text-[clamp(2.75rem,5vw,4.5rem)] font-medium leading-[1.1] tracking-[-0.01em]">
              {HERO.lines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className="reduced-motion-visible block will-change-transform"
                    initial={reduce ? false : { y: '115%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.13, ease: EASE }}
                  >
                    {i === HERO.lines.length - 1 ? (
                      <>
                        <em className="italic text-gold-200">Dubai</em> & UAE
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p {...rise(0.55)} className="reduced-motion-visible mt-7 max-w-[520px] text-lg leading-7 text-secondary">
              {HERO.body}
            </motion.p>

            <motion.div {...rise(0.7)} className="reduced-motion-visible mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact#form" size="lg" className="hero-primary-button !text-[15px] !font-medium !tracking-wide">
                {HERO.primary}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Button>
              <Button href="/services" variant="outlineLight" size="lg" className="!text-[15px] !font-medium !tracking-wide">
                {HERO.secondary}
              </Button>
            </motion.div>

          </div>
        </div>
      </Container>
      <Container className="relative z-30 -mb-12">
        <motion.dl {...rise(0.85)} className="reduced-motion-visible grid grid-cols-2 rounded-card border-t-2 border-gold-500 bg-white shadow-soft sm:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="flex min-h-24 flex-col justify-center px-5 py-4 sm:px-7 lg:px-9">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-light-body sm:text-[11px]">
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
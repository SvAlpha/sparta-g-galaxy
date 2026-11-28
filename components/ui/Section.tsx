import clsx from 'clsx';
import type { ReactNode } from 'react';

type SectionProps = {
  id?: string;
  tone?: 'ivory' | 'white' | 'navy';
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
};

const TONES = {
  ivory: 'bg-ivory text-slate',
  white: 'bg-white text-slate',
  navy: 'bg-navy text-ivory',
};

export default function Section({ id, tone = 'ivory', className, ariaLabel, children }: SectionProps) {
  return (
    <section id={id} aria-label={ariaLabel} className={clsx('scroll-mt-24 py-24 lg:py-28', TONES[tone], className)}>
      {children}
    </section>
  );
}
import clsx from 'clsx';
import type { ReactNode } from 'react';

type SectionProps = {
  id?: string;
  tone?: 'ivory' | 'white' | 'navy';
  className?: string;
  ariaLabel?: string;
  pattern?: boolean;
  children: ReactNode;
};

const TONES = {
  ivory: 'bg-ivory text-ink',
  white: 'bg-white text-ink',
  navy: 'navy-grain bg-navy-950 text-dark-foreground',
};

export default function Section({ id, tone = 'ivory', className, ariaLabel, pattern = false, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={clsx(
        'scroll-mt-24 py-20 sm:py-24 lg:py-32',
        TONES[tone],
        pattern && 'geometric-pattern',
        className,
      )}
    >
      {children}
    </section>
  );
}
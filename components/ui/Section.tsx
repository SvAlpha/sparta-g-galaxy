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
        'section-divider scroll-mt-24 py-18 sm:py-24 lg:py-28 xl:py-36',
        TONES[tone],
        pattern && 'geometric-pattern',
        className,
      )}
    >
      {children}
    </section>
  );
}
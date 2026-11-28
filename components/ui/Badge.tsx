import clsx from 'clsx';
import type { ComponentPropsWithoutRef } from 'react';

type BadgeProps = ComponentPropsWithoutRef<'span'> & {
  tone?: 'gold' | 'light' | 'dark';
};

const TONES = {
  gold: 'border-gold-500/60 bg-gold-500/10 text-gold-700',
  light: 'border-sand bg-ivory text-muted',
  dark: 'border-gold-500/40 bg-white/5 text-gold-200',
};

export default function Badge({ className, tone = 'gold', ...props }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex min-h-7 items-center rounded-btn border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]',
        TONES[tone],
        className,
      )}
      {...props}
    />
  );
}

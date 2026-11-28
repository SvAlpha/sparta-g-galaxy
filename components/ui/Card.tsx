import clsx from 'clsx';
import type { ComponentPropsWithoutRef } from 'react';

type CardProps = ComponentPropsWithoutRef<'article'> & {
  tone?: 'light' | 'accent' | 'dark';
};

const TONES = {
  light: 'border-sand bg-white shadow-sm shadow-navy-950/[0.03]',
  accent: 'border-gold-500/30 bg-white shadow-sm shadow-navy-950/[0.03]',
  dark: 'border-gold-500/50 bg-navy-950 text-dark-foreground shadow-sm shadow-black/10',
};

export default function Card({ className, tone = 'light', ...props }: CardProps) {
  return (
    <article
      className={clsx(
        'rounded-card border transition-[border-color,box-shadow,transform] duration-300 motion-reduce:transition-none',
        TONES[tone],
        className,
      )}
      {...props}
    />
  );
}

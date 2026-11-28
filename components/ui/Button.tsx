import clsx from 'clsx';
import Link from 'next/link';
import type { ReactNode } from 'react';

type ButtonProps = {
  href?: string;
  external?: boolean;
  variant?: 'gold' | 'navy' | 'outline' | 'outlineLight';
  size?: 'md' | 'lg';
  className?: string;
  children: ReactNode;
};

const VARIANTS = {
  gold: 'bg-gold text-navy hover:bg-gold-600',
  navy: 'bg-navy text-ivory hover:bg-navy-800',
  outline: 'border border-navy/30 text-navy hover:border-navy hover:bg-navy/[0.04]',
  outlineLight: 'border border-white/40 text-ivory hover:border-white hover:bg-white/[0.06]',
};

export default function Button({ href, external, variant = 'gold', size = 'md', className, children }: ButtonProps) {
  const classes = clsx(
    'inline-flex items-center justify-center gap-2.5 rounded-btn font-body text-[14px] font-semibold tracking-[0.02em] transition-colors duration-200 motion-reduce:transition-none',
    size === 'lg' ? 'h-[54px] px-8' : 'h-12 px-6',
    VARIANTS[variant],
    className,
  );

  if (href && external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes}>
      {children}
    </button>
  );
}
import clsx from 'clsx';
import Link from 'next/link';
import type { ReactNode } from 'react';

type ButtonProps = {
  href?: string;
  external?: boolean;
  variant?: 'primary' | 'outline' | 'ghost' | 'outlineLight' | 'outlineGold';
  size?: 'md' | 'lg';
  className?: string;
  children: ReactNode;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
};

const VARIANTS = {
  primary: 'border border-gold-500 bg-gold-500 text-navy-950 hover:border-gold-200 hover:bg-gold-200',
  outline: 'border border-gold-700 text-gold-700 hover:bg-gold-700 hover:text-dark-foreground',
  ghost: 'text-ink hover:bg-navy-950/[0.05]',
  outlineLight: 'border border-gold-500 text-dark-foreground hover:bg-gold-500/10',
  outlineGold: 'border border-gold-500 text-gold-200 hover:bg-gold-500/10',
};

export default function Button({
  href,
  external,
  variant = 'primary',
  size = 'md',
  className,
  children,
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const classes = clsx(
    'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-btn border font-body text-sm font-semibold tracking-[0.02em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:ring-offset-2 motion-reduce:transition-none disabled:pointer-events-none disabled:opacity-50',
    size === 'lg' ? 'h-14 px-8' : 'h-11 px-6',
    VARIANTS[variant],
    className,
  );

  if (href && (external || href.startsWith('tel:') || href.startsWith('mailto:'))) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-disabled={disabled}
      >
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={classes} aria-disabled={disabled}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={classes} disabled={disabled}>
      {children}
    </button>
  );
}
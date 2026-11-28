import clsx from 'clsx';
import type { ComponentPropsWithoutRef } from 'react';

type CardProps = ComponentPropsWithoutRef<'article'>;

export default function Card({ className, ...props }: CardProps) {
  return (
    <article
      className={clsx(
        'rounded-card border border-sand bg-white shadow-sm shadow-navy-950/[0.03] transition-[border-color,box-shadow,transform] duration-300 motion-reduce:transition-none',
        className,
      )}
      {...props}
    />
  );
}

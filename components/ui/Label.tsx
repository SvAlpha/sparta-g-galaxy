import clsx from 'clsx';
import type { ComponentPropsWithoutRef } from 'react';

type LabelProps = ComponentPropsWithoutRef<'label'>;

export default function Label({ className, ...props }: LabelProps) {
  return (
    <label
      className={clsx('block text-sm font-semibold text-ink', className)}
      {...props}
    />
  );
}

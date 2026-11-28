import clsx from 'clsx';
import type { ReactNode } from 'react';

export default function Container({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={clsx('mx-auto w-full max-w-container px-6 sm:px-8 lg:px-16', className)}>
      {children}
    </div>
  );
}
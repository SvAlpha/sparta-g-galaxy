import clsx from 'clsx';
import type { ReactNode } from 'react';

export default function Container({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={clsx('mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10', className)}>
      {children}
    </div>
  );
}
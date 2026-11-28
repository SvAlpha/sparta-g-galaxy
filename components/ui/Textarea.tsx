import clsx from 'clsx';
import type { ComponentPropsWithoutRef } from 'react';

type TextareaProps = ComponentPropsWithoutRef<'textarea'>;

export default function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={clsx(
        'min-h-36 w-full resize-y rounded-btn border border-sand-deep bg-white px-4 py-3 text-base text-ink placeholder:text-muted focus-visible:border-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700/30 aria-[invalid=true]:border-red-700 aria-[invalid=true]:focus-visible:ring-red-700/30 disabled:cursor-not-allowed disabled:bg-ivory disabled:text-muted',
        className,
      )}
      {...props}
    />
  );
}

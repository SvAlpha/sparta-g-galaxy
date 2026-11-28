import { ArrowRight } from 'lucide-react';
import clsx from 'clsx';
import Link from 'next/link';

export default function ArrowLink({
  href,
  tone = 'dark',
  children,
}: {
  href: string;
  tone?: 'dark' | 'light';
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        'group inline-flex min-h-11 items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700',
        tone === 'dark' ? 'text-navy-950 hover:text-gold-700' : 'text-gold-200 hover:text-ivory',
      )}
    >
      {children}
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5 motion-reduce:transition-none" />
    </Link>
  );
}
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
        'group inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em]',
        tone === 'dark' ? 'text-navy hover:text-gold-700' : 'text-gold hover:text-ivory',
      )}
    >
      {children}
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5 motion-reduce:transition-none" />
    </Link>
  );
}
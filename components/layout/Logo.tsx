import clsx from 'clsx';
import Link from 'next/link';
import { SITE } from '@/content/site';

/**
 * Interim wordmark for the review build.
 * PRODUCTION: swap the monogram block for the approved logo asset
 * (e.g. <Image src="/logos/sparta-g.png" ... />) — the lockup spacing is already set.
 */
export default function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label={`${SITE.companyName} — home`} className={clsx('inline-flex items-center gap-3 whitespace-nowrap', className)}>
      <span
        aria-hidden
        className={clsx(
          'grid h-10 w-10 shrink-0 place-items-center rounded-[6px] border font-display text-xl italic',
          light ? 'border-gold/70 text-gold' : 'border-gold text-gold-700',
        )}
      >
        G
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={clsx(
            'whitespace-nowrap font-display text-[15px] font-semibold tracking-[0.04em] sm:text-[19px] lg:text-[21px] lg:tracking-[0.06em]',
            light ? 'text-dark-foreground' : 'text-navy',
          )}
        >
          {SITE.companyName.toUpperCase()}
        </span>
        <span
          className={clsx(
            'mt-1.5 hidden text-[9px] font-semibold uppercase tracking-[0.34em] lg:block',
            light ? 'text-secondary' : 'text-slate-soft',
          )}
        >
          Consultancy · UAE
        </span>
      </span>
    </Link>
  );
}
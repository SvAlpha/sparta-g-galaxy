import clsx from 'clsx';

/**
 * Editorial eyebrow: gold hairline + letterspaced label.
 * Gold is decorative here — text stays slate/gold-deep on light grounds
 * to hold WCAG contrast; gold text is only used on navy.
 */
export default function Eyebrow({
  tone = 'light',
  center,
  className,
  children,
}: {
  tone?: 'light' | 'dark';
  center?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-eyebrow',
        center && 'justify-center',
        tone === 'light' ? 'text-gold-700' : 'text-gold-200',
        className,
      )}
    >
      <span aria-hidden className="h-px w-8 bg-gold-500" />
      {children}
      {center && <span aria-hidden className="h-px w-8 bg-gold-500" />}
    </span>
  );
}
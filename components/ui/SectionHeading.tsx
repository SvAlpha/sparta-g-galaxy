import clsx from 'clsx';
import Eyebrow from './Eyebrow';
import Reveal from './Reveal';

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  className?: string;
};

export default function SectionHeading({ eyebrow, title, lead, tone = 'light', align = 'left', className }: Props) {
  return (
    <Reveal
      className={clsx(
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-start',
        className,
      )}
    >
      <Eyebrow tone={tone} center={align === 'center'}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={clsx(
          'mt-5 font-display text-4xl font-medium leading-[1.06] tracking-[-0.01em] sm:text-5xl',
          tone === 'light' ? 'text-navy-950' : 'text-dark-foreground',
        )}
      >
        {title}
      </h2>
      <div
        aria-hidden
        className={clsx('hairline-gradient mt-6 h-px w-16', align === 'center' && 'mx-auto')}
      />
      {lead && (
        <p className={clsx('mt-5 text-base leading-relaxed sm:text-lg', tone === 'light' ? 'text-light-body' : 'text-secondary')}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}
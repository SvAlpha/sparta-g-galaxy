import { ArrowRight, Banknote, Building2, Compass, FileCheck2, Globe, Landmark, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import type { ServiceItem } from '@/content/services';

const SERVICE_ICONS: Record<ServiceItem['icon'], LucideIcon> = {
  company: Building2,
  freezone: Compass,
  mainland: Landmark,
  offshore: Globe,
  banking: Banknote,
  pro: FileCheck2,
};

export default function ServiceCard({ service, index }: { service: ServiceItem; index: number }) {
  const Icon = SERVICE_ICONS[service.icon];

  return (
    <Card tone="light" className="service-card flex h-full min-h-60 flex-col border-t-2 border-t-gold-500 p-6 sm:p-7">
      <div className="flex items-center justify-between">
        <span className="service-card-number font-display text-sm tabular-nums text-gold-700">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="service-card-icon grid h-12 w-12 place-items-center rounded-card bg-gold-500/10">
          <Icon aria-hidden strokeWidth={1.5} className="h-7 w-7 text-gold-700" />
        </span>
      </div>
      <h3 className="service-card-title mt-7 font-display text-2xl font-medium leading-tight text-navy-950">
        {service.label}
      </h3>
      <p className="service-card-description mt-2 text-sm leading-relaxed text-light-body">
        {service.short}
      </p>
      <Link
        href={`/services/${service.slug}`}
        className="service-card-link mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-sm font-semibold text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700"
      >
        Learn more
        <ArrowRight aria-hidden className="h-4 w-4 rtl:rotate-180" />
      </Link>
    </Card>
  );
}

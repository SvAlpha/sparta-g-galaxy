import { notFound } from 'next/navigation';
import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { SERVICES } from '@/content/homepage';
import { createSeoMetadata } from '@/lib/seo';

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

function getService(slug: string) {
  return SERVICES.find((service) => service.href === `/services/${slug}`);
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.href.split('/').pop() ?? '' }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return createSeoMetadata({
    title: 'Service',
    description: 'Services from Sparta G Consultancy.',
    canonicalPath: `/services/${slug}`,
  });

  return createSeoMetadata({
    title: service.label,
    description: service.short,
    canonicalPath: `/services/${slug}`,
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <PlaceholderPage
      title={service.label}
      subtitle={service.short}
      breadcrumb={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: service.label },
      ]}
    />
  );
}

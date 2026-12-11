import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Services',
  description: 'Services from Sparta G Consultancy.',
  canonicalPath: '/services',
});

export default function ServicesPage() {
  return (
    <PlaceholderPage
      title="Services"
      subtitle="Services from Sparta G Consultancy."
      breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
    />
  );
}

import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Packages',
  description: 'Package information from Sparta G Consultancy.',
  canonicalPath: '/packages',
});

export default function PackagesPage() {
  return (
    <PlaceholderPage
      title="Packages"
      subtitle="Package information from Sparta G Consultancy."
    />
  );
}

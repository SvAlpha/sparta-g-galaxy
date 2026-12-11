import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Careers',
  description: 'Career information from Sparta G Consultancy.',
  canonicalPath: '/careers',
});

export default function CareersPage() {
  return (
    <PlaceholderPage
      title="Careers"
      subtitle="Career information from Sparta G Consultancy."
    />
  );
}

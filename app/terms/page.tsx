import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Terms of Service',
  description: 'Terms of service information for Sparta G Consultancy.',
  canonicalPath: '/terms',
});

export default function TermsPage() {
  return (
    <PlaceholderPage
      title="Terms of Service"
      subtitle="Terms of service information for Sparta G Consultancy."
    />
  );
}

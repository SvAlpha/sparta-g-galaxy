import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Contact',
  description: 'Contact information for Sparta G Consultancy.',
  canonicalPath: '/contact',
});

export default function ContactPage() {
  return (
    <PlaceholderPage
      title="Contact"
      subtitle="Contact information for Sparta G Consultancy."
    />
  );
}

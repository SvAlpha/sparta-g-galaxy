import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'About',
  description: 'About Sparta G Consultancy.',
  canonicalPath: '/about',
});

export default function AboutPage() {
  return (
    <PlaceholderPage
      title="About"
      subtitle="About Sparta G Consultancy."
    />
  );
}

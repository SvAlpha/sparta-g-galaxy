import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Blog',
  description: 'Articles and updates from Sparta G Consultancy.',
  canonicalPath: '/blogs',
});

export default function BlogsPage() {
  return (
    <PlaceholderPage
      title="Blog"
      subtitle="Articles and updates from Sparta G Consultancy."
    />
  );
}

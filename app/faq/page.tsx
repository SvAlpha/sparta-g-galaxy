import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'FAQ',
  description: 'Frequently asked questions.',
  canonicalPath: '/faq',
});

export default function FaqPage() {
  return (
    <PlaceholderPage
      title="FAQ"
      subtitle="Frequently asked questions."
    />
  );
}

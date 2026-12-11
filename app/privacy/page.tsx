import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { createSeoMetadata } from '@/lib/seo';

export const metadata = createSeoMetadata({
  title: 'Privacy Policy',
  description: 'Privacy policy information for Sparta G Consultancy.',
  canonicalPath: '/privacy',
});

export default function PrivacyPage() {
  return (
    <PlaceholderPage
      title="Privacy Policy"
      subtitle="Privacy policy information for Sparta G Consultancy."
    />
  );
}

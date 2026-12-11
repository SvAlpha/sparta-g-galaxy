import ContentComingSoon from '@/components/layout/ContentComingSoon';

type PlaceholderPageProps = {
  title: string;
  subtitle: string;
  breadcrumb?: { label: string; href?: string }[];
};

export default function PlaceholderPage({ title, subtitle, breadcrumb }: PlaceholderPageProps) {
  return (
    <ContentComingSoon
      title={title}
      subtitle={subtitle}
      breadcrumb={breadcrumb ?? [{ label: 'Home', href: '/' }, { label: title }]}
    />
  );
}

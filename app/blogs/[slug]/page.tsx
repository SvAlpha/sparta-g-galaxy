import { BLOG_FALLBACKS } from '@/content/homepage';
import PlaceholderPage from '@/components/layout/PlaceholderPage';
import { createSeoMetadata } from '@/lib/seo';

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

function titleFromSlug(slug: string) {
  return BLOG_FALLBACKS.find((post) => post.slug === slug)?.title
    ?? slug.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

export function generateStaticParams() {
  return BLOG_FALLBACKS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const title = titleFromSlug(slug);

  return createSeoMetadata({
    title,
    description: `Article from Sparta G Consultancy: ${title}.`,
    canonicalPath: `/blogs/${slug}`,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const title = titleFromSlug(slug);

  return (
    <PlaceholderPage
      title={title}
      subtitle="Article from Sparta G Consultancy."
      breadcrumb={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blogs' },
        { label: title },
      ]}
    />
  );
}

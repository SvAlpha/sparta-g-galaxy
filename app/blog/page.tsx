import BlogCard from '@/components/blog/BlogCard';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import { BLOG_ARTICLES, BLOG_PAGE_CONTENT } from '@/content/blog';
import { createNoIndexMetadata } from '@/lib/seo';

export function generateMetadata() {
  return createNoIndexMetadata({
    title: 'Blog',
    description: BLOG_PAGE_CONTENT.subtitle,
    canonicalPath: '/blog',
  });
}

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title={BLOG_PAGE_CONTENT.title}
        subtitle={BLOG_PAGE_CONTENT.subtitle}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />

      <Section tone="ivory" ariaLabel={BLOG_PAGE_CONTENT.title}>
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_ARTICLES.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.08} className="h-full">
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

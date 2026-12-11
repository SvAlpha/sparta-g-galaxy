import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import BlogCard from '@/components/blog/BlogCard';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import { BLOG_ARTICLES, BLOG_PAGE_CONTENT } from '@/content/blog';
import { SITE } from '@/content/site';
import { createSeoMetadata } from '@/lib/seo';

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

function getArticle(slug: string) {
  return BLOG_ARTICLES.find((post) => post.slug === slug);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-AE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function generateStaticParams() {
  return BLOG_ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getArticle(slug);
  if (!post) notFound();

  const title = `${post.title} | ${SITE.name}`;
  return {
    ...createSeoMetadata({
      title,
      description: post.excerpt,
      canonicalPath: `/blog/${post.slug}`,
    }),
    title: { absolute: title },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getArticle(slug);
  if (!post) notFound();

  const relatedPosts = BLOG_ARTICLES.filter((article) => article.slug !== post.slug);

  return (
    <>
      <PageHeader
        title={post.title}
        subtitle={post.excerpt}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
          { label: post.title },
        ]}
      />

      <Section tone="ivory" ariaLabel={post.title}>
        <Container>
          <article className="mx-auto max-w-[45rem]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-gold-500/25 pb-5 text-xs uppercase tracking-[0.14em] text-muted">
              <span className="font-semibold text-gold-700">{post.category}</span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </div>
            <div className="mt-8 space-y-9">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-2xl font-medium text-navy-950 sm:text-3xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-8 text-light-body">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </Container>
      </Section>

      <Section tone="white" ariaLabel="Related articles">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-700">
                More to explore
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium text-navy-950 sm:text-4xl">
                Related <em className="italic text-gold-700">articles.</em>
              </h2>
            </div>
            <Button href="/blog" variant="outline">
              All articles
            </Button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {relatedPosts.map((related) => (
              <BlogCard key={related.slug} post={related} />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="navy" className="relative overflow-hidden" ariaLabel={BLOG_PAGE_CONTENT.ctaEyebrow}>
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-200">
              {BLOG_PAGE_CONTENT.ctaEyebrow}
            </p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-dark-foreground sm:text-5xl">
              {BLOG_PAGE_CONTENT.ctaTitleBefore}{' '}
              <em className="italic text-gold-200">{BLOG_PAGE_CONTENT.ctaTitleAccent}</em>
            </h2>
            <div aria-hidden className="hairline-gradient mx-auto mt-6 h-px w-16" />
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
              {BLOG_PAGE_CONTENT.ctaBody}
            </p>
            <Button href="/contact" size="lg" className="mt-8">
              {BLOG_PAGE_CONTENT.ctaLabel}
              <ArrowRight aria-hidden className="h-4 w-4 rtl:rotate-180" />
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

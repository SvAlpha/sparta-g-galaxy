import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';
import BlogCard from '@/components/blog/BlogCard';
import { getFeaturedPosts } from '@/lib/blog';

export default async function Blogs() {
  const posts = await getFeaturedPosts();

  return (
    <Section tone="ivory" id="blogs" ariaLabel="From the journal">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="From the journal"
            title={
              <>
                Guides for moving to <em className="italic text-gold-700">Dubai.</em>
              </>
            }
          />
          <Reveal delay={0.1}>
            <ArrowLink href="/blog">All articles</ArrowLink>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08} className="h-full">
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
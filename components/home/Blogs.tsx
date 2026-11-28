import Image from 'next/image';
import Link from 'next/link';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import ArrowLink from '@/components/ui/ArrowLink';
import { getFeaturedPosts } from '@/lib/blog';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-AE', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default async function Blogs() {
  const posts = await getFeaturedPosts();

  return (
    <Section tone="ivory" id="blogs" ariaLabel="From the journal">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="From the journal"
            title="Guides for moving to Dubai."
          />
          <Reveal delay={0.1}>
            <ArrowLink href="/blogs">All articles</ArrowLink>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-card border border-sand bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-refined motion-reduce:hover:translate-y-0">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.16em]">
                    <span className="font-semibold text-gold-700">{post.category}</span>
                    <time dateTime={post.publishedAt} className="text-slate-soft">
                      {formatDate(post.publishedAt)}
                    </time>
                  </div>
                  <h3 className="mt-4 font-display text-[23px] font-medium leading-snug text-navy decoration-gold/60 underline-offset-[6px] group-hover:underline">
                    <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-soft">{post.excerpt}</p>
                  <div className="mt-7 flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.14em] text-slate-soft">
                      {post.readTime} read
                    </span>
                    <ArrowLink href={`/blogs/${post.slug}`}>Read</ArrowLink>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
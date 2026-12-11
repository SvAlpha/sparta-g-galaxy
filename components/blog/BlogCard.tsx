import Image from 'next/image';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import ArrowLink from '@/components/ui/ArrowLink';
import type { BlogArticle } from '@/content/blog';
import type { BlogPost } from '@/content/homepage';

type BlogCardData = Pick<BlogArticle, 'title' | 'slug' | 'excerpt' | 'category' | 'publishedAt' | 'image' | 'imageAlt'> & {
  readTime?: BlogPost['readTime'];
};

export default function BlogCard({ post }: { post: BlogCardData }) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-AE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <Card className="group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:border-gold-500/70 hover:shadow-soft motion-reduce:hover:translate-y-0">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.16em]">
          <Badge>{post.category}</Badge>
          <time dateTime={post.publishedAt} className="text-muted">
            {formattedDate}
          </time>
        </div>
        <h3 className="mt-4 font-display text-[23px] font-semibold leading-snug text-navy-950 decoration-gold-500/60 underline-offset-[6px] group-hover:underline">
          <Link
            href={`/blog/${post.slug}`}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-light-body">{post.excerpt}</p>
        <div className="mt-7 flex items-center justify-between">
          {post.readTime && (
            <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
              {post.readTime} read
            </span>
          )}
          <ArrowLink href={`/blog/${post.slug}`}>Read</ArrowLink>
        </div>
      </div>
    </Card>
  );
}

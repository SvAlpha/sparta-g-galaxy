import { sanityClient, FEATURED_POSTS_QUERY } from './sanity';
import { BLOG_FALLBACKS, type BlogPost } from '@/content/homepage';

export async function getFeaturedPosts(): Promise<BlogPost[]> {
  if (sanityClient) {
    try {
      const posts = await sanityClient.fetch<BlogPost[]>(FEATURED_POSTS_QUERY);
      if (posts?.length) return posts;
    } catch {
      /* fall back to content layer for the review build */
    }
  }
  return BLOG_FALLBACKS;
}
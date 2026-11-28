import { createClient } from '@sanity/client';
import groq from 'groq';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? '';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production';

export const sanityClient = projectId
  ? createClient({ projectId, dataset, apiVersion: '2024-09-01', useCdn: true })
  : null;

export const FEATURED_POSTS_QUERY = groq`
  *[_type == "post" && defined(slug.current) && !defined(archivedAt)]
  | order(publishedAt desc)[0...3] {
    title,
    "slug": slug.current,
    excerpt,
    category,
    "publishedAt": publishedAt || createdAt,
    "readTime": readTime,
    "image": image.asset->url,
    "imageAlt": image.alt || title
  }
`;
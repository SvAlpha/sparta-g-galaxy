import type { Metadata } from 'next';
import { SITE } from '@/content/site';

const SITE_URL = new URL('https://spartagconsultancy.com');

type SeoMetadataOptions = {
  title: string;
  description: string;
  canonicalPath: string;
  openGraphDescription?: string;
  titleTemplate?: string;
  image?: string;
  imageAlt?: string;
};

export function createSeoMetadata({
  title,
  description,
  canonicalPath,
  openGraphDescription = description,
  titleTemplate,
  image = '/images/hero-dubai.webp',
  imageAlt = 'Dubai Marina at night',
}: SeoMetadataOptions): Metadata {
  const canonicalUrl = new URL(canonicalPath, SITE_URL);

  return {
    metadataBase: SITE_URL,
    title: titleTemplate ? { default: title, template: titleTemplate } : title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description: openGraphDescription,
      url: canonicalUrl,
      siteName: SITE.companyName,
      locale: 'en_AE',
      type: 'website',
      images: [{ url: image, alt: imageAlt }],
    },
    robots: { index: true, follow: true },
  };
}

export function createNoIndexMetadata(options: SeoMetadataOptions): Metadata {
  const title = `${options.title} | ${SITE.name}`;
  const metadata = createSeoMetadata({ ...options, title });

  return {
    ...metadata,
    title: { absolute: title },
    robots: { index: false, follow: true },
  };
}

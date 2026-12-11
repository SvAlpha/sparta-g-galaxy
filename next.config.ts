/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/blogs', destination: '/blog', permanent: true },
      { source: '/blogs/:slug', destination: '/blog/:slug', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'picsum.photos' },        // review-stage imagery
      { protocol: 'https', hostname: 'images.unsplash.com' },  // final licensed Dubai imagery
      { protocol: 'https', hostname: '**.sanitycdn.com' },     // Sanity CDN
    ],
  },
};
module.exports = nextConfig;
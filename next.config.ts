/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'picsum.photos' },        // review-stage imagery
      { protocol: 'https', hostname: 'images.unsplash.com' },  // final licensed Dubai imagery
      { protocol: 'https', hostname: '**.sanitycdn.com' },     // Sanity CDN
    ],
  },
};
module.exports = nextConfig;
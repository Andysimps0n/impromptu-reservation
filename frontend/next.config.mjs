/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Only two small images, so serve them as they are (no Cloudflare image service needed).
  images: { unoptimized: true },
  // The dev page at `/` stays available in `next dev`; deployed builds go straight to the site.
  redirects() {
    if (process.env.NODE_ENV !== 'production') return [];
    return [{ source: '/', destination: '/v2', permanent: false }];
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Only two small images, so serve them as they are (no Cloudflare image service needed).
  images: { unoptimized: true },
  // Old addresses from when the pages lived under /v2.
  redirects() {
    return [
      { source: '/v2', destination: '/', permanent: false },
      { source: '/v2/:path+', destination: '/:path+', permanent: false },
    ];
  },
};

export default nextConfig;

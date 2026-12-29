// Cloudflare build settings. Every page is prerendered at build time and never revalidated,
// so the prerendered pages are served from the Worker's own static files (no R2 bucket needed).
import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});

// Cloudflare Workers entry point. `npm run dev` / `npm start` still use index.js directly.
// Cloudflare passes each request to the port the Express app listens on.
import { httpServerHandler } from 'cloudflare:node';

const server = httpServerHandler({ port: Number(process.env.PORT) || 3001 });

export default {
  async fetch(request, env, ctx) {
    // Loaded on the first request, not at startup: Cloudflare runs startup code while checking
    // an upload, and lib/supabase.js throws if the Supabase values aren't available then.
    await import('./index.js');
    return server.fetch(request, env, ctx);
  },
};

// Cloudflare Workers entry point. `npm run dev` / `npm start` still use index.js directly.
// Importing index.js starts the Express app; Cloudflare then passes each request to that port.
import { httpServerHandler } from 'cloudflare:node';
import './index.js';

export default httpServerHandler({ port: Number(process.env.PORT) || 3001 });

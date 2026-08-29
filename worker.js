/**
 * Cloudflare Worker entry.
 *
 * `npm run build` emits a Web-standard fetch handler at `dist/server/server.js`
 * (TanStack Start SSR) plus static client assets in `dist/client/`. Cloudflare
 * serves matching static assets automatically and only invokes this Worker for
 * everything else, which we hand to the SSR handler.
 */
import server from "./dist/server/server.js";

export default {
  fetch(request, env, ctx) {
    return server.fetch(request, env, ctx);
  },
};

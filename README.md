# muxispace.com

Static website for Muxi Space, deployed as a Cloudflare Worker with static assets.

- Site files live in `public/` (this is what gets published).
- `wrangler.jsonc` tells Cloudflare to serve the `public/` folder.
- Every push to `main` deploys automatically.

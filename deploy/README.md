# Edge routing samples

Copy the config for your host into the location that host expects:

| File | How to use |
|------|------------|
| `vercel.json` | Copy to the project root as `vercel.json` (or merge into an existing one) before deploying to Vercel. |
| `cloudflare/_redirects` | Copy to `public/_redirects` so Vite emits it into `dist/`, or place it at the Cloudflare Pages publish root. |
| `nginx.conf.example` | Adapt into your site’s server block; point `root` at this project’s `dist/` output. |

Always list app-specific routes **before** any SPA `index.html` fallback so `/app-name` is not captured by the hub.
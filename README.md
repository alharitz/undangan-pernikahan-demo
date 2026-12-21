# Putri & Teddy Wedding Invitation

## Cloudflare Pages

Create a Pages project from this GitHub repository with these build settings.

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`

Add these variables in **Settings > Environment variables > Production**.

```env
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<supabase-publishable-key>
```

Use the Supabase publishable key only. Do not add a service-role key or another secret to a Pages variable exposed to the browser.

After the first deployment, use the generated `*.pages.dev` address for the public invitation and verify `/admin` directly. The `_redirects` file keeps the React entry point available when that route is opened without first visiting `/`.

The deployment URL is provided by Cloudflare after the Pages project is created.

## Local verification

```bash
npm install
npm run lint
npm run build
```

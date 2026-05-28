# MH Tools Deployment Guide

MH Tools is a Next.js App Router site. Tools run client-side, and the launch build should stay registry-safe before deployment.

## Local Test Commands

Run from the project root:

```powershell
npm install
npm run lint
npm run typecheck
npm run check:tools
npm run build
npm run start
```

In another terminal, smoke test the running app:

```powershell
npm run routes-smoke
```

The smoke script checks core pages, legal pages, categories, collections, guides, invalid not-found routes, sitemap, robots, and every registered tool route.

If port `3000` is busy:

```powershell
npm run start -- -p 3016
$env:SITE_URL="http://127.0.0.1:3016"
npm run routes-smoke
```

## Environment Variables

Use only public launch variables:

```env
NEXT_PUBLIC_SITE_URL=https://your-real-domain.com
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_GSC_VERIFICATION=
NEXT_PUBLIC_CONTACT_EMAIL=
```

For local development:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Notes:

- `NEXT_PUBLIC_SITE_URL` controls canonical URLs, sitemap URLs, robots sitemap location, and schema URLs.
- `NEXT_PUBLIC_GA_ID` is optional. If empty, analytics should no-op.
- `NEXT_PUBLIC_GSC_VERIFICATION` is optional but recommended for Search Console meta verification.
- `NEXT_PUBLIC_CONTACT_EMAIL` is optional and only powers public mailto feedback/request links.

## VPS Deployment Flow

On the server:

```bash
cd /var/www/mh-tools
git pull
npm install
cp .env.example .env.production
nano .env.production
npm run lint
npm run typecheck
npm run check:tools
npm run build
```

Start or reload with PM2:

```bash
pm2 start ecosystem.config.cjs --env production
pm2 save
pm2 status
pm2 logs mh-tools
```

After later updates:

```bash
git pull
npm install
npm run build
pm2 restart mh-tools
pm2 logs mh-tools
```

## PM2 Notes

The included `ecosystem.config.cjs` runs the Next.js production server.

- App name: `mh-tools`
- Default port: `3000`
- Override port: set `PORT=3016` before `pm2 start`
- No secrets belong in the PM2 config.

Manual PM2 alternative:

```bash
PORT=3000 pm2 start "npm run start -- -p 3000" --name mh-tools
pm2 restart mh-tools
pm2 logs mh-tools
```

## Nginx Reverse Proxy Checklist

Example server block:

```nginx
server {
    server_name tools.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Checklist:

- Proxy to the same local port PM2 uses.
- Keep `Host` and forwarded headers.
- Enable SSL with your normal certificate flow.
- Test config: `sudo nginx -t`.
- Reload: `sudo systemctl reload nginx`.
- Verify:

```bash
curl -I https://your-real-domain.com
curl -I https://your-real-domain.com/sitemap.xml
curl -I https://your-real-domain.com/robots.txt
```

## Build Error Recovery

If build fails with missing chunks, `readlink` errors, or `Cannot find module for page` after prior interrupted builds:

```powershell
Remove-Item -LiteralPath .\.next -Recurse -Force
npm run build
```

On VPS:

```bash
rm -rf .next
npm run build
```

If it repeats:

- Stop running Next.js processes.
- Reinstall dependencies: `rm -rf node_modules package-lock.json && npm install`.
- Check Node version.
- Check `.env.production` values.
- Do not deploy while build errors repeat.

## Post-Deployment Verification

Open and verify:

- `/`
- `/tools`
- `/categories`
- `/collections/seo-tools`
- `/collections/creator-tools`
- `/guides`
- `/popular`
- `/new`
- `/tools/word-counter`
- `/tools/image-compressor`
- `/tools/meta-tags-generator`
- `/tools/schema-markup-generator`
- `/tools/jwt-decoder`
- `/tools/emi-calculator`
- `/sitemap.xml`
- `/robots.txt`

Run live smoke:

```bash
SITE_URL=https://your-real-domain.com npm run routes-smoke
```

Treat this as the final route gate before launch. If one tool route fails, repair that tool or registry entry before promoting the build.

Manual checks:

- Dark mode toggles.
- Search and filters work.
- Image upload tools process locally.
- Copy and download buttons work.
- Favorites and recent tools persist per browser.
- GA realtime receives a page view if GA is configured.
- Search Console verification works if GSC token is configured.

## Rollback

- Keep the previous working PM2 process or deployment snapshot available.
- If core routes fail, rollback first, then inspect logs.
- If only copy/docs are wrong, patch forward after build and smoke pass.

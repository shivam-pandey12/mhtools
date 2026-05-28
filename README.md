# MH Tools

MH Tools is a premium Next.js App Router tool library by MH HORIZON. It uses a registry-driven architecture for tools, categories, collections, guides, sitemap, metadata, and route smoke checks.

## Production Checks

Run these before hosting or pushing a release:

```powershell
npm install
npm run lint
npm run typecheck
npm run check:tools
npm run build
```

Then smoke test the production server:

```powershell
npm run start -- -p 3016
```

In a second terminal:

```powershell
$env:SITE_URL="http://127.0.0.1:3016"
npm run routes-smoke
```

The route smoke script checks core pages, legal pages, categories, collections, guides, sitemap, robots, invalid routes, and every registered tool route.

## Environment

Copy `.env.example` to `.env.local` for local work or configure the same variables on your host:

```env
NEXT_PUBLIC_SITE_URL=https://tools.mhhorizon.com
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_GSC_VERIFICATION=
NEXT_PUBLIC_CONTACT_EMAIL=
```

Only `NEXT_PUBLIC_*` values are used. Do not commit real private secrets.

## Hosting

For VPS hosting, see `docs/deployment-guide.md`. The project includes `ecosystem.config.cjs` for PM2 and keeps deployment notes for Nginx, cache recovery, smoke testing, Search Console, and Analytics.

## GitHub Upload

This folder is currently ready to be initialized as its own Git repository:

```powershell
git init
git add .
git commit -m "Prepare MH Tools for production launch"
git branch -M main
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

Before pushing, confirm `.env.local`, `.env.production`, `.next`, and `node_modules` are not staged.

For a more detailed checklist, see `docs/github-upload-guide.md`.

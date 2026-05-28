# GitHub Upload Guide

Use this when you are ready to publish the MH Tools source code to GitHub.

## Before Uploading

Run the production checks:

```powershell
npm run lint
npm run typecheck
npm run check:tools
npm run build
```

Then run a local production smoke test:

```powershell
npm run start -- -p 3016
```

In a second terminal:

```powershell
$env:SITE_URL="http://127.0.0.1:3016"
npm run routes-smoke
```

The smoke test checks every registered tool route, plus core pages, categories, collections, guides, sitemap, robots, and invalid routes.

## Initialize Git

This folder is not currently a Git repository. From the project root:

```powershell
git init
git add .
git status
```

Confirm these are not staged:

- `.env.local`
- `.env.production`
- `.next/`
- `node_modules/`
- temporary log files

The included `.gitignore` is set up to ignore those files.

## First Commit

```powershell
git commit -m "Prepare MH Tools for production launch"
git branch -M main
```

## Connect GitHub Remote

Create an empty GitHub repository first, then run:

```powershell
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

If the remote already exists:

```powershell
git remote -v
git remote set-url origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

## After Uploading

- Check GitHub does not show `.env.local`, `.env.production`, `.next`, or `node_modules`.
- Add production env vars only inside the hosting provider or VPS environment.
- Deploy from the `main` branch only after the build and route smoke checks pass.

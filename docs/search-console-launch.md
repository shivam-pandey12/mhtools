# Google Search Console Launch Guide

Use Search Console after the production domain is live and `NEXT_PUBLIC_SITE_URL` points to the real origin.

## Add The Property

Choose one:

- Domain property: best long-term option, verified through DNS.
- URL prefix property: good if you only control a subdomain such as `https://tools.example.com`.

## Verify Ownership

Recommended:

- DNS verification for a domain property.

Alternative:

- Add the meta verification token to `NEXT_PUBLIC_GSC_VERIFICATION`.
- Rebuild and deploy.
- Confirm the homepage HTML includes the Google verification meta tag.

Do not hardcode the verification token in source files.

## Submit Sitemap

Submit:

```text
/sitemap.xml
```

Open the sitemap first and confirm URLs use the production domain.

## Inspect Important URLs First

Use URL Inspection for:

- Homepage
- `/tools`
- `/categories`
- `/tools/image-compressor`
- `/tools/meta-tags-generator`
- `/tools/word-counter`
- `/guides`
- One or two guide pages

Request indexing carefully. Do not spam every URL on launch day; submit the homepage, top tool pages, and best guides first.

## What To Check After 24-72 Hours

- Sitemaps: submitted and read successfully.
- Pages: indexed, crawled, discovered, excluded.
- Performance: queries, clicks, impressions, average position.
- Top pages: which tools or guides start appearing.
- Enhancements/schema: only if Search Console reports structured data.

## Common Issues

### Discovered, Currently Not Indexed

Google knows the URL but has not crawled it yet. Improve internal links and wait.

### Crawled, Currently Not Indexed

Google crawled the page but did not index it yet. Improve uniqueness, useful text, internal links, and page quality.

### Duplicate Without User-Selected Canonical

Check canonical URLs, `NEXT_PUBLIC_SITE_URL`, and duplicate content across similar pages.

### Blocked By Robots

Open `/robots.txt` and make sure public pages are allowed.

### Soft 404

Make sure the page has real content, a clear title, and useful internal links.

## Ranking Expectations

Search Console setup helps Google discover and measure the site. It does not guarantee instant ranking. Keep improving useful tools, guides, page speed, and internal links over time.

# Google Search Console Launch Guide

## Add Property

Use a Domain property if you control DNS. Use a URL prefix property if you only want to verify the exact MH Tools URL.

## Verify Ownership

For meta verification:

1. Copy the verification token from Google Search Console.
2. Set `NEXT_PUBLIC_GSC_VERIFICATION`.
3. Deploy.
4. Verify in Search Console.

DNS verification is also valid and usually more durable for a full domain.

## Submit Sitemap

Submit:

```text
/sitemap.xml
```

The production sitemap should include home, tools, categories, collections, guides, request-tool, legal pages, and all tool routes.

## Inspect Important URLs

Inspect and request indexing carefully for:

- Homepage
- `/tools`
- `/categories/image-tools`
- `/categories/seo-tools`
- `/collections/creator-tools`
- `/guides/compress-images-without-losing-quality`
- A few important tool pages such as `/tools/image-compressor`, `/tools/json-formatter`, and `/tools/serp-preview-tool`

## Common Indexing Issues

- Wrong production URL in `NEXT_PUBLIC_SITE_URL`.
- Sitemap points to localhost or old domain.
- Robots does not expose the sitemap.
- Page returns 500 or redirects unexpectedly.
- Content is too thin or duplicated.

## After 24-72 Hours

- Check Pages/Coverage for discovered and indexed URLs.
- Check sitemap processing status.
- Check Performance for early impressions and queries.
- Do not expect instant ranking. Use Search Console to verify discovery first.

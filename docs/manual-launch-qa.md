# Manual Launch QA Checklist

Run this on the production domain before announcing MH Tools publicly.

## Desktop

- Homepage opens and hero/search render correctly.
- `/tools` opens and result count appears.
- Search finds `word counter`, `image compressor`, `meta tags`, and `emi`.
- Filters work for category, difficulty, new, popular, and favorites.
- `/categories/image-tools` shows live image tools and privacy copy.
- `/collections/seo-tools` and `/collections/creator-tools` show tools.
- `/guides` and at least two guide pages open.
- A tool page shows ToolShell, content blocks, related tools, and report/request links.
- Copy buttons copy text.
- Download buttons download files/images where expected.
- Favorites persist after refresh.
- Recent tools update after opening tools.
- Dark mode remains readable.
- `/tools/not-real-tool` shows a clean 404/not-found state.

## Mobile

- Homepage hero is readable.
- Search dropdown does not overflow.
- Filters are usable.
- Tool cards fit without horizontal scroll.
- Textareas are easy to use.
- Calculator controls wrap cleanly.
- Image upload controls work by tap.
- Footer links are readable and not cramped.
- No buttons are cut off.
- No horizontal scrolling on common phone widths.

## Image Tools

- Upload a valid JPG/PNG/WebP.
- Try an unsupported file and confirm a friendly error.
- Try a too-large file and confirm a friendly error.
- Preview appears.
- Processing state appears for canvas tools.
- Reset clears the image.
- Download produces an output file.
- Mobile upload works.
- Privacy note accurately says local/browser processing.

## SEO Files

- `/sitemap.xml` loads with production URLs.
- `/robots.txt` loads and includes the sitemap URL.
- No private docs pages appear as public routes.

## Analytics

- GA realtime sees a page view when GA is configured.
- Test events appear: `tool_open`, `search_used`, `tool_copy`, `tool_download`, `tool_favorite`, `tool_share`.

## Search Console

- GSC verification succeeds.
- Sitemap is submitted.
- Homepage and top tool URLs can be inspected.

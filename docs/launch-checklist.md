# MH Tools Launch Checklist

## Internal Launch Status

- Build passed: pending final local/VPS run
- Lint passed: pending final local/VPS run
- Typecheck passed: pending final local/VPS run
- Tool check passed: pending final local/VPS run
- Route smoke passed: pending fresh-server run
- Mobile QA done: pending manual browser QA
- Analytics verified: pending deployed GA ID
- GSC verified: pending deployed verification token
- Sitemap submitted: pending production deploy

## Environment Variables

- `NEXT_PUBLIC_SITE_URL`: public site origin, for example `https://tools.mhhorizon.com`.
- `NEXT_PUBLIC_GA_ID`: optional Google Analytics measurement ID. Leave blank to disable analytics.
- `NEXT_PUBLIC_GSC_VERIFICATION`: optional Google Search Console verification token.
- `NEXT_PUBLIC_CONTACT_EMAIL`: optional public contact email used by the contact page.

## Build Commands

Run these before every launch candidate:

- `npm run lint`
- `npm run typecheck`
- `npm run check:tools`
- `npm run build`

## Route Smoke Check

The route smoke script expects a running local or preview server.

1. Run `npm run build`.
2. Run `npm run start` in one terminal.
3. Run `npm run routes-smoke` in a second terminal.
4. To check a non-default URL, set `MH_TOOLS_BASE_URL` to the preview origin before running the smoke script.

The smoke script checks home, tools, categories, popular, new, legal pages, all category pages, all collection pages, representative tools from every category, invalid routes, sitemap, and robots.

## Transient Build Cache Recovery

If a build fails with a missing generated `.next/server/vendor-chunks/*` file, treat it as a failed launch candidate until it is reproduced and cleared.

Recommended recovery:

1. Stop all running Next.js processes.
2. Delete `.next`.
3. Run `npm run build` again.
4. If it repeats, reinstall dependencies with a clean install and rebuild.
5. Do not ignore the issue if it appears twice in a row or appears in CI/deployment logs.

Likely causes include stale `.next` cache, an interrupted build, a dependency cache issue, or a Next.js chunk generation race. There is no current code evidence that MH Tools imports `lucide-react` incorrectly, but repeated failures should be investigated before launch.

## Performance And Bundle Notes

- `ToolRenderer` uses `next/dynamic` so tool widgets are not imported through one eager top-level implementation bundle.
- Image tools currently load by image-tool cluster module. This is acceptable for launch, but a future bundle analysis phase should consider splitting the largest image widgets into smaller files.
- No bundle analyzer is installed for launch. Add one only in a dedicated performance phase if build output or field data shows a problem.
- Static pages should remain server components where possible; only interactive widgets should be client components.

## SEO Setup

- Confirm homepage, tools, categories, collections, popular, new, legal, and tool pages have natural titles and descriptions.
- Confirm `/sitemap.xml` uses the production site URL.
- Confirm `/robots.txt` points to the production sitemap.
- Submit the sitemap in Google Search Console after launch.
- Check a few tool pages with rich results tooling when possible.

## Google Search Console

- Add the verification token to `NEXT_PUBLIC_GSC_VERIFICATION`.
- Deploy.
- Verify ownership in Search Console.
- Submit `/sitemap.xml`.
- Failure: verification meta tag is missing, wrong, or only appears on some pages.

## Google Analytics

- Add the GA measurement ID to `NEXT_PUBLIC_GA_ID`.
- Deploy and confirm page views appear in realtime reports.
- Confirm the site still renders when the variable is blank.
- Failure: pages block rendering, console errors appear, or events fire before consent/privacy expectations are decided.

## Manual Browser QA

Open these routes and use the page like a real visitor:

- `/`: search for `json`, click a result, use both hero buttons, switch theme, open mobile menu.
- `/tools`: search `image`, filter by category, filter favorites, sort A-Z, clear filters, confirm empty state for nonsense search.
- `/categories`: open Text, Developer, SEO, Student, Fun, Image, and Utility categories.
- `/collections/creator-tools`: confirm image tools appear and links open tool pages.
- `/collections/student-tools`: confirm calculators/timers appear and links open tool pages.
- `/guides`: open every starter guide and verify related tool links.
- `/request-tool`: verify request format and email CTA behavior.
- `/popular` and `/new`: search/filter and open at least one listed tool.
- `/tools/word-counter`: type text, confirm counts, copy, clear, favorite, share/report link.
- `/tools/json-formatter`: format valid JSON, show error for invalid JSON, copy, download if available.
- `/tools/image-compressor`: upload supported image, change quality, preview result, download, reset.
- `/tools/image-cropper`: upload image, use crop controls/aspect ratio, verify crop preview/output, download.
- `/tools/social-media-thumbnail-preview`: upload local image, check ratio previews, test a bad remote URL and confirm friendly error.
- `/tools/password-generator`: generate password, toggle options, copy, confirm no persistence.
- `/tools/scoreboard`: add players, change scores, sort/reset/copy, refresh to verify local draft behavior if enabled.
- `/tools/not-real-tool`: confirm premium 404/not-found state.
- `/sitemap.xml`: confirm production URLs and route entries.
- `/robots.txt`: confirm public crawl allow rule and sitemap URL.

Failure means any crash, blank page, missing result, broken copy/download, horizontal overflow, unreadable dark mode, or incorrect/failing route status.

## Mobile QA

Check at 360px, 390px, tablet, desktop, and wide desktop widths.

- No horizontal overflow.
- Header and mobile menu are usable.
- Search dropdowns fit on screen.
- Filters are reachable and can be cleared.
- Textareas are large enough for touch input.
- Buttons wrap instead of clipping.
- Image upload areas work with touch.
- Cropper and thumbnail cards do not overflow.
- Dark mode remains readable.

## Tool QA

Test one representative tool from each category.

- Text: input, output, copy, clear.
- Developer: valid and invalid input paths.
- SEO: preview/checker output and copy/download.
- Image: supported file, unsupported file, too-large file, preview, reset, download.
- Student: invalid numbers/dates and successful calculation/timer.
- Utility: copy/reset and privacy note where relevant.
- Fun: safe prompt generation, reset/copy, localStorage behavior where used.

For image tools, also use `docs/phase-4-image-smoke-checklist.md`.

## Accessibility QA

- Tab through header, search, filters, tool controls, favorite/share/copy/download buttons, and footer.
- Confirm visible focus rings.
- Confirm icon-only buttons have accessible labels.
- Confirm errors are visible near the relevant input.
- Confirm theme toggle and mobile menu are keyboard usable.
- Confirm color tools show text values, not swatches only.

## Deployment

- Set environment variables in the hosting dashboard.
- Run production build.
- Confirm deployed `/sitemap.xml` and `/robots.txt`.
- Verify canonical URLs use the production domain.
- Check representative dynamic tool/category/collection pages after deploy.

## Post-Launch Monitoring

- Watch deployment logs after first traffic.
- Check Search Console indexing and sitemap status.
- Review analytics for broken flows or low-engagement pages.
- Keep a small repair queue for tool-specific UX bugs and missing FAQs.

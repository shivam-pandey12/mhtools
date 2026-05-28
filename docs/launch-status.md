# Launch Status

Update this table during the final launch run.

| Check | Status | Notes |
| --- | --- | --- |
| Lint passed | Checked | `npm run lint` passed during Phase 9 prep. |
| Typecheck passed | Checked | `npm.cmd run typecheck` passed when sandbox blocked plain npm. |
| Check tools passed | Checked | 95 tools, 7 categories, 6 collections, 5 guides, 95 component mappings. |
| Build passed | Checked | `npm run build` passed with 129 generated static pages. |
| Routes-smoke local passed | Checked | `SITE_URL=http://127.0.0.1:3020 npm run routes-smoke` passed 130 routes, including every registered tool route. |
| Routes-smoke live passed | Unchecked | Run with `SITE_URL=https://your-real-domain.com npm run routes-smoke`. |
| Sitemap verified | Unchecked | Open `/sitemap.xml` on live domain. |
| Robots verified | Unchecked | Open `/robots.txt` on live domain. |
| GA verified | Unchecked | Confirm realtime and launch events if GA ID is configured. |
| GSC verified | Unchecked | Confirm property verification in Search Console. |
| Mobile QA done | Unchecked | Use `docs/manual-launch-qa.md`. |
| Image tools QA done | Unchecked | Test upload, error, preview, reset, and download. |
| Top 20 tools QA done | Unchecked | Verify highest-value text, image, SEO, developer, student, and utility tools. |
| Launch post prepared | Checked | See `docs/launch-announcement-copy.md`. |
| Sitemap submitted | Unchecked | Submit in Search Console after deployment. |
| First indexing requests done | Unchecked | Request indexing for homepage and top URLs after deployment. |

# Google Analytics Launch Verification

Analytics is optional. The app should work normally when `NEXT_PUBLIC_GA_ID` is empty.

## Add GA

Set the measurement ID in production env:

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Rebuild and deploy.

## Verify Script Loading

Open the live site and check:

- Page loads normally.
- Browser network panel shows `gtag/js?id=G-...`.
- No console errors from analytics.
- GA Realtime shows at least one active user after opening the site.

## Events To Test

Trigger these once on the live site:

- `tool_open`: open a tool page.
- `search_used`: search on homepage or `/tools`.
- `tool_copy`: click a copy button.
- `tool_download`: click a download button.
- `tool_favorite`: add/remove a favorite.
- `tool_share`: share or copy a tool URL.
- `guide_open`: open a guide page if wired.
- `feedback_click`: click contact/report feedback links.
- `request_tool_click`: click request tool CTAs if wired.

## What Events Mean

- Tool events show which utilities people actually use.
- Search events show demand and missing-tool patterns.
- Feedback/request events show product-market direction.
- Download events show higher-intent workflows.

## Avoid Overcounting Testing

- Use one browser/device for QA.
- Note the test window in your launch log.
- Filter internal traffic later in GA if needed.

## Metrics To Watch

First week:

- Top pages
- Top tools
- Engagement time
- Traffic source
- Country
- Device
- Search queries from Search Console

## Privacy Note

Analytics should remain lightweight and optional. Do not add a dashboard or database just to track launch events.

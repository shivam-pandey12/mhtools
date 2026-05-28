# Analytics Verification Guide

## Setup

Set:

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Deploy and open the production site.

## Verify Script Loading

- Open browser devtools.
- Check Network for `gtag/js`.
- Confirm no console errors.
- If the env var is blank, the analytics component should do nothing.

## Realtime Check

Open Google Analytics Realtime, then visit:

- `/`
- `/tools`
- one tool page
- one guide page

## Events To Test

- `tool_open`: open a tool page.
- `tool_copy`: use a copy button.
- `tool_download`: use a download button.
- `tool_favorite`: favorite or unfavorite a tool.
- `tool_share`: share or copy a tool link.
- `search_used`: search on home or tools page.
- `feedback_click`: click report, request, or feedback CTAs.

## Event Meaning

Use events to identify useful tools, confusing flows, and top requests. Do not treat analytics as exact user counts during your own testing.

## Privacy Note

Analytics is optional. Keep the site functional when GA is disabled and do not add a database or user tracking layer for Phase 6.

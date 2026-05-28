# Phase 4 Image Tools Browser Smoke Checklist

Run route smoke first when a local server is running:

```bash
npm run routes-smoke
```

Then manually check these image routes on desktop and mobile widths, in light and dark mode:

- `/tools/image-compressor`
- `/tools/image-resizer`
- `/tools/image-converter`
- `/tools/image-cropper`
- `/tools/favicon-generator`
- `/tools/image-to-base64`
- `/tools/color-palette-extractor`
- `/tools/social-media-thumbnail-preview`

For each image tool:

- Upload a valid JPG or PNG under 8 MB.
- Try an unsupported file type and confirm a friendly error appears.
- Try a file over 8 MB and confirm the max-size error appears.
- Confirm the preview appears and does not overflow on mobile.
- Confirm the processing button shows a loading label while work runs.
- Confirm reset/clear returns the tool to a clean state.
- Confirm download buttons create the expected local file.
- Confirm no server upload or network request is required for local file tools.

Extra checks:

- Image Cropper: move numeric crop values and verify the overlay follows the selected crop area.
- Image Converter: test WebP only in browsers that report WebP export support.
- Social Thumbnail Preview: prefer local upload; test a bad remote URL and a URL over 1000 characters for friendly errors.

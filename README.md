# Poddy Media website

A lightweight, English-language static website for Poddy Media.

## Structure

- `site/index.html` — home
- `site/poddy/index.html` — Poddy product page
- `site/apps/index.html` — app collection
- `site/about/index.html` — about
- `site/support/index.html` — contact and support
- `site/privacy/index.html` — privacy information
- `site/assets/` — shared CSS, JavaScript and icon
- `site/robots.txt` and `site/sitemap.xml` — crawler files

## Build and hosting

The site uses plain HTML, CSS and a small amount of JavaScript. There is no application framework, database, CMS, authentication or server-side runtime.

Run `npm run build` to copy the contents of `site/` into `dist/`. Vercel is configured to publish `dist/` using the repository's `vercel.json`. The build has no third-party package dependencies.

## Before public launch

- Replace the illustrative Poddy interface mockup with approved, real app screenshots.
- Complete the privacy notice to match actual hosting, analytics/cookie choices and app data practices.
- Verify that `support@poddymedia.app` receives email.
- Connect and verify the custom domain `poddymedia.app`.
- Check all pages and links on iPhone, iPad and desktop.

## Repository workflow

Work on `feature/website-foundation` until the preview has been reviewed. Do not merge to `main` or change the repository's default branch without explicit approval.

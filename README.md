# Poddy Media Website

Official English-language website for Poddy Media.

## Stack
- Next.js App Router
- React
- TypeScript
- Responsive custom CSS design system

## Local development
```bash
npm install
npm run dev
```

## Validation
```bash
npm run build
npm run lint
```

## Content
The app catalogue and published news data are typed in `lib/content.ts`. Public pages read from this source, keeping content separate from presentation. This is the initial content layer, not yet a persistent CMS.

## Admin and deployment
A protected admin area, authentication provider and persistent content store are not yet configured. Those depend on a confirmed hosting/backend choice. Never put service credentials in client-side code or commit secrets.

## Domain
Planned production domain: https://poddymedia.app
\n\n## Website direction\n\nThe site is a static Next.js export. The public experience is intentionally focused on Poddy as the first and only featured app, with a restrained note that more apps are in development. There is no CMS, database, or admin area in this phase.\n\nThe Poddy device screens currently shown on the product page are illustrative interface concepts, not captured screenshots from the shipping app. Replace them with approved, real app screenshots before launch.\n\nThe support form is a static mailto hand-off to support@poddymedia.app. It opens the visitor's email application; it does not submit or store messages on the website. A hosted form endpoint can replace this later if direct web submission is required.\n
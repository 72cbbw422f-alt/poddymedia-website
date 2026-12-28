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

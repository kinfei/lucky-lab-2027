# 2027 新春好运研究所 · Lucky Lab

An original bilingual Lunar New Year mini-game for Malaysia. Built with the Next.js App Router, React, canvas illustrations and browser-local storage. No sign-in or runtime AI API is required.

## Development

```bash
npm ci
npm run dev
```

## Build and deploy

```bash
npm run build
```

Next.js exports the static site to `out/`. Deploy to Vercel using the Next.js framework preset. The public Open Graph and Twitter metadata are pre-rendered, so sharing previews do not depend on JavaScript. `NEXT_PUBLIC_SITE_URL` optionally overrides the canonical origin at build time; the default is the production Vercel domain.

Gameplay logic lives in `app/game/`; artwork is drawn with Canvas, and audio assets are in `public/`. Existing saves use the same localStorage keys.

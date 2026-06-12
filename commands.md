# Commands

Quick reference for working on GRITFIT. Run all commands from the project root
(`C:\Users\allan\Desktop\gritfitfinal2`).

## Setup

```bash
npm install            # install dependencies (first time / after pulling)
```

## Develop

```bash
npm run dev            # start the dev server → http://localhost:3000
                       # (uses the next available port, e.g. 3001, if 3000 is busy)
```

## Build & preview the production export

```bash
npm run build          # type-check + static export to ./out
npx serve out          # serve the built static site locally to preview it
```

## Lint

```bash
npm run lint           # run ESLint
```

## Deploy — Cloudflare Pages (free tier)

Fully static export, no server functions. In the Cloudflare Pages project:

- **Build command:** `npm run build`
- **Output directory:** `out`

## Notes

- The app is configured for static export in `next.config.ts`
  (`output: "export"`, `images.unoptimized`, `trailingSlash`).
- All animation is client-side, so the deploy uses zero Workers requests.
- Stop the dev server with `Ctrl + C`.

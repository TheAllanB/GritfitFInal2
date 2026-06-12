# GRITFIT — The Lux Club

A dark, luxury redesign of the GRITFIT athletic club site. Restrained, minimal
surface; overengineered motion. Built as a **design-lock prototype** — design
system + global chrome + five flagship pages (Home, RUSH hub, a class-detail
page, Membership, Essential Recovery). Remaining routes are ported afterward.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first `@theme` tokens) + **shadcn/ui**
- **Motion** (Framer Motion) — micro-interactions, variants, transitions
- **GSAP + ScrollTrigger + SplitText** — scroll choreography, masked reveals
- **Lenis** — smooth inertia scroll
- **OGL** — WebGL grain/gradient hero (lazy, with CSS fallback)
- Fonts via `next/font`: Spectral · Inter · Saira Condensed · JetBrains Mono · Oswald

## Design tokens

Defined in `src/app/globals.css` (`@theme`). Tailwind utilities: `bg-ink`,
`text-gold`, `font-serif`, etc.

| Token | Value | Use |
|---|---|---|
| `ink` | `#060B09` | page base (~90% of every screen) |
| `surface` / `raised` | `#0A1411` / `#102420` | cards, hovers |
| `emerald` / `emerald-light` | `#2F6B4F` / `#7FC29C` | brand accent |
| `gold` | `#C9A86A` | rare accent — hairlines, numerals, one CTA |
| `bone` / `muted` / `dim` | `#E9EFE9` / `#9FB0A6` / `#6F8278` | text |

Fonts: `font-serif` (Spectral, display), `font-sans` (Inter, body/UI),
`font-num` (Saira Condensed, big numerals), `font-mono` (JetBrains, labels),
`font-display` (Oswald, the GRITFIT wordmark only).

All motion degrades gracefully under `prefers-reduced-motion`.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build (static export)

```bash
npm run build      # outputs static site to ./out
npx serve out      # preview the production export
```

## Deploy — Cloudflare Pages (free tier)

The app is a fully static export (no server functions → zero Workers usage).

- **Build command:** `npm run build`
- **Output directory:** `out`

## Project map

```
src/
  app/                     # routes (home, rush, rush/peak, membership, er)
  components/
    providers/             # smooth-scroll (Lenis), reduced-motion hooks
    chrome/                # nav, footer, cursor, page-transition
    motion/                # reveal/stagger, count-up, magnetic
    webgl/                 # OGL grain hero
    site/                  # hero, division-card, class-row, pricing-tier, …
    ui/                    # shadcn primitives
  lib/
    content.ts             # typed page content (ported from the original build)
    gsap.ts                # registers GSAP plugins once
```

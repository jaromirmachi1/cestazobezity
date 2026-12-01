# cestazobezity.cz — redesign

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · GSAP (ScrollTrigger, SplitText) · Lenis

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

```
src/
  app/
    layout.tsx        fonts, metadata, <html lang="cs">
    page.tsx          homepage: Header → Hero → sections → Footer
    globals.css       design tokens (@theme), @font-face, route animation
    icon.png          favicon (generated from the logo)
  components/
    motion/Motion.tsx Lenis smooth scroll + every GSAP animation, driven by data-* attributes
    motion/lenis.ts   shared Lenis instance (menu pauses scrolling)
    Header.tsx        desktop pill nav + full-screen mobile menu (client)
    Hero.tsx          editorial hero
    RoutePath.tsx     "o co usilujeme" path — horizontal band (lg+) / vertical rail (mobile)
    Sections.tsx      About, Founder, Services, WhyEarly, Partner, CommunityAndContact
    Footer.tsx
    ui.tsx            PillLink, SmartLink, Container, Eyebrow, icons
  content/site.ts     ALL copy + links — edit text here, not in components
  assets/             logo.png, vojta-pred-po.jpg
public/fonts/         self-hosted Instrument Serif + Bebas Neue (latin + latin-ext)
```

## Design tokens (globals.css)

| token | value | use |
|---|---|---|
| `petrol` | #04303B | hero, dark cards |
| `petrol-deep` | #021F27 | page / footer ground |
| `teal` | #0F766E | accents on light, callout |
| `mint` | #3FD08E | CTAs, highlights on dark |
| `paper` | #F3F6F2 | light body |
| `vh-*` | black / gold | only where the Vojta Hubne brand appears |

Fonts: **Instrument Serif** (lowercase display), **Geist** (UI/body), **Bebas Neue** (Vojta Hubne only).
All fonts are self-hosted — no requests to Google (GDPR-friendly).

## Before launch (client input needed)

- `content/site.ts → partner.donatedSoFar` — real running total, or `null` to hide.
- `route.stops[].text`, founder story clause — wording to be approved.
- `/o-nas`, `/akce`, `/kontakt` are linked but not built yet (forum + Facebook are external).
- `route.progress` (0–1) controls how much of the path is drawn as "achieved".

## Motion

Components stay server-rendered; they only carry `data-*` hooks. `motion/Motion.tsx` reads them:
`data-intro*` (hero intro), `data-split="words"`, `data-scrub-words`, `data-reveal`, `data-stagger`,
`data-parallax`, `data-clip-reveal`, `data-counter`, `data-route*`, `data-rail-fill`,
`data-hscroll` (pinned horizontal scroll ≥1024px), `data-magnetic`.
Everything is skipped under `prefers-reduced-motion`.

## Sanity (content backend)

The Studio lives inside this app at **/studio** (`src/app/studio/[[...tool]]/page.studio.tsx`, config in `sanity.config.ts`).
It's ready but has no content types yet — add them in `src/sanity/schemaTypes/`.

One-time setup:

1. Create the project: `npx sanity@latest init --env .env.local` (or at sanity.io/manage), dataset `production`.
   Make sure `.env.local` has the values from `.env.example`.
2. Allow the site to talk to Sanity: `npx sanity cors add http://localhost:3000 --credentials`
   (and later the production domain).
3. `npm run dev` → open http://localhost:3000/studio and log in.

Reading content in a server component:

```ts
import { sanityFetch } from "@/sanity/lib/client";
const events = await sanityFetch(`*[_type == "event"] | order(date asc)`, {}, eventsPage.upcoming);
```

The third argument is the fallback used while Sanity isn't configured, so the site never breaks.
The Studio is left out of `npm run export:uitherapy`.

Site structure: public pages are in `src/app/(site)/` (shared header/footer/motion via `SiteChrome`);
the root layout only holds `<html>`/`<body>`, so the Studio renders without the website chrome.

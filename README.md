# Frederic.ID

The interactive digital identity of **Frederic Idowu** — a premium, glassmorphic
**business card** that acts as the gateway to his portfolio, services, contact
and social presence. Built mobile-first, visionOS-inspired: one glass object that
unfolds into different dimensions of identity rather than a conventional
portfolio site.

> _"I didn't just visit his portfolio. I interacted with his identity."_

## Experience

- **The card is the navigation.** Tap the portrait or name → About. Tap a
  service → its dedicated page. Tap Contact / Socials → their own experiences.
- **Card-to-page morphing.** A spatial "push-in / pull-out" transition makes each
  view feel like the same glass object gaining a new dimension. Back reverses it.
- **Mobile-first**, fully responsive from 320px → desktop, with safe-area insets,
  48px touch targets, native share (`navigator.share`) and **Save Contact** (vCard).
- **Accessible**: semantic HTML, focus states, and full `prefers-reduced-motion`
  support (transitions collapse to simple fades, navigation preserved).
- **Installable PWA** with manifest, icons, theme color, OG/Twitter share preview
  and structured data.

## Stack

- **Vite + React + TypeScript**
- **Tailwind CSS v4** with a CSS-variable design-token system (`src/index.css`)
- **Framer Motion** for the morph transitions and micro-interactions
- **Lucide** icons

Everything stays mounted as one tree, which is what makes the shared-language
morph feel continuous. Deep links (`/services/ai-prompt-engineering`, `/about`,
`/contact`, …) work via the History API + a `vercel.json` rewrite.

## Content architecture

Content is separated from UI so it's easy to maintain and extend:

```
src/data/
  profile.ts     # name, tagline, contact (configurable)
  services.ts    # the six services + capabilities + process
  about.ts       # story, beliefs, experience, education, languages …
  socials.ts     # social ecosystem (URLs configurable)
  projects.ts    # portfolio data model — add real projects here
```

Add a project to `src/data/projects.ts` and a cinematic case-study page is
generated automatically — no component changes. Services with no projects show a
tasteful _"Selected work coming soon."_

### Nothing is fabricated

Private contact details and social handles are **configurable** (see
`.env.example`). Anything not supplied renders as a graceful disabled /
"coming soon" state instead of a broken link or an invented value. The only
contact wired by default is the supplied email.

```bash
cp .env.example .env   # then fill in what's real
```

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build → dist/
npm run preview   # preview the production build
```

## Deploy

Static output. Configured for **Vercel** (`vercel.json` handles SPA rewrites and
asset caching) — connect the repo and deploy. Any static host works with a
"rewrite all paths to `/index.html`" rule so deep links resolve.

## Regenerating icons / OG image

Icons and the share image are rasterized from SVG sources in `scripts/`:

```bash
npm i sharp --no-save
node scripts/gen-icons.mjs   # writes public/{icon-*, apple-touch-icon, og}.png
```

## Roadmap

This first release delivers the exceptional mobile homepage + the card-to-page
morphing interaction, with the About, Services, Portfolio, Contact and Social
layers built around it. Next: real portfolio case studies, desktop spatial
composition refinements, and live social/contact configuration.

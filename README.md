# torresdigital.co — portfolio

Santiago Torres' personal site. Spanish at `/`, English at `/en/`, offer flyer at `/pagina-google/`.
Astro 7 + TypeScript, static output, self-hosted fonts, ~1 KB of client JavaScript.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm test          # data checks (node:test)
npm run build     # type-check + build to dist/
npm run preview   # serve dist/ locally
```

Needs Node 22.23+ (Node 24 is fine).

## Before going live

Edit `src/data/site.ts`:

| Field | Example |
|---|---|
| `whatsapp` | `573001234567` |
| `email` | set to `santiago@torresdigital.co` (any @torresdigital.co address forwards to your Gmail) |
| `photo` | put `santiago.webp` (square, ~400px) in `public/`, set `/santiago.webp` |

While `whatsapp` is empty the page shows a small "falta el número" note under the button.

## Project tree

```
portfolio/
├─ public/                 copied as-is to the site root
│  ├─ demos/               demo screenshots (<id>-desktop.webp, <id>-phone.webp)
│  ├─ CNAME                custom domain for GitHub Pages
│  ├─ _headers             cache headers (only used if hosted on Cloudflare)
│  ├─ favicon.svg
│  └─ robots.txt
├─ src/
│  ├─ components/          one .astro file per page section
│  │  ├─ Home.astro        assembles the page; section order differs ES vs EN
│  │  ├─ Header, Hero, DemoViewer, Pricing, Receipt, Process, Experience, Contact, Footer
│  │  ├─ ThemeToggle.astro floating light/dark switch (same as the demos, key "mode")
│  │  └─ WhatsAppIcon.astro
│  ├─ data/                all content, typed — edit here, not in components
│  │  ├─ site.ts           name, contact details, links
│  │  ├─ demos.ts          the 8 demo businesses shown in the viewer
│  │  ├─ pricing.ts        price list, what's included, 48h steps
│  │  └─ experience.ts     work history + stack (only claims that are on the CV)
│  ├─ i18n/
│  │  ├─ types.ts          Lang, L ({ es, en }) type
│  │  └─ ui.ts             short interface strings in both languages
│  ├─ layouts/Base.astro   <head>: SEO, hreflang, Open Graph, schema.org
│  ├─ pages/               routes: index (es), en/index, pagina-google (flyer, prints on 1 sheet), 404
│  ├─ scripts/             client TypeScript: demo-viewer (custom element), clock, theme
│  └─ styles/global.css    tokens (colours, fonts), shared layout classes
├─ tests/data.test.ts      screenshots exist, every string has es+en, formats
├─ .github/workflows/    deploy.yml: build + publish to GitHub Pages
├─ .vscode/                recommended extensions, format on save, F5 = dev server
├─ astro.config.mjs
└─ tsconfig.json           strict
```

## Common edits

- **Change a price:** `src/data/pricing.ts` → `prices`.
- **Demo screenshots** come from the demo-sites project (`..\demo-sites`); each tab links to the live copy at `storres91.github.io/demos/<id>/` (`demoLive` in `src/data/demos.ts`).
- **Add a demo:** drop two screenshots in `public/demos/`, add an entry to `src/data/demos.ts`. `npm test` fails if a screenshot is missing.
- **Remove the founder price** once 3 clients used it: delete that line in `prices`.
- **Add a job:** `src/data/experience.ts` → `roles` (newest first).

## Deploy (GitHub Pages, free)

Matches the DNS plan in `..\torresdigital-dns.md` (A records to GitHub, `www` CNAME to `storres91.github.io`).

1. Create a GitHub repo (e.g. `torresdigital.co`) and push this folder to `main`.
2. Repo > Settings > Pages > Source: **GitHub Actions**. `.github/workflows/deploy.yml` builds and publishes on every push.
3. Keep the Namecheap MX/TXT records (email forwarding depends on them). `public/CNAME` already says `torresdigital.co`. After the first deploy, set the DNS records from `torresdigital-dns.md`, then tick "Enforce HTTPS".

Cloudflare Pages also works (build `npm run build`, output `dist`), but then the DNS plan changes; `public/_headers` only applies there.

## Design rules

No gradient hero, no 3-column icon cards, no checkmark lists, no emoji, corners ≤ 4px.
Serif display (Libre Caslon Text) + Inter + JetBrains Mono for the receipt only. One accent, teal `#0b5d63`.
Demo screenshots are fictional businesses and the page says so; don't present them as clients.
